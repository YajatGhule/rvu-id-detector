// RVU ID Card Detector - detector-worker.js
// A Web Worker: it runs the YOLO11 pose model away from the page, so the camera picture,
// the buttons and the scrolling stay smooth while the model is busy.
// The page (browser-camera.js) sends it one camera picture at a time and gets back the
// people it found: a box and 17 body points for each person.

const SIZE = 640; // the model looks at a 640 x 640 picture (we keep this, so detail is not lost)
const N = 8400; // number of guesses the model gives
let session = null;
let backend = "";
const letterbox = new OffscreenCanvas(SIZE, SIZE);
const lctx = letterbox.getContext("2d", { willReadFrequently: true });
const planes = new Float32Array(3 * SIZE * SIZE); // reused for every picture

self.onmessage = async (event) => {
  const m = event.data;
  try {
    if (m.type === "init") {
      importScripts(m.ortUrl + "ort.webgpu.min.js");
      ort.env.wasm.wasmPaths = m.ortUrl;
      // several CPU cores only work when the page is cross-origin isolated (see coi-sw.js)
      ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 2) : 1;
      await createSession(m);
      postMessage({ ready: true, backend });
    } else if (m.type === "detect") {
      const t0 = performance.now();
      const input = prepare(m.bitmap, m.w, m.h);
      m.bitmap.close();
      const t1 = performance.now();
      const result = await session.run({ [session.inputNames[0]]: input.tensor });
      const t2 = performance.now();
      const people = decode(result[session.outputNames[0]].data, input);
      postMessage({ people, prepMs: t1 - t0, modelMs: t2 - t1, postMs: performance.now() - t2 });
    }
  } catch (error) {
    postMessage({ error: String((error && error.message) || error) });
  }
};

// graphics card first (WebGPU), then the CPU (WebAssembly)
async function createSession(m) {
  if (navigator.gpu) {
    try {
      session = await ort.InferenceSession.create(m.modelUrl, { executionProviders: ["webgpu"] });
      backend = "graphics card";
      return;
    } catch (error) {
      console.log("WebGPU did not work, using the CPU:", error.message);
    }
  }
  const cores = ort.env.wasm.numThreads;
  session = await ort.InferenceSession.create(m.modelUrl, { executionProviders: ["wasm"] });
  backend = cores > 1 ? `CPU, ${cores} cores` : "CPU";
}

// letterbox: shrink to fit 640 x 640 and fill the rest with grey (like Ultralytics)
function prepare(bitmap, w, h) {
  const scale = Math.min(SIZE / w, SIZE / h);
  const newW = Math.round(w * scale), newH = Math.round(h * scale);
  const padX = Math.round((SIZE - newW) / 2 - 0.1), padY = Math.round((SIZE - newH) / 2 - 0.1);
  lctx.fillStyle = "rgb(114,114,114)";
  lctx.fillRect(0, 0, SIZE, SIZE);
  lctx.drawImage(bitmap, padX, padY, newW, newH);
  const pixels = lctx.getImageData(0, 0, SIZE, SIZE).data;
  // the model wants three planes (red, green, blue) with values from 0 to 1
  const area = SIZE * SIZE;
  for (let i = 0, p = 0; i < area; i++, p += 4) {
    planes[i] = pixels[p] / 255;
    planes[area + i] = pixels[p + 1] / 255;
    planes[2 * area + i] = pixels[p + 2] / 255;
  }
  return { tensor: new ort.Tensor("float32", planes, [1, 3, SIZE, SIZE]), scale, padX, padY };
}

// every column of the answer is one guess: cx, cy, w, h, score, then 17 points (x, y, confidence)
function decode(out, { scale, padX, padY }) {
  const found = [];
  for (let j = 0; j < N; j++) {
    const score = out[4 * N + j];
    if (score < 0.1) continue;
    const cx = out[j], cy = out[N + j], bw = out[2 * N + j], bh = out[3 * N + j];
    const box = [cx - bw / 2, cy - bh / 2, cx + bw / 2, cy + bh / 2].map((v, k) =>
      k % 2 === 0 ? (v - padX) / scale : (v - padY) / scale);
    const keypoints = [];
    for (let k = 0; k < 17; k++) {
      keypoints.push([
        (out[(5 + k * 3) * N + j] - padX) / scale,
        (out[(6 + k * 3) * N + j] - padY) / scale,
        out[(7 + k * 3) * N + j],
      ]);
    }
    found.push({ box, score, keypoints });
  }
  // non maximum suppression: keep the best box and drop the ones that overlap it
  found.sort((a, b) => b.score - a.score);
  const kept = [];
  for (const f of found) {
    if (kept.every((k) => iou(k.box, f.box) < 0.45)) kept.push(f);
  }
  return kept;
}

function iou(a, b) {
  const x1 = Math.max(a[0], b[0]), y1 = Math.max(a[1], b[1]);
  const x2 = Math.min(a[2], b[2]), y2 = Math.min(a[3], b[3]);
  const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
  const areaA = (a[2] - a[0]) * (a[3] - a[1]), areaB = (b[2] - b[0]) * (b[3] - b[1]);
  return inter / Math.max(areaA + areaB - inter, 1e-6);
}

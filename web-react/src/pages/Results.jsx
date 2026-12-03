// Results page: useEffect loads data/results.json once, useState keeps the answer.
import { useEffect, useState } from 'react'
import ResultTile from '../components/ResultTile.jsx'

export default function Results() {
  const [results, setResults] = useState([]) // the four numbers
  const [error, setError] = useState('')
  const [showNote, setShowNote] = useState(false)

  // runs once, after the first time the page is drawn
  useEffect(() => {
    document.title = 'Results - RVU ID Card Detector'
    fetch('../data/results.json')
      .then((response) => response.json())
      .then((data) => setResults(data))
      .catch(() => setError('Could not load data/results.json'))
  }, [])

  return (
    <>
      <h1 className="h3 mb-3">Test results</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row g-3 mb-3">
        {results.map((item) => (
          <div className="col-6 col-lg-3" key={item.label}>
            <ResultTile {...item} />
          </div>
        ))}
      </div>
      <button className="btn btn-outline-secondary btn-sm" onClick={() => setShowNote(!showNote)}>
        {showNote ? 'Hide' : 'Show'} what the numbers mean
      </button>
      {showNote && (
        <p className="mt-3">
          The program never passed a student without a card. Missed wearers happen when the
          clothes have the same colour as the lanyard.
        </p>
      )}
    </>
  )
}

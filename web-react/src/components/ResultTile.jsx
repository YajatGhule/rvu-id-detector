// ResultTile: gets its values as props (label, value, note) and only shows them.
export default function ResultTile({ label, value, note }) {
  return (
    <div className="card h-100 text-center">
      <div className="card-body">
        <p className="display-5 fw-bold mb-1">{value}</p>
        <p className="mb-1 fw-bold">{label}</p>
        <p className="text-muted mb-0 small">{note}</p>
      </div>
    </div>
  )
}

// TeamCard: one card for one team member. Everything comes in through props.
export default function TeamCard({ member }) {
  const { name, usn, studentId, level, topics, speaks, slides } = member // destructuring (ES6)
  return (
    <div className="card h-100">
      <div className="card-body">
        <h2 className="h5 card-title">{name}</h2>
        <p className="text-muted mb-2">{usn} | {studentId}</p>
        <p><span className="badge bg-primary">{level}</span> <span className="badge bg-secondary">Slides {slides}: {speaks}</span></p>
        <ul className="mb-0">
          {topics.map((topic) => <li key={topic}>{topic}</li>)}
        </ul>
      </div>
    </div>
  )
}

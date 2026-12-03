// Front end map: which syllabus topic is used in which file. The rows come from
// data/frontend-map.json and the buttons filter them by person (state).
import { useEffect, useState } from 'react'

export default function FrontEnd() {
  const [rows, setRows] = useState([])
  const [who, setWho] = useState('All')

  useEffect(() => {
    document.title = 'Front end map - RVU ID Card Detector'
    fetch('../data/frontend-map.json')
      .then((response) => response.json())
      .then((data) => setRows(data))
  }, [])

  const people = ['All', ...new Set(rows.map((row) => row.person))] // spread (ES6)
  const shown = who === 'All' ? rows : rows.filter((row) => row.person === who)

  return (
    <>
      <h1 className="h3 mb-3">Front end map</h1>
      <div className="mb-3 d-flex flex-wrap gap-2">
        {people.map((name) => (
          <button key={name} onClick={() => setWho(name)}
                  className={'btn btn-sm ' + (who === name ? 'btn-primary' : 'btn-outline-primary')}>
            {name}
          </button>
        ))}
      </div>
      <div className="table-responsive">
        <table className="table table-striped table-bordered">
          <thead>
            <tr><th>Module</th><th>Topic</th><th>Where it is used</th><th>Person</th></tr>
          </thead>
          <tbody>
            {shown.map((row) => (
              <tr key={row.topic}>
                <td>{row.module}</td>
                <td>{row.topic}</td>
                <td><code>{row.where}</code></td>
                <td>{row.person}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

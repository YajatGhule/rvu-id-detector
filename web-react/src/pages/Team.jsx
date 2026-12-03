// Team page: the search box is a controlled input (its value lives in state).
import { useEffect, useState } from 'react'
import TeamCard from '../components/TeamCard.jsx'

export default function Team() {
  const [team, setTeam] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    document.title = 'Team - RVU ID Card Detector'
    fetch('../data/team.json')
      .then((response) => response.json())
      .then((data) => setTeam(data))
  }, [])

  const shown = team.filter((member) => member.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <>
      <h1 className="h3 mb-3">Team and topic split</h1>
      <input className="form-control mb-3" placeholder="Search a name" value={search}
             onChange={(event) => setSearch(event.target.value)} />
      <div className="row g-3">
        {shown.map((member) => (
          <div className="col-md-6 col-xl-3" key={member.usn}>
            <TeamCard member={member} />
          </div>
        ))}
      </div>
    </>
  )
}

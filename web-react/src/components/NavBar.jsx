// NavBar: a functional component. The links to the other pages are plain <a> tags,
// the links to the React routes are <NavLink> so the current one is marked active.
import { NavLink } from 'react-router-dom'

const otherPages = [
  { file: '../index.html', name: 'Home' },
  { file: '../upload.html', name: 'Upload' },
  { file: '../history.html', name: 'History' },
  { file: '../settings.html', name: 'Settings' },
  { file: '../about.html', name: 'About' },
  { file: '../gallery.html', name: 'Gallery' },
]

export default function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-rvu">
      <div className="container">
        <a className="navbar-brand fw-bold" href="../index.html">RVU ID Card Detector</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Open the menu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav ms-auto">
            {otherPages.map(({ file, name }) => (
              <li className="nav-item" key={name}>
                <a className="nav-link" href={file}>{name}</a>
              </li>
            ))}
            <li className="nav-item"><NavLink className="nav-link" to="/" end>React results</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/team">Team</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/frontend">Front end map</NavLink></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

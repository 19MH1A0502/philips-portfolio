import {Link} from "react-router-dom";
import '../assets/css/App.css';


function Navbar() {
    return (
      <header className="w-100 ">
        <nav className="navbar navbar-expand-lg">
          
          
          <button
            className="navbar-toggler ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          
          <div className="collapse navbar-collapse w-100" id="navbarNav">
            <ul className="navbar-nav w-100">
              <li className="nav-item">
                <Link to="/" className="nav-link fw-bold fs-5">Home</Link>
              </li>
              <li className="nav-item">
                <Link to="/projects" className="nav-link fw-bold fs-5">Projects</Link>
              </li>
              <li className="nav-item">
                <Link to="/tickets" className="nav-link fw-bold fs-5">About me</Link>
              </li>
              <li className="nav-item">
                <Link to="/contact" className="nav-link fw-bold fs-5">Skills</Link>
              </li>
            </ul>
          </div>

        </nav>
      </header>

    )
}

export default Navbar;
import './assets/css/App.css';
import {useState} from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';

function App() {
  const [dark, setDark] = useState(false);

  const theme = () => {
    setDark(!dark);
  }
    return (
    <Router>
      <div className ={`container-fluid  app ${dark? 'dark' : ''}`}>
        <div className="row g-0 m-0 p-0 justify-content-between">
          <div className="col-12 col-md-3 d-flex flex-column navbar-app justify-content-center fixed-nav align-items-center">
            <Navbar />
            <button className ={`me-auto fw-bold fs-5 theme-button ${dark? 'opp-theme' : ''}`} onClick={theme}>{dark? <>Morning</> : <>Dark</>}</button>
          </div>
          <div className="col-12 col-md-10 content-area  d-flex justify-content-center align-items-center min-vh-100">
            <Routes>
              <Route exact path="/" element={<Home/>} />
              <Route path="/projects" element={<Projects/>} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;

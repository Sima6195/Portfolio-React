import "./styles/main.scss";
import "bootstrap/dist/css/bootstrap.min.css";
import Nav from 'react-bootstrap/Nav';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';



function App() {
  return (
    <div>

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="#hero">
            Simamkele Mampondo💖
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projects">Projects</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <br></br>
      <br></br>

      {/* Hero Section */}
      <section className="hero" id="hero">
          <img
              src="https://media.istockphoto.com/id/2184491771/photo/photo-of-intelligent-cheerful-lady-use-wireless-netbook-workstation-desktop-isolated-on-pink.jpg?s=612x612&w=0&k=20&c=Cu_u8BUIWR2FkwIS4pqW3itkxUP1dVZuwvnouqau-JE="
              alt="Avatar"
              className="rounded-circle me-2"
              width="150"
              height="150"
            />
        <div className="container text-center">
          <h1>Sima</h1>
          <p>Aspiring Developer | Designer | Creator</p>
          <br />
          <a href="#projects" className="btn btn-primary">View My Work</a>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <h2>About Me</h2>
          <p>
            I’m a beginner React developer learning to build awesome apps with modern tools.
            I am a person with a strong desire to experience new places, cultures, and ways of life
          </p>
        </div>
      </section>
<div className="row">
  <div className="col-md-4 mb-4">
    <div className="card h-100">
      <img
        src="https://media.istockphoto.com/id/486486018/photo/man-with-globe-on-mountain.jpg?s=612x612&w=0&k=20&c=vVm4iN_-0SXskCpPnjh1GBfr931A0RS8EBOAUm3cmOA="fluid
        className="card-img-top"
        alt="Project 1"
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">How to Travel</h5>
        <p className="card-text">
        To travel, first choose a destination, then set a budget, and finally plan your itinerary by booking transportation and accommodation. For international travel, obtain your passport and any necessary visas, research your destination, ensure you have health precautions like vaccinations, and notify your bank of your travel plans.      </p>
        <a href="#" className="btn btn-outline-primary mt-auto">View </a>
      </div>
    </div>
  </div>

  <div className="col-md-4 mb-4">
    <div className="card h-100">
      <img
        src="https://images.pexels.com/photos/5241909/pexels-photo-5241909.jpeg"fluid
        className="card-img-top"
        alt="Project 2"
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title"> About travelling</h5>
        <p className="card-text"> 
        Personal Growth: Travel helps improve problem-solving skills, lowers stress levels, and can positively impact overall brain health. 
        Cultural Understanding: Visiting new places provides opportunities to learn about different cultures, customs, and histories, broadening one's perspective. 
        Emotional Well-being: Travel can reduce the risk of heart disease and is shown to help those suffering from depression. 
 </p>
        <a href="#" className="btn btn-outline-primary mt-auto">View </a>
      </div>
    </div>
  </div>

  <div className="col-md-4 mb-4">
    <div className="card h-100">
      <img
        src="https://media.istockphoto.com/id/479073182/photo/globe.jpg?s=612x612&w=0&k=20&c=6O-6kHquR3qVjlJjutWM_iGoSRFVCxRmlbZhnLcV66g="fluid
        className="card-img-top"
        alt="Project 3"
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">When Travelling</h5>
        <p className="card-text">
        When traveling, you need essential documents like your passport, ID, and travel insurance information. For comfort, pack appropriate clothing, comfortable shoes, a reusable water bottle, and any necessary medications. Don't forget money, a phone and charger, and any needed adapters. Consider a small first-aid kit and download offline maps for easier navigation, especially for foreign destinations.         </p>
        <a href="#" className="btn btn-outline-primary mt-auto">View </a>
      </div>
    </div>
  </div>
</div>


    
      <section className="contact" id="contact">
        <div className="container">
          <h2>Contact</h2>
          <p>
            Email me at <a href="Simamkele Mampondo">simamkelemampondo01@gmail.com</a>
          </p>
        </div>
      </section>

    </div>
  );
}

export default App;


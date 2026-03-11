import { useNavigate } from "react-router-dom";
import "./TrekList.css";
import bgImage from "./assets/images/harihar1.jpg";
import bgImage1 from "./assets/images/Vasota.jpg";
import bgtrek from "./assets/images/bgtrek.jpg";

function TrekList() {

  const navigate = useNavigate();

  return (
    <div className="card text-bg-dark border-0 vh-100 vw-100 p-0">
      
      {/* Background */}
      <img 
        src={bgtrek} 
        className="card-img h-100 object-fit-cover"
        style={{ filter: "blur(2px)" }}
        alt="bg"
      />

      <div className="card-img-overlay d-flex justify-content-center align-items-center">
        
        <div className="trek-container d-flex flex-wrap gap-4">

          {/* Card 1 */}
          <div className="card1">
            <img className="w-100 h-50" src={bgImage1} alt="Kedarkantha Trek" />
            <h5 className="name text-dark ">Kedarkantha Trek</h5>
            <div className=" d-flex justify-content-center align-items-center">
              <p className="price ">₹1,999</p></div>
            <button 
              className="btn rounded-5 border bg-transparent text-white"
              onClick={() => navigate("/booking")}
            >
              Book
            </button>
          </div>

          {/* Card 2 */}
          <div className="card1">
            <img className="w-100 h-50" src={bgImage1} alt="Rajmachi Trek" />
            <h5 className="name text-dark">Rajmachi Trek</h5>
            <div className=" d-flex justify-content-center align-items-center">
              <p className="price ">₹1,999</p></div>
            <button 
              className="btn rounded-5 border bg-transparent text-white"
              onClick={() => navigate("/booking")}
            >
              Book
            </button>
          </div>

          {/* Card 3 */}
          <div className="card1">
            <img className="w-100 h-50" src={bgImage1} alt="Vasota Trek" />
            <h5 className="name text-dark">Rajmachi Trek</h5>
            <div className=" d-flex justify-content-center align-items-center">
              <p className="price ">₹1,999</p></div>
            <button 
              className="btn rounded-5 border bg-transparent text-white"
              onClick={() => navigate("/booking")}
            >
              Book
            </button>
          </div>
          <div className="card1">
            <img className="w-100 h-50" src={bgImage1} alt="Vasota Trek" />
            <h5 className="name text-dark">Rajmachi Trek</h5>
            <div className=" d-flex justify-content-center align-items-center">
              <p className="price ">₹1,999</p></div>
            <button 
              className="btn rounded-5 border bg-transparent text-white"
              onClick={() => navigate("/booking")}
            >
              Book
            </button>
          </div>
          <div className="card1">
            <img className="w-100 h-50" src={bgImage1} alt="Vasota Trek" />
            <h5 className="name text-dark">Rajmachi Trek</h5>
            <div className=" d-flex justify-content-center align-items-center">
              <p className="price ">₹1,999</p></div>
            <button 
              className="btn rounded-5 border bg-transparent text-white"
              onClick={() => navigate("/booking")}
            >
              Book
            </button>
          </div>
          <div className="card1">
            <img className="w-100 h-50" src={bgImage1} alt="Vasota Trek" />
            <h5 className="name text-dark">Rajmachi Trek</h5>
            <div className=" d-flex justify-content-center align-items-center">
              <p className="price ">₹1,999</p></div>
            <button 
              className="btn rounded-5 border bg-transparent text-white"
              onClick={() => navigate("/booking")}
            >
              Book
            </button>
          </div>
          <div className="card1">
            <img className="w-100 h-50" src={bgImage1} alt="Vasota Trek" />
            <h5 className="name text-dark">Rajmachi Trek</h5>
           <div className=" d-flex justify-content-center align-items-center">
              <p className="price ">₹1,999</p></div>
            <button 
              className="btn rounded-5 border bg-transparent text-white"
              onClick={() => navigate("/booking")}
            >
              Book
            </button>
          </div>
          <div className="card1">
            <img className="w-100 h-50" src={bgImage1} alt="Vasota Trek" />
            <h5 className="name text-dark">Rajmachi Trek</h5>
            <div className=" d-flex justify-content-center align-items-center">
              <p className="price ">₹1,999</p></div>
            <button 
              className="btn rounded-5 border bg-transparent text-white"
              onClick={() => navigate("/booking")}
            >
              Book
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

export default TrekList;
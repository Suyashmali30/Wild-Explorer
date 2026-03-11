import { useNavigate } from "react-router-dom";

import bgImage from "./assets/images/bghome.jpg";
function Home() {
  const navigate = useNavigate();

  return (
   
    
  <div className="card text-bg-dark border-0 vh-100 vw-100 p-0 ">
    <img src={bgImage} className="card-img h-100 object-fit-cover " 
    style={{ filter: "blur(3px)" }} alt="bg" />
    <div className="card-img-overlay  d-flex flex-column  justify-content-center align-items-center">
      <div><h1 className="card-title">Welcome to Mountain Explorer Trek Agency</h1></div>
      <div><p className="card-text">We organize the best treks in India.</p></div>
      <div>
        <button onClick={() => navigate("/treks")} className="btn rounded-5 border bg-transparent">
        Upcoming Treks
      </button></div>
    </div>
  </div>
      
    
  );
}

export default Home;
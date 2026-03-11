import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import TrekList from "./TrekList";
import BookingForm from "./BookingForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/treks" element={<TrekList />} />
        <Route path="/booking" element={<BookingForm />} />
      </Routes>
    </Router>
  );
}

export default App;
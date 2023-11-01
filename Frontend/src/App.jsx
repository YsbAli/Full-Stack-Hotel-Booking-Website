import { Routes, Route } from "react-router-dom";
import { Home } from "./Pages/Home/Home";
import HotelsList from "./Pages/Hotels List/HotelsList";
import HotelDetails from "./Pages/HotelDetails/HotelDetails";
import Login from "./Pages/Register/Login/Login";
import Signup from "./Pages/Register/SignUp/Signup";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/hotels" element={<HotelsList />}></Route>
        <Route path="/hotels/:id" element={<HotelDetails />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/signup" element={<Signup />}></Route>
      </Routes>
    </div>
  );
}

export default App;

import Header from "../../Components/Header/Header";
import Navbar from "../../Components/Navbar/Navbar";
import Featured from "../../Components/featured/Featured";

import "./Home.css";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Header />
      <div className="homeContainer">
        <Featured />
        <h1 className="home-title">Browse by property name</h1>
      </div>
    </div>
  );
};

export { Home };

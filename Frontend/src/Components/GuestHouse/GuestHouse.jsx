import GHAll from "./GHAll";
import "./GuestHouse.css";

function GuestHouse() {
  return (
    <>
      {/* <div className="guestHouseContainer">
        <div className="itemContainer">
          <img
            src="https://images.pexels.com/photos/1543447/pexels-photo-1543447.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
            alt=""
            className="img"
          />
          <span className="ghName">Apart Bijoya Apartment</span>
          <span className="ghCity">Kolkata</span>
          <span className="ghPrice">Starting from Rs 10000</span>
          <div className="ghRating">
            <button>8.9</button>
            <span>Excellent</span>
          </div>
        </div>

        <div className="itemContainer">
          <img
            src="https://images.pexels.com/photos/271795/pexels-photo-271795.jpeg?auto=compress&cs=tinysrgb&w=400&lazy=load"
            alt=""
            className="img"
          />
          <span className="ghName">Apart Bijoya Apartment</span>
          <span className="ghCity">Kolkata</span>
          <span className="ghPrice">Rs 10000</span>
          <div className="ghRating">
            <button>8.9</button>
            <span>Excellent</span>
          </div>
        </div>

        <div className="itemContainer">
          <img
            src="https://images.pexels.com/photos/12261363/pexels-photo-12261363.jpeg?auto=compress&cs=tinysrgb&w=400&lazy=load"
            alt=""
            className="img"
          />
          <span className="ghName">Apart Bijoya Apartment</span>
          <span className="ghCity">Kolkata</span>
          <span className="ghPrice">Rs 10000</span>
          <div className="ghRating">
            <button>8.9</button>
            <span>Excellent</span>
          </div>
        </div>

        <div className="itemContainer">
          <img
            src="https://images.pexels.com/photos/6970065/pexels-photo-6970065.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
            alt=""
            className="img"
          />
          <span className="ghName">Apart Bijoya Apartment</span>
          <span className="ghCity">Kolkata</span>
          <span className="ghPrice">Rs 10000</span>
          <div className="ghRating">
            <button>8.9</button>
            <span>Excellent</span>
          </div>
        </div>
      </div> */}
      <div className="MainContainer">
        <GHAll
          url="https://images.pexels.com/photos/6970065/pexels-photo-6970065.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
          name="Hotel Royal Garden"
          city="Kolkata"
          price="Staring with Rs-1000/"
          rating={8.5}
          fdback="Excelence"
        />

        <GHAll
          url="https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=400"
          name="Hotel ITC Royal Bengal"
          city="Kolkata"
          price="Staring with Rs-1000/"
          rating={8.5}
          fdback="Excelence"
        />
        <GHAll
          url="https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          name="Hotel TAJ Bengal"
          city="Kolkata"
          price="Staring with Rs-1000/"
          rating={8.5}
          fdback="Excelence"
        />
      </div>
    </>
  );
}

export default GuestHouse;

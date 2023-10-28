import "./SearchItem.css";
import { Link } from "react-router-dom";

function SearchItem({ item }) {
  return (
    <>
      <div className="SearchItemCont">
        <img src={item.photos[0]} alt="" className="search-img" />

        <div className="SearchDesc">
          <h1 className="searchtitle">{item.name}</h1>
          <span className="SearchDistancetext">{item.distance}</span>
          <span className="SearchOptions">Free airport taxy</span>
          <span className="SearchSubtitle">
            Very Peachful apartment with playground
          </span>
          <span className="SearchSubFeatures">{item.desc}</span>
          <span className="SearchCancelOptions">Free Cancellation</span>
          <span className="SrcCnclOptSubtitle">
            You can cancel later, so look at this great price todat!
          </span>
        </div>
        <div className="SearchDetails">
          {item.rating && (
            <div className="SRating">
              <span>Excellent</span>
              <button>{item.rating}</button>
            </div>
          )}
          <div className="SiDetailsText">
            <span className="Siprice">Rs{item.cheapestPrice}</span>
            <span className="SiTax">includes GST and Fees</span>
            <Link to={`/hotels/${item._id}`}>
              <button className="Sibtn">See Availability</button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default SearchItem;

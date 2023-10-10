import Navbar from "../../Components/Navbar/Navbar";
import Header from "../../Components/Header/Header";
// import Footer from "../../Components/Footer/Footer";

import "./HotelList.css";
import { useLocation, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { format } from "date-fns";
import { DateRange } from "react-date-range";

function HotelsList() {
  const location = useLocation();
  // console.log(location.state);           //insite location we have state property...

  const [place, setplace] = useState(location.state.place);
  const [date, setDate] = useState(location.state.date);
  const [bookingDetails, setbookingDetails] = useState(
    location.state.bookingDetails
  );

  return (
    <div>
      <Navbar />
      <Header type="showlist" />

      <div className="ListContainer">
        <div className="ListWrapper">
          <div className="listSearch">
            <h1 className="Search-title">Search Hotels</h1>
            <div className="SearchItem">
              <label htmlFor="">Destination</label>
              <input type="text" placeholder={place} name="" id="" />
            </div>
            <div className="SearchItem">
              <label htmlFor="">Check in Date</label>
              <span>{`${format(date[0].startDate, "dd/MM/yyyy")} to ${format(
                date[0].endDate,
                "dd/MM/yyyy"
              )}`}</span>
              <DateRange
                onChange={(i) => setDate([i.selection])}
                minDate={new Date()}
                ranges={date}
              />
            </div>
          </div>
          <div className="listSearchItems">Search Items</div>
        </div>
      </div>

      {/* <Footer /> */}
    </div>
  );
}

export default HotelsList;

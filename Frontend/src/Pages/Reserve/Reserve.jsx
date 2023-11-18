import { useContext, useState } from "react";
import useFetch from "../../../CustomHooks/useFetch";
import "./Reserve.css";

import { SearchContext } from "../../context/SearchContext";

import { AiOutlineFullscreenExit } from "react-icons/ai";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Reserve = ({ setOpen, hotelId }) => {
  const { data } = useFetch(
    `http://localhost:8080/api/hotels/rooms/${hotelId}`
  );

  const [selectedRooms, setSelectedRooms] = useState([]);

  const navigate = useNavigate();

  const HandleSelectRoom = (e) => {
    const checkedRooms = e.target.checked;
    const value = e.target.value;
    setSelectedRooms(
      checkedRooms
        ? [...selectedRooms, value]
        : selectedRooms.filter((item) => item !== value)
    );
  };

  // console.log(selectedRooms);

  const { date } = useContext(SearchContext);

  const GetDatesInRange = (startData, endData) => {
    const start = new Date(startData);
    const end = new Date(endData);

    const date = new Date(start.getTime());

    const dates = [];

    while (date <= end) {
      dates.push(new Date(date).getTime());
      date.setDate(date.getDate() + 1);
    }

    return dates;
  };

  const allDates = GetDatesInRange(date[0].startDate, date[0].endData);

  // console.log(allDates);

  const IsAvailableDates = (roomNumber) => {
    const isFound = roomNumber.unavailableDates.some((date) =>
      allDates.includes(new Date(date).getTime())
    );

    return !isFound; // if the date is includes then isFound is true then the date is not available
  };

  const HandleBookRoom = async () => {
    try {
      await Promise.all(
        selectedRooms.map((roomId) => {
          const res = axios.patch(
            `http://localhost:8080/api/rooms/availability/${roomId}`,
            { dates: allDates }
          );

          return res.data;
        })
      );
      alert("Room is Booked!");
      setOpen(false);
      navigate("/");
    } catch (err) {
      return err;
    }
  };

  return (
    <div className="reserve">
      <div className="Reserve-container">
        <AiOutlineFullscreenExit
          className="rclose"
          onClick={() => setOpen(false)}
        />
        <span>Select Your Rooms: </span>
        {data.map((item, i) => (
          <div className="roomItem" key={i}>
            <div className="roomInfo">
              <div className="roomTitle">{item.title}</div>
              <div className="roomDesc">{item.description}</div>
              <div className="roomMaxPeople">
                Max People : <b>{item.maxPeople}</b>
              </div>
              <div className="roomPrice">{item.price}</div>
            </div>
            <div className="SelectRooms">
              {item.roomNumbers.map((roomNum, i) => (
                <div className="room" key={i}>
                  <label htmlFor="">{roomNum.number}</label>
                  <input
                    type="checkbox"
                    value={roomNum._id}
                    onChange={HandleSelectRoom}
                    disabled={!IsAvailableDates(roomNum)}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        <button className="roomButton" onClick={HandleBookRoom}>
          Reserve Now!
        </button>
      </div>
    </div>
  );
};

export default Reserve;

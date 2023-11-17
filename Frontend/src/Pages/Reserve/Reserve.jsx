import { useState } from "react";
import useFetch from "../../../CustomHooks/useFetch";
import "./Reserve.css";

import {
  AiOutlineArrowLeft,
  AiOutlineArrowRight,
  AiOutlineFullscreenExit,
} from "react-icons/ai";

const Reserve = ({ setOpen, hotelId }) => {
  const { data, loading, error } = useFetch(
    `http://localhost:8080/api/hotels/room/${hotelId}`
  );

  const [selectedRooms, setSelectedRooms] = useState([]);

  const HandleSelectRoom = (e) => {
    const checkedRooms = e.target.checked;
    const value = e.target.value;
    setSelectedRooms(
      checkedRooms
        ? [...selectedRooms, value]
        : selectedRooms.filter((item) => item !== value)
    );
  };

  console.log(selectedRooms);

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
            {item.roomNumbers.map((roomNum, i) => (
              <div className="room" key={i}>
                <label htmlFor="">{roomNum.number}</label>
                <input
                  type="checkbox"
                  value={roomNum._id}
                  onChange={HandleSelectRoom}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reserve;

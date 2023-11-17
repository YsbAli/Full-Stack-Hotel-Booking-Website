import "./Reserve.css";

import {
  AiOutlineArrowLeft,
  AiOutlineArrowRight,
  AiOutlineFullscreenExit,
} from "react-icons/ai";

const Reserve = ({ setOpen, hotelId }) => {
  return (
    <div className="reserve">
      <div className="Reserve-container">
        <AiOutlineFullscreenExit
          className="rclose"
          onClick={() => setOpen(false)}
        />
        <span>Select Your Rooms: </span>
      </div>
    </div>
  );
};

export default Reserve;

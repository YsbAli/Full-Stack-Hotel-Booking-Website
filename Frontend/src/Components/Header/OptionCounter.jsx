import { useState } from "react";

export default function OptionsCounter({ props }) {
  const [counter, setCounter] = useState(0);

  const HandleCounterAdd = () => {
    setCounter(counter + 1);
  };
  const HandleCounterDec = () => {
    setCounter(counter + 1);
  };

  return (
    <>
      <div className="options">
        <div className="option-items">
          <span className="option-text">{props.children}</span>
          <div className="optionCounter">
            <button onClick={HandleCounterAdd} className="option-counter-btn">
              -
            </button>
            <span className="option-counter-number">{counter}</span>
            <button onClick={HandleCounterDec} className="option-counter-btn">
              +
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

import "./index.css";
import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleDecrease = () => {
    setCount(count - 1);
  };

  const handleRestart = () => {
    setCount(0);
  };

  const handleIncrease = () => {
    setCount(count + 1);
  };

  return (
    <div className="main-container">
      <div className="counter-card">
        <h1>React Counter application</h1>
        <p className="count">{count}</p>

        <button className="button dec" onClick={handleDecrease}>
          Decrease
        </button>
        <button className="button restart" onClick={handleRestart}>
          Restart
        </button>
        <button className="button inc" onClick={handleIncrease}>
          Increase
        </button>
      </div>
    </div>
  );
};

export default Counter;

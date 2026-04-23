import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [initialTime, setInitialTime] = useState(0);
  const [remainingTime, setRemainingTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [mesage, setMesage] = useState("");
  const [minRemainng, setMinRemainng] = useState(0);
  const [secRemainng, setSecRemainng] = useState(0);

  const minRef = useRef();
  const secRef = useRef();
  let intervalIdRef = useRef();

  function inToSecond(min, sec) {
    return min * 60 + sec;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const min = Number(minRef.current.value);
    const sec = Number(secRef.current.value);
    if (min < 0 || sec < 0) {
      setMesage("Enter a valid number");
      setIsRunning(false);
    } else {
      const total = inToSecond(min, sec);
      setInitialTime(total);
      setRemainingTime(total);
      setIsRunning(true);
      setMesage("");
    }
  }

  function handlePush() {
    if (isRunning) {
      setIsRunning(false);
      setMesage("");
    }
  }

  function handleReset() {
    setIsRunning(false);
    setRemainingTime(initialTime);
    setMesage("");
  }

  function handleResume() {
    if (!isRunning) {
      setIsRunning(true);
      setMesage("");
    }
  }

  function handleDelete() {
    setIsRunning(false);
    setRemainingTime(0);
  }

  useEffect(() => {
    if (!isRunning || remainingTime <= 0) {
      return;
    }
    intervalIdRef.current = setInterval(() => {
      setRemainingTime((prev) => {
        const newtime = prev - 1;
        if (newtime <= 0) {
          setIsRunning(false);
          setMesage("time's up!");
          return 0;
        }
        return newtime;
      });
    }, 1000);

    return () => {
      clearInterval(intervalIdRef.current);
    };
  }, [isRunning]);

  useEffect(() => {
    const min = Math.floor(remainingTime / 60);
    const sec = remainingTime % 60;
    setMinRemainng(min);
    setSecRemainng(sec);
  }, [remainingTime]);

  return (
    <>
      <h1>
        {String(minRemainng).padStart(2, "0")} :{" "}
        {String(secRemainng).padStart(2, "0")}{" "}
      </h1>
      <p>{mesage}</p>
      {!isRunning && remainingTime <= 0 && (
        <form onSubmit={handleSubmit}>
          <label htmlFor="minInput">Enter Timer</label>
          <div>
            <input
              ref={minRef}
              id="minInput"
              type="number"
              placeholder="min"
            ></input>
            <span>:</span>
            <label htmlFor="secInput"></label>
            <input
              ref={secRef}
              id="secInput"
              type="number"
              placeholder="sec"
            ></input>
          </div>
          <button className="start" type="submit">
            start
          </button>
        </form>
      )}

      {!isRunning && remainingTime > 0 && (
        <>
          <button onClick={handleReset}>Reset</button>
          <button onClick={handleResume}>Resume</button>
          <div className="delete" onClick={handleDelete}>
            Delete
          </div>
        </>
      )}
      {isRunning && (
        <>
          <button onClick={handleReset}>Reset</button>
          <button onClick={handlePush}>Push</button>
          <div className="delete" onClick={handleDelete}>
            Delete
          </div>
        </>
      )}
    </>
  );
}

export default App;

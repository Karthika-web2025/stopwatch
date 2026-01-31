import { useEffect, useState } from "react";

function App() {
  const [minutes, setminutes] = useState(0);
  const [seconds, setseconds] = useState(0);
  const [started, setstarted] = useState(false);

  const handleStart = () => {
    setstarted(true);
  };

  const handleStop = () => {
    setstarted(false);
  };

  const handleReset = () => {
    setstarted(false);
    setminutes(0);
    setseconds(0);
  };

  useEffect(() => {
    let interval = null;

    if (started) {
      interval = setInterval(() => {
        setseconds((prev) => {
          if (prev === 59) {
            setminutes((m) => m + 1);
            return 0;
          }
          return prev + 1;
        });
      }, 1000); 
    }

    return () => clearInterval(interval);
  }, [started]);

  return (
    <div>
      <h1>Stopwatch</h1>

      
        Time: {String(minutes).padStart(1, "0")}:
        {String(seconds).padStart(2, "0")}
      <br></br>
      <br></br>
      {!started ? (
        <button onClick={handleStart}>Start</button>
      ) : (
        <button onClick={handleStop}>Stop</button>
      )}

      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default App;

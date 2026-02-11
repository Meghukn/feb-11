import { useState, use, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home'
import Posts from './pages/Posts'


function App() {
  // const [count, setCount] = useState(0);

  // console.log(useState(0));
  // function Increase() {
  //   setCount(count + 1);
  // }
  
  // return (
  //   <>
  //   <h1>Count :{count}</h1>
  //   <button onClick={Increase}>Increase</button>
  //   </>
    
  // );


  // const [name, setName] = useState("Meghana");

  // return (
  //   <>
  //   <h1>Hello {name}</h1>
  //   <button onClick={() => setName("Meghu")}>Change Name</button>
  //   </>
  // );

  // let count = 0;
  // function test() {
  //   let count = 0;
  //   count++;
  //   console.log(count);
  // }

  // return (
  //   <>
  //   <h1>Count :{count}</h1>
  //   <button onClick={test}>Increase</button>
  //   </>
  // );

  // const [color, setColor] = useState("red");

  // return (
  //   <>
  //   <h1 style={{color: color}}>Hello World</h1>
  //   <button onClick={() => setColor("blue")}>Change Color</button>
  //   </>
  // );

  // function Counter() {
  //   const [count, setCount] = useState(0);
  //   return (
  //     <>
  //     <button onClick={() => setCount(count + 1)}>{count}</button>
  //     </>
  //   );
  // }

  // return (
  //   <>
  //   <Counter />
  //   <Counter />
  // </>
  // );

  // const [battery, setBattery] = useState(50);
  // const [isCharging, setIsCharging] = useState(false);
  // const [temperature, setTemperature] = useState(25);
  // const [mode, setMode] = useState("Slow");

  // function changeBattery() {
  //   const increment = mode === "fast" ? 20 : 10;
  //   setBattery((prevBattery) => Math.min(prevBattery + increment, 100));
  //   setIsCharging(true);
  //   setTemperature((prevTemp) => prevTemp + 1);

  //   // setBattery((prevBattery) => {
  //   //   return Math.min(prevBattery + 10, 100);   // to ensure battery does not exceed 100 without using if condition
  //   //   // if (prevBattery >= 90) {            
  //   //   //   return 100;
  //   //   // }
  //   //   // return prevBattery + 10;
  //   // });
  //   // if (battery >= 100) {
  //   //   alert("Battery is fully charged!");    //we can add alert 
  //   // }
  // }

  // function dischangeBattery() {
  //   setBattery((prevBattery) => Math.max(prevBattery - 10, 0));
  //   setIsCharging(false);
  //   setTemperature((prevTemp) => prevTemp - 1);

  //   // setBattery((prevBattery) => {
  //   //   return Math.max(prevBattery - 10, 0);   // to ensure battery does not go below 0 without using if condition
  //   //   // if (prevBattery <= 10) {              
  //   //   //   return 0;
  //   //   // }
  //   //   // return prevBattery - 10;
  //   // });
  //   // if (battery <= 0) {
  //   //   alert("Battery is fully discharged!");
  //   // }
  // } 

  // const batteryClass =
  //   battery > 70 ? "high": battery > 30 ? "medium" : "low";
  // return (
  //   <>
  //   <div>
  //     <h1 className={batteryClass}>Battery : {battery} %</h1>
  //       <p>Status : {isCharging ? "Charging" : "Not Charging"} </p>
  //     <p>Temperature : {temperature}°C</p>
  //     {battery === 100 && <p>Battery is fully charged!</p>}
  //     {battery === 0 && <p>Battery is fully discharged!</p>}
  //     {/* <div className='battery-bar'>
  //       <div style = {{
  //         width: `${battery}%`,
  //         height: '100%',
  //         backgroundColor: battery > 20 && battery <75 ? 'yellow' : battery >= 75 ? 'green':  'red',  //backgroundColor : battery <30 ? 'red' : battery < 70 ? 'yellow' : 'green'  ths can be used instead of above line
  //       }} />
  //     </div> */}

      
  //     <button onClick={changeBattery} disabled={battery===100} >Charge Battery</button>
  //     <button onClick={dischangeBattery} disabled={battery===0}>Discharge Battery</button>
  //     <button onClick={() => setMode(mode === "fast" ? "slow" : "fast")}>{mode}</button>
  //   </div>
  //   </>
  // );

  // const [battery, setBattery] = useState(50);
  // const [mode, setMode] = useState("slow");

  // useEffect(() => {
  //   console.log("Battery level changed", battery);//side effects
  // },[battery,mode]); //dependency array
  // return (
  //   <div>
  //     <h1>Battery : {battery} %</h1>
  //     <button onClick={() => setBattery(battery + 10)}>Charge Battery</button>
  //     <button onClick={() => setBattery(battery - 10)}>Discharge Battery</button>
  //     <button onClick={() => setMode(mode === "fast" ? "slow" : "fast")}>{mode}</button>
  //   </div>
  // );

  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchStations() {
      // const response = await fetch('https://jsonplaceholder.typicode.com/users');
      // const data = await response.json();

      //setLoading(true);


      // const mockData = [
      //   { id: 1, name: 'Station A', location: 'Downtown'},
      //   { id: 2, name: 'Station B', location: 'Uptown'},
      //   { id: 3, name: 'Station C', location: 'Suburbs'},
      // ];
      
      // await new Promise((resolve) => setTimeout(resolve, 2000));

      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();

        if (data.length === 0) {
          throw new Error('No stations found');
        }
        setStations(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }

      //setStations(mockData);
      setLoading(false);
    }
    fetchStations();
    // console.log(stations);
  }, []);

  return (
    <div>
      <h1>EV Charging Stations</h1>

      {loading && <p>Loading...</p>}

      {error && <p style={{color: "red"}}>{error} </p>}

      {!loading && !error && 
      stations.map((station) => (
        <div key={station.id} className="station-card">
          <h2>{station.name}</h2>
          <p>{station.email}</p>
          <p>{station.location}</p>
        </div>
      ))}
    </div>
  );

}
export default App
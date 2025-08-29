import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // Prompt player names once when component loads
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");

  useEffect(() => {
    const player1 = prompt("Player1 Name: ") || "Player 1";
    const player2 = prompt("Player2 Name: ") || "Player 2";
    setP1(player1);
    setP2(player2);
  }, []);

  // State for dice numbers
  const [dice1, setDice1] = useState(6);
  const [dice2, setDice2] = useState(6);

  // State for result message
  const [result, setResult] = useState("Let's Start");

  // Roll dice function
  const rollDice = () => {
    const rand1 = Math.floor(Math.random() * 6) + 1;
    const rand2 = Math.floor(Math.random() * 6) + 1;

    setDice1(rand1);
    setDice2(rand2);

    if (rand1 > rand2) {
      setResult(`${p1} Wins!! 🎉`);
    } else if (rand2 > rand1) {
      setResult(`${p2} Wins!! 🎉`);
    } else {
      setResult("Draw 🤝");
    }
  };

  return (
    <div className="App">
      <section>
        <div className="container">
          <h1 className="title">Roll Out!</h1>
          <h1 className="intro">{result}</h1>
          <button className="btn btn-info" onClick={rollDice}>
            Roll
          </button>
        </div>

        <div className="dice-wrapper">
          <div className="dice">
            <h2 className="player">{p1}</h2>
            <img src={`images/dice${dice1}.png`} alt="dice" />
          </div>
          <div className="dice">
            <h2 className="player">{p2}</h2>
            <img src={`images/dice${dice2}.png`} alt="dice" />
          </div>
        </div>
      </section>

      <footer>
        © 2021{" "}
        <a href="https://azizshahdawala-aboutme.herokuapp.com/">
          Aziz Shahdawala
        </a>{" "}
        All Rights Reserved
      </footer>
    </div>
  );
}

export default App;

import { useEffect, useState } from "react";
import Game from "./Game";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [config, setConfig] = useState(null);
  const [games, setGames] = useState([]);

  const generateGame = async () => {
    const res = await fetch("http://localhost:8000/generate-game", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });

    const data = await res.json();
    setConfig(data.config);
    loadGames();
  };

  const loadGames = async () => {
    const res = await fetch("http://localhost:8000/games");
    setGames(await res.json());
  };

  const loadGameById = async (id) => {
    const res = await fetch(`http://localhost:8000/games/${id}`);
    setConfig(await res.json());
  };

  useEffect(() => {
    loadGames();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>🎮 AI Game Generator</h1>

      <input
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Describe your game..."
      />
      <button onClick={generateGame}>Generate & Save</button>

      <h2>Saved Games</h2>
      {games.map((g) => (
        <div key={g.id}>
          <button onClick={() => loadGameById(g.id)}>
            ▶ {g.prompt}
          </button>
        </div>
      ))}

      {config && <Game config={config} />}
    </div>
  );
}

import { useState, useEffect } from "react";
import Game from "./Game";

export default function App() {
  const [user, setUser] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [games, setGames] = useState([]);
  const [config, setConfig] = useState(null);

  const login = async () => {
    const res = await fetch("http://localhost:8000/login", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ username: "demo", password: "demo123" })
    });
    setUser(await res.json());
  };

  const generateGame = async () => {
    const res = await fetch("http://localhost:8000/generate-game", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ prompt, user_id: user.user_id })
    });
    setConfig(await res.json());
    loadGames();
  };

  const loadGames = async () => {
    const res = await fetch(`http://localhost:8000/my-games/${user.user_id}`);
    setGames(await res.json());
  };

  if (!user) return <button onClick={login}>Login</button>;

  return (
    <div>
      <h2>Welcome, {user.username}</h2>

      <input
        placeholder="Describe game..."
        value={prompt}
        onChange={e => setPrompt(e.target.value)}
      />
      <button onClick={generateGame}>Generate Game</button>

      <h3>My Games</h3>
      {games.map(g => <div key={g.id}>{g.prompt}</div>)}

      {config && <Game config={config} />}
    </div>
  );
}

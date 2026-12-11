
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/health`
        );

        if (!response.ok) {
          throw new Error("Backend or database unavailable");
        }

        const data = await response.json();
        setHealth(data);
      } catch (err) {
        setError(err.message);
      }
    };

    checkBackend();
  }, []);

  return (
    <main className="app">
      <section className="hero">
        <span className="brand">✦ Deliberate.ai</span>

        <h1>Learn smarter.<br />Understand deeper.</h1>

        <p>
          Your personal AI tutor, built around your own
          study material.
        </p>

        <div className="status">
          <span
            className={`dot ${health ? "online" : "offline"}`}
          />

          {health
            ? `API: Online | Database: ${health.database}`
            : error || "Connecting to backend..."}
        </div>
      </section>
    </main>
  );
}

export default App;

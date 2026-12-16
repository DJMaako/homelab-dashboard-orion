import { useEffect, useState } from "react";
import { getBackendHealth } from "./services/api";

function App() {
  const [backendStatus, setBackendStatus] = useState("checking");
  const [backendMessage, setBackendMessage] = useState("");

  useEffect(() => {
    async function checkBackend() {
      try {
        const data = await getBackendHealth();

        setBackendStatus("online");
        setBackendMessage(data.message);
      } catch (error) {
        setBackendStatus("offline");
        setBackendMessage("Backend connection failed");
      }
    }

    checkBackend();
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>

      <h2>Backend Status</h2>

      <p>Status: {backendStatus}</p>

      <p>{backendMessage}</p>
    </div>
  );
}

export default App;

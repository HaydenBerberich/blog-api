import { Outlet } from "react-router";
import { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function getUser() {
      const token = localStorage.getItem("token");

      if (!token) return;

      const response = await fetch(`${import.meta.env.VITE_API_URL}/users/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data);
      }
    }

    getUser();
  }, []);

  return (
    <>
      <NavBar />
      <Outlet context={{ user, setUser }} />
    </>
  );
}

export default App;

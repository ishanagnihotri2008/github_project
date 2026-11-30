
import "./App.css";
import { useState } from "react";

const App = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  async function searchUser(e) {
    e.preventDefault();

    setLoading(true);

    try {
      let url = `https://api.github.com/users/${encodeURIComponent(username)}`;

      const res = await fetch(url);

      if (!res.ok) throw new Error("User not found");

      const data = await res.json();
      setUser(data);
    } catch (error) {
      setUser(null);
      alert("User not found");
    }

    setLoading(false);
  }

  return (
    <>
      <div className="container">
        <h1>Github Profile VIEW</h1>

        <form onSubmit={searchUser}>
          <input
            type="search"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter GitHub username"
          />

          <button type="submit">Search</button>
        </form>

        {loading && <p>Loading...</p>}

        {user && (
          <div>
            <img src={user.avatar_url} width="100" alt="Profile" />
            <h2>{user.name}</h2>
            <h3>{user.login}</h3>
            <a href={user.html_url} target="_blank">View Github Profile</a>
          </div>
        )}
      </div>
    </>
  );
};

export default App;

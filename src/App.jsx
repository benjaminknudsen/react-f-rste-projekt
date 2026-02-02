import "./App.css";
import User from "./Components/User";
import { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Fetch data from API
    fetchUsers();
  }, []);

  async function fetchUsers() {
    const response = await fetch(
      "https://raw.githubusercontent.com/cederdorff/race/master/data/users.json",
    );
    const data = await response.json();
    setUsers(data);
    console.log(data);
  }

  return (
    <>
      <h1>Min første reacts app</h1>
      <h2>Hej Benjamin</h2>
      <p>Og god weekend</p>

      <main className="App"> 
        <section className="grid">
          {users.map((user) => (
            <div key={user.id}>
              <User key={user.id} name={user.name} mail={user.mail} image={user.image} />
              <h2>Hello, {user.name} !!!</h2>
              <p>Your email is {user.mail}</p>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}

export default App;

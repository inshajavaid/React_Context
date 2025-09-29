//import React from "react";

/*Define the props type
type NavbarProps = {
  title: string; // this prop will be passed from App
  user?: string; // optional prop
};


function Navbar({title,user}:NavbarProps): JSX.Element {
  return (
    <nav style={{ background: "lightblue", padding: "10px" }}>
      <h3>{title}</h3>
      {user && <p>Welcome, {user}!</p>}
    </nav>
  );
}

export default Navbar;*/
import React, { useContext } from "react";
import { UserContext } from "../userContext"

function Navbar(): JSX.Element {
  const context = useContext(UserContext);

  if (!context) return <></>; // safety check
  const { user, setUser } = context;

  return (
    <nav style={{ backgroundColor: "#f2f2f2", padding: "10px" }}>
      <h2>My React App</h2>
      <p>Welcome, {user}!</p>
      <button onClick={() => setUser("Ali")}>Change User</button>
    </nav>
  );
}

export default Navbar;


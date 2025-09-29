//import React from "react";
//import Navbar from "./components/Navbar";

//function App(): JSX.Element {
  //return (
   // <div>
    //  {/* Pass the title prop to Navbar */}
      //<Navbar  title= "My React App" user="insha"/>
     // <h1>Hello, this is my React + TypeScript App!</h1>
    //</div>
 // );
//}

//export default App;

import React, { useContext } from "react";
import Navbar from "./components/Navbar";
import { UserContext } from "./userContext";

function App(): JSX.Element {
  const context = useContext(UserContext);

  return (
    <>
      <Navbar />
      <h1>Hello, this is my React + TypeScript App!</h1>
      {context && <p>Current User in App: {context.user}</p>}
    </>
  );
}

export default App;



/*import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";*/

//ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
//  <React.StrictMode>
//    <App />
//  </React.StrictMode>
//);
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { UserProvider } from "../src/userContext"; // import context provider

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <UserProvider>
      <App />

     <h1>Hello, this is my React + TypeScript App!</h1> 
    </UserProvider>
  </React.StrictMode>
);


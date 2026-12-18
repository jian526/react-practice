import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import "./index.css";
// import UserCssApp from "./03_css/UserCssApp";
import { UserEventApp } from "./04_event/UserEventApp";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <SimpleApp/> */}
    {/* <BookApp/> */}
    {/* <UserCssApp/> */}
    <UserEventApp/>
  </StrictMode>,
);

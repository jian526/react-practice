import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import "./index.css";
// import UserCssApp from "./03_css/UserCssApp";
// import { UserEventApp } from "./04_event/UserEventApp";
// import TimeApp from "./04_event/TimeApp";
import MenuMainApp from "./05_menu/MenuMainApp";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <SimpleApp/> */}
    {/* <BookApp/> */}
    {/* <UserCssApp/> */}
    {/* <UserEventApp /> */}
    {/* <TimeApp></TimeApp> */}
    <MenuMainApp />
  </StrictMode>,
);

import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import { tracker } from "./utils/tracker";

import "./index.css";

tracker.init(import.meta.env.VITE_MIXPANEL_TOKEN);

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <App />
);

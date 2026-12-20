import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

document.documentElement.dataset.ready = ""; // tells the timer in index.html that scripts arrived

const el = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;
// The build writes the page into index.html (prerender.mjs); the dev server does not.
if (el.firstElementChild) hydrateRoot(el, app);
else createRoot(el).render(app);

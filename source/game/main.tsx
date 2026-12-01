import Layout from "./Layout";
import { initializeGame } from "./runtime.js";
import { mountControllerPage } from "../shared/mount";
import { initializeGameChrome } from "./chrome";
document.body.classList.add("game-shell");
mountControllerPage(<Layout />, () => {
  initializeGame();
  initializeGameChrome();
});

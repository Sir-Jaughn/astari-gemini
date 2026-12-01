import Layout from "./Layout";
import { initializeGame } from "./runtime.js";
import { mountControllerPage } from "../shared/mount";
document.body.classList.add('game-shell');
mountControllerPage(<Layout />, initializeGame);

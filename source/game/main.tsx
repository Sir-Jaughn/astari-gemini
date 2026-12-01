import Layout from "./Layout";
import { initializeGame } from "./runtime.js";
import { mountControllerPage } from "../shared/mount";
mountControllerPage(<Layout />, initializeGame);

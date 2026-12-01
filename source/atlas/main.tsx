import Layout from "./Layout";
import { initializeAtlas } from "./runtime.js";
import { mountControllerPage } from "../shared/mount";
mountControllerPage(<Layout />, initializeAtlas);

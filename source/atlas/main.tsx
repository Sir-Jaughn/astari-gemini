import Layout from "./Layout";
import { initializeAtlas } from "./runtime.js";
import { mountControllerPage } from "../shared/mount";
document.body.classList.add('atlas-shell');
mountControllerPage(<Layout />, initializeAtlas);

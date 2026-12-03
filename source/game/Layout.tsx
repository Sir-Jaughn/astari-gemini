// Stable layout: the existing controller manages dynamic content after mount.
import GeminiBackdrop from "./components/GeminiBackdrop";
import SkipLink from "./components/SkipLink";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import SearchDialog from "./components/SearchDialog";
import WeaponDialog from "./components/WeaponDialog";
import StatDialog from "./components/StatDialog";
import Noscript from "./components/Noscript";
import NewOverseerDialog from "./components/NewOverseerDialog";
import Footer from "./components/Footer";
import ContractBrief from "./components/ContractBrief";
import ContractAuth from "./components/ContractAuth";
import ContractMapDialog from "./components/ContractMapDialog";
import BackToTop from "../shared/BackToTop";
export default function Layout() {
  return (
    <>
      <GeminiBackdrop />
      <SkipLink />
      <Header />
      <MainContent />
      <SearchDialog />
      <WeaponDialog />
      <StatDialog />
      <Noscript />
      <NewOverseerDialog />
      <Footer />
      <ContractBrief />
      <ContractAuth />
      <ContractMapDialog />
      <BackToTop />
    </>
  );
}

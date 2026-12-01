// Stable layout: the existing controller manages dynamic content after mount.
import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
export default function Layout() {
  return (
    <>
      <Header />
      <Main />
      <Footer />
    </>
  );
}

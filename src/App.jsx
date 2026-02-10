import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Shop from "./components/Shop";
import Signin from "./components/Signin";

function Layout() {
  const location = useLocation();
  const hideHeaderFooter = location.pathname === "/signin";

  return (
    <>
      {!hideHeaderFooter && <Header />}

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Shop />
            </>
          }
        />
        <Route path="/signin" element={<Signin />} />
      </Routes>

      {!hideHeaderFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Home from "./components/pages/Home";
// import Shop from "./components/ui/Shop";
import Signin from "./components/pages/Signin";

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
              <Home/>
              {/* <Shop /> */}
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

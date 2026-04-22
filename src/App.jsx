import Navbar from "./Components/Navbar";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Components/Footer";

function App() {
  const location = useLocation();
  const hideFooter = location.pathname === "/login" || location.pathname === "/registration";
  return (
    <div className="min-h-screen bg-dark-900 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}

export default App;

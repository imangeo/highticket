import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import StrategyCall from "./pages/StrategyCall";
import GlobalToast from "./components/ui/GlobalToast";

function App() {
  return (
    <Router>
      {/* Notification Toast globale conservée */}
      <GlobalToast />

      <div className="min-h-screen flex flex-col font-sans text-white bg-[#06070c]">
        <Header />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/appel-strategique" element={<StrategyCall />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

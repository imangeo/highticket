import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import StrategyCall from "./pages/StrategyCall";
import GlobalToast from "./components/ui/GlobalToast";
import { PageTransitionProvider } from "./components/ui/PageTransition";
import Thanks from "./pages/Thanks";

function App() {
  return (
    <Router>
      <PageTransitionProvider>
        {/* Notification Toast globale */}
        <GlobalToast />

        <div className="min-h-screen flex flex-col font-sans text-white bg-[#06070c]">
          <Header />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/appel-strategique" element={<StrategyCall />} />
              <Route path="/thanks" element={<Thanks />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </PageTransitionProvider>
    </Router>
  );
}

export default App;

import { Navigate, Route, Routes } from "react-router-dom";

import Footer from "./components/footer";
import Navbar from "./components/navbar";
import Apply from "./pages/apply";
import Contact from "./pages/contact";
import Dashboard from "./pages/dashboard";
import Home from "./pages/home";
import Internship from "./pages/internship";
import Verify from "./pages/verify";

const App = () => {
  return (
    <div className="min-h-screen bg-[#07111f] text-slate-100">
      <Navbar />
      <main className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/internships" element={<Internship />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/verify/:id" element={<Verify />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;

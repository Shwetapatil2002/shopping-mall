import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import MensWear from './pages/MensWear';
import KidsWear from './pages/KidsWear';
import Textiles from './pages/Textltiles';
import Contact from './pages/Contact';
import WomensWear from './pages/WomensWear';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
function App() {
  const appStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
  };

  const mainStyle = {
    flex: '1',
  };

  return (
    <Router>
      <div style={appStyle}>
        <Header />
        <main style={mainStyle}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mens-wear" element={<MensWear />} />
              <Route path="/women" element={<WomensWear />} />
            <Route path="/kids-wear" element={<KidsWear />} />
            <Route path="/textiles" element={<Textiles />} />
            <Route path="/contact" element={<Contact />} />

              {/* Admin Routes */}
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

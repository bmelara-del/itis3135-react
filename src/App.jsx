import { Navigate, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Contract from './pages/Contract';
import Survey from './pages/Survey';
import Gallery from './pages/Gallery';
import Inventory from './pages/Inventory';
import Instructions from './pages/Instructions';
import Highlight from './pages/Highlight';
import Product from './pages/Product';
import Cards from './pages/Cards';
import Documentation from './pages/Documentation';
import IntroForm from './pages/IntroForm';
import WebsiteEvaluations from './pages/WebsiteEvaluations';
import Hobby from './pages/Hobby';
import Slideshow from './pages/Slideshow';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contract" element={<Contract />} />
        <Route path="/survey" element={<Survey />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/instructions" element={<Instructions />} />
        <Route path="/highlight" element={<Highlight />} />
        <Route path="/product" element={<Product />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/documentation" element={<Documentation />} />
        <Route path="/intro-form" element={<IntroForm />} />
        <Route path="/website-evaluations" element={<WebsiteEvaluations />} />
        <Route path="/hobby" element={<Hobby />} />
        <Route path="/slideshow" element={<Slideshow />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

import { HashRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import OrderPage from "./pages/OrderPage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import RefundPolicy from "./pages/RefundPolicy";
import BlogIndex from "./pages/BlogIndex";
import BlogPost1 from "./pages/BlogPost1";
import BlogPost2 from "./pages/BlogPost2";
import BlogPost3 from "./pages/BlogPost3";
import FloatingContactButton from "./components/FloatingContactButton";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/refunds" element={<RefundPolicy />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/spotify-royalty-calculator-how-much-does-spotify-pay" element={<BlogPost1 />} />
        <Route path="/blog/how-to-get-more-streams-on-spotify" element={<BlogPost2 />} />
        <Route path="/blog/how-to-increase-spotify-monthly-listeners" element={<BlogPost3 />} />
      </Routes>
      <FloatingContactButton />
    </HashRouter>
  );
}

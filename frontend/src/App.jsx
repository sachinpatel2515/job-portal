
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import SkipToContent from "./components/common/SkipToContent";
import RouteAccessibility from "./components/common/RouteAccessibility";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <RouteAccessibility />
      <SkipToContent />

      <Navbar />

      <div
        id="main-content"
        tabIndex={-1}
        className="flex-1 scroll-mt-24 focus:outline-none"
      >

        <AppRoutes />

      </div>

      <Footer />

      <BackToTop />

    </div>
  );
}

export default App;

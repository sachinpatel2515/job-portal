
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <div className="flex flex-col min-h-screen">

      <Navbar />

      <div className="flex-1">
        <AppRoutes />
      </div>

      <Footer />

      <BackToTop />

    </div>
  );
}

export default App;

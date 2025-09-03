import Header from "../components/Header";
import Features from "../components/Feature";
import Links from "../components/Links";
import Footer from "../components/Footer";
import Decorative from "../components/Decorative";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
      <Header />
      <Features />
      <Links />
      <Footer />
      <Decorative />
    </div>
  );
}

export default App;

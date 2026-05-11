import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";
import ProductSection from "./Components/ProductSection";

function App() {
  return (
    <div className="bg-[#1F1F1E] min-h-screen w-full">
      <Navbar />
      <Hero />
      <ProductSection />
    </div>
  );
}

export default App;

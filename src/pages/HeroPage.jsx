import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import BgGradient from "../components/BgGradient";

const HeroPage = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      

      <BgGradient />

 
      <div className="relative z-10">
        <NavBar />
        <Hero />
      </div>

    </div>
  );
};

export default HeroPage;

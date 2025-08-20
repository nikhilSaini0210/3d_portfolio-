import { BrowserRouter } from "react-router-dom";
import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  StarsCanvas,
  Tech,
  Works,
} from "./components";
import herobg from "./assets/herobg.png";
import { colors } from "./utils/helper";

const App = () => {
  return (
    <BrowserRouter>
      <div
        className="relative z-0"
        style={{
          backgroundColor: colors.primary,
        }}
      >
        <div
          className="bg-cover bg-no-repeat bg-center"
          style={{ backgroundImage: `url(${herobg})` }}
        >
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Tech />
        <Works />
        <Feedbacks />
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;

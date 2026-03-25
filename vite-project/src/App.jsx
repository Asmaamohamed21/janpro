import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar/NavBar";
import Home from "./components/Home/Home";
import HomePage from "./components/HomePage/HomePage";
import WhoWeAre from "./components/WhoWeAre/WhoWeAre";
import OurServices from "./components/OurServices/OurServices";
import Branches from "./components/Branches/Branches";
import Innovation from "./components/Innovation/Innovation";
import Blog from "./components/Blog/Blog";
import Franchise from "./components/Franchise/Franchise";
import Careers from "./components/Careers/Careers";
import WhoWeServe from "./components/WhoWeServe/WhoWeServe";





function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/Home" element={<Home/>} />
        <Route path="/who-we-are" element={<WhoWeAre />} />
        <Route path="/our-services" element={<OurServices />} />
          <Route path="/WhoWeServe " element={<WhoWeServe />} />
        <Route path="/branches" element={<Branches />} />
        <Route path="/innovation" element={<Innovation />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/franchise" element={<Franchise />} />
        <Route path="/careers" element={<Careers />} />
      </Routes>
    </>
  );
}

export default App;
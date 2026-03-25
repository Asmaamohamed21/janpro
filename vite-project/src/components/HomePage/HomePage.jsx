import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import NavBar from "../NavBar/NavBar";
import Home from "../Home/Home";
import WhoWeAre from "../WhoWeAre/WhoWeAre";
import OurServices from "../OurServices/OurServices";
import Branches from "../Branches/Branches";
import Innovation from "../Innovation/Innovation";
import Blog from "../Blog/Blog";
import Franchise from "../Franchise/Franchise";
import Careers from "../Careers/Careers";
import WhoWeServe from "../WhoWeServe/WhoWeServe";


export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const section = document.getElementById(location.state.scrollTo);

      setTimeout(() => {
        section?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location]);

  return (
    <>
    {/* <NavBar/> */}
      <Home />
      <WhoWeAre />
      <OurServices /> 
      <WhoWeServe  />
      {/* <Branches /> */}
      <Innovation />
      <Blog />
      <Franchise />
      <Careers />
    </>
  );
}
import React from "react";
import Navbar from "../component/Navbar.jsx";
import Hero from "../component/Hero.jsx";
import AiTools from "../component/AiTools.jsx";
// import Plan from "../component/Plan.jsx";
import Footer from "../component/Footer.jsx";
import Token from "../assets/Token.jsx";
function Home() {
  return (
    <>
      {/* <Token /> */}
      <Navbar />
      <Hero />
      <AiTools />
      {/* <Plan /> */}
      <Footer />
    </>
  );
}

export default Home;

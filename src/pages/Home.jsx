import React from "react";
import Navbar from "../component/Navbar.jsx";
import Hero from "../component/Hero.jsx";
import AiTools from "../component/AiTools.jsx";
// import Plan from "../component/Plan.jsx";
import Footer from "../component/Footer.jsx";
function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AiTools />
      {/* <Plan /> */}
      <Footer />
    </>
  );
}

export default Home;

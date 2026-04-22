import React from "react";
import Category from "../Components/Category";
import Main from "../Components/Main";
import Hero from "../Components/Hero";

function Home() {
  return (
    <div className="pt-16">
      <Hero />
      <Category />
      <Main />
    </div>
  );
}

export default Home;

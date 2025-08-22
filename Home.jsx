import React, { useContext } from "react";
import Hero from "../Components/Hero";
import Biography from "../Components/Biography";

import MessageForm from "../Components/MessageForm";
import Departments from "../Components/Department.jsx";



const Home = () => {
  return (
    <>
      <Hero
        title={
          "Welcome to CareWell Medical Institute | Your Trusted Hospital Management System"
        }
        imageUrl={"/hero.png"}
      />
      <Biography imageUrl={"/about.png"} />
      <Departments />
      <MessageForm />
    </>
  );
};

export default Home;
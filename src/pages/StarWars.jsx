//import React from "react";
import { Navbar } from "../components/Navbar";
//import { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import SWPeople from "../components/SWPeople.jsx";
import SWPlanets from "../components/SWPlanets.jsx";
import SWVehicles from "../components/SWVehicles.jsx";

const StarWars = () => {

  const { store, dispatch } = useGlobalReducer();

  return (

    <div className="container-fluid">
      <Navbar />
      <br />
      <h3>Star Wars characters</h3>
      <br />
      <SWPeople />
      <br />
      <h3>Star Wars planets</h3>
      <br />
      <SWPlanets />
      <br />
      <h3>Star Wars vehicles</h3>
      <br />
      <SWVehicles />
      <br />
    </div>

  );
};

export default StarWars;
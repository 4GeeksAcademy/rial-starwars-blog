import { Navbar } from "../components/Navbar";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import rigo from "../assets/img/rigo-baby.jpg";

const LearnMorePlanets = () => {

    const { store, dispatch } = useGlobalReducer();
    const location = useLocation();
    const uid = location.state?.planetUid;

    const planet = store.planets?.results
        ? store.planets.results.find(planet => planet.uid === uid)
        : null;

    useEffect(() => {

        console.log("Planet details:", planet);

        const fetchPlanetDetails = async () => {

            if (planet) {
                try {
                    const response = await fetch(`https://www.swapi.tech/api/planets/${uid}`);
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    const data = await response.json();
                    console.log("Fetched planet details:", data);
                    // Optionally, you can dispatch an action to store this detailed data
                    dispatch({ type: 'SET_PLANETS_DETAIL', payload: data });
                } catch (error) {
                    console.error("Error fetching planet details:", error);
                }
            }
        };

        fetchPlanetDetails();

    }, [uid, planet, dispatch]);

    return (

        <div className="container-fluid">
            <Navbar />

            <br />

            <div className="container text-center">

                <div className="row">
                    <div className="col-md-6 offset-md-3">
                        <h3>Learn More about {store.planetsdetail?.result?.properties?.name}</h3>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6 offset-md-3" >
                        <div className="card mb-3 mt-3" style={{ maxWidth: "640px" }}>
                            <div className="row g-0">
                                <div className="col-md-4">
                                    <img src={rigo} className="img-fluid rounded-start" alt="..." />
                                </div>
                                <div className="col-md-8">
                                    <div className="card-body">
                                        <h5 className="card-title"><strong>{store.planetsdetail?.result?.properties?.name}</strong></h5>
                                        <p className="card-text text-start"><strong>Climate:</strong> {store.planetsdetail?.result?.properties?.climate}</p>
                                        <p className="card-text text-start"><strong>Diameter:</strong> {store.planetsdetail?.result?.properties?.diameter}</p>
                                        <p className="card-text text-start"><strong>Population:</strong> {store.planetsdetail?.result?.properties?.population}</p>
                                        <p className="card-text"><small className="text-muted">Last updated 3 mins ago</small></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LearnMorePlanets;
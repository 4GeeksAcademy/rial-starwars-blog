import useGlobalReducer from "../hooks/useGlobalReducer";
import { useEffect } from "react";
import rigo from "../assets/img/rigo-baby.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const SWPlanets = () => {
    const { store, dispatch } = useGlobalReducer();

    const handlerChange = async (direction) => {
        try {
            let url = "";
            if (direction === "next") {
                if (store.planets?.next === null) {
                    alert("No more pages ahead");
                    return;
                }
                url = store.planets.next;
            } else {
                if (store.planets?.previous === null) {
                    alert("No more pages behind");
                    return;
                }
                url = store.planets.previous;
            }

            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            dispatch({ type: "PLANETS_LIST", payload: data });
            console.log("Fetched data:", data);

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }

    const handlerFav = (planet) => {
        if (store.favorites_planets.find((fav) => fav.uid === planet.uid)) {
            //alert("Already in favorites: " + planet.name);
            alert("Removed from favorites: " + planet.name);
            dispatch({ type: "REMOVE_FAVORITE_PLANETS", payload: planet });
            return;
        }
        dispatch({ type: "ADD_FAVORITE_PLANETS", payload: planet });
        alert("Added to favorites: " + planet.name);
    }

    useEffect(() => {

        const getPlanets = async () => {
            try {
                const response = await fetch("https://www.swapi.tech/api/planets");
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                dispatch({ type: "PLANETS_LIST", payload: data });
                console.log("Fetched data:", data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        getPlanets();
    }, []);

    return (
        <div>
            <button type="button" className="mx-1 btn btn-primary" style={{ width: "80px" }} onClick={() => handlerChange("previous")}>Previous</button>
            <button type="button" className="mx-1 btn btn-primary" style={{ width: "80px" }} onClick={() => handlerChange("next")}>Next</button>
            {!store.planets?.results || store.planets.results.length === 0 ? (
                <p>Loading planets...</p>
            ) : (
                <div className="d-flex flex-row overflow-auto p-2">
                    {store.planets.results.map((planet) => (
                        <div key={planet.uid} className="mt-2">
                            <div className="card mx-2" style={{ width: "16rem" }}>
                                <img src={rigo} className="card-img-top" alt="..." />
                                <div className="card-body">
                                    <h5 className="card-title">{planet.name}</h5>
                                    {/*<p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>*/}
                                    <div className="row ">
                                        <div className="col-md-7 text-start">
                                            <Link to="/learnmoreplanets" state={{ planetUid: planet.uid }}>
                                                <button type="button" className="btn btn-info">Learn more</button>
                                            </Link>
                                        </div>
                                        <div className="col-md-5 text-end">
                                            {/*<a href="#" className="btn btn-primary">Favorite</a>*/}
                                            <FontAwesomeIcon icon={faStar} className={store.favorites_planets.find((fav) => fav.uid === planet.uid) ? "text-warning" : "text-secondary"} onClick={() => handlerFav(planet)} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SWPlanets;
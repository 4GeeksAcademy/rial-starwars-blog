import useGlobalReducer from "../hooks/useGlobalReducer";
import { useEffect } from "react";
import rigo from "../assets/img/rigo-baby.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const SWVehicles = () => {
    const { store, dispatch } = useGlobalReducer();

    const handlerChange = async (direction) => {
        try {
            let url = "";
            if (direction === "next") {
                if (store.vehicles?.next === null) {
                    alert("No more pages ahead");
                    return;
                }
                url = store.vehicles.next;
            } else {
                if (store.vehicles?.previous === null) {
                    alert("No more pages behind");
                    return;
                }
                url = store.vehicles.previous;
            }

            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            dispatch({ type: "VEHICLES_LIST", payload: data });
            console.log("Fetched data:", data);

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }

    const handlerFav = (vehicle) => {
        if (store.favorites_vehicles.find((fav) => fav.uid === vehicle.uid)) {
            //alert("Already in favorites: " + vehicle.name);
            alert("Removed from favorites: " + vehicle.name);
            dispatch({ type: "REMOVE_FAVORITE_VEHICLES", payload: vehicle });
            return;
        }
        dispatch({ type: "ADD_FAVORITE_VEHICLES", payload: vehicle });
        alert("Added to favorites: " + vehicle.name);
    }

    useEffect(() => {

        const getVehicles = async () => {
            try {
                const response = await fetch("https://www.swapi.tech/api/vehicles");
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                dispatch({ type: "VEHICLES_LIST", payload: data });
                console.log("Fetched data:", data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        getVehicles();
    }, []);

    return (
        <div>
            <button type="button" className="mx-1 btn btn-primary" style={{ width: "80px" }} onClick={() => handlerChange("previous")}>Previous</button>
            <button type="button" className="mx-1 btn btn-primary" style={{ width: "80px" }} onClick={() => handlerChange("next")}>Next</button>
            {!store.vehicles?.results || store.vehicles.results.length === 0 ? (
                <p>Loading vehicles...</p>
            ) : (
                <div className="d-flex flex-row overflow-auto p-2">
                    {store.vehicles.results.map((vehicle) => (
                        <div key={vehicle.uid} className="mt-2">
                            <div className="card mx-2" style={{ width: "16rem" }}>
                                <img src={rigo} className="card-img-top" alt="..." />
                                <div className="card-body">
                                    <h5 className="card-title">{vehicle.name}</h5>
                                    {/*<p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>*/}
                                    <div className="row ">
                                        <div className="col-md-7 text-start">
                                            <Link to="/learnmorevehicles" state={{ vehicleUid: vehicle.uid }}>
                                                <button type="button" className="btn btn-info">Learn more</button>
                                            </Link>
                                        </div>
                                        <div className="col-md-5 text-end">
                                            {/*<a href="#" className="btn btn-primary">Favorite</a>*/}
                                            <FontAwesomeIcon icon={faStar} className={store.favorites_vehicles.find((fav) => fav.uid === vehicle.uid) ? "text-warning" : "text-secondary"} onClick={() => handlerFav(vehicle)} />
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

export default SWVehicles;
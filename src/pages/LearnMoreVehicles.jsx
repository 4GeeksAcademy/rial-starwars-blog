import { Navbar } from "../components/Navbar";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import rigo from "../assets/img/rigo-baby.jpg";

const LearnMoreVehicles = () => {

    const { store, dispatch } = useGlobalReducer();
    const location = useLocation();
    const uid = location.state?.vehicleUid;

    const vehicle = store.vehicles?.results
        ? store.vehicles.results.find(vehicle => vehicle.uid === uid)
        : null;

    useEffect(() => {

        console.log("Vehicle details:", vehicle);

        const fetchVehicleDetails = async () => {

            if (vehicle) {
                try {
                    const response = await fetch(`https://www.swapi.tech/api/vehicles/${uid}`);
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    const data = await response.json();
                    console.log("Fetched vehicle details:", data);
                    // Optionally, you can dispatch an action to store this detailed data
                    dispatch({ type: 'SET_VEHICLES_DETAIL', payload: data });
                } catch (error) {
                    console.error("Error fetching vehicle details:", error);
                }
            }
        };

        fetchVehicleDetails();

    }, [uid, vehicle, dispatch]);

    return (

        <div className="container-fluid">
            <Navbar />

            <br />

            <div className="container text-center">

                <div className="row">
                    <div className="col-md-6 offset-md-3">
                        <h3>Learn More about {store.vehiclesdetail?.result?.properties?.name}</h3>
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
                                        <h5 className="card-title"><strong>{store.vehiclesdetail?.result?.properties?.name}</strong></h5>
                                        <p className="card-text text-start"><strong>Passengers:</strong> {store.vehiclesdetail?.result?.properties?.passengers}</p>
                                        <p className="card-text text-start"><strong>Model:</strong> {store.vehiclesdetail?.result?.properties?.model}</p>
                                        <p className="card-text text-start"><strong>Length:</strong> {store.vehiclesdetail?.result?.properties?.length}</p>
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

export default LearnMoreVehicles;
import { Navbar } from "../components/Navbar";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import rigo from "../assets/img/rigo-baby.jpg";

const LearnMoreCharacters = () => {

    const { store, dispatch } = useGlobalReducer();
    const location = useLocation();
    const uid = location.state?.personUid;

    const character = store.datapeople?.results
        ? store.datapeople.results.find(person => person.uid === uid)
        : null;

    useEffect(() => {

        console.log("Character details:", character);

        const fetchCharacterDetails = async () => {

            if (character) {
                try {
                    const response = await fetch(`https://www.swapi.tech/api/people/${uid}`);
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    const data = await response.json();
                    console.log("Fetched character details:", data);
                    // Optionally, you can dispatch an action to store this detailed data
                    dispatch({ type: 'SET_PEOPLE_DETAIL', payload: data });
                } catch (error) {
                    console.error("Error fetching character details:", error);
                }
            }
        };

        fetchCharacterDetails();

    }, [uid, character, dispatch]);

    return (

        <div className="container-fluid">
            <Navbar />

            <br />

            <div className="container text-center">

                <div className="row">
                    <div className="col-md-6 offset-md-3">
                        <h3>Learn More about {store.peopledetail?.result?.properties?.name}</h3>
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
                                        <h5 className="card-title"><strong>{store.peopledetail?.result?.properties?.name}</strong></h5>
                                        <p className="card-text text-start"><strong>Height:</strong> {store.peopledetail?.result?.properties?.height}</p>
                                        <p className="card-text text-start"><strong>Mass:</strong> {store.peopledetail?.result?.properties?.mass}</p>
                                        <p className="card-text text-start"><strong>Hair Color:</strong> {store.peopledetail?.result?.properties?.hair_color}</p>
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

export default LearnMoreCharacters;
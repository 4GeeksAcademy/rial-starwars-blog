//import React from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useEffect } from "react";
import rigo from "../assets/img/rigo-baby.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const SWPeople = () => {
    const { store, dispatch } = useGlobalReducer();

    const handlerChange = async (direction) => {
        try {
            let url = "";
            if(direction === "next"){
                if(store.datapeople?.next===null){
                    alert("No more pages ahead");
                    return;
                }
                    url = store.datapeople.next;
                }else{
                if(store.datapeople?.previous===null){
                    alert("No more pages behind");
                    return;
                }
                    url = store.datapeople.previous;
                }

            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            dispatch({ type: "DATA_PEOPLE", payload: data });
            console.log("Fetched data:", data);

        } catch (error) {
            console.error("Error fetching data:", error);
        }}

    const handlerFav = (person) => {
        if (store.favorites.find((fav) => fav.uid === person.uid)) {
            //alert("Already in favorites: " + person.name);
            //alert("Removed from favorites: " + person.name);
            dispatch({ type: "REMOVE_FAVORITE", payload: person });
            alert("Removed from favorites: " + person.name);
            return;
        }
        dispatch({ type: "ADD_FAVORITE", payload: person });
        alert("Added to favorites: " + person.name);
    }

    useEffect(() => {

        const getPeople = async () => {
            try {
                const response = await fetch("https://www.swapi.tech/api/people");
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                //data.results
                //dispatch({ type: "PEOPLE_LIST", payload: data.results });
                dispatch({ type: "DATA_PEOPLE", payload: data });
                console.log("Fetched data:", data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        getPeople();
    }, []);

    return (
        <div>
        <button type="button" className="mx-1 btn btn-primary" style={{ width: "80px" }} onClick={()=>handlerChange("previous")}>
            <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <button type="button" className="mx-1 btn btn-primary" style={{ width: "80px" }} onClick={()=>handlerChange("next")}>
            <FontAwesomeIcon icon={faArrowRight} />
        </button>
            {!store.datapeople?.results || store.datapeople.results.length === 0 ? (
                <p>Loading people...</p>
            ) : (
                <div className="d-flex flex-row overflow-auto p-2">
                    {store.datapeople.results.map((person) => (
                        <div key={person.uid} className="mt-2">
                            <div className="card mx-2" style={{ width: "16rem" }}>
                                <img src={rigo} className="card-img-top" alt={person.name}/>
                                    <div className="card-body">
                                        <h5 className="card-title">{person.name}</h5>
                                        {/*<p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>*/}
                                        <div className="row ">
                                            <div className="col-md-7 text-start">
                                                <Link to="/learnmorecharacters" state={{ personUid: person.uid }}>
                                                    <button type="button" className="btn btn-info">Learn more</button>
                                                </Link>
                                            </div>
                                            <div className="col-md-5 text-end">
                                                {/*<a href="#" className="btn btn-primary">Favorite</a>*/}
                                                <FontAwesomeIcon icon={faStar} className={store.favorites.find((fav) => fav.uid === person.uid) ? "text-warning" : "text-secondary"} onClick={() => handlerFav(person)}/>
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

export default SWPeople;
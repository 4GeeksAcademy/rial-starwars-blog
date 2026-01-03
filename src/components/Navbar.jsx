import { Link } from "react-router-dom";
import storeReducer from "../store";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan, faHouse } from "@fortawesome/free-solid-svg-icons";

export const Navbar = () => {

	const { store, dispatch } = useGlobalReducer();

	const handlerRemove = (uid, name) => {
		if (store.favorites.find((fav) => fav.uid === uid)) {
			dispatch({ type: "REMOVE_FAVORITE", payload: { uid } });
			alert(name + " Removed from favorites:");
			console.log("Removed favorite with uid:", uid);
			return;
		}
	}

	const handlerRemovePlanets = (uid, name) => {
		if (store.favorites_planets.find((fav) => fav.uid === uid)) {
			dispatch({ type: "REMOVE_FAVORITE_PLANETS", payload: { uid } });
			alert(name + " Removed from favorites:");
			console.log("Removed favorite planet with uid:", uid);
			return;
		}
	}

	const handlerRemoveVehicles = (uid, name) => {
		if (store.favorites_vehicles.find((fav) => fav.uid === uid)) {
			dispatch({ type: "REMOVE_FAVORITE_VEHICLES", payload: { uid } });
			alert(name + " Removed from favorites:");
			console.log("Removed favorite vehicle with uid:", uid);
			return;
		}
	}

	return (

		<div className="navbar-container w-100 justify-content-center px-2">
			<nav className="navbar navbar-expand-lg navbar-light bg-light">
				<div className="container-fluid d-flex justify-content-between align-items-center">

					<div>
						<Link to="/">
							<img src="https://logodownload.org/wp-content/uploads/2015/12/star-wars-logo-1-1.png" alt="star wars logo" style={{width: "50px", height: "20px"}}/>
						</Link>
					</div>

					<div className="nav-item dropdown px-5">
						<a className="nav-link dropdown-toggle" href="#" id="navbarDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">
							Favorites
						</a>
						<ul className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">

							<p className="border bg-secondary text-light">Favorite characters</p>
							{
								store.favorites.length > 0 &&
								store.favorites.map((person) => {
									return (
										<li key={person.uid}>
											<div className="d-flex justify-content-between align-items-center">
												 <Link to="/learnmorecharacters" state={{ personUid: person.uid }}>
                                                    <a className="dropdown-item" href="#">{person.name}</a>
                                                </Link>												
												<FontAwesomeIcon icon={faTrashCan} onClick={() => handlerRemove(person.uid, person.name)} />
											</div>
										</li>
									);
								})
							}

							<p className="border bg-secondary text-light">Favorite planets</p>
							{
								store.favorites_planets.length > 0 &&
								store.favorites_planets.map((planets) => {
									return (
										<li key={planets.uid}>
											<div className="d-flex justify-content-between align-items-center">
												<Link to="/learnmoreplanets" state={{ planetUid: planets.uid }}>
                                                    <a className="dropdown-item" href="#">{planets.name}</a>
                                                </Link>	
												
												<FontAwesomeIcon icon={faTrashCan} onClick={() => handlerRemovePlanets(planets.uid, planets.name)} />
											</div>
										</li>
									);
								})
							}

							<p className="border bg-secondary text-light">Favorite vehicles</p>
							{
								store.favorites_vehicles.length > 0 &&
								store.favorites_vehicles.map((vehicles) => {
									return (
										<li key={vehicles.uid}>
											<div className="d-flex justify-content-between align-items-center">
												<Link to="/learnmorevehicles" state={{ vehicleUid: vehicles.uid }}>
                                                    <a className="dropdown-item" href="#">{vehicles.name}</a>
                                                </Link>
												<FontAwesomeIcon icon={faTrashCan} onClick={() => handlerRemoveVehicles(vehicles.uid, vehicles.name)} />
											</div>
										</li>
									);
								})
							}

						</ul>
					</div>
				</div>
			</nav>
		</div>

	);
};
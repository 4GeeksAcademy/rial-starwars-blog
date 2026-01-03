export const initialStore=()=>{
  return{
    message: null,
    //people: [],
    datapeople: {},
    planets: {},
    favorites: [],
    favorites_planets: [],
    favorites_vehicles: [],
    remove_favorite: [],
    vehicles: [],
    peopledetail: {},
    planetsdetail: {},
    vehiclesdetail: {},
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ]
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'add_task':

      const { id,  color } = action.payload

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };

    //case 'PEOPLE_LIST':
    //  let data = action.payload;
    //  return {
    //    ...store,
    //    people: data
    //  };

    case 'DATA_PEOPLE':
      let peopledata = action.payload;
      return {
        ...store,
        datapeople: peopledata
      };

    case 'PLANETS_LIST':
      let planetsData = action.payload;
      return {
        ...store,
        planets: planetsData
      };

    case 'VEHICLES_LIST':
      let vehiclesData = action.payload;
      return {
        ...store,
        vehicles: vehiclesData
      };

    case 'ADD_FAVORITE':
      let favoriteItem = action.payload;
      return {
        ...store,
        favorites: [...store.favorites, favoriteItem]
      };

    case 'REMOVE_FAVORITE':
      let removeItem = action.payload;
      return {
        ...store,
        favorites: store.favorites.filter(fav => fav.uid !== removeItem.uid)
      };

      case 'ADD_FAVORITE_PLANETS':
      let favoritePlanetItem = action.payload;
      return {
        ...store,
        favorites_planets: [...store.favorites_planets, favoritePlanetItem]
      };

    case 'REMOVE_FAVORITE_PLANETS':
      let removePlanetItem = action.payload;
      return {
        ...store,
        favorites_planets: store.favorites_planets.filter(fav => fav.uid !== removePlanetItem.uid)
      };

    case 'ADD_FAVORITE_VEHICLES':
      let favoriteVehicleItem = action.payload;
      return {
        ...store,
        favorites_vehicles: [...store.favorites_vehicles, favoriteVehicleItem]
      };

    case 'REMOVE_FAVORITE_VEHICLES':
      let removeVehicleItem = action.payload;
      return {
        ...store,
        favorites_vehicles: store.favorites_vehicles.filter(fav => fav.uid !== removeVehicleItem.uid)
      };

    case 'SET_PEOPLE_DETAIL':
      let peopleDetailData = action.payload;
      return {
        ...store,
        peopledetail: peopleDetailData
      };

    case 'SET_PLANETS_DETAIL':
      let planetsDetailData = action.payload;
      return {
        ...store,
        planetsdetail: planetsDetailData
      };

    case 'SET_VEHICLES_DETAIL':
      let vehiclesDetailData = action.payload;
      return {
        ...store,
        vehiclesdetail: vehiclesDetailData
      };

    default:
      throw Error('Unknown action.');
  }    
}

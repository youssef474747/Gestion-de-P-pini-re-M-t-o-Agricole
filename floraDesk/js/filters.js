export function searchPlants(plants , searchValue){
    const filteredPlants = plants.filter((plant) =>{
        return plant.name.toLowerCase().includes(searchValue.toLowerCase()) || 
          plant.scientificName.toLowerCase().includes(searchValue.toLowerCase());
;
    });
    return filteredPlants ;
}

export function filterByCategory(plants , category  ){
    if(category ===""){
        return plants ;
    }
    const filteredPlants =plants.filter((plant)=> {
        return plant.category === category ;
    });
        return filteredPlants;

}



export function sortPlants(plants, sortValue) {

    const sortedPlants = [...plants];

    if (sortValue === "name-asc") {
        sortedPlants.sort((a, b) => {
            if (a.name > b.name) {
                return 1;
            } else {
                return -1;
            }
        });
    }

    else if (sortValue === "name-desc") {
        sortedPlants.sort((a, b) => {
            if (a.name < b.name) {
                return 1;
            } else {
                return -1;
            }
        });
    }

    else if (sortValue === "price-asc") {
        sortedPlants.sort((a, b) => {
            return a.price - b.price;
        });
    }

    else if (sortValue === "price-desc") {
        sortedPlants.sort((a, b) => {
            return b.price - a.price;
        });
    }

    else if (sortValue === "quantity") {
        sortedPlants.sort((a, b) => {
            return a.quantity - b.quantity;
        });
    }

    return sortedPlants;
}

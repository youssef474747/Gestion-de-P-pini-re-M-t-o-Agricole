export function searchPlants(plants , searchValue){
    const filteredPlants = plants.filter((plant) =>{
        return plant.name.toLowerCase().includes(searchValue.toLowerCase());
    });
    return filteredPlants ;
}
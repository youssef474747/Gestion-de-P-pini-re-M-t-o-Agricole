export async function getPlants(){
    try{
        const response = await fetch("./plants.json");
        if(!response.ok){
            throw new Error("Erreur lors du chargement des plants");
        }
        const data = await response.json();
        return data.plants ;
    }catch(error){
        console.log(error);
        throw error ;
    }
}




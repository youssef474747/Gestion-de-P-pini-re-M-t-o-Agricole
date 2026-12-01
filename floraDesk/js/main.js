
import { getPlants } from "./plants.js";

async function initApp() {

    const plants = await getPlants();

    // Afficher le nombre de plantes
    const total = document.getElementById("total-plants");
    total.textContent = plants.length;

    // Calculer la quantité totale
    const totalQuantity = plants.reduce((total, plant) => {
        return total + plant.quantity;
    }, 0);

    // Afficher la quantité totale
    const quantityElement = document.getElementById("total-quantity");
    quantityElement.textContent = totalQuantity;

    const container  = document.getElementById("plants-container");
    
    plants.forEach((plant) => {

    const plantCard =document.createElement("div");
    plantCard.className = "plant-card";

   
    const name =document.createElement("h3");
    name.textContent = plant.name;
    plantCard.append(name);


    

    const scientificName = document.createElement("p");
    scientificName.textContent = plant.scientificName ;
    plantCard.append(scientificName);
    

    const category = document.createElement("p");
    category.textContent = plant.category ;
    plantCard.append(category) ;

    const exposition = document.createElement("p");
    exposition.textContent = plant.exposition ;
    plantCard.append(exposition);

    const watering =document.createElement("p");
    watering.textContent = plant.watering ;
    plantCard.append(watering);

    const quantity = document.createElement("p");
    quantity.textContent = plant.quantity ;
    plantCard.append(quantity);

    const price = document.createElement("p");
    price.textContent = plant.price ;
    plantCard.append(price);

    const image =document.createElement("img"); 
    image.src = plant.image ; 
    image.alt = plant.name ; 
    plantCard.append(image);

    if (plant.quantity <= 5) {
        const badge = document.createElement("span");
        badge.textContent = "Stock critique";
        badge.className = "stock-badge";
        plantCard.append(badge);
    }

    container.append(plantCard);

});


}

initApp();

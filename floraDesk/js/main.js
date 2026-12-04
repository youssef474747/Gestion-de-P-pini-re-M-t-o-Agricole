import { getPlants  } from "./plants.js";
import { calculateTotalValue } from "./dashboard.js";
import {searchPlants,filterByCategory,sortPlants} from "./filters.js";
import { getCityCoordinates, getWeather } from "./weather.js";
import { validateName , validateScientificName ,validateQuantity ,validatePrice ,validateExposition ,validateCategory ,validateWatering }from "./validation.js" ;
let plants = [];
let editingId = null;
// Fonction pour afficher les plantes
function displayPlants(plants) {
    

    const container = document.getElementById("plants-container");

    // Vider l'ancien affichage
    container.replaceChildren();

    // Vérifier si la liste est vide
    if (plants.length === 0) {
        const message = document.createElement("p");
        message.textContent = "Aucune plante dans l'inventaire";
        container.append(message);
        return;
    }

    plants.forEach((plant) => {

        const plantCard = document.createElement("div");
        plantCard.className = "plant-card";

        // Ajouter l'id
        plantCard.dataset.id = plant.id;

        const image = document.createElement("img");

        if (plant.image) {
            image.src = plant.image;
        } else {
            image.src = "https://placehold.co/300x200?text=Plante";
        }

        image.alt = plant.name;
        plantCard.append(image);



        const name = document.createElement("h3");
        name.textContent = plant.name;
        plantCard.append(name);

        const scientificName = document.createElement("p");
        scientificName.textContent = plant.scientificName;
        plantCard.append(scientificName);

        const category = document.createElement("p");
        category.textContent = plant.category;
        plantCard.append(category);

        const exposition = document.createElement("p");
        exposition.textContent = plant.exposition;
        plantCard.append(exposition);

        const watering = document.createElement("p");
        watering.textContent = plant.watering;
        plantCard.append(watering);

        const quantity = document.createElement("p");
        quantity.textContent = plant.quantity;
        plantCard.append(quantity);

        const price = document.createElement("p");
        price.textContent = plant.price + " DH";
        plantCard.append(price);

        
        if (plant.quantity <= 5) {
            const badge = document.createElement("span");
            badge.textContent = "Stock critique";
            badge.className = "stock-badge";
            plantCard.append(badge);
        }

        const suprimerButton =document.createElement("button");
        suprimerButton.textContent ="Suprimer"
        plantCard.append(suprimerButton);

        suprimerButton.addEventListener("click", () => {
            const comfirmation = confirm("voulez-vous vraiment suprimer cette plante ?")
            if(comfirmation){
                deletePlant(plant.id);
            }
            
                 
           });

           const modifierButton = document.createElement("button");
           modifierButton.textContent ="Modifier";
           plantCard.append(modifierButton);

           modifierButton.addEventListener("click", () => {

            document.getElementById("plant-name").value = plant.name;
            document.getElementById("scientific-name").value = plant.scientificName;
            document.getElementById("category").value = plant.category;
            document.getElementById("exposition").value = plant.exposition;
            document.getElementById("watering").value = plant.watering;
            document.getElementById("quantity").value = plant.quantity;
            document.getElementById("price").value = plant.price;
            document.getElementById("image").value = plant.image;

            editingId = plant.id ;
            document.getElementById("submit-button").textContent ="Enregistrer les modification" 

           });

            container.append(plantCard);

    });
} 

function deletePlant(id){
    plants =plants.filter((item) => {
        return item.id !== id ;
    });
        displayPlants(plants);

    document.getElementById("total-plants").textContent = plants.length;

    const totalQuantity = plants.reduce((total, plant) => {
        return total + plant.quantity;
    }, 0);

    document.getElementById("total-quantity").textContent = totalQuantity;

    const totalValue = calculateTotalValue(plants);

    document.getElementById("total-value").textContent = totalValue + " DH";
   
}


// Fonction principale
async function initApp() {
const cityInput = document.getElementById("city-input");
const weatherButton = document.getElementById("weather-button");
const weatherResult = document.getElementById("weather-result");



const plantForm = document.getElementById("plant-form");
plantForm.addEventListener("submit",(event) =>{
    event.preventDefault();


    const message = document.getElementById("form-message");
    message.textContent ="";

    const name = document.getElementById("plant-name").value.trim();
    const scientificName =document.getElementById("scientific-name").value.trim();
    const category =document.getElementById("category").value.trim();
    const exposition =document.getElementById("exposition").value.trim();
    const watering = document.getElementById("watering").value.trim();
    const quantity =document.getElementById("quantity").value ;
    const price = document.getElementById("price").value ;
    const image = document.getElementById("image").value.trim();

    if(!validateName(name)){
        message.textContent ="nom invalide";
        message.style.color = "red"
        return ;
    }
    if(!validateScientificName(scientificName)){
        message.textContent ="scientificName incalide";
        message.style.color ="red";
        return;
    }
    if(!validateCategory(category)){
        message.textContent ="category invalide";
        message.style.color ="red";
        return;
    }
    if(!validateExposition(exposition)){
        message.textContent = "exposition invalide";
        message.style.color ="red";
        return;
    }
    if(!validateWatering(watering)){
        message.textContent = "Watering invalide";
        message.style.color = "red"
        return ;
    }
    if(!validateQuantity(quantity)){
        message.textContent = "Quantity invalide ";
        message.style.color = "red";
        return;
    }
    if(!validatePrice(price)){
        message.textContent = "Price invalide";
        message.style.color ="red";
        return;
    }

    const newPlant ={
        id: Date.now(),
        name : name ,
        scientificName : scientificName ,
        category : category,
        exposition : exposition,
        watering :watering,
        quantity  : Number(quantity),
        price : Number(price) ,
        image : image ,
    }

    if(editingId !== null){
        const plantIndex = plants.findIndex((plant)=>{
            return plant.id === editingId ;
        });
        newPlant.id =editingId ; 
        plants[plantIndex] = newPlant ;
        editingId = null ;
       
    }else{
        plants.push(newPlant);
    }

displayPlants(plants);

document.getElementById("total-plants").textContent = plants.length;

const totalQuantity = plants.reduce((total, plant) => {
    return total + plant.quantity;
}, 0);

document.getElementById("total-quantity").textContent = totalQuantity;

const totalValue = calculateTotalValue(plants);    

document.getElementById("total-value").textContent = totalValue + " DH";
document.getElementById("submit-button").textContent = "Ajouter";
plantForm.reset();

});



weatherButton.addEventListener("click", async () => {

    const city = cityInput.value.trim();
    if(city === ""){
        weatherResult.textContent ="veuillez entrer une ville" ;
        return;
    }
     weatherResult.textContent ="chargement de la méteo...";

     try{
        const coordinates = await getCityCoordinates(city)
        if(!coordinates.results || coordinates.results.length === 0){
            throw new Error("ville introuvable");
        }
        const latitude = coordinates.results[0].latitude ;
        const longitude = coordinates.results[0].longitude ;
        const weather = await getWeather(latitude , longitude);

        const temperature = weather.current.temperature_2m;
        const humidity = weather.current.relative_humidity_2m;
        const wind = weather.current.wind_speed_10m;
        const precipitation = weather.current.precipitation;

        weatherResult.replaceChildren();
        

        const cityName =document.createElement("h3");
        cityName.textContent = coordinates.results[0].name
        weatherResult.append(cityName);

        const temperatureElement =document.createElement("p");
        temperatureElement.textContent = "Temperature : " +temperature + " c°";
        weatherResult.append(temperatureElement);

        const humidityElement =document.createElement("p");
        humidityElement.textContent = "Humidity : "+ humidity + " %";
        weatherResult.append(humidityElement);

        const ventElement =document.createElement("p");
        ventElement.textContent = "La vitesse de vente : " + wind + " km/h";
        weatherResult.append(ventElement);

        const precipitationElement =document.createElement("p");
        precipitationElement.textContent = "precipitation :"+ precipitation ;
        weatherResult.append(precipitationElement);

        const advice =document.createElement("p");
        if(precipitation > 0){
            advice.textContent ="Les précipitations sont en cours. Réduisez l'arrosage des plantes extérieures."
        }else if(temperature >= 30){
            advice.textContent = "Forte chaleur ! Surveillez l'humidité du sol et veillez à bien hydrater vos plantes.";
        }else{
            advice.textContent ="Conditions normales. Vérifiez l'humidité du sol avant d'arroser vos plantes.";
        }
        weatherResult.append(advice);

     }catch(error){
        weatherResult.textContent = error.message;
        return ;
     }

});


try {
    plants = await getPlants();

} catch (error) {
    const container = document.getElementById("plants-container");
    container.textContent = "Erreur : impossible de charger les plantes.";
    return;
}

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

    // Afficher les plantes
    displayPlants(plants);

    const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");


    // mettre a jour l affichage

function updateDisplay(){

    const searchValue = searchInput.value;
    const selectedCategory = categoryFilter.value;
    const sortValue = sortSelect.value;

    let result = plants;
    result = searchPlants(result, searchValue);
    result = filterByCategory(result ,selectedCategory);
    result = sortPlants(result , sortValue); 
        displayPlants(result);

}

    // Recherche des plantes

searchInput.addEventListener("input", () => {
updateDisplay();
   
});

// Filtrage par catégorie

categoryFilter.addEventListener("change", () => {

    updateDisplay();
});

// Trier les plantes

sortSelect.addEventListener("change", () => {

    updateDisplay();
});


    // Calculer la valeur totale
    const totalValue = calculateTotalValue(plants);

    // Afficher la valeur totale
    const valueElement = document.getElementById("total-value");
    valueElement.textContent = totalValue + " DH";

}

initApp();




























//     const coordinates = await getCityCoordinates(city);

// if (!coordinates.results || coordinates.results.length === 0) {
//     throw new Error("Ville introuvable");
// }

// const latitude = coordinates.results[0].latitude;
// const longitude = coordinates.results[0].longitude;

// console.log(latitude);
// console.log(longitude);
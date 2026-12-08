
export function displayPlants(plants, deletePlant, setEditingId) {

    const container = document.getElementById("plants-container");

    // Vider l'ancien affichage
    container.replaceChildren();

    // Vérifier si la liste est vide
    if (plants.length === 0) {
    const message = document.createElement("p");

    message.textContent = "Aucune plante ou aucun résultat trouvé";

    message.className = "col-span-full text-center text-gray-500 py-10 text-lg";

    container.append(message);
    return;
}
    

    plants.forEach((plant) => {

        const plantCard = document.createElement("div");
        plantCard.className = "bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow";

        // Ajouter l'id
        plantCard.dataset.id = plant.id;

        const image = document.createElement("img");

        if (plant.image) {
            image.src = plant.image;
        } else {
            image.src = "https://placehold.co/300x200?text=Plante";
        }

        image.alt = plant.name;
        image.className = "w-full h-48 object-cover";
        plantCard.append(image);

        const name = document.createElement("h3");
        name.textContent = plant.name;
        name.className = "text-lg font-bold text-gray-900 px-4 pt-4";
        plantCard.append(name);

        const scientificName = document.createElement("p");
        scientificName.textContent = plant.scientificName;
        scientificName.className = "text-sm italic text-gray-500 px-4";
        plantCard.append(scientificName);

        const category = document.createElement("p");
        category.textContent = plant.category;
        category.className = "text-sm font-semibold text-green-700 px-4";
        plantCard.append(category);

        const exposition = document.createElement("p");
        exposition.textContent = plant.exposition;
        exposition.className = "text-sm text-gray-600 px-4";
        plantCard.append(exposition);

        const watering = document.createElement("p");
        watering.textContent = plant.watering;
        watering.className = "text-sm text-gray-600 px-4";
        plantCard.append(watering);

        const quantity = document.createElement("p");
        quantity.textContent = plant.quantity;
        quantity.className = "text-sm text-gray-700 font-medium px-4";
        plantCard.append(quantity);

        const price = document.createElement("p");
        price.textContent = plant.price + " DH";
        price.className = "text-base font-bold text-gray-900 px-4 pb-2";
        plantCard.append(price);

        if (plant.quantity <= 5) {
            const badge = document.createElement("span");
            badge.textContent = "Stock critique";

            badge.className = "inline-block mx-4 mb-3 bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full";
            plantCard.append(badge);
        }

        const suprimerButton = document.createElement("button");
        suprimerButton.textContent = "Suprimer";
        suprimerButton.className = "inline-block ml-4 mb-4 mr-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition";
        plantCard.append(suprimerButton);

        suprimerButton.addEventListener("click", () => {
            const comfirmation = confirm("voulez-vous vraiment suprimer cette plante ?")
            if (comfirmation) {
                deletePlant(plant.id);
            }
        });

        const modifierButton = document.createElement("button");
        modifierButton.textContent = "Modifier";
        modifierButton.className = "inline-block mb-4 bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition";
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

           setEditingId(plant.id);
            document.getElementById("submit-button").textContent = "Enregistrer les modification";

        });

        container.append(plantCard);

    });
}

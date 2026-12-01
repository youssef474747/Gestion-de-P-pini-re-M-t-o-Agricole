export function calculateTotalValue(plants) {

    const totalValue = plants.reduce((total, plant) => {
        return total + (plant.quantity * plant.price);
    }, 0);

    return totalValue;
}
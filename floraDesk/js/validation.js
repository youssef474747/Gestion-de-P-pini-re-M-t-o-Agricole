export function validateName(name){
    const nameRegex =/^[A-Za-zÀ-ÿ\s'-]{2,30}$/
    return nameRegex.test(name);
}
export function validateScientificName(name){
    const nameRegex = /^[A-Za-z\s-]{2,50}$/ ;
    return nameRegex.test(name);
}
export function validateQuantity(quantity){
    const quantityRegex = /^[1-9][0-9]*$/;
    return quantityRegex.test(quantity);
}
export function validatePrice(price){
    const priceRegex =/^[0-9]+(\.[0-9]{1,2})?$/; 
    return priceRegex.test(price) && Number(price) > 0 ; 
}
export function validateExposition(exposition){
    const expositionRegex =/^[A-Za-zÀ-ÿ\s'-]{2,30}$/;
    return expositionRegex.test(exposition);
}
export function validateCategory(category){
    const categoryRegex = /^[A-Za-zÀ-ÿ\s'-]{2,30}$/;
    return categoryRegex.test(category);
}
export function validateWatering(watering){
    const wateringRegex =/^[A-Za-zÀ-ÿ\s'-]{2,30}$/ ;
    return wateringRegex.test(watering) ;
}


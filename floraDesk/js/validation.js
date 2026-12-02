export function validateName(name){
    const nameRegex =/^[A-Za-zÀ-ÿ\s'-]{2,30}$/
    return nameRegex.test(name);
}
export function validateScientificName(name){
    const nameRegex = /^[A-Za-z\s-]{2,50}$/ ;
    return nameRegex.test(name);
}
ex
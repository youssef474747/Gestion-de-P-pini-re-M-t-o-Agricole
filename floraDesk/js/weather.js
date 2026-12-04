export async function getCityCoordinates(city) {

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`;

    const response = await fetch(url);
    if(!response.ok){
        throw new Error("Erreur lors de la récupération des coordonnées");
    }

    const data = await response.json();

    return data;
}
export async function getWeather(latitude, longitude) {

const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation`;


    const response = await fetch(url);
    if (!response.ok){
        throw new Error("Erreur lors de la récupération des météo");
    }

    const data = await response.json();

    return data;
}
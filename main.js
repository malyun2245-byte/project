const apiKey = "22b48b12380d4468b59203650260302"; // hubi inuu sax yahay

function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (!city) {
    alert("Enter city name");
    return;
  }

  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      console.log(data); // 🔍 MUHIIM (debug)

      // Haddii error jiro
      if (data.error && data.error.message) {
        alert(data.error.message);
        return;
      }

      // Haddii data sax ah
      document.getElementById("cityName").textContent =
        data.location.name;

      document.getElementById("temp").textContent =
        data.current.temp_c + " °C";

      document.getElementById("desc").textContent =
        data.current.condition.text;
    })
    .catch(() => {
      alert("Network error");
    });
}

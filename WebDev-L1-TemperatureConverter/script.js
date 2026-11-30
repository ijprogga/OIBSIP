
// Get HTML elements
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");

const celsiusResult = document.getElementById("celsius");
const fahrenheitResult = document.getElementById("fahrenheit");
const kelvinResult = document.getElementById("kelvin");

const errorMessage = document.getElementById("error");


// Convert button functionality
convertBtn.addEventListener("click", function () {

    // Get input value and selected unit
    const temperature = temperatureInput.value.trim();
    const unit = unitSelect.value;

    // Clear previous error
    errorMessage.textContent = "";

    // Check empty input
    if (temperature === "") {
        showError("Please enter a temperature.");
        return;
    }

    // Convert input into a number
    const value = Number(temperature);

    // Check for invalid numbers
    if (!Number.isFinite(value)) {
        showError("Please enter a valid number.");
        return;
    }

    // Check absolute zero violations
    if (unit === "Celsius" && value < -273.15) {
        showError("Celsius cannot be below -273.15°C.");
        return;
    }

    if (unit === "Fahrenheit" && value < -459.67) {
        showError("Fahrenheit cannot be below -459.67°F.");
        return;
    }

    if (unit === "Kelvin" && value < 0) {
        showError("Kelvin cannot be below 0 K.");
        return;
    }

    // Variables for converted temperatures
    let celsius;
    let fahrenheit;
    let kelvin;

    // Conversion formulas
    if (unit === "Celsius") {

        celsius = value;
        fahrenheit = (value * 9 / 5) + 32;
        kelvin = value + 273.15;

    }

    else if (unit === "Fahrenheit") {

        fahrenheit = value;
        celsius = (value - 32) * 5 / 9;
        kelvin = celsius + 273.15;

    }

    else if (unit === "Kelvin") {

        kelvin = value;
        celsius = value - 273.15;
        fahrenheit = (celsius * 9 / 5) + 32;

    }

    // Display results
    celsiusResult.textContent =
        celsius.toFixed(2) + " °C";

    fahrenheitResult.textContent =
        fahrenheit.toFixed(2) + " °F";

    kelvinResult.textContent =
        kelvin.toFixed(2) + " K";

});


// Function to display error messages
function showError(message) {

    errorMessage.textContent = message;

    // Clear old results
    celsiusResult.textContent = "-- °C";
    fahrenheitResult.textContent = "-- °F";
    kelvinResult.textContent = "-- K";

}

// Real-time input validation
function validateInput() {

    const temperature = temperatureInput.value.trim();
    const unit = unitSelect.value;

    if (temperature === "") {
        errorMessage.textContent = "";
        return;
    }

    const value = Number(temperature);

    if (!Number.isFinite(value)) {
        showError("Please enter a valid number.");
        return;
    }

    if (unit === "Celsius" && value < -273.15) {
        showError("Celsius cannot be below -273.15°C.");
    }

    else if (unit === "Fahrenheit" && value < -459.67) {
        showError("Fahrenheit cannot be below -459.67°F.");
    }

    else if (unit === "Kelvin" && value < 0) {
        showError("Kelvin cannot be below 0 K.");
    }

    else {
        errorMessage.textContent = "";
    }
}

// Validate when user types or changes unit
temperatureInput.addEventListener("input", validateInput);
unitSelect.addEventListener("change", validateInput);

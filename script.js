// Get user input
const birthdate = document.getElementById("birthdate").value;
const gender = document.querySelector('input[name="gender"]:checked');


// Check if birthdate is provided
if (!birthdate) {
    result.textContent = "Please enter your birthdate.";
    return;
}

// Check if gender is selected
if (!gender) {
    result.textContent = "Please select your gender.";
    return;
}

// Extract day, month, year
const [year, month, day] = birthdate.split("-").map(Number);

// Validate day and month
if (day < 1 || day > 31) {
    result.textContent = "Day must be between 1 and 31.";
    return;
}
if (month < 1 || month > 12) {
    result.textContent = "Month must be between 1 and 12.";
    return;
}

// Split year into CC and YY
const CC = Math.floor(year / 100);
const YY = year % 100;
const MM = month;
const DD = day;

// Day of week calculation
const d = (
    (4 * CC - 2 * CC - 1) +
    (45 * YY) +
    Math.floor((10 * (MM + 1)) / 26) +
    DD
) % 7;

// Akan names
const maleNames = ["Kwasi", "Kwadwo", "Kwabena", "Kwaku", "Yaw", "Kofi", "Kwame"];
const femaleNames = ["Akosua", "Adwoa", "Abenaa", "Akua", "Yaa", "Afua", "Ama"];

// Ensure positive index
const dayIndex = (d + 7) % 7;

// Select Akan name
const akanName =
    gender.value === "male"
        ? maleNames[dayIndex]
        : femaleNames[dayIndex];



   
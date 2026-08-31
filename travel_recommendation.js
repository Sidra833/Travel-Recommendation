// ==========================================
// STORE THE DATA
// ==========================================

let travelData = {};


// ==========================================
// FETCH DATA FROM JSON FILE
// ==========================================

fetch("travel_recommendation_api.json")
    .then(response => {

        if (!response.ok) {
            throw new Error("Could not load JSON file");
        }

        return response.json();
    })

    .then(data => {

        console.log("JSON data loaded successfully:");
        console.log(data);

        travelData = data;

    })

    .catch(error => {

        console.error("Error loading JSON:", error);

    });


// ==========================================
// SEARCH FUNCTION
// ==========================================

function searchRecommendations() {

    const searchInput = document
        .getElementById("searchInput")
        .value
        .trim()
        .toLowerCase();

    const results = document.getElementById("results");

    // Clear old results
    results.innerHTML = "";

    // Check empty search
    if (searchInput === "") {

        results.innerHTML =
            "<p>Please enter beach, temple, or country.</p>";

        return;
    }


    // =====================================
    // BEACHES
    // =====================================

    if (
        searchInput === "beach" ||
        searchInput === "beaches"
    ) {

        travelData.beaches.forEach(place => {

            const card = document.createElement("div");

            card.className = "result-card";

            card.innerHTML = `

                <img
                    src="${place.imageUrl}"
                    alt="${place.name}"
                >

                <div class="result-content">

                    <h3>${place.name}</h3>

                    <p>${place.description}</p>

                </div>

            `;

            results.appendChild(card);

        });

        return;
    }


    // =====================================
    // TEMPLES
    // =====================================

    if (
        searchInput === "temple" ||
        searchInput === "temples"
    ) {

        travelData.temples.forEach(place => {

            const card = document.createElement("div");

            card.className = "result-card";

            card.innerHTML = `

                <img
                    src="${place.imageUrl}"
                    alt="${place.name}"
                >

                <div class="result-content">

                    <h3>${place.name}</h3>

                    <p>${place.description}</p>

                </div>

            `;

            results.appendChild(card);

        });

        return;
    }


    // =====================================
    // COUNTRIES
    // =====================================

    if (
        searchInput === "country" ||
        searchInput === "countries"
    ) {

        travelData.countries.forEach(country => {

           country.cities.forEach(city => {

    const card = document.createElement("div");

    card.className = "result-card";

    const options = {
        timeZone: city.timeZone,
        hour12: true,
        hour: "numeric",
        minute: "numeric",
        second: "numeric"
    };

    const currentTime = new Date().toLocaleTimeString(
        "en-US",
        options
    );

    card.innerHTML = `

        <img
            src="${city.imageUrl}"
            alt="${city.name}"
        >

        <div class="result-content">

            <h3>${city.name}</h3>

            <p>${city.description}</p>

            <p class="country-time">
                🕐 Current time: ${currentTime}
            </p>

        </div>

    `;

    results.appendChild(card);

});

        });

        return;
    }


    // =====================================
    // INVALID SEARCH
    // =====================================

    results.innerHTML = `
        <p>
            No recommendations found.
            Please search for beach, temple, or country.
        </p>
    `;
}

// ==========================================
// RESET BUTTON
// ==========================================

function clearResults() {

    document.getElementById("searchInput").value = "";

    document.getElementById("results").innerHTML = "";

}
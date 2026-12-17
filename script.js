async function init() {
    let pkmCards = await getPkmCards();
    renderPkmCards(pkmCards);
}

async function getPkmCards() {
    try {
        let response = await fetch("https://pokeapi.co" + "/api/v2/pokemon?limit=20")
        let responseData = await response.json();
        console.log(response);
        console.log(responseData);
        return responseData.results; // Gibt das Array mit den 20 Pokémon zurück
    } catch (error) {
        console.log("Server nicht erreichbar!", error);
    }
}

async function renderPkmCards(cards) {
    let pkmCardsContentRef = document.getElementById("pkmCardsContent");
    pkmCardsContentRef.innerHTML = "";

    for (let i = 0; i < cards.length; i++) {
        let detailResponse = await fetch(cards[i].url);
        let pkmDetails = await detailResponse.json();

        pkmCardsContentRef.innerHTML += getCardsTemplate(pkmDetails);
    }
}


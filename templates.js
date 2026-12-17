function getCardsTemplate(pkmDetails) {
    return `
            <div class="character-card">
                <h3>${pkmDetails.name}</h3>
                <img src="${pkmDetails.sprites.other.home.front_shiny}" alt="${pkmDetails.name}">
            </div>
        `;
}
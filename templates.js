function getTypesHtml(types) {
    console.log(types[0].type.name);
}

function getCardsTemplate(pkmDetails) {
    return `
            <div class="character-card">
                <div class="id-name-content">
                    <h3>#${pkmDetails.id}</h3>
                    <h3>${pkmDetails.name}</h3>
                </div>
                <div class="image-content">    
                    <img src="${pkmDetails.sprites.other.home.front_shiny}" alt="${pkmDetails.name}">
                </div>
                <div>
                    ${getTypesHtml(pkmDetails.types)}
                </div>
            </div>
        `;
}


function getTypesHtml(types) {
    let typesHtml = "";
    for (let i = 0; i < types.length; i++) {
        typesHtml += `<span class="type-badge ${types[i].type.name}" title="${types[i].type.name}"></span>`;
    }
    return typesHtml;
}

function getCardsTemplate(pkmDetails) {
    return `
            <button class="character-card">
                <div class="id-name-content">
                    <h3>#${pkmDetails.id}</h3>
                    <h3>${pkmDetails.name}</h3>
                </div>
                <div class="image-content ${pkmDetails.types[0].type.name}">    
                    <img src="${pkmDetails.sprites.other.home.front_shiny}" alt="${pkmDetails.name}">
                </div>
                <div class="types-content">
                    ${getTypesHtml(pkmDetails.types)}
                </div>
            </button>
        `;
}

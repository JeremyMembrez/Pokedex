function getTypesHtml(types) {
    let typesHtml = "";
    for (let i = 0; i < types.length; i++) {
        typesHtml += `<span class="type-badge ${types[i].type.name}" title="${types[i].type.name}"></span>`;
    }
    return typesHtml;
}

function getCardsTemplate(pkmDetails, index) {
    return `
        <li>
            <button class="character-card" onclick="openDialog(${index})" aria-label="Open details for Pokémon number ${pkmDetails.id}, ${pkmDetails.name}">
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
        </li>
        `;
}

function getDialogTemplate(pkmDetails, index) {
    return `
        <div class="dialog-wrapper">
            <button class="nav-arrow" onclick="prevPokemon(${index})" aria-label="Previous">&#10094;</button>
            
            <div class="dialog-card">
                <div class="dialog-header ${pkmDetails.types[0].type.name}">
                    <div class="dialog-top-bar">
                        <span>#${pkmDetails.id}</span>
                        <button class="close-btn" onclick="closeDialog()">&#10005;</button>
                    </div>
                    <h2>${pkmDetails.name}</h2>
                    <img src="${pkmDetails.sprites.other.home.front_shiny}" alt="${pkmDetails.name}">
                </div>

                <div class="dialog-body">
                    <div class="types-content">${getTypesHtml(pkmDetails.types)}</div>
                    ${getStatsHtml(pkmDetails)}
                </div>
            </div>

            <button class="nav-arrow" onclick="nextPokemon(${index})" aria-label="Next">&#10095;</button>
        </div>
    `;
}

function getStatsHtml(pkmDetails) {
    return `
        <div class="stat-row">
            <span>HP</span>
            <span>${pkmDetails.stats[0].base_stat}</span>
            <div class="stat-bar">
                <div class="stat-fill" style="width: ${Math.min(pkmDetails.stats[0].base_stat, 100)}%"></div>
            </div>
        </div>
        <div class="stat-row">
            <span>Attack</span>
            <span>${pkmDetails.stats[1].base_stat}</span>
            <div class="stat-bar">
                <div class="stat-fill" style="width: ${Math.min(pkmDetails.stats[1].base_stat, 100)}%"></div>
            </div>
        </div>
        <div class="stat-row">
            <span>Defense</span>
            <span>${pkmDetails.stats[2].base_stat}</span>
            <div class="stat-bar">
                <div class="stat-fill" style="width: ${Math.min(pkmDetails.stats[2].base_stat, 100)}%"></div>
            </div>
        </div>
    `;
}


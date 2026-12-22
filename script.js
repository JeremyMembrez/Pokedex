let allPokemon = [];
let filteredPokemon = [];
console.log(allPokemon);

let offset = 0;
let limit = 20;

async function init() {
    await getPkmCards();
    renderPkmCards();
}

async function getPkmCards() {
    showLoadingSpinner();
    try {
        let response = await fetch("https://pokeapi.co" + `/api/v2/pokemon?limit=${limit}&offset=${offset}`); //Gibt die ersten 20 Pokemon und speichert diese in response
        let responseData = await response.json(); //Übersetzt den Text Salat in ein JavaScript Objekt
        for (let i = 0; i < responseData.results.length; i++) {
            //durchläuft solange bis alle 20 Einträge da sind
            let detailResponse = await fetch(responseData.results[i].url); //Schnappt sich den Eintrag und holt sich den kompletten Steckbrief aus der url
            let pkmDetails = await detailResponse.json(); //Übersetzt den Steckbrief in ein Javascript Objekt
            allPokemon.push(pkmDetails); //legt den fertigen Steckbrief in mein globales Array allPokemon ab
        }
    } catch (error) {
        console.log("Server nicht erreichbar!", error);
    } finally {
        hideLoadingSpinner();
    }
}

function renderPkmCards() {
    let pkmCardsContentRef = document.getElementById("pkmCardsContent");
    pkmCardsContentRef.innerHTML = "";

    for (let i = 0; i < allPokemon.length; i++) {
        pkmCardsContentRef.innerHTML += getCardsTemplate(allPokemon[i], i);
    }
}

async function loadMorePkm() {
    let btn = document.getElementById("loadMoreBtn");
    btn.disabled = true;
    btn.innerText = "Load...";

    offset += limit;
    await getPkmCards();
    renderPkmCards();

    btn.disabled = false;
    btn.innerText = "Load more";
}

function showLoadingSpinner() {
    document.getElementById("loadingOverlay").classList.remove("d-none");
}

function hideLoadingSpinner() {
    document.getElementById("loadingOverlay").classList.add("d-none");
}

function checkInput() {
    let searchPkmRef = document.getElementById("searchPkm");
    let startSearchRef = document.getElementById("startSearch");

    if (searchPkmRef.value.trim().length >= 3) {
        startSearchRef.disabled = false;
    } else if (searchPkmRef.value.trim().length === 0) {
        startSearchRef.disabled = true;
        renderPkmCards();
        document.getElementById("loadMoreBtn").classList.remove("d-none");
    } else {
        startSearchRef.disabled = true;
    }
}

function filterAndShowNames() {
    filterNames();
    showFilterNames();
    document.getElementById("loadMoreBtn").classList.add("d-none");
}

function filterNames() {
    filteredPokemon = [];
    let searchPkmRef = document.getElementById("searchPkm");
    let searchText = searchPkmRef.value.trim().toLowerCase();

    for (let i = 0; i < allPokemon.length; i++) {
        if (allPokemon[i].name.includes(searchText)) {
            filteredPokemon.push(allPokemon[i]);
        }
    }
}

function showFilterNames() {
    let pkmCardsContentRef = document.getElementById("pkmCardsContent");
    if (filteredPokemon.length === 0) {
        pkmCardsContentRef.innerHTML = `<p>Keine Pokémon gefunden.</p>`;
    } else {
        pkmCardsContentRef.innerHTML = "";
        for (let i = 0; i < filteredPokemon.length; i++) {
            let realIndex = allPokemon.indexOf(filteredPokemon[i]);
            pkmCardsContentRef.innerHTML += getCardsTemplate(filteredPokemon[i], realIndex);
        }
    }
}

function resetSearch() {
    let searchPkmRef = document.getElementById("searchPkm");
    searchPkmRef.value = "";
    checkInput();
}

function openDialog(index) {
    let dialogRef = document.getElementById("pkmDialog");
    dialogRef.innerHTML = getDialogTemplate(allPokemon[index], index);
    dialogRef.showModal();
    document.body.classList.add("no-scroll");
}

function closeDialog() {
    let dialogRef = document.getElementById("pkmDialog");
    dialogRef.close();
    removeScrollLock();
}

function closeDialogOnBackdrop(event) {
    let dialogRef = document.getElementById("pkmDialog");
    if (event.target === dialogRef) {
        closeDialog();
    }
}

function nextPokemon(index) {
    let nextIndex = index + 1;
    if (nextIndex >= allPokemon.length) {
        nextIndex = 0;
    } 
    openDialog(nextIndex);
}

function prevPokemon(index) {
    let prevIndex = index - 1;
    if (prevIndex < 0) {
        prevIndex = allPokemon.length - 1;
    } 
    openDialog(prevIndex);
}

function removeScrollLock() {
    document.body.classList.remove("no-scroll");
}
import { films } from '../data/films.js';

// Grab reference to the container
const filmContainer = document.querySelector('#film-container');
const btnGrid = document.querySelector('#btn-grid');
const btnList = document.querySelector('#btn-list');

// Fat arrow function to build a single film card
const buildCard = (film) => {
    // Create card element
    const card = document.createElement('div');
    card.className = 'film-card';

    // Create image element and set src + alt using template literal
    const img = document.createElement('img');
    img.src = `https://resources.dgmuvu.com/films/${film.episode_id}.webp`;
    img.alt = `${film.title} movie poster`;

    // Create info section
    const info = document.createElement('div');
    info.className = 'film-info';

    // Use innerHTML with template literals to fill content
    info.innerHTML = `
        <p class="film-episode">${film.episode}</p>
        <h2 class="film-title">${film.title}</h2>
        <div class="film-details">
            <p><span class="label">Director</span> ${film.director}</p>
            <p><span class="label">Producer</span> ${film.producer}</p>
            <p><span class="label">Released</span> ${film.release_date}</p>
        </div>
    `;

    // Append image and info to card
    card.appendChild(img);
    card.appendChild(info);
 

    return card;
};

// Fat arrow function to render all films using a for loop
const renderFilms = () => {
    filmContainer.innerHTML = '';
    for (let i = 0; i < films.length; i++) {
        const card = buildCard(films[i]);
        filmContainer.appendChild(card);
    }
};

// Fat arrow function to switch to grid view
const switchToGrid = () => {
    filmContainer.className = 'grid-view';
    btnGrid.className = 'layout-btn active';
    btnList.className = 'layout-btn';
};

// Fat arrow function to switch to list view
const switchToList = () => {
    filmContainer.className = 'list-view';
    btnList.className = 'layout-btn active';
    btnGrid.className = 'layout-btn';
};

// Add event listeners for layout buttons
btnGrid.addEventListener('click', switchToGrid);
btnList.addEventListener('click', switchToList);

// Initial render
renderFilms();
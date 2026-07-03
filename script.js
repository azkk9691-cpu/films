// ==========================
// ELEMENTLAR
// ==========================

const moviesBox = document.getElementById("movies");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const searchBtn = document.getElementById("searchBtn");

const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalYear = document.getElementById("modalYear");
const modalRating = document.getElementById("modalRating");
const modalRuntime = document.getElementById("modalRuntime");
const modalLanguage = document.getElementById("modalLanguage");
const modalCategories = document.getElementById("modalCategories");
const modalSummary = document.getElementById("modalSummary");

// ==========================
// O'ZGARUVCHILAR
// ==========================

let allMovies = [...movies];
let filteredMovies = [...movies];

// ==========================
// CATEGORYLARNI CHIQARISH
// ==========================

const categorySet = new Set();

movies.forEach(movie => {

    movie.Categories.split("|").forEach(category => {

        categorySet.add(category.trim());

    });

});

[...categorySet].sort().forEach(category => {

    const option = document.createElement("option");

    option.value = category;
    option.textContent = category;

    categorySelect.append(option);

});


function renderMovies(movieArray) {

    moviesBox.innerHTML = "";

    if (movieArray.length === 0) {

        moviesBox.innerHTML = `
            <h2 style="
                color:white;
                text-align:center;
                width:100%;
                grid-column: 1 / -1;
            ">
                Movie Not Found 😢
            </h2>
        `;

        return;

    }

    movieArray.forEach(movie => {

        const card = document.createElement("div");

        card.className = "card";
        card.dataset.imdb = movie.imdb_id;

        card.innerHTML = `

            <div class="poster-wrap">
                <img
                    src="${movie.ImageURL}"
                    alt="${movie.Title}"
                    onerror="this.src='https://placehold.co/300x450?text=No+Image'"
                >
            </div>

            <div class="card-body">

                <h2>${movie.Title}</h2>

                <div class="info">

                    <span>${movie.imdb_rating}</span>

                    <span>${movie.movie_year}</span>

                    <span>${movie.runtime} min</span>

                </div>

                <p class="category">

                    ${movie.Categories.split("|").join(", ")}

                </p>

                <button class="more-btn">

                    More Info

                </button>

            </div>

        `;

        moviesBox.append(card);

    });

}


renderMovies(filteredMovies);



searchInput.addEventListener("input", updateMovies);
searchBtn.addEventListener("click", updateMovies);

searchInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") updateMovies();

});

categorySelect.addEventListener("change", updateMovies);


sortSelect.addEventListener("change", updateMovies);


function updateMovies() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const categoryValue = categorySelect.value;
    const sortValue = sortSelect.value;

    filteredMovies = [...allMovies];


    if (searchValue !== "") {

        filteredMovies = filteredMovies.filter(movie =>
            String(movie.Title).toLowerCase().includes(searchValue)
        );

    }


    if (categoryValue !== "All") {

        filteredMovies = filteredMovies.filter(movie =>
            movie.Categories.includes(categoryValue)
        );

    }

    if (sortValue === "az") {

        filteredMovies.sort((a, b) =>
            String(a.Title).localeCompare(String(b.Title))
        );

    }

    else if (sortValue === "za") {

        filteredMovies.sort((a, b) =>
            String(b.Title).localeCompare(String(a.Title))
        );

    }

    else if (sortValue === "rating") {

        filteredMovies.sort((a, b) =>
            b.imdb_rating - a.imdb_rating
        );

    }

    else if (sortValue === "year") {

        filteredMovies.sort((a, b) =>
            b.movie_year - a.movie_year
        );

    }

    renderMovies(filteredMovies);

}

moviesBox.addEventListener("click", (e) => {

    if (!e.target.classList.contains("more-btn")) return;

    const card = e.target.closest(".card");
    const imdbId = card.dataset.imdb;

    const movie = movies.find(m => m.imdb_id === imdbId);

    if (!movie) return;

    modalImg.src = movie.ImageURL;
    modalImg.onerror = () => { modalImg.src = "https://placehold.co/300x450?text=No+Image"; };
    modalTitle.textContent = movie.Title;
    modalYear.textContent = movie.movie_year;
    modalRating.textContent = movie.imdb_rating;
    modalRuntime.textContent = movie.runtime;
    modalLanguage.textContent = movie.language;
    modalCategories.textContent = movie.Categories.split("|").join(", ");
    modalSummary.textContent = movie.summary;

    modal.classList.add("active");

});

closeModal.addEventListener("click", () => {

    modal.classList.remove("active");

});

modal.addEventListener("click", (e) => {

    if (e.target === modal) modal.classList.remove("active");

});

// hala madrid

const names = 'films'
const name = 'aziz'
const num = 943212010
const reating = '9.9'

localStorage.setItem('names', names)
localStorage.setItem('nane', name)
localStorage.setItem('num', num)
localStorage.setItem('reating', reating)
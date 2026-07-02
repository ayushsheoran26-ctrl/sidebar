const APILINK = "https://www.omdbapi.com/?apikey=ce906007";
const IMG_PATH = "";
const SEARCHAPI = "https://www.omdbapi.com/?apikey=ce906007&s=";

const main = document.getElementById("section");
const form = document.getElementById("form");
const query = document.getElementById("query");

returnmovies(SEARCHAPI + "")
function returnmovies(link) {
    fetch(link).then(res => res.json())
        .then(function (data) {
            console.log(data.Search);
            if (!data.Search) {
                main.innerHTML = "<h2>No results found</h2>";
                return;
            }

            main.innerHTML = '';

            data.Search.forEach(element => {
                const divv_card = document.createElement('div');
                divv_card.classList.add("card");

                const div_row = document.createElement('div');

                const div_column = document.createElement('div');
                div_column.classList.add("column");

                const image = document.createElement('img');
                image.classList.add("thumbnail");
                const title = document.createElement('h3');
                const center = document.createElement('center');

                title.innerHTML = `${element.Title}`;
                image.src = element.Poster;

                center.appendChild(image);
                divv_card.appendChild(center);
                divv_card.appendChild(title);
                div_column.appendChild(divv_card);
                div_row.appendChild(div_column);
                main.appendChild(div_row);
            });
        });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    main.innerHTML = ''
    const searchItem = query.value;

    if (searchItem) {
        returnmovies(SEARCHAPI + searchItem);
        query.value = '';
    }
});
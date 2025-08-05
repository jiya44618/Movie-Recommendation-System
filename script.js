document.addEventListener('DOMContentLoaded', () => {
    // DOM elements
    const searchBar = document.getElementById('search-bar');
    const searchBtn = document.getElementById('search1');
    const suggestionsBox = document.getElementById('suggestions-box');
    const movieGrid = document.getElementById('movie-grid');
    const movieCards = document.querySelectorAll('.movie-card');
    const noResultsMessage = document.getElementById('no-results-message');

    // Suggestions list
    const suggestionTitles = [
        "3 Idiots","Stree","Tadap","Dhadak","The World war","War","Dil", "Lagaan", "Sholay", "Dangal", "Gangs of Wasseypur", "Jawan",
        "Mughal-e-Azam", "Dilwale Dulhania Le Jayenge", "Queen", "Barfi!", "Pathaan",
        "Andhadhun", "Bajrangi Bhaijaan", "My Name Is Khan", "Zindagi Na Milegi Dobara",
        "Taare Zameen Par", "PK","I love you", "Kabhi Khushi Kabhie Gham", "Kal Ho Naa Ho", "RRR (Hindi)",
        "Chak De! India", "Swades", "Rang De Basanti", "Haider", "Udaan", "Kahaani",
        "Drishyam", "Gully Boy","Titanic", "Padmaavat", "Bajirao Mastani", "War", "Sultan", "Sanju",
        "Tiger Zinda Hai", "Dhoom 3","Janwar", "Chennai Express", "Yeh Jawaani Hai Deewani",
        "K.G.F: Chapter 2","ramayana ", "Pushpa: The Rise", "Brahmastra: Part One – Shiva"
    ];
    const existingTitles = Array.from(movieCards).map(card => {
    const h3 = card.querySelector('h3');
    return h3 ? h3.textContent : '';
});
    const movieTitles = [...new Set([...suggestionTitles, ...existingTitles])];

    // Filter movies function
    const filterMovies = () => {
        const searchTerm = searchBar.value.toLowerCase();
        let foundMovies = 0;

        movieCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const isVisible = title.includes(searchTerm);
            card.style.display = isVisible ? 'block' : 'none';
            if (isVisible) foundMovies++;
        });

        if (foundMovies > 0) {
            noResultsMessage.classList.add('hidden');
            movieGrid.style.display = 'grid';
        } else {
            noResultsMessage.classList.remove('hidden');
            movieGrid.style.display = 'none';
        }
    };

    // Show suggestions function
    const showSuggestions = () => {
        const input = searchBar.value.toLowerCase();
        suggestionsBox.innerHTML = '';

        if (input.length > 0) {
            const suggestions = movieTitles.filter(title => title.toLowerCase().includes(input));
            if (suggestions.length > 0) {
                const list = document.createElement('ul');
                suggestions.forEach(suggestionText => {
                    const listItem = document.createElement('li');
                    listItem.textContent = suggestionText;
                    listItem.className = 'p-3 hover:bg-gray-700 cursor-pointer text-gray-300';
                    listItem.onclick = () => {
                        searchBar.value = suggestionText;
                        suggestionsBox.classList.add('hidden');
                        filterMovies();
                    };
                    list.appendChild(listItem);
                });
                suggestionsBox.appendChild(list);
                suggestionsBox.classList.remove('hidden');
            } else {
                suggestionsBox.classList.add('hidden');
            }
        } else {
            suggestionsBox.classList.add('hidden');
        }
    };

    // Event listeners
    searchBar.onkeyup = () => {
        filterMovies();
        showSuggestions();
    };
    if (searchBtn) {
        searchBtn.onclick = () => {
            filterMovies();
            showSuggestions();
        };
    }
    document.addEventListener('click', (event) => {
        if (!searchBar.contains(event.target) && !suggestionsBox.contains(event.target)) {
            suggestionsBox.classList.add('hidden');
        }
    });

    // Recommended movies fetch
    fetchRecommendedMovies('');
});

// Recommended movies API call
function fetchRecommendedMovies(searchTerm) {
    fetch('http://127.0.0.1:5000/recommend', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({search: searchTerm})
    })
    .then(res => res.json())
    .then(data => {
        const grid = document.getElementById('recommended-grid');
        grid.innerHTML = '';
        data.forEach(movie => {
            const card = document.createElement('div');
            card.className = 'movie-card';
            card.innerHTML = `<img src="${movie.img}"><h3>${movie.title}</h3>`;
            grid.appendChild(card);
        });
    });
}

// Loading page hide
window.onload = function(){
    document.getElementById("load").style.display = "none";
    document.getElementById("home").style.display = "block";    
}

// Header hide on scroll
window.onscroll = function() { 
    var scroll = window.pageYOffset; 
    document.getElementById("header").style.display = (scroll > 20) ? "none" : "initial";
}

// Image slider
var counter = 0; 
var images = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn%3AANd9GcTTlxT3a0KvNjeyoYt5oWO3JxmBz1oXRg4qjA&usqp=CAU",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn%3AANd9GcRpcNm9-DIRPevr43a4SZvqy1S8KgpgwrzS_w&usqp=CAU",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn%3AANd9GcRyJ1mWn3WqmjoIqWDDSLRw30WQgGgAQAjYwg&usqp=CAU",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqgXi5bSr555HTEkPZwQtA5yWRdP0whEgRTB9aosfqtI3arlRT&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn%3AANd9GcT3uvafsa2yzzsBMbnClGQ-9rGtUA7xFCysqw&usqp=CAU",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn%3AANd9GcR6eLIlq8xmjBIY4sTPhgCbl2T346dGs3Nbdw&usqp=CAU"
]; 

setInterval(function changeImg() { 
    var img = document.querySelector("#img-slide");
    var img2 = document.querySelector("#img-slide2");
    var img3 = document.querySelector("#img-slide3");
    var img4 = document.querySelector("#img-slide4");
    if (img) img.src = images[counter];
    if (img2) img2.src = images[counter];
    if (img3) img3.src = images[counter];
    if (img4) img4.src = images[counter];
    counter++;
    if(counter > images.length - 1){
        counter = 0;
    }
}, 2000);

// Tabs function
function tabs(tabc) {
    var tabs = document.getElementsByClassName("tabsc");
    for (var i = 0; i < tabs.length; i++) {
       tabs[i].style.display = "none";  
    }
    document.getElementById(tabc).style.display = "block";  
}

// movie play
const tom = document.getElementById("Tom");
tom.addEventListener("click", function() {
    window.location.href = "https://youtu.be/PdYuDMdED1E?si=cXmojitsEi3vQ264";
});

const jump = document.getElementById("jump");
jump.addEventListener("click", function() {
    window.location.href = "https://watch.plex.tv/watch/show/21-jump-street?uri=provider%3A%2F%2Ftv.plex.provider.vod%2Flibrary%2Fmetadata%2F5d9c086c08fddd001f29a56c";
});



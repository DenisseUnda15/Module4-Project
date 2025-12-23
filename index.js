//'https://www.omdbapi.com/?apikey=8894c38&s=potter'


async function main() {
    const movies = await fetch(`https://www.omdbapi.com/?apikey=8894c38&s=potter`);
    const moviesData = await movies.json();
    const movieListEl = document.querySelector(".movie-list");
   console.log(moviesData);
    movieListEl.innerHTML =  moviesData
    .map((movie) => ` <div class="movie-poster">
        <div class="movie-poster--container">
          <h3>${movie.Title}</h3>
            <p><b>${movie.poster}</b><img src=""></p>
            <p><b>${movie.Year}</b>2020</p>
            <p><b>Rating:</b>4.5</p>
           </div>
          </div>`
        ).join("");

}


 main();

 

 
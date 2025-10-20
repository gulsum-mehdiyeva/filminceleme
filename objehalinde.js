const tekObje={/*once degiskeni ekledim*/
    movies: [
  { title: "Inception", rating: 8.8, genre: "Sci-Fi" },
  { title: "Titanic", rating: 7.9, genre: "Drama" },
  { title: "Avengers", rating: 8.3, genre: "Action" },
  { title: "Cars", rating: 7.1, genre: "Animation" }
],
/*simdi fonksionlari objeye ekleyorum*/

capitalizeMovieTitles:function(){/*yeni array dondurmek*/
    return this.movies.map((movie => ({
    ...movie,
    title: movie.title.toUpperCase()
  })));
},
findyouraverage:function(){/*ortalamani bulmak*/
    const ortalama= this.movies.reduce((acc, movie) => acc + movie.rating, 0) / this.movies.length;
    console.log(`Ortalama Film Puanı: ${ortalama}`);
    return ortalama
},
filterByMinimumScore:function(minPuan) {/*filtrelemek*/
   const filterMovies = this.movies.filter(movie => movie.rating >= minPuan);
filterMovies.sort((a, b) => b.rating - a.rating);
console.log(`${minPuan} ve üzeri filmler:`);
filterMovies.forEach(movie => 
  console.log(`Film: ${movie.title} | Tür: ${movie.genre} | Puan: ${movie.rating}`)
);
return filterMovies
},

addMovie:function (newMovie, callback) {/*film eklemek*/
    const movieTitles = this.movies.map(movie => movie.title.toUpperCase());
    if (movieTitles.includes(newMovie.toUpperCase())) {
    console.log("Film zaten mevcut");
  } else {
   this.movies.push({ title: newMovie, rating: 0, genre: "Bilinmiyor" });
    if (callback) callback(newMovie);
  }
  return this.movies
},
}


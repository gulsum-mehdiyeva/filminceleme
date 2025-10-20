const movies = [
  { title: "Inception", rating: 8.8, genre: "Sci-Fi" },
  { title: "Titanic", rating: 7.9, genre: "Drama" },
  { title: "Avengers", rating: 8.3, genre: "Action" },
  { title: "Cars", rating: 7.1, genre: "Animation" }
];

// 1️⃣ Film adlarını büyük harfe çevir
const moviesUpperCase = movies.map(movie => ({
  ...movie,
  title: movie.title.toUpperCase()
}));

console.log("Büyük harfli film listesi:", moviesUpperCase);

// 2️⃣ Ortalama puanı hesapla
let ortalama = movies.reduce((acc, movie) => acc + movie.rating, 0) / movies.length;
console.log(`Ortalama Film Puanı: ${ortalama}`);

// 3️⃣ Minimum puana göre filtrele ve sırala
let minPuan = Number(prompt("Minimum puanı girin:"));
const filterMovies = movies.filter(movie => movie.rating >= minPuan);
filterMovies.sort((a, b) => b.rating - a.rating);

console.log(`${minPuan} ve üzeri filmler:`);
filterMovies.forEach(movie => 
  console.log(`Film: ${movie.title} | Tür: ${movie.genre} | Puan: ${movie.rating}`)
);

// 4️⃣ Film ekleme fonksiyonu (callback ile)
function addMovie(newMovie, callback) {
    const movieTitles = movies.map(movie => movie.title.toUpperCase());
    if (movieTitles.includes(newMovie.toUpperCase())) {
    console.log("Film zaten mevcut");
  } else {
    movies.push({ title: newMovie, rating: 0, genre: "Bilinmiyor" });
    if (callback) callback(newMovie);
  }
}

// Örnek kullanım: kullanıcıdan yeni film ekleme
let yeniFilm = prompt("Yeni film adı girin:");
addMovie(yeniFilm, (eklenenFilm) => {
  console.log(`Yeni film başarıyla eklendi: ${eklenenFilm}`);
  console.log("\nGüncel Film Listesi:");
  movies.forEach(movie => 
    console.log(`Film: ${movie.title} | Tür: ${movie.genre} | Puan: ${movie.rating}`)
  );
});
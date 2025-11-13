import { Injectable, signal } from '@angular/core';
import { Movie } from '../models/movie.model';

/**
 * Servicio MoviesService
 * Proporciona datos estáticos de películas para toda la aplicación
 * Utiliza señales (signal) para gestionar el estado de las películas
 */
@Injectable({
  providedIn: 'root' // Hace que el servicio esté disponible en toda la app
})
export class MoviesService {
  
  // Señal con el array de películas (uso de signals - REQUISITO VALORADO)
  private moviesSignal = signal<Movie[]>([
    {
      id: 1,
      title: 'El Padrino',
      year: 1972,
      director: 'Francis Ford Coppola',
      genre: ['Drama', 'Crimen'],
      duration: 175,
      rating: 9.2,
      imageUrl: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400',
      synopsis: 'La historia de la familia Corleone y su imperio criminal en Nueva York. Una obra maestra del cine que explora temas de poder, familia y lealtad.',
      cast: ['Marlon Brando', 'Al Pacino', 'James Caan'],
      awards: ['3 Oscars', 'Mejor Película'],
      streaming: true
    },
    {
      id: 2,
      title: 'Pulp Fiction',
      year: 1994,
      director: 'Quentin Tarantino',
      genre: ['Crimen', 'Drama'],
      duration: 154,
      rating: 8.9,
      imageUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400',
      synopsis: 'Historias entrelazadas de criminales en Los Ángeles. Una narrativa no lineal revolucionaria que redefinió el cine de los 90.',
      cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
      awards: ['Palma de Oro', 'Oscar al Mejor Guión'],
      streaming: true
    },
    {
      id: 3,
      title: 'El Caballero Oscuro',
      year: 2008,
      director: 'Christopher Nolan',
      genre: ['Acción', 'Crimen', 'Drama'],
      duration: 152,
      rating: 9.0,
      imageUrl: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400',
      synopsis: 'Batman debe aceptar una de las pruebas psicológicas y físicas más grandes para luchar contra la injusticia, enfrentándose al Joker.',
      cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
      awards: ['2 Oscars', 'Mejor Actor de Reparto (Heath Ledger)'],
      streaming: true
    },
    {
      id: 4,
      title: 'Origen',
      year: 2010,
      director: 'Christopher Nolan',
      genre: ['Acción', 'Ciencia Ficción', 'Thriller'],
      duration: 148,
      rating: 8.8,
      imageUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400',
      synopsis: 'Un ladrón que roba secretos corporativos mediante el uso de la tecnología de compartir sueños recibe la tarea inversa de plantar una idea.',
      cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Ellen Page'],
      awards: ['4 Oscars', 'Mejores Efectos Visuales'],
      streaming: true
    },
    {
      id: 5,
      title: 'Matrix',
      year: 1999,
      director: 'Lana y Lilly Wachowski',
      genre: ['Acción', 'Ciencia Ficción'],
      duration: 136,
      rating: 8.7,
      imageUrl: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400',
      synopsis: 'Un hacker descubre que la realidad que conoce es una simulación creada por máquinas inteligentes. La revolución comienza.',
      cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'],
      awards: ['4 Oscars', 'Mejores Efectos Visuales'],
      streaming: true
    },
    {
      id: 6,
      title: 'Forrest Gump',
      year: 1994,
      director: 'Robert Zemeckis',
      genre: ['Drama', 'Romance'],
      duration: 142,
      rating: 8.8,
      imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400',
      synopsis: 'La historia de un hombre con un coeficiente intelectual bajo que, sin pretenderlo, influye en varios eventos históricos de Estados Unidos.',
      cast: ['Tom Hanks', 'Robin Wright', 'Gary Sinise'],
      awards: ['6 Oscars', 'Mejor Película'],
      streaming: true
    },
    {
      id: 7,
      title: 'Interstellar',
      year: 2014,
      director: 'Christopher Nolan',
      genre: ['Ciencia Ficción', 'Drama'],
      duration: 169,
      rating: 8.6,
      imageUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400',
      synopsis: 'Un grupo de exploradores viaja a través de un agujero de gusano en el espacio para asegurar la supervivencia de la humanidad.',
      cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
      awards: ['Oscar a Mejores Efectos Visuales'],
      streaming: false
    },
    {
      id: 8,
      title: 'La Lista de Schindler',
      year: 1993,
      director: 'Steven Spielberg',
      genre: ['Biografía', 'Drama', 'Historia'],
      duration: 195,
      rating: 9.0,
      imageUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400',
      synopsis: 'La verdadera historia de Oskar Schindler, quien salvó a más de mil judíos del Holocausto empleándolos en sus fábricas.',
      cast: ['Liam Neeson', 'Ben Kingsley', 'Ralph Fiennes'],
      awards: ['7 Oscars', 'Mejor Película'],
      streaming: true
    }
  ]);

  constructor() {
    console.log('MoviesService inicializado con', this.moviesSignal().length, 'películas');
  }

  /**
   * Obtiene todas las películas
   * @returns Array de películas
   */
  getMovies(): Movie[] {
    return this.moviesSignal();
  }

  /**
   * Obtiene una película por su ID
   * @param id - ID de la película
   * @returns Película encontrada o undefined
   */
  getMovieById(id: number): Movie | undefined {
    return this.moviesSignal().find(movie => movie.id === id);
  }

  /**
   * Filtra películas por género
   * @param genre - Género a filtrar
   * @returns Array de películas filtradas
   */
  getMoviesByGenre(genre: string): Movie[] {
    return this.moviesSignal().filter(movie => 
      movie.genre.includes(genre)
    );
  }

  /**
   * Obtiene películas con puntuación mínima
   * @param minRating - Puntuación mínima
   * @returns Array de películas filtradas
   */
  getMoviesByRating(minRating: number): Movie[] {
    return this.moviesSignal().filter(movie => 
      movie.rating >= minRating
    );
  }

  /**
   * Obtiene todos los géneros únicos disponibles
   * @returns Array de géneros únicos
   */
  getAllGenres(): string[] {
    const genres = new Set<string>();
    this.moviesSignal().forEach(movie => {
      movie.genre.forEach(g => genres.add(g));
    });
    return Array.from(genres).sort();
  }

  /**
   * Obtiene estadísticas de las películas
   * @returns Objeto con estadísticas
   */
  getMoviesStats() {
    const movies = this.moviesSignal();
    const totalMovies = movies.length;
    const avgRating = movies.reduce((sum, m) => sum + m.rating, 0) / totalMovies;
    const totalDuration = movies.reduce((sum, m) => sum + m.duration, 0);
    
    return {
      totalMovies,
      averageRating: avgRating.toFixed(1),
      totalHours: Math.floor(totalDuration / 60),
      genres: this.getAllGenres().length
    };
  }
}
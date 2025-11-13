// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-movies-list',
//   imports: [],
//   templateUrl: './movies-list.html',
//   styleUrl: './movies-list.css',
// })
// export class MoviesList {

// }
import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MoviesService } from '../../services/movies';
import { Movie } from '../../models/movie.model';

/**
 * Componente Movies - Listado de películas
 * Muestra todas las películas disponibles con opción de filtrado
 * Utiliza signals para gestionar el estado y computed para filtros reactivos
 */
@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './movies-list.html',
  styleUrl: './movies-list.css'
})
export class MoviesComponent implements OnInit {
  
  // Señal con todas las películas
  movies = signal<Movie[]>([]);
  
  // Señal para el filtro de género seleccionado
  selectedGenre = signal<string>('todos');
  
  // Señal para el filtro de puntuación mínima
  minRating = signal<number>(0);
  
  // Géneros disponibles para el filtro
  genres = signal<string[]>([]);
  
  // Señal para mostrar/ocultar filtros en móvil
  showFilters = signal(false);
  
  // Películas filtradas usando computed (reactivo)
  filteredMovies = computed(() => {
    let result = this.movies();
    
    // Filtrar por género
    if (this.selectedGenre() !== 'todos') {
      result = result.filter(movie => 
        movie.genre.includes(this.selectedGenre())
      );
    }
    
    // Filtrar por puntuación mínima
    if (this.minRating() > 0) {
      result = result.filter(movie => 
        movie.rating >= this.minRating()
      );
    }
    
    return result;
  });

  constructor(private moviesService: MoviesService) {}

  ngOnInit(): void {
    // Cargar películas y géneros al inicializar
    this.loadMovies();
    this.loadGenres();
  }

  /**
   * Carga todas las películas desde el servicio
   */
  loadMovies(): void {
    const allMovies = this.moviesService.getMovies();
    this.movies.set(allMovies);
  }

  /**
   * Carga todos los géneros disponibles
   */
  loadGenres(): void {
    const allGenres = this.moviesService.getAllGenres();
    this.genres.set(allGenres);
  }

  /**
   * Cambia el filtro de género
   */
  filterByGenre(genre: string): void {
    this.selectedGenre.set(genre);
  }

  /**
   * Cambia el filtro de puntuación mínima
   */
  filterByRating(rating: number): void {
    this.minRating.set(rating);
  }

  /**
   * Reinicia todos los filtros
   */
  resetFilters(): void {
    this.selectedGenre.set('todos');
    this.minRating.set(0);
  }

  /**
   * Alterna la visibilidad de los filtros (móvil)
   */
  toggleFilters(): void {
    this.showFilters.set(!this.showFilters());
  }

  /**
   * Obtiene las estrellas para mostrar la puntuación
   */
  getStars(rating: number): string {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    return '⭐'.repeat(fullStars) + (halfStar ? '✨' : '');
  }
}

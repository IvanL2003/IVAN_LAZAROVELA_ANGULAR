// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-movie-detail',
//   imports: [],
//   templateUrl: './movie-detail.html',
//   styleUrl: './movie-detail.css',
// })
// export class MovieDetail {

// }
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MoviesService } from '../../services/movies';
import { Movie } from '../../models/movie.model';

/**
 * Componente Movie-Detail - Detalle de una película
 * Muestra información completa de una película específica
 * Ruta hija de Movies: /movies/:id
 */
@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css'
})
export class MovieDetailComponent implements OnInit {
  
  // Señal para la película actual
  movie = signal<Movie | undefined>(undefined);
  
  // Señal para controlar el estado de carga
  isLoading = signal(true);
  
  // Señal para mostrar/ocultar sección de reparto
  showCast = signal(true);
  
  // Señal para mostrar/ocultar premios
  showAwards = signal(true);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private moviesService: MoviesService
  ) {}

  ngOnInit(): void {
    // Obtener el ID de la película desde la ruta
    this.route.params.subscribe(params => {
      const movieId = +params['id']; // Convertir a número
      this.loadMovie(movieId);
    });
  }

  /**
   * Carga la película según el ID
   */
  loadMovie(id: number): void {
    this.isLoading.set(true);
    
    // Simular un pequeño delay para mostrar el loading
    setTimeout(() => {
      const foundMovie = this.moviesService.getMovieById(id);
      this.movie.set(foundMovie);
      this.isLoading.set(false);
      
      // Si no se encuentra la película, redirigir al listado
      if (!foundMovie) {
        console.error('Película no encontrada');
        this.router.navigate(['/movies']);
      }
    }, 300);
  }

  /**
   * Vuelve al listado de películas
   */
  goBack(): void {
    this.router.navigate(['/movies']);
  }

  /**
   * Alterna la visibilidad del reparto
   */
  toggleCast(): void {
    this.showCast.set(!this.showCast());
  }

  /**
   * Alterna la visibilidad de premios
   */
  toggleAwards(): void {
    this.showAwards.set(!this.showAwards());
  }

  /**
   * Genera estrellas según la puntuación
   */
  getStarRating(rating: number): string[] {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 10 - fullStars - (hasHalfStar ? 1 : 0);
    
    return [
      ...Array(fullStars).fill('⭐'),
      ...(hasHalfStar ? ['✨'] : []),
      ...Array(emptyStars).fill('☆')
    ];
  }

  /**
   * Obtiene películas relacionadas por género
   */
  getRelatedMovies(): Movie[] {
    const currentMovie = this.movie();
    if (!currentMovie) return [];
    
    return this.moviesService.getMovies()
      .filter(m => 
        m.id !== currentMovie.id && 
        m.genre.some(g => currentMovie.genre.includes(g))
      )
      .slice(0, 3); // Máximo 3 películas relacionadas
  }
}
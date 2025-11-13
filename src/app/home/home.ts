import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MoviesService } from '../services/movies';

/**
 * Componente Home
 * Página de bienvenida de la aplicación
 * Muestra estadísticas y películas destacadas usando signals
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  
  // Señal para el título de bienvenida
  welcomeTitle = signal('¡Bienvenido a MovieApp!');
  
  // Señal para la descripción
  description = signal('Tu destino definitivo para descubrir películas increíbles');
  
  // Señal para las estadísticas de películas
  stats = signal({
    totalMovies: 0,
    averageRating: '0',
    totalHours: 0,
    genres: 0
  });

  // Señal para mostrar/ocultar estadísticas
  showStats = signal(true);

  // Características de la aplicación
  features = [
    {
      icon: '🎬',
      title: 'Catálogo Extenso',
      description: 'Explora nuestra colección de películas clásicas y modernas'
    },
    {
      icon: '⭐',
      title: 'Puntuaciones',
      description: 'Consulta las valoraciones de cada película'
    },
    {
      icon: '🎭',
      title: 'Múltiples Géneros',
      description: 'Desde acción hasta drama, encuentra tu género favorito'
    },
    {
      icon: '📊',
      title: 'Información Detallada',
      description: 'Director, reparto, premios y mucho más'
    }
  ];

  constructor(private moviesService: MoviesService) {}

  ngOnInit(): void {
    // Obtener estadísticas del servicio al iniciar el componente
    this.loadStats();
  }

  /**
   * Carga las estadísticas de películas desde el servicio
   */
  loadStats(): void {
    const movieStats = this.moviesService.getMoviesStats();
    this.stats.set(movieStats);
  }

  /**
   * Alterna la visibilidad de las estadísticas
   */
  toggleStats(): void {
    this.showStats.set(!this.showStats());
  }
}
// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-header',
//   imports: [],
//   templateUrl: './header.html',
//   styleUrl: './header.css',
// })
// export class Header {

// }
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

/**
 * Componente Header
 * Muestra la cabecera de la aplicación con navegación principal
 * Utiliza señales (signal) para gestionar el estado del menú móvil
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  // Señal para controlar el estado del menú móvil (requisito: uso de signals)
  isMenuOpen = signal(false);

  // Nombre de la aplicación
  appName: string = 'MovieApp';

  // Enlaces de navegación principales
  navLinks = [
    { path: '/home', label: 'Inicio', icon: '🏠' },
    { path: '/movies', label: 'Películas', icon: '🎬' },
    { path: '/info', label: 'Info', icon: 'ℹ️' },
  ];

  /**
   * Alterna el estado del menú móvil
   */
  toggleMenu(): void {
    this.isMenuOpen.set(!this.isMenuOpen());
  }

  /**
   * Cierra el menú móvil (útil al hacer clic en un enlace)
   */
  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}

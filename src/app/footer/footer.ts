import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})

export class FooterComponent {
  // Año actual para el copyright
  currentYear: number = new Date().getFullYear();
  
  // Información del desarrollador
  developerName: string = 'Iván Lazarovela';
  
  // Enlaces a redes sociales (ejemplo)
  socialLinks = [
    { name: 'GitHub', url: 'https://github.com', icon: '🔗' },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: '💼' },
    { name: 'Twitter', url: 'https://twitter.com', icon: '🐦' }
  ];
}

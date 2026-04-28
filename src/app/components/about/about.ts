import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  features = [
    'Bodas, villas y eventos exclusivos',
    'DJs y artistas de primer nivel',
    'Producción audiovisual y escenografía',
    'Presupuesto personalizado sin compromiso',
    'Desplazamiento a cualquier punto de España'
  ];
}

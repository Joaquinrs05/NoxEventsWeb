import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: SafeHtml;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class Services {
  private sanitizer = inject(DomSanitizer);

  private svg(markup: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(markup);
  }

  services: Service[] = [
    {
      id: 'bodas',
      title: 'Bodas',
      description: 'Convertimos tu día más especial en un recuerdo eterno. Coordinamos cada detalle con pasión y perfección para que solo tengas que disfrutar.',
      icon: this.svg(`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 42s-18-12-18-24a10 10 0 0 1 18-6 10 10 0 0 1 18 6c0 12-18 24-18 24z" stroke="url(#g1)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <defs><linearGradient id="g1" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse"><stop stop-color="#8A2BE2"/><stop offset="1" stop-color="#00F0FF"/></linearGradient></defs>
      </svg>`)
    },
    {
      id: 'shows',
      title: 'Shows & Espectáculos',
      description: 'Artistas, actuaciones en vivo y espectáculos que elevan la energía de cualquier evento. Magia que no se olvida.',
      icon: this.svg(`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="24,4 29,17 43,17 32,26 36,40 24,32 12,40 16,26 5,17 19,17" stroke="url(#g2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <defs><linearGradient id="g2" x1="5" y1="4" x2="43" y2="40" gradientUnits="userSpaceOnUse"><stop stop-color="#8A2BE2"/><stop offset="1" stop-color="#00F0FF"/></linearGradient></defs>
      </svg>`)
    },
    {
      id: 'dj',
      title: 'DJ & Música',
      description: 'Los mejores DJs de la Costa del Sol para que la pista no pare. Música en directo que conecta con el alma de tu evento.',
      icon: this.svg(`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="18" stroke="url(#g3)" stroke-width="2.5"/>
        <circle cx="24" cy="24" r="5" stroke="url(#g3)" stroke-width="2.5"/>
        <path d="M24 6v6M24 36v6M6 24h6M36 24h6" stroke="url(#g3)" stroke-width="2.5" stroke-linecap="round"/>
        <defs><linearGradient id="g3" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse"><stop stop-color="#8A2BE2"/><stop offset="1" stop-color="#00F0FF"/></linearGradient></defs>
      </svg>`)
    },
    {
      id: 'villas',
      title: 'Villas & Espacios',
      description: 'Acceso a las localizaciones más exclusivas de la Costa del Sol. Espacios únicos que hacen que tu evento sea diferente.',
      icon: this.svg(`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 44V20L24 6l20 14v24H30V32h-12v12H4z" stroke="url(#g4)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <defs><linearGradient id="g4" x1="4" y1="6" x2="44" y2="44" gradientUnits="userSpaceOnUse"><stop stop-color="#8A2BE2"/><stop offset="1" stop-color="#00F0FF"/></linearGradient></defs>
      </svg>`)
    },
    {
      id: 'corporativos',
      title: 'Eventos Corporativos',
      description: 'Presentaciones, team buildings, cenas de empresa. Eventos que refuerzan tu marca y dejan huella en tus clientes.',
      icon: this.svg(`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="14" width="36" height="28" rx="2" stroke="url(#g5)" stroke-width="2.5"/>
        <path d="M16 14V10a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M6 26h36" stroke="url(#g5)" stroke-width="2.5" stroke-linecap="round"/>
        <defs><linearGradient id="g5" x1="6" y1="8" x2="42" y2="42" gradientUnits="userSpaceOnUse"><stop stop-color="#8A2BE2"/><stop offset="1" stop-color="#00F0FF"/></linearGradient></defs>
      </svg>`)
    },
    {
      id: 'privados',
      title: 'Celebraciones Privadas',
      description: 'Cumpleaños, aniversarios, fiestas temáticas. Creamos eventos privados donde la música, la energía y el show lo cambian todo.',
      icon: this.svg(`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4v8M32 8l-4 6M16 8l4 6" stroke="url(#g6)" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M8 20h32l-3 20H11L8 20z" stroke="url(#g6)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <defs><linearGradient id="g6" x1="8" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop stop-color="#8A2BE2"/><stop offset="1" stop-color="#00F0FF"/></linearGradient></defs>
      </svg>`)
    }
  ];
}

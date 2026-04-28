import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface GalleryItem {
  id: string;
  tag: string;
  size: 'large' | 'medium' | 'small';
  gradient: string;
  icon: SafeHtml;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss'
})
export class Gallery {
  private sanitizer = inject(DomSanitizer);

  private svg(markup: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(markup);
  }

  galleryItems: GalleryItem[] = [
    {
      id: 'boda1',
      tag: 'Bodas',
      size: 'large',
      gradient: 'linear-gradient(135deg, #1a0533 0%, #3d1680 50%, #0a0a2e 100%)',
      icon: this.svg(`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24 42s-18-12-18-24a10 10 0 0 1 18-6 10 10 0 0 1 18 6c0 12-18 24-18 24z" stroke="#F5F5F5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`)
    },
    {
      id: 'show1',
      tag: 'Shows',
      size: 'medium',
      gradient: 'linear-gradient(135deg, #001a33 0%, #003366 50%, #00f0ff22 100%)',
      icon: this.svg(`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><polygon points="24,4 29,17 43,17 32,26 36,40 24,32 12,40 16,26 5,17 19,17" stroke="#F5F5F5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`)
    },
    {
      id: 'dj1',
      tag: 'DJ Sets',
      size: 'small',
      gradient: 'linear-gradient(135deg, #0d001a 0%, #4a0080 100%)',
      icon: this.svg(`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="18" stroke="#F5F5F5" stroke-width="2"/><circle cx="24" cy="24" r="5" stroke="#F5F5F5" stroke-width="2"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6" stroke="#F5F5F5" stroke-width="2" stroke-linecap="round"/></svg>`)
    },
    {
      id: 'villa1',
      tag: 'Villas',
      size: 'small',
      gradient: 'linear-gradient(135deg, #000d1a 0%, #001a4d 100%)',
      icon: this.svg(`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 44V20L24 6l20 14v24H30V32h-12v12H4z" stroke="#F5F5F5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`)
    },
    {
      id: 'corp1',
      tag: 'Corporativos',
      size: 'medium',
      gradient: 'linear-gradient(135deg, #1a0040 0%, #2d0060 40%, #00f0ff11 100%)',
      icon: this.svg(`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="14" width="36" height="28" rx="2" stroke="#F5F5F5" stroke-width="2"/><path d="M16 14V10a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M6 26h36" stroke="#F5F5F5" stroke-width="2" stroke-linecap="round"/></svg>`)
    },
    {
      id: 'priv1',
      tag: 'Privados',
      size: 'large',
      gradient: 'linear-gradient(135deg, #001533 0%, #002b66 40%, #8A2BE222 100%)',
      icon: this.svg(`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24 4v8M32 8l-4 6M16 8l4 6" stroke="#F5F5F5" stroke-width="2" stroke-linecap="round"/><path d="M8 20h32l-3 20H11L8 20z" stroke="#F5F5F5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`)
    }
  ];
}

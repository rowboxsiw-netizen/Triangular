import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  readonly whatsAppUrl = 'https://wa.me/9779826048177?text=Hello';
}

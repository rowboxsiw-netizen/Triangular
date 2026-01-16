import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  imports: [NgOptimizedImage],
})
export class ContactComponent {
  readonly email = 'noreply@authorize.qzz.io';
  readonly whatsAppUrl = 'https://wa.me/9779826048177?text=Hello';
  readonly gmailIconUrl = 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Gmail_icon_%282020%29.svg/1280px-Gmail_icon_%282020%29.svg.png';
  readonly whatsappIconUrl = 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/WhatsApp_icon.png/662px-WhatsApp_icon.png';

  get mailtoLink(): string {
    return `mailto:${this.email}`;
  }
}

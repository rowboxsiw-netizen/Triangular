import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogPost } from '../../models';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  imports: [CommonModule],
})
export class BlogComponent {
  posts = signal<BlogPost[]>([
    {
      title: 'Mastering Zoneless Change Detection in Angular',
      publication: 'Dev.to',
      date: 'October 26, 2023',
      url: '#',
    },
    {
      title: 'Building Performant UIs with Angular Signals',
      publication: 'Medium',
      date: 'September 15, 2023',
      url: '#',
    },
    {
      title: 'A Deep Dive into NestJS for Scalable Backends',
      publication: 'LogRocket Blog',
      date: 'August 02, 2023',
      url: '#',
    },
  ]);
}

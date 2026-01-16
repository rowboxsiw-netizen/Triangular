import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Project } from '../../models';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  imports: [CommonModule, NgOptimizedImage],
})
export class ProjectsComponent {
  projects = signal<Project[]>([
    {
      title: 'AI-Powered Task Manager',
      description: 'A smart task management application that uses the Gemini API to automatically categorize tasks, suggest priorities, and generate sub-tasks based on project goals.',
      tags: ['Angular', 'NestJS', 'Gemini API', 'PostgreSQL', 'Tailwind CSS'],
      imageUrl: 'https://picsum.photos/seed/project1/600/400',
      liveUrl: '#',
      repoUrl: '#',
    },
    {
      title: 'E-Commerce Analytics Dashboard',
      description: 'A real-time analytics dashboard for e-commerce platforms, providing insights into sales, customer behavior, and inventory management with interactive charts and reports.',
      tags: ['Angular', 'Node.js', 'D3.js', 'WebSocket', 'MongoDB'],
      imageUrl: 'https://picsum.photos/seed/project2/600/400',
      liveUrl: '#',
    },
    {
      title: 'Serverless Personal Blog',
      description: 'A high-performance, SEO-optimized personal blog built with a serverless architecture, featuring markdown support, static site generation, and a headless CMS.',
      tags: ['Angular Universal', 'Firebase', 'Netlify', 'Contentful'],
      imageUrl: 'https://picsum.photos/seed/project3/600/400',
      repoUrl: '#',
    },
  ]);
}

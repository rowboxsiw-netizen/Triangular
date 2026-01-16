import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Experience } from '../../models';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  imports: [CommonModule],
})
export class ExperienceComponent {
  experiences = signal<Experience[]>([
    {
      role: 'Senior Full Stack Developer',
      company: 'Innovatech Solutions',
      period: 'Jan 2022 - Present',
      description: 'Leading the development of enterprise-level web applications, focusing on performance, scalability, and modern architecture.',
      tasks: [
        'Architected and implemented a micro-frontend platform using Angular standalone components.',
        'Developed scalable RESTful APIs with NestJS and managed database migrations.',
        'Mentored junior developers and conducted code reviews to ensure high-quality standards.',
        'Integrated AI services like Gemini for intelligent feature development.'
      ]
    },
    {
      role: 'Software Engineer',
      company: 'Digital Creations Inc.',
      period: 'Jun 2019 - Dec 2021',
      description: 'Contributed to various client projects, building responsive user interfaces and robust backend services.',
      tasks: [
        'Developed and maintained complex Angular applications for data visualization.',
        'Built REST APIs using Node.js and Express, connecting to SQL and NoSQL databases.',
        'Collaborated with designers and product managers to translate requirements into features.',
        'Implemented unit and end-to-end tests to ensure application reliability.'
      ]
    },
  ]);
}

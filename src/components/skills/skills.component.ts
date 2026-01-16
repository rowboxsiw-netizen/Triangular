import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillCategory } from '../../models';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  imports: [CommonModule],
})
export class SkillsComponent {
  skillCategories = signal<SkillCategory[]>([
    {
      title: 'Frontend',
      skills: [
        { name: 'Angular' }, { name: 'TypeScript' }, { name: 'JavaScript (ES6+)' },
        { name: 'RxJS' }, { name: 'Tailwind CSS' }, { name: 'HTML5 & CSS3' },
        { name: 'Signals API' }, { name: 'Ngrx' }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js' }, { name: 'Express.js' }, { name: 'NestJS' },
        { name: 'Python' }, { name: 'Django' }, { name: 'PostgreSQL' },
        { name: 'MongoDB' }, { name: 'REST & GraphQL' }
      ]
    },
    {
      title: 'Tools & DevOps',
      skills: [
        { name: 'Git & GitHub' }, { name: 'Docker' }, { name: 'CI/CD' },
        { name: 'Vercel' }, { name: 'Netlify' }, { name: 'AWS (EC2, S3)' },
        { name: 'Jira' }, { name: 'Webpack' }
      ]
    },
    {
      title: 'AI & Machine Learning',
      skills: [
        { name: 'Gemini API' }, { name: 'LangChain' }, { name: 'TensorFlow.js' },
        { name: 'Python ML Libs' }, { name: 'Prompt Engineering' }, { name: 'Vector Databases' }
      ]
    }
  ]);
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Important pour les boucles

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  
  // Liste de vos compétences groupées par catégories
  skillCategories = [
    {
      title: 'Backend & Java Ecosystem',
      icon: '☕',
      skills: ['Java', 'Spring Boot', 'Spring Cloud', 'Spring Security', 'Hibernate / JPA', 'Python (Django)']
    },
    {
      title: 'Frontend & Mobile',
      icon: '💻',
      skills: ['Angular', 'TypeScript', 'HTML5 / CSS3', 'Tailwind CSS', 'Flutter', 'React Basics']
    },
    {
      title: 'Data & DevOps',
      icon: '🗄️',
      skills: ['MySQL', 'Oracle PL/SQL', 'Docker', 'Git / GitHub', 'Jira / Scrum', 'Microservices']
    }
  ];
}
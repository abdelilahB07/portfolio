import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  
  projects = [
    {
      title: 'Plateforme de Dématérialisation (Doctorat)',
      description: 'Architecture Microservices complexe gérant les workflows du cycle doctoral. Communication asynchrone via Apache Kafka et sécurité avancée.',
      techStack: ['Angular', 'Spring Boot', 'Spring Cloud', 'Kafka', 'Docker'],
      image: 'https://placehold.co/600x400/1e1e24/FFF?text=Microservices',
      repoLink: '#', // Vous mettrez votre lien GitHub ici
      demoLink: '#'
    },
    {
      title: 'Gestion de Production - SOTRALAIT',
      description: 'Application Full Stack développée durant mon stage pour automatiser la gestion de production et optimiser les processus industriels.',
      techStack: ['Angular', 'Spring Boot', 'UML', 'MySQL'],
      image: 'https://placehold.co/600x400/dd0031/FFF?text=Sotralait',
      repoLink: '#',
      demoLink: '#'
    },
    {
      title: 'LMS Intelligent & Adaptatif',
      description: 'Système de gestion de l\'apprentissage intégrant un moteur d\'IA pour personnaliser le contenu pédagogique selon le profil de l\'étudiant.',
      techStack: ['Next.js', 'Django', 'Python', 'Machine Learning', 'Scikit-learn'],
      image: 'https://placehold.co/600x400/007bff/FFF?text=LMS+AI',
      repoLink: '#',
      demoLink: '#'
    }
  ];
}
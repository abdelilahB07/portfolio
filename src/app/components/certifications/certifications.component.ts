import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss'
})
export class CertificationsComponent {
  
  certifications = [
    {
      title: 'Oracle APEX Cloud Developer Certified Professional',
      issuer: 'Oracle',
      date: '2021',
      credentialLink: 'https://coursera.org/share/5fa20550368555b34ff6ea67be80f5ba', 
      logo: 'oracle.png'    },
    {
      title: 'Building Scalable Java Microservices with Spring Boot',
      issuer: 'Google Cloud / Coursera',
      date: '2023',
      credentialLink: 'https://coursera.org/share/5fa20550368555b34ff6ea67be80f5ba', 
      logo: 'Cloud.png'
    },
    {
      title: 'Introduction to Containers w/ Docker, Kubernetes & OpenShift',
      issuer: 'IBM',
      date: '2022',
      credentialLink: 'https://coursera.org/share/5fa20550368555b34ff6ea67be80f5ba', 
      logo: 'IBM.png'
    },
    {
      title: 'React Basics',
      issuer: 'Meta',
      date: '2023',
      credentialLink: 'https://coursera.org/share/5fa20550368555b34ff6ea67be80f5ba', 
      logo: ' Meta-Logo.png'
    },
    {
      title: 'Django Web Framework',
      issuer: 'Meta / Coursera',
      date: '2023',
      credentialLink: 'https://coursera.org/share/5fa20550368555b34ff6ea67be80f5ba', 
      logo: 'Meta-Logo.png'
    },
    {
      title: 'Machine Learning with Python',
      issuer: 'IBM',
      date: '2022',
      credentialLink: 'https://coursera.org/share/5fa20550368555b34ff6ea67be80f5ba', 
      logo: 'IBM.png'

    }

  ];
} 
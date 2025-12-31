import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  
  contactInfo = {
    email: 'Abdelilahbaaqqa2003@gmail.com',
    phone: '06 82 15 42 37',
    linkedin: 'https://linkedin.com/in/abdelilah-baagga',
    location: 'Mohammedia, Maroc'
  };

  currentYear = new Date().getFullYear(); // Pour avoir l'année 2025/2026 automatiquement
}
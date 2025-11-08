import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactService } from '../services/contact.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
})
export class ContactComponent implements OnInit {
  contactForm!: FormGroup; // Correction: Utiliser "!" pour indiquer que ce sera initialisé avant utilisation
  error: string | null = null;
  success: string | null = null;
  idCounter: number = 1; // Déclaration correcte du compteur d'ID

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService
  ) {}

  ngOnInit(): void {
    // Initialisation du formulaire
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required],
    });

    // Réinitialisation des messages
    this.error = null;
    this.success = null;
  }

  // Méthode pour soumettre le formulaire
  submitContact() {
    if (this.contactForm.valid) {
      const formData = this.contactForm.value;

      // Ajouter un ID unique
      const contactWithId = {
        id: (this.idCounter++).toString(), // Incrémentation du compteur
        ...formData,
      };

      console.log('Contact ajouté avec ID:', contactWithId);

      // Simuler l'envoi des données via le service
      this.contactService.sendMessage(contactWithId).subscribe(
        (response) => {
          console.log('Message envoyé avec succès:', response);
          this.contactForm.reset(); // Réinitialiser le formulaire
          this.error = null; // Réinitialiser les erreurs
          this.success = 'Message sent successfully!'; // Afficher un message de succès
        },
        (err) => {
          console.error('Erreur lors de l\'envoi du message:', err);
          this.error = 'Failed to send message. Please try again.'; // Message d'erreur
          this.success = null;
        }
      );
    } else {
      this.error = 'Please fill out all fields correctly.';
      this.success = null;
    }
  }
}

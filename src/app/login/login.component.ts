import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from '../services/login.service';
import { SharedataService } from '../services/sharedata.service';
import { UserDTO } from '../models/user.interface';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  error: string | null = null;
  success: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private loginService: LoginService,
    private SharedataService :SharedataService ,
  ) {}

  ngOnInit(): void {
    // Initialisation du formulaire
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  // Soumission du formulaire
  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.error = 'Veuillez remplir correctement le formulaire.';
      return;
    }

    const { email, password } = this.loginForm.value;

    // Appel au service pour vérifier les informations
    this.loginService.get().subscribe({
      next: (users) => {
        // Vérifiez si l'utilisateur existe
        const user:UserDTO = users.find(
          (u: UserDTO) => u.email === email && u.password === password
        );
        this.SharedataService.set_data(user);
        if (user) {
          // Connexion réussie
          alert('Connexion réussie');
          this.router.navigate(['/product']);
          this.error = null;
          
        } else {
          // Erreur si utilisateur non trouvé
          this.error = 'Utilisateur ou mot de passe incorrect.';
        
        }
      },
      error: () => {
        // Gestion des erreurs lors de la récupération des utilisateurs
        this.error = 'Une erreur est survenue. Veuillez réessayer.';
      },
    });
  }

  // Fonctions pour la connexion via réseaux sociaux
  loginWithGoogle() {
    console.log('Login with Google');
    alert('Login with Google');
  }

  loginWithFacebook() {
    console.log('Login with Facebook');
    alert('Login with Facebook');
  }

  loginWithGitHub() {
    console.log('Login with GitHub');
    alert('Login with GitHub');
  }
}

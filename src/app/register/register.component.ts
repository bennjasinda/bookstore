import { Component, OnInit ,AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegisterService } from '../services/register.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserDTO } from '../models/user.interface';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent implements OnInit {
  signUpForm!: FormGroup;
  hide = true; // Toggle for password visibility
  error: string | null = null;

  constructor(
    private registerService: RegisterService,
    private fb: FormBuilder,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    this.signUpForm = this.fb.group({
      name: [null, [Validators.required]],
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required, Validators.minLength(8)]],
      confirmPassword: [null, [Validators.required]],
    });
  }

  togglePasswordVisibility(): void {
    this.hide = !this.hide;
  }

  onSubmit(): void {
    const password = this.signUpForm.get('password')?.value;
    const confirmPassword = this.signUpForm.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      this.snackBar.open('Passwords do not match', 'Close', {
        duration: 5000,
        panelClass: 'error-snackbar',
      });
      return;
    }

    if (this.signUpForm.valid) {
      this.registerService.getNextId().subscribe((nextId) => {
        const user: UserDTO = {
          id: nextId, // Use the next sequential ID
          name: this.signUpForm.get('name')?.value,
          email: this.signUpForm.get('email')?.value,
          password: this.signUpForm.get('password')?.value,
        };

        this.registerService.post(user).subscribe({
          next: () => {
            this.snackBar.open('Sign up successful!', 'Close', { duration: 5000 });
            this.router.navigateByUrl('/login');
          },
          error: () => {
            this.error = 'An error occurred during registration.';
            this.snackBar.open(this.error, 'Close', {
              duration: 5000,
              panelClass: 'error-snackbar',
            });
          },
        });
      });
    } else {
      this.snackBar.open('Please fill out all fields correctly.', 'Close', {
        duration: 5000,
        panelClass: 'error-snackbar',
      });
    }
  }
  loginWithGoogle(): void {
    alert('Login with Google');
    // Ajoutez ici la logique réelle pour se connecter avec Google OAuth
  }
  
  loginWithFacebook(): void {
    alert('Login with Facebook');
    // Ajoutez ici la logique réelle pour se connecter avec Facebook OAuth
  }
  
  loginWithGitHub(): void {
    alert('Login with GitHub');
    // Ajoutez ici la logique réelle pour se connecter avec GitHub OAuth
  }

}

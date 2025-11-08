import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';
import { UserDTO } from '../models/user.interface';
import { SharedataService } from '../services/sharedata.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegisterService } from '../services/register.service';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css'],
})
export class UserProfileComponent implements OnInit {
  user: UserDTO = {
    id: 0,
    name: '',
    email: '',
    password: ''
  };
  modifyForm!: FormGroup;
  isLoading = true;
  errorMessage: string | undefined;

  constructor(private fb: FormBuilder,private userService: UserService, private route: Router,private SharedataService :SharedataService ,private RegisterService:RegisterService) {}
  private isEmptyUser(user: UserDTO): boolean {
    return user.id === 0 && user.name === '' && user.email === '' && user.password === '';
  }
  ngOnInit(): void {
    this.user=this.SharedataService.get_data();
    this.modifyForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
    const log=document.getElementById('log')!;
    const boto=document.getElementById('boto')!;
    const ho =document.getElementById('ih')!;
    const back=document.getElementById('back')!;
    log.classList.add('hide');
    boto.addEventListener('click', () => {
      if (this.isEmptyUser(this.user)) {
        alert('You are not logged in');
      } else {
        log.classList.remove('hide');
      }
    });
    ho.addEventListener('click', () => {
        log.classList.add('hide');
    });
    back.addEventListener('click', () => {
      log.classList.add('hide');
  });
  }
  
  modify(){
    if (this.modifyForm.valid) {
      const updatedData = this.modifyForm.value; 
      const ahh={id:0,name:updatedData.name,email:updatedData.email,password:updatedData.password}
      console.log(ahh)// Grab updated form values
      this.userService.updateUser(this.user.id, ahh).subscribe({
        next: (response) => {
          console.log('User modified successfully:', response);
          alert('Profile updated successfully!');
          this.user.email=updatedData.email;
          this.user.name=updatedData.name;
          this.user.password=updatedData.password;
        },
        error: (err) => {
          console.error('Error updating user:', err);
          this.errorMessage = 'Error updating profile. Please try again.';
        }
      });
    }
  }
  delete(){
    if (this.user.id!==0) {
      this.RegisterService.delete(this.user.id).subscribe({
        next: (response) => {
          console.log('Resource deleted successfully:', response);
          // Optionally remove the deleted item from the local list
          this.user.id=0;
          this.user.email='';
          this.user.name='';
          this.user.password='';
          this.route.navigateByUrl('');
        },
        error: (err) => {
          console.error('Error deleting resource:', err);
        }
      });
    }
  }
}
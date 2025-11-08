import { Injectable } from '@angular/core';
import { UserDTO } from '../models/user.interface';

@Injectable({
  providedIn: 'root'
})
export class SharedataService {
  user_data!:UserDTO;
  constructor() { }
  get_data(){
    return this.user_data;
  }
  set_data(user:UserDTO){
    this.user_data=user;
  }
}

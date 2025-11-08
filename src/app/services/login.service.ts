
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserDTO } from '../models/user.interface';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private BASIC_URL = 'http://localhost:3000/Users';

  constructor(private http: HttpClient) {}

  // Méthode pour récupérer tous les utilisateurs (pour vérifier les informations de connexion)
  get(): Observable<any> {
    return this.http.get<any>(this.BASIC_URL);
  }
  
}
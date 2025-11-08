import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserDTO } from '../models/user.interface';  // Ensure UserDTO is used as the type

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:3000/Users'; // API URL

  constructor(private http: HttpClient) {}

  getUser(userId: string | number): Observable<UserDTO> {  // Use the correct type
    return this.http.get<UserDTO>(`${this.apiUrl}/${userId}`);
  }

  updateUser(userId: string | number, userData: UserDTO): Observable<UserDTO> {  // Use the correct type
    return this.http.put<UserDTO>(`${this.apiUrl}/${userId}`, userData);
  }
}

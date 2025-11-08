import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { UserDTO } from '../models/user.interface';

@Injectable({
  providedIn: 'root',
})
export class RegisterService {
  private BASIC_URL = 'http://localhost:3000/Users'; // JSON Server URL

  constructor(private http: HttpClient) {}

  // Get all users
  getAll(): Observable<UserDTO[]> {
    return this.http.get<UserDTO[]>(this.BASIC_URL);
  }

  // Add a user
  post(user: UserDTO): Observable<UserDTO> {
    return this.http.post<UserDTO>(this.BASIC_URL, user);
  }
  delete(id: number) {
    return this.http.delete(`${this.BASIC_URL}/${id}`);
  }
  

  // Get the next available ID
  getNextId(): Observable<number> {
    return this.getAll().pipe(
      map((users) => {
        const ids = users.map((user) => user.id).filter((id) => !isNaN(id));
        return ids.length > 0 ? Math.max(...ids) + 1 : 1; // Start from 1 if no users exist
      })
    );
  }
}

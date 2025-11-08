import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private apiUrl = 'http://localhost:3000/contacts'; // URL vers votre backend ou fichier JSON

  constructor(private http: HttpClient) {}

  // Méthode pour envoyer les données au backend
  sendMessage(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SignUpRequest {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserAuthService {
  private apiUrl = 'https://localhost:7064/api/UserAuth';
  constructor(private http: HttpClient) { }

  register(request: SignUpRequest): Observable<string> {
    return this.http.post<string>(
      `${this.apiUrl}/register`, request
    );
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

// SignUpRequest and SignUpResponse interfaces for register API
export interface SignUpRequest {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}
export interface SignUpResponse {
  success: boolean;
  message: string;
}
// SignInRequest and SignInResponse interfaces for login API
export interface SignInRequest {
  email: string;
  password: string;
}
export interface SignInResponse {
  token: string;
  email: string;
  userFullName: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserAuthService {
  private readonly apiUrl = `${environment.apiUrl}/UserAuth`;
  constructor(
    private http: HttpClient
  ) { }
  // Integrating register API
  register(request: SignUpRequest): Observable<SignUpResponse> {
    return this.http.post<SignUpResponse>(
      `${this.apiUrl}/register`, request
    );
  }
  // Intergrating login API
  login(
    request: SignInRequest
  ): Observable<SignInResponse> {
    return this.http.post<SignInResponse>(
      `${this.apiUrl}/login`,
      request
    );
  }
}

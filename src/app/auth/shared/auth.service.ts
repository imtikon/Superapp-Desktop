import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpResponse} from "@angular/common/http";
import {AppConfig} from "../../../environments/environment";
import {Observable} from "rxjs";
import {SignInResponse, SignUpRequestBody} from "./models/models";
import {UserDetails, UserList} from "./models/UserDetails";
import {Router} from "@angular/router";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  baseUrl = AppConfig.base_url;
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    }),
    observe: 'response' as 'body'
  };

  httpOptionsForTextResponse = {
    observe: 'response' as 'body',
    responseType: 'text' as 'json'

  };

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
  }

  signIn(data): Observable<HttpResponse<SignInResponse>> {
    let url = this.baseUrl + 'user/signIn';
    return this.http.post<HttpResponse<SignInResponse>>(url, data, this.httpOptions);
  }

  signUp(data: SignUpRequestBody): Observable<HttpResponse<SignInResponse>> {
    let url = this.baseUrl + 'user/signUp';
    return this.http.post<HttpResponse<SignInResponse>>(url, data, this.httpOptions);
  }

  sendResetPasswordLink(data): Observable<HttpResponse<any>> {
    let url = this.baseUrl + 'user/forgetPassword';
    return this.http.post<HttpResponse<any>>(url, data, this.httpOptionsForTextResponse);
  }

  resetPassword(data): Observable<HttpResponse<any>> {
    let url = this.baseUrl + 'user/resetPassword';
    return this.http.post<HttpResponse<any>>(url, data, this.httpOptionsForTextResponse);
  }

  userDetails(): Observable<HttpResponse<UserDetails>> {
    let url = this.baseUrl + 'user/user-details';
    return this.http.get<HttpResponse<UserDetails>>(url, this.httpOptions);
  }

  userList(): Observable<HttpResponse<UserList>> {
    let url = this.baseUrl + 'user/list';
    return this.http.get<HttpResponse<UserList>>(url, this.httpOptions);
  }

  updateProfilePhoto(userId, photoFile): Observable<HttpResponse<any>> {
    let url = this.baseUrl + 'user/profilePhotoUpload';
    const formData: FormData = new FormData();
    formData.append('userId', userId);
    formData.append('photo', photoFile);
    return this.http.post<HttpResponse<any>>(url, formData, this.httpOptionsForTextResponse);
  }

  userEdit(data): Observable<HttpResponse<any>> {
    let url = this.baseUrl + 'user/edit';
    return this.http.post<HttpResponse<any>>(url, data, this.httpOptions);
  }

  logout() {
    localStorage.setItem('jwt', '')
    this.router.navigate(['/']);

  }

}

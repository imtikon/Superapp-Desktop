import {Injectable} from "@angular/core";
import {
  HttpClient,
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from "@angular/common/http";
import {Observable} from "rxjs";
import {throwError} from 'rxjs';
import HttpStatusCode from "./HttpStatusCode";
import {AuthService} from "../auth/shared/auth.service";
import {catchError, map} from "rxjs/operators";


@Injectable({
  providedIn: 'root'
})
export class AuthorisationHeader implements HttpInterceptor {

  excludeUrls: string[] = [
    'rest/user/signIn',
    "rest/user/signUp",
    "rest/user/forgetPassword",
    'rest/user/resetPassword'
  ];

  constructor(
    public authService: AuthService,
    public http: HttpClient
  ) {
  }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let accessToken;
    try {
      accessToken = localStorage.getItem('jwt');
    } catch (e) {
      accessToken = null;
    }

    let modified = req.clone();
    if (this.shouldExcludeUrl(req.url) == false && accessToken !== null) {
      modified = req.clone({headers: req.headers.set('Authorization', 'Bearer ' + accessToken)});
    }
    return next.handle(modified).pipe(
      map(x => x),
      catchError(err => {
        // onError . . .
        if (err instanceof HttpErrorResponse) {
          console.log("Intercept Error: " + JSON.stringify(err));
          if (err.status === HttpStatusCode.FORBIDDEN) {
            this.authService.logout();
          }
        }
        return throwError(err);
      }) as any
    )
  }

  shouldExcludeUrl(url: string): boolean {
    for (let excludeUrl of this.excludeUrls) {
      if (url.includes(excludeUrl)) {
        return true;
      }
    }
    return false;
  }
}

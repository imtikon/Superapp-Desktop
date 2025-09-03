import {Injectable} from '@angular/core';
import {ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot} from '@angular/router';

@Injectable({providedIn: "root"})
export class AuthGuard implements CanActivate {


    constructor(private router: Router) {}

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
        const url: string = state.url;
        return this.verifyLogin(url);
    }

    verifyLogin(url): boolean {
        if (!AuthGuard.isLoggedIn()) {
            this.router.navigate(['/']);
            return false;
        } else if (AuthGuard.isLoggedIn()) {
            return true;
        }
    }

    public static isLoggedIn(): boolean {
        let status = false;
        if ( localStorage.getItem('logged_in') != null && localStorage.getItem('token') != null ) {
          status = true;
        } else {
          status = false;
        }
        return status;
    }
}

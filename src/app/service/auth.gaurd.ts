import { inject, Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivate, CanActivateChild, Router, RouterStateSnapshot, UrlTree } from "@angular/router";
import { Observable } from "rxjs";
import { AuthService } from "./auth.service";

@Injectable({
    providedIn:'root'
})
export class AuthGaurd implements CanActivate,CanActivateChild{
   

    private _authservice=inject(AuthService);
    private _router=inject(Router)//route: on which we want to navigate it will give information //state:to get params ,query params static data
    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
        if(this._authservice.getToken()){
            return true; 
        }else{
            return this._router.createUrlTree([''])//its returning the urlTree for that reason we are not using navigate method using createUrlTree() (authcompnent will go
        }
    }

     canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
       if(this._authservice.getToken()){
        return true;
       }else{
       return  this._router.createUrlTree([''])
       }
    }

}
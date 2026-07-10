import { inject, Injectable } from "@angular/core";
import { ActivatedRoute, ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from "@angular/router";
import { Observable } from "rxjs";
import { AuthService } from "./auth.service";

@Injectable({
    providedIn:'root'
}) //tree shaking hota hai-angular will remove unused code form buit(it should go tgo production)

export class UserRoleGaurd implements CanActivate{
   
    private _authService=inject(AuthService)
    //it will get a array of userRole
    //it will get Looged in userRole from Localstorge
    //if loggein userRole present in userRole Array return true
    //else it will return false next Route will not activate
    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
       let userRoleArray:Array<string>=route.data['userRole'];
       let loggedInUSer=this._authService.getUserRole()!;
       
       return userRoleArray.includes(loggedInUSer);
    }

}
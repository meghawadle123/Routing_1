import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { IloginUser, IregisterUser } from '../models/auth';
import { Observable, of } from 'rxjs';
import { SnackbarService } from './snackbar.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
AUTH_BASE_URL=`https://auth-git-main-iamrkjs-projects.vercel.app`
  constructor(
    private _auth:HttpClient,
  ) { }

  login(userdetails:IloginUser):Observable<any>{
  const LOGIN_URL=`${this.AUTH_BASE_URL}/api/auth/login`;
  return this._auth.post(LOGIN_URL,userdetails)
  }

  logout():Observable<any>{
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');

    return of({
      msg:'logOut successfully!!!',
    })
  }

  signUp(userdetails:IregisterUser):Observable<any>{
    const SIGNUp_URL=`${this.AUTH_BASE_URL}/api/auth/register`;
    return this._auth.post(SIGNUp_URL,userdetails)
  }

  saveToken(token:string){
   return localStorage.setItem('token',token)
  }

  saveUserRole(userRole:string){
   return localStorage.setItem('userRole',userRole)
  }

getToken():string|null{
   return localStorage.getItem('token')
  }

 getUserRole():string|null{
   return localStorage.getItem('userRole')
  }

}

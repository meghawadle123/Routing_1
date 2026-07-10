import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanDeactivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { ProductFormComponent } from '../component/product/product-form/product-form.component';
import { IcanDeative } from '../models/canDeative';

@Injectable({
  providedIn: 'root'
})
export class CandeactiveGuard implements CanDeactivate<IcanDeative> {

  // canDeactivate(component: ProductFormComponent,
  //   currentRoute: ActivatedRouteSnapshot,
  //   currentState: RouterStateSnapshot,
  //   nextState?: RouterStateSnapshot):boolean | UrlTree {
  //   return component.canDeactive()
  // }

   canDeactivate(component: IcanDeative,
    currentRoute: ActivatedRouteSnapshot,
    currentState: RouterStateSnapshot,
    nextState?: RouterStateSnapshot):boolean  {
    return component.canDeactive()
  }


}

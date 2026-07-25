import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { finalize, Observable } from "rxjs";
import { SpinnerService } from "src/app/service/spinner.service";

@Injectable({
    providedIn:'root'
})
export class SpinnerInterceptor implements HttpInterceptor{
 
    constructor(private _spinnerService:SpinnerService){}
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        this._spinnerService.SpinnerLoading$.next(true);
        return next.handle(req).pipe(
            finalize(()=>{
                this._spinnerService.SpinnerLoading$.next(false);
            })
        )
    }


}
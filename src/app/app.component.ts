import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SpinnerService } from './service/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  
  isLoading:boolean=false;

  title = 'Routing_1';
constructor(private _spinnerService:SpinnerService,
  private _cdr:ChangeDetectorRef
){}
ngOnInit(): void {
  this._spinnerService.SpinnerLoading$.subscribe(flag=>{
    this.isLoading=flag;
    this._cdr.detectChanges();
  })
}
}

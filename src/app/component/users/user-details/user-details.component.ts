import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { IUser } from 'src/app/models/user';
import { SnackbarService } from 'src/app/service/snackbar.service';
import { UserService } from 'src/app/service/user.service';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent implements OnInit {
  userDetails!: IUser;
  userId!: string;

  constructor(private _routes: ActivatedRoute,
    private _userSErvice: UserService,
    private _snackbar: SnackbarService,
    private _matdialog:MatDialog,
    private _router : Router
  ) { }

  ngOnInit(): void {
    this.FectUserObj();
  }

  FectUserObj() {
    //  this.userId= this._routes.snapshot.paramMap.get('userId')!
    this._routes.params.subscribe(params => {
      this.userId = params['userId']!
      if (this.userId) {

        this._userSErvice.fetchUserById(this.userId).subscribe({
          next: data => {
            this.userDetails = data;
          },
          error: err => {
            this._snackbar.openSnackbar(err)
          }
        })
      }

    })

  }


  Onremove(){
    let config=new MatDialogConfig();
    config.data='Are You sure ?You want to remove it';
    config.disableClose=true;
    config.width='450px';

   let getconfirm= this._matdialog.open(GetconfirmComponent,config);
   getconfirm.afterClosed().subscribe( c =>{
    if(c){
      this._userSErvice.onRemove(this.userId).subscribe({
        next : data =>{
          this._snackbar.openSnackbar(data.msg);
          this._router.navigate(['users'])
        }
      })
    }
   })
  }
}

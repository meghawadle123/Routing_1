import { Component, OnInit } from '@angular/core';
import { IUser } from 'src/app/models/user';
import { SnackbarService } from 'src/app/service/snackbar.service';
import { UserService } from 'src/app/service/user.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
userArr!:Array<IUser>
  constructor(private _userservice:UserService,
    private _matsnackbar:SnackbarService
  ) { }

  ngOnInit(): void {
   this.fetchAllUser();
  }

  fetchAllUser(){
     this._userservice.fetchAlluser().subscribe({
      next:data=>{
        this.userArr=data;
      },
      error:err=>{
        this._matsnackbar.openSnackbar(err.msg);
      }
     })
  }

}

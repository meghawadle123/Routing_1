import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { flatMap } from 'rxjs';
import { IcanDeative } from 'src/app/models/canDeative';
import { IUser } from 'src/app/models/user';
import { SnackbarService } from 'src/app/service/snackbar.service';
import { UserService } from 'src/app/service/user.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit,IcanDeative {
  IsInEditMode:boolean=false;
userDetails!:IUser
userForm!:FormGroup;
editUser!:IUser;
UserID!:string;
  constructor(private _userService:UserService,
    private _snackbar:SnackbarService,
    private _router:Router,
    private _routes:ActivatedRoute
  ) { }

  ngOnInit(): void {

  this.createForm();
  this.AddSkillControl();
  this.isAddSameEnablehandler();
  this.permamntAddresshandler();
  this.patchUserDetails();
  

  }

  createForm(){
    this.userForm=new FormGroup({
      userName:new FormControl(null,[Validators.required]),
      userRole:new FormControl('Frontend Developer'),
      profileDescription:new FormControl(null,[Validators.required]),
      profileImage:new FormControl(null,[Validators.required]),
      experience:new FormControl(null,[Validators.required]),
      isActive:new FormControl(null,[Validators.required]),
      isAddSame:new FormControl({value:null,disabled:false},[Validators.required]),
      skills:new FormArray([]),
 address:new FormGroup({
  currentAddress:new FormGroup({
    city:new FormControl(null,[Validators.required]),
    state:new FormControl(null,[Validators.required]),
    country:new FormControl(null,[Validators.required]),
    zipCode:new FormControl(null,[Validators.required])

  }),
  permanentAddress:new FormGroup({
    city:new FormControl(null,[Validators.required]),
    state:new FormControl(null,[Validators.required]),
    country:new FormControl(null,[Validators.required]),
    zipCode:new FormControl(null,[Validators.required])

  })
}),

    })

  }

  get formControlNam(){
    return this.userForm.controls
  }

  get skillsArr(){
    return this.formControlNam['skills'] as FormArray
  }

  AddSkillControl(){
   if(this.formControlNam['skills'].valid){
     let controlSkill=new FormControl(null,[Validators.required])
    this.skillsArr.push(controlSkill);
   }
  }

  onAddUser(){
    if(this.userForm.invalid ){
      this.userForm.markAllAsTouched();
    }else{
      let userDetails:IUser={...this.userForm.getRawValue(),userId:Date.now().toString()}
      this._userService.addUser(userDetails).subscribe({
        next:res=>{
         this._snackbar.openSnackbar(res.msg);
         this._router.navigate(['/users'])
        },
        error:err=>{
          this._snackbar.openSnackbar(err.msg)
        }
      })
    }
  }

  isAddSameEnablehandler(){
     this.formControlNam['address'].get('currentAddress')?.valueChanges.subscribe(val=>{
      if( this.formControlNam['address'].get('currentAddress')?.valid){
        this.formControlNam['isAddSame'].enable()
      }else{
        this.formControlNam['isAddSame'].reset()
        this.formControlNam['isAddSame'].disable()
      }
    })
  }

  permamntAddresshandler(){
     this.formControlNam['isAddSame'].valueChanges.subscribe(val=>{
    if(val){
      let CurrentAdd=this.formControlNam['address'].get('currentAddress')?.value
      this.formControlNam['address'].get('permanentAddress')?.patchValue(CurrentAdd);
            this.formControlNam['address'].get('permanentAddress')?.disable();

    }else{
      this.formControlNam['address'].get('permanentAddress')?.reset();
      this.formControlNam['address'].get('permanentAddress')?.enable();


    }
   })
  }


  patchUserDetails(){
    this.UserID= this._routes.snapshot.paramMap.get('userId')!
  if(this.UserID){
     this._userService.fetchUserById(this.UserID).subscribe({
      next:data=>{
        this.IsInEditMode=true;
        this.editUser=data;
        this.userForm.patchValue(this.editUser);
        this.skillsArr.clear();
        this.editUser.skills.forEach(skill=>{
          let control=new FormControl(skill,[Validators.required]);
          this.skillsArr.push(control);
        })

        if(this.formControlNam['address'].get('currentAddress')?.valid){
          this.formControlNam['address'].get('permanentAddress')?.patchValue(this.editUser.address.permanentAddress)
        }
      }
     })
  }
  }


  onUserUpdate(){
    if(this.userForm.invalid){
      this.userForm.markAllAsTouched();
    }else{
      let updated_obj:IUser={
        ...this.userForm.getRawValue(),
        userId:this.editUser.userId
      }
      this._userService.updatedUser(updated_obj).subscribe({
        next:data=>{
          this._snackbar.openSnackbar(data.msg);
          this._router.navigate(['users'])
        },
        error:err=>{
          this._snackbar.openSnackbar(err)
        }
      })
    }
  }

  Onremove(id:number){
    this.skillsArr.removeAt(id);
  }

  canDeactive(){
     if(this.userForm.dirty && this.IsInEditMode){
      let getConfirmC=confirm(`Are You sure?You want to desacrd the changes!!!`);
      return getConfirmC
     }
     return true;
  }
}

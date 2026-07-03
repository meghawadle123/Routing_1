import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
  alreadyHasAccount: boolean = false;
  loginForm!: FormGroup;
  signupForm!: FormGroup;

  constructor(private _authService: AuthService,
    private _snackbarService: SnackbarService,
    private _Router: Router

  ) { }

  ngOnInit(): void {
    this.createSignForm();
    this.createLoginForm();
    this.onLogin();
    this.onSignup();
  }

  createSignForm() {
    this.signupForm = new FormGroup({
      email: new FormControl(null, [Validators.required]),
      password: new FormControl(null, [Validators.required]),
      userRole: new FormControl('admin')
    })

  }

  createLoginForm() {
    this.loginForm = new FormGroup({
      email: new FormControl(null, [Validators.required]),
      password: new FormControl(null, [Validators.required])
    })
  }

  onLogin() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched
    } else {
      let details = this.loginForm.value;
      this._authService.login(details).subscribe({
        next: data => {
          console.log(data);
          this._snackbarService.openSnackbar(data.message);
          this._authService.saveToken(data.token);
          this._authService.saveUserRole(data.userRole);
          this._Router.navigate(['home'])

        },
        error: err => {
          console.log(err);
          this._snackbarService.openSnackbar(err.error.message)
        }
      })
    }
  }


  onSignup() {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched()
    } else {
      let signupDetails = this.signupForm.value;
      this._authService.signUp(signupDetails).subscribe({
        next: data => {
          this._snackbarService.openSnackbar(data.message);

          console.log(data);
        },
        error: err => {
          this._snackbarService.openSnackbar(err.error.message);

          console.log(err)
        }
      })
    }
  }
}

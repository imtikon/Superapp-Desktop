import {Component, OnInit} from '@angular/core';
import {AuthService} from "../../shared/auth.service";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {CommonService} from "../../../shared/common.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  submitted: boolean = false;

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      emailAddress: ['', Validators.compose([Validators.required, Validators.email])],
      password: ['', Validators.required]
    })
    let jwt = localStorage.getItem('jwt');
    if (jwt !== null && jwt.length > 0) {
      this.router.navigate(['/dashboard']);
    }
  }

  ngOnInit(): void {
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit() {
    this.submitted = true;
    this.loginForm.setErrors(null);
    if (this.loginForm.valid) {
      this.authService.signIn(this.loginForm.value).subscribe(value => {
        console.log(value);
        localStorage.setItem('jwt', value.body.jwt)
        this.router.navigate(['/dashboard']);
      }, error => {
        this.loginForm.setErrors({loginFailed: true});
        console.log(error);
      })
    } else {
      CommonService.setFieldAttributesForcefully(this.loginForm);
    }
  }

}

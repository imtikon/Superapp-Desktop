import { Component, OnInit } from '@angular/core';
import {Router} from "@angular/router";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {AuthService} from "../../shared/auth.service";
import {MustMatch} from "../../../shared/validators";
import HttpStatusCode from "../../../shared/HttpStatusCode";

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent implements OnInit {
  form: FormGroup;
  submitted: boolean = false;
  constructor(
    private router: Router,
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    this.form = this.fb.group({
      otp: ['', Validators.required],
      password: ['', Validators.required],
      confirm_password: ['', Validators.required],
    }, {validators: MustMatch('password', 'confirm_password')})
  }

  get f(){
    return this.form.controls;
  }

  ngOnInit(): void {
  }

  onSubmit(){
    this.submitted = true;
    if (this.form.valid){
      let data = this.form.value;
      data['emailAddress'] = localStorage.getItem('email');
      this.authService.resetPassword(data).subscribe(value => {
        if (value.status == HttpStatusCode.OK){
          localStorage.removeItem('email');
          this.router.navigate(['/']);
        } else {
          console.log(value);
        }
      }, error => {
        console.log(error);
      })
    }

  }

}

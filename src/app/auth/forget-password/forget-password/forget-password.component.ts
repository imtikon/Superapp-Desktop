import { Component, OnInit } from '@angular/core';
import {Router} from "@angular/router";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {AuthService} from "../../shared/auth.service";
import HttpStatusCode from "../../../shared/HttpStatusCode";

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.css']
})
export class ForgetPasswordComponent implements OnInit {
  form: FormGroup
  submitted: boolean = false;
  constructor(
    private router: Router,
    private fb: FormBuilder,
    private authService: AuthService

  ) {
    this.form = this.fb.group({
      emailAddress: ['', Validators.compose([Validators.required, Validators.email])]
    })
  }

  ngOnInit(): void {
  }

  get f(){
    return this.form.controls;
  }

  onSubmit(){
    this.submitted = true;
    this.form.setErrors(null);
    if(this.form.valid){
      this.authService.sendResetPasswordLink(this.form.value).subscribe(value => {
        if (value.status == HttpStatusCode.OK){
          localStorage.setItem('email', this.form.value.emailAddress);
          this.router.navigate(['/change-password']);
        } else {
          this.form.setErrors({failed: true});
          console.log(value);
        }
      },
        error => {
          console.log(error);
          this.form.setErrors({failed: true});
        })
    }
  }

}

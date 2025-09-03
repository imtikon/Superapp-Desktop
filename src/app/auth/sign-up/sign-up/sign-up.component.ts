import { Component, OnInit } from '@angular/core';
import {AuthService} from "../../shared/auth.service";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {CommonService} from "../../../shared/common.service";

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent implements OnInit {
  form: FormGroup;
  submitted: boolean = false;
  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      userName: ['', Validators.required],
      emailAddress: ['', Validators.compose([Validators.required, Validators.email])],
      password: ['', Validators.compose([Validators.required, Validators.minLength(8)])],
      phoneNumber: ['', Validators.required],
      country: ['', Validators.required],
      state: ['', Validators.required],
      city: ['', Validators.required],
      address: ['', Validators.required],
      zipCode: ['', Validators.required],
    })
  }

  get f(){
    return this.form.controls;
  }

  ngOnInit(): void {
  }

  onSubmit(){
    this.submitted = true;
    if(this.form.valid){
      this.authService.signUp(this.form.value).subscribe(value => {
        console.log(value);
        this.router.navigate(['/'])
      }, error => {
        CommonService.setFieldAttributesForcefully(this.form);
      })
    }
  }

}

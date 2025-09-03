import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import {ForgetPasswordRoutingModule} from "./forget-password-routing.module";
import {ReactiveFormsModule} from "@angular/forms";



@NgModule({
  declarations: [ForgetPasswordComponent],
    imports: [
        CommonModule,
        ForgetPasswordRoutingModule,
        ReactiveFormsModule
    ]
})
export class ForgetPasswordModule { }

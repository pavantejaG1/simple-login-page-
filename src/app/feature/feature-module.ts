import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FeatureRoutingModule } from './feature-routing-module';
import { LoginComponent } from './login/login';
import { HomeComponent } from './home/home';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RegisterComponent } from './register/register';


@NgModule({
  declarations: [LoginComponent, HomeComponent, RegisterComponent], 
  imports: [
    CommonModule,
    FeatureRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ],
  exports: [LoginComponent]
})
export class FeatureModule { }

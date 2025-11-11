import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FeatureModule } from './feature/feature-module';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { JwtInterceptor } from './auth/auth.intercetor';
import { AuthService } from './auth/auth';

@Component({
  selector: 'app-root',
  imports: [FeatureModule, RouterOutlet,HttpClientModule,], // Removed LoginComponent and kept FeatureModule
   // Added CUSTOM_ELEMENTS_SCHEMA
   providers: [
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected title = 'Login_Page';
}

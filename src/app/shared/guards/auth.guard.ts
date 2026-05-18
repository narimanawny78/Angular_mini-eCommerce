// import { inject } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/authServ/auth.service';
import { Injectable } from '@angular/core';


//Class Based Guard
@Injectable({
  providedIn: 'root'
})

export class AuthGuard implements CanActivate {
  constructor(private router: Router , private authService: AuthService ){}

  canActivate() : boolean {
    if(this.authService.isLoggedIn){
      return true
    }else{
      this.router.navigate(['/login']);
      return false;
    }
  }
}


//Functional Guard:
// export const authGuard: CanActivateFn = (route, state) => {
//   const router = inject(Router);
//   const authService = inject(AuthService);


//   if(authService.isLoggedIn){
//     return true;
//   }else{
//     router.navigate(['/login']);
//     return false;
//   }

// };

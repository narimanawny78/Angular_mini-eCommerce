import { Routes } from '@angular/router';
import { AuthGuard } from './shared/guards/auth.guard';


export const routes: Routes = [
    {path:'', redirectTo:'products' , pathMatch:'full'},
    {path:'products', loadComponent: ()=> import('./pages/products/products.component').then( m =>m.ProductsComponent)},
    {path:'login' , loadComponent: ()=> import('./pages/login/login.component').then(m => m.LoginComponent)},
    {path:'register' , loadComponent: ()=> import('./pages/register/register.component').then(m => m.RegisterComponent)},
    {path:'cart' , canActivate:[AuthGuard] ,loadComponent: ()=> import('./pages/cart/cart.component').then(m => m.CartComponent)},
    {path:'product/:id' , loadComponent: ()=> import('./pages/product-details/product-details.component').then(m => m.ProductDetailsComponent)},
    {path:'**' , loadComponent: ()=> import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent)},
    // {path:'**', component: NotFoundComponent},
];

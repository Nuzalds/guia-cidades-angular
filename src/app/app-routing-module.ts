import { NgModule } from '@angular/core';
import { RouterModule, RouteReuseStrategy, Routes } from '@angular/router';
import { Principal } from './principal/principal';
import { Cidade } from './cidade/cidade';
import { NoReuseStrategy } from './no-reuse-strategy';

const routes: Routes = [
  { path: '', component: Principal },
  { path: 'cidade/:nome', component: Cidade },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [{ provide: RouteReuseStrategy, useClass: NoReuseStrategy }]
})
export class AppRoutingModule { }

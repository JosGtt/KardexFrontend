import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SesionComponent } from './modulos/sesion/sesion.component';
import { TablaKardexComponent } from './modulos/tabla-kardex/tabla-kardex.component';
import { MenuComponent } from './modulos/menu/menu.component';

const routes: Routes = [
    {path: 'sesion', component: SesionComponent},
    {path: 'menu/:idVa/:usuario/:swAdmin', component: MenuComponent},
    {path: 'menu/:idVa/:usuario/:swAdmin', component: TablaKardexComponent},
    {path: 'menu', component: MenuComponent},
    {path: '', redirectTo: '/sesion', pathMatch:'full' },
    {path: '**', component:SesionComponent }
]

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }



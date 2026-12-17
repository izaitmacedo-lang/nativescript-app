import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { CategoriesComponent } from './categories.component'
import { CategoryDetailComponent } from './category-detail.component'

const routes: Routes = [
    {path: '' , component: CategoriesComponent    },
     {path: 'detail/:nombre' , component: CategoryDetailComponent},
]

@NgModule({
    imports: [NativeScriptRouterModule.forChild(routes)],
    exports:  [NativeScriptRouterModule]
})

export class CategoriesRoutingModule {}
import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { CategoriesComponent } from './categories.component'
import { CategoryDetailComponent } from './category-detail.component'
import { ProductEditComponent } from './product-edit.component'

const routes: Routes = [
    {path: '' , component: CategoriesComponent    },
    {path: 'detail/:nombre' , component: CategoryDetailComponent},
    {path: 'edit' , component: ProductEditComponent},
]

@NgModule({
    imports: [NativeScriptRouterModule.forChild(routes)],
    exports:  [NativeScriptRouterModule]
})

export class CategoriesRoutingModule {}
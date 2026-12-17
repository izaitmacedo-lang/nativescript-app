import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { CategoriesRoutingModule } from './categories-routing.module'
import { CategoriesComponent } from './categories.component'
import { CategoryDetailComponent } from './category-detail.component'

@NgModule({
    imports: [NativeScriptCommonModule, CategoriesRoutingModule],
    declarations: [CategoriesComponent, CategoryDetailComponent],
    schemas: [NO_ERRORS_SCHEMA],
})

export class CategoriesModule{}
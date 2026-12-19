import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { CategoriesRoutingModule } from './categories-routing.module'
import { CategoriesComponent } from './categories.component'
import { CategoryDetailComponent } from './category-detail.component'
import { ProductEditComponent } from './product-edit.component'
import { ProductEditService } from './product-edit.service'


@NgModule({
    imports: [NativeScriptCommonModule, NativeScriptFormsModule , CategoriesRoutingModule],
    providers: [ProductEditService],
    declarations: [CategoriesComponent, CategoryDetailComponent , ProductEditComponent],
    schemas: [NO_ERRORS_SCHEMA],
})

export class CategoriesModule{}
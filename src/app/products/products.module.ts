import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { ProductsRoutingModule } from './products-routing.module'
import { ProductsComponent } from './products.component'
import { ProductDetailComponent } from './product-detail.component'

@NgModule({
  imports: [
    NativeScriptCommonModule,
    ProductsRoutingModule
  ],
  declarations: [
    ProductsComponent,
    ProductDetailComponent
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class ProductsModule {}
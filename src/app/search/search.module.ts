import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'
import { MinLenDirective } from '../minlen.validator'

import { SearchFormComponent } from './search-form.component'
import { SearchRoutingModule } from './search-routing.module'
import { SearchComponent } from './search.component'

@NgModule({
  imports: [NativeScriptCommonModule,NativeScriptFormsModule, SearchRoutingModule],
  declarations: [SearchComponent, SearchFormComponent, MinLenDirective],
  schemas: [NO_ERRORS_SCHEMA],
})
export class SearchModule { }

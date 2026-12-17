import { platformNativeScript, runNativeScriptAngularApp } from '@nativescript/angular';

import { AppModule } from './app/app.module';

import { registerElement } from '@nativescript/angular'
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh'

registerElement('PullToRefresh', () => PullToRefresh)

runNativeScriptAngularApp({
  appModuleBootstrap: () => platformNativeScript().bootstrapModule(AppModule),
});


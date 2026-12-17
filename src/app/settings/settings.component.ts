import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'

import * as dialogs from '@nativescript/core/ui/dialogs'
import { Toasty} from '@triniwiz/nativescript-toasty'

@Component({
  standalone: false,
  selector: 'Settings',
  templateUrl: './settings.component.html',
})
export class SettingsComponent implements OnInit {

  constructor() {
    // Use the component constructor to inject providers.
  }

  doLater(fn) { setTimeout(fn, 1000); }

  ngOnInit(): void {
   /* this.doLater(() =>
      dialogs.action("Mensaje", "Cancelar!", ["Opcion1", "Opcion2"])
        .then((result) => {
          console.log("resultado: " + result);

          if (result === "Opcion1") {
            this.doLater(() =>
              dialogs.alert({
                title: "Titulo 1 ",
                message: "mje 1",
                okButtonText: "btn 1"
              }).then(() => console.log("Cerrado 1!")));
          } else if (result === "Opcion2") {
            this.doLater(() =>
              dialogs.alert({
                title: "Titulo 2",
                message: "mje 2",
                okButtonText: "btn 2"
              }).then(() => console.log("Cerrado 2!")));
          }
        }));*/

    /*const const toastOptions: Toast.ToastOptions = {text: "Hello World",duration: Toast.DURATION.SHORT};
    this.doLater(() => Toast.show(toastOptions));*/

    const toast = new Toasty({ text: "Hello World"})

    this.doLater(() => toast.show());
  }



  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}

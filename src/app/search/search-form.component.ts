import { Component, EventEmitter, Output } from "@angular/core";

@Component({
    standalone: false,
    selector: "SearchForm",
    //moduleId: module.id, --- deprecado
    template: `
        <FlexboxLayout flexDirection="row">
          <TextField #texto="ngModel"
            [(ngModel)]="textFieldValue"
            hint="Ingresar texto..."
            required
            [minlen] = "4">
          </TextField>

         <Label *ngIf="texto.hasError('required')" text="*"></Label>
          <Label *ngIf="texto.hasError('minlen')" text="Mínimo 4 caracteres"></Label>
        </FlexboxLayout>

        <Button text="Buscar!" (tap)="onButtonTap()" *ngIf="texto.valid"></Button>
        `
})


export class SearchFormComponent {
    textFieldValue: string = "";

    @Output() search: EventEmitter<string> = new EventEmitter();

    onButtonTap(): void {
        console.log(this.textFieldValue);
        if (this.textFieldValue.length >= 4) {
            this.search.emit(this.textFieldValue);
        }
    }
}

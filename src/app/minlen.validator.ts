import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';

@Directive({
    standalone: false,
    selector: '[minlen]',
    providers: [{
        provide: NG_VALIDATORS,
        useExisting: MinLenDirective,
        multi: true
    }]
})

export class MinLenDirective implements Validator {

    @Input() minlen: number;

    constructor() {

    }

    validate(control: AbstractControl): { [key: string]: any } | null {
        if (!control.value || control.value.length >= (this.minlen || 2)) {
            return null;
        } else {
            return { minlen: true };
        }
    }
}
import { Directive, effect, input, Signal } from '@angular/core';

// Directiva para los mensajes de error: cada vez que se asigna un mensaje de error,
// lleva el scroll de la pagina suavemente arriba del todo para que el usuario lo vea.
//
// Uso: <div class="error" [appScrollTopOnError]="errorMessage"> {{errorMessage()}} </div>
//
// Recibe la signal (sin parentesis), no su valor. Asi, si la signal se declara con
// signal('', { equal: () => false }), tambien hace scroll cuando se repite el mismo mensaje
// (por ejemplo, si el usuario vuelve a enviar el formulario con el mismo error).
@Directive({
    selector: '[appScrollTopOnError]',
})
export class ScrollTopOnError {

    appScrollTopOnError = input.required<Signal<string>>();

    constructor() {
        // El effect se ejecuta al crearse (por si el elemento esta dentro de un @if) y cada vez que se asigna un mensaje
        effect(() => {
            if (this.appScrollTopOnError()()) {
                // Si el usuario tiene activado "reducir movimiento" en su sistema, hacemos el scroll sin animacion
                const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
            }
        });
    }
}

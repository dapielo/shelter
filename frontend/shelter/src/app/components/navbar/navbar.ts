import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Session } from '../../user/session/session';
import { AuthService } from '../../user/auth-service';

@Component({
    selector: 'app-navbar',
    // en imports tiene que ir solamente lo que se use en la plantilla
    imports: [RouterLink, Session],
    templateUrl: './navbar.html',
    styleUrl: './navbar.css',
})
export class Navbar {

    public authService = inject(AuthService);

    menuOpen = signal<boolean>(false);

    closeMenu() {
        this.menuOpen.set(false);
    }

    toggleMenu() {
        this.menuOpen.update(prev => !prev);
    }
}

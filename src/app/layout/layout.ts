import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { NotificationComponent } from '../shared/components/notification/notification.component';

@Component({
    selector: 'app-layout',
    standalone: true,
    imports: [RouterOutlet, RouterLink, RouterLinkActive, NotificationComponent],
    templateUrl: './layout.html',
    styleUrl: './layout.scss'
})
export class LayoutComponent { }

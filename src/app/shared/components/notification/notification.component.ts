import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { NotificationService, ToastMessage } from '../../../core/services/notification.service';

@Component({
  selector: 'app-notification',
  standalone: true,
  template: `
    <div class="toast-container">
      @for (toast of toasts(); track toast.id) {
        <div class="toast" [class]="'toast-' + toast.type">
          <span>{{ toast.text }}</span>
          <button class="toast-close" (click)="removeToast(toast.id)">✕</button>
        </div>
      }
    </div>
  `
})
export class NotificationComponent implements OnInit, OnDestroy {
  toasts = signal<ToastMessage[]>([]);
  private sub!: Subscription;

  constructor(private readonly notificationService: NotificationService) { }

  ngOnInit(): void {
    this.sub = this.notificationService.toast$.subscribe(toast => {
      this.toasts.update(current => [...current, toast]);
      setTimeout(() => this.removeToast(toast.id), 4000);
    });
  }

  removeToast(id: number): void {
    this.toasts.update(current => current.filter(t => t.id !== id));
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}

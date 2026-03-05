import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
    selector: 'app-confirm-dialog',
    standalone: true,
    template: `
    <div class="modal-overlay" (click)="onCancel()">
      <div class="modal-content" (click)="$event.stopPropagation()" style="max-width: 400px;">
        <div class="confirm-body">
          <div class="confirm-icon">⚠</div>
          <div class="confirm-title">{{ title }}</div>
          <div class="confirm-message">{{ message }}</div>
          <div class="confirm-actions">
            <button class="btn btn-secondary" (click)="onCancel()">Cancelar</button>
            <button class="btn btn-danger" (click)="onConfirm()">Eliminar</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ConfirmDialogComponent {
    @Input() title = '¿Estás seguro?';
    @Input() message = 'Esta acción no se puede deshacer.';
    @Output() confirmed = new EventEmitter<void>();
    @Output() cancelled = new EventEmitter<void>();

    onConfirm(): void {
        this.confirmed.emit();
    }

    onCancel(): void {
        this.cancelled.emit();
    }
}

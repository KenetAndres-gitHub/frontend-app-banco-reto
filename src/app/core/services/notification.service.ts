import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface ToastMessage {
    id: number;
    type: 'success' | 'error' | 'warning' | 'info';
    text: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
    private counter = 0;
    private readonly toastSubject = new Subject<ToastMessage>();

    readonly toast$ = this.toastSubject.asObservable();

    success(text: string): void {
        this.emit('success', text);
    }

    error(text: string): void {
        this.emit('error', text);
    }

    warning(text: string): void {
        this.emit('warning', text);
    }

    info(text: string): void {
        this.emit('info', text);
    }

    /**
     * Extrae y muestra los mensajes de error del backend.
     * Soporta el formato: { message, errors?: { campo: mensaje } }
     */
    handleBackendError(err: any): void {
        const body = err?.error;
        if (body?.errors && typeof body.errors === 'object') {
            const messages = Object.values(body.errors) as string[];
            messages.forEach(msg => this.error(msg));
        } else if (body?.message) {
            this.error(body.message);
        } else {
            this.error('Ha ocurrido un error inesperado.');
        }
    }

    private emit(type: ToastMessage['type'], text: string): void {
        this.toastSubject.next({ id: ++this.counter, type, text });
    }
}

import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MovimientoService } from '../../core/services/movimiento.service';
import { CuentaService } from '../../core/services/cuenta.service';
import { NotificationService } from '../../core/services/notification.service';
import { MovimientoResponse } from '../../core/models/movimiento.model';
import { CuentaResponse } from '../../core/models/cuenta.model';

@Component({
    selector: 'app-movimientos',
    standalone: true,
    imports: [ReactiveFormsModule],
    templateUrl: './movimientos.html',
    styleUrl: './movimientos.scss'
})
export class MovimientosComponent implements OnInit {
    form!: FormGroup;
    cuentas = signal<CuentaResponse[]>([]);
    lastMovimiento = signal<MovimientoResponse | null>(null);
    submitting = signal(false);

    constructor(
        private readonly fb: FormBuilder,
        private readonly movimientoService: MovimientoService,
        private readonly cuentaService: CuentaService,
        private readonly notify: NotificationService
    ) { }

    ngOnInit(): void {
        this.form = this.fb.group({
            numeroCuenta: ['', [Validators.required]],
            valor: [null, [Validators.required]]
        });
        this.loadCuentas();
    }

    loadCuentas(): void {
        this.cuentaService.getAll().subscribe({
            next: (data) => this.cuentas.set(data.filter(c => c.estado)),
            error: () => { }
        });
    }

    onSubmit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.submitting.set(true);
        const data = this.form.value;
        this.movimientoService.registrar(data).subscribe({
            next: (response) => {
                this.lastMovimiento.set(response);
                this.notify.success('Movimiento registrado exitosamente');
                this.submitting.set(false);
                this.form.reset();
            },
            error: (err) => {
                this.notify.handleBackendError(err);
                this.submitting.set(false);
            }
        });
    }

    hasError(field: string): boolean {
        const control = this.form.get(field);
        return !!(control?.invalid && control?.touched);
    }

    formatCurrency(value: number): string {
        return new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(value);
    }

    formatDate(date: string): string {
        return new Date(date).toLocaleString('es-EC');
    }
}

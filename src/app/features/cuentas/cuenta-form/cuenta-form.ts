import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CuentaRequest, CuentaResponse } from '../../../core/models/cuenta.model';
import { ClienteResponse } from '../../../core/models/cliente.model';

@Component({
    selector: 'app-cuenta-form',
    standalone: true,
    imports: [ReactiveFormsModule],
    templateUrl: './cuenta-form.html',
    styleUrl: './cuenta-form.scss'
})
export class CuentaFormComponent implements OnInit {
    @Input() cuenta: CuentaResponse | null = null;
    @Input() clientes: ClienteResponse[] = [];
    @Output() saved = new EventEmitter<CuentaRequest>();
    @Output() closed = new EventEmitter<void>();

    form!: FormGroup;

    get isEditing(): boolean {
        return this.cuenta !== null;
    }

    constructor(private readonly fb: FormBuilder) { }

    ngOnInit(): void {
        let matchedClienteId = '';
        if (this.cuenta?.clienteNombre) {
            const client = this.clientes.find(c => c.nombre === this.cuenta!.clienteNombre);
            if (client) {
                matchedClienteId = client.clienteid;
            }
        }

        this.form = this.fb.group({
            numeroCuenta: [{ value: this.cuenta?.numeroCuenta ?? '', disabled: this.isEditing }, [Validators.required]],
            tipoCuenta: [this.cuenta?.tipoCuenta ?? '', [Validators.required]],
            saldoInicial: [{ value: this.cuenta?.saldoInicial ?? null, disabled: this.isEditing }, [Validators.required, Validators.min(0)]],
            clienteid: [{ value: matchedClienteId, disabled: this.isEditing }, [Validators.required]],
            estado: [this.cuenta?.estado ?? true]
        });
    }

    onSubmit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.saved.emit(this.form.getRawValue());
    }

    onClose(): void {
        this.closed.emit();
    }

    hasError(field: string): boolean {
        const control = this.form.get(field);
        return !!(control?.invalid && control?.touched);
    }

    getError(field: string): string {
        const control = this.form.get(field);
        if (control?.hasError('required')) return 'Campo obligatorio';
        if (control?.hasError('min')) return 'El valor debe ser mayor o igual a 0';
        return '';
    }
}

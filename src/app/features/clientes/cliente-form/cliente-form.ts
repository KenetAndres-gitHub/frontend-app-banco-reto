import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClienteRequest, ClienteResponse } from '../../../core/models/cliente.model';

@Component({
    selector: 'app-cliente-form',
    standalone: true,
    imports: [ReactiveFormsModule],
    templateUrl: './cliente-form.html',
    styleUrl: './cliente-form.scss'
})
export class ClienteFormComponent implements OnInit {
    @Input() cliente: ClienteResponse | null = null;
    @Output() saved = new EventEmitter<ClienteRequest>();
    @Output() closed = new EventEmitter<void>();

    form!: FormGroup;

    get isEditing(): boolean {
        return this.cliente !== null;
    }

    constructor(private readonly fb: FormBuilder) { }

    ngOnInit(): void {
        this.form = this.fb.group({
            nombre: [this.cliente?.nombre ?? '', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
            genero: [this.cliente?.genero ?? ''],
            edad: [this.cliente?.edad ?? null, [Validators.required, Validators.min(18)]],
            identificacion: [this.cliente?.identificacion ?? '', [Validators.required, Validators.minLength(10), Validators.maxLength(13)]],
            direccion: [this.cliente?.direccion ?? ''],
            telefono: [this.cliente?.telefono ?? ''],
            clienteid: [{ value: this.cliente?.clienteid ?? '', disabled: this.isEditing }, [Validators.required]],
            contrasena: ['', this.isEditing ? [] : [Validators.required]],
            estado: [this.cliente?.estado ?? true]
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
        if (control?.hasError('minlength')) {
            const len = control.getError('minlength').requiredLength;
            return `Mínimo ${len} caracteres`;
        }
        if (control?.hasError('maxlength')) {
            const len = control.getError('maxlength').requiredLength;
            return `Máximo ${len} caracteres`;
        }
        if (control?.hasError('min')) {
            const min = control.getError('min').min;
            return `Valor mínimo: ${min}`;
        }
        return '';
    }
}

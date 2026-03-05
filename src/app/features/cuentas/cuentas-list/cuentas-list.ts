import { Component, OnInit, signal } from '@angular/core';
import { CuentaService } from '../../../core/services/cuenta.service';
import { ClienteService } from '../../../core/services/cliente.service';
import { NotificationService } from '../../../core/services/notification.service';
import { CuentaRequest, CuentaResponse } from '../../../core/models/cuenta.model';
import { ClienteResponse } from '../../../core/models/cliente.model';
import { CuentaFormComponent } from '../cuenta-form/cuenta-form';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
    selector: 'app-cuentas-list',
    standalone: true,
    imports: [CuentaFormComponent, ConfirmDialogComponent],
    templateUrl: './cuentas-list.html',
    styleUrl: './cuentas-list.scss'
})
export class CuentasListComponent implements OnInit {
    cuentas = signal<CuentaResponse[]>([]);
    filteredCuentas = signal<CuentaResponse[]>([]);
    clientes = signal<ClienteResponse[]>([]);
    searchTerm = signal('');
    loading = signal(false);

    showForm = signal(false);
    selectedCuenta = signal<CuentaResponse | null>(null);

    showConfirm = signal(false);
    cuentaToDelete = signal<CuentaResponse | null>(null);

    constructor(
        private readonly cuentaService: CuentaService,
        private readonly clienteService: ClienteService,
        private readonly notify: NotificationService
    ) { }

    ngOnInit(): void {
        this.loadCuentas();
        this.loadClientes();
    }

    loadCuentas(): void {
        this.loading.set(true);
        this.cuentaService.getAll().subscribe({
            next: (data) => {
                this.cuentas.set(data);
                this.applyFilter();
                this.loading.set(false);
            },
            error: (err) => {
                this.notify.handleBackendError(err);
                this.loading.set(false);
            }
        });
    }

    loadClientes(): void {
        this.clienteService.getAll().subscribe({
            next: (data) => this.clientes.set(data),
            error: () => { }
        });
    }

    applyFilter(): void {
        const term = this.searchTerm().toLowerCase().trim();
        if (!term) {
            this.filteredCuentas.set([...this.cuentas()]);
            return;
        }
        this.filteredCuentas.set(
            this.cuentas().filter(c =>
                c.numeroCuenta.toLowerCase().includes(term) ||
                c.tipoCuenta.toLowerCase().includes(term) ||
                (c.clienteNombre ?? '').toLowerCase().includes(term)
            )
        );
    }

    onSearchChange(value: string): void {
        this.searchTerm.set(value);
        this.applyFilter();
    }

    openCreate(): void {
        this.selectedCuenta.set(null);
        this.showForm.set(true);
    }

    openEdit(cuenta: CuentaResponse): void {
        this.selectedCuenta.set(cuenta);
        this.showForm.set(true);
    }

    onFormSaved(data: CuentaRequest): void {
        const selected = this.selectedCuenta();
        if (selected) {
            this.cuentaService.update(selected.numeroCuenta, data).subscribe({
                next: () => {
                    this.notify.success('Cuenta actualizada correctamente');
                    this.showForm.set(false);
                    this.loadCuentas();
                },
                error: (err) => this.notify.handleBackendError(err)
            });
        } else {
            this.cuentaService.create(data).subscribe({
                next: () => {
                    this.notify.success('Cuenta creada correctamente');
                    this.showForm.set(false);
                    this.loadCuentas();
                },
                error: (err) => this.notify.handleBackendError(err)
            });
        }
    }

    onFormClosed(): void {
        this.showForm.set(false);
    }

    confirmDelete(cuenta: CuentaResponse): void {
        this.cuentaToDelete.set(cuenta);
        this.showConfirm.set(true);
    }

    onDeleteConfirmed(): void {
        const toDelete = this.cuentaToDelete();
        if (!toDelete) return;
        this.cuentaService.delete(toDelete.numeroCuenta).subscribe({
            next: () => {
                this.notify.success('Cuenta eliminada correctamente');
                this.showConfirm.set(false);
                this.cuentaToDelete.set(null);
                this.loadCuentas();
            },
            error: (err) => {
                this.notify.handleBackendError(err);
                this.showConfirm.set(false);
            }
        });
    }

    onDeleteCancelled(): void {
        this.showConfirm.set(false);
        this.cuentaToDelete.set(null);
    }

    formatCurrency(value: number): string {
        return new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(value);
    }
}

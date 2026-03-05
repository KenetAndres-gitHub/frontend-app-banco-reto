import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../../core/services/cliente.service';
import { NotificationService } from '../../../core/services/notification.service';
import { ClienteRequest, ClienteResponse } from '../../../core/models/cliente.model';
import { ClienteFormComponent } from '../cliente-form/cliente-form';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
    selector: 'app-clientes-list',
    standalone: true,
    imports: [FormsModule, ClienteFormComponent, ConfirmDialogComponent],
    templateUrl: './clientes-list.html',
    styleUrl: './clientes-list.scss'
})
export class ClientesListComponent implements OnInit {
    clientes = signal<ClienteResponse[]>([]);
    filteredClientes = signal<ClienteResponse[]>([]);
    searchTerm = signal('');
    loading = signal(false);

    showForm = signal(false);
    selectedCliente = signal<ClienteResponse | null>(null);

    showConfirm = signal(false);
    clienteToDelete = signal<ClienteResponse | null>(null);

    constructor(
        private readonly clienteService: ClienteService,
        private readonly notify: NotificationService
    ) { }

    ngOnInit(): void {
        this.loadClientes();
    }

    loadClientes(): void {
        this.loading.set(true);
        this.clienteService.getAll().subscribe({
            next: (data) => {
                this.clientes.set(data);
                this.applyFilter();
                this.loading.set(false);
            },
            error: (err) => {
                this.notify.handleBackendError(err);
                this.loading.set(false);
            }
        });
    }

    applyFilter(): void {
        const term = this.searchTerm().toLowerCase().trim();
        if (!term) {
            this.filteredClientes.set([...this.clientes()]);
            return;
        }
        this.filteredClientes.set(
            this.clientes().filter(c =>
                c.nombre.toLowerCase().includes(term) ||
                c.identificacion.toLowerCase().includes(term) ||
                c.clienteid.toLowerCase().includes(term) ||
                (c.telefono ?? '').toLowerCase().includes(term) ||
                (c.direccion ?? '').toLowerCase().includes(term)
            )
        );
    }

    onSearchChange(value: string): void {
        this.searchTerm.set(value);
        this.applyFilter();
    }

    openCreate(): void {
        this.selectedCliente.set(null);
        this.showForm.set(true);
    }

    openEdit(cliente: ClienteResponse): void {
        this.selectedCliente.set(cliente);
        this.showForm.set(true);
    }

    onFormSaved(data: ClienteRequest): void {
        const selected = this.selectedCliente();
        if (selected) {
            this.clienteService.update(selected.clienteid, data).subscribe({
                next: () => {
                    this.notify.success('Cliente actualizado correctamente');
                    this.showForm.set(false);
                    this.loadClientes();
                },
                error: (err) => this.notify.handleBackendError(err)
            });
        } else {
            this.clienteService.create(data).subscribe({
                next: () => {
                    this.notify.success('Cliente creado correctamente');
                    this.showForm.set(false);
                    this.loadClientes();
                },
                error: (err) => this.notify.handleBackendError(err)
            });
        }
    }

    onFormClosed(): void {
        this.showForm.set(false);
    }

    confirmDelete(cliente: ClienteResponse): void {
        this.clienteToDelete.set(cliente);
        this.showConfirm.set(true);
    }

    onDeleteConfirmed(): void {
        const toDelete = this.clienteToDelete();
        if (!toDelete) return;
        this.clienteService.delete(toDelete.clienteid).subscribe({
            next: () => {
                this.notify.success('Cliente eliminado correctamente');
                this.showConfirm.set(false);
                this.clienteToDelete.set(null);
                this.loadClientes();
            },
            error: (err) => {
                this.notify.handleBackendError(err);
                this.showConfirm.set(false);
            }
        });
    }

    onDeleteCancelled(): void {
        this.showConfirm.set(false);
        this.clienteToDelete.set(null);
    }
}

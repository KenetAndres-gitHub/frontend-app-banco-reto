import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ReporteService } from '../../core/services/reporte.service';
import { ClienteService } from '../../core/services/cliente.service';
import { NotificationService } from '../../core/services/notification.service';
import { ReporteResponse } from '../../core/models/reporte.model';
import { ClienteResponse } from '../../core/models/cliente.model';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
    selector: 'app-reportes',
    standalone: true,
    imports: [ReactiveFormsModule],
    templateUrl: './reportes.html',
    styleUrl: './reportes.scss'
})
export class ReportesComponent implements OnInit {
    form!: FormGroup;
    clientes = signal<ClienteResponse[]>([]);
    reporteData = signal<ReporteResponse[]>([]);
    loading = signal(false);
    searched = signal(false);

    constructor(
        private readonly fb: FormBuilder,
        private readonly reporteService: ReporteService,
        private readonly clienteService: ClienteService,
        private readonly notify: NotificationService
    ) { }

    ngOnInit(): void {
        const today = new Date();
        const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);

        this.form = this.fb.group({
            fechaInicio: [this.formatDateInput(firstDay), [Validators.required]],
            fechaFin: [this.formatDateInput(today), [Validators.required]],
            cliente: ['', [Validators.required]]
        });

        this.loadClientes();
    }

    loadClientes(): void {
        this.clienteService.getAll().subscribe({
            next: (data) => this.clientes.set(data),
            error: () => { }
        });
    }

    onSearch(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.loading.set(true);
        this.searched.set(true);
        const { fechaInicio, fechaFin, cliente } = this.form.value;

        this.reporteService.generar(fechaInicio, fechaFin, cliente).subscribe({
            next: (data) => {
                this.reporteData.set(data);
                this.loading.set(false);
                if (data.length === 0) {
                    this.notify.info('No hay movimientos en el rango seleccionado.');
                }
            },
            error: (err) => {
                this.notify.handleBackendError(err);
                this.loading.set(false);
            }
        });
    }

    downloadPdf(): void {
        const data = this.reporteData();
        if (data.length === 0) return;

        const doc = new jsPDF();
        const { fechaInicio, fechaFin, cliente } = this.form.value;

        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('Estado de Cuenta', 14, 20);

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`Cliente: ${data[0]?.cliente ?? cliente}`, 14, 28);
        doc.text(`Periodo: ${fechaInicio} al ${fechaFin}`, 14, 34);
        doc.text(`Generado: ${new Date().toLocaleString('es-EC')}`, 14, 40);

        autoTable(doc, {
            startY: 48,
            head: [['Fecha', 'Cuenta', 'Tipo', 'Saldo Inicial', 'Movimiento', 'Saldo Disponible', 'Estado']],
            body: data.map(r => [
                this.formatDate(r.fecha),
                r.numeroCuenta,
                r.tipo,
                this.formatCurrency(r.saldoInicial),
                this.formatCurrency(r.movimiento),
                this.formatCurrency(r.saldoDisponible),
                r.estado ? 'Activo' : 'Inactivo'
            ]),
            styles: { fontSize: 8, cellPadding: 3 },
            headStyles: { fillColor: [27, 42, 74], textColor: 255, fontStyle: 'bold' },
            alternateRowStyles: { fillColor: [248, 249, 250] }
        });

        doc.save(`reporte_${cliente}_${fechaInicio}_${fechaFin}.pdf`);
        this.notify.success('PDF descargado correctamente');
    }

    hasError(field: string): boolean {
        const control = this.form.get(field);
        return !!(control?.invalid && control?.touched);
    }

    formatCurrency(value: number): string {
        return new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(value);
    }

    formatDate(date: string): string {
        return new Date(date).toLocaleString('es-EC', { dateStyle: 'short', timeStyle: 'short' });
    }

    private formatDateInput(date: Date): string {
        return date.toISOString().split('T')[0];
    }
}

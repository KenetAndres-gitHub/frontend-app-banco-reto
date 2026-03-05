import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout';

export const routes: Routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
            { path: '', redirectTo: 'clientes', pathMatch: 'full' },
            {
                path: 'clientes',
                loadComponent: () =>
                    import('./features/clientes/clientes-list/clientes-list').then(m => m.ClientesListComponent)
            },
            {
                path: 'cuentas',
                loadComponent: () =>
                    import('./features/cuentas/cuentas-list/cuentas-list').then(m => m.CuentasListComponent)
            },
            {
                path: 'movimientos',
                loadComponent: () =>
                    import('./features/movimientos/movimientos').then(m => m.MovimientosComponent)
            },
            {
                path: 'reportes',
                loadComponent: () =>
                    import('./features/reportes/reportes').then(m => m.ReportesComponent)
            }
        ]
    },
    { path: '**', redirectTo: 'clientes' }
];

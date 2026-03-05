export interface CuentaRequest {
    numeroCuenta: string;
    tipoCuenta: string;
    saldoInicial: number;
    clienteid: string;
    estado: boolean;
}

export interface CuentaResponse {
    numeroCuenta: string;
    tipoCuenta: string;
    saldoInicial: number;
    estado: boolean;
    clienteNombre: string;
}

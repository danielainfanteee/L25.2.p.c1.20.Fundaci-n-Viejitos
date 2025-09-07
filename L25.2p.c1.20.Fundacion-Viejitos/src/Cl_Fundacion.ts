import Cl_Donante from "./Cl_Donante";

export default class Cl_Fundacion {

    private _acDonacionTotal: number;
    private _mayDonacion: number;
    private _nombreDonanteMayorDonacion: string;

    constructor() {
        this._acDonacionTotal = 0.0;
        this._mayDonacion = 0.0;
        this._nombreDonanteMayorDonacion = "";
    }

    procesarDonante (d: Cl_Donante): void {

        // Acumular las donaciones para saber el total final
        this._acDonacionTotal += d.montoDolarDonante();

        // Ver quién es el donante con mayor donación
        if (d.montoDolarDonante() > this._mayDonacion) {
        this._mayDonacion = d.montoDolarDonante();
        this._nombreDonanteMayorDonacion = d.nombreDonante;
    }
    }

    donacionTotal(): number {
        return this._acDonacionTotal; // Retonar el total de donaciones en dólares
    }

    donacionTotalBs(): number {
        return this.donacionTotal() * 40; // Para saber el total de donaciones en bolívares
    }
    nomDonanteMayDonacion(): string {
        return this._nombreDonanteMayorDonacion || "Sin donante destacado"; // Retorna el nombre del donante con mayor donación
    }
}

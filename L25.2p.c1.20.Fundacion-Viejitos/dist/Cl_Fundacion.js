export default class Cl_Fundacion {
    constructor() {
        this._acDonacionTotal = 0.0;
        this._mayDonacion = 0.0;
        this._nombreDonanteMayorDonacion = "";
    }
    procesarDonante(d) {
        // Acumular las donaciones para saber el total final
        this._acDonacionTotal += d.montoDolarDonante();
        // Ver quién es el donante con mayor donación
        if (d.montoDolarDonante() > this._mayDonacion) {
            this._mayDonacion = d.montoDolarDonante();
            this._nombreDonanteMayorDonacion = d.nombreDonante;
        }
    }
    donacionTotal() {
        return this._acDonacionTotal; // Retonar el total de donaciones en dólares
    }
    donacionTotalBs() {
        return this.donacionTotal() * 40; // Para saber el total de donaciones en bolívares
    }
    nomDonanteMayDonacion() {
        return this._nombreDonanteMayorDonacion || "Sin donante destacado"; // Retorna el nombre del donante con mayor donación
    }
}

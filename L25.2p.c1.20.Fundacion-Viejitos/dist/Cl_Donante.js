export default class Cl_Donante {
    constructor(nombreDonante, montoBs, montoDolar) {
        this._nombreDonante = nombreDonante;
        this._montoBs = montoBs;
        this._montoDolar = montoDolar;
    }
    set nombreDonante(nombreDonante) {
        this._nombreDonante = nombreDonante;
    }
    get nombreDonante() {
        return this._nombreDonante;
    }
    set montoBs(montoBs) {
        this._montoBs = montoBs;
    }
    get montoBs() {
        return this._montoBs;
    }
    set montoDolar(montoDolar) {
        this._montoDolar = montoDolar;
    }
    get montoDolar() {
        return this._montoDolar;
    }
    convertirBsADolar() {
        return this._montoBs / 40; // Tomando en cuenta que 1 Dólar = 40 Bs
    }
    convertirDolarABs() {
        return this._montoDolar * 40; // Tomando en cuenta que 1 Dólar = 40 Bs
    }
    montoDolarDonante() {
        return this._montoDolar + this.convertirBsADolar(); // Para saber el monto de la donación en dólares
    }
    donacionEnBs() {
        return this.montoDolarDonante() * 40; // Para saber el monto de la donación en bolívares
    }
}

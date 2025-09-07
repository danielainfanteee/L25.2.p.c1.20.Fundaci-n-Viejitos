export default class Cl_Donante {
    
    private _nombreDonante: string;
    private _montoBs: number;
    private _montoDolar: number;

    constructor(nombreDonante: string, montoBs: number, montoDolar: number) {
        this._nombreDonante = nombreDonante;
        this._montoBs = montoBs;
        this._montoDolar = montoDolar;
    }

    set nombreDonante (nombreDonante: string){
        this._nombreDonante = nombreDonante;
    }

    get nombreDonante (): string {
        return this._nombreDonante;
    }

    set montoBs (montoBs: number){
        this._montoBs = montoBs;
    }

    get montoBs (): number {
        return this._montoBs;
    }

    set montoDolar (montoDolar: number){
        this._montoDolar = montoDolar;
    }

    get montoDolar (): number {
        return this._montoDolar;
    }

    convertirBsADolar(): number {
        return this._montoBs / 40; // Tomando en cuenta que 1 Dólar = 40 Bs
    }

    convertirDolarABs(): number {
        return this._montoDolar * 40; // Tomando en cuenta que 1 Dólar = 40 Bs
    }

    montoDolarDonante(): number {
        return this._montoDolar + this.convertirBsADolar(); // Para saber el monto de la donación en dólares
    }

    donacionEnBs(): number {
        return this.montoDolarDonante() * 40; // Para saber el monto de la donación en bolívares
    }
}
/* La Fundación Viejitos tiene cierta cantidad de dólares y bolívares, y también se sabe la tasa
de cambio. Los donantes traen dólares y bolívares. Se desea saber:

a) Cuánto total aporta cada uno, en dólares y bolívares.
b) Cuánto es el total final en dólares y bolívares.
c) Quién fue el mejor donador.

Tomando en cuenta la tasa de cambio de Bs.40 por dólar, y los donantes fuesen:

a) Sofía con $10 y Bs.80.
b) Mateo con Bs.600.
c) Elena con $50
d) David con $20 y Bs.100 */

// IMPORTACIÓN DE CLASES

import Cl_Donante from "./Cl_Donante";
import Cl_Fundacion from "./Cl_Fundacion";

// CREACIÓN DE OBJETOS PARA LA PRUEBA 

let donante1: Cl_Donante = new Cl_Donante("Sofía", 80, 10);
let donante2: Cl_Donante = new Cl_Donante("Mateo", 600, 0);
let donante3: Cl_Donante = new Cl_Donante("Elena", 0, 50);
let donante4: Cl_Donante = new Cl_Donante("David", 100, 20);

// PROCESAR A TODOS LOS DONANTES

let fundacion: Cl_Fundacion = new Cl_Fundacion();
fundacion.procesarDonante(donante1);
fundacion.procesarDonante(donante2);
fundacion.procesarDonante(donante3);
fundacion.procesarDonante(donante4);

// MOSTRAR LA SALIDA

let salida: HTMLElement | null = document.getElementById("salida");
if (salida) {
    salida.innerHTML += `<h1> DONANTES </h1>`;
    salida.innerHTML += `<p> Sofía aporta $${donante1.montoDolarDonante().toFixed(2)} (Bs.${donante1.donacionEnBs()}) </p>`;
    salida.innerHTML += `<p> Mateo aporta $${donante2.montoDolarDonante().toFixed(2)} (Bs.${donante2.donacionEnBs()}) </p>`;
    salida.innerHTML += `<p> Elena aporta $${donante3.montoDolarDonante().toFixed(2)} (Bs.${donante3.donacionEnBs()}) </p>`;
    salida.innerHTML += `<p> David aporta $${donante4.montoDolarDonante().toFixed(2)} (Bs.${donante4.donacionEnBs()}) </p>`;
    salida.innerHTML += `<h1> FUNDACIÓN VIEJITOS </h1>`;
    salida.innerHTML += `<p> En total se recaudaron $${fundacion.donacionTotal().toFixed(2)} (Bs.${fundacion.donacionTotalBs().toFixed(2)}) </p>`;
    salida.innerHTML += `<p> El mejor donador fue ${fundacion.nomDonanteMayDonacion()} </p>`;
}
else {
    console.error("Elemento no encontrado");
}

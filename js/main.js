const inventarioautos = []
let gananciatotal = 0
let dinerodisponible = 50000000




function compra() {
    let continuarcompra = true
    const preciocompra = parseInt(prompt("Ingresa el precio de compra del auto:"))

    if (preciocompra <= 0) {
        alert("Error: Por favor, ingresa un precio de compra válido.")

    } else if (preciocompra > dinerodisponible) {
        alert("Error: No tienes suficiente dinero para comprar este auto.")

    } else {
        const nuevoauto = prompt("Ingrese los datos de la unidad")
        inventarioautos.push(nuevoauto)
        dinerodisponible = dinerodisponible - preciocompra // Restamos el costo de la compra del dinero disponible.
        alert("Auto " + nuevoauto + " agregado al inventario")
        console.log("Auto agregado:" + nuevoauto)


    }

    let respuesta = prompt("¿Desea agregar otro auto? (si/no)").toLowerCase()
    if (respuesta === "no") {
        continuarcompra = false
        alert("Volviendo al menú principal.")
        menu = parseInt(prompt("¡Bienvenido, elija una opción!\n1-Compra de unidad\n2-Venta de unidad\n3-Stock de unidades\n4-Estado Financiero\n5-Salir"))

    }



}

function venta(){
    let continuarventa = true
    if (inventarioautos == 0) {
        alert("Error: El inventario está vacío. No hay autos para vender.")
        return;
    } else{
        const seleccion = parseInt(prompt(inventarioautos + "\nIngresa el número del auto que deseas vender:\n"+inventarioautos))

        if (seleccion < 1 || seleccion > inventarioautos) {
        alert(" Error: Selección no válida.")
        return;
    }
    
       const previoventa = parseInt(prompt("ingrese precio de venta)"))
       const ganancia = precioVenta - precioCompra
       gananciatotal = gananciatotal + ganancia
       dinerodisponible = dinerodisponible + precioventa 
       alert("¡Venta exitosa! El auto "+seleccion+"ha sido vendido en"+precioventa+". La Ganacia es de $"+ganancia)
       console.log("Ganancia de la venta $"+ganancia)
       }

    let respuesta = prompt("¿Desea vender otro auto? (si/no)").toLowerCase()
    if (respuesta === "no") {
        continuarventa = false
        alert("Volviendo al menú principal.")
        menu = parseInt(prompt("¡Bienvenido, elija una opción!\n1-Compra de unidad\n2-Venta de unidad\n3-Stock de unidades\n4-Estado Financiero\n5-Salir"))

    }
}


function stock() {
    if (inventarioautos == 0) {
        alert("Error: El inventario está vacío. No hay autos en stock.")
        console.log("El inventario está vacío.")
    } else {
        console.log("Listado de autos disponibles:")
        for (const inventarioauto of inventarioautos) {
            console.log(inventarioauto);
            alert("listado de auto disponibles\n"+inventarioautos)
        }
        
    }
    menu = parseInt(prompt("¡Bienvenido, elija una opción!\n1-Compra de unidad\n2-Venta de unidad\n3-Stock de unidades\n4-Estado Financiero\n5-Salir"))


}

function estadofinanciero(){
    alert(
        "Estado Financiero de la Agencia:\n\nDinero disponible para compra: $"+dinerodisponible+"\nGanancia total acumulada: $"+gananciatotal)
    
    console.log("Estado Financiero ")
    console.log("Dinero disponible para compra:"+dinerodisponible)
    console.log("Ganancia total acumulada:"+gananciatotal)

    menu = parseInt(prompt("¡Bienvenido, elija una opción!\n1-Compra de unidad\n2-Venta de unidad\n3-Stock de unidades\n4-Estado Financiero\n5-Salir"))

}



let menu = parseInt(prompt("¡Bienvenido, elija una opción!\n1-Compra de unidad\n2-Venta de unidad\n3-Stock de unidades\n4-Estado Financiero\n5-Salir"))

while (menu !== 5) {
    switch (menu) {
        case 1:
            compra()
            break

        case 2:
            venta()
            break
    
        case 3:
            stock()
            break

        case 4:
            estadofinanciero()
            break
        case 5:
            alert ("Saliendo del programa, hasta luego")
            console.log("Progra finalizado")

        default:
            alert("Opción no válida. Por favor, elija un número del 1 al 5.")
            break
    }

    menu = parseInt(prompt("¡Bienvenido, elija una opción!\n1-Compra de unidad\n2-Venta de unidad\n3-Stock de unidades\n4-Estado Financiero\n5-Salir"))

}



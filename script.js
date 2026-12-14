
// Funciones del panel empresarial Elegant Roslyn

$(document).ready(function () {

    // Animación de bienvenida
    $(".tarjeta").hide().fadeIn(1000);

    // Activar el botón de ventas al iniciar
    $('nav button[data-vista="ventas"]').addClass("activo");

    // Evento click: cambiar entre secciones
    $("nav button").click(function () {

        let vista = $(this).data("vista");

        $("nav button").removeClass("activo");
        $(this).addClass("activo");

        $(".vista").stop(true, true).hide().prop("hidden", true);

        $("#" + vista)
            .prop("hidden", false)
            .hide()
            .fadeIn(500);

    });

    // Función para mostrar detalles de ventas
    function mostrarVenta(barra) {

        let dia = $(barra).data("dia");
        let venta = $(barra).data("venta");

        let cantidad = venta.toLocaleString("es-MX", {
            style: "currency",
            currency: "MXN"
        });

        $("#detalleVenta").text(
            dia + ": ventas registradas de " + cantidad
        );

    }

    // Evento click en las barras del gráfico
    $(".barra").click(function () {
        mostrarVenta(this);
    });

    // Evento hover al pasar el cursor
    $(".barra").hover(

        function () {
            mostrarVenta(this);
        },

        function () {
            $("#detalleVenta").text(
                "Selecciona una barra para consultar las ventas."
            );
        }

    );

    // Función para filtrar productos
    function filtrarProductos() {

        let busqueda = $("#buscar").val().toLowerCase().trim();
        let encontrados = 0;

        $("#productos tr").each(function () {

            let producto = $(this).find("td:first").text().toLowerCase();

            let coincide = producto.includes(busqueda);

            $(this).toggle(coincide);

            if (coincide) {
                encontrados++;
            }

        });

        $("#resultadoBusqueda").text(
            "Productos encontrados: " + encontrados
        );

    }

    // Evento keyup: buscar mientras se escribe
    $("#buscar").keyup(function () {
        filtrarProductos();
    });

    // Evento keydown: limpiar búsqueda con Escape
    $("#buscar").keydown(function (evento) {

        if (evento.key === "Escape") {

            evento.preventDefault();

            $(this).val("");

            filtrarProductos();

        }

    });

    // Preparar el reporte empresarial
    $("#reporte").hide().prop("hidden", false);

    $("#botonReporte").attr("aria-expanded", "false");

    // Efecto slideToggle: mostrar u ocultar reporte
    $("#botonReporte").click(function () {

        let boton = $(this);

        $("#reporte").stop(true, true).slideToggle(500, function () {

            let visible = $(this).is(":visible");

            if (visible) {

                boton.text("Ocultar reporte empresarial");

            } else {

                boton.text("Mostrar reporte empresarial");

            }

            boton.attr("aria-expanded", visible);

        });

    });

    // Mostrar cantidad inicial de productos
    filtrarProductos();

});

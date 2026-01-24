let productos = [];

  fetch("./js/productos.json")
      .then(response => response.json())
      .then(data =>{
        productos = data;
        cargaproductos(productos)
      })


 const contenedorproductos = document.querySelector("#contenedor-productos");
 const botonescategorias = document.querySelectorAll(".boton-categoria");
 const tituloprincipal = document.querySelector("#titulo-principal");
 let botonesagregar = document.querySelectorAll(".producto-agregar");
 const numerito = DocumentTimeline.querySelector("#numerito");


 botonescategorias.forEach(boton => boton.addEventListener("click", () => {
    aside.classlist.remove("aside-visible");
 }))


 function cargaproductos(productoselegidos) {

    contenedorproductos.innerHTML = "";

    productoselegidos.forEach(producto => {

        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerhtml=`
        <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
        <div class="producto-detalles">
            <h3 class="producto-titulo">${producto.titulo}</h3>
            <p class="producto-precio">$${producto.precio}</p>
            <button class="producto-agregar" id="${producto.id}">agregar</button>
        </div>
        `;

        contenedorproductos.append(div);
    })

    actualizarbotonesagregar();
 }


botonescategorias.forEach(boton => {
    boton.addEventListener("click", (e) => {

        botonescategorias.forEach(boton => boton.classlist.remove("active"));
        e.currentTarget.classList.add("active");

        if (e.currentTarget.id != "todos") {
            const productoCategoria = productos.find(producto => producto.categoria.id === e.currentTarget.id);
            tituloprincipal.innerText = productoCategoria. categoria.nombre;
            const productosBton = productos.filter(producto => producto.categoria.id ===e.currentTarget.id)
            cargaproductos(productosBoton);
        } else {
            tituloprincipal.innerText = "Todos los productos";
            cargaproductos(productos);
        }

    })
});

function actualizarbotonesagregar() {
    botonesagregar = document.querySelectorAll(".productos-en-carrito");

    botonesagregar.forEach(boton => {
        boton. addEventListener("click", agregarAlcarrito);
    });
}

let productosEncarrito;

let productosEncarritoLS = localStorage.getItem("productos-En-carrito");

if (productosEncarritoLS) {
    productosEncarrito = JSON.parse(productosEncarritoLS);
    actualizarNumerito();
} else {
    productosEncarrito = [] ;
}

function agregarAlcarrito(e) {

    tostify({
        text: "producto agregado",
        duration: 3000,
        close: true,
        gravity: "top",
        position: "right",
        stopOfocus: true,
        style: {
            background: "linear-gradient(to right, #4b33a8, #785ce9",
            borderRadius: "2rem",
            textTransform: "uppercase",
            fontSize: ".72rem"
        },
        offeset: {
            x: "1.5rem",
            y: "1.5rem"
        },
        onClick: function(){}
    }).showToast();

    const idBoton = e. currentTarget.id;
    const productoAgregado = productos.find(producto => producto.id === idBoton);

    if(productosEncarrito.some(producto => producto.id === idBoton )) {
        const index = productosEncarrito.findindex(producto => producto.id === idBoton);
        productosEncarrito[index].cantidad++;
    } else {
        productoAgregado.cantidad = 1;
        productosEncarrito.push(productoAgregado);
    }

    actualizarNumerito();

    localStorage.setItem("productos-en-carrito", Json.stringify(productosEncarrito))
}

function actualizarNumerito() {
    let nuevoNumerito = productosEncarrito.reduce ((acc, producto)=> acc + producto.cantidad, o);
    numerito.innerText = nuevoNumerito
}

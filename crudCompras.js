const formularioRegistro = document.getElementById('signupForm');

document.addEventListener('DOMContentLoaded', mostrarTabla);

formularioRegistro.addEventListener('submit', (e) => {
    e.preventDefault();

    const producto = document.getElementById('producto').value;
    const cantidad = document.getElementById('cantidad').value;
    const precio = document.getElementById('precio').value;
    const fecha = document.getElementById('fecha').value;
    const usuario = document.getElementById('usuario').value;

    const Mandados = JSON.parse(localStorage.getItem('mandados')) || [];

    Mandados.push({ 
        producto: producto, 
        cantidad: cantidad, 
        precio: precio, 
        fecha: fecha, 
        usuario: usuario,
        completado: false 
    });

    localStorage.setItem('mandados', JSON.stringify(Mandados));

    alert('Mandado registrado con éxito');

    document.getElementById('producto').value = "";
    document.getElementById('cantidad').value = "";
    document.getElementById('precio').value = "";
    document.getElementById('fecha').value = "";
    document.getElementById('usuario').value = "";

    mostrarTabla();
});

function mostrarTabla() {
    const Mandados = JSON.parse(localStorage.getItem('mandados')) || [];
    let html = "";

    Mandados.forEach(function (mandado, index) {
        let claseFila = mandado.completado ? 'tachado' : '';
        let textoBoton = mandado.completado ? 'Deshacer' : '✔ Listo';

        html += `
            <tr class="${claseFila}">
                <th scope="row">${index + 1}</th>
                <td>${mandado.producto}</td>
                <td>${mandado.cantidad}</td>
                <td>${mandado.precio}</td>
                <td>${mandado.fecha}</td>
                <td>${mandado.usuario}</td>
                <td><button class="btnCheck" onclick="tacharMandado(${index})">${textoBoton}</button></td>
                <td><button class="btnActualizar" onclick="actualizarMandado(${index})">Actualizar</button></td>
                <td><button onclick="eliminarMandado(${index})" class="btnEliminar">Eliminar</button></td>
            </tr>`;
    });

    document.getElementById('tbody').innerHTML = html;
}

window.tacharMandado = function(index) {
    const Mandados = JSON.parse(localStorage.getItem('mandados')) || [];
    
    Mandados[index].completado = !Mandados[index].completado;
    
    localStorage.setItem('mandados', JSON.stringify(Mandados));
    mostrarTabla();
};

window.actualizarMandado = function (index) {
    const btnActualizar = document.getElementById('btnActualizar');
    const btnGuardar = document.getElementById('btnGuardar');

    btnActualizar.style.display = 'block';
    btnGuardar.style.display = 'none';

    const Mandados = JSON.parse(localStorage.getItem('mandados')) || [];

    document.getElementById('producto').value = Mandados[index].producto;
    document.getElementById('cantidad').value = Mandados[index].cantidad;
    document.getElementById('precio').value = Mandados[index].precio;
    document.getElementById('fecha').value = Mandados[index].fecha;
    document.getElementById('usuario').value = Mandados[index].usuario;

    btnActualizar.onclick = function () {
        Mandados[index].producto = document.getElementById('producto').value;
        Mandados[index].cantidad = document.getElementById('cantidad').value;
        Mandados[index].precio = document.getElementById('precio').value;
        Mandados[index].fecha = document.getElementById('fecha').value;
        Mandados[index].usuario = document.getElementById('usuario').value;

        localStorage.setItem('mandados', JSON.stringify(Mandados));

        document.getElementById('producto').value = "";
        document.getElementById('cantidad').value = "";
        document.getElementById('precio').value = "";
        document.getElementById('fecha').value = "";
        document.getElementById('usuario').value = "";

        btnActualizar.style.display = 'none';
        btnGuardar.style.display = 'block';

        mostrarTabla();
    };
};

window.eliminarMandado = function (index) {
    const Mandados = JSON.parse(localStorage.getItem('mandados')) || [];
    Mandados.splice(index, 1);
    localStorage.setItem('mandados', JSON.stringify(Mandados));
    mostrarTabla();
};
const API = "/api/personas";
const form = document.getElementById("form");
const tabla = document.getElementById("tabla");
const nombre = document.getElementById("nombre");
const edad = document.getElementById("edad");
const correo = document.getElementById("correo");
const idInput = document.getElementById("id");

async function cargar() {
  const res = await fetch(API);
  const datos = await res.json();
  tabla.innerHTML = "";
  datos.forEach(p => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.id}</td>
      <td>${p.nombre}</td>
      <td>${p.edad}</td>
      <td>${p.correo}</td>
      <td>
        <button onclick="editar(${p.id})">Editar</button>
        <button onclick="eliminar(${p.id})">Eliminar</button>
      </td>`;
    tabla.appendChild(tr);
  });
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const persona = { nombre: nombre.value, edad: edad.value, correo: correo.value };
  if (idInput.value) {
    await fetch(`${API}/${idInput.value}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(persona) });
  } else {
    await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(persona) });
  }
  form.reset();
  idInput.value = "";
  cargar();
});

async function editar(id) {
  const res = await fetch(`${API}/${id}`);
  const p = await res.json();
  idInput.value = p.id;
  nombre.value = p.nombre;
  edad.value = p.edad;
  correo.value = p.correo;
}

async function eliminar(id) {
  if (confirm("¿Eliminar registro?")) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    cargar();
  }
}

cargar();

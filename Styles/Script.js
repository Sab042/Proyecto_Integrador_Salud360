const formPaciente = document.getElementById("formPaciente");
const mensajePaciente = document.getElementById("mensajePaciente");

const formCita = document.getElementById("formCita");
const mensajeCita = document.getElementById("mensajeCita");

formPaciente.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nombre = document.getElementById("nombrePaciente").value;
    const documento = document.getElementById("documentoPaciente").value;
    const correo = document.getElementById("correoPaciente").value;

    if (nombre === "" || documento === "" || correo === "") {
        mensajePaciente.textContent = "Error: todos los campos obligatorios deben completarse.";
        mensajePaciente.style.color = "red";
    } else {
        mensajePaciente.textContent = "Paciente registrado correctamente.";
        mensajePaciente.style.color = "green";
    }
});

formCita.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const idPaciente = document.getElementById("idPaciente").value;
    const idProfesional = document.getElementById("idProfesional").value;
    const fecha = document.getElementById("fechaCita").value;
    const hora = document.getElementById("horaCita").value;

    if (idPaciente === "" || idProfesional === "" || fecha === "" || hora === "") {
        mensajeCita.textContent = "Error: debe completar todos los datos de la cita.";
        mensajeCita.style.color = "red";
    } else {
        mensajeCita.textContent = "Cita registrada correctamente.";
        mensajeCita.style.color = "green";
    }
});
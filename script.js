document.addEventListener('DOMContentLoaded', () => {
const botonSi = document.getElementById('botonSi');
const botonNo = document.getElementById('botonNo');
const pregunta = document.getElementById('pregunta');
const botonesDiv = document.querySelector('.botones');

botonSi.addEventListener('click', () => {
    pregunta.textContent = 'Eres importante para mí ❤️';
    botonesDiv.innerHTML = ''; // Elimina los botones
});

botonNo.addEventListener('click', () => {
    pregunta.textContent = 'Aunque digas que no, igual quiero que sepas que eres importante para mí 🥰';
    botonesDiv.innerHTML = ''; // Elimina los botones
});
});
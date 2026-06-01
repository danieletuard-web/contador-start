const dataEvento = new Date('December 31, 2026 23:59:59').getTime();

function atualizarContador() {
    const agora = new Date().getTime();
    const diferenca = dataEvento - agora;

    if (diferenca < 0) {
        document.querySelector('h1').innerText = "O Grande Evento Chegou!";
        return;
    }

    const msPorSegundo = 1000;
    const msPorMinuto = msPorSegundo * 60;
    const msPorHora = msPorMinuto * 60;
    const msPorDia = msPorHora * 24;

    const dias = Math.floor(diferenca / msPorDia);
    const horas = Math.floor((diferenca % msPorDia) / msPorHora);
    const minutos = Math.floor((diferenca % msPorHora) / msPorMinuto);
    const segundos = Math.floor((diferenca % msPorMinuto) / msPorSegundo);

    document.getElementById('dias').innerText = formatarNumero(dias);
    document.getElementById('horas').innerText = formatarNumero(horas);
    document.getElementById('minutos').innerText = formatarNumero(minutos);
    document.getElementById('segundos').innerText = formatarNumero(segundos);
}

function formatarNumero(numero) {
    return numero < 10 ? `0${numero}` : numero;
}

setInterval(atualizarContador, 1000);
atualizarContador();

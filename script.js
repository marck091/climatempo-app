// ======================================
// ELEMENTOS HTML
// ======================================

const formulario = document.getElementById("formPesquisa");
const campoCidade = document.getElementById("cidade");
const nomeCidade = document.getElementById("nomeCidade");
const temperatura = document.getElementById("temperatura");
const sensacao = document.getElementById("sensacao");
const umidade = document.getElementById("umidade");
const vento = document.getElementById("vento");
const descricao = document.getElementById("descricao");
const iconeClima = document.getElementById("iconeClima");
const mensagem = document.getElementById("mensagem");
const botaoTema = document.getElementById("btnTema");

// ======================================
// TESTE SEM CHAVE DE API (DADOS MOCK)
// ======================================

async function buscarClima(cidade) {
    mensagem.textContent = "Carregando dados de teste...";

    // Simula uma resposta da API
    const dadosMock = {
        name: cidade,
        sys: { country: "BR" },
        main: { temp: 31, feels_like: 35, humidity: 78 },
        wind: { speed: 3.5 }, // m/s -> ~12.6 km/h
        weather: [{ description: "parcialmente nublado", icon: "02d" }]
    };

    nomeCidade.textContent = `${dadosMock.name}, ${dadosMock.sys.country}`;
    temperatura.textContent = `${Math.round(dadosMock.main.temp)} °C`;
    sensacao.textContent = `Sensação térmica: ${Math.round(dadosMock.main.feels_like)} °C`;
    umidade.textContent = `${dadosMock.main.humidity}%`;
    vento.textContent = `${(dadosMock.wind.speed * 3.6).toFixed(1)} km/h`;
    descricao.textContent = dadosMock.weather[0].description;

    iconeClima.src = `https://openweathermap.org/img/wn/${dadosMock.weather[0].icon}@2x.png`;
    iconeClima.alt = dadosMock.weather[0].description;

    mensagem.textContent = "";
}

// ======================================
// EVENTO DO FORMULÁRIO
// ======================================

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const cidade = campoCidade.value.trim();
    if (cidade === "") {
        mensagem.textContent = "Digite o nome de uma cidade.";
        return;
    }

    buscarClima(cidade);
});

// ======================================
// ALTERNAR LIGHT MODE E DARK MODE
// ======================================

function atualizarTema() {
    const temaEscuro = document.body.classList.contains("dark");
    botaoTema.textContent = temaEscuro ? "☀️ Modo claro" : "🌙 Modo escuro";
}

botaoTema.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const temaAtual = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("tema", temaAtual);
    atualizarTema();
});

// ======================================
// CARREGAR TEMA SALVO
// ======================================

const temaSalvo = localStorage.getItem("tema");
if (temaSalvo === "dark") {
    document.body.classList.add("dark");
}

atualizarTema();
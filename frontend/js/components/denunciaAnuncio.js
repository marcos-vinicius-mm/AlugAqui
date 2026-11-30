import { obterUsuario } from "../auth/auth.js";
import { MOTIVOS_DENUNCIA, LIMITE_DESCRICAO, denunciarAnuncio } from "../services/denunciaService.js";

const secao = document.getElementById("denuncia-anuncio");
const btnAbrir = document.getElementById("btn-denunciar");
const avisoLogin = document.getElementById("aviso-login-denuncia");
const avisoEnviada = document.getElementById("aviso-denuncia-enviada");
const modalEl = document.getElementById("modal-denuncia");
const form = document.getElementById("form-denuncia");
const listaMotivos = document.getElementById("motivos-denuncia");
const campoDescricao = document.getElementById("descricao-denuncia");
const contador = document.getElementById("contador-denuncia");
const msg = document.getElementById("msg-denuncia");
const btnEnviar = document.getElementById("btn-enviar-denuncia");

const usuarioLogado = obterUsuario();
let anuncioId = null;
let modal = null;

function montarMotivos() {
    listaMotivos.replaceChildren();

    MOTIVOS_DENUNCIA.forEach((m, i) => {
        const bloco = document.createElement("div");
        bloco.className = "form-check motivo-denuncia";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.className = "form-check-input";
        radio.name = "motivo";
        radio.id = `motivo-${m.valor}`;
        radio.value = m.valor;
        radio.required = true;

        const rotulo = document.createElement("label");
        rotulo.className = "form-check-label";
        rotulo.htmlFor = radio.id;
        rotulo.textContent = m.rotulo;

        const dica = document.createElement("small");
        dica.className = "d-block text-muted";
        dica.textContent = m.dica;
        rotulo.appendChild(dica);

        bloco.append(radio, rotulo);
        listaMotivos.appendChild(bloco);
    });
}

function mostrarMensagem(texto, erro = true) {
    msg.textContent = texto;
    msg.classList.toggle("erro", erro);
    msg.hidden = !texto;
}

function atualizarContador() {
    contador.textContent = `${campoDescricao.value.length}/${LIMITE_DESCRICAO}`;
}

function motivoEscolhido() {
    return form.querySelector('input[name="motivo"]:checked')?.value || "";
}

function abrirModal() {
    form.reset();
    mostrarMensagem("");
    atualizarContador();
    modal.show();
}

async function enviar(evento) {
    evento.preventDefault();
    mostrarMensagem("");

    const motivo = motivoEscolhido();
    const descricao = campoDescricao.value.trim();

    if (!motivo) return mostrarMensagem("Escolha o motivo da denúncia.");
    if (motivo === "outro" && !descricao) {
        campoDescricao.focus();
        return mostrarMensagem('Descreva o problema quando o motivo for "Outro".');
    }

    btnEnviar.disabled = true;
    try {
        await denunciarAnuncio(anuncioId, motivo, descricao);
        modal.hide();
        btnAbrir.hidden = true;
        avisoEnviada.hidden = false;
    } catch (erro) {
        mostrarMensagem(erro.message || "Não foi possível enviar a denúncia.");
    } finally {
        btnEnviar.disabled = false;
    }
}

// Chamada por detalhes.js depois de carregar o anúncio.
export function prepararDenuncia(anuncio) {
    anuncioId = anuncio.documentId;
    secao.hidden = false;
    btnAbrir.hidden = true;
    avisoLogin.hidden = true;
    avisoEnviada.hidden = true;

    if (!usuarioLogado) {
        avisoLogin.hidden = false;
        return;
    }

    // o dono do anúncio não denuncia o próprio anúncio
    if (anuncio.usuario?.id === usuarioLogado.id) {
        secao.hidden = true;
        return;
    }

    montarMotivos();
    modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
    btnAbrir.hidden = false;
}

btnAbrir.addEventListener("click", abrirModal);
form.addEventListener("submit", enviar);
campoDescricao.addEventListener("input", atualizarContador);

import { urlMidia } from "../api/api.js";
import { obterUsuario } from "../auth/auth.js";
import { alternarFavorito, estaFavorito } from "../favoritos.js";

function criar(tag, classes, texto) {
    const elementos = document.createElement(tag);
    elementos.className = classes;
    if (texto !== undefined) elementos.textContent = texto;
    return elementos;
}

function botaoFavorito(anuncio) {
    const usuario = obterUsuario();
    if (!usuario) return null;

    const btn = criar("button", "fav-anuncio");
    btn.type = "button";

    const atualizar = () => {
        const marcado = estaFavorito(anuncio.documentId);
        btn.classList.toggle("ativo", marcado);
        btn.setAttribute("aria-pressed", marcado ? "true" : "false");
        btn.setAttribute(
            "aria-label",
            marcado ? "Remover dos favoritos" : "Salvar nos favoritos"
        );
        btn.replaceChildren();
        const icone = document.createElement("i");
        icone.className = marcado ? "bi bi-heart-fill" : "bi bi-heart";
        icone.setAttribute("aria-hidden", "true");
        btn.appendChild(icone);
    };

    btn.addEventListener("click", async (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
            await alternarFavorito(anuncio);
            atualizar();
        } catch (erro) {
            alert(erro.message || "Não foi possível atualizar o favorito.");
        }
    });

    atualizar();
    return btn;
}

export function criarCardAnuncio(anuncio) {
    const item = document.createElement("li");
    const card = criar("article", "card anuncio");

    const capa = criar("div", "anuncio-capa");
    const img = criar("img", "card-img-top");
    img.src = anuncio.imagens?.[0] ? urlMidia(anuncio.imagens[0]) : "assets/sem-foto.jpg";
    img.alt = anuncio.titulo;
    capa.appendChild(img);
    const fav = botaoFavorito(anuncio);
    if (fav) capa.appendChild(fav);

    const corpo = criar("div", "card-body");
    const titulo = criar("h3", "card-title", anuncio.titulo);
    const texto = criar("p", "card-text", anuncio.descricao || "");

    const preco = criar("p", "anuncio-preco", `R$ ${Number(anuncio.preco).toLocaleString("pt-BR")} `);
    preco.appendChild(criar("span", "", "/mês"));

    const link = criar("a", "btn-detalhes", "Ver detalhes");
    link.href = `detalhes.html?id=${encodeURIComponent(anuncio.documentId)}`;

    corpo.append(titulo, texto, preco, link);
    card.append(capa, corpo);
    item.append(card);

    return item;

}
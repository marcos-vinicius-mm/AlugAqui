import { criarFavorito, excluirFavorito, listarFavoritos } from "./services/favoritoService.js";

let idsAnuncios = new Set();
let porAnuncio = new Map();

export { listarFavoritos };

export function estaFavorito(anuncioId) {
    return idsAnuncios.has(String(anuncioId));
}

export async function carregarMapaFavoritos() {
    idsAnuncios.clear();
    porAnuncio.clear();
    const lista = await listarFavoritos();
    for (const fav of lista) {
        const aid = fav.anuncio?.documentId;
        if (!aid) continue;
        const chave = String(aid);
        idsAnuncios.add(chave);
        porAnuncio.set(chave, fav.documentId);
    }
    return lista;
}

export async function alternarFavorito(anuncio) {
    const chave = String(anuncio.documentId);
    if (estaFavorito(chave)) {
        await excluirFavorito(porAnuncio.get(chave));
        idsAnuncios.delete(chave);
        porAnuncio.delete(chave);
        return false;
    }
    const criado = await criarFavorito(anuncio.documentId);
    idsAnuncios.add(chave);
    porAnuncio.set(chave, criado.documentId);
    return true;
}

export async function removerFavoritoPorAnuncio(anuncioId) {
    const chave = String(anuncioId);
    const favId = porAnuncio.get(chave);
    if (!favId) return;
    await excluirFavorito(favId);
    idsAnuncios.delete(chave);
    porAnuncio.delete(chave);
}
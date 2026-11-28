import { urlMidia } from "./api/api.js";

function chave(idUsuario) {
    return `favoritos_${idUsuario}`;
}

export function obterFavoritos(idUsuario) {
    try {
        const lista = JSON.parse(localStorage.getItem(chave(idUsuario)));
        return Array.isArray(lista) ? lista : [];
    } catch {
        return [];
    }
}

function salvar(idUsuario, lista) {
    try {
        localStorage.setItem(chave(idUsuario), JSON.stringify(lista));
    } catch {}
}

export function estaFavorito(idUsuario, anuncioId) {
    return obterFavoritos(idUsuario).some((f) => String(f.id) === String(anuncioId));
}

export function resumoParaFavorito(anuncio) {
    return {
        id: anuncio.documentId,
        titulo: anuncio.titulo,
        preco: anuncio.preco,
        bairro: anuncio.imovel?.bairro || "",
        imagem: anuncio.imagens?.[0] ? urlMidia(anuncio.imagens[0]) : "",
    };
}

export function alternarFavorito(idUsuario, anuncio) {
    const id = anuncio.documentId;
    const lista = obterFavoritos(idUsuario);
    const pos = lista.findIndex((f) => String(f.id) === String(id));

    if (pos >= 0) {
        lista.splice(pos, 1);
        salvar(idUsuario, lista);
        return false;
    }

    lista.push(resumoParaFavorito(anuncio));
    salvar(idUsuario, lista);
    return true;
}

export function removerFavorito(idUsuario, anuncioId) {
    salvar(
        idUsuario,
        obterFavoritos(idUsuario).filter((f) => String(f.id) !== String(anuncioId))
    );
}
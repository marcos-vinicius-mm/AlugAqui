import { request } from "../api/api.js";

export async function listarFavoritos() {
    const res = await request("/favoritos?pagination[pageSize]=100");
    return res.data || [];
}

export async function criarFavorito(anuncioDocumentId) {
    const res = await request("/favoritos", {
        method: "POST",
        body: { data: { anuncio: anuncioDocumentId } },
    });
    return res.data;
}

export async function excluirFavorito(favoritoDocumentId) {
    await request(`/favoritos/${favoritoDocumentId}`, { method: "DELETE" });
}
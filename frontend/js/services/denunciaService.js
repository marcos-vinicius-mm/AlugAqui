import { request } from "../api/api.js";

// Mesmos valores do campo "motivo" da entidade Denúncia no Strapi.
export const MOTIVOS_DENUNCIA = [
    { valor: "golpe_fraude", rotulo: "Suspeita de golpe ou fraude", dica: "Pedem dinheiro adiantado, preço muito abaixo do mercado, não deixam ver o imóvel." },
    { valor: "informacao_falsa", rotulo: "Informação falsa", dica: "Fotos, preço, endereço ou características que não correspondem ao imóvel." },
    { valor: "conteudo_inadequado", rotulo: "Conteúdo inadequado", dica: "Texto ou imagens ofensivos ou impróprios." },
    { valor: "spam", rotulo: "Spam", dica: "Anúncio repetido ou sem relação com aluguel de imóveis." },
    { valor: "outro", rotulo: "Outro", dica: "Explique o problema no campo abaixo." },
];

export const LIMITE_DESCRICAO = 500;

export async function denunciarAnuncio(anuncioId, motivo, descricao) {
    const data = { anuncio: anuncioId, motivo };
    if (descricao) data.descricao = descricao;

    const res = await request("/denuncias", { method: "POST", body: { data } });
    return res.data;
}

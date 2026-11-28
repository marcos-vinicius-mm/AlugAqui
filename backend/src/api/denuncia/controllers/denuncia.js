'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

const UID = 'api::denuncia.denuncia';
const UID_ANUNCIO = 'api::anuncio.anuncio';

// Motivos aceitos = valores da enumeração "motivo" do schema da denúncia
const MOTIVOS = Object.values(
  require('../content-types/denuncia/schema.json').attributes.motivo.enum
);

const LIMITE_DESCRICAO = 500;

module.exports = createCoreController(UID, ({ strapi }) => ({
  // Qualquer usuário logado denuncia um anúncio (listar e julgar denúncias é só do administrador).
  // O denunciante vem sempre do token, nunca do corpo da requisição.
  async create(ctx) {
    const usuario = ctx.state.user;
    if (!usuario) return ctx.unauthorized('É preciso estar logado para denunciar.');

    const { data } = ctx.request.body || {};
    const motivo = String(data?.motivo || '');
    const descricao = String(data?.descricao || '').trim();
    const anuncioId = String(data?.anuncio || '');

    if (!anuncioId) return ctx.badRequest('Informe o anúncio denunciado.');
    if (!MOTIVOS.includes(motivo)) return ctx.badRequest('Escolha um motivo válido para a denúncia.');
    if (motivo === 'outro' && !descricao) {
      return ctx.badRequest('Descreva o problema quando o motivo for "Outro".');
    }
    if (descricao.length > LIMITE_DESCRICAO) {
      return ctx.badRequest(`A descrição pode ter no máximo ${LIMITE_DESCRICAO} caracteres.`);
    }

    const anuncio = await strapi.documents(UID_ANUNCIO).findOne({
      documentId: anuncioId,
      populate: { usuario: { fields: ['id'] } },
    });
    if (!anuncio) return ctx.notFound('Anúncio não encontrado.');

    if (anuncio.usuario?.id === usuario.id) {
      return ctx.badRequest('Você não pode denunciar o seu próprio anúncio.');
    }

    // uma denúncia pendente por usuário e anúncio: evita repetir a mesma denúncia
    const jaDenunciou = await strapi.documents(UID).count({
      filters: {
        status_denuncia: 'pendente',
        denunciante: { id: usuario.id },
        anuncio: { documentId: anuncioId },
      },
      status: 'published',
    });
    if (jaDenunciou > 0) {
      return ctx.badRequest('Você já denunciou este anúncio. Nossa equipe vai analisar.');
    }

    // publicada de imediato: o painel do administrador lista só as publicadas
    const denuncia = await strapi.documents(UID).create({
      data: {
        motivo,
        descricao: descricao || null,
        status_denuncia: 'pendente',
        denunciante: usuario.documentId,
        anuncio: anuncioId,
      },
      status: 'published',
    });

    return this.transformResponse({ documentId: denuncia.documentId, motivo: denuncia.motivo });
  },
}));

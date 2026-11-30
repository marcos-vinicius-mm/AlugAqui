'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

const UID = 'api::favorito.favorito';
const UID_ANUNCIO = 'api::anuncio.anuncio';

module.exports = createCoreController(UID, ({ strapi }) => ({
  async find(ctx) {
    const usuario = ctx.state.user;
    if (!usuario) return ctx.unauthorized('É preciso estar logado para ver favoritos.');

    const documentos = await strapi.documents(UID).findMany({
      filters: { usuario: { id: usuario.id } },
      populate: {
        anuncio: {
          populate: ['imovel', 'imagens'],
        },
      },
      status: 'published',
      sort: 'createdAt:desc',
    });

    const lista = documentos.map((doc) => ({
      documentId: doc.documentId,
      createdAt: doc.createdAt,
      anuncio: doc.anuncio,
    }));

    return this.transformResponse(lista);
  },

  async create(ctx) {
    const usuario = ctx.state.user;
    if (!usuario) return ctx.unauthorized('É preciso estar logado para favoritar.');

    const anuncioId = String(ctx.request.body?.data?.anuncio || '');
    if (!anuncioId) return ctx.badRequest('Informe o anúncio.');

    const anuncio = await strapi.documents(UID_ANUNCIO).findOne({
      documentId: anuncioId,
      status: 'published',
    });
    if (!anuncio) return ctx.notFound('Anúncio não encontrado.');

    const repetido = await strapi.documents(UID).count({
      filters: {
        usuario: { id: usuario.id },
        anuncio: { documentId: anuncioId },
      },
      status: 'published',
    });
    if (repetido > 0) return ctx.badRequest('Este anúncio já está nos seus favoritos.');

    const favorito = await strapi.documents(UID).create({
      data: {
        usuario: usuario.documentId,
        anuncio: anuncioId,
      },
      status: 'published',
      populate: {
        anuncio: {
          populate: ['imovel', 'imagens'],
        },
      },
    });

    return this.transformResponse(favorito);
  },

  async delete(ctx) {
    const usuario = ctx.state.user;
    if (!usuario) return ctx.unauthorized('É preciso estar logado.');

    const docId = ctx.params.id;
    const favorito = await strapi.documents(UID).findOne({
      documentId: docId,
      populate: { usuario: { fields: ['id'] } },
    });
    if (!favorito) return ctx.notFound();
    if (favorito.usuario?.id !== usuario.id) {
      return ctx.forbidden('Você só pode remover os seus favoritos.');
    }

    await strapi.documents(UID).delete({ documentId: docId });
    return this.transformResponse(favorito);
  },
}));
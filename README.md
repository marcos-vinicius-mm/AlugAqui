# :checkered_flag: AlugAqui

O AlugAqui é uma plataforma gratuita para divulgar e buscar imóveis para aluguel, no estilo de um marketplace ou fórum. Qualquer pessoa pode ver, buscar e filtrar anúncios por localização, preço e tipo de imóvel. Quem cria uma conta publica e gerencia os próprios anúncios, comenta nos anúncios de outras pessoas e denuncia anúncios suspeitos (golpe, informação falsa, spam). Administradores moderam anúncios, comentários, denúncias e usuários. A plataforma não realiza nenhuma transação comercial: ela só aproxima quem tem um imóvel de quem procura.

O público-alvo são estudantes e moradores de cidades universitárias, comerciantes em busca de espaço para o negócio e proprietários ou pessoas que divulgam oportunidades de aluguel.

> A proposta do projeto está em [`PROPOSTA.md`](PROPOSTA.md) e a documentação de entrega final em [`ENTREGA.md`](ENTREGA.md).

## :people_holding_hands: Quem pode fazer o quê

| Perfil | O que pode fazer |
|---|---|
| Visitante (sem login) | Ver, buscar e filtrar anúncios e abrir os detalhes de um anúncio |
| Usuário logado | Tudo do visitante, mais: falar com o anunciante pelo WhatsApp, publicar, editar e remover os próprios anúncios, comentar e responder, denunciar anúncios de outros usuários, gerenciar o perfil em Minha Conta (que também tem a aba de favoritos) |
| Administrador | Tudo do usuário logado, mais: ocultar ou remover anúncios e comentários, julgar denúncias e suspender ou ativar usuários, pelo painel `admin.html` |

## :desktop_computer: Tecnologias

- **Backend:** [Strapi](https://strapi.io) 5.61 (API REST, usuários e permissões) com banco SQLite. Requer Node.js 22 ou superior.
- **Frontend:** HTML, CSS e JavaScript puro (módulos ES), com [Bootstrap](https://getbootstrap.com) 5.3 e Bootstrap Icons.

## :spiral_calendar: Estrutura

```
backend/    API Strapi: entidades Usuário, Imóvel, Anúncio, Comentário, Denúncia e Favorito
  src/api/                    uma pasta por entidade (schema, controller, rotas, serviço)
  src/extensions/             extensão de usuários (campos telefone e cidade, PUT /users/me)
  src/index.js                libera as permissões de cada perfil ao iniciar
frontend/   páginas HTML e scripts
  index.html                  busca e lista de anúncios
  detalhes.html               detalhes, comentários e denúncia
  novo-anuncio.html           criar e editar anúncio
  meus-anuncios.html          listagem dos anúncios do usuário logado
  MinhaConta.html             abas de meus anúncios, favoritos e perfil
  login.html, cadastro.html   acesso
  admin.html                  painel de moderação
```

## :computer: Como executar

Os passos completos e as credenciais de teste estão em [`ENTREGA.md`](ENTREGA.md). Em resumo (Node.js 22+, npm e Python 3):

1. **Backend.** Em `backend/`, copie `.env.example` para `.env`, substitua os valores `toBeModified` / `tobemodified` por strings aleatórias e rode:

   ```
   npm install
   npm run develop
   ```

   A API sobe em `http://localhost:1337`.

2. **Frontend.** Na pasta `frontend/`, use `python3 -m http.server 5500` ou o Live Server na porta **5500** e abra `http://localhost:5500/index.html`. O backend precisa estar rodando.

O perfil de administrador é o perfil com tipo `admin` em Users & Permissions. Para tornar alguém administrador, altere o perfil do usuário no painel do Strapi (`http://localhost:1337/admin`).

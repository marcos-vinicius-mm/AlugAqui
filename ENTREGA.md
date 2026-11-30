# :package: Entrega Final

## :computer: Como executar o projeto

**Pré-requisitos:** Node.js 22+, npm e Python 3 instalados.

**1. Backend**

```bash
cd backend
cp .env.example .env
```

Edite o `.env` e substitua os valores `toBeModified` por strings aleatórias (uma para cada chave).

```bash
npm install
npm run develop
```

Aguarde o Strapi subir em **http://localhost:1337**.

**2. Frontend** (em outro terminal)

```bash
cd frontend
python3 -m http.server 5500
```

Abra **http://localhost:5500/index.html**.

O backend precisa estar rodando ao usar o site. A API do front aponta para `http://localhost:1337/api`.

Alternativa: abra frontend/ com o Live Server do VS Code na porta 5500 e acesse http://localhost:5500/index.html

---

## :key: Credenciais de acesso para teste

Login por e-mail e senha (Strapi Users & Permissions). Na tela de login dá para preencher as contas abaixo com um clique.

| Papel         | E-mail              | Senha      |
| ------------- | ------------------- | ---------- |
| Usuário       | `usuario@teste.com` | `123456`   |
| Administrador | `admin@teste.com`   | `admin123` |

Sem login: acesse a home e navegue pelos anúncios publicados.

---

## :robot: Uso de ferramentas de Inteligência Artificial

Durante o desenvolvimento do projeto, foram utilizadas ferramentas de Inteligência Artificial, como ChatGPT e Cursor, para auxiliar em diferentes etapas. Elas foram utilizadas como apoio na escrita e revisão de códigos, identificação e correção de erros, esclarecimento de dúvidas técnicas e compreensão de funcionalidades. As sugestões geradas foram analisadas pela equipe e adaptadas conforme as necessidades do projeto.

---

## :construction: Maiores dificuldades encontradas

Uma das principais dificuldades foi organizar o desenvolvimento entre os integrantes da equipe, garantindo que as diferentes partes do sistema funcionassem em conjunto. A divisão das tarefas exigiu comunicação constante para evitar conflitos e manter um padrão na implementação.

Também houve desafios durante a integração entre o front-end e o back-end, principalmente na comunicação com a API, na autenticação de usuários e na configuração das permissões de acesso. Além disso, algumas funcionalidades exigiram ajustes ao longo do desenvolvimento para se adequar à estrutura do projeto e funcionar corretamente em conjunto com as demais.

---

## :warning: Limitações conhecidas

- O AlugAqui não realiza pagamentos. A plataforma permite divulgar imóveis e facilita o contato entre interessados e anunciantes, por exemplo, pelo WhatsApp.
- O sistema de denúncias é voltado principalmente para anúncios. A moderação de comentários depende das funcionalidades disponíveis atualmente no painel administrativo.
- O projeto não contempla a implantação em produção. Configurações de banco de dados, domínio e HTTPS ficam fora do escopo desenvolvido na disciplina.

---

## :desktop_computer: Tecnologias e bibliotecas utilizadas

| Camada | Tecnologia |
|--------|------------|
| Back-end | Node.js 22, Strapi 5.61 e SQLite |
| Autenticação e API | Users & Permissions, REST e upload de imagens |
| Front-end | HTML, CSS e JavaScript (módulos ES) |
| Interface | Bootstrap 5.3, Bootstrap Icons e Google Fonts (Nunito e Poppins) |
| Versionamento | Git e GitHub |

**Modelo de dados (Strapi):** o sistema possui entidades para usuários (com telefone e cidade), imóveis, anúncios, comentários, denúncias e favoritos. As imagens são armazenadas e vinculadas aos respectivos anúncios.
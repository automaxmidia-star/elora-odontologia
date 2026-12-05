# Publicação da ÉLORA Odontologia

Esta pasta contém a aplicação completa do site. Não é necessário copiar arquivos para outro projeto.

## Publicar na Netlify (recomendado para este endereço)

O projeto usa Next.js 15 com App Router. A Netlify oferece suporte nativo ao Next.js moderno e configura o adaptador/runtime automaticamente quando o projeto é conectado a um repositório Git.

1. Envie o **conteúdo da pasta do projeto** para o repositório GitHub (a pasta que contém `package.json`, `app/`, `components/` e `public/`). Não envie o ZIP como se fosse o site pronto.
2. Na Netlify, conecte o repositório GitHub existente ou importe-o como um novo projeto.
3. Confirme a pasta-base como a raiz do projeto, onde está o `package.json`.
4. Configuração de build: `npm run build`. A pasta de publicação sugerida para Next.js é `.next`; a Netlify deve detectar e configurar o runtime do Next automaticamente.
5. Em variáveis de ambiente, defina `NEXT_PUBLIC_SITE_URL` como `https://eloraodontologia.netlify.app` (ou o domínio final que for aprovado).
6. Salve e execute um novo deploy. Mudanças em variáveis de ambiente só aparecem após um novo build/deploy.

Não crie uma regra genérica `/* /index.html 200` para este projeto Next.js com runtime, pois ela pode interferir nas rotas renderizadas pelo servidor.

A configuração `netlify.toml` incluída registra o comando de build e a pasta `.next`. Não adicionamos uma versão fixa do plugin da Netlify: a plataforma administra o runtime recomendado para Next.js 13.5 ou superior.

## Opção alternativa: Vercel

1. Extraia esta pasta no computador.
2. Crie um repositório Git e envie **o conteúdo desta pasta** para ele (a pasta que contém `package.json`, `app/` e `public/`).
3. Entre em https://vercel.com, escolha **Add New → Project** e importe o repositório.
4. A Vercel identifica Next.js automaticamente. Confira:
   - Framework: Next.js
   - Install command: `npm install`
   - Build command: `npm run build`
5. Em **Environment Variables**, adicione `NEXT_PUBLIC_SITE_URL` com a URL final, por exemplo `https://www.seudominio.com.br`.
6. Clique em **Deploy**. Depois, conecte seu domínio em **Settings → Domains** e siga as instruções de DNS da Vercel.

## Executar no computador

É necessário ter Node.js 20.9 ou superior instalado.

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Para testar a versão de produção:

```bash
npm run build
npm run start
```

## Outra hospedagem compatível com Next.js

Use Node.js 20.9 ou superior, instale as dependências com `npm install`, execute `npm run build` e inicie com `npm run start`. Configure `NEXT_PUBLIC_SITE_URL` com o domínio definitivo.

## Antes de tornar o site público

Este projeto ainda é um **conceito demonstrativo**. Antes de anunciar como clínica real:

- substituir os textos de demonstração pela apresentação aprovada da clínica;
- confirmar quais especialidades são oferecidas e remover as demais;
- inserir endereço, telefone, WhatsApp, e-mail e horários verdadeiros;
- inserir nomes, registros profissionais e fotos autorizadas da equipe;
- substituir a página de privacidade por política revisada para a operação real;
- configurar canal real de atendimento. Atualmente não existe formulário conectado, CRM ou envio de mensagens;
- confirmar domínio e configurar `NEXT_PUBLIC_SITE_URL`;
- revisar todas as informações clínicas com profissional responsável.

Não há avaliações, depoimentos, certificações, preços ou resultados inventados neste projeto. As páginas de especialidades são conteúdo conceitual e não devem ser interpretadas como confirmação de serviços disponíveis.

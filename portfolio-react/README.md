# Portfólio · Rodrigo Arcanjo

Portfólio de desenvolvedor full stack feito em React, TypeScript e Vite.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

## Editar o conteúdo

Todo o texto fica em `src/data.ts`. Os campos ainda sem dado estão como `{ fill: 'Preencher: ...' }`. Eles aparecem com borda rosa no `npm run dev` e ficam escondidos no site publicado. Troque cada um pelo texto final, entre aspas, quando tiver o dado.

A foto fica em `public/rodrigo.jpg`. Para trocar, substitua o arquivo mantendo o nome (formato 4:5, por exemplo 640 x 800).

## Estrutura

```
src/
├── data.ts              # conteúdo: perfil, projetos, sites, experiência, formação, habilidades e contato
├── App.tsx              # ordem das seções
├── styles.css           # tema claro e escuro, layout responsivo
└── components/
    ├── Hero.tsx         # apresentação com foto, cartão de código e texto digitando
    ├── Projects.tsx     # casos com problema, solução, stack e resultado
    ├── Sections.tsx     # faixa de tecnologias, números, sites, experiência, habilidades, formação e contato
    ├── Icon.tsx         # ícones em SVG, sem bibliotecas
    ├── Nav.tsx, Chips.tsx, Value.tsx
```

## Publicar na Vercel

1. Crie um repositório novo no GitHub, por exemplo `portfolio`.
2. Na pasta do projeto:
   ```bash
   git init -b main
   git add .
   git commit -m "Portfólio em React"
   git remote add origin https://github.com/rodrigoarcanjo23/portfolio.git
   git push -u origin main
   ```
3. Na Vercel, clique em **Add New › Project**, importe o repositório e mantenha o preset **Vite** (build `npm run build`, saída `dist`). Clique em **Deploy**.
4. Copie o link gerado e coloque no currículo, no LinkedIn (Sobre e Destaques) e no campo Currículo da seção Contato.

## Atualizar o site depois

Com o repositório já ligado à Vercel, basta enviar as mudanças. A Vercel publica sozinha em um ou dois minutos.

```bash
git add .
git commit -m "Novo visual do portfólio"
git push
```

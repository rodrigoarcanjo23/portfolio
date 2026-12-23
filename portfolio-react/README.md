# Portfólio · Rodrigo Arcanjo

Portfólio de desenvolvedor full stack feito em React, TypeScript e Vite.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

## Editar o conteúdo

Todo o texto fica em `src/data.ts`. Os campos ainda sem dado estão como `{ fill: 'Preencher: ...' }` e aparecem com borda rosa na página. Troque cada um pelo texto final, entre aspas, antes de publicar.

## Estrutura

```
src/
├── data.ts              # conteúdo: perfil, projetos, sites, experiência, formação, habilidades e contato
├── App.tsx              # ordem das seções
├── styles.css           # tema claro e escuro, layout responsivo
└── components/
    ├── Hero.tsx         # apresentação
    ├── HeroArt.tsx      # ilustração em SVG
    ├── Projects.tsx     # casos com problema, solução, stack e resultado
    ├── Sections.tsx     # números, sites, experiência, formação, habilidades e contato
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

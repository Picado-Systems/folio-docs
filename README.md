# Folio Docs (`Picado-Systems/folio-docs`)

Portal público de documentação técnica, guias normativos da Autoridade Tributária (AT) em Portugal e referência interativa da API REST `/v1` do **Folio** (*by Picado-Systems*).

> **Fronteira estrita de propriedade intelectual:** este repositório público contém apenas documentação, guias regulatórios públicos e o contrato estático `public/openapi/v1.json`. O código-fonte proprietário do motor fiscal reside exclusivamente no repositório privado `Picado-Systems/folio`.

## Desenvolvimento Local

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # gera dist/ pronto para Cloudflare Pages / GitHub Pages
```

## Publicação (0 €/mês — Cloudflare Pages)

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node.js version:** `24`
- **Domínio personalizado:** `docs.folio.pt`

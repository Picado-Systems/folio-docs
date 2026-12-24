import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.folio.pt',
  integrations: [
    starlight({
      title: 'Folio Docs',
      description: 'Documentação técnica, guias AT Portugal e referência da API REST v1 — Folio by Picado-Systems.',
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'Português (PT)',
          lang: 'pt-PT',
        },
      },
      customCss: ['./src/styles/custom.css'],
      head: [
        {
          tag: 'meta',
          attrs: { name: 'theme-color', content: '#059669' },
        },
      ],
      sidebar: [
        {
          label: 'Começar',
          items: [
            { label: 'Visão Geral', slug: 'comecar/visao-geral' },
            { label: 'Quickstart (5 minutos)', slug: 'comecar/quickstart' },
            { label: 'Autenticação & Scopes', slug: 'comecar/autenticacao' },
            { label: 'Idempotência', slug: 'comecar/idempotencia' },
            { label: 'Erros (RFC 9457)', slug: 'comecar/erros' },
            { label: 'Webhooks (HMAC-SHA256)', slug: 'comecar/webhooks' },
            { label: 'SDKs (TypeScript & .NET)', slug: 'comecar/sdks' },
          ],
        },
        {
          label: 'Guias AT Portugal',
          items: [
            { label: 'Certificação AT vs. SVAT', slug: 'guias-at/certificacao-vs-svat' },
            { label: 'ATCUD e Séries Documentais', slug: 'guias-at/atcud-e-series' },
            { label: 'Código QR (Campos A–S)', slug: 'guias-at/codigo-qr-faturas-pt' },
            { label: 'SAF-T (PT) 1.04_01 para Developers', slug: 'guias-at/saft-pt-104-developers' },
            { label: 'Anulação vs. Nota de Crédito (2026–2028)', slug: 'guias-at/anulacao-vs-nota-de-credito-2026' },
          ],
        },
        {
          label: 'Referência da API',
          items: [
            { label: 'API v1 Interativa (Scalar)', link: '/api/' },
            { label: 'Especificação OpenAPI 3.1 (JSON)', link: '/openapi/v1.json' },
          ],
        },
        {
          label: 'Confiança & Estado',
          items: [
            { label: 'Segurança, Imutabilidade & Arquivo 10 Anos', slug: 'confianca/seguranca-e-arquivo' },
            { label: 'Roadmap Público', slug: 'confianca/roadmap' },
            { label: 'Changelog', slug: 'confianca/changelog' },
          ],
        },
      ],
    }),
  ],
});

# Folio Docs — Roadmap do Portal de Documentação Pública

> **Repositório:** `Picado-Systems/folio-docs`  
> **Stack:** Astro + Starlight + Scalar OpenAPI 3.1  
> **Fronteira de PI:** Apenas documentação pública, guias normativos AT e contrato `public/openapi/v1.json`.

## Fase 1 — Fundação & Conteúdo Base
- [x] Inicializar portal Astro Starlight com tema e navegação estruturada (18 páginas)
- [x] Integrar referência interativa Scalar OpenAPI 3.1 ligada ao contrato `/v1`
- [x] Validar fronteira de propriedade intelectual e auditoria `npm audit` com 0 vulnerabilidades

## Fase 2 — Publicação & Automação (Marco C — Pós-Certificação AT)
- [ ] Tornar público o repositório `Picado-Systems/folio-docs` após conclusão do Marco A do Folio
- [ ] Configurar deploy automático em Cloudflare Pages com domínio dedicado (`docs.folio.pt`)
- [ ] Automatizar sincronização do ficheiro `public/openapi/v1.json` a partir das releases de `Picado-Systems/folio`
- [ ] Adicionar guias práticos de integração para os SDKs `.NET` e `TypeScript` e fluxos OAuth 2.0 (`Folio Apps`)

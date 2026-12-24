---
title: Changelog
description: Registo público das versões e marcos técnicos do Folio.
---

## `v0.1.0` — Fundação Técnica Completa (Pré-Certificação AT)

- **API REST `/v1` (OpenAPI 3.1):** 18 rotas cobrindo organizações, séries/ATCUD, emissão idempotente, anulação, download de PDF fiscal, exportação **CIUS-PT v2.1.1 / UBL 2.1**, exportação **SAF-T (PT) `1.04_01`**, submissões AT e webhooks `HMAC-SHA256`.
- **Conformidade AT Offline & SOAP:** cadeia RSA-1024-SHA1 verificada com `openssl`, QR Code `A`–`S` alinhado com exemplos oficiais da AT, validação contra `SAFTPT1.04_01.xsd` (tabelas `4.1` a `4.4`) e protocolos `WSE`, `WFA` e `WDT`.
- **SDKs & Clientes:** SDK TypeScript (`@picado-systems/folio-sdk`), SDK .NET 10 (`PicadoSystems.Folio.Sdk`) e Backoffice PWA com suporte multiplataforma **Tauri v2** e **Capacitor**.
- **Portal Público (`docs.folio.pt`):** lançamento do portal de documentação Astro Starlight + referência interativa Scalar.

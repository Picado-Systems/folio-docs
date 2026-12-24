---
title: Visão Geral
description: O que é o Folio, como funciona a arquitetura API-first e quais os fluxos fiscais suportados.
---

O **Folio** (*by Picado-Systems*) é um motor de faturação português **API-first** acompanhado por um backoffice web/desktop/mobile leve. Foi concebido para que aplicações SaaS, marketplaces, ERPs e equipas de produto emitam documentos fiscais em conformidade com a **Autoridade Tributária e Aduaneira (AT)** sem reimplementar regras fiscais, criptografia ou SAF-T.

## Capacidades Principais (`/v1`)

| Área | Funcionalidades |
| :--- | :--- |
| **Séries & ATCUD** | Criação de séries por tipo documental (`FT`, `FR`, `FS`, `NC`, `ND`, `RC`, `PF`, `GT`), registo manual do código de validação AT ou comunicação automática via SOAP `WSE`. |
| **Emissão Imutável** | Numeração sequencial contínua sem saltos, cronologia estrita, assinatura encadeada `RSA-1024 + SHA-1`, geração de `ATCUD` e payload `QR Code A–S` na mesma transação ACID. |
| **PDF Fiscal & CIUS-PT** | Download de PDF conforme Portarias n.º 363/2010 e n.º 195/2020 e exportação **CIUS-PT v2.1.1 / UBL 2.1** (EN 16931 B2G/B2B) em `/v1/documents/{id}/ubl`. |
| **Correções Legais** | Anulação formal (`A`) com motivo obrigatório e emissão de Notas de Crédito (`NC`) / Débito (`ND`) com referência ao documento original. |
| **SAF-T (PT) `1.04_01`** | Exportação em `Windows-1252` validada automaticamente contra `SAFTPT1.04_01.xsd` (tabelas `SalesInvoices`, `MovementOfGoods`, `WorkingDocuments` e `Payments`). |
| **Automação & Eventos** | Comunicação assíncrona `WFA` à AT e entrega de **Webhooks assinados com HMAC-SHA256** com retries e backoff exponencial. |

## Próximos Passos

- [Emitir a primeira fatura em 5 minutos →](/comecar/quickstart/)
- [Explorar a Referência Interativa da API v1 (Scalar) →](/api/)
- [Ler os Guias Técnicos AT Portugal →](/guias-at/certificacao-vs-svat/)

---
title: Roadmap Público
description: Marcos públicos de evolução técnica e regulatória do Folio by Picado-Systems.
---

| Marco | Entregáveis Principais | Estado |
| :--- | :--- | :---: |
| **Núcleo Fiscal Core** | Motor ACID `.NET 10` + PostgreSQL (`NUMERIC(18,6)` + triggers imutáveis), cadeia `Hash` RSA-1024-SHA1, `ATCUD`, `QR Code A–S`, `SAF-T (PT) 1.04_01` completo (`SalesInvoices`, `MovementOfGoods`, `WorkingDocuments`, `Payments`). | ✅ Concluído |
| **API REST v1, PDF & Backoffice** | API OpenAPI 3.1 com `Idempotency-Key` e scopes, PDF fiscal conforme Portarias 363/2010 & 195/2020, Backoffice Web PWA responsivo. | ✅ Concluído |
| **Webservices AT & Webhooks** | Integração SOAP AT (`WSE` séries, `WFA` faturas, `WDT` transporte) com mTLS + WS-Security, Outbox Worker resiliente e Webhooks `HMAC-SHA256`. | ✅ Concluído |
| **SDKs, CIUS-PT & Multiplataforma** | SDKs oficiais TypeScript e .NET 10, exportação **CIUS-PT v2.1.1 / UBL 2.1**, porta **PAdES/QES 2028**, empacotamento **Tauri v2** (Desktop) & **Capacitor** (Mobile) e Portal Público de Documentação. | ✅ Concluído |
| **Certificação Oficial AT (`n.º X/AT`)** | Constituição da sociedade produtora **Picado-Systems**, validação em Sandbox oficial AT e obtenção do número de programa certificado pela AT. | 🟡 Em preparação |
| **Ativação PAdES / QES (2027/2028)** | Ligação da porta `IDocumentSigningPort` a Prestador Qualificado eIDAS antes da entrada em vigor obrigatória a **01/01/2028**. | ⬜ Planeado (2027) |

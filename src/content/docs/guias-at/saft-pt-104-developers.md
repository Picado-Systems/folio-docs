---
title: SAF-T (PT) 1.04_01 para Equipas de Engenharia
description: Encoding Windows-1252, estrutura das 4 tabelas de faturação, exclusão de anulados e validação contra o XSD 1.1 oficial da AT.
---

O **SAF-T (PT) versão `1.04_01`** (Portaria n.º 302/2016) é o formato normalizado de auditoria fiscal exigido pela Autoridade Tributária para exportação de faturação e comunicação mensal (até ao **dia 5 do mês seguinte**, ou 31 de agosto para documentos de julho).

## 1. Pontos Críticos de Implementação

- **Namespace raiz obrigatório:** `urn:OECD:StandardAuditFile-Tax:PT_1.04_01`
- **Encoding estrito:** **`Windows-1252`** (`<?xml version="1.0" encoding="Windows-1252"?>`) — não UTF-8! Carateres fora da tabela `Windows-1252` (ex.: emojis) corrompem o ficheiro se não forem rejeitados ou sanitizados.
- **Precisão decimal:** evitar aritmética binária (`float`/`double`); usar `decimal` / `NUMERIC(18,6)` com arredondamento comercial consistente em toda a cadeia (PDF, QR e SAF-T).
- **Documentos anulados (`InvoiceStatus = A`):** permanecem no XML e contam para `NumberOfEntries`, mas os seus montantes são **excluídos** de `TotalCredit` e `TotalDebit`.
- **Regras XSD 1.1 (`xs:assert`):** o schema oficial `SAFTPT1.04_01.xsd` usa asserções XSD 1.1 (ex.: qualquer linha com `TaxPercentage = 0` exige obrigatoriamente `TaxExemptionCode` `M01`–`M99` **e** `TaxExemptionReason` com 6 a 60 carateres).

## 2. Tabelas de `SourceDocuments` Suportadas pelo Folio

| Tabela SAF-T | Elemento XML | Tipos Documentais no Folio |
| :--- | :--- | :--- |
| **4.1** | `<SalesInvoices>` | `FT`, `FR`, `FS`, `NC` (`DebitAmount`), `ND` (`CreditAmount`) |
| **4.2** | `<MovementOfGoods>` | `GT` (Guias de Transporte — `NumberOfMovementLines` e `TotalQuantityIssued`) |
| **4.3** | `<WorkingDocuments>` | `PF` (Faturas Pró-Forma com `Hash` e menção *"Este documento não serve de fatura."*) |
| **4.4** | `<Payments>` | `RC` (Recibos com `PaymentRefNo`, `ATCUD` e `SourceDocumentID`) |

## 3. Exportação Validada via API

Cada chamada a `POST /v1/saft/exports` gera o ficheiro em `Windows-1252`, valida-o automaticamente contra `SAFTPT1.04_01.xsd` (incluindo asserções XSD 1.1 e reconciliação de totais) e devolve os cabeçalhos `X-Folio-Saft-Sha256` e `X-Folio-Saft-Documents`.

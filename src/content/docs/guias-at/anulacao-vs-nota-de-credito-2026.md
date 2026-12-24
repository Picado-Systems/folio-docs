---
title: Anulação vs. Nota de Crédito (2026) & Horizonte 2028
description: Quando anular (A) vs. emitir Nota de Crédito (NC) segundo o Ofício-Circulado n.º 25120/2026, mais preparação CIUS-PT e PAdES/QES até 01/01/2028.
---

Em Portugal, após a emissão definitiva de uma fatura, o documento é **absolutamente imutável** — nunca pode ser editado nem apagado da base de dados.

## 1. Quando Anular (`A`) vs. Emitir Nota de Crédito (`NC`)

De acordo com o **Despacho n.º 8632/2014** e o **Ofício-Circulado n.º 25120/2026**:

| Situação | Mecanismo Correto | Como Fazer no Folio |
| :--- | :--- | :--- |
| **Erro formal ou lapso** detetado antes de a fatura produzir efeitos junto do adquirente (ex.: NIF ou morada errada no momento da emissão). | **Anulação (`InvoiceStatus = A`)** com registo obrigatório de motivo e data/hora. | `POST /v1/documents/{id}/cancel` com `{ "reason": "..." }`. |
| **Devolução, desconto posterior ou acerto de valor/IVA** após entrega/aceitação da fatura pelo cliente. | **Nota de Crédito (`NC`)** (ou **Nota de Débito (`ND`)** para acréscimo) referenciando explicitamente o documento original. | `POST /v1/documents` numa série `NC`/`ND` com `referenceDocumentNo` e `referenceReason`. |

## 2. Preparação para Faturação Eletrónica B2G & 2028

O **Folio** já inclui de origem os blocos estruturais exigidos para a evolução regulatória em Portugal:

- **Faturação Eletrónica CIUS-PT v2.1.1 (EN 16931 / UBL 2.1):** disponível em `GET /v1/documents/{id}/ubl` para documentos `FT`, `FR`, `FS`, `ND` (`<Invoice>`) e `NC` (`<CreditNote>` com `<cac:BillingReference>`), devolvendo `X-Folio-Ubl-Profile: CIUS-PT-2.1.1` e `X-Folio-Ubl-Sha256`.
- **Assinatura / Selo Eletrónico Qualificado em PDF (obrigatório a 01/01/2028):** o regime transitório aceita faturas em PDF sem QES até **31/12/2027**. O pipeline PDF do Folio já expõe o perfil de assinatura nos cabeçalhos `X-Folio-Pdf-Signed` e `X-Folio-Pdf-Signature-Profile`, pronto para ativação transparente de PAdES-B-LT antes do prazo legal.

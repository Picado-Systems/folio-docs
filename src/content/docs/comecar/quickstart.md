---
title: Quickstart (5 minutos)
description: Como criar uma série validada, emitir a primeira fatura idempotente, descarregar o PDF/UBL e exportar SAF-T (PT).
---

Este guia percorre o ciclo completo de integração na API `/v1` do **Folio**.

## 1. Pré-requisitos

- **URL base:** `https://api.folio.pt` (ou `http://localhost:5080` em sandbox local)
- **API Key:** chave multi-tenant enviada no cabeçalho `X-Api-Key` (ex.: `flk_test_...`)

## 2. Criar e Validar uma Série Documental

```bash
curl -X POST https://api.folio.pt/v1/series \
  -H "X-Api-Key: $FOLIO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "documentType": "FT",
    "seriesCode": "A2026",
    "atValidationCode": "CSDF7T5H"
  }'
```

Se preferir comunicação automática à AT via webservice `WSE`, omita `atValidationCode` e invoque de seguida:

```bash
curl -X POST "https://api.folio.pt/v1/series/${SERIES_ID}/communicate-at" \
  -H "X-Api-Key: $FOLIO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"expectedStartDate": "2026-12-24"}'
```

## 3. Emitir a Primeira Fatura (com `Idempotency-Key`)

```bash
curl -X POST https://api.folio.pt/v1/documents \
  -H "X-Api-Key: $FOLIO_API_KEY" \
  -H "Idempotency-Key: order-2026-0001" \
  -H "Content-Type: application/json" \
  -d '{
    "seriesId": "'"$SERIES_ID"'",
    "issueDate": "2026-12-24",
    "customerNif": "999999990",
    "customerCountryCode": "PT",
    "customerName": "Consumidor final",
    "customerAddress": "Lisboa",
    "lines": [
      {
        "productCode": "PRO-01",
        "description": "Subscrição Mensal",
        "quantity": 1,
        "unitOfMeasure": "UN",
        "unitPrice": 100.00,
        "discountPercentage": 0,
        "taxSpaceCode": "PT",
        "vatCategory": "Normal",
        "vatRatePercentage": 23
      }
    ]
  }'
```

A resposta `201 Created` devolve `documentId`, `invoiceNumber` (ex.: `FT A2026/1`), `atcud`, `hash`, `fourHashChars`, `qrCodePayload` e os totais exatos (`netTotal`, `taxPayable`, `grossTotal`).

## 4. Descarregar PDF Fiscal e XML CIUS-PT (UBL 2.1)

```bash
# PDF fiscal conforme Portarias 363/2010 e 195/2020
curl -o fatura.pdf "https://api.folio.pt/v1/documents/${DOCUMENT_ID}/pdf" \
  -H "X-Api-Key: $FOLIO_API_KEY"

# Fatura eletrónica europeia EN 16931 / CIUS-PT v2.1.1 (UBL 2.1)
curl -o fatura-cius-pt.xml "https://api.folio.pt/v1/documents/${DOCUMENT_ID}/ubl" \
  -H "X-Api-Key: $FOLIO_API_KEY"
```

## 5. Exportar SAF-T (PT) `1.04_01`

```bash
curl -X POST https://api.folio.pt/v1/saft/exports \
  -H "X-Api-Key: $FOLIO_API_KEY" \
  -H "Content-Type: application/json" \
  -D headers.txt \
  -o saft-2026-12.xml \
  -d '{"startDate": "2026-12-01", "endDate": "2026-12-31"}'
```

O ficheiro é devolvido em `Windows-1252` já validado contra `SAFTPT1.04_01.xsd`, com o digest `SHA-256` em `X-Folio-Saft-Sha256`.

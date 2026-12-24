---
title: SDKs (TypeScript & .NET)
description: Integração rápida com a API v1 do Folio em TypeScript/JavaScript e C# (.NET 10).
---

O **Folio** disponibiliza SDKs leves, sem dependências externas de runtime, com imposição automática de HTTPS, geração de `Idempotency-Key`, download tipado de PDF/UBL/SAF-T e verificação *constant-time* de webhooks HMAC-SHA256.

## TypeScript / JavaScript (`@picado-systems/folio-sdk`)

Compatível com Node 20+, Cloudflare Workers, Deno, Bun e browsers modernos (`fetch` + Web Crypto).

```ts
import { FolioSdkClient, verifyFolioWebhook } from '@picado-systems/folio-sdk';

const folio = new FolioSdkClient({
  baseUrl: 'https://api.folio.pt',
  apiKey: process.env.FOLIO_API_KEY!,
});

const invoice = await folio.issueDocument(
  {
    seriesId,
    issueDate: '2026-12-24',
    customerNif: '999999990',
    customerName: 'Consumidor final',
    lines: [
      {
        productCode: 'PRO-01',
        description: 'Subscrição Mensal',
        quantity: 1,
        unitOfMeasure: 'UN',
        unitPrice: 49.0,
        discountPercentage: 0,
        taxSpaceCode: 'PT',
        vatCategory: 'Normal',
        vatRatePercentage: 23,
      },
    ],
  },
  'order-2026-0001',
);

const pdf = await folio.downloadDocumentPdf(invoice.documentId);
const ubl = await folio.downloadDocumentCiusPtUbl(invoice.documentId);

// Verificar webhook recebido:
const valid = await verifyFolioWebhook(
  process.env.FOLIO_WEBHOOK_SECRET!,
  request.headers.get('X-Folio-Signature') ?? '',
  rawBody,
);
```

## C# / .NET 10 (`PicadoSystems.Folio.Sdk`)

```csharp
using Folio.Sdk;

using var http = new HttpClient();
var folio = new FolioSdkClient(http, "https://api.folio.pt", Environment.GetEnvironmentVariable("FOLIO_API_KEY"));

var invoice = await folio.IssueDocumentAsync(
    new IssueDocumentInput(
        SeriesId: seriesId,
        IssueDate: new DateOnly(2026, 12, 24),
        CustomerNif: "999999990",
        CustomerName: "Consumidor final",
        Lines: [new IssueDocumentLine("PRO-01", "Subscrição Mensal", 1m, "UN", 49.00m, 0m, "PT", "Normal", 23m)]),
    idempotencyKey: "order-2026-0001");

var pdf = await folio.DownloadDocumentPdfAsync(invoice.DocumentId);
var ubl = await folio.DownloadDocumentCiusPtUblAsync(invoice.DocumentId);

// Verificar webhook num endpoint ASP.NET Core:
var valid = FolioWebhookVerifier.Verify(
    signingSecret: webhookSecret,
    signatureHeader: request.Headers[FolioWebhookVerifier.SignatureHeaderName].ToString(),
    payloadJson: rawBody);
```

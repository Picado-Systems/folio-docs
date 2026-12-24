---
title: Webhooks (HMAC-SHA256)
description: Como receber, validar criptograficamente e deduplicar eventos fiscais enviados pelo Folio.
---

O **Folio** entrega eventos assíncronos através de uma fila transacional persistente (Outbox) com retries em **backoff exponencial** e **dead-letter** após esgotamento das tentativas.

## Eventos Suportados

- `*` — Subscreve todos os eventos abaixo
- `document.issued` — Documento fiscal emitido e assinado
- `document.cancelled` — Documento fiscal anulado (`A`)
- `series.at_communicated` — Série comunicada com sucesso à AT via `WSE`

## Cabeçalhos Enviados

| Cabeçalho | Descrição |
| :--- | :--- |
| `X-Folio-Event` | Nome do evento (ex.: `document.issued`). |
| `X-Folio-Delivery-Id` | UUID único da mensagem Outbox — utilize para deduplicação idempotente. |
| `X-Folio-Signature` | Assinatura `t=<unix_seconds>,v1=<hmac_sha256_hex_lower>`. |

## Verificação Criptográfica

A assinatura é calculada sobre `${t}.${rawRequestBody}` usando o `signingSecret` (`whsec_...`) devolvido na criação do webhook:

1. Extraia `t` e `v1` de `X-Folio-Signature`.
2. Rejeite pedidos cuja diferença `|now - t|` exceda **300 segundos** (proteção contra *replay*).
3. Calcule `HMAC-SHA256(signingSecret, "${t}.${rawBody}")` em hexadecimal minúsculo.
4. Compare em **tempo constante** (`timingSafeEqual` / `CryptographicOperations.FixedTimeEquals`).

:::tip[Verificadores prontos nos SDKs]
Use `verifyFolioWebhook(...)` em TypeScript ou `FolioWebhookVerifier.Verify(...)` em .NET para evitar erros subtis de encoding ou comparação de strings.
:::

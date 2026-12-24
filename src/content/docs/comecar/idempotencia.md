---
title: Idempotência
description: Como prevenir faturas duplicadas perante timeouts ou retries de rede com Idempotency-Key.
---

Em faturação certificada, emitir acidentalmente a mesma fatura duas vezes por causa de um timeout de rede obriga a anulação ou emissão de nota de crédito. O **Folio** resolve isto nativamente através do cabeçalho `Idempotency-Key` em `POST /v1/documents`.

## Como Funciona

1. Envie um identificador único e determinístico para a operação de negócio (ex.: `order-<id>` ou um UUID v4 guardado antes da chamada):
   ```http
   POST /v1/documents
   X-Api-Key: flk_live_...
   Idempotency-Key: checkout-8f42b9a1
   ```
2. Se o mesmo `Idempotency-Key` voltar a ser recebido **com o mesmo payload** para a mesma organização:
   - O Folio **não emite** um segundo documento;
   - Devolve exatamente a resposta original (`201 Created`) com o cabeçalho `X-Idempotency-Replayed: true`.
3. Se o mesmo `Idempotency-Key` for reutilizado **com um payload diferente**:
   - O Folio devolve `409 Conflict` (RFC 9457) para proteger contra erros de integração.

:::tip[Geração automática nos SDKs]
Tanto `@picado-systems/folio-sdk` (TypeScript) como `PicadoSystems.Folio.Sdk` (.NET) geram automaticamente um `Idempotency-Key` quando não é fornecido explicitamente — mas em fluxos de checkout recomendamos passar sempre o identificador persistente da encomenda ou transação.
:::

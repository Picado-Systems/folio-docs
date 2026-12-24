---
title: Erros (RFC 9457)
description: Estrutura normalizada ProblemDetails e códigos HTTP devolvidos pela API Folio.
---

A API `/v1` do **Folio** reporta erros no formato padrão **RFC 9457 (`application/problem+json`)**:

```json
{
  "title": "Violação de regra fiscal ou estado",
  "status": 409,
  "detail": "Violação cronológica: data de emissão (2026-12-20) é anterior à última emissão na série (2026-12-24)."
}
```

## Tabela de Códigos HTTP

| Status | Significado Típico no Folio | Ação Recomendada |
| :---: | :--- | :--- |
| `400 Bad Request` | Dados inválidos (NIF PT incorreto, linha isenta sem código `M01`–`M99`, intervalo SAF-T em dois anos fiscais, `ExpectedStartDate` fora de `[hoje, +2 anos]`). | Corrigir payload antes de repetir. |
| `401 Unauthorized` | `X-Api-Key` em falta, inválida ou revogada. | Verificar credenciais. |
| `403 Forbidden` | A chave de API é válida mas não possui o scope necessário. | Emitir chave com o scope adequado. |
| `404 Not Found` | Série, documento ou webhook inexistente na organização autenticada. | Validar UUID e tenant. |
| `409 Conflict` | Regra de estado/integridade fiscal: série sem código AT, violação cronológica, tentativa de anular documento já anulado ou `Idempotency-Key` reutilizada com payload diferente. | Não repetir cegamente; inspecionar `detail`. |
| `502 Bad Gateway` | Rejeição ou erro de comunicação com o webservice SOAP da AT (ex.: `POST /v1/series/{id}/communicate-at`). O corpo inclui `atReturnCode` e `atReturnMessage`. | Inspecionar `atReturnCode` (ex.: `4001` série já registada na AT). |
| `5xx` | Erro transitório de servidor/rede. | Efetuar retry com backoff mantendo a mesma `Idempotency-Key`. |

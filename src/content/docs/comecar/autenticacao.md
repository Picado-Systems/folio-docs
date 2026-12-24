---
title: Autenticação & Scopes
description: Modelo de chaves de API multi-tenant com permissões granulares e boas práticas de segurança.
---

Todas as chamadas operacionais à API `/v1` do **Folio** são autenticadas através do cabeçalho HTTP `X-Api-Key`.

```http
X-Api-Key: flk_live_0123456789abcdef...
```

## Prefixos de Ambiente

| Prefixo | Ambiente |
| :--- | :--- |
| `flk_test_` | Desenvolvimento / Sandbox |
| `flk_live_` | Produção |

O segredo completo de uma API Key é apresentado **apenas uma vez** no momento da criação. O servidor armazena exclusivamente o respetivo hash `SHA-256`.

## Scopes Disponíveis (Princípio do Menor Privilégio)

| Scope | Operações Permitidas |
| :--- | :--- |
| `organizations:read` | Consultar dados fiscais da organização ativa (`GET /v1/organizations/current`). |
| `series:read` | Listar séries documentais (`GET /v1/series`). |
| `series:write` | Criar séries e registar códigos de validação AT (`POST /v1/series`, `POST /v1/series/{id}/validation-code`). |
| `documents:read` | Listar/consultar documentos, descarregar PDF e XML CIUS-PT (`GET /v1/documents/**`). |
| `documents:write` | Emitir e anular documentos fiscais (`POST /v1/documents`, `POST /v1/documents/{id}/cancel`). |
| `saft:read` | Exportar ficheiros SAF-T (PT) `1.04_01` (`POST /v1/saft/exports`). |
| `at:communicate` | Comunicar séries via SOAP `WSE` e consultar submissões AT (`POST /v1/series/{id}/communicate-at`, `GET /v1/at/submissions`). |
| `webhooks:manage` | Gerir endpoints de webhooks e consultar histórico de entregas (`/v1/webhooks/**`). |
| `apikeys:manage` | Criar, listar e revogar chaves de API (`/v1/api-keys/**`). |

## Boas Práticas

- Utilize **HTTPS obrigatório** em todos os ambientes não locais (os SDKs oficiais bloqueiam HTTP em hosts remotos).
- Crie chaves distintas por serviço (ex.: uma chave só com `documents:write` + `documents:read` para o checkout e outra com `saft:read` para o contabilista).
- Em caso de suspeita de exposição, revogue a chave de imediato via `DELETE /v1/api-keys/{apiKeyId}`.

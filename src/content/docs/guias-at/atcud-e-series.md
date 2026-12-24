---
title: ATCUD e Séries Documentais
description: Regras técnicas da Portaria n.º 195/2020 para identificadores de séries, comunicação prévia à AT (CGS e WSE) e composição do ATCUD.
---

Nos termos do **Decreto-Lei n.º 28/2019** e da **Portaria n.º 195/2020**, todas as séries documentais têm de ser **previamente comunicadas à Autoridade Tributária** antes da emissão do primeiro documento.

## 1. Composição do ATCUD

```text
ATCUD:<CodigoValidacaoSerie>-<NumeroSequencial>
```

Exemplo: `ATCUD:CSDF7T5H-1`

- `CodigoValidacaoSerie`: código alfanumérico atribuído pela AT (mínimo 8 carateres).
- `NumeroSequencial`: número sequencial contínuo do documento dentro da série e tipo documental, sem zeros à esquerda.

### Regras de Impressão em PDF / Papel
- Deve constar de forma perfeitamente legível em **todas as páginas** do documento (em documentos multipágina).
- Deve surgir **imediatamente acima do Código QR** quando o documento incluir QR Code.

## 2. Regras de Identificador da Série (`serie`)

De acordo com o manual oficial `WSE` da AT:
- Comprimento máximo: **35 carateres**.
- Carateres permitidos: `[A-Z]`, `[a-z]`, `[0-9]` e separadores `.`, `_`, `-` (sem acentos, sem `Ç` e sem espaços).
- **Proibido** separador no início, no fim ou dois separadores consecutivos (`-A2026`, `A2026-`, `A--2026`).
- **Proibido começar por `AT`** (case-insensitive — reservado a programas da própria AT).

## 3. Canais de Comunicação à AT

1. **Manual no Portal das Finanças (perfil `CGS`):** o sujeito passivo regista a série no portal e introduz o código de validação no Folio (`POST /v1/series/{id}/validation-code`).
2. **Automático via Webservice SOAP (`WSE` — `SeriesWSService`):** o Folio submete `registarSerie` com mTLS e WS-Security (`POST /v1/series/{id}/communicate-at`) e grava automaticamente o `codValidacaoSerie` atribuído pela AT.
   - A data prevista de início de utilização (`dataInicioPrevUtiliz`) deve ser igual ou posterior à data atual (comunicação prévia).
   - Uma vez emitido o primeiro documento da série, o código de validação nunca mais pode ser alterado.

---
title: Anatomia do Código QR (Campos A–S)
description: Estrutura canónica completa do Código QR fiscal em Portugal (Portaria n.º 195/2020), espaços fiscais I/J/K e requisitos gráficos de impressão.
---

O Código QR obrigatório nas faturas e documentos fiscalmente relevantes em Portugal concatena pares `CAMPO:VALOR` separados por asterisco (`*`), por **ordem rigorosa**, omitindo campos condicionais sem valor e usando **ponto decimal com 2 casas decimais**.

## Tabela Completa de Campos (`A`–`S`)

| Campo | Descrição | Formato / Regras | Obrigatório |
| :---: | :--- | :--- | :---: |
| **A** | NIF do emitente | 9 dígitos (sem prefixo `PT`) | Sim |
| **B** | NIF do adquirente | Até 30 carateres (`999999990` = consumidor final) | Sim |
| **C** | País do adquirente | ISO 3166-1 alpha-2 (ex.: `PT`, `ES`) | Sim |
| **D** | Tipo de documento | Código SAF-T (`FT`, `FS`, `FR`, `NC`, `ND`, `GT`, etc.) | Sim |
| **E** | Estado do documento | `N` (Normal), `A` (Anulado), `S` (Autofaturação), `F` (Faturado) | Sim |
| **F** | Data do documento | **`AAAAMMDD`** (8 dígitos sem hífens) | Sim |
| **G** | Identificação única (`InvoiceNo`) | `<Tipo> <Série>/<Número>` (ex.: `FT A2026/1`) | Sim |
| **H** | ATCUD | `<CodigoValidacao>-<NumeroSequencial>` | Sim |
| **I1** | 1.º espaço fiscal | `PT`, `PT-AC`, `PT-MA` ou `0` (sem imposto aplicável) | Sim |
| **I2** | Base tributável isenta de IVA | `0.00` | Cond. |
| **I3 / I4** | Base tributável e IVA à taxa reduzida | `0.00` | Cond. |
| **I5 / I6** | Base tributável e IVA à taxa intermédia | `0.00` | Cond. |
| **I7 / I8** | Base tributável e IVA à taxa normal | `0.00` | Cond. |
| **J1–J8** | 2.º espaço fiscal (se existir no mesmo doc.) | Mesma estrutura `1..8` do bloco `I` | Cond. |
| **K1–K8** | 3.º espaço fiscal (se existir no mesmo doc.) | Mesma estrutura `1..8` do bloco `I` | Cond. |
| **L** | Não sujeito / não tributável em IVA | `0.00` | Cond. |
| **M** | Imposto do Selo | `0.00` | Cond. |
| **N** | Total de impostos (`TaxPayable`) | `0.00` | Sim |
| **O** | Total do documento com impostos (`GrossTotal`) | `0.00` | Sim |
| **P** | Retenções na fonte (`WithholdingTaxAmount`) | `0.00` | Cond. |
| **Q** | 4 carateres do Hash | Posições 1.ª, 11.ª, 21.ª e 31.ª (`0` se não assinado) | Sim |
| **R** | N.º do certificado do programa | Número atribuído pela AT | Sim |
| **S** | Outras informações | Opcional, máx. 65 carateres, sem `*` | Opc. |

## Requisitos Gráficos (Impressão & PDF)

- **Nível de correção de erro (ECC):** `M` (15%).
- **Dimensões mínimas:** `30 × 30 mm` (no Folio impresso a `32 × 32 mm`) com margem silenciosa (*quiet zone*) limpa em torno do código.
- **Posicionamento:** o `ATCUD` deve aparecer imediatamente acima do Código QR.

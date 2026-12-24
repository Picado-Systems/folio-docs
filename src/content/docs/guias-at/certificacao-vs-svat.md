---
title: Certificação de Software de Faturação vs. SVAT
description: Diferença entre certificação prévia de faturação (Portaria 363/2010), SVAT contabilístico (Portaria 293/2017) e os 3 artefactos criptográficos aplicáveis em Portugal.
---

Uma das confusões mais frequentes em projetos de software em Portugal é misturar a **certificação de programas de faturação** com o **Selo de Validação AT (SVAT)** ou com certificados qualificados de assinatura de PDF. Este guia clarifica o enquadramento legal exato.

## 1. Certificação de Faturação vs. SVAT

| Regime | Diploma Base | Âmbito | Obrigatório para Faturação? |
| :--- | :--- | :--- | :---: |
| **Certificação Prévia de Programas de Faturação** | Portaria n.º 363/2010 + Despacho n.º 8632/2014 + DL n.º 28/2019 | Emissão de faturas, faturas-recibo, faturas simplificadas, notas de crédito/débito, guias e SAF-T de faturação (`TaxAccountingBasis = F`). | **Sim (obrigatório)** |
| **SVAT (Selo de Validação AT)** | Portaria n.º 293/2017 | Validação de **programas de contabilidade** e SAF-T de contabilidade / IES (validade de 24 meses). | **Não** (regime distinto) |

## 2. Separação dos 3 Artefactos Criptográficos

| Artefacto | Finalidade Legal | Quem Gera / Emite | Horizonte |
| :--- | :--- | :--- | :--- |
| **1. Par de chaves RSA 1024 bits** | Assinatura encadeada `Hash` (SHA-1 PKCS#1 v1.5) dos documentos fiscais. | Gerado pelo próprio produtor do software; chave pública entregue à AT na certificação (**0 €**). | Obrigatório desde o dia 1 |
| **2. Certificado cliente mTLS + `ChavePublicaAT.cer`** | Autenticação mútua TLS e cifragem WS-Security nos webservices SOAP da AT (`WSE`, `WFA`, `WDT`). | Em sandbox: fornecido pela AT (`TesteWebservices.pfx`, **0 €**). Em produção: certificado SSL cliente assinado pela AT. | Quando ativa comunicação SOAP automática |
| **3. Assinatura / Selo Eletrónico Qualificado (QES / PAdES)** | Validade legal de faturas em **PDF** como fatura eletrónica (DL n.º 28/2019). | Prestador de Serviços de Confiança Qualificado (eIDAS). | Regime transitório aceita PDF sem QES até **31/12/2027** (obrigatório a **01/01/2028**) |

## 3. Cadeia de Assinatura (`Hash`) da Portaria n.º 363/2010

Cada documento assinado constrói a mensagem canónica separada por `;` (sem espaços extras):

```text
InvoiceDate;SystemEntryDate;InvoiceNo;GrossTotal;PreviousHash
```

- `InvoiceDate`: `AAAA-MM-DD`
- `SystemEntryDate`: `AAAA-MM-DDTHH:MM:SS`
- `InvoiceNo`: `<Tipo> <Série>/<Sequencial>` (ex.: `FT A2026/1`)
- `GrossTotal`: ponto decimal e 2 casas decimais (ex.: `123.00`)
- `PreviousHash`: `Hash` Base64 completo do documento imediatamente anterior na mesma série e tipo (vazio no 1.º documento da série, terminando a string em `;`).

As posições **1.ª, 11.ª, 21.ª e 31.ª** da assinatura Base64 formam os 4 carateres de controlo impressos no documento (ex.: `aWqC-Processado por programa certificado n.º <N>/AT`) e no campo `Q` do Código QR.

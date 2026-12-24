---
title: Segurança, Imutabilidade & Arquivo 10 Anos
description: Arquitetura de confiança do Folio — imutabilidade fiscal, isolamento multi-tenant, pistas de auditoria e retenção legal de 10 anos.
---

O **Folio** (*by Picado-Systems*) foi desenhado com defesa em profundidade para cumprir os requisitos técnicos da **Portaria n.º 363/2010**, do **Despacho n.º 8632/2014** e do **art. 19.º do Decreto-Lei n.º 28/2019**.

## Garantias Estruturais

1. **Imutabilidade na Aplicação e na Base de Dados:** após emissão definitiva, documentos fiscais, linhas e pistas de auditoria são protegidos por invariantes de domínio e por **triggers nativos de PostgreSQL** que rejeitam qualquer `UPDATE` ou `DELETE` indevido.
2. **Numeração Contínua Sem Saltos sob Concorrência:** todas as emissões numa mesma série são serializadas atomicamente dentro da transação ACID (`SELECT ... FOR UPDATE`), garantindo sequência contínua e cadeia criptográfica RSA-SHA1 íntegra.
3. **Isolamento Multi-Tenant & Chaves Seguras:** cada organização opera isolada com chaves de API armazenadas exclusivamente sob hash `SHA-256` e scopes granulares; o cliente Web mantém a chave apenas em memória e impõe HTTPS em servidores remotos.
4. **Resiliência de Webservices AT:** a emissão fiscal nunca fica bloqueada por lentidão ou indisponibilidade dos webservices da AT — a comunicação `WFA` e a entrega de webhooks `HMAC-SHA256` correm de forma assíncrona via fila transacional Outbox com backoff exponencial.
5. **Retenção Legal de 10 Anos (DL n.º 28/2019):** política de cópias de segurança encriptadas, simulacros periódicos de restauro com verificação de integridade e arquivo digital de documentos, snapshots e exportações SAF-T durante 10 anos civis.

## Reporte Responsável de Vulnerabilidades

Para reportar vulnerabilidades de segurança em privado, contacte a equipa **Picado-Systems** através dos canais privados de segurança do projeto — nunca publique detalhes de segurança em issues públicas.

---
title: O modelo já não é o produto: a era dos Agent Harnesses
date: 2026-09-21
type: newsletter
tags: newsletter
summary: Durante muito tempo, quando falávamos sobre Engenharia de IA, a discussão começava quase sempre da mesma maneira:
---

Durante muito tempo, quando falávamos sobre Engenharia de IA, a discussão começava quase sempre da mesma maneira:

**“Qual modelo você está usando?”**

GPT? Claude? Gemini? Um modelo open-source?

Em 2026, essa pergunta continua importante.

Mas ela está deixando de ser a pergunta principal.

A discussão está migrando do **modelo** para o **sistema construído ao redor dele**.

E existe um conceito que representa muito bem essa mudança:

**Agent Harness.**

---

## Afinal, o que é um Harness?

Um LLM sozinho recebe uma entrada e produz uma saída.

Um agente precisa fazer muito mais.

Ele precisa entender um objetivo, acessar contexto, utilizar ferramentas, executar ações, verificar resultados, lidar com erros, manter estado e decidir o próximo passo.

É justamente aí que entra o **Harness**.

Podemos imaginar algo assim:

**LLM → Harness → Ferramentas → Ambiente → Resultado**

O modelo funciona como o motor de raciocínio.

O Harness funciona como a infraestrutura operacional que permite transformar esse raciocínio em ações controladas.

Dentro dele podemos ter:

- gerenciamento de contexto;
    
- memória e estado;
    
- acesso a ferramentas;
    
- permissões;
    
- execução em sandbox;
    
- retries e recuperação de falhas;
    
- delegação para subagentes;
    
- validação dos resultados;
    
- observabilidade;
    
- limites de custo e execução.
    

Isso muda bastante a maneira como pensamos Engenharia de IA.

---

## O agente não é apenas um prompt maior

Existe uma diferença importante entre **usar um LLM** e **construir um sistema agentic**.

Imagine que precisamos migrar uma API inteira de uma tecnologia para outra.

Um LLM tradicional poderia receber:

> “Analise este código e faça a migração.”

Um agente bem estruturado poderia:

1.  analisar o repositório;
    
2.  mapear dependências;
    
3.  criar um plano;
    
4.  dividir o trabalho;
    
5.  delegar partes para outros agentes;
    
6.  modificar diferentes arquivos;
    
7.  executar testes;
    
8.  analisar erros;
    
9.  corrigir o código;
    
10.  executar novamente os testes;
     
11.  validar critérios de aceitação;
     
12.  entregar o resultado.
     

Perceba que o LLM continua sendo importante.

Mas boa parte da inteligência do sistema agora está na **orquestração**.

---

## Estamos entrando na era dos sistemas multiagentes

Outro movimento interessante está acontecendo na Engenharia de Software: em vez de termos apenas um agente trabalhando em uma tarefa, começamos a coordenar **vários agentes especializados**.

Imagine um projeto com quatro agentes:

**Agent 1 — Architect**

Analisa requisitos, arquitetura e dependências.

**Agent 2 — Backend Engineer**

Implementa APIs, banco de dados e regras de negócio.

**Agent 3 — Frontend Engineer**

Implementa interface e integração com as APIs.

**Agent 4 — QA Engineer**

Executa testes, procura regressões e valida critérios de aceitação.

Enquanto isso, um coordenador acompanha o estado geral do projeto.

Não significa substituir uma equipe inteira por quatro prompts.

Significa transformar tarefas de engenharia em **fluxos de trabalho executáveis por agentes**, nos quais humanos continuam definindo objetivos, restrições, arquitetura, critérios e aprovações.

Ferramentas recentes já estão explorando justamente esse modelo de trabalho paralelo com múltiplos agentes e sessões coordenadas.

---

## Isso muda o papel do engenheiro de software?

Na minha visão, muda bastante.

Mas não porque “programar acabou”.

O trabalho começa a subir de nível de abstração.

Antes:

**Requisito → Código → Teste → Deploy**

Agora podemos ter:

**Objetivo → Planejamento → Agentes → Código → Avaliação → Observabilidade → Deploy**

O engenheiro deixa de pensar somente:

> “Como implemento essa função?”

E começa a pensar também:

> “Como projeto um sistema capaz de executar essa tarefa de maneira confiável?”

Isso exige conhecimentos que já pertenciam à boa Engenharia de Software:

arquitetura, testes, segurança, observabilidade, controle de acesso, versionamento, CI/CD, tratamento de falhas e desenho de sistemas distribuídos.

A Engenharia de IA não elimina esses fundamentos.

Ela torna esses fundamentos ainda mais importantes.

---

## O problema difícil não é fazer o agente funcionar

Criar uma demonstração impressionante ficou relativamente fácil.

O verdadeiro desafio aparece quando colocamos esse agente em produção.

O que acontece quando uma ferramenta falha?

Quando uma API responde algo inesperado?

Quando o agente entra em loop?

Quando consome tokens demais?

Quando modifica algo que não deveria?

Quando dois agentes alteram o mesmo arquivo?

Quando uma execução precisa durar horas?

Quando precisamos descobrir por que uma decisão foi tomada?

É nesse momento que conceitos clássicos de engenharia reaparecem.

**Timeouts.**

**Retries.**

**Idempotência.**

**Logs.**

**Tracing.**

**RBAC.**

**Testes.**

**Sandboxing.**

**Observabilidade.**

**Human-in-the-loop.**

A IA pode ser nova.

Os problemas de produção não são.

---

## O próximo diferencial pode não ser o melhor modelo

Modelos continuarão evoluindo.

Mas existe uma consequência interessante dessa evolução.

Quando vários modelos passam a ser suficientemente capazes, o diferencial de uma aplicação começa a aparecer em outras camadas:

**contexto + ferramentas + dados + memória + avaliações + segurança + observabilidade + experiência do usuário.**

Ou, resumindo:

**o sistema ao redor do modelo.**

Um modelo extremamente poderoso dentro de uma arquitetura ruim continuará produzindo um produto ruim.

Enquanto um modelo suficientemente bom dentro de um sistema bem projetado pode entregar resultados extremamente confiáveis.

---

## Para quem está estudando Engenharia de IA

Talvez seja uma boa hora para parar de estudar apenas prompts e APIs de modelos.

Vale entender também:

**LLMs** ↓ **Tool Calling** ↓ **RAG e Context Engineering** ↓ **MCP e integrações** ↓ **Agents** ↓ **Agent Harnesses** ↓ **Multi-Agent Systems** ↓ **Evals + Observabilidade** ↓ **Sistemas de IA em produção**

É nesse encontro entre **Engenharia de Software e Engenharia de IA** que algumas das coisas mais interessantes estão acontecendo.

E talvez essa seja a principal mudança que estamos vendo agora:

**não estamos mais apenas construindo software com IA.**

Estamos começando a construir **software capaz de trabalhar sobre o próprio software**.

E isso muda completamente a forma como projetamos sistemas.

---

## Para pensar

Se amanhã você tivesse quatro agentes trabalhando durante oito horas no seu repositório sem supervisão constante...

**sua arquitetura estaria preparada para isso?**

Se a resposta for não, talvez o problema não esteja no modelo.

Talvez esteja no Harness.

— **Engenharia em Foco**

---

*Publicado originalmente no [LinkedIn](https://www.linkedin.com/pulse/o-modelo-j%C3%A1-n%C3%A3o-%C3%A9-produto-era-dos-agent-harnesses-willian-meireles-cnoaf).*

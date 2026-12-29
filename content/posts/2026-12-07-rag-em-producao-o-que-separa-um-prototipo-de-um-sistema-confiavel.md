---
title: RAG em produção: o que separa um protótipo de um sistema confiável
date: 2026-12-07
type: newsletter
tags: newsletter
summary: Ingestão, recuperação e integração: as decisões de engenharia que definem se uma aplicação com LLM entrega valor ou apenas impressiona na demonstração
---

**Ingestão, recuperação e integração: as decisões de engenharia que definem se uma aplicação com LLM entrega valor ou apenas impressiona na demonstração**

Construir uma demonstração de RAG (Retrieval-Augmented Generation) hoje leva poucas horas. Algumas bibliotecas, um banco vetorial, um modelo de linguagem e o resultado já parece convincente. O desafio real começa depois: quando a aplicação precisa responder a usuários reais, sobre documentos que mudam, com custo controlado e com a confiança de quem toma decisões a partir dessas respostas.

No meu trabalho como Backend Engineer e Applied AI Engineer na Nexor, atuo justamente nessa camada: a infraestrutura de backend que sustenta aplicações de LLM e RAG, da ingestão de dados à recuperação semântica e à integração com outros serviços. Nesta edição, compartilho os pontos que considero decisivos para levar RAG do protótipo à produção.

## 1\. A qualidade da resposta começa na ingestão

Grande parte dos problemas atribuídos ao modelo nasce antes dele. Documentos mal extraídos, tabelas quebradas, cabeçalhos repetidos e trechos sem contexto produzem embeddings fracos e, consequentemente, recuperação fraca.

Algumas práticas que fazem diferença:

- Tratar a ingestão como um pipeline de dados de verdade, com etapas versionadas, logs e reprocessamento controlado.
    
- Definir a estratégia de divisão em trechos (chunking) de acordo com a estrutura do conteúdo, e não apenas por quantidade fixa de caracteres.
    
- Preservar metadados úteis, como origem, data, versão e permissões de acesso, para que possam ser usados na filtragem e na auditoria.
    
- Planejar a atualização incremental: documentos mudam, e o índice precisa acompanhar sem exigir reprocessar tudo.
    

## 2\. Recuperação semântica é um problema de engenharia, não só de modelo

Escolher um bom modelo de embeddings é importante, mas raramente suficiente. Em produção, a recuperação precisa ser previsível e mensurável.

Pontos que costumo priorizar:

- Combinar busca semântica com filtros por metadados e, quando fizer sentido, com busca lexical, para cobrir termos exatos como códigos, nomes de produtos e siglas.
    
- Avaliar a etapa de recuperação de forma isolada, com um conjunto de perguntas de referência, antes de avaliar a resposta final.
    
- Respeitar permissões já na consulta: um usuário não deve receber, nem indiretamente, trechos de documentos aos quais não tem acesso.
    
- Monitorar latência e custo por consulta desde o início, e não apenas quando o volume crescer.
    

## 3\. Integração e observabilidade sustentam a confiança

Uma aplicação de RAG não vive isolada. Ela conversa com APIs internas, sistemas de autenticação, filas e bancos de dados. Na prática, trato esse serviço como qualquer outro backend crítico: contratos claros, tratamento de falhas, timeouts, tentativas controladas e rastreabilidade de ponta a ponta.

Para aplicações com LLM, a observabilidade precisa ir além das métricas tradicionais. É fundamental conseguir responder, para cada interação: quais trechos foram recuperados, qual prompt foi enviado, qual versão do índice e do modelo estava em uso e qual foi a resposta gerada. Sem essa rastreabilidade, investigar uma resposta incorreta vira adivinhação.

## 4\. Governança dos dados enviados ao modelo

Todo trecho recuperado e todo dado digitado pelo usuário pode acabar no contexto enviado a um provedor de LLM. Isso exige decisões explícitas sobre quais dados podem sair do ambiente da empresa e em que formato.

Esse tema me motivou a desenvolver o DataShield CLI, um projeto open source voltado à privacidade de dados em fluxos com LLMs ([github.com/wmeireles/DataShield-CLI](http://github.com/wmeireles/DataShield-CLI)). A lógica é simples: dados sensíveis devem ser identificados e tratados antes de chegar ao modelo, e não depois de um incidente.

## 5\. Humanos no circuito onde o risco é alto

Nem toda resposta precisa de revisão humana, mas algumas precisam. Na MigraFlow, empresa que fundei, aplicamos esse princípio de forma rígida: agentes de IA apoiam a avaliação de migrações de banco de dados, e nenhuma entrega chega ao cliente sem revisão humana. A IA amplia a capacidade da equipe; a responsabilidade técnica continua sendo das pessoas.

Esse mesmo raciocínio vale para RAG: identificar os fluxos em que um erro tem consequência relevante e desenhar, desde o início, pontos de validação, indicação de fontes e caminhos claros de escalonamento.

## Conclusão

RAG em produção é, acima de tudo, um exercício de engenharia de software e de dados. O modelo de linguagem é uma peça importante, mas a confiabilidade vem da ingestão bem feita, da recuperação mensurável, da integração robusta, da governança dos dados e da revisão humana nos pontos certos.

Nas próximas edições, pretendo aprofundar cada um desses temas, com foco em arquitetura e em decisões práticas.

**E na sua experiência: qual etapa tem sido o maior gargalo para levar aplicações com RAG à produção — ingestão, recuperação, avaliação ou governança dos dados?**

---

*Publicado originalmente no [LinkedIn](https://www.linkedin.com/pulse/rag-em-produ%C3%A7%C3%A3o-o-que-separa-um-prot%C3%B3tipo-de-sistema-willian-meireles-twfcf).*

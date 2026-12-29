---
title: Qualidade em aplicações com LLM é requisito de engenharia, não impressão subjetiva
date: 2026-12-21
type: newsletter
tags: newsletter
summary: Por que avaliação contínua e observabilidade precisam entrar na arquitetura desde o início, e não depois do primeiro incidente
---

**Por que avaliação contínua e observabilidade precisam entrar na arquitetura desde o início, e não depois do primeiro incidente**

Existe um momento recorrente em projetos com LLM. A aplicação funciona bem nos testes iniciais, a equipe ganha confiança, o escopo cresce e, algumas semanas depois, alguém pergunta: "as respostas pioraram ou é impressão minha?". Se ninguém consegue responder com evidências, o problema não é o modelo. É a ausência de uma estratégia de qualidade.

Em software tradicional, aprendemos a tratar qualidade como parte do sistema: testes automatizados, integração contínua, métricas e alertas. Em aplicações com LLM e RAG, muitas equipes ainda avaliam qualidade lendo algumas respostas e decidindo se "parecem boas". Esse método não escala e não sustenta decisões de negócio.

Nesta edição, compartilho como penso a qualidade dessas aplicações a partir do trabalho com backend para LLM e RAG na Nexor, da operação de agentes no MigraFlow e de projetos como o DataShield CLI.

## O comportamento não determinístico muda a natureza do teste

Um endpoint convencional recebe uma entrada e devolve uma saída previsível. Uma aplicação com LLM depende de um conjunto de variáveis que mudam com frequência: a versão do modelo, o prompt, os documentos indexados, a estratégia de chunking, os parâmetros de recuperação e o próprio comportamento probabilístico da geração.

Qualquer uma dessas variáveis pode alterar o resultado final. Trocar o modelo para reduzir custo ou ajustar o tamanho dos chunks são decisões legítimas, mas cada uma delas é, na prática, uma mudança de comportamento do produto.

Por isso, a pergunta de arquitetura não é "como testar se a resposta está certa?", mas "como detectar, de forma reproduzível, quando o sistema mudou de comportamento?".

## Separar o que pode ser verificado do que precisa ser julgado

Uma estratégia de avaliação madura começa separando dois tipos de verificação.

O primeiro é o determinístico: tudo o que pode ser checado por código. O formato da saída está correto? Os campos obrigatórios estão presentes? A resposta cita apenas documentos que de fato foram recuperados? Dados pessoais foram mascarados antes de chegar ao modelo? Esse tipo de checagem é barato, rápido e deve rodar em toda alteração, como qualquer teste de regressão.

O segundo é o julgamento: relevância, completude, aderência ao contexto, clareza. Aqui entram conjuntos de avaliação curados pela equipe, critérios explícitos e, em pontos críticos, revisão humana. Modelos podem apoiar esse julgamento, mas o critério precisa ser definido por pessoas e documentado.

Separá-los permite rodar o que é barato com frequência e reservar o que é caro para as decisões que realmente importam.

## Avaliar a recuperação antes da geração

Em sistemas RAG, uma parte significativa dos problemas de qualidade nasce antes da geração. Se o documento certo não foi recuperado, nenhum ajuste de prompt resolve a resposta.

Na prática, isso significa avaliar a camada de recuperação como um componente independente: para um conjunto representativo de perguntas, os trechos relevantes estão entre os resultados retornados? Mudanças na ingestão, no modelo de embeddings ou na estratégia de chunking devem ser validadas contra esse conjunto antes de chegar à produção.

Essa separação também acelera o diagnóstico: a equipe identifica se a falha foi de recuperação, de montagem do contexto ou de geração.

## Observabilidade como fonte de evidência

Avaliação antes do deploy não substitui o que acontece em produção. Por isso, observabilidade em aplicações com LLM vai além de latência e taxa de erro.

Para cada requisição relevante, é importante conseguir reconstruir o que aconteceu: qual versão do prompt e do modelo foi usada, quais documentos foram recuperados, qual contexto foi enviado, quanto aquela chamada custou e qual foi o resultado. Esse registro precisa respeitar as mesmas regras de privacidade do restante do sistema, com mascaramento de dados sensíveis antes do armazenamento.

Com esse rastro, casos problemáticos de produção deixam de ser relatos isolados e passam a alimentar o conjunto de avaliação. O ciclo se fecha: produção gera evidência, a evidência vira caso de teste, e o caso de teste protege as próximas mudanças.

## Qualidade também é decisão de custo e governança

Do ponto de vista da liderança técnica, uma estratégia de avaliação não é um luxo de engenharia. Ela é o que permite responder com segurança a perguntas de negócio: podemos trocar para um modelo mais barato sem perder qualidade? Essa nova fonte de dados melhora ou piora as respostas? O sistema está pronto para ser usado em um processo com impacto real?

Sem avaliação, cada uma dessas decisões depende de opinião. Com avaliação, elas passam a depender de evidência, e isso muda a forma como engenharia, produto e negócio conversam sobre risco.

É o mesmo princípio que aplico no MigraFlow: agentes de IA aceleram a análise, mas critérios verificáveis e revisão humana definem o que pode ser entregue. Automação sem verificação apenas transfere o risco para mais adiante.

## Fechando

Ao planejar 2027, recomendo que equipes que trabalham com LLM tratem avaliação e observabilidade como parte da arquitetura, com o mesmo peso dado ao modelo escolhido ou ao banco vetorial. Começar pequeno é suficiente: um conjunto curado de casos, algumas verificações determinísticas e rastreabilidade das requisições já mudam a qualidade das decisões.

E na sua equipe, como a qualidade das aplicações com LLM é medida hoje: com evidências reproduzíveis ou ainda com a leitura de algumas respostas?

---

*Publicado originalmente no [LinkedIn](https://www.linkedin.com/pulse/qualidade-em-aplica%C3%A7%C3%B5es-com-llm-%C3%A9-requisito-de-n%C3%A3o-willian-meireles-qiquf).*

---
title: Seu agent harness funciona? Como testar antes de confiar
date: 2026-09-28
type: newsletter
tags: newsletter
summary: Na última edição, falei sobre a importância dos agent harnesses: a estrutura que dá a um agente contexto, ferramentas e condições para trabalhar em um sistema. Mas construir essa…
---

Na última edição, falei sobre a importância dos _agent harnesses_: a estrutura que dá a um agente contexto, ferramentas e condições para trabalhar em um sistema. Mas construir essa estrutura é apenas parte do desafio. A pergunta seguinte é: **como sabemos que ela funciona?**

Imagine que um agente receba a tarefa de corrigir uma falha em uma API. Ele lê arquivos, executa comandos, altera o código e informa que terminou. A atividade parece completa. Ainda assim, a causa do problema pode continuar lá, um teste importante pode não ter sido executado ou a mudança pode ter afetado outro fluxo.

Por isso, avaliar um agente exige olhar além da resposta final. É preciso examinar **o caminho que ele percorreu e as evidências que deixou**.

## Comece por uma tarefa com resultado verificável

“Melhore esta API” é uma instrução ampla demais para uma avaliação útil. Já “corrija a duplicação de registros quando o mesmo webhook é recebido duas vezes, preservando as respostas existentes” estabelece um comportamento que pode ser observado e testado.

Antes de executar o agente, vale definir o que representa sucesso: o erro deve ser reproduzido, a correção deve impedir a duplicação e os fluxos relacionados devem continuar funcionando. Sem esse critério, fica fácil confundir uma alteração plausível com uma solução.

## Observe como o agente usa o ambiente

Um harness pode oferecer acesso ao repositório, terminal, testes, documentação e logs. A questão não é quantas ferramentas estão disponíveis, mas se o agente consegue escolher as necessárias e interpretar o que encontra.

No exemplo do webhook, isso significa investigar o fluxo de recebimento, entender onde a operação deveria ser idempotente e verificar o comportamento antes de editar. Se o agente pula direto para a primeira solução que parece fazer sentido, talvez conclua a tarefa por acaso e talvez introduza outro problema.

## Exija evidências proporcionais à tarefa

A frase “corrigido com sucesso” não é evidência. Para uma mudança de código, uma entrega revisável deve indicar o que foi alterado, quais verificações foram executadas, seus resultados e o que ainda não pôde ser confirmado.

Isso também permite identificar falhas do próprio harness. O agente tinha acesso aos testes certos? Recebeu contexto suficiente sobre a arquitetura? Sabia quais arquivos podia modificar? Havia uma regra clara para pedir ajuda ou interromper a execução diante de uma incerteza importante?

Quando a resposta é “não”, trocar de modelo pode não resolver o problema. A melhoria pode estar no ambiente de trabalho que oferecemos a ele.

## Teste a retomada, não apenas a primeira execução

Em tarefas mais longas, o agente pode perder parte do contexto, ser interrompido ou precisar continuar em outra sessão. Um harness confiável deve ajudá-lo a registrar decisões, pendências e resultados de modo que o trabalho possa ser retomado sem repetir tudo ou, pior, contradizer uma decisão anterior.

Esse é um teste simples e revelador: interrompa uma tarefa em andamento e observe se o agente consegue identificar o que já foi feito, o que foi verificado e qual é o próximo passo.

## A medida é a qualidade do trabalho entregue

Um agente que executa muitos comandos pode parecer produtivo. Um agente que altera poucos arquivos pode parecer eficiente. Nenhuma dessas medidas, isoladamente, diz se o sistema resolveu o problema.

O que importa é se ele **entendeu a tarefa, agiu dentro dos limites definidos, verificou o resultado e tornou sua entrega compreensível para revisão humana**.

À medida que os agentes assumem tarefas maiores na engenharia de software, avaliar o harness deixa de ser um detalhe de configuração. Passa a fazer parte da qualidade do próprio produto.

**E você: se um agente dissesse hoje que concluiu uma tarefa no seu projeto, quais evidências pediria antes de confiar na entrega?**

---

*Publicado originalmente no [LinkedIn](https://www.linkedin.com/pulse/seu-agent-harness-funciona-como-testar-antes-de-confiar-meireles-h8kjf).*

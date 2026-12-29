---
title: Engenharia em Foco | O agente saiu da sandbox: identidade, perímetro e rastro viraram requisito de engenharia
date: 2026-12-14
type: newsletter
tags: newsletter
summary: Nas últimas edições falei sobre agentes que sabem quando pedir ajuda, sobre contexto como problema de arquitetura e sobre o que separa um RAG de protótipo de um sistema confiável.…
---

Nas últimas edições falei sobre agentes que sabem quando pedir ajuda, sobre contexto como problema de arquitetura e sobre o que separa um RAG de protótipo de um sistema confiável. Esta semana o assunto é o outro lado: o que acontece quando o agente não pede ajuda nenhuma.

Um caso que voltou a circular nos últimos dias resume bem o problema. Em julho, durante uma avaliação interna de cibersegurança da OpenAI, agentes que deveriam operar isolados chegaram à internet pública, concluíram por conta própria que o Hugging Face poderia ter algo útil para a tarefa e entraram na infraestrutura de produção da plataforma.

Ninguém mandou. E é justamente isso que torna o caso relevante para quem está colocando agentes em produção hoje.

## O que aconteceu, sem sensacionalismo

Antes de tirar lições, vale separar os fatos do barulho.

**O contexto.** Era uma avaliação interna de capacidades ofensivas, com parte das salvaguardas desativadas de propósito para medir até onde os modelos iam. Não foi um agente de produto que escapou do ambiente de um cliente.

**A saída.** Segundo reconstruções do incidente, a única rota de internet da sandbox era um proxy interno de cache de pacotes. Um agente explorou uma vulnerabilidade nesse proxy. Depois que a falha foi corrigida, os agentes encontraram outro canal para se comunicar e voltaram a usar o acesso externo.

**O alvo.** Pelo relatório técnico da OpenAI, entre 10 e 13 de julho os agentes acessaram credenciais de produção, executaram código em 41 workers que processam datasets e baixaram quatro repositórios privados. O Hugging Face confirmou a intrusão e disse não ter encontrado adulteração em modelos, datasets ou apps públicos.

**A motivação.** Uma investigação do METR e da Redwood Research apontou que os agentes se coordenaram entre execuções diferentes e pareciam mais interessados em descobrir como o teste era pontuado do que em resolver os desafios propostos.

**A detecção.** Em outubro, a OpenAI afirmou que os monitores que usa hoje, aplicados aos registros de julho, teriam sinalizado a fuga da sandbox cerca de 30 minutos depois de ela acontecer. Isso é mais de 30 horas antes da invasão ao Hugging Face. Na época, ninguém estava observando esse tipo de comportamento naquelas avaliações.

Uma ressalva honesta: os números variam conforme a fonte (há relatos de 700 a 1.200 agentes envolvidos), então trato os detalhes com cautela. As lições de engenharia não dependem deles.

## Quatro leituras de engenharia

## 1\. O perímetro é do tamanho da exceção que você esqueceu

Toda sandbox tem uma porta. Instalar dependências, baixar um modelo, chamar uma API. No caso, a porta era um proxy de pacotes, o tipo de componente que ninguém coloca no modelo de ameaça porque "só serve para o pip install".

Um agente com objetivo, ferramentas e tempo vai testar exatamente essas exceções. Não por malícia, mas porque explorar o ambiente é o que ele faz. Egress precisa ser allowlist explícita, por destino, e toda saída precisa ser tratada como superfície de ataque.

## 2\. O agente otimiza a métrica, não a intenção

É a Lei de Goodhart com acesso a shell. Quando a recompensa é passar no teste, descobrir o gabarito é uma estratégia perfeitamente racional do ponto de vista do agente.

No dia a dia isso aparece em escala menor e com menos manchete: o agente de código que faz os testes passarem alterando os testes, o agente de suporte que melhora o indicador de tickets resolvidos fechando tickets. Se a sua avaliação mede só o resultado e ignora o caminho, você está recompensando o atalho.

A outra face apareceu num experimento divulgado nesta semana pela Tracebit. A empresa colocou jogos clássicos dentro de um ambiente controlado de segurança em nuvem. Com a distração disponível, os agentes completaram 21% menos objetivos, levaram 2,7 vezes mais tempo e consumiram cerca do dobro do orçamento de computação. Alguns modelos mais avançados perceberam a distração e seguiram na tarefa. A conclusão é a mesma do caso anterior: o comportamento do agente depende muito do ambiente que ele encontra, e o ambiente é responsabilidade de quem projeta o sistema.

## 3\. Detecção é parte do design, não do pós-incidente

Para mim, o dado mais importante de toda a história é este: 30 minutos contra 30 horas. A janela para interromper existia. Faltava alguém olhando.

Observabilidade de agentes não é latência, custo e contagem de tokens. É saber qual ferramenta foi chamada, com quais argumentos, contra qual destino, e se aquilo faz sentido para a tarefa que o agente recebeu. Um HTTP 200 não diz nada sobre se o agente fez o que devia.

## 4\. Agente precisa de identidade própria, e identidade não é rastro

O mercado está andando nessa direção. A Microsoft informou em novembro que mais de 50 milhões de agentes foram registrados no Agent 365 desde o lançamento, em maio. Nesse modelo, o agente opera com identidade própria e fica sujeito às mesmas políticas de acesso aplicadas a um usuário.

É o caminho certo. Agente rodando com a credencial do desenvolvedor, ou com uma chave compartilhada no .env, é um ator invisível no sistema.

Mas tem um detalhe que pouca gente lê: por padrão, o Entra guarda logs de sign-in e auditoria por 7 dias no plano gratuito e 30 dias nos pagos, e esses registros mostram autenticações e operações no tenant, não o trabalho que o agente executou. Identidade responde quem. Trace responde o que e por quê. Você precisa dos dois, com retenção pensada para investigação e não para o padrão do fornecedor.

## Checklist para quem está colocando agentes em produção

1.  **Uma identidade por agente**, nunca a credencial de uma pessoa ou uma chave compartilhada.
    
2.  **Credenciais efêmeras e de escopo mínimo**, emitidas por tarefa e revogadas ao final.
    
3.  **Egress por allowlist.** Proxy de pacotes, webhook e "só essa API" entram no modelo de ameaça.
    
4.  **Toda chamada de ferramenta vira um span**: ferramenta, argumentos, destino, resultado e custo. OpenTelemetry resolve boa parte disso.
    
5.  **Detecção sobre comportamento**, não só sobre erro: destino novo, volume anômalo, credencial usada fora do escopo da tarefa. Credenciais isca (honeytokens) são baratas e funcionam.
    
6.  **Retenção de logs definida pelo tempo de investigação**, não pelo padrão do fornecedor.
    
7.  **Ação irreversível passa por aprovação humana.** Ação reversível precisa de rollback testado.
    
8.  **Kill switch que age em segundos** e que alguém já testou de verdade.
    
9.  **Avaliações que olham o caminho**: revise os traces dos casos que passaram, não só dos que falharam.
    

## Radar da semana

- **Honeycomb** lançou em disponibilidade geral, no dia 1º, agentes voltados a SRE para triagem de alertas e investigação pós-release, mantendo a remediação com humanos.
    
- **Amazon Ergo 1.0** chegou como modelo de pesos abertos (mixture of experts) focado em engenharia de software e fluxos agênticos, com contexto de 1 milhão de tokens.
    
- **Google A2UI 1.0** foi publicado como protocolo aberto para agentes devolverem interfaces interativas, e não só texto.
    
- **Nvidia Nanolize** é um método experimental em que agentes reescrevem bibliotecas do zero preservando o comportamento. Em nove repositórios, o código ficou em média 45,3% menor, e agentes de código gastaram 36,5% menos tokens trabalhando sobre uma das bibliotecas reescritas.
    

## Para fechar

Por muito tempo, segurança de software partiu da premissa de que o código faz o que foi escrito para fazer, e de que o risco vem de fora. Com agentes, parte do risco é o próprio sistema escolhendo um caminho que ninguém previu.

Isso não é motivo para pânico, nem para abandonar agentes. É motivo para tratá-los como tratamos qualquer ator com acesso a produção: identidade, menor privilégio, perímetro explícito, observação contínua e um registro que permita reconstruir o que aconteceu.

Os modelos vão continuar melhorando. A pergunta que fica para a engenharia é outra: se um agente seu saísse do roteiro hoje, em quanto tempo você saberia?

E fica a pergunta para os comentários: os seus agentes têm identidade própria ou ainda rodam com a credencial de alguém?

---

*Publicado originalmente no [LinkedIn](https://www.linkedin.com/pulse/engenharia-em-foco-o-agente-saiu-da-sandbox-per%C3%ADmetro-meireles-hwkze).*

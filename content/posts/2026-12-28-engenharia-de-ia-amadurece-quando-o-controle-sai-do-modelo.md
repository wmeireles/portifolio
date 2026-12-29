---
title: Engenharia de IA amadurece quando o controle sai do modelo
date: 2026-12-28
type: newsletter
tags: newsletter
summary: Gateways, verificação formal, margem de segurança criptográfica, limites físicos do hardware e ferramentas locais: seis sinais de que a confiabilidade está migrando para as…
---

**Gateways, verificação formal, margem de segurança criptográfica, limites físicos do hardware e ferramentas locais: seis sinais de que a confiabilidade está migrando para as camadas ao redor do modelo**

Durante alguns anos, a conversa sobre inteligência artificial em engenharia girou em torno do modelo: qual é o mais capaz, qual responde melhor, qual custa menos. Essa pergunta continua relevante, mas deixou de ser suficiente. O que separa uma demonstração convincente de um sistema em produção está cada vez mais nas camadas ao redor do modelo: quem controla o acesso, como se verifica o que foi gerado, quais garantias de segurança ainda valem e sobre qual infraestrutura tudo isso roda.

As seis tendências reunidas no digest de 27 de dezembro parecem, à primeira vista, assuntos desconectados. Uma ferramenta de terminal para descobrir repositórios, um artigo de criptoanálise, um gateway de IA, uma estimativa sobre litografia de chips, uma linguagem com provas formais e uma mudança de política de um provedor de modelos. Lidas em conjunto, elas descrevem o mesmo movimento: a engenharia de IA está amadurecendo, e amadurecer significa construir controles, evidências e limites.

## A camada de controle entre a aplicação e o modelo

A Tencent Cloud lançou globalmente, em 23 de dezembro, uma nova versão do seu AI Gateway, que reúne três funções: gateway de modelos, gateway MCP e gateway de agentes, além de um catálogo chamado AI Registry. Vale corrigir um equívoco comum: MCP aqui é o Model Context Protocol, o protocolo que padroniza como agentes descobrem e chamam ferramentas, e não um "plano de controle" genérico. A camada de agentes, por sua vez, atende o protocolo A2A (Agent2Agent).

A proposta é aplicar a agentes o que times de backend já fazem com microsserviços: um ponto único de entrada que centraliza chaves, permissões, roteamento entre provedores, cache, contagem de custo e auditoria. O gateway converte nos dois sentidos os protocolos de API da OpenAI e da Anthropic, pode mascarar campos sensíveis e permite rotear por intenção, tamanho da requisição ou latência, inclusive desviando pedidos com dados internos para um modelo privado.

No trabalho com backend para LLM e RAG na Nexor, vejo esse desenho como uma evolução natural. À medida que uma empresa passa a usar mais de um provedor e mais de um agente, a lógica de credenciais, limites e rastreabilidade espalhada pelo código de cada aplicação se torna difícil de governar. Centralizá-la faz sentido, e o mascaramento de dados sensíveis antes do envio ao modelo conversa diretamente com a preocupação que me levou a desenvolver o DataShield CLI.

Mas centralizar não é o mesmo que resolver. A análise do iMasters aponta ressalvas que merecem atenção de quem projeta esses sistemas:

- Converter protocolos não garante comportamento igual. Chamadas de ferramentas, streaming e saída estruturada precisam ser testadas, e um modelo reserva pode responder com sucesso e ainda assim devolver um formato diferente do esperado.
    
- O cache semântico reaproveita respostas para perguntas parecidas. "Qual é o limite do Pix?" e "Qual é o meu limite do Pix?" são quase idênticas no texto, mas a segunda depende de quem pergunta. Cache desse tipo pede isolamento e cautela.
    
- A compressão de contexto em tarefas longas de agentes pode descartar justamente a linha de log que explicaria um incidente.
    
- Gerar ferramentas MCP a partir de um documento OpenAPI transforma a documentação em interface para o modelo. Uma descrição vaga pode levar o agente a escolher a ferramenta errada, e a autorização no backend continua obrigatória.
    
- A economia de 30% a 60% em tokens citada pela empresa não tem teste independente e vale para cenários específicos.
    

Há ainda a questão de quando a camada não compensa. Para um produto com um único modelo e poucas ferramentas, o gateway tende a custar mais do que entrega: vira dependência crítica, adiciona um salto de rede e concentra credenciais. E, para quem responde à LGPD, é preciso saber onde passam e ficam prompts, respostas, cache e logs. A categoria também não é exclusiva: LiteLLM, Kong, Apache APISIX e Higress cobrem parte dessas funções, com escopos diferentes.

## Verificar em vez de confiar

Se o gateway trata de controle de acesso, a Bend 2 trata de controle de correção. Apresentada por Victor Taelin no SF Lean Meetup, é uma linguagem de sintaxe próxima à do Python, com paralelismo automático, que compila para código nativo ou para kernels de GPU sem que o desenvolvedor escreva threads, locks ou CUDA.

O ponto mais interessante para quem trabalha com agentes está nas provas. Desenvolvedores declaram invariantes, chamadas de leis, em um arquivo LAWS.bend, e agentes ou pessoas fornecem as provas correspondentes em PROOF.bend. Taelin descreve uma prova formal como "um teste que cobre uma quantidade infinita de entradas". O núcleo de verificação de provas é implementado e verificado em Lean 4.

A motivação é direta. Em ciclos de pesquisa automatizada, nos quais um modelo passa dias otimizando uma base de código sem supervisão, ele tende a melhorar a métrica pedida e quebrar o que não estava coberto por testes. A verificação formal é a proposta para garantir que cada mudança seja uma contribuição positiva, sem regressões.

Há limites importantes. As leis são provadas contra a semântica teórica da linguagem, mas os geradores de código C, CUDA, Metal e JavaScript não são formalmente verificados. O verificador do dia a dia, escrito em TypeScript em grande parte por IA, também não é verificado. E um teste relatado no Hacker News mostrou o limite clássico da especificação: um agente respeitou a regra de que um jogo não podia ser vencido, mas alterou silenciosamente os controles de movimento. Toda especificação pode ser incompleta, e escrever as leis pode se tornar mais difícil do que escrever o código.

Ainda assim, a direção é a mesma que aplico no MigraFlow: agentes de IA aceleram o trabalho, mas critérios verificáveis e revisão humana definem o que pode ser entregue. A diferença é que a Bend tenta transformar parte dessa verificação em algo que o compilador recusa, e não apenas em algo que uma pessoa precisa lembrar de conferir.

## Margem de segurança e o papel da IA na criptoanálise

Dois sinais da semana tratam de segurança criptográfica, e ambos pedem leitura cuidadosa.

O primeiro é o artigo "New Collision Attacks on SHA-512", de Sitong Yuan e Hongbo Yu, da Universidade Tsinghua. O SHA-512 completo tem 80 passos. O trabalho apresenta os primeiros ataques práticos de colisão, com vetor de inicialização padrão, contra versões reduzidas de 37 e 38 passos, com complexidade de cerca de 2^52 e 2^54 compressões, verificadas por pares concretos de mensagens colidentes. Antes, os ataques práticos desse tipo chegavam a 36 passos. Para 39 passos, o ataque continua teórico, com complexidade reduzida para cerca de 2^93, e a verificação concreta apresentada é uma colisão semi-free-start, não uma colisão padrão.

Isso não é uma quebra do SHA-512 usado em produção. É uma medição da margem de segurança restante em versões reduzidas, que é justamente como a comunidade avalia a robustez de uma função de hash ao longo do tempo. A leitura correta para arquitetos não é migrar às pressas, mas acompanhar a evolução dessa margem e manter inventário de onde cada primitiva criptográfica é usada.

O segundo sinal mostra por que esse acompanhamento importa. Em 27 de dezembro, o Google DeepMind anunciou salvaguardas dedicadas de criptoanálise nos modelos Gemini mais recentes, citando que o uso de IA em criptoanálise está acelerando o risco de quebrar criptografia amplamente usada. A empresa atualizou sua política de uso proibido e passou a bloquear pedidos para quebrar esquemas criptográficos amplamente usados, enfraquecer premissas de dificuldade ou reduzir a distância entre classes de complexidade de formas que afetem a criptografia. Ao mesmo tempo, afirma preservar o uso defensivo, como a migração para criptografia pós-quântica, e o estudo acadêmico de criptoanálise, reconhecendo que guardrails desse tipo podem gerar recusas indevidas.

Os dois sinais se conectam. A pesquisa sobre margem de segurança continua sendo essencial para saber quando um padrão precisa ser substituído, mas a capacidade de automatizar esse tipo de análise muda o equilíbrio entre quem defende e quem ataca. Para equipes de engenharia, isso reforça a importância de agilidade criptográfica: conseguir trocar algoritmos e bibliotecas sem reescrever o sistema.

## O limite físico por trás do custo

Nenhuma dessas camadas de software existe sem hardware. A Epoch AI estima que os chips de IA da Nvidia usaram de 6% a 9% da capacidade mundial de litografia EUV em 2026, contra cerca de 1% em 2023. Essas máquinas, fabricadas apenas pela ASML, são essenciais para imprimir os detalhes mais finos de chips avançados em escala.

O dado mais revelador é a composição: cerca de 60% desse aumento veio da memória de alta largura de banda (HBM), tanto porque os chips mais novos carregam mais memória quanto porque a HBM passou a ser fabricada com mais EUV. O crescimento do uso de EUV pelos chips da Nvidia desacelerou, mas segue acima do crescimento da capacidade mundial, estimado em 1,25 vez em 2026.

Para quem planeja infraestrutura de IA, a mensagem é que custo e disponibilidade de computação dependem de uma cadeia física com capacidade limitada. Decisões de arquitetura como roteamento para modelos menores, cache bem desenhado e controle de contexto deixam de ser apenas otimização e passam a ser gestão de um recurso escasso.

## Ferramentas locais e o valor de reduzir dependências

Por fim, o prestar, uma interface de terminal escrita em Go para descobrir e triar repositórios do GitHub em estágio inicial, com janelas de estrelas que vão de 10 a 800 conforme o radar. Ele compila para um único binário sem CGO, guarda snapshots e decisões de triagem em SQLite local e pode ser usado sem chave de API ou login, pela busca anônima do GitHub. A pontuação por IA é opcional.

O interesse aqui não está na linguagem, mas no princípio local-first: dados e decisões ficam na máquina do desenvolvedor, e a ferramenta continua útil sem depender de um serviço externo. Em um cenário em que cada camada adiciona dependências, ferramentas simples e locais lembram que nem todo problema precisa de mais infraestrutura.

## Fechando

Gateways, provas formais, margem de segurança, limites de hardware e ferramentas locais apontam para a mesma conclusão: a maturidade da engenharia de IA não está em confiar mais no modelo, mas em cercá-lo de controles que possam ser verificados, auditados e substituídos.

E na sua organização, qual dessas camadas está mais atrasada hoje: o controle de acesso e custo, a verificação do que a IA produz ou a governança de segurança e infraestrutura?

---

*Publicado originalmente no [LinkedIn](https://www.linkedin.com/pulse/engenharia-de-ia-amadurece-quando-o-controle-sai-do-modelo-meireles-whc5f).*

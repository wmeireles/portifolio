---
title: Engenharia em Foco | O desafio da inteligência artificial não é apenas saber agir, mas saber quando não agir
date: 2026-11-30
type: newsletter
tags: newsletter
summary: Nos últimos meses, tenho acompanhado muitas discussões sobre agentes autônomos, geração de código e a capacidade da inteligência artificial de executar tarefas cada vez mais…
---

Nos últimos meses, tenho acompanhado muitas discussões sobre agentes autônomos, geração de código e a capacidade da inteligência artificial de executar tarefas cada vez mais complexas.

Mas algumas notícias desta semana me fizeram pensar em outra questão: será que estamos dedicando atenção suficiente aos limites desses sistemas?

Um experimento com automação residencial mostrou a importância de ensinar um modelo a recusar determinadas ações. Donald Knuth precisou suspender temporariamente o recebimento de novas correções para seus livros devido ao volume de contribuições impulsionado por LLMs. Um sistema automatizado de produção de conteúdo decidiu não publicar um vídeo porque ele não atendia às próprias regras de negócio.

Também tivemos novidades sobre inteligência artificial aplicada à medicina, uma discussão sobre propriedade digital envolvendo a Audible e um projeto de simulação física que demonstra o valor dos fundamentos da programação.

São acontecimentos bastante diferentes, mas que oferecem reflexões importantes sobre como estamos construindo e utilizando tecnologia.

1\. Ensinando uma inteligência artificial a dizer não

Um dos artigos mais interessantes da semana foi publicado no HackerNoon, apresentando um experimento chamado Act-or-Ask.

O autor desenvolveu um pequeno modelo de inteligência artificial capaz de decidir como responder a solicitações em um ambiente residencial inteligente.

O modelo trabalha com três possibilidades:

ACT: executar a solicitação imediatamente.

ASK: solicitar autorização humana antes de continuar.

DECLINE: recusar a execução e informar o responsável.

Para construir o experimento, o autor começou classificando manualmente 176 situações domésticas, considerando informações como identidade, localização, horário, condições ambientais e regras da residência.

Imagine uma casa inteligente em que um agente possui autorização para controlar iluminação, temperatura, fechaduras e equipamentos eletrônicos.

Reduzir a intensidade das luzes pode ser uma operação simples. Destrancar uma porta durante a madrugada exige outro nível de análise.

A diferença não está necessariamente na capacidade técnica de executar essas ações, mas nas condições em que elas devem ser permitidas.

Esse é um problema que considero extremamente relevante para a engenharia de agentes.

Quando disponibilizamos ferramentas para uma LLM, estamos ampliando sua capacidade de interagir com sistemas externos. Entretanto, precisamos estabelecer mecanismos que determinem quando essas ferramentas podem ser utilizadas.

Uma possível arquitetura envolve autenticação, políticas de autorização, validação de parâmetros, classificação de risco, aprovação humana e registro das operações executadas.

O modelo pode auxiliar na interpretação da solicitação, mas as restrições críticas precisam ser garantidas por mecanismos determinísticos, externos à própria LLM.

Não podemos depender exclusivamente da interpretação de um prompt para impedir uma operação potencialmente perigosa.

Esse é um dos motivos pelos quais conceitos como Agent Harness e Human-in-the-Loop estão ganhando importância.

Construir um agente autônomo não significa entregar controle irrestrito a um modelo. Significa projetar um ambiente em que a autonomia seja compatível com as responsabilidades atribuídas ao sistema.

2\. Donald Knuth e o novo gargalo da produtividade com IA

Donald Knuth, uma das figuras mais importantes da história da ciência da computação e autor de The Art of Computer Programming, anunciou uma suspensão temporária no recebimento de novas notificações de erros em seus livros.

Durante mais de cinquenta anos, Knuth incentivou leitores a enviarem correções para suas publicações.

Com a popularização dos modelos de linguagem, entretanto, o volume dessas contribuições cresceu a ponto de ultrapassar sua capacidade de revisão.

Segundo Knuth, uma análise por amostragem indicou que grande parte dos erros recentemente reportados correspondia a problemas que outras pessoas já haviam identificado.

A partir de 25 de novembro de 2026, novos relatórios passaram a ficar temporariamente suspensos até que as listas de erros conhecidos sejam atualizadas.

Esse caso ilustra um problema que estamos começando a enfrentar também dentro das equipes de desenvolvimento.

A inteligência artificial aumenta nossa capacidade de produzir conteúdo, código, documentação e análises. Mas a capacidade de verificar a qualidade dessas entregas não necessariamente cresce na mesma proporção.

Imagine uma equipe que utiliza agentes para analisar repositórios e gerar relatórios de possíveis problemas.

Se cada agente produzir dezenas de apontamentos sem verificar duplicidades, contexto e relevância, o resultado pode ser um aumento significativo do trabalho de revisão.

Em vez de reduzir a carga operacional, a automação acaba transferindo o esforço para outra etapa do processo.

Essa discussão deveria fazer parte da maneira como avaliamos ferramentas de desenvolvimento assistidas por IA.

Métricas como quantidade de código produzido, número de tarefas executadas e volume de contribuições precisam ser acompanhadas por indicadores de qualidade, retrabalho e esforço de validação.

Produzir mais não significa necessariamente entregar mais valor.

Em alguns casos, a melhor contribuição de um agente pode ser eliminar uma análise redundante antes mesmo que ela chegue ao responsável pela revisão.

3\. Um vídeo de 99 segundos que não foi publicado por causa de uma regra de negócio

Um relato publicado no DEV Community apresentou um exemplo simples, mas muito interessante, sobre confiabilidade em sistemas automatizados.

Uma redação utiliza um pipeline para produzir diariamente vídeos sobre a previsão do tempo.

O processo envolve coleta de dados meteorológicos, geração de conteúdo, narração, renderização e publicação automática.

Existe uma regra explícita: cada vídeo precisa ter entre 60 e 90 segundos.

Durante uma execução, o conteúdo produzido ficou com 99,6 segundos.

As informações meteorológicas estavam corretas. A narração havia sido produzida. Os elementos visuais estavam preparados. Entretanto, a duração excedia o limite estabelecido.

O sistema interrompeu o processo e não publicou o vídeo.

Também não substituiu o conteúdo por uma previsão antiga nem realizou uma nova tentativa naquela mesma execução.

O que considero interessante nesse caso é que, tecnicamente, o sistema funcionou conforme o planejado.

A ausência de publicação não representou uma falha do mecanismo de validação. Representou o cumprimento de uma regra de negócio.

Existe uma diferença importante entre executar um processo e entregar um resultado válido.

Em aplicações de inteligência artificial, especialmente aquelas que utilizam agentes, é comum concentrarmos esforços na geração do resultado e deixarmos sua validação em segundo plano.

Um agente pode produzir um relatório aparentemente correto, gerar uma consulta SQL ou desenvolver uma funcionalidade completa. Isso não significa que o resultado atende aos requisitos estabelecidos.

Dentro de uma arquitetura de software, podemos implementar quality gates para verificar essas condições antes de permitir que o processo avance.

Em uma migração de banco de dados, por exemplo, a execução pode ser considerada tecnicamente concluída, mas a entrega precisa permanecer bloqueada caso existam divergências de integridade, registros ausentes ou incompatibilidades não resolvidas.

A correção deve acontecer na origem do problema, e não simplesmente na flexibilização dos critérios de aprovação.

Esse tipo de decisão pode parecer pequeno, mas é justamente o que diferencia uma automação experimental de um sistema confiável em produção.

4\. Ant Group apresenta novos modelos especializados em inteligência artificial médica

O Ant Group disponibilizou os pesos de novos modelos da família LingSante, voltada à inteligência artificial aplicada à saúde.

O principal modelo apresentado, LingSante-3.1-flash, possui uma arquitetura Mixture-of-Experts e características técnicas relevantes:

\* 560 bilhões de parâmetros totais.

\* Aproximadamente 25 bilhões de parâmetros ativos por token.

\* Janela de contexto de até um milhão de tokens.

\* Distribuição dos pesos sob licença MIT.

O modelo foi desenvolvido para atividades relacionadas ao raciocínio médico, pesquisa de informações e utilização de ferramentas em fluxos especializados.

A arquitetura Mixture-of-Experts permite que apenas uma parte dos especialistas internos seja ativada durante o processamento de cada token.

Isso possibilita construir modelos com grande capacidade total sem utilizar todos os parâmetros simultaneamente em cada operação.

Entretanto, a redução da quantidade de parâmetros ativos não significa que um modelo desse porte possa ser executado facilmente em qualquer computador.

A infraestrutura necessária continua sendo significativa, especialmente em ambientes que exigem desempenho e disponibilidade.

Outro aspecto interessante é a especialização.

Durante muito tempo, a discussão sobre inteligência artificial esteve concentrada em modelos generalistas. Agora, modelos voltados a domínios específicos ganham espaço conforme as necessidades das aplicações se tornam mais complexas.

Na medicina, por exemplo, não basta produzir uma resposta linguisticamente convincente.

É necessário considerar qualidade das evidências, contexto clínico, segurança, privacidade e os limites das decisões automatizadas.

Resultados positivos em benchmarks também não equivalem à comprovação de segurança clínica ou à autorização para utilização autônoma em decisões médicas.

Para engenheiros de IA, esse movimento reforça a importância de avaliações específicas para cada domínio.

Uma arquitetura utilizada para atendimento comercial não deve necessariamente seguir os mesmos critérios de avaliação de uma aplicação médica, jurídica ou financeira.

Quanto maior o impacto de uma decisão, mais rigorosos precisam ser os mecanismos de validação e supervisão.

5\. Audible e a discussão sobre quem realmente controla os produtos digitais

Uma publicação do Consumer Rights Wiki trouxe novamente à discussão uma mudança realizada pela Audible em sua plataforma americana.

Segundo o levantamento, consumidores que adquiriram audiolivros utilizando cartão de crédito ou créditos da plataforma deixaram de contar com a opção de baixar diretamente os arquivos pelo site americano.

A alteração já havia sido reportada em agosto de 2026.

Ainda existem alternativas de reprodução e download em determinados aplicativos e dispositivos compatíveis. Portanto, a mudança não representa necessariamente a perda completa de acesso aos títulos adquiridos.

Mesmo assim, ela levanta uma questão importante: qual é a diferença entre adquirir um produto digital e possuir acesso a ele dentro de uma plataforma?

Quando compramos um produto físico, normalmente conseguimos utilizá-lo independentemente da infraestrutura mantida pelo vendedor.

Nos serviços digitais, essa relação pode ser diferente.

O acesso pode depender de autenticação, aplicativos específicos, servidores, formatos proprietários e políticas comerciais.

Para quem trabalha com arquitetura de software, esse cenário também oferece uma reflexão sobre dependência tecnológica.

Ao construir uma solução vinculada a um único fornecedor, precisamos considerar o que acontece caso uma API seja descontinuada, um modelo deixe de estar disponível ou uma política de acesso seja alterada.

Esse problema também existe no ecossistema de inteligência artificial.

Aplicações podem depender de modelos proprietários, serviços de armazenamento, ferramentas de recuperação de contexto e APIs externas.

Projetar mecanismos de exportação, interfaces desacopladas e estratégias de portabilidade pode reduzir parte desses riscos.

Nem sempre é necessário construir uma arquitetura independente de todos os fornecedores. Isso poderia adicionar uma complexidade desnecessária.

Mas é importante compreender quais dependências estamos assumindo e quais seriam as consequências de uma mudança.

6\. Um simulador de areia e a importância dos fundamentos da programação

Entre tantas notícias envolvendo modelos de linguagem e automação, uma publicação do Manual do Usuário chamou atenção pela simplicidade.

Rodrigo Ghedin apresentou um simulador de areia de código aberto que funciona diretamente no navegador.

O projeto permite interagir com aproximadamente 100 mil a 460 mil grãos virtuais, simulando seu comportamento físico conforme o usuário movimenta o mouse ou toca na tela.

É o tipo de projeto que considero interessante porque demonstra quanto trabalho de engenharia pode existir por trás de uma experiência aparentemente simples.

Uma simulação com essa quantidade de elementos exige atenção ao processamento, à representação dos estados, à atualização dos elementos e à renderização.

Em uma implementação desse tipo, decisões relacionadas a estruturas de dados, gerenciamento de memória e complexidade computacional podem determinar se a aplicação funciona de maneira fluida ou não.

Esses fundamentos continuam sendo relevantes mesmo em um mercado cada vez mais orientado pela inteligência artificial.

Ferramentas de geração de código podem ajudar a desenvolver uma solução, mas compreender seu funcionamento é essencial para identificar gargalos, corrigir problemas e avaliar decisões técnicas.

Acredito que esse seja um ponto importante para quem está começando a estudar engenharia de IA.

Aprender a utilizar frameworks, modelos e bibliotecas é necessário. Entretanto, estudar algoritmos, sistemas operacionais, redes, bancos de dados e arquitetura de software continua fazendo diferença.

A inteligência artificial amplia nossas ferramentas. Ela não torna os fundamentos da computação menos importantes.

O que podemos aprender com as notícias desta semana?

Existe uma conexão interessante entre todos esses acontecimentos.

O experimento de automação residencial demonstra a necessidade de estabelecer limites para agentes.

O caso de Donald Knuth evidencia que aumentar a produtividade sem melhorar a capacidade de revisão pode criar novos gargalos.

O pipeline meteorológico mostra que recusar um resultado inválido também faz parte de uma execução bem-sucedida.

Os modelos médicos especializados reforçam a importância de avaliações específicas para cada contexto.

A discussão sobre a Audible destaca os riscos da dependência tecnológica.

E o simulador de areia nos lembra que os fundamentos da computação continuam presentes em praticamente todas as formas de inovação.

Na minha visão, estamos chegando a uma etapa em que a engenharia de IA precisa deixar de olhar apenas para a capacidade de execução dos modelos e dedicar mais atenção à qualidade das decisões que acontecem ao redor deles.

Isso envolve definir contratos, estabelecer regras de negócio, implementar validações determinísticas, monitorar execuções e compreender quais operações exigem participação humana.

São preocupações que já existiam na engenharia de software, mas que ganham uma dimensão diferente quando parte do comportamento do sistema passa a depender de modelos probabilísticos.

Considerações finais

Tenho a impressão de que, durante algum tempo, tratamos a autonomia como o principal objetivo da inteligência artificial.

Quanto menos intervenção humana fosse necessária, mais avançado parecia determinado sistema.

Hoje, acredito que essa percepção precisa ser discutida com mais cuidado.

Em muitos cenários, um agente que interrompe uma operação, solicita uma aprovação ou reconhece que não possui informações suficientes pode ser muito mais útil do que outro que simplesmente continua executando tarefas.

O mesmo vale para os nossos processos de desenvolvimento.

Não precisamos apenas de ferramentas que escrevam mais código, produzam mais relatórios ou executem mais operações. Precisamos de sistemas capazes de transformar essa produtividade em resultados que possam ser compreendidos, verificados e utilizados com confiança.

O desafio não é limitar a inovação.

É criar condições para que ela aconteça de maneira sustentável.

Talvez uma das competências mais importantes do engenheiro de IA nos próximos anos seja justamente saber identificar quais decisões podem ser automatizadas e quais precisam permanecer sob controle humano.

Porque, em determinados momentos, a melhor decisão de um sistema inteligente é não executar absolutamente nada.

Willian Meireles

Engenharia de Software | Engenharia de IA | Fundador do MigraFlow

Referências e leituras complementares

HackerNoon: I Taught a Small Model To Say No to My Smart Home

[https://hackernoon.com/i-taught-a-small-model-to-say-no-to-my-smart-home](https://hackernoon.com/i-taught-a-small-model-to-say-no-to-my-smart-home)

Donald Knuth | Stanford University: Moratorium

[https://cs.stanford.edu/~knuth/moratorium.html](https://cs.stanford.edu/~knuth/moratorium.html)

DEV Community: Our weather video ran 99.6 seconds. Our own rule says 60 to 90.

[https://dev.to/matthew\_douglas\_2fa684680/our-weather-video-ran-996-seconds-our-own-rule-says-60-90-so-thanksgiving-got-no-weather-video-45gg](https://dev.to/matthew_douglas_2fa684680/our-weather-video-ran-996-seconds-our-own-rule-says-60-90-so-thanksgiving-got-no-weather-video-45gg)

MarkTechPost: Ant Group Releases LingSante-3.1-flash

[https://www.marktechpost.com/2026/11/28/ant-group-lingsante-3-1-flash-open-source-medical-ai/](https://www.marktechpost.com/2026/11/28/ant-group-lingsante-3-1-flash-open-source-medical-ai/)

Consumer Rights Wiki: Audible removes download option for purchased audiobooks

[https://consumerrights.wiki/w/Audible\_removes\_download\_option\_for\_purchased\_audiobooks](https://consumerrights.wiki/w/Audible_removes_download_option_for_purchased_audiobooks)

Manual do Usuário: Simulador de areia

[https://manualdousuario.net/simulador-de-areia/](https://manualdousuario.net/simulador-de-areia/)

---

*Publicado originalmente no [LinkedIn](https://www.linkedin.com/pulse/engenharia-em-foco-o-desafio-da-intelig%C3%AAncia-n%C3%A3o-%C3%A9-apenas-meireles-fspdf).*

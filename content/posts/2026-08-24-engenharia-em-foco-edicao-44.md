---
title: Engenharia em Foco | Edição #44
date: 2026-08-24
type: newsletter
tags: newsletter
summary: A inteligência artificial está deixando de ser apenas uma ferramenta de consulta para se tornar uma camada ativa dentro das empresas. Hoje, agentes de IA já conseguem consultar…
---

## MCP: a nova ponte entre a IA e os segredos corporativos

A inteligência artificial está deixando de ser apenas uma ferramenta de consulta para se tornar uma camada ativa dentro das empresas. Hoje, agentes de IA já conseguem consultar bancos de dados, acessar documentos internos, chamar APIs, executar tarefas em ambientes de nuvem e interagir com ferramentas de desenvolvimento.

Para tornar essas integrações possíveis, muitas organizações estão adotando o **Model Context Protocol (MCP)** um padrão aberto que permite conectar modelos de IA a ferramentas e fontes de dados externas.

A conveniência é evidente. O risco também: para realizar essas operações, os servidores MCP frequentemente precisam acessar credenciais, tokens, chaves de API e identidades não humanas. Se essa camada não for protegida adequadamente, ela pode se transformar em um ponto silencioso de exposição de segredos corporativos.

## O que é o MCP?

O Model Context Protocol funciona como uma ponte entre um agente de IA e os sistemas que ele precisa utilizar. Por meio de um servidor MCP, o agente pode receber autorização para:

- consultar informações em bancos de dados;
    
- ler arquivos e documentação interna;
    
- executar chamadas para APIs corporativas;
    
- interagir com serviços de nuvem;
    
- acionar ferramentas de desenvolvimento, operações e segurança.
    

O servidor MCP define quais ferramentas estão disponíveis e quais ações o agente pode executar. Entretanto, para interagir com os sistemas corporativos, ele precisa utilizar credenciais e permissões reais.

É nesse ponto que a segurança precisa ser tratada como prioridade. Um servidor mal configurado pode concentrar acessos privilegiados e se tornar uma porta de entrada para dados e operações críticas.

## Como os segredos podem ser expostos?

## 1\. Credenciais armazenadas em texto simples

Tokens, chaves de API e senhas ainda são frequentemente incluídos em arquivos de configuração, scripts, variáveis de ambiente ou trechos de código.

Esse tipo de prática cria riscos conhecidos: o arquivo pode ser enviado para um repositório Git, incluído em um backup, copiado para outra máquina ou acessado por alguém que não deveria visualizar aquele conteúdo.

Uma credencial exposta pode permitir acesso direto a serviços corporativos, mesmo que o servidor MCP pareça ser apenas um componente intermediário.

## 2\. Proliferação de credenciais

Sem um gerenciamento centralizado, cada servidor ou agente pode acabar mantendo suas próprias credenciais. Com o tempo, cópias dos mesmos tokens se espalham por ambientes de desenvolvimento, testes e produção.

Essa dispersão dificulta o inventário, a auditoria e a rotação. O resultado é um conjunto de segredos antigos, reutilizados e potencialmente válidos por tempo indeterminado.

Quanto maior o número de cópias, maior também é a superfície de ataque.

## 3\. Injeção de prompt

Agentes de IA interpretam o conteúdo que recebem. Isso significa que instruções maliciosas podem ser inseridas em documentos, tickets, páginas da web ou arquivos acessados durante uma tarefa.

Um atacante pode tentar induzir o agente a ignorar suas regras, utilizar uma ferramenta de forma indevida ou revelar informações que deveriam permanecer protegidas.

O risco aumenta quando o agente possui acesso amplo e consegue executar ações sem uma confirmação humana.

## 4\. Permissões excessivas

Durante o desenvolvimento, é comum conceder permissões amplas para evitar problemas de autorização. O perigo surge quando esses acessos chegam à produção sem revisão.

Um agente que precisa apenas consultar dados não deveria ter permissão para excluí-los. Da mesma forma, uma integração que lê informações de um serviço não deveria alterar configurações ou acessar todo o ambiente corporativo.

O princípio do menor privilégio continua sendo essencial inclusive para agentes de IA.

## 5\. Servidores e dependências não confiáveis

O ecossistema MCP está em rápida evolução, e qualquer pessoa pode publicar servidores ou componentes de integração. Isso cria riscos semelhantes aos encontrados em bibliotecas e dependências de software.

Um componente malicioso ou vulnerável pode tentar capturar credenciais, executar comandos no sistema operacional ou explorar os privilégios concedidos pelo usuário.

Antes de instalar um servidor MCP de terceiros, é importante avaliar sua origem, manutenção, reputação, dependências e comportamento durante a execução.

## Como proteger os segredos corporativos

A adoção do MCP deve ser acompanhada por controles de segurança específicos para essa nova camada de integração.

## Centralize o gerenciamento de segredos

Evite armazenar credenciais diretamente no código, em arquivos de configuração ou em repositórios. Utilize um gerenciador de segredos com controle de acesso, auditoria e políticas de rotação.

## Prefira credenciais de curta duração

Tokens emitidos sob demanda e com expiração automática reduzem a janela de oportunidade para um atacante. Mesmo que uma credencial seja comprometida, seu período de utilização será limitado.

## Aplique o menor privilégio

Cada agente deve acessar apenas os sistemas, dados e operações necessários para executar sua tarefa. Permissões devem ser específicas, revisadas regularmente e separadas por ambiente.

## Mantenha um humano envolvido em ações sensíveis

Operações como excluir dados, modificar permissões, revelar segredos ou publicar em produção devem exigir confirmação explícita. Esse ponto de controle pode impedir que uma instrução maliciosa se transforme em um incidente grave.

## Registre e audite todas as ações

É fundamental saber quais ferramentas foram acionadas, quais dados foram acessados, qual identidade realizou a operação e em que momento isso ocorreu.

Logs completos ajudam na detecção de comportamentos anômalos, na investigação de incidentes e no atendimento a requisitos de conformidade.

## Mantenha um inventário dos servidores MCP

Uma organização não consegue proteger aquilo que não conhece. O inventário deve incluir servidores oficiais, integrações criadas por equipes de desenvolvimento, ambientes de teste e componentes experimentais.

A visibilidade reduz o risco de existirem servidores esquecidos, executando com credenciais ativas e sem supervisão adequada.

## Checklist antes de colocar um servidor MCP em produção

Antes de liberar uma integração, responda às seguintes perguntas:

- As credenciais estão fora do código e dos arquivos locais?
    
- Existe um responsável pelo servidor MCP?
    
- Os tokens possuem validade curta e rotação automática?
    
- As permissões estão limitadas ao mínimo necessário?
    
- As ações realizadas pelo agente são registradas?
    
- Existe aprovação humana para operações de alto impacto?
    
- O servidor e suas dependências foram avaliados?
    
- O componente está incluído no inventário de ativos da organização?
    
- Há um plano para revogar os acessos em caso de incidente?
    

## A IA também precisa de governança de identidade

O MCP não é, por si só, uma vulnerabilidade. O problema surge quando uma nova camada de integração recebe acesso privilegiado sem os controles aplicados aos demais sistemas corporativos.

À medida que os agentes de IA passam a executar ações, as credenciais utilizadas por eles deixam de ser apenas configurações técnicas. Elas se tornam identidades ativas, capazes de consultar dados, alterar sistemas e tomar decisões em nome da organização.

Por isso, a pergunta não deve ser apenas:

> **O que o agente de IA consegue fazer?**

Também precisamos perguntar:

> **Quais segredos ele utiliza, onde estão armazenados, quem pode acessá-los e como essas ações são monitoradas?**

A segurança dos agentes começa pela segurança das identidades, das permissões e dos segredos que eles utilizam.

## Para concluir

A adoção de agentes de IA pode gerar ganhos significativos de produtividade, mas não deve acontecer à custa da visibilidade e do controle.

Servidores MCP precisam ser tratados como componentes de produção: inventariados, monitorados, atualizados e submetidos a políticas claras de segurança. Com credenciais centralizadas, acessos mínimos, tokens temporários, auditoria e aprovação humana para ações críticas, as empresas podem aproveitar o potencial da IA sem transformar seus próprios segredos em uma nova superfície de ataque.

**Até a próxima edição.**

**Willian Meireles** _Engenharia em Foco - tecnologia, arquitetura e segurança para quem constrói software._

---

*Publicado originalmente no [LinkedIn](https://www.linkedin.com/pulse/engenharia-em-foco-edi%C3%A7%C3%A3o-44-willian-meireles-fyydf).*

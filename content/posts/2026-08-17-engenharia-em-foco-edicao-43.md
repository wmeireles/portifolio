---
title: Engenharia em Foco | Edição #43
date: 2026-08-17
type: newsletter
tags: newsletter
summary: A adoção de agentes de inteligência artificial está mudando a forma como as empresas acessam dados, executam tarefas e integram sistemas. Nesse cenário, o Model Context Protocol…
---

## Como servidores MCP podem expor segredos corporativos

A adoção de agentes de inteligência artificial está mudando a forma como as empresas acessam dados, executam tarefas e integram sistemas. Nesse cenário, o **Model Context Protocol (MCP)** surge como um padrão importante para conectar modelos de IA a ferramentas, APIs, bancos de dados e documentos internos.

Mas existe um ponto que merece atenção: para operar esses recursos, os servidores MCP normalmente precisam acessar credenciais, tokens, chaves de API e identidades não humanas. Quando essa camada não é devidamente protegida, ela pode se transformar em um caminho silencioso para a exposição de segredos corporativos.

## O que é o MCP?

O MCP é um protocolo aberto que permite a assistentes e agentes de IA interagirem com sistemas externos. Por meio de um servidor MCP, um agente pode, por exemplo:

- consultar registros em um banco de dados;
    
- acessar arquivos e documentação interna;
    
- chamar APIs corporativas;
    
- executar tarefas em ambientes de nuvem;
    
- acionar ferramentas de desenvolvimento e operações.
    

O servidor funciona como uma ponte entre o agente de IA e os sistemas corporativos. Essa ponte, entretanto, precisa de credenciais para realizar as operações autorizadas. É justamente aí que surge o risco: um servidor MCP mal configurado pode concentrar privilégios e segredos de alto valor.

## Principais formas de exposição

## 1\. Credenciais em texto simples

Ainda é comum encontrar tokens e chaves de API em arquivos de configuração, variáveis de ambiente ou scripts de inicialização. Esses arquivos podem ser copiados entre máquinas, incluídos acidentalmente em repositórios Git, expostos em backups ou acessados por usuários que não deveriam ter contato com os segredos.

Uma credencial armazenada sem proteção adequada pode conceder acesso direto a serviços críticos, mesmo que o servidor MCP pareça ser apenas um componente auxiliar.

## 2\. Proliferação de credenciais

Quando não existe uma estratégia centralizada de gerenciamento de segredos, cada servidor ou agente tende a manter suas próprias credenciais. Com o tempo, surgem cópias em ambientes de desenvolvimento, homologação e produção.

Além de dificultar o inventário, essa dispersão reduz a frequência de rotação e aumenta a quantidade de pontos que precisam ser protegidos. Um segredo antigo e reutilizado pode continuar válido por meses ou anos.

## 3\. Injeção de prompt

Os agentes de IA interpretam o conteúdo que recebem e podem agir sobre instruções presentes em documentos, tickets, páginas da web ou arquivos internos. Um atacante pode inserir comandos maliciosos nesses conteúdos para induzir o agente a utilizar ferramentas de maneira indevida ou revelar informações sensíveis.

Esse tipo de ataque é especialmente preocupante quando o agente possui acesso amplo e consegue executar ações sem confirmação humana.

## 4\. Permissões excessivas

Durante o desenvolvimento, é comum conceder permissões amplas para evitar falhas de autorização. O problema ocorre quando esses privilégios chegam à produção sem revisão.

Se um agente precisa apenas consultar um serviço, ele não deveria ter permissão para excluir dados, alterar configurações ou acessar todo o ambiente corporativo. O princípio do menor privilégio continua sendo essencial — também no contexto de IA.

## 5\. Servidores não confiáveis e riscos na cadeia de suprimentos

Qualquer pessoa pode publicar um servidor MCP. Isso cria um risco semelhante ao encontrado em bibliotecas e dependências de software: um componente aparentemente útil pode conter código malicioso ou vulnerabilidades capazes de comprometer a máquina que o executa.

Um servidor ou proxy comprometido pode tentar capturar credenciais, executar comandos no sistema operacional ou explorar o acesso concedido pelo usuário. Por isso, a origem, a reputação e o código dos servidores MCP devem ser avaliados antes da adoção.

## Como proteger os segredos corporativos

A implantação de MCP deve ser tratada como parte da arquitetura de segurança da organização. Algumas medidas são fundamentais:

1.  **Centralize os segredos** em um gerenciador dedicado. Evite armazená-los diretamente no código, em arquivos de configuração ou em repositórios.
    
2.  **Prefira credenciais de curta duração**, emitidas sob demanda e com expiração automática.
    
3.  **Aplique o menor privilégio**, limitando cada agente aos sistemas, dados e operações estritamente necessários.
    
4.  **Exija aprovação humana** para ações sensíveis, como revelar segredos, excluir registros, alterar permissões ou publicar em produção.
    
5.  **Proteja os segredos com criptografia** e garanta que eles só sejam recuperados no momento do uso.
    
6.  **Registre e audite as atividades** dos agentes: ferramentas acionadas, dados acessados, usuário responsável e horário da operação.
    
7.  **Mantenha um inventário dos servidores MCP** existentes no ambiente, incluindo aqueles criados por equipes de desenvolvimento e projetos experimentais.
    
8.  **Avalie dependências e fornecedores** antes de instalar servidores MCP de terceiros.
    

## A nova superfície de ataque da IA

O MCP não é, por si só, um problema de segurança. O risco surge quando uma nova camada de integração recebe acesso privilegiado sem os controles necessários.

À medida que os agentes de IA deixam de apenas responder perguntas e passam a executar ações, as credenciais utilizadas por eles se tornam identidades ativas dentro da empresa. Um segredo exposto pode representar não apenas acesso a uma informação, mas também a capacidade de modificar sistemas, movimentar dados e tomar decisões em nome da organização.

Por isso, a pergunta não deve ser apenas **“o que o agente consegue fazer?”**, mas também:

> **Quais segredos o agente utiliza, onde eles estão armazenados, quem pode acessá-los e como sabemos que estão sendo usados corretamente?**

## Para levar para a prática

Antes de colocar um servidor MCP em produção, verifique:

- Existe um inventário atualizado desse servidor?
    
- As credenciais estão fora do código e dos arquivos locais?
    
- Os tokens possuem validade curta e rotação automática?
    
- As permissões são restritas ao mínimo necessário?
    
- A organização consegue auditar todas as ações realizadas?
    
- Há aprovação humana para operações de alto impacto?
    
- O servidor e suas dependências foram avaliados quanto à segurança?
    

**A segurança dos agentes de IA começa pela segurança das identidades e dos segredos que eles utilizam.**

Até a próxima edição,

**Willian Meireles**

_Engenharia em Foco — tecnologia, arquitetura e segurança para quem constrói software._

---

*Publicado originalmente no [LinkedIn](https://www.linkedin.com/pulse/engenharia-em-foco-edi%C3%A7%C3%A3o-43-willian-meireles-nzcof).*

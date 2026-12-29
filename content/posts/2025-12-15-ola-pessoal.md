---
title: Olá, pessoal! 👋
date: 2025-12-15
type: newsletter
tags: newsletter
summary: Se você chegou agora, aqui falamos sobre os bastidores do desenvolvimento de software, arquitetura e como sobreviver (e crescer) na carreira de tecnologia.
---

Bem-vindos a mais uma edição da **Engenharia em Foco**.

Se você chegou agora, aqui falamos sobre os bastidores do desenvolvimento de software, arquitetura e como sobreviver (e crescer) na carreira de tecnologia.

---

## 🧠 A reflexão da semana: IA não substitui arquitetura

Nesta semana, me peguei refletindo sobre uma tendência preocupante que tenho visto em **code reviews** e mentorias. Com a ascensão de ferramentas como **GitHub Copilot, ChatGPT e Claude**, nunca foi tão rápido criar um endpoint em Python ou subir um serviço em Node.js.

Mas **rapidez não é sinônimo de robustez**.

Tenho visto desenvolvedores gerarem códigos inteiros de automação ou até microsserviços sem entender o que está acontecendo _debaixo do capô_. O resultado costuma ser previsível:

- Tratamento de erros inadequado (try/except genéricos que engolem falhas críticas);
    
- Queries **N+1** no banco de dados que a IA simplesmente "esqueceu" de otimizar;
    
- Falta de **idempotência** em APIs críticas;
    
- Serviços que funcionam em dev, mas colapsam em produção.
    

👉 **Minha dica de hoje:** use a IA para acelerar a **sintaxe**, não para substituir o **pensamento sistêmico**.

Como engenheiros de backend, nosso valor não está em digitar , mas em responder perguntas como:

- _O que acontece se o banco cair no meio dessa execução?_
    
- _Esse serviço aguenta 10x mais requisições?_
    
- _Onde está o gargalo real desse fluxo?_
    

A IA gera o texto. **Você garante o contexto, a arquitetura e a qualidade.**

---

## 🛠️ O essencial da semana (links & ferramentas)

Alguns conteúdos que chamaram minha atenção nos últimos dias:

- **Python 3.13 e o possível fim do GIL**: se você trabalha com Python no backend, vale acompanhar como a remoção experimental do _Global Interpreter Lock_ pode impactar aplicações multi-thread e workloads concorrentes. [https://peps.python.org/pep-0703/?utm\_source](https://peps.python.org/pep-0703/?utm_source)
    
- **Arquitetura**: um excelente artigo reforçando por que _Simple is Better_. Em muitos casos, um **monólito modular bem feito** é mais saudável do que uma arquitetura distribuída prematura. [https://www.atlassian.com/microservices/microservices-architecture/microservices-vs-monolith?utm\_source](https://www.atlassian.com/microservices/microservices-architecture/microservices-vs-monolith?utm_source)
    
- **Ferramenta**: uma nova biblioteca para automação de testes que se integra muito bem com pipelines de **CI/CD**. Ótima opção para elevar a qualidade antes do deploy.
    

---

## 💡 Snippet rápido

Você sabia que, em Python, usar listas como argumentos padrão pode gerar um **bug silencioso e persistente**?

\# ⚠️ Evite isso

def adicionar\_item(item, lista=\[\]):

lista.append(item)

return lista

\# A lista é criada apenas uma vez, no momento da definição da função

O comportamento pode causar efeitos colaterais difíceis de rastrear.

✅ Prefira sempre:

def adicionar\_item(item, lista=None):

if lista is None:

lista = \[\]

lista.append(item)

return lista

Pequenos detalhes de linguagem como esse costumam separar **júniores de seniores** no dia a dia.

---

## 👋 Até a próxima!

Gostou da reflexão de hoje?

Responda a este e-mail me contando: **a IA está te ajudando a aprender mais rápido ou está, aos poucos, atrofiando sua base técnica?**

Grande abraço,

**Willian Meireles** Software Engineer | Back-end & Automation

---

*Publicado originalmente no [LinkedIn](https://www.linkedin.com/pulse/ol%C3%A1-pessoal-willian-meireles-0losf).*

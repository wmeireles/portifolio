---
title: O fim dos microserviços? A volta do Monolito
date: 2025-11-24
type: newsletter
tags: newsletter
summary: Nos últimos anos, vivemos uma fase curiosa na engenharia de software. “Quebrar tudo em microserviços” virou resposta automática para qualquer problema de arquitetura. Se você…
---

Fala, dev!

Nos últimos anos, vivemos uma fase curiosa na engenharia de software. “Quebrar tudo em microserviços” virou resposta automática para qualquer problema de arquitetura. Se você propunha um monolito, parecia que estava recusando a inovação.

Mas o mercado amadureceu e a conta da AWS ajudou bastante nesse processo.

Na edição de hoje da Engenharia em Foco, quero falar sobre um caminho mais racional: **o Monolito Modular**.

A verdade é que a complexidade distribuída dos microserviços cobra um preço alto, especialmente para times pequenos e médios:

- latência de rede desnecessária
    
- pipelines e deploys mais complexos
    
- transações distribuídas difíceis de coordenar
    
- observabilidade fragmentada e mais cara
    
- mais infraestrutura do que o projeto realmente precisa
    

A alternativa elegante: antes de separar fisicamente, separe **logicamente**.

Com Node.js, Python ou qualquer linguagem madura, conseguimos criar módulos com fronteiras claras (Bounded Contexts), cada um responsável por seu próprio domínio. Eles possuem interfaces bem definidas, mas **rodam no mesmo processo**.

Um exemplo simples de estrutura:

Isso reduz complexidade, mantém organização e permite evolução futura sem travar o time.

**Conclusão:** Comece com um monolito bem arquitetado. Se e somente se uma parte dele precisar escalar de forma independente, você extrai aquele módulo e o isola como serviço. Isso é **arquitetura evolutiva**. Não é moda. É maturidade técnica.

Até a próxima semana!

Willian Meireles

---

*Publicado originalmente no [LinkedIn](https://www.linkedin.com/pulse/o-fim-dos-microservi%C3%A7os-volta-do-monolito-willian-meireles-xu6xf).*

# 🧠 LógicaLab

Plataforma educativa interativa para aprender **tabela verdade** e lógica proposicional, feita como trabalho da disciplina de **Modelagem Matemática**.

🔗 **Acesse o site:** [COLE AQUI O LINK DO GITHUB PAGES]

## 🎯 Objetivo

Ajudar estudantes a entender como funcionam os operadores lógicos e a construir tabelas verdade, de forma simples, visual e prática, sem precisar instalar nada.

## ✨ Funcionalidades

| Seção | O que faz |
|---|---|
| **Aprender** | Explica os 6 operadores lógicos com a regra, um exemplo do dia a dia e uma mini tabela verdade de cada um. |
| **Gerador** | Recebe uma expressão lógica e monta a tabela completa, com uma coluna para cada parte da expressão. Informa se o resultado é tautologia, contradição ou contingência. |
| **Quiz** | Sorteia perguntas de verdadeiro ou falso, explica a regra após cada resposta e mostra o placar. |

## 🔣 Operadores

| Símbolo | Nome | Regra |
|---|---|---|
| `¬` | NÃO (negação) | Inverte o valor |
| `∧` | E (conjunção) | V somente se os dois lados forem V |
| `∨` | OU (disjunção) | F somente se os dois lados forem F |
| `⊕` | OU exclusivo | V quando os valores são diferentes |
| `→` | SE...ENTÃO (condicional) | F somente quando A é V e B é F |
| `↔` | SE E SOMENTE SE (bicondicional) | V quando os valores são iguais |

Também é possível digitar pelo teclado: `!` (não), `&` (e), `|` (ou), `^` (ou exclusivo), `->` (se...então) e `<->` (se e somente se).

## 💡 Exemplos para testar

- `(A ∧ B) → C`: expressão comum, resultado depende dos valores (contingência)
- `A ∨ ¬A`: sempre verdadeira (tautologia)
- `A ∧ ¬A`: sempre falsa (contradição)
- `¬(A ∨ B) ↔ (¬A ∧ ¬B)`: lei de De Morgan (tautologia)

## ⚙️ Como funciona

O gerador lê a expressão digitada e a transforma em uma árvore, respeitando a ordem de prioridade dos operadores (`¬`, depois `∧`, depois `∨` e `⊕`, depois `→`, por fim `↔`). Em seguida, calcula o resultado para todas as combinações de V e F das variáveis, ou seja, 2ⁿ linhas para n letras (limite de 5 letras). Expressões inválidas mostram uma mensagem explicando o erro.

## 🛠️ Tecnologias

- HTML5
- CSS3 (com suporte a modo claro e escuro)
- JavaScript puro, sem bibliotecas

## 📁 Estrutura do projeto

```
├── index.html   # estrutura da página
├── style.css    # estilos
├── script.js    # analisador de expressões, gerador de tabela e quiz
└── README.md
```

## ▶️ Como executar

1. Baixe ou clone o repositório:
   ```bash
   git clone [LINK-DO-REPOSITORIO]
   ```
2. Abra o arquivo `index.html` no navegador.

## 👥 Equipe

- [Aquiles Maciel Amaral]
- [Carlos Vinicius Dias Souza]
- [Lara Cibele Rodrigues de Jesus]
- [Ruan Alberto Santana Cirqueira]
| **Professor** | Nirton Afonso de Oliveira Filho |


## 📚 Contexto acadêmico

Trabalho desenvolvido para a disciplina de Modelagem Matemática, no curso de Ciências da Computação (UNIJORGE).

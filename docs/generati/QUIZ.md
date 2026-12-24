# Quiz a risposta multipla

Questo file è generato da `node scripts/indici/quiz.mjs` a partire da `content/quizzes/`; `tests/quiz/quiz.test.mjs` controlla che corrisponda ai file delle banche. Il formato è descritto in `docs/didattica/GUIDA_QUIZ.md`.

Ogni unità con moduli ha una banca di 30 quesiti sul proprio argomento e ogni disciplina una banca di 60 quesiti che attraversano le sue unità. I quesiti hanno cinque alternative con una sola risposta corretta, una spiegazione della risposta e una spiegazione per ciascun distrattore; il punteggio vale un punto per una risposta corretta, zero per una omessa e meno un quarto di punto per una errata, come nei test di ammissione.

Finora le banche sono 1, con 30 quesiti e 53 minuti di lavoro suggeriti.

| Difficoltà | Quesiti | Quota |
|---|---:|---:|
| Base | 9 | 30% |
| Media | 15 | 50% |
| Alta | 6 | 20% |

La posizione della risposta corretta resta distribuita fra le cinque alternative, così che nessuna lettera convenga più delle altre.

| Alternativa | Volte corretta | Quota |
|---|---:|---:|
| A | 6 | 20% |
| B | 6 | 20% |
| C | 6 | 20% |
| D | 6 | 20% |
| E | 6 | 20% |

## Banche

| Banca | Disciplina | Quesiti | Argomenti | Base / media / alta | Minuti |
|---|---|---:|---:|---|---:|
| 4. Equazioni e sistemi | Matematica | 30 | 20 | 9 / 15 / 6 | 53 |

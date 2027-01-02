---
unit: basi-di-dati-1
titolo: Interrogazioni in SQL
sottotitolo: Si descrive ciò che si vuole, e la macchina trova come ottenerlo: il linguaggio delle domande ai dati
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Archivio di osservazioni astronomiche
Un gruppo di appassionati annota ogni notte quali stelle ha visto, chi le ha viste e quanto brillavano. Dopo un anno ci sono diecimila righe. Le domande arrivano a voce: quali stelle di Orione abbiamo osservato più di una volta? Quale non abbiamo mai guardato? Chi ha fatto la maggior parte delle misure? Per ognuna si potrebbe scrivere un programma con i suoi cicli. Domani le domande saranno altre. Si può **chiedere** senza programmare?
:::

Nel 1970 Edgar Codd propose di tenere i dati in tabelle semplici e di interrogarle con poche operazioni, senza dire **come** eseguirle. Sembrava lento e teorico. Oggi quasi ogni prenotazione, pagella, conto in banca passa da un linguaggio nato da quell'idea, che si chiama **SQL**.

## L'idea in parole {#idea}

::: idea Descrivere il piatto, tacere la ricetta
Al ristorante si ordina «una zuppa calda senza cipolla». Il cuoco decide da quale pentola cominciare. Con SQL si fa lo stesso: «voglio i nomi delle stelle più vicine di cento anni luce, dalla più vicina». Quale riga guardare per prima, e se usare un indice, lo decide la macchina, che conosce i dati meglio di noi.
:::

Una domanda si costruisce come un'officina a stazioni. Entrano tabelle intere. La prima stazione le unisce, la seconda scarta righe, la terza le raccoglie in gruppi, la quarta scarta gruppi, la quinta calcola ciò che si vuole vedere, l'ultima mette in ordine. Ogni stazione riceve una tabella e ne restituisce una.

L'analogia con il ristorante ha due limiti.

- Un cuoco interpreta. SQL risponde alla domanda **scritta**: se è sbagliata di poco, la risposta è plausibile e falsa.
- Un menu si legge dall'alto. Una domanda SQL si scrive cominciando da `SELECT`, che è una delle ultime stazioni a lavorare.

## L'esperimento guidato {#esperimento}

::: previsione Numero di righe di una giunzione
La tabella delle stelle ha $5$ righe, quella delle osservazioni $7$, ognuna con il numero della stella osservata. Si uniscono scrivendo accanto a ogni osservazione i dati della sua stella. Quante righe ha il risultato?
( ) $5$
(x) $7$
( ) $12$
( ) $35$
>>> esito
Ogni osservazione trova una stella sola, quindi le righe restano sette, più larghe. Una stella osservata tre volte compare tre volte. Una mai osservata sparisce. $35$ sarebbero tutte le coppie possibili: la giunzione è quell'elenco ridotto alle coppie che si corrispondono.
:::

::: laboratorio tabelle
{"vista":"interroga","base":{"stelle":{"colonne":["id","nome","costellazione","anni_luce"],"righe":[[1,"Sirio","Cane Maggiore",8.6],[2,"Vega","Lira",25],[3,"Altair","Aquila",17],[4,"Rigel","Orione",860],[5,"Betelgeuse","Orione",550]]},"osservazioni":{"colonne":["stella","notte","chi","splendore"],"righe":[[1,1,"Ada",-1.4],[4,1,"Ada",0.2],[5,1,"Bruno",0.6],[5,2,"Ada",0.8],[2,2,"Carla",0.0],[4,3,"Bruno",0.1],[5,3,"Carla",null]]}},"scelte":[{"nome":"vicine, in ordine","sql":"SELECT nome, anni_luce FROM stelle WHERE anni_luce < 100 ORDER BY anni_luce"},{"nome":"chi ha visto Orione","sql":"SELECT nome, notte, chi FROM osservazioni JOIN stelle ON stella = id WHERE costellazione = 'Orione' ORDER BY notte"},{"nome":"osservate più di una volta","sql":"SELECT nome, COUNT(*) AS volte FROM osservazioni JOIN stelle ON stella = id GROUP BY nome HAVING COUNT(*) > 1 ORDER BY volte DESC"},{"nome":"mai osservate","sql":"SELECT nome FROM stelle LEFT JOIN osservazioni ON stella = id WHERE stella IS NULL"}]}
---
Esegui ogni domanda una clausola alla volta. Quando compaiono i gruppi, prevedi quanti saranno prima di guardare. Nell'ultimo esempio, quale riga ha caselle vuote, e perché? Poi scrivi tu: quante osservazioni ha fatto ciascuna persona?
:::

L'ordine di lavoro è diverso da quello di scrittura: `FROM`, `JOIN`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`. Altair, mai osservata, sopravvive soltanto con `LEFT JOIN`, che tiene ogni riga della prima tabella e riempie di vuoti ciò che manca.

## Il formalismo {#formalismo}

::: definizione Tabella, chiave, riferimento
Una **tabella** ha colonne con un nome e un tipo, e un insieme di righe. Una **chiave primaria** è una colonna, o un gruppo di colonne, il cui valore individua una riga sola. Una **chiave esterna** è una colonna che contiene valori della chiave primaria di un'altra tabella: è un rimando.
:::

| Clausola | Che cosa fa | Nell'algebra di Codd |
|---|---|---|
| `FROM a JOIN b ON c` | le coppie di righe che soddisfano $c$ | $a\bowtie_c b=\sigma_c(a\times b)$ |
| `WHERE p` | tiene le righe per cui $p$ è vera | $\sigma_p$ |
| `GROUP BY g` | raccoglie le righe con lo stesso $g$ | $\gamma_g$ |
| `HAVING q` | tiene i gruppi per cui $q$ è vera | $\sigma_q$ dopo $\gamma_g$ |
| `SELECT e` | calcola le colonne volute | $\pi_e$ |
| `ORDER BY`, `LIMIT n` | mette in ordine, tiene le prime $n$ | fuori dall'algebra: un insieme non ha ordine |

::: lettura Una domanda, stazione per stazione
{"w":420,"h":240,"items":[{"t":"text","p":[104,32],"s":"FROM","c":"force","size":16,"a":"end","parte":"f"},{"t":"poly","pts":[[120,12],[285,12],[285,40],[120,40]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[132,32],"s":"7","c":"force","size":16,"a":"start","parte":"f"},{"t":"text","p":[295,32],"s":"righe","c":"muted","size":14,"a":"start"},{"t":"arrow","p":[60,39,60,52],"c":"muted","w":1.4},{"t":"text","p":[104,70],"s":"JOIN","c":"force","size":16,"a":"end","parte":"f"},{"t":"poly","pts":[[120,50],[285,50],[285,78],[120,78]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[132,70],"s":"7","c":"force","size":16,"a":"start","parte":"f"},{"t":"text","p":[295,70],"s":"righe più larghe","c":"muted","size":14,"a":"start"},{"t":"arrow","p":[60,77,60,90],"c":"muted","w":1.4},{"t":"text","p":[104,108],"s":"GROUP BY","c":"force2","size":16,"a":"end","parte":"g"},{"t":"poly","pts":[[120,88],[250,88],[250,116],[120,116]],"close":true,"c":"force2","w":2,"parte":"g"},{"t":"text","p":[132,108],"s":"4","c":"force2","size":16,"a":"start","parte":"g"},{"t":"text","p":[260,108],"s":"gruppi","c":"muted","size":14,"a":"start"},{"t":"arrow","p":[60,115,60,128],"c":"muted","w":1.4},{"t":"text","p":[104,146],"s":"HAVING","c":"force2","size":16,"a":"end","parte":"g"},{"t":"poly","pts":[[120,126],[200,126],[200,154],[120,154]],"close":true,"c":"force2","w":2,"parte":"g"},{"t":"text","p":[132,146],"s":"2","c":"force2","size":16,"a":"start","parte":"g"},{"t":"text","p":[210,146],"s":"gruppi","c":"muted","size":14,"a":"start"},{"t":"arrow","p":[60,153,60,166],"c":"muted","w":1.4},{"t":"text","p":[104,184],"s":"SELECT","c":"force3","size":16,"a":"end","parte":"s"},{"t":"poly","pts":[[120,164],[200,164],[200,192],[120,192]],"close":true,"c":"force3","w":2,"parte":"s"},{"t":"text","p":[132,184],"s":"2","c":"force3","size":16,"a":"start","parte":"s"},{"t":"text","p":[210,184],"s":"righe nuove","c":"muted","size":14,"a":"start"},{"t":"arrow","p":[60,191,60,204],"c":"muted","w":1.4},{"t":"text","p":[104,222],"s":"ORDER BY","c":"force4","size":16,"a":"end","parte":"o"},{"t":"poly","pts":[[120,202],[200,202],[200,230],[120,230]],"close":true,"c":"force4","w":2,"parte":"o"},{"t":"text","p":[132,222],"s":"2","c":"force4","size":16,"a":"start","parte":"o"},{"t":"text","p":[210,222],"s":"in ordine","c":"muted","size":14,"a":"start"}]}
---
$$\parte{s}{\pi}\Big(\parte{g}{\sigma_{n>1}\big(\gamma_{\text{nome}}}(\parte{f}{\text{osservazioni}\bowtie\text{stelle}})\parte{g}{\big)}\Big)$$

[f] $\bowtie$ : sette osservazioni, ciascuna con i dati della sua stella
[g] $\gamma,\;\sigma$ : quattro gruppi, uno per stella osservata; ne restano due con più di una riga
[s] $\pi$ : ogni gruppo diventa una riga: il nome e quante volte
[o] ordine : Betelgeuse con $3$, poi Rigel con $2$
:::

**Il vuoto.** `NULL` significa «valore ignoto». Un confronto con l'ignoto dà un terzo risultato, né vero né falso, e `WHERE` tiene soltanto ciò che è **vero**. Per cercare i vuoti si scrive `IS NULL`. Le funzioni di riassunto, `COUNT(colonna)`, `SUM`, `AVG`, li saltano; `COUNT(*)` conta le righe comunque.

::: legge Logica a tre valori
Con $V$ vero, $F$ falso e $?$ ignoto: $V\land{?}={?}$, $\;F\land{?}=F$, $\;V\lor{?}=V$, $\;F\lor{?}={?}$, $\;\lnot{?}={?}$. Il risultato è certo soltanto quando sarebbe lo stesso con qualunque valore al posto del vuoto.
:::

::: approfondimento Nascita di SQL
Codd lavorava all'IBM, che vendeva già una base di dati di tipo diverso: i dati formavano un albero, e i programmi vi camminavano dentro un passo alla volta. Le tabelle erano viste come una minaccia per quel prodotto. Due ricercatori, Donald Chamberlin e Raymond Boyce, cercarono un modo di scrivere le domande di Codd senza simboli matematici, leggibile da chi non programma, e nel 1974 pubblicarono SEQUEL, poi accorciato in SQL. La Relational Software, una piccola azienda che aveva letto gli articoli, vendette il primo prodotto nel 1979, prima dell'IBM; oggi si chiama Oracle. Codd ricevette il premio Turing nel 1981. Da allora il linguaggio è stato dato per superato molte volte, e chi lo sostituiva ha finito di solito per aggiungergli qualcosa.
:::

## Le dimostrazioni {#dimostrazione}

**Scartare prima o dopo l'unione.** Se la condizione $p$ riguarda soltanto le colonne di $a$, allora $\sigma_p(a\bowtie b)=\sigma_p(a)\bowtie b$. Una riga del primo membro è una coppia $(r,s)$ che si corrisponde, con $p(r)$ vera. Una riga del secondo è una coppia che si corrisponde, con $r$ già scelta fra quelle che soddisfano $p$. Sono le stesse coppie. $\square$

Sembra una pignoleria, ed è la ragione per cui SQL può essere veloce. La macchina riscrive la domanda in una equivalente e più economica, unendo cinque righe invece di un milione, con la garanzia che la risposta è la stessa.

**Una condizione sempre vera che perde righe.** «`splendore < 0.5 OR splendore >= 0.5`» sembra valere per tutti. Dove `splendore` è vuoto diventa ${?}\lor{?}={?}$, e la riga viene scartata. In logica a due valori $p\lor\lnot p$ è sempre vera; qui smette di esserlo. $\square$

## Esempi svolti {#esempi}

::: esempio Creazione e interrogazione di due tabelle
Crea le due tabelle, poi trova le stelle osservate più di una volta e quelle mai osservate.

**I rimandi.** `stella` è una chiave esterna: la macchina rifiuta un'osservazione di una stella che nell'elenco manca.

**Più di una volta.** Servono i gruppi, e la condizione riguarda il gruppo: `HAVING`.

**Mai.** Si cerca un'assenza. `LEFT JOIN` la rende visibile come un vuoto.
:::

```sql Il quaderno in tabelle
CREATE TABLE stelle (id INTEGER PRIMARY KEY, nome TEXT, costellazione TEXT, anni_luce REAL);
CREATE TABLE osservazioni (stella INTEGER REFERENCES stelle(id), notte INTEGER, chi TEXT, splendore REAL);
INSERT INTO stelle VALUES (1, 'Sirio', 'Cane Maggiore', 8.6), (2, 'Vega', 'Lira', 25),
  (3, 'Altair', 'Aquila', 17), (4, 'Rigel', 'Orione', 860), (5, 'Betelgeuse', 'Orione', 550);
INSERT INTO osservazioni VALUES (1, 1, 'Ada', -1.4), (4, 1, 'Ada', 0.2), (5, 1, 'Bruno', 0.6),
  (5, 2, 'Ada', 0.8), (2, 2, 'Carla', 0.0), (4, 3, 'Bruno', 0.1), (5, 3, 'Carla', NULL);

SELECT nome, COUNT(*) AS volte FROM osservazioni JOIN stelle ON stella = id
GROUP BY nome HAVING COUNT(*) > 1 ORDER BY volte DESC;

SELECT nome FROM stelle LEFT JOIN osservazioni ON stella = id WHERE stella IS NULL;

INSERT INTO osservazioni VALUES (9, 4, 'Ada', 1.0);
>>> uscita
nome | volte
Betelgeuse | 3
Rigel | 2
nome
Altair
Error: FOREIGN KEY constraint failed
```

La prima riga di ogni risposta contiene i nomi delle colonne. L'ultima istruzione cita una stella numero $9$ che nessuno ha registrato, e viene respinta.

::: esempio Conteggi con valori assenti
Betelgeuse ha tre osservazioni, e in una manca lo splendore. Che cosa danno `COUNT(*)`, `COUNT(splendore)` e `AVG(splendore)`?

**I conteggi.** $3$ righe, $2$ valori presenti.

**La media.** $(0{,}6+0{,}8)/2=0{,}7$. Il vuoto è escluso anche dal divisore. Trattarlo come zero darebbe $0{,}47$, una stella più brillante del vero.
:::

```sql Vuoti e condizioni
SELECT COUNT(*) AS righe, COUNT(splendore) AS misure, ROUND(AVG(splendore), 2) AS media
FROM osservazioni WHERE stella = 5;

SELECT COUNT(*) AS tutte FROM osservazioni;
SELECT COUNT(*) AS sotto_o_sopra FROM osservazioni WHERE splendore < 0.5 OR splendore >= 0.5;

SELECT chi, COUNT(*) AS quante FROM osservazioni GROUP BY chi ORDER BY quante DESC, chi;
>>> uscita
righe | misure | media
3 | 2 | 0.7
tutte
7
sotto_o_sopra
6
chi | quante
Ada | 3
Bruno | 2
Carla | 2
```

## Gli errori tipici {#errori}

::: errore Condizione sul gruppo in `WHERE`
`WHERE COUNT(*) > 1` viene rifiutata: `WHERE` guarda una riga alla volta, prima che i gruppi esistano. Le condizioni sulle righe vanno in `WHERE`, quelle sui gruppi in `HAVING`.
:::

::: errore Somme dopo una giunzione multipla
Se una stella ha tre osservazioni e due fotografie, unendo le tre tabelle compare in $3\cdot2=6$ righe, e ogni somma è gonfiata. Si riassume **prima** di unire, oppure si contano valori distinti.
:::

::: errore Confronto con `NULL`
Il confronto con l'ignoto è ignoto, anche fra due vuoti: `splendore = NULL` restituisce sempre zero righe, senza nessun errore. Si scrive `IS NULL`.
:::

## Esercizi {#esercizi}

::: esercizio Traduzione di richieste in SQL [base]
Scrivi in SQL: i nomi delle stelle di Orione, dalla più lontana. Poi: in quante notti diverse ha osservato Ada?
>>> soluzione
**La prima.** `SELECT nome FROM stelle WHERE costellazione = 'Orione' ORDER BY anni_luce DESC`. Rigel, Betelgeuse.
---
**La seconda.** `SELECT COUNT(DISTINCT notte) FROM osservazioni WHERE chi = 'Ada'`. Senza `DISTINCT` darebbe $3$, le osservazioni; le notti sono $2$.
:::

::: esercizio Ordine logico delle clausole [base]
Nei dati dell'esempio, quante righe restano dopo ciascuna clausola di `SELECT chi, COUNT(*) FROM osservazioni WHERE splendore < 0.5 GROUP BY chi`?
>>> soluzione
**`FROM`.** $7$.
---
**`WHERE`.** $-1{,}4$, $0{,}2$, $0{,}0$, $0{,}1$: $4$. Il vuoto è scartato.
---
**`GROUP BY` e `SELECT`.** Tre gruppi: Ada $2$, Bruno $1$, Carla $1$.
:::

::: esercizio Conteggio con giunzione esterna [medio]
Si vuole, per ogni stella, quante volte è stata osservata, compreso lo zero. Perché `COUNT(*)` con `LEFT JOIN` dà un risultato sbagliato per Altair? Scrivi la versione giusta.
>>> soluzione
**Il difetto.** Altair compare in una riga, con i vuoti dalla parte delle osservazioni: `COUNT(*)` conta quella riga e dà $1$.
---
**La versione giusta.** `SELECT nome, COUNT(stella) AS volte FROM stelle LEFT JOIN osservazioni ON stella = id GROUP BY nome`. Conta i valori presenti: Altair $0$, Sirio $1$, Vega $1$, Rigel $2$, Betelgeuse $3$.
:::

::: esercizio Minimo per gruppo [medio]
Lo splendore è una magnitudine: più è **piccola**, più la stella brilla. Per ogni notte trova la stella più brillante fra quelle misurate. Perché `SELECT notte, stella, MIN(splendore) … GROUP BY notte` è ambigua? Come si aggira?
>>> soluzione
**L'ambiguità.** In un gruppo ci sono più stelle, e `stella` da sola non dice quale. Molti sistemi rifiutano la domanda.
---
**Il giro.** Si calcola prima il minimo di ogni notte, poi si uniscono le osservazioni a quella tabella: `SELECT o.notte, o.stella FROM osservazioni o JOIN (SELECT notte, MIN(splendore) AS m FROM osservazioni GROUP BY notte) b ON o.notte = b.notte AND o.splendore = b.m`.
---
**Il risultato.** Notte $1$: Sirio. Notte $2$: Vega. Notte $3$: Rigel. Se due stelle fossero pari, comparirebbero entrambe.
:::

::: esercizio Divisione relazionale [avanzato]
Trova chi ha osservato **tutte** le stelle di Orione. SQL non ha un «per ogni». Usa una doppia negazione, poi un conteggio, e spiega perché le due strade danno lo stesso risultato. Che cosa rispondono se la costellazione è priva di stelle?
>>> soluzione
**Doppia negazione.** «Ha visto tutte» equivale a «nessuna stella di Orione gli è sfuggita», cioè a due `NOT EXISTS` annidati. È la legge $\forall x\,P\equiv\lnot\exists x\,\lnot P$.
---
**Il conteggio.** Si contano, per ogni persona, le stelle di Orione **distinte** osservate, e si confronta con quante sono: `HAVING COUNT(DISTINCT stella) = 2`. Le stelle viste sono un sottoinsieme finito di quelle di Orione, e un sottoinsieme con lo stesso numero di elementi è l'insieme intero.
---
**I dati.** Ada ha visto $4$ e $5$, Bruno $5$ e $4$, Carla soltanto $5$: Ada e Bruno.
---
**Nessuna stella.** La doppia negazione risponde «tutti», perché un «per ogni» sul vuoto è vero. Il conteggio risponde «nessuno»: senza righe da raggruppare i gruppi mancano. Sui casi estremi le due strade si separano. $\square$
:::

## Hai capito? {#domande}

::: domanda Visibilità delle colonne calcolate
Perché in molti sistemi una colonna calcolata in `SELECT` è inutilizzabile in `WHERE`?
( ) Per evitare confusione fra nomi uguali. | Il motivo è l'ordine in cui le clausole agiscono.
(x) Perché `WHERE` lavora prima, quando quella colonna deve ancora nascere. | L'ordine di scrittura inganna.
( ) Perché `WHERE` accetta soltanto numeri. | Accetta ogni condizione sulle righe che riceve.
:::

::: domanda Righe escluse da una giunzione interna
Unendo clienti e ordini con `JOIN`, il numero di clienti nel risultato è minore di quello di partenza. Che cosa è successo?
( ) Alcuni clienti sono stati cancellati. | Una domanda legge e lascia tutto com'era.
( ) I clienti con molti ordini sono stati uniti in uno. | Quelli compaiono più volte, una per ordine.
(x) Quelli privi di ordini sono spariti. | Per tenerli serve `LEFT JOIN`.
:::

::: domanda Valori assenti in un filtro
Dieci persone, due senza età registrata. `WHERE eta <> 30` restituisce sei righe. Quante hanno trent'anni?
( ) Quattro. | I due senza età mancano da entrambe le parti.
(x) Due, fra quelle con età nota. | $10-2-6=2$; per gli ignoti il confronto dà «ignoto», e la riga è scartata.
( ) È impossibile saperlo dai numeri dati. | Le righe con età nota sono otto, e il conto torna.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- SQL descrive il risultato; la macchina sceglie come ottenerlo.
- L'ordine di lavoro: unire, scartare righe, raggruppare, scartare gruppi, calcolare, ordinare.
- `JOIN` perde chi è senza compagni, `LEFT JOIN` lo tiene con dei vuoti.
- Un vuoto rende ignoto ogni confronto: si cerca con `IS NULL`.
:::

**Prima di questa lezione**: [Basi di dati, ordini, paradossi](unit:insiemi-e-relazioni-4), [Connettivi e quantificatori](unit:logica-2).

**Dopo questa lezione**: [Dipendenze funzionali e forme normali](unit:basi-di-dati-2).

**Per approfondire**: E. Codd, *A Relational Model of Data for Large Shared Data Banks*, 1970; P. Atzeni e altri, *Basi di dati*.

---
id: m09
titolo: Da dove viene la formula di Jukes e Cantor
sottotitolo: Dimostrazione della correzione delle distanze a partire dal modello
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:travertino
concetti: modello di Jukes e Cantor; distanza evolutiva; saturazione; sequenza omologa; allineamento
fonti: T. H. Jukes, C. R. Cantor, Evolution of protein molecules, in Mammalian Protein Metabolism, 1969; Z. Yang, Computational Molecular Evolution, 2006, §1.2; Libro della galassia, capitolo «L'albero universale e LUCA», sezione Saturazione
c-gr: g/9.81
---

La terrazza di travertino espone sezioni in cui le lamine si contano una per una, e la dimostrazione che segue è stata scritta su quelle sezioni durante i rilievi.

## Le ipotesi del modello {#ipotesi}

| Ipotesi | Enunciato |
|---|---|
| equiprobabilità delle basi | le quattro basi hanno la stessa frequenza |
| uniformità delle sostituzioni | ogni base cambia in ciascuna delle altre tre con lo stesso tasso |
| indipendenza dei siti | ogni posizione evolve per conto proprio |
| costanza nel tempo | il tasso resta lo stesso lungo tutto il ramo |

La seconda riga è l'ipotesi che dà il nome al modello, ed è quella che i modelli successivi rilassano per primi, perché le transizioni fra basi dello stesso tipo chimico sono più frequenti delle trasversioni.

## Una sola sequenza nel tempo {#una}

Si consideri una posizione e si indichi con $P(t)$ la probabilità che la base dopo un tempo $t$ coincida con quella iniziale. Con tasso $\alpha$ verso ciascuna delle altre tre basi, il tasso totale di sostituzione è $3\alpha$.

| Grandezza | Significato |
|---|---|
| $\alpha$ | tasso verso una base specifica |
| $3\alpha$ | tasso di sostituzione totale |
| $P(t)$ | probabilità di coincidenza con la base iniziale |

La seconda riga è la quantità che si misura negli esperimenti, e la prima quella che compare nelle equazioni, da cui il fattore tre che percorre tutta la dimostrazione.

La probabilità di coincidenza cambia per due vie: diminuisce quando la base attuale cambia, aumenta quando una base diversa torna a quella iniziale. L'equazione risultante dà

$$P(t)=\frac14+\frac34\mathrm e^{-4\alpha t}$$

| Valore di $t$ | $P(t)$ |
|---|---|
| 0 | 1 |
| grande | 1/4 |

La seconda riga è il comportamento asintotico atteso: dopo molto tempo la base attuale è indipendente da quella iniziale, e coincide con probabilità un quarto.

## Due sequenze a confronto {#due}

Due sequenze che si separano al tempo zero evolvono per un tempo $t$ ciascuna, quindi il confronto riguarda un cammino complessivo di lunghezza $2t$. La probabilità che le due basi coincidano è

$$P_{\text{ug}}=\frac14+\frac34\mathrm e^{-8\alpha t}$$

e la probabilità che differiscano è il suo complemento.

| Passaggio | Risultato |
|---|---|
| probabilità di coincidenza | $\frac14+\frac34\mathrm e^{-8\alpha t}$ |
| probabilità di differenza $p$ | $\frac34-\frac34\mathrm e^{-8\alpha t}$ |
| forma raccolta | $p=\frac34\left(1-\mathrm e^{-8\alpha t}\right)$ |

L'ultima riga è già la formula cercata, e resta da esprimere l'esponente nella grandezza di interesse.

## Il cambio di variabile {#variabile}

La distanza evolutiva $d$ è il numero atteso di sostituzioni per posizione lungo l'intero cammino che separa le due sequenze, quindi

$$d=2\cdot 3\alpha t=6\alpha t$$

da cui $8\alpha t=\frac43 d$ e

$$p=\frac34\left(1-\mathrm e^{-4d/3}\right)$$

| Grandezza | Espressione |
|---|---|
| cammino totale | $2t$ |
| tasso di sostituzione | $3\alpha$ |
| distanza $d$ | $6\alpha t$ |
| esponente in funzione di $d$ | $4d/3$ |

La terza riga contiene la convenzione che rende confrontabili alberi diversi: la distanza somma i cambiamenti dei due rami, quindi è il doppio del tempo moltiplicato per il tasso.

Invertendo la relazione si ottiene la formula usata nei calcoli:

$$d=-\frac34\ln\left(1-\frac{4p}{3}\right)$$

## Verifiche sulla formula {#verifiche}

| Controllo | Esito |
|---|---|
| $p=0$ dà $d=0$ | sì, il logaritmo di uno si annulla |
| $p$ piccolo dà $d\approx p$ | sì, dallo sviluppo in serie |
| $p\to 3/4$ dà $d\to\infty$ | sì, l'argomento del logaritmo si annulla |
| $p>3/4$ | la formula perde significato |

La seconda riga giustifica la pratica di omettere la correzione per sequenze molto simili, e la terza descrive la saturazione nella forma in cui compare nella matematica del modello.

Lo sviluppo in serie dà $p\approx d-\frac23 d^2$ per $d$ piccolo: a $d=0,1$ l'approssimazione vale 0,0933 contro il valore esatto 0,0936, e a $d=0,3$ vale 0,2400 contro 0,2473.

| Grandezza | $d=0,1$ | $d=0,3$ |
|---|---|---|
| valore esatto di $p$ | 0,0936 | 0,2473 |
| approssimazione al secondo ordine | 0,0933 | 0,2400 |
| errore relativo | 0,3 % | 3,0 % |

La terza riga cresce di un fattore dieci passando da una colonna all'altra, quindi l'approssimazione vale soltanto nella regione delle sequenze molto simili.

## Che cosa cambia nei modelli successivi {#successivi}

Le ipotesi del modello si rilassano una per volta, e ogni rilassamento aggiunge parametri da stimare dai dati.

| Modello | Ipotesi rilassata | Parametri aggiuntivi |
|---|---|---|
| Jukes e Cantor | nessuna | 0 |
| Kimura a due parametri | transizioni e trasversioni distinte | 1 |
| Felsenstein 1981 | frequenze delle basi diverse | 3 |
| tempo reversibile generale | tutti i tassi distinti | 8 |
| con variazione fra i siti | tasso uniforme fra le posizioni | 1 o più |

L'ultima riga porta il rilassamento che incide di più sulle distanze lunghe, perché i siti conservati restano uguali anche dopo tempi molto lunghi, e trattarli come gli altri fa sottostimare la distanza.

| Correzione applicata a $p=0,40$ | Distanza stimata |
|---|---|
| nessuna | 0,400 |
| Jukes e Cantor | 0,572 |
| Jukes e Cantor con variazione fra i siti | maggiore di 0,572 |

La terza riga manca di un valore numerico perché dipende dal parametro di variazione, che va stimato dall'allineamento, e il registro dei rami lo riporta caso per caso insieme alla distanza.

La stazione usa il modello più semplice per i confronti entro un gruppo e il modello con variazione fra i siti per gli alberi che attraversano i domini, con la motivazione annotata in ogni deposito.

## L'equazione da cui si parte {#equazione}

La forma esplicita di $P(t)$ discende da un bilancio fra due flussi di probabilità.

| Flusso | Contributo a $\mathrm dP/\mathrm dt$ |
|---|---|
| la base attuale cambia | $-3\alpha P$ |
| una base diversa torna a quella iniziale | $+\alpha(1-P)$ |

La seconda riga raccoglie i tre stati diversi da quello iniziale, ciascuno dei quali torna alla base di partenza con tasso $\alpha$, quindi il contributo complessivo è proporzionale alla probabilità di trovarsi in uno di essi.

| Passaggio | Risultato |
|---|---|
| somma dei due contributi | $\mathrm dP/\mathrm dt=\alpha-4\alpha P$ |
| valore stazionario | $P=1/4$ |
| soluzione con $P(0)=1$ | $P(t)=\frac14+\frac34\mathrm e^{-4\alpha t}$ |

La seconda riga si ottiene annullando la derivata, e corrisponde allo stato in cui le quattro basi sono equiprobabili; la terza è la soluzione completa, che tende a quel valore con costante di tempo $1/4\alpha$.

| Grandezza | Valore |
|---|---|
| costante di tempo della perdita di memoria | $1/4\alpha$ |
| tempo per dimezzare lo scarto da 1/4 | $\ln 2/4\alpha$ |
| tempo per ridurlo al decimo | $\ln 10/4\alpha$ |

L'ultima riga vale circa 2,3 volte la precedente, e il rapporto fra le due è la stessa regolarità che compare in ogni decadimento esponenziale, dalla radioattività allo smaltimento di una sostanza.

## Domande {#esercizi}

::: esercizio Il valore asintotico [base]
Perché $P(t)$ tende a un quarto e non a zero?
>>> soluzione
Perché dopo molto tempo la base attuale è indipendente da quella iniziale: coincide con essa per caso in un caso su quattro, dato che le basi sono quattro ed equiprobabili.
:::

::: esercizio Il fattore due [medio]
Perché l'esponente contiene $8\alpha t$ invece di $4\alpha t$?
>>> soluzione
Perché le due sequenze evolvono entrambe per un tempo $t$ dopo la separazione: il cammino che le separa è lungo $2t$, quindi nell'esponente compare il doppio del valore che vale per il confronto fra una sequenza e il proprio stato iniziale.
:::

::: esercizio Il limite dello sviluppo [avanzato]
Entro quale valore di $d$ l'approssimazione al secondo ordine resta utile?
>>> soluzione
L'errore relativo cresce come il quadrato della distanza: vale lo 0,3 per cento a $d=0,1$ e il 3 per cento a $d=0,3$. Accettando un errore dell'uno per cento il limite cade intorno a $d=0,17$, quindi l'approssimazione serve soltanto per sequenze che differiscono in meno del quindici per cento delle posizioni, dove peraltro anche la correzione completa è piccola.
:::

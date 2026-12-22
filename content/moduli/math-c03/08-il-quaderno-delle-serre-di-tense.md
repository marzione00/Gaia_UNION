---
id: m08
titolo: Il quaderno delle Domus vitreae Tense
sottotitolo: Fra i telai rotti di una serra abbandonata, il quaderno di calcolo di un tecnico dell'irrigazione mostra sette errori frequenti con i radicali, ciascuno con la sua causa e il controllo che l'avrebbe scoperto
tipo: errore
livello: base
minuti: 25
luogo: sito:serre-abbandonate
concetti: radice di un quadrato e valore assoluto; proprietà del prodotto e del quoziente; equazioni irrazionali e soluzioni estranee; dominio di un radicale; razionalizzazione; verifica di forme equivalenti
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafi «Proprietà e condizioni di validità», «Razionalizzare: usare una forma equivalente» e «Controllo delle forme equivalenti»
c-fl: flux
---
## Il quaderno di Bergonzi {#quaderno}

Le Domus vitreae Tense sono state abbandonate sei anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di fila. La luce non mancava, perché la stella fornisce circa {{fl|2}} volte il flusso che la Terra riceve dal Sole; l'acqua invece arrivava da {{colonia}} attraverso una lunga condotta, e ogni litro andava calcolato. Fra i telai rotti crescono ancora alcune piante coltivate, tornate selvatiche.

In un armadietto Nora Buscaglia trova il quaderno di Ottavio Bergonzi, il tecnico che progettava l'irrigazione. Lo porta a Elena Castagnola, che lo usa per una lezione: le pagine contengono calcoli corretti e alcuni errori, sempre gli stessi che compaiono nei compiti. Bergonzi ne aveva scoperti molti da solo, e accanto a ogni errore aveva annotato il controllo che lo aveva smascherato.

## Primo errore: la radice di una somma {#somma}

Due aiuole quadrate, di 9 e 16 metri quadrati, dovevano essere unite in un'unica aiuola quadrata con la stessa area totale. Bergonzi aveva scritto
$$\sqrt{9+16}=\sqrt9+\sqrt{16}=3+4=7\ \text{m}.$$
Il lato corretto è $\sqrt{25}=5$ m. La radice si distribuisce sui fattori di un prodotto, e la regola vale per prodotti e quozienti di numeri positivi o nulli. Per gli addendi di una somma manca una regola analoga, come mostra subito un controllo. Un quadrato di lato 7 m ha area 49 m², quasi il doppio dei 25 m² disponibili. In generale, per $a$ e $b$ positivi, $\sqrt{a+b}$ è sempre minore di $\sqrt a+\sqrt b$, perché il quadrato del secondo numero vale $a+b+2\sqrt{ab}$.

Accanto, in rosso, Bergonzi aveva annotato: «verificare elevando al quadrato».

## Secondo errore: il quadrato che cancella il segno {#segno}

Per misurare lo scarto della temperatura di una serra da un valore di riferimento $T_0$, Bergonzi usava la formula $\sqrt{(T-T_0)^2}$ e la semplificava in $T-T_0$. Con $T=12$ °C e $T_0=18$ °C ottenne uno scarto di $-6$ gradi, un numero negativo come risultato di una radice. La semplificazione corretta è
$$\sqrt{(T-T_0)^2}=|T-T_0|,$$
perché la radice principale è positiva o nulla per definizione. La regola $\sqrt{x^2}=x$ vale soltanto per $x\ge0$. Il controllo che scopre l'errore è il segno: una radice quadrata reale non restituisce mai un numero negativo.

## Terzo errore: la portata del tubo {#portata}

Per raddoppiare la portata d'acqua verso un nuovo settore, a parità di velocità del flusso, Bergonzi aveva proposto di raddoppiare il diametro del tubo. La portata è proporzionale all'area della sezione, e l'area di un cerchio è proporzionale al quadrato del diametro: raddoppiare il diametro quadruplica la sezione. Per raddoppiare l'area basta moltiplicare il diametro per $\sqrt2\approx1{,}41$. Un tubo da 40 mm andava dunque sostituito con uno da circa 57 mm, e il tubo da 80 mm del progetto avrebbe portato, alla stessa velocità, il doppio dell'acqua richiesta. L'errore nasce dal trattare come proporzionali due grandezze legate da un quadrato; il controllo consiste nel chiedersi come cambia ciascuna grandezza quando l'altra raddoppia.

## Quarto errore: la soluzione in più {#estranea}

Per dimensionare un serbatoio Bergonzi aveva risolto l'equazione $\sqrt{x+6}=x$. Elevando al quadrato ottenne $x+6=x^2$, cioè $x^2-x-6=0$, con soluzioni $x=3$ e $x=-2$, e le aveva scritte entrambe. Sostituendo $x=-2$ nell'equazione di partenza si ha a sinistra $\sqrt4=2$ e a destra $-2$: i due membri sono diversi. L'elevamento al quadrato trasforma l'equazione in una che ha più soluzioni, perché anche $\sqrt{x+6}=-x$ porta allo stesso quadrato. Il controllo è obbligatorio: ogni candidato va sostituito nell'equazione originale, oppure si impone fin dall'inizio che il secondo membro sia positivo o nullo, $x\ge0$, scartando così $-2$.

## Quinto errore: il prodotto di due radici negative {#negative}

In una pagina di esercizi Bergonzi aveva scritto $\sqrt{-4}\cdot\sqrt{-9}=\sqrt{36}=6$. Fra i numeri reali i due fattori non esistono, quindi il calcolo è privo di significato fin dal primo simbolo. Nei numeri complessi, dove $\sqrt{-4}=2i$ e $\sqrt{-9}=3i$, il prodotto vale $6i^2=-6$. In entrambi i casi la proprietà del prodotto è stata applicata fuori dalle sue ipotesi, che richiedono fattori positivi o nulli. Il controllo è rileggere le condizioni di validità prima di usare una regola.

## Sesto errore: il coniugato sbagliato {#coniugato}

Per razionalizzare $\dfrac{2}{\sqrt3-1}$ Bergonzi aveva moltiplicato numeratore e denominatore per $\sqrt3-1$, ottenendo al denominatore $(\sqrt3-1)^2=4-2\sqrt3$, che contiene ancora una radice. Il fattore giusto è il coniugato $\sqrt3+1$, perché il prodotto $(\sqrt3-1)(\sqrt3+1)=3-1=2$ elimina il radicale:
$$\frac{2}{\sqrt3-1}=\frac{2(\sqrt3+1)}{2}=\sqrt3+1.$$
Il controllo è numerico: $2/(1{,}732-1)\approx2{,}732$, uguale a $\sqrt3+1$.

## Settimo errore: il dominio che si allarga {#dominio}

In una delle ultime pagine Bergonzi aveva semplificato $\sqrt x\cdot\sqrt{x-4}$ scrivendo $\sqrt{x^2-4x}$, per usarlo in una formula della pressione nei tubi. Per $x\ge4$ le due espressioni coincidono, per la proprietà del prodotto. Il problema nasce fuori da quell'intervallo. La prima espressione richiede insieme $x\ge0$ e $x\ge4$, cioè $x\ge4$; la seconda richiede soltanto $x^2-4x\ge0$, cioè $x\le0$ oppure $x\ge4$. Per $x=-1$ la forma semplificata dà $\sqrt5$, mentre quella originale è priva di significato. La trasformazione ha allargato il dominio, e un programma che usasse la forma semplificata accetterebbe valori negativi che nel problema fisico, dove $x$ era una lunghezza, sarebbero privi di senso.

Bergonzi se n'era accorto e aveva aggiunto in margine la condizione $x\ge4$. L'errore insegna che un'uguaglianza fra espressioni con radici vale insieme al suo dominio, e che il dominio si decide sull'espressione di partenza.

## Da dove vengono gli errori {#origine}

Elena raggruppa i sette errori in tre famiglie. Il primo, il terzo, il quinto e il settimo applicano una regola fuori dal suo campo: la radice di una somma trattata come quella di un prodotto, un quadrato trattato come una proporzione, la proprietà del prodotto usata con fattori negativi o senza il suo dominio. Il secondo e il quarto dimenticano che la radice principale è positiva o nulla, e che l'elevamento al quadrato perde l'informazione sul segno. Il sesto confonde due espressioni simili nella scrittura.

## Che cosa resta {#bilancio}

Ogni errore del quaderno aveva un controllo semplice che lo avrebbe rivelato: elevare al quadrato il risultato, guardarne il segno, sostituire le soluzioni, calcolare un valore numerico. Bergonzi li applicava quasi sempre, e per questo i suoi impianti funzionavano. La serra si è chiusa per il fungo, e i suoi calcoli dell'acqua hanno retto fino all'ultimo raccolto.

## Domande di controllo {#controllo}

::: esercizio Radice di una somma [base]
Uno studente scrive $\sqrt{36+64}=6+8=14$. Trova il valore corretto e indica un controllo che avrebbe rivelato l'errore.
>>> soluzione
Il valore corretto è $\sqrt{100}=10$. Basta elevare al quadrato il risultato dello studente: $14^2=196$, che è diverso da 100. La radice si distribuisce sui fattori di un prodotto, e una somma va calcolata prima di estrarre la radice.
:::

::: esercizio Il segno [base]
Semplifica $\sqrt{(3-x)^2}$ e calcola il risultato per $x=5$ e per $x=1$.
>>> soluzione
Vale $\sqrt{(3-x)^2}=|3-x|$. Per $x=5$ si ottiene $|-2|=2$, per $x=1$ si ottiene $|2|=2$. Chi scrive $3-x$ trova $-2$ nel primo caso, un numero negativo che una radice principale non può dare.
:::

::: esercizio Il controllo delle soluzioni [base]
Risolvi $\sqrt{2x+3}=x$ e verifica le soluzioni trovate.
>>> soluzione
Elevando al quadrato si ottiene $x^2-2x-3=0$, con soluzioni $3$ e $-1$. La sostituzione conferma $x=3$, perché $\sqrt9=3$. Per $x=-1$ il primo membro vale $\sqrt1=1$ e il secondo $-1$: la soluzione è estranea. L'unica soluzione è $x=3$.
:::

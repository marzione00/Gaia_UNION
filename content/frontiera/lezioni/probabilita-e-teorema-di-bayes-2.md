---
unit: probabilita-e-teorema-di-bayes-2
titolo: Eventi, regole, indipendenza
sottotitolo: Tre assiomi bastano per calcolare con il caso
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Scommesse del cavaliere de Méré
Un giocatore del Seicento vinceva scommettendo di ottenere almeno un sei in quattro lanci di un dado. Passò a una scommessa che gli pareva identica: almeno un doppio sei in ventiquattro lanci di due dadi. Il doppio sei è sei volte più raro, e i lanci sono sei volte di più. Eppure cominciò a perdere. Perché?
:::

La domanda, legata al nome del cavaliere de Méré, arrivò a Pascal e a Fermat, e dalle loro lettere nacque il calcolo delle probabilità. La risposta richiede regole precise: quando le probabilità si sommano, quando si moltiplicano, che cosa significa che due eventi si ignorano. Le regole sono poche. La difficoltà sta nel riconoscere quale serve, e un errore di riconoscimento produce numeri plausibili e sbagliati.

## L'idea in parole {#idea}

::: idea Un chilo di sabbia da distribuire
Disegniamo tutti gli esiti possibili come un pavimento e spargiamo sopra un chilo di sabbia, più fitta dove gli esiti sono più probabili. Un evento è una regione del pavimento, e la sua probabilità è il peso della sabbia che contiene. Regioni separate si pesano una alla volta e si sommano; se due regioni si sovrappongono, la parte comune va contata una volta sola.
:::

L'indizio della lezione precedente ha qui un'immagine semplice: sapere che è accaduto $B$ significa tenere soltanto la sabbia di $B$ e riportarla a un chilo. Due eventi sono indipendenti quando questa operazione lascia ad $A$ la stessa quota che aveva sull'intero pavimento.

L'analogia ha due limiti.

- La sabbia si vede e si pesa. Le probabilità si ricavano da simmetrie, da frequenze osservate o da un modello, e due persone possono spargerla in modo diverso.
- Il disegno tace sull'indipendenza, che dipende dai pesi: due regioni sovrapposte possono essere indipendenti oppure legate.

## L'esperimento guidato {#esperimento}

::: previsione Quattro lanci e ventiquattro lanci doppi
Quale delle due scommesse supera la metà?
( ) Tutte e due, con lo stesso valore: $\tfrac46=\tfrac{24}{36}$.
(x) Soltanto la prima, di poco.
( ) Soltanto la seconda, di poco.
( ) Nessuna delle due.
>>> esito
Conviene calcolare la probabilità di perdere. Quattro lanci senza sei: $\left(\tfrac56\right)^4\approx 0{,}482$. Ventiquattro senza doppio sei: $\left(\tfrac{35}{36}\right)^{24}\approx 0{,}509$. Le vittorie valgono $0{,}518$ e $0{,}491$: una appena sopra la metà, l'altra appena sotto.
:::

::: laboratorio leggi
{"legge":"binomiale","n":4,"p":0.1667,"intervallo":[1,4]}
---
Le barre dicono quanto è probabile ottenere $0,1,2,\dots$ sei in quattro lanci. La parte chiara è la vittoria. Porta poi $n$ a $24$, scrivi $0{,}0278$ al posto di $p$ e allarga l'intervallo fino a $24$: è la seconda scommessa.
:::

Nelle due scommesse il numero medio di successi è lo stesso, due terzi. Cambia il modo in cui si distribuisce: nella seconda i colpi doppi sono un po' più frequenti, e a parità di media lasciano più spesso a mani vuote. Sommare $\tfrac16$ quattro volte dà la media dei successi, $\tfrac46$, e la media dei successi supera la probabilità di averne almeno uno, perché conta due volte i lanci con due sei. Con sette lanci la somma darebbe $\tfrac76$, più di uno, e l'assurdo rivela la regola sbagliata.

## Il formalismo {#formalismo}

::: definizione Spazio di probabilità
Lo **spazio campionario** $\Omega$ è l'insieme degli esiti; un **evento** è un sottoinsieme di $\Omega$. Una probabilità assegna a ogni evento un numero $P(A)$ con tre regole. Primo, $P(A)\ge 0$. Secondo, $P(\Omega)=1$. Terzo, se $A_1,A_2,\dots$ sono a due a due disgiunti, $P(A_1\cup A_2\cup\dots)=P(A_1)+P(A_2)+\dots$
:::

Quando gli esiti sono finiti e ugualmente probabili, $P(A)$ è il numero degli esiti favorevoli diviso il numero totale. È un caso particolare, comodo e raro: vale per dadi e mazzi di carte ben mescolati, e va giustificato ogni volta.

::: lettura Contare una volta sola
{"w":420,"h":232,"items":[{"t":"rect","vuoto":true,"p":[16,14,388,204],"c":"muted","r":10},{"t":"circle","vuoto":true,"p":[162,116,78],"c":"force","parte":"a"},{"t":"circle","vuoto":true,"p":[258,116,78],"c":"force2","parte":"b"},{"t":"poly","pts":[[210.0,54.5],[217.5,61.2],[224.2,68.9],[229.7,77.3],[234.2,86.4],[237.4,96.0],[239.3,105.9],[240.0,116.0],[239.3,126.1],[237.4,136.0],[234.2,145.6],[229.7,154.7],[224.2,163.1],[217.5,170.8],[210.0,177.5],[202.5,170.8],[195.8,163.1],[190.3,154.7],[185.8,145.6],[182.6,136.0],[180.7,126.1],[180.0,116.0],[180.7,105.9],[182.6,96.0],[185.8,86.4],[190.3,77.3],[195.8,68.9],[202.5,61.2]],"close":true,"fill":true,"c":"accent","parte":"c"},{"t":"text","p":[124,122],"s":"A","size":24,"i":true,"c":"force","parte":"a"},{"t":"text","p":[296,122],"s":"B","size":24,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[210,33],"s":"A ∩ B","size":15.5,"i":true,"c":"accent","parte":"c"},{"t":"text","p":[380,42],"s":"Ω","size":20,"c":"muted"}]}
---
$$P(A\cup B)=\parte{a}{P(A)}+\parte{b}{P(B)}-\parte{c}{P(A\cap B)}$$

[a] $P(A)$ : tutta la sabbia di $A$, compresa la parte comune
[b] $P(B)$ : tutta la sabbia di $B$, compresa la parte comune
[c] $P(A\cap B)$ : la parte comune, contata due volte dalla somma e tolta una volta
:::

::: definizione Eventi indipendenti
$A$ e $B$ sono **indipendenti** se $P(A\cap B)=P(A)\,P(B)$. Se $P(B)>0$, equivale a $P(A\mid B)=P(A)$. Più eventi sono indipendenti se la regola del prodotto vale per ogni gruppo che se ne può scegliere.
:::

::: legge Probabilità totale
Se gli eventi $H_1,\dots,H_n$ sono disgiunti e coprono $\Omega$, allora $P(E)=\sum_i P(E\mid H_i)\,P(H_i)$ e $P(H_k\mid E)=\dfrac{P(E\mid H_k)\,P(H_k)}{\sum_i P(E\mid H_i)\,P(H_i)}$.
:::

| Si vuole | Regola | Condizione |
|---|---|---|
| $A$ non accade | $1-P(A)$ | sempre |
| $A$ oppure $B$ | $P(A)+P(B)$ | disgiunti |
| $A$ e $B$ | $P(A)\,P(B)$ | indipendenti |
| $A$ e $B$ | $P(A\mid B)\,P(B)$ | sempre |
| almeno uno fra $n$ | $1-(1-p)^n$ | indipendenti, tutti di probabilità $p$ |

::: approfondimento Interpretazioni della probabilità
Per alcuni la probabilità è una frequenza: la quota a cui si avvicina il numero di successi ripetendo l'esperimento molte volte. Per altri è un grado di fiducia, quello che una persona coerente traduce in scommesse accettabili. La prima lettura si adatta ai dadi e ai pezzi di una fabbrica; la seconda si applica anche a fatti unici, come l'esito di un processo o la presenza di acqua su un certo pianeta. Gli assiomi, scritti da Kolmogorov nel 1933, valgono per entrambe: Bruno de Finetti mostrò che chi scommette violandoli può essere portato a perdere con certezza. Il disaccordo riguarda il significato dei numeri, e le regole di calcolo restano comuni.
:::

## Le dimostrazioni {#dimostrazione}

**Il contrario.** $A$ e il suo complementare $A^c$ sono disgiunti e insieme fanno $\Omega$. Dalla seconda e dalla terza regola $P(A)+P(A^c)=1$. $\square$

**L'unione.** $A\cup B$ è formata da tre pezzi disgiunti: $A\setminus B$, $B\setminus A$, $A\cap B$. Inoltre $P(A)=P(A\setminus B)+P(A\cap B)$ e $P(B)=P(B\setminus A)+P(A\cap B)$. Sommando, la parte comune compare due volte; togliendola una volta resta $P(A\cup B)$. $\square$

**La probabilità totale.** $E$ è l'unione dei pezzi disgiunti $E\cap H_i$. Quindi $P(E)=\sum_iP(E\cap H_i)=\sum_iP(E\mid H_i)P(H_i)$. La seconda formula è il teorema di Bayes con questo denominatore. $\square$

**L'indipendenza passa ai contrari.** Se $A$ e $B$ sono indipendenti, $P(A\cap B^c)=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)\,(1-P(B))=P(A)P(B^c)$. Lo stesso ragionamento, ripetuto, dà l'indipendenza di $A^c$ e $B^c$, ed è ciò che permette di scrivere $(1-p)^n$ per «nessun successo in $n$ prove». $\square$

## Esempi svolti {#esempi}

::: esempio Probabilità totale e causa di un errore
Un sito distribuisce le richieste a tre server: il $50\%$ al primo, il $30\%$ al secondo, il $20\%$ al terzo. Le richieste che falliscono sono una su mille, cinque su mille e venti su mille. Quante falliscono in tutto? Una richiesta è fallita: da dove viene?

**Il totale.** $0{,}5\cdot 0{,}001+0{,}3\cdot 0{,}005+0{,}2\cdot 0{,}02=0{,}0005+0{,}0015+0{,}004=0{,}006$.

**La provenienza.** $\tfrac{0{,}004}{0{,}006}=\tfrac23$ dal terzo server, $\tfrac14$ dal secondo, $\tfrac1{12}$ dal primo.

**La decisione.** Conviene riparare il terzo, che riceve un quinto del traffico e causa due terzi dei guasti.
:::

::: esempio Indipendenza a coppie e indipendenza completa
Si lanciano due monete eque. $A$: la prima dà testa. $B$: la seconda dà testa. $C$: le due monete danno lo stesso risultato. Sono indipendenti?

**Le coppie.** Ogni evento ha probabilità $\tfrac12$. $A\cap B$, $A\cap C$ e $B\cap C$ coincidono con «testa e testa», di probabilità $\tfrac14=\tfrac12\cdot\tfrac12$: a due a due sono indipendenti.

**La terna.** Anche $A\cap B\cap C$ è «testa e testa»: $\tfrac14$, mentre il prodotto dei tre vale $\tfrac18$. Due eventi insieme determinano il terzo.

**L'uso.** Su questa proprietà si basano le schiere di dischi con un bit di controllo: ogni disco, da solo, tace sul contenuto degli altri, e due insieme ricostruiscono il terzo.
:::

::: esempio Affidabilità di copie multiple
Un disco si guasta in un anno con probabilità $0{,}02$. Con tre copie su dischi indipendenti, quanto è probabile perdere tutto? E se i tre dischi fossero nella stessa stanza, con un incendio all'anno ogni mille?

**Indipendenti.** $0{,}02^3=0{,}000008$: otto casi su un milione.

**Con l'incendio.** Condizionando all'incendio: $0{,}001\cdot 1+0{,}999\cdot 0{,}000008\approx 0{,}001008$.

**La lettura.** La causa comune domina, e il rischio cresce di centoventisei volte. Una quarta copia nella stessa stanza sarebbe quasi inutile; una copia altrove cambia tutto.
:::

## Gli errori tipici {#errori}

::: errore Eventi disgiunti creduti indipendenti
Due eventi disgiunti di probabilità positiva sono legati quanto è possibile: se accade uno, l'altro diventa impossibile. L'indipendenza chiede che la loro parte comune abbia peso $P(A)P(B)$, maggiore di zero.
:::

::: errore Somma di probabilità di eventi sovrapposti
La somma $P(A)+P(B)$ è sempre un limite superiore per $P(A\cup B)$, e può superare uno. Per «almeno uno» conviene quasi sempre passare dal contrario, «nessuno».
:::

::: errore Regola del prodotto senza indipendenza
La regola del prodotto è un'ipotesi sul mondo. Prima di usarla ci si chiede se esiste una causa capace di muovere insieme i due eventi: la stessa corrente elettrica, lo stesso clima, lo stesso programmatore.
:::

## Esercizi {#esercizi}

::: esercizio Unione di due eventi su un mazzo [base]
Da un mazzo di $52$ carte, con tre figure per seme, si estrae una carta. Quanto è probabile che sia di cuori oppure una figura? I due eventi sono indipendenti?
>>> soluzione
**L'unione.** $\tfrac{13}{52}+\tfrac{12}{52}-\tfrac{3}{52}=\tfrac{22}{52}=\tfrac{11}{26}$.
---
**L'indipendenza.** $\tfrac14\cdot\tfrac{12}{52}=\tfrac{3}{52}$, proprio la parte comune: sono indipendenti, perché ogni seme ha la stessa quota di figure.
:::

::: esercizio Perdita di pacchetti in una sequenza [base]
Ogni pacchetto di dati si perde con probabilità $0{,}02$, indipendentemente dagli altri. Quanto è probabile che su dieci se ne perda almeno uno?
>>> soluzione
**Il contrario.** Tutti arrivano: $0{,}98^{10}\approx 0{,}817$.
---
**La risposta.** Circa $0{,}183$. La somma $10\cdot 0{,}02=0{,}2$ è un limite superiore, vicino perché le perdite doppie sono rare.
:::

::: esercizio Indipendenza dall'intersezione [medio]
$P(A)=0{,}5$, $P(B)=0{,}4$, $P(A\cup B)=0{,}7$. I due eventi sono indipendenti? Quanto vale $P(A\mid B^c)$?
>>> soluzione
**L'intersezione.** $0{,}5+0{,}4-0{,}7=0{,}2$.
---
**Il confronto.** $0{,}5\cdot 0{,}4=0{,}2$: sono indipendenti.
---
**La condizionata.** $P(A\mid B^c)=\tfrac{0{,}5-0{,}2}{0{,}6}=0{,}5$, come deve essere.
:::

::: esercizio Limiti della probabilità di un'unione [medio]
Tre guasti hanno probabilità $0{,}1$ ciascuno. Fra quali valori può stare la probabilità che ne accada almeno uno? Quanto vale se sono indipendenti?
>>> soluzione
**Il massimo.** Disgiunti: $0{,}3$.
---
**Il minimo.** Un unico evento con tre nomi: $0{,}1$.
---
**Indipendenti.** $1-0{,}9^3=0{,}271$.
:::

::: esercizio Paradosso del compleanno [avanzato]
In una classe di $23$ persone, con $365$ giorni ugualmente probabili, quanto è probabile che due festeggino lo stesso giorno? Trova anche un'approssimazione semplice per $n$ persone.
>>> soluzione
**Il contrario.** Tutti diversi: la seconda persona evita un giorno, la terza due, e così via. $\prod_{k=1}^{22}\left(1-\tfrac{k}{365}\right)\approx 0{,}493$.
---
**La risposta.** Circa $0{,}507$, già più della metà.
---
**L'approssimazione.** Poiché $1-x\approx e^{-x}$ per $x$ piccolo, il prodotto è circa $e^{-(1+2+\dots+(n-1))/365}=e^{-n(n-1)/730}$. Con $n=23$: $e^{-506/730}\approx 0{,}500$.
---
**La ragione.** Contano le coppie, $\tfrac{23\cdot 22}{2}=253$, molte più delle persone. Lo stesso conto fissa la lunghezza delle impronte digitali dei file.
:::

## Hai capito? {#domande}

::: domanda Proprietà di due eventi disgiunti
$A$ e $B$ sono disgiunti, con $P(A)=0{,}3$ e $P(B)=0{,}2$. Che cosa si può dire?
( ) Sono indipendenti, perché non hanno niente in comune. | Se accade $A$, la probabilità di $B$ passa da $0{,}2$ a zero: il legame è forte.
(x) $P(A\cup B)=0{,}5$, e sono dipendenti. | La somma vale perché sono disgiunti; $P(A\cap B)=0$ è diverso da $0{,}06$.
( ) $P(A\cup B)=0{,}44$. | Questo sarebbe il valore per eventi indipendenti: $0{,}5-0{,}06$.
:::

::: domanda Assenza di memoria nei lanci
Una moneta equa ha dato testa dieci volte di seguito. Quanto è probabile testa all'undicesimo lancio?
( ) Meno di $\tfrac12$: la croce è in ritardo. | La moneta è priva di memoria: i lanci sono indipendenti.
(x) $\tfrac12$. | L'equità è data come certa. Se fosse in dubbio, dieci teste farebbero sospettare la moneta.
( ) $\tfrac1{2^{11}}$. | È la probabilità, calcolata all'inizio, di undici teste; dieci sono già accadute.
:::

::: domanda Probabilità di almeno un successo
Un bersaglio si colpisce con probabilità $0{,}2$ a ogni tiro, indipendentemente. Quanto è probabile colpirlo almeno una volta in tre tiri?
( ) $0{,}6$. | È la media dei colpi a segno; conta due o tre volte le serie fortunate.
( ) $0{,}008$. | È la probabilità di tre colpi su tre.
(x) $0{,}488$. | $1-0{,}8^3=1-0{,}512$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una probabilità è un peso totale di uno distribuito sugli esiti.
- Si somma quando gli eventi sono disgiunti; altrimenti si toglie la parte comune.
- Si moltiplica quando sono indipendenti; altrimenti serve la condizionata.
- «Almeno uno» si calcola passando da «nessuno».
- La formula della probabilità totale divide un problema in casi e li pesa.
:::

**Prima di questa lezione**: [Probabilità condizionata e teorema di Bayes](unit:probabilita-e-teorema-di-bayes-1).

**Dopo questa lezione**: [Alberi, tabelle, rapporti di verosimiglianza](unit:probabilita-e-teorema-di-bayes-3).

**Per approfondire**: P. Baldi, *Calcolo delle probabilità*, il primo capitolo; G. Grimmett e D. Stirzaker, *Probability and Random Processes*, il capitolo iniziale.

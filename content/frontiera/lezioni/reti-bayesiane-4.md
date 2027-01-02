---
unit: reti-bayesiane-4
titolo: Modelli di Markov nascosti e interventi causali
sottotitolo: La stessa mappa nel tempo, e la differenza fra vedere e fare
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Paradosso di Simpson in una terapia
Un ospedale prova una cura nuova. Fra chi la riceve guarisce il $54\%$, fra gli altri il $70\%$. Va abbandonata? Poi scopri che i medici la danno soprattutto ai casi gravi. In ciascun gruppo, gravi e lievi, chi la prende guarisce di più. Che cosa accadrebbe **dandola** a tutti?
:::

La domanda riguarda un'azione, e una tabella di osservazioni da sola tace. Una rete con frecce causali permette di rispondere, con un'operazione semplice sul disegno. Nella prima metà della lezione la stessa mappa si allunga nel tempo, per seguire uno stato che nessuno vede.

## L'idea in parole {#idea}

::: idea Il croupier e la lancetta
**Nel tempo.** Un croupier usa di solito un dado onesto, e ogni tanto lo scambia con uno truccato che dà spesso $6$. Tu vedi soltanto i numeri. Una fila di sei fa sospettare, un $2$ rassicura, e il sospetto passa da un lancio al seguente, perché gli scambi sono rari.

**Con le mani.** Se la lancetta del barometro scende, aspetti la pioggia. Se la sposti tu con un dito, il cielo resta com'è. Il numero letto è lo stesso, la conclusione è opposta: conta **come** quel numero è arrivato lì.
:::

L'analogia ha due limiti.

- Con un barometro si sa che la causa è il cielo. In medicina o in economia il verso delle frecce è spesso la parte incerta.
- Il croupier ha due dadi. Quanti stati nascosti usare, in un problema vero, è una scelta.

## L'esperimento guidato {#esperimento}

::: previsione Filtraggio e lisciamento
Sessanta lanci. Indovini, uno per uno, se il dado era truccato: prima usando soltanto i lanci fino a quel momento, poi rileggendo tutta la fila. Quanti in più ne indovini rileggendo?
( ) Nessuno: i lanci futuri non cambiano il passato.
(x) Sette: da $47$ a $54$ su $60$.
( ) Tutti: con il senno di poi si sa ogni cosa.
( ) Ne perdi qualcuno.
>>> esito
I lanci futuri lasciano il passato com'è, e lo **raccontano**. Il primo sei di una serie sembra un caso; visti i quattro seguenti, diventa il segno dello scambio.
:::

::: laboratorio indizi
{"vista":"nascosti"}
---
Fai entrare i lanci uno alla volta e segui il sospetto. Rendi il dado truccato più simile a quello onesto: quando smette di essere riconoscibile?
:::

::: laboratorio indizi
{"vista":"rete","rete":"cura","mani":true,"guarda":"R"}
---
Con la casella accesa tocchi «cura nuova» e la fissi tu: la freccia che arriva dai casi gravi si spezza. Poi spegni la casella e rifai lo stesso gesto osservando.
:::

## Il formalismo {#formalismo}

**Una rete lungo il tempo.** Lo stato nascosto $z_t$ dipende soltanto da $z_{t-1}$, il segno visibile $x_t$ soltanto da $z_t$. È un **modello di Markov nascosto**.

::: lettura Il sospetto, un passo alla volta
{"w":424,"h":200,"items":[{"t":"circle","vuoto":true,"p":[56,60,19],"c":"force"},{"t":"text","p":[56,66],"s":"z","sub":"t−2","size":15,"c":"ax","i":true},{"t":"rect","vuoto":true,"p":[37,130,38,34],"c":"force2","r":5},{"t":"text","p":[56,152],"s":"x","sub":"t−2","size":15,"c":"ax","i":true},{"t":"arrow","p":[56,81,56,128],"c":"muted","w":1.8},{"t":"circle","vuoto":true,"p":[160,60,19],"c":"force"},{"t":"text","p":[160,66],"s":"z","sub":"t−1","size":15,"c":"ax","i":true},{"t":"rect","vuoto":true,"p":[141,130,38,34],"c":"force2","r":5},{"t":"text","p":[160,152],"s":"x","sub":"t−1","size":15,"c":"ax","i":true},{"t":"arrow","p":[160,81,160,128],"c":"muted","w":1.8},{"t":"arrow","p":[76,60,139,60],"c":"muted","w":1.8},{"t":"circle","vuoto":true,"p":[264,60,19],"c":"accent","parte":"a"},{"t":"text","p":[264,66],"s":"z","sub":"t","size":15,"c":"ax","i":true,"parte":"a"},{"t":"rect","vuoto":true,"p":[245,130,38,34],"c":"force2","r":5,"parte":"m"},{"t":"text","p":[264,152],"s":"x","sub":"t","size":15,"c":"ax","i":true},{"t":"arrow","p":[264,81,264,128],"c":"force2","w":3,"parte":"m"},{"t":"arrow","p":[180,60,243,60],"c":"force","w":3,"parte":"p"},{"t":"circle","vuoto":true,"p":[368,60,19],"c":"force"},{"t":"text","p":[368,66],"s":"z","sub":"t+1","size":15,"c":"ax","i":true},{"t":"rect","vuoto":true,"p":[349,130,38,34],"c":"muted","r":5},{"t":"text","p":[368,152],"s":"x","sub":"t+1","size":15,"c":"ax","i":true},{"t":"arrow","p":[368,81,368,128],"c":"muted","w":1.8},{"t":"arrow","p":[284,60,347,60],"c":"muted","w":1.8},{"t":"text","p":[212,26],"s":"stati nascosti","size":14.5,"c":"muted"},{"t":"text","p":[212,190],"s":"segni visibili","size":14.5,"c":"muted"},{"t":"text","p":[212,48],"s":"scambi","size":13.5,"c":"force","parte":"p"},{"t":"text","p":[276,108],"s":"indizio","size":14.5,"c":"force2","a":"start","parte":"m"}]}
---
Un passo solo, il segno al tempo $t$. Prima il sospetto attraversa gli scambi, poi l'indizio lo corregge.

$$\parte{a}{a_t(j)}\ \propto\ \parte{m}{P(x_t\mid z_t=j)}\ \parte{p}{\sum_ia_{t-1}(i)\,P(z_t=j\mid z_{t-1}=i)}$$

[a] sospetto aggiornato : la probabilità dello stato $j$ dopo i primi $t$ segni
[p] previsione : il sospetto di prima, passato attraverso i possibili scambi
[m] indizio : quanto lo stato $j$ rende probabile il segno appena visto
:::

È l'eliminazione di una variabile per volta, nell'ordine del tempo: con $K$ stati e $T$ segni bastano $TK^2$ moltiplicazioni, invece di $K^T$ storie. Una passata all'indietro aggiunge i segni futuri. Se si cerca la **storia intera** più probabile, al posto della somma si mette il massimo: è l'algoritmo di Viterbi.

**Vedere e fare.** Osservare $X=x$ significa scegliere, fra tutti i casi, quelli in cui è successo. Imporre $X=x$ significa cambiare il meccanismo che decide $X$: si scrive $\operatorname{do}(X=x)$.

::: legge Effetto di un intervento
Se le frecce sono causali, l'effetto di $\operatorname{do}(X=x)$ si calcola togliendo le frecce che **entrano** in $X$, fissando $X=x$, e lasciando uguali tutte le altre tabelle.
:::

Per la cura, con la gravità $G$ che influenza sia chi la riceve sia chi guarisce, si ritrova la media pesata già vista [per i calcoli renali](unit:variabili-congiunte-4):

$$P(R\mid\operatorname{do}(T=t))=\sum_gP(g)\,P(R\mid g,t).$$

**Che cosa tenere fermo, in generale.** Un gruppo di variabili $Z$ basta se non contiene discendenti di $X$ e chiude tutti i cammini fra $X$ e $Y$ che cominciano con una freccia **entrante** in $X$. Allora si pesa su $Z$ con la stessa formula.

| | lievi | gravi | tutti |
|---|---|---|---|
| con la cura | $90\%$ | $45\%$ | osservati $54\%$, imponendo $67{,}5\%$ |
| senza | $80\%$ | $30\%$ | osservati $70\%$, imponendo $55\%$ |

Un esperimento con assegnazione a sorte fa il taglio nella realtà: la moneta decide chi riceve la cura, e nessuna freccia entra più in $T$.

::: approfondimento Andrew Viterbi
Andrew Viterbi nacque a Bergamo nel $1935$ e lasciò l'Italia bambino, con la famiglia, nel $1939$, per le leggi razziali. Nel $1967$ cercava un modo semplice di spiegare agli studenti la correzione degli errori in un segnale disturbato: la fila di stati nascosti era il messaggio vero. Il suo metodo finì nelle sonde lontane e poi in ogni telefono cellulare. Negli stessi anni Leonard Baum e i suoi colleghi trovavano come imparare le tabelle dalle sole sequenze visibili. Con queste due idee i computer riconobbero la voce per trent'anni, e ancora oggi si cercano i geni lungo il DNA.
:::

## Le dimostrazioni {#dimostrazione}

**Il passo in avanti.** Sia $a_t(j)=P(z_t=j\mid x_1,\dots,x_t)$. Dato $z_t$, il segno $x_t$ è indipendente dai precedenti; dato $z_{t-1}$, lo stato $z_t$ è indipendente dai segni passati. Quindi

$$P(z_t=j,x_t\mid x_1,\dots,x_{t-1})=P(x_t\mid z_t=j)\sum_iP(z_t=j\mid z_{t-1}=i)\,a_{t-1}(i),$$

e dividendo per la somma su $j$ si ottiene $a_t(j)$. $\square$

**La formula dell'intervento.** La rete dà $P(g,t,r)=P(g)P(t\mid g)P(r\mid g,t)$. Imponendo $t$ la tabella $P(t\mid g)$ è sostituita da «sempre $t$», cioè da $1$: resta $P(g)P(r\mid g,t)$, e si somma su $g$. Osservando, invece, $P(r\mid t)=\sum_gP(g\mid t)P(r\mid g,t)$. Le due coincidono se $P(g\mid t)=P(g)$, cioè quando la cura è assegnata senza guardare la gravità. $\square$

## Esempi svolti {#esempi}

::: esempio Aggiornamento in un modello di Markov nascosto
Dado truccato: $6$ con probabilità $0{,}5$. Scambio a ogni lancio: $0{,}08$. All'inizio i due dadi sono alla pari. Escono due $6$. Quanto vale il sospetto dopo ognuno?

**Dopo il primo.** $\tfrac{0{,}5\cdot0{,}5}{0{,}5\cdot0{,}5+0{,}5\cdot\frac16}=0{,}75$.

**La previsione.** $0{,}75\cdot0{,}92+0{,}25\cdot0{,}08=0{,}71$: un po' di fiducia si perde, perché il dado può essere cambiato.

**Dopo il secondo.** $\tfrac{0{,}71\cdot0{,}5}{0{,}71\cdot0{,}5+0{,}29\cdot\frac16}\approx 0{,}88$.
:::

::: esempio Probabilità osservata e probabilità di intervento
Metà dei pazienti è grave. La cura va all'$80\%$ dei gravi e al $20\%$ dei lievi. Guarigioni: lievi $90\%$ con e $80\%$ senza; gravi $45\%$ con e $30\%$ senza. Ritrova i quattro numeri della tabella.

**Osservando.** Fra i curati l'$80\%$ è grave: $0{,}2\cdot0{,}9+0{,}8\cdot0{,}45=0{,}54$. Fra gli altri il $20\%$: $0{,}8\cdot0{,}8+0{,}2\cdot0{,}3=0{,}70$.

**Imponendo.** Metà e metà: $0{,}5\cdot0{,}9+0{,}5\cdot0{,}45=0{,}675$ con, $0{,}5\cdot0{,}8+0{,}5\cdot0{,}3=0{,}55$ senza.

**La lettura.** Dando la cura a tutti si guadagnano dodici punti e mezzo. L'osservazione ne mostrava sedici persi.
:::

::: esempio Effetto di un intervento sull'irrigatore
Nel giardino della prima lezione trovi l'irrigatore acceso: la pioggia scende dal $34\%$ al $18\%$, perché di solito lo si accende con il sereno. Se lo accendi tu, quanto vale la pioggia?

**Il taglio.** Sparisce la freccia dalle nuvole all'irrigatore. La pioggia resta al $34\%$.

**L'erba.** Sale all'$89\%$: gli effetti di ciò che fai continuano a valere.

**La lettura.** Fare cambia ciò che sta a valle, e lascia fermo ciò che sta a monte.
:::

```python Il croupier smascherato
from math import log
from random import Random

caso = Random(30)
scambio, n = 0.05, 300
P = [[1 - scambio, scambio], [scambio, 1 - scambio]]
E = [[1 / 6] * 6, [0.1] * 5 + [0.5]]
z, stati, lanci = 0, [], []
for _ in range(n):
    if caso.random() < scambio:
        z = 1 - z
    stati.append(z)
    lanci.append(caso.choices(range(6), E[z])[0])

def norma(v):
    return [c / sum(v) for c in v]

avanti = []
for t, x in enumerate(lanci):
    prima = [0.5, 0.5] if t == 0 else [sum(avanti[-1][i] * P[i][j] for i in (0, 1)) for j in (0, 1)]
    avanti.append(norma([prima[j] * E[j][x] for j in (0, 1)]))
dopo, tutti = [1, 1], [None] * n
for t in range(n - 1, -1, -1):
    tutti[t] = norma([a * b for a, b in zip(avanti[t], dopo)])
    dopo = norma([sum(P[i][j] * E[j][lanci[t]] * dopo[j] for j in (0, 1)) for i in (0, 1)])

L, da = [log(0.5 * E[j][lanci[0]]) for j in (0, 1)], []
for x in lanci[1:]:
    scelta = [max((L[i] + log(P[i][j]), i) for i in (0, 1)) for j in (0, 1)]
    da.append([c[1] for c in scelta])
    L = [scelta[j][0] + log(E[j][x]) for j in (0, 1)]
strada = [L.index(max(L))]
for r in reversed(da):
    strada.append(r[strada[-1]])
strada.reverse()

for nome, v in (("subito", [int(a[1] > 0.5) for a in avanti]),
                ("rileggendo", [int(a[1] > 0.5) for a in tutti]),
                ("Viterbi", strada)):
    print(f"{nome:10}", sum(a == b for a, b in zip(v, stati)), "/", n)
>>> uscita
subito     228 / 300
rileggendo 255 / 300
Viterbi    248 / 300
```

Trecento lanci hanno $2^{300}$ storie possibili. Il programma ne tiene conto di tutte con tre passate lungo la fila.

## Gli errori tipici {#errori}

::: errore Intervento fondato su una correlazione
I pazienti con più visite guariscono di meno. Abolire le visite sarebbe spostare la lancetta del barometro. Prima di agire si disegna chi influenza chi.
:::

::: errore Mappa causale dedotta dai soli dati
Le stesse tabelle osservate possono nascere da mappe causali diverse, con effetti diversi degli interventi. Una parte delle frecce viene da esperimenti, dal tempo, o dalla conoscenza del campo.
:::

::: errore Sequenza degli stati più probabili
Gli stati più probabili presi uno per uno possono formare una storia impossibile. Per la storia intera si usa Viterbi.
:::

## Esercizi {#esercizi}

::: esercizio Previsione del tempo dagli ombrelli [base]
Lavori in una stanza senza finestre. Se piove il collega porta l'ombrello nel $90\%$ dei giorni, altrimenti nel $20\%$. Il tempo resta uguale da un giorno al seguente con probabilità $0{,}7$. All'inizio pioggia al $50\%$. Lo vedi con l'ombrello per due giorni di fila. Trova la probabilità di pioggia dopo ciascuno.
>>> soluzione
**Il primo giorno.** $\tfrac{0{,}45}{0{,}45+0{,}10}\approx 0{,}818$.
---
**Il secondo.** Previsione $0{,}818\cdot0{,}7+0{,}182\cdot0{,}3\approx 0{,}627$; poi $\tfrac{0{,}627\cdot0{,}9}{0{,}627\cdot0{,}9+0{,}373\cdot0{,}2}\approx 0{,}883$.
:::

::: esercizio Osservazione e intervento [base]
Per ogni frase di' se è un osservare o un imporre: «fra chi beve caffè gli infarti sono di più»; «se togliamo il caffè alla mensa, gli infarti caleranno»; «chi ha la luce accesa di notte vede peggio»; «spegnendo la luce la vista migliora».
>>> soluzione
**Osservare:** la prima e la terza. **Imporre:** la seconda e la quarta.
---
**Il passaggio** dall'una all'altra chiede una mappa. Il caffè può accompagnare il fumo, la luce accesa un difetto di vista che c'era già.
:::

::: esercizio Insieme di variabili da controllare [medio]
$G\to T$, $G\to R$, $T\to M\to R$, $T\to Q\leftarrow R$. Vuoi l'effetto di $T$ su $R$. Quali variabili metti in $Z$? Che cosa succede aggiungendo $M$, oppure $Q$?
>>> soluzione
**La scelta.** Soltanto $G$: chiude $T\leftarrow G\to R$, l'unico cammino che entra in $T$.
---
**Con $M$** si blocca la strada per cui la cura agisce: l'effetto sembrerebbe nullo.
---
**Con $Q$** si apre uno scontro fra $T$ e $R$: compare un legame artificiale.
:::

::: esercizio Memoria di uno stato nascosto [medio]
Con scambio $c$ a ogni lancio e nessun segno visibile, il sospetto $p$ diventa $p(1-c)+(1-p)c$. Mostra che la distanza da $\tfrac12$ si moltiplica per $1-2c$. Con $c=0{,}08$, dopo quanti lanci un sospetto di $0{,}9$ scende a $0{,}6$?
>>> soluzione
**Il conto.** $p(1-c)+(1-p)c-\tfrac12=p(1-2c)+c-\tfrac12=(1-2c)\big(p-\tfrac12\big)$.
---
**I lanci.** Da $0{,}4$ a $0{,}1$: $0{,}84^k\le\tfrac14$, $k\ge\tfrac{\ln4}{0{,}1744}\approx 7{,}95$. Otto lanci.
:::

::: esercizio Stati singoli e percorso più probabile [avanzato]
Le storie possibili di due passi hanno probabilità $P(a,b)=0{,}3$, $P(a,c)=0{,}3$, $P(b,d)=0{,}4$, le altre zero. Trova lo stato più probabile a ogni passo, e la storia più probabile. Poi spiega perché l'algoritmo che cerca il massimo funziona come quello che somma.
>>> soluzione
**Uno per uno.** Al primo passo $a$, con $0{,}6$; al secondo $d$, con $0{,}4$. La storia $(a,d)$ ha probabilità zero.
---
**La storia intera.** $(b,d)$, con $0{,}4$.
---
**Il motivo.** Per numeri positivi $\max(ab,ac)=a\max(b,c)$: anche il massimo si può portare oltre un fattore comune. Ogni passo tiene, per ciascuno stato, la migliore storia che vi arriva; una storia peggiore con lo stesso arrivo non può più recuperare.
:::

## Hai capito? {#domande}

::: domanda Funzione dell'assegnazione casuale
Perché un esperimento in cui una moneta decide chi riceve la cura risponde alla domanda sull'azione?
( ) Perché i due gruppi hanno la stessa grandezza. | Potrebbero averla diversa, e l'esperimento funzionerebbe.
( ) Perché elimina il caso. | Lo usa: il caso resta, e si misura con l'errore standard.
(x) Perché nessuna causa della guarigione può influenzare chi riceve la cura. | La freccia dalla gravità alla cura è tagliata nella realtà.
:::

::: domanda Aggiornamento dopo un evento raro
Dopo venti lanci senza alcun $6$ ne esce uno. Il sospetto sul dado diventa alto?
( ) Sì: il dado truccato dà spesso $6$. | Conta anche il sospetto di prima, che era minuscolo.
(x) Sale, e resta moderato: un indizio solo contro venti. | Se arrivano altri $6$ il sospetto cresce in fretta.
( ) No, resta identico. | L'indizio lo triplica o quasi, partendo da poco.
:::

::: domanda Controllo per una variabile successiva alla cura
Conosci età, gravità, e la pressione misurata **dopo** la cura. Vuoi l'effetto della cura sulla guarigione. Quali tieni ferme?
(x) Età e gravità. | Precedono la cura e possono influenzare sia chi la riceve sia chi guarisce.
( ) Tutte e tre: più informazione è meglio. | La pressione dopo la cura è un suo effetto, e toglierebbe una parte di ciò che si cerca.
( ) Nessuna: i dati parlano da soli. | Osservati così, qui dicevano il contrario del vero.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una rete ripetuta nel tempo segue uno stato nascosto: si prevede, poi si corregge con il segno visto.
- I segni futuri aiutano a capire il passato; la storia più probabile si cerca con il massimo.
- Osservare e imporre sono operazioni diverse: imporre taglia le frecce che entrano.
- Con la mappa causale e le variabili giuste si calcola l'effetto di un'azione mai compiuta.
:::

**Prima di questa lezione**: [Calcolo esatto ed estrazioni casuali](unit:reti-bayesiane-3); [Correlazione, causalità, confondimento](unit:variabili-congiunte-4).

**Per approfondire**: J. Pearl, M. Glymour, N. P. Jewell, *Causal Inference in Statistics: A Primer*, 2016; L. R. Rabiner, «A Tutorial on Hidden Markov Models», *Proceedings of the IEEE*, 1989.

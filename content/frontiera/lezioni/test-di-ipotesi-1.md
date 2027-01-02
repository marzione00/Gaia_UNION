---
unit: test-di-ipotesi-1
titolo: Ipotesi nulla e valore p
sottotitolo: Una tazza di tè, una supposizione da mettere in difficoltà e il significato di p
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Esperimento della signora del tè
Una signora sostiene di riconoscere dal sapore se nella tazza è stato versato prima il latte o prima il tè. Le si preparano otto tazze, quattro per tipo, in ordine casuale, e le si dice che sono quattro e quattro. Le indovina tutte. Le credi?
:::

Chiunque, tirando a caso, può indovinare. La domanda utile è quanto spesso accade. Se la fortuna basta a spiegare il risultato una volta su due, l'esperimento non dice niente. Se basta una volta su settanta, la spiegazione «ha tirato a caso» comincia a costare cara.

## L'idea in parole {#idea}

::: idea Supporre che non ci sia niente, e guardare se regge
Si parte dalla supposizione più noiosa: la signora tira a caso, la cura è inutile, la moneta è onesta. È l'**ipotesi nulla**. Sotto quella supposizione si calcola quanto spesso uscirebbe un risultato almeno così lontano dal normale. Se la risposta è «quasi mai», la supposizione è in difficoltà.
:::

È il modo in cui si smaschera un giocatore che al tavolo riceve quattro assi per tre mani di fila. Con un mazzo onesto può accadere. È così raro che si comincia a guardare il mazzo.

L'analogia ha due limiti.

- Al tavolo il sospetto dipende anche da chi è il giocatore. Il calcolo ignora la reputazione, e chi legge il risultato deve rimetterla nel conto.
- Quattro assi si notano perché li si aspettava come segno d'imbroglio. Se si va a caccia di stranezze dopo aver visto le carte, ogni mano ne ha una.

## L'esperimento guidato {#esperimento}

::: previsione Test di permutazione
Dieci piante simili: cinque a caso ricevono un concime, le altre no. Le concimate crescono in media $4{,}4$ centimetri in più. Per giudicare il concime senza formule, che cosa conviene fare con i dieci numeri?
( ) Controllare se $4{,}4$ è un numero grande.
( ) Ripetere la misura delle stesse piante.
(x) Dividere i dieci numeri in due gruppi di cinque in tutti i modi possibili e guardare quante divisioni danno una differenza così grande.
( ) Togliere la pianta più alta e rifare la media.
>>> esito
Se il concime è inutile ogni pianta sarebbe cresciuta uguale con o senza: le etichette «concimata» e «no» sono state attaccate a caso, e ognuna delle $252$ divisioni era ugualmente probabile. Fra queste, $16$ danno una differenza di almeno $4{,}4$ in un verso o nell'altro: $\tfrac{16}{252}\approx 0{,}063$.
:::

::: laboratorio verifica
{"vista":"rimescola","gruppi":[[12,15,17,18,21],[9,11,12,14,15]],"nomi":["con concime","senza concime"],"unita":"cm","mescolate":0}
---
Aumenta i rimescolamenti uno alla volta e guarda dove cadono le differenze. Poi mostrali tutti: la differenza osservata sta nel mucchio o in una coda? Conta le divisioni estreme sulle due code.
:::

Il metodo si chiama **test di permutazione**. Il rimescolamento usa una cosa sola: che le etichette siano state assegnate a caso. Niente campane, niente deviazioni. È anche il motivo per cui negli esperimenti si sorteggia: il sorteggio autorizza il calcolo.

## Il formalismo {#formalismo}

::: definizione Ipotesi, statistica, valore p
L'**ipotesi nulla** $H_0$ descrive un mondo senza l'effetto cercato. Una **statistica del test** $T$ misura quanto i dati si allontanano da quel mondo. Il **valore p** è la probabilità, calcolata supponendo vera $H_0$, di un valore di $T$ almeno così estremo come quello osservato: $p=P_{H_0}(T\ge t)$.
:::

::: lettura Settanta modi di scegliere quattro tazze
{"w":430,"h":230,"items":[{"t":"line","p":[44,176,400,176],"c":"muted","w":1.6},{"t":"rect","p":[60,172.4,48,3.6],"c":"force","parte":"b"},{"t":"text","p":[84,164.4],"s":"1","size":16,"c":"force","parte":"b"},{"t":"text","p":[84,196],"s":"0","size":15,"c":"muted"},{"t":"rect","p":[128,118.4,48,57.6],"c":"force","parte":"b"},{"t":"text","p":[152,110.4],"s":"16","size":16,"c":"force","parte":"b"},{"t":"text","p":[152,196],"s":"1","size":15,"c":"muted"},{"t":"rect","p":[196,46.400000000000006,48,129.6],"c":"force","parte":"b"},{"t":"text","p":[220,38.400000000000006],"s":"36","size":16,"c":"force","parte":"b"},{"t":"text","p":[220,196],"s":"2","size":15,"c":"muted"},{"t":"rect","p":[264,118.4,48,57.6],"c":"force","parte":"b"},{"t":"text","p":[288,110.4],"s":"16","size":16,"c":"force","parte":"b"},{"t":"text","p":[288,196],"s":"3","size":15,"c":"muted"},{"t":"rect","p":[332,172.4,48,3.6],"c":"force2","parte":"e"},{"t":"text","p":[356,164.4],"s":"1","size":16,"c":"force2","parte":"e"},{"t":"text","p":[356,196],"s":"4","size":15,"c":"muted"},{"t":"text","p":[222,218],"s":"tazze indovinate su quattro","size":15,"c":"muted"}]}
---
$$p=\frac{\parte{e}{1}}{\parte{b}{1+16+36+16}+\parte{e}{1}}=\frac1{70}\approx 0{,}014$$

[b] $\binom 4k\binom 4{4-k}$ : le scelte con $k$ tazze giuste, per chi tira a caso
[e] $k=4$ : l'unica scelta giusta fra le settanta possibili
:::

Con tre tazze giuste su quattro il conto cambia: vanno sommate le scelte con tre e quelle con quattro, $\tfrac{17}{70}\approx 0{,}24$. Un solo errore toglie ogni valore alla prova. Fisher aveva scelto otto tazze per questo: con sei la prova perfetta avrebbe $p=\tfrac1{20}$, appena convincente.

**Uno o due versi.** Se contano gli scostamenti in entrambe le direzioni si sommano le due code. Il verso si decide prima di guardare i dati.

**Una soglia.** Chi deve decidere fissa in anticipo un livello $\alpha$, spesso $0{,}05$, e dichiara il risultato **significativo** se $p\le\alpha$. La parola vuol dire «difficile da attribuire al caso», e tace sull'importanza dell'effetto.

**Test e intervalli.** Un intervallo al $95\%$ contiene proprio i valori che un test al $5\%$ non rifiuterebbe. L'intervallo dice di più, perché mostra anche quanto può essere grande l'effetto.

::: approfondimento Ronald Fisher a Rothamsted
L'episodio è vero, o quasi. Negli anni venti, alla stazione agricola di Rothamsted, l'algologa Muriel Bristol rifiutò una tazza offerta da Ronald Fisher perché il latte era stato versato per primo. Fisher disse che la differenza era impossibile da sentire, e un collega propose di provare. Nel $1935$ Fisher aprì con questa storia il secondo capitolo di *The Design of Experiments*, senza nominare la signora e senza dire come era andata. Un testimone raccontò molti anni dopo che le aveva riconosciute tutte. Il capitolo spiega soprattutto come preparare la prova: quante tazze, in quale ordine, e perché soltanto il sorteggio protegge dalle differenze a cui nessuno ha pensato.
:::

## Le dimostrazioni {#dimostrazione}

**Perché le settanta scelte sono equiprobabili.** L'ordine delle tazze è stato sorteggiato: ognuna delle $\binom84=70$ posizioni delle quattro tazze «prima il latte» ha probabilità $\tfrac1{70}$. La signora che tira a caso dà una risposta che non dipende dal sorteggio, qualunque sia il suo modo di scegliere. La probabilità che coincida con quella giusta è $\tfrac1{70}$. $\square$

**Quanto spesso p è piccolo.** Supponiamo vera $H_0$ e sia $G(t)=P_{H_0}(T\ge t)$, così $p=G(T)$. Se $T$ è continua, $G(T)$ è uniforme fra $0$ e $1$: $P(p\le\alpha)=\alpha$. Se $T$ ha valori discreti, $p$ può assumere soltanto alcuni valori e $P(p\le\alpha)\le\alpha$. In entrambi i casi la soglia $\alpha$ è un tetto alla frequenza dei falsi allarmi. $\square$

**Test e intervalli si corrispondono.** Il test a due versi di $H_0:\mu=m$ rifiuta quando $|\bar x-m|>t\,\tfrac s{\sqrt n}$. I valori $m$ che sopravvivono sono quelli con $|\bar x-m|\le t\,\tfrac s{\sqrt n}$, cioè l'intervallo di Student. $\square$

## Esempi svolti {#esempi}

::: esempio Test sull'equità di una moneta
Una moneta lanciata venti volte dà quindici teste. Si vuole sapere se è truccata, in un verso o nell'altro.

**L'ipotesi nulla.** $p_{\text{testa}}=\tfrac12$. La statistica è la distanza da dieci: $5$.

**Le code.** Almeno quindici teste: $\tfrac{21700}{2^{20}}\approx 0{,}0207$. Al massimo cinque: altrettanto.

**Il valore p.** $0{,}041$. Con una moneta onesta uno scostamento così capita una volta su ventiquattro.

**La lettura.** Se la moneta viene dalla tua tasca, il sospetto resta debole. Se viene dal banco di un giocoliere, basta per chiederne un'altra.
:::

::: esempio Test $t$ per dati accoppiati
Le dieci differenze di sonno hanno media $1{,}58$ ed errore standard $0{,}389$. Verificare l'ipotesi che la seconda sostanza equivalga alla prima.

**La statistica.** $t=\tfrac{1{,}58-0}{0{,}389}\approx 4{,}06$, con nove gradi di libertà.

**Il valore p.** $P(|T_9|\ge 4{,}06)\approx 0{,}0028$: circa tre volte su mille.

**Il legame.** L'intervallo al $95\%$ era $[0{,}70;\ 2{,}46]$ e lascia fuori lo zero, d'accordo con $p<0{,}05$.
:::

Il programma elenca tutte le divisioni delle dieci piante, e poi le settanta scelte delle tazze.

```python Tutte le divisioni
from itertools import combinations

concime = [12, 15, 17, 18, 21]
senza = [9, 11, 12, 14, 15]
dati = concime + senza
vista = sum(concime) / 5 - sum(senza) / 5

tutte = estreme = 0
for scelti in combinations(range(10), 5):
    a = sum(dati[i] for i in scelti)
    d = a / 5 - (sum(dati) - a) / 5
    tutte += 1
    estreme += abs(d) >= abs(vista) - 1e-9
print(f"{vista:.1f}", estreme, tutte, f"{estreme / tutte:.3f}")

tazze = list(combinations(range(8), 4))
giuste = {0, 1, 2, 3}
for k in range(5):
    print(k, sum(len(giuste & set(s)) == k for s in tazze), end="  ")
print()
>>> uscita
4.4 16 252 0.063
0 1  1 16  2 36  3 16  4 1
```

Con gruppi più grandi le divisioni diventano troppe: venti contro venti ne ha oltre cento miliardi. Si estraggono allora alcune migliaia di rimescolamenti a caso, e la frequenza approssima $p$.

## Gli errori tipici {#errori}

::: errore Valore $p$ letto come probabilità dell'ipotesi
$p$ si calcola supponendo $H_0$ vera, quindi tace sulla sua probabilità. È lo stesso scambio fra $P(A\mid B)$ e $P(B\mid A)$ delle [malattie rare](unit:probabilita-e-teorema-di-bayes-1).
:::

::: errore Valore $p$ elevato letto come prova di uguaglianza
Con $p=0{,}40$ i dati sono compatibili con l'assenza di effetto, e forse anche con un effetto notevole. Un esperimento piccolo dà quasi sempre un $p$ grande. Per sostenere «nessuna differenza» si guarda se l'intervallo è stretto attorno allo zero.
:::

::: errore Verso scelto dopo i dati
Contare una coda sola perché la differenza è risultata positiva dimezza $p$ senza alcun merito. Se si era disposti a dichiarare anche il verso opposto, le code sono due.
:::

## Esercizi {#esercizi}

::: esercizio Numero di scelte con dodici tazze [base]
Con dodici tazze, sei per tipo, quante scelte ci sono? Quanto vale $p$ se la signora le riconosce tutte? E se ne sbaglia una per tipo?
>>> soluzione
**Le scelte.** $\binom{12}6=924$.
---
**Tutte giuste.** $\tfrac1{924}\approx 0{,}0011$.
---
**Cinque su sei.** $\binom65\binom61=36$ scelte, più quella perfetta: $\tfrac{37}{924}\approx 0{,}040$. Con dodici tazze un errore è ancora tollerabile.
:::

::: esercizio Affermazioni corrette sul valore $p$ [base]
Uno studio trova $p=0{,}03$. Quali frasi sono giuste? (a) C'è il $3\%$ di probabilità che l'effetto manchi. (b) Senza effetto, un risultato almeno così estremo capiterebbe $3$ volte su $100$. (c) L'effetto è importante. (d) Al livello $0{,}01$ il risultato non sarebbe dichiarato significativo.
>>> soluzione
**Le giuste.** La seconda, che è la definizione, e la quarta, perché $0{,}03>0{,}01$.
---
**Le sbagliate.** La prima scambia la condizione. La terza confonde quanto un effetto è visibile con quanto è grande.
:::

::: esercizio Valore $p$ minimo con sei piante [medio]
Un esperimento ha tre piante trattate e tre di controllo. Qual è il più piccolo $p$ a due versi che il rimescolamento può dare? Che cosa ne deduci?
>>> soluzione
**Le divisioni.** $\binom63=20$.
---
**Il minimo.** Quando i trattati sono i tre più alti, la divisione osservata e quella opposta sono le più estreme: $\tfrac2{20}=0{,}10$.
---
**La deduzione.** Con tre per gruppo nessun risultato può scendere sotto $0{,}05$: l'esperimento era deciso prima di cominciare.
:::

::: esercizio Corrispondenza fra intervallo e test [medio]
Un intervallo al $95\%$ per una differenza media è $[0{,}4;\ 3{,}6]$, da un campione grande. Ricava l'errore standard, la statistica del test di «nessuna differenza» e un'approssimazione di $p$.
>>> soluzione
**La stima.** Il centro: $2$. La mezza larghezza: $1{,}6=1{,}96\,e$, quindi $e\approx 0{,}816$.
---
**La statistica.** $z=\tfrac2{0{,}816}\approx 2{,}45$.
---
**Il valore p.** $P(|Z|\ge 2{,}45)\approx 0{,}014$, minore di $0{,}05$ come doveva.
:::

::: esercizio Distribuzione del valore $p$ [avanzato]
In un test con statistica continua a coda destra mostra che, se l'effetto esiste e la densità di $T$ si sposta verso destra, i $p$ piccoli diventano più frequenti dei grandi. Che aspetto ha l'istogramma di mille valori $p$ quando in $700$ casi l'effetto manca?
>>> soluzione
**La densità di $p$.** Con $p=G(T)$, dove $G$ è la coda sotto $H_0$, la densità di $p$ nel mondo con l'effetto è il rapporto $\tfrac{f_1(t)}{f_0(t)}$ calcolato in $t=G^{-1}(p)$.
---
**Il verso.** Se $f_1$ è $f_0$ spostata a destra, per esempio due campane, il rapporto cresce con $t$, e $t$ grande corrisponde a $p$ piccolo.
---
**L'istogramma.** Un pavimento piatto, alto quanto $700$ valori sparsi in modo uniforme, più una cima vicino a zero. L'altezza del pavimento permette di stimare quante ipotesi nulle sono vere.
:::

## Hai capito? {#domande}

::: domanda Motivazione del sorteggio
Nel confronto fra piante, perché il concime va assegnato per sorteggio?
( ) Per avere due gruppi identici. | Il sorteggio produce gruppi diversi, con differenze governate da una legge nota.
(x) Perché sotto l'ipotesi nulla rende equiprobabili tutte le divisioni, e quindi calcolabile $p$. | E protegge dalle differenze a cui nessuno ha pensato.
( ) Perché serve a nascondere il trattamento a chi misura. | È un'altra precauzione, utile anch'essa, che si ottiene con le etichette coperte.
:::

::: domanda Confronto fra due valori $p$
Lo studio A ha $p=0{,}04$, lo studio B $p=0{,}06$, sulla stessa cura e con stime simili. Che cosa si conclude?
( ) A conferma la cura e B la smentisce. | La differenza fra i due è minima; la soglia la ingigantisce.
(x) I due studi dicono quasi la stessa cosa, e insieme pesano di più. | Conviene unire le stime, come con i margini d'errore.
( ) B ha usato meno dati. | Possibile, ma dai soli $p$ è impossibile saperlo.
:::

::: domanda Interpretazione giornalistica di un test
Un quotidiano scrive: «Risultato significativo: la probabilità che sia dovuto al caso è del $2\%$». Come va corretta la frase?
( ) «La cura funziona nel $98\%$ dei pazienti.» | Confonde la prova con l'efficacia.
(x) «Se ci fosse soltanto il caso, un risultato così estremo capiterebbe $2$ volte su $100$.» | La condizione «se» è la parte che manca.
( ) «La probabilità che la cura funzioni è del $98\%$.» | È lo stesso scambio, visto dall'altra parte.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un test mette alla prova un mondo senza effetto e chiede quanto i dati vi sarebbero strani.
- $p$ è una probabilità dei dati, calcolata supponendo vera l'ipotesi nulla.
- Con un sorteggio, rimescolare le etichette dà $p$ senza altre ipotesi.
- Significativo vuol dire difficile da attribuire al caso; quanto conti lo dice l'intervallo.
:::

**Prima di questa lezione**: [Interpretazione del margine d'errore](unit:intervalli-di-confidenza-4).

**Dopo questa lezione**: [Errori di prima e di seconda specie](unit:test-di-ipotesi-2).

**Per approfondire**: R. A. Fisher, *The Design of Experiments*, il capitolo 2; R. L. Wasserstein e N. A. Lazar, «The ASA Statement on p-Values», *The American Statistician*, 2016.

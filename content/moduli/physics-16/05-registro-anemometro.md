---
id: m05
titolo: Il registro dell'albero dell'anemometro
sottotitolo: Leggere una registrazione di oscillazioni e decidere se il modello armonico regge
tipo: dati
livello: applica
minuti: 30
luogo: sito:stazione
concetti: periodo e frequenza; isocronismo; limiti del modello ideale (grandi ampiezze, attrito); frequenza propria e risonanza; incertezza di una misura di tempo
fonti: Libro della galassia, capitolo «Oscillazioni armoniche», sezioni 5.6 e 5.7; A. P. French, Vibrations and Waves, MIT Introductory Physics Series (1971), capitoli 3 e 4
c-Pa: 0.84
c-q: 0.94
c-A0: 12
c-A1: A0*q
c-A2: A0*q^2
c-A3: A0*q^3
c-A4: A0*q^4
c-A5: A0*q^5
c-A10: A0*q^10
c-t1: Pa
c-t2: 2*Pa
c-t3: 3*Pa
c-t4: 4*Pa
c-t5: 5*Pa
c-me: 35
c-ka: 4*pi^2*me/Pa^2
c-fa: 1/Pa
c-loss: 1-q^2
c-lossp: 100*loss
c-Qa: 2*pi/loss
c-Da: 0.08
c-vr: fa*Da/0.2
c-n2: ln(0.5)/ln(q)
c-fa2: fa/sqrt(2)
c-vr2: vr/sqrt(2)
c-f1: ka*0.01
---
## Una richiesta della stazione meteorologica {#richiesta}

La stazione meteorologica della zona misura il vento con un anemometro montato in cima a un albero d'acciaio alto alcuni metri. Da qualche settimana la tecnica di turno, Ines Maralda, ha notato che nelle giornate di brezza leggera l'albero vibra in modo visibile, mentre con il vento forte resta quasi fermo. Ha fissato in cima all'albero un sensore di spostamento e, in una giornata senza vento, ha dato all'albero un colpo secco con un mazzuolo di gomma per registrarne le oscillazioni libere. Il registro, ridotto all'essenziale, è riportato qui sotto: per ogni cresta della registrazione sono annotati l'istante in cui l'albero raggiunge lo spostamento massimo verso est e il valore di quello spostamento.

| Cresta | Istante | Spostamento massimo |
|---|---|---|
| 0 | 0,00 s | {{A0|1}} mm |
| 1 | {{t1|2}} s | {{A1|1}} mm |
| 2 | {{t2|2}} s | {{A2|1}} mm |
| 3 | {{t3|2}} s | {{A3|1}} mm |
| 4 | {{t4|2}} s | {{A4|1}} mm |
| 5 | {{t5|2}} s | {{A5|1}} mm |

Il compito di questo modulo è leggere la tabella come la leggerebbe un fisico: estrarre il periodo e la frequenza, verificare se il moto è isocrono, quantificare lo smorzamento, stimare la rigidezza dell'albero e, infine, spiegare le vibrazioni con la brezza leggera.

## Il periodo e la frequenza {#periodo}

Le creste si susseguono a intervalli regolari di {{Pa|2}} s. Il periodo si legge dunque direttamente, ma conviene ricavarlo dall'intervallo più lungo disponibile, dalla cresta 0 alla cresta 5, per la stessa ragione per cui al cippo si cronometrano venti oscillazioni invece di una: l'incertezza con cui si individua l'istante di una cresta pesa meno su un intervallo lungo. Cinque periodi in {{t5|2}} s danno $T = {{Pa|2}}\un{s}$ e una frequenza

$$f = \frac1T = {{fa|2}}\un{Hz}.$$

Un dettaglio della tabella va notato: gli istanti delle creste sono equidistanti anche se l'ampiezza diminuisce da una cresta all'altra. Il periodo è rimasto lo stesso mentre l'ampiezza calava di quasi un quarto. È la prova sperimentale dell'isocronismo per questo oscillatore, almeno entro l'intervallo di ampiezze osservato, e indica che la forza con cui l'albero tende a raddrizzarsi è proporzionale alla sua flessione, come nella legge di Hooke.

## La rigidezza dell'albero {#rigidezza}

L'albero è un oggetto esteso, che si flette lungo tutta la sua altezza, ma per le sue oscillazioni più lente si comporta come una molla con una massa all'estremità. I costruttori indicano una massa efficace, la massa che, posta in cima a una molla ideale, oscillerebbe con lo stesso periodo; per l'albero della stazione vale circa {{me}} kg, anemometro compreso. Dalla formula del periodo si ricava la costante elastica efficace:

$$k = \frac{4\pi^2 m}{T^2} = {{ka|0}}\un{N/m}.$$

Il numero dice che, per spostare la cima dell'albero di un centimetro, occorre una forza di circa {{f1|0}} N, la spinta di una mano decisa. Questa stima sarà utile per giudicare se il vento possa piegare l'albero in modo pericoloso.

Nella formula non compare la gravità del pianeta. L'albero è un oscillatore «a molla», come la massa appesa del primo capitolo, e la sua frequenza sarebbe la stessa sulla Terra. La gravità comprime un poco l'albero e lo rende in realtà leggermente meno rigido rispetto a un albero orizzontale, ma per un'asta corta e robusta l'effetto è trascurabile.

## Quanto si smorza {#smorzamento}

Le ampiezze successive diminuiscono sempre nello stesso rapporto: ogni cresta è {{q|2}} volte la precedente. Una diminuzione con rapporto costante si chiama decadimento esponenziale, ed è tipica delle oscillazioni frenate da un attrito proporzionale alla velocità, come quello dell'aria e quello interno dell'acciaio. Il rapporto costante permette previsioni semplici: dopo dieci periodi l'ampiezza è $12 \cdot {{q|2}}^{10} = {{A10|1}}$ mm, e l'ampiezza si dimezza dopo circa {{n2|1}} periodi.

Poiché l'energia è proporzionale al quadrato dell'ampiezza, a ogni ciclo l'albero conserva la frazione ${{q|2}}^2$ della sua energia e ne perde il {{lossp|1}}%. Il fattore di qualità, definito come $2\pi$ diviso la frazione di energia persa in un ciclo, vale

$$Q = \frac{2\pi}{1 - q^2} \approx {{Qa|0}}.$$

È un valore intermedio: abbastanza alto perché l'albero oscilli per molti cicli dopo un colpo, abbastanza basso perché le oscillazioni si spengano in una decina di secondi.

::: nota Lo smorzamento e il periodo
Lo smorzamento allunga leggermente il periodo rispetto all'oscillatore ideale, ma per un fattore di qualità di qualche decina la correzione è inferiore a una parte su diecimila, del tutto invisibile in questa tabella. Il periodo misurato si può quindi usare come periodo dell'oscillatore ideale.
:::

## Perché la brezza fa più danni del vento forte {#brezza}

Resta la domanda della tecnica. Quando l'aria scorre attorno a un cilindro, come il tubo dell'albero, si staccano dietro di esso vortici alternati, uno da un lato e uno dall'altro, che esercitano sull'albero una spinta laterale alternata. La frequenza con cui si staccano dipende dalla velocità del vento $v$ e dal diametro $D$ del tubo; per un ampio intervallo di velocità vale circa

$$f_{\text{vortici}} \approx 0{,}2\,\frac{v}{D},$$

dove il numero 0,2 è il numero di Strouhal, ricavato dagli esperimenti. Con un tubo di diametro $D = {{Da|2}}\un{m}$ la frequenza dei vortici coincide con la frequenza propria dell'albero, {{fa|2}} Hz, quando il vento soffia a circa

$$v = \frac{f\,D}{0{,}2} = {{vr|2}}\un{m/s},$$

cioè con una brezza leggerissima. A quella velocità ogni vortice spinge l'albero nel momento giusto del suo ciclo, l'energia si accumula di oscillazione in oscillazione e l'ampiezza cresce finché la perdita per ciclo la bilancia: è la risonanza. Con il vento forte la frequenza dei vortici è molto più alta di quella propria e le spinte si susseguono troppo in fretta perché l'albero le segua; l'effetto netto è piccolo.

La lettura dei dati suggerisce due rimedi, che la stazione può valutare. Il primo è cambiare la frequenza propria dell'albero, irrigidendolo con tiranti, così che la risonanza cada a velocità del vento più alte, dove i vortici si staccano in modo meno regolare. Il secondo è abbassare il fattore di qualità con uno smorzatore, per esempio una massa sospesa in un bagno d'olio in cima all'albero, così che l'ampiezza di risonanza resti piccola. Il caso della colonia sulle passerelle discute la stessa scelta su una scala più grande.

## Che cosa la tabella non dice {#cautele}

Una buona lettura dei dati dichiara anche i propri limiti. La tabella registra le creste in una sola direzione, quella est-ovest, e un albero può oscillare in due direzioni con frequenze diverse se non è perfettamente simmetrico. La misura è stata fatta in un giorno senza vento, e con il vento l'aria che scorre attorno al tubo può aggiungere o togliere smorzamento. Infine il colpo del mazzuolo ha eccitato soprattutto il modo di oscillazione più lento; l'albero ne ha altri, più rapidi, nei quali si flette a forma di «S», e che una registrazione delle sole creste maggiori non mostra. Le conclusioni valgono per il modo più lento, quello che preoccupa la stazione.

## Domande di controllo {#controllo}

::: esercizio Creste equidistanti [base]
Quale caratteristica della tabella mostra che il moto dell'albero è isocrono?
>>> soluzione
Gli istanti delle creste sono equidistanti, {{Pa|2}} s l'uno dall'altro, mentre le ampiezze diminuiscono. Se il periodo dipendesse dall'ampiezza, gli intervalli fra le creste cambierebbero man mano che l'ampiezza cala.
:::

::: esercizio Un albero con un'antenna in più [medio]
Sull'albero viene montata un'antenna che porta la massa efficace da {{me}} kg al doppio, senza cambiarne la rigidezza. Con quale velocità del vento si avrebbe ora la risonanza?
>>> soluzione
La frequenza propria, proporzionale a $1/\sqrt{m}$, diminuisce del fattore $\sqrt2$, a circa {{fa2|2}} Hz. La velocità di risonanza è proporzionale alla frequenza, quindi scende anch'essa del fattore $\sqrt2$, a circa {{vr2|2}} m/s: la risonanza resta un problema di brezze leggere.
:::

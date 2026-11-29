---
id: m18
titolo: Problemi di gravitazione su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dall'attrazione fra due sfere alla velocità di fuga, passando per il peso in quota, la massa della stella, il campo dentro il pianeta, le maree, i satelliti e gli orologi in orbita
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: legge di gravitazione universale; costante di gravitazione; sovrapposizione dei campi; campo gravitazionale; massa e peso; teorema dei gusci; gravità superficiale; variazione del campo con la quota; campo all'interno di un pianeta; potenziale gravitazionale; energia potenziale gravitazionale; velocità di fuga; maree; principio di equivalenza; limiti della gravitazione newtoniana
fonti: Libro della galassia, capitolo «Gravitazione», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-gm: g*(R*1000)^2/1e14
c-p3: 80*g*(R/(R+R))^2
c-p4: g*(R/(R+2000))^2
c-p5: g/2
c-p7: sqrt(2*g*R*1000*(1-R/(R+1000)))
c-p8: sqrt(g*(R*1000)^2/((R+500)*1000))
c-p8t: 2*pi*(R+500)*1000/sqrt(g*(R*1000)^2/((R+500)*1000))/60
c-p9: 4*pi^2*(1.5e11)^3/(6.6743e-11*(365.25*86400)^2)/1e30
c-p11b: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000-R
c-p12: 2*pi*sqrt(R*1000/g)/60
c-p13: sqrt(g*R*1000)/1000
c-p15: g*R*1000/(2.998e8)^2*86400*1e6
c-mm: g*(R*1000)^2/6.6743e-11/1e24
c-dm: (g*(R*1000)^2/6.6743e-11)/(4/3*pi*(R*1000)^3)/1000
---
## Prima di cominciare {#uso}

I problemi usano i dati del pianeta: un campo superficiale di {{g|2}} m/s², un raggio di {{R|0}} km e un prodotto $GM$ di circa {{gm|2}} × 10¹⁴ m³/s². Dove serve, $G = 6{,}674 \times 10^{-11}$ N·m²/kg². Il pianeta è trattato come una sfera a strati, e si trascurano la rotazione e l'aria, salvo che il testo dica altro.

## Come controllare i risultati {#controllo-risultati}

Ogni risultato si può controllare con due domande. La prima riguarda le unità: un campo deve uscire in metri al secondo quadrato, un potenziale in joule per chilogrammo, una velocità in metri al secondo; se non è così, c'è un errore nella formula. La seconda riguarda l'ordine di grandezza: un campo in quota deve essere più piccolo di quello del suolo, una velocità orbitale più piccola della velocità di fuga, la forza fra oggetti comuni minuscola rispetto al loro peso. Un risultato che contraddice una di queste aspettative va ricontrollato prima di essere scritto.

## Livello base {#base}

::: esercizio Due sfere di piombo [base]
Due sfere di piombo di 50 kg ciascuna hanno i centri a 40 cm. Con quale forza si attraggono?
>>> soluzione
$F = 6{,}674 \times 10^{-11} \times 2500/0{,}16 \approx 1{,}0 \times 10^{-6}$ N.
:::

::: esercizio La distanza tripla [base]
La forza fra due corpi vale 9 N. Quanto vale se la distanza triplica? E se, insieme, una delle due masse raddoppia?
>>> soluzione
Con la distanza tripla, $9/9 = 1$ N. Raddoppiando una massa, 2 N.
:::

::: esercizio Il peso a un raggio di quota [base]
Quanto pesa un astronauta di 80 kg a una quota pari al raggio del pianeta, cioè a una distanza dal centro di due raggi?
>>> soluzione
Il campo è un quarto di quello in superficie: il peso vale circa {{p3|0}} N.
:::

::: esercizio Il campo a 2000 km [base]
Quanto vale il campo gravitazionale del pianeta a 2000 km di quota?
>>> soluzione
$g\,(R/(R+h))^2$, circa {{p4|2}} m/s².
:::

::: esercizio Il campo a metà raggio [base]
In un pianeta ideale di densità uniforme, con lo stesso campo superficiale del pianeta della colonia, quanto varrebbe il campo a metà strada fra la superficie e il centro?
>>> soluzione
Dentro una sfera uniforme il campo è proporzionale alla distanza dal centro: a metà raggio vale la metà, circa {{p5|2}} m/s².
:::

## Livello medio {#medio}

::: esercizio La massa dal campo [medio]
Ricava la massa del pianeta dal suo campo superficiale e dal suo raggio, e la sua densità media.
>>> soluzione
$M = gR^2/G$, circa {{mm|2}} × 10²⁴ kg. Il volume vale $\tfrac43\pi R^3$, e la densità circa {{dm|2}} g/cm³.
:::

::: esercizio Il razzo che sale a mille chilometri [medio]
Con quale velocità minima bisogna lanciare in verticale un razzo perché raggiunga, senza motori accesi dopo il lancio, una quota di 1000 km?
>>> soluzione
Dalla conservazione dell'energia: $\tfrac12 v^2 = GM(1/R - 1/(R+h)) = gR\,(1 - R/(R+h))$, quindi $v$ circa {{p7|0}} m/s.
:::

::: esercizio Il satellite a 500 km [medio]
Quale velocità deve avere un satellite su un'orbita circolare a 500 km di quota? Quanto dura un giro?
>>> soluzione
$v = \sqrt{GM/(R+h)}$, circa {{p8|0}} m/s. Il periodo è la circonferenza divisa per la velocità, circa {{p8t|0}} minuti.
:::

::: esercizio La massa del Sole [medio]
Con la distanza Terra-Sole di $1{,}5 \times 10^{11}$ m e l'anno di 365,25 giorni, ricava la massa del Sole.
>>> soluzione
$M = 4\pi^2 a^3/(GT^2)$, circa {{p9|2}} × 10³⁰ kg.
:::

::: esercizio La marea a confronto [medio]
Un satellite A ha una massa doppia di un satellite B ed è a una distanza doppia dal pianeta. Quale dei due produce la marea più forte?
>>> soluzione
La marea è proporzionale a $M/r^3$: per A vale $2/8 = 1/4$ di quella di B. Il satellite B, più leggero ma più vicino, produce la marea più forte.
:::

::: esercizio L'orbita che segue il giorno [medio]
A quale quota un satellite su un'orbita equatoriale circolare girerebbe in un tempo pari a un giorno del pianeta, restando fermo sopra lo stesso punto?
>>> soluzione
Dalla terza legge, $r^3 = GM\,T^2/(4\pi^2)$ con $T$ pari al giorno di {{dayH|1}} ore. Ne segue una quota di circa {{p11b|0}} km.
:::

## Livello avanzato {#avanzato}

::: esercizio La galleria attraverso il pianeta [avanzato]
In un pianeta ideale di densità uniforme si scava una galleria diritta attraverso il centro. Mostra che un corpo lasciato cadere nella galleria, senza attriti, oscilla di moto armonico, e calcola il periodo con il campo del pianeta.
>>> soluzione
Dentro la sfera uniforme il campo vale $g\,r/R$, diretto verso il centro: una forza di richiamo proporzionale alla distanza, come quella di una molla. Il moto è armonico con pulsazione $\sqrt{g/R}$ e periodo $2\pi\sqrt{R/g}$, circa {{p12|0}} minuti, lo stesso di un satellite radente.
:::

::: esercizio La velocità di un satellite radente [avanzato]
Confronta la velocità di un satellite in orbita circolare radente alla superficie con la velocità di fuga. Quale relazione c'è fra le due?
>>> soluzione
Il satellite radente ha $v = \sqrt{gR}$, circa {{p13|2}} km/s; la velocità di fuga è $\sqrt{2gR}$, maggiore del fattore $\sqrt2$.
:::

::: esercizio La sovrapposizione fra due sfere [avanzato]
Due sfere di 100 kg sono fissate a 1 m di distanza. Una piccola sfera di 1 kg viene messa sulla retta che le unisce, a 50 cm da entrambe. Quale forza risultante riceve? E se viene spostata a 25 cm da una e 75 cm dall'altra?
>>> soluzione
Al centro ciascuna sfera attrae la piccola con $F = G \times 100 \times 1/0{,}25 \approx 2{,}7 \times 10^{-8}$ N, e le due attrazioni, uguali e opposte, si annullano. A 25 cm e 75 cm: $G \times 100\,(1/0{,}0625 - 1/0{,}5625) \approx 9{,}5 \times 10^{-8}$ N, verso la sfera più vicina.
:::

::: esercizio L'orologio lontano [avanzato]
Di quanto si discostano gli orologi in una base in orbita molto alta rispetto a quelli sulla superficie, per effetto della sola gravità, se si trascura il moto della base? Usa la differenza di potenziale fra la superficie e l'infinito.
>>> soluzione
La differenza relativa di ritmo vale $gR/c^2$; in un giorno corrisponde a circa {{p15|1}} milionesimi di secondo: l'orologio lontano va avanti.
:::

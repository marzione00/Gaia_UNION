---
id: m07
titolo: Il trasferimento di Hohmann
sottotitolo: La dimostrazione, a partire dalla conservazione dell'energia e del momento angolare, delle velocità al pericentro e all'apocentro di un'ellisse e delle due accensioni che portano un satellite da un'orbita circolare a un'altra, con i suoi limiti, ricavata sotto il monolite della pianura
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: trasferimento di Hohmann; energia di un'orbita circolare; leggi di Keplero; orbite ellittiche, paraboliche e iperboliche; velocità orbitale circolare; periodo orbitale
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafi «Energia delle orbite e velocità di fuga» e «Satelliti artificiali e missioni spaziali»; W. Hohmann, Die Erreichbarkeit der Himmelskörper (Monaco, 1925); H. D. Curtis, Orbital Mechanics for Engineering Students (Butterworth-Heinemann, 2014), capitolo 6
c-v1: sqrt(g*(R*1000)^2/((R+100)*1000))
c-vp: sqrt(2*g*(R*1000)^2*((R+2000)*1000)/(((R+100)*1000)*((R+100)*1000+(R+2000)*1000)))
c-va: sqrt(2*g*(R*1000)^2*((R+100)*1000)/(((R+2000)*1000)*((R+100)*1000+(R+2000)*1000)))
c-v2: sqrt(g*(R*1000)^2/((R+2000)*1000))
c-d1: sqrt(2*g*(R*1000)^2*((R+2000)*1000)/(((R+100)*1000)*((R+100)*1000+(R+2000)*1000)))-sqrt(g*(R*1000)^2/((R+100)*1000))
c-d2: sqrt(g*(R*1000)^2/((R+2000)*1000))-sqrt(2*g*(R*1000)^2*((R+100)*1000)/(((R+2000)*1000)*((R+100)*1000+(R+2000)*1000)))
c-rs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-r1: R+100
c-rr: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000/(R+100)
c-tt: pi*sqrt((((R+100)+(R+2000))*1000/2)^3/(g*(R*1000)^2))/60
c-ms: a^3/(year/365.25)^2
c-tp: 0.5*((a+5)/2)^1.5/sqrt(a^3/(year/365.25)^2)
c-tpd: 0.5*((a+5)/2)^1.5/sqrt(a^3/(year/365.25)^2)*365.25
---
## Sotto il monolite {#monolite}

Nella pianura a nord di {{colonia}} si alza solitario un monolite di roccia scura, alto più di duecento metri, che le squadre dei rover usano come punto di riferimento. Al riparo della sua ombra, durante una sosta, Sigrid Holm propone a Dmitri Volkov di dimostrare la regola che usa ogni settimana per spostare i satelliti: il trasferimento di Hohmann, la manovra con due accensioni che porta un veicolo da un'orbita circolare a un'altra con il minimo consumo, fra tutte le manovre a due accensioni tangenti. Dmitri ha con sé un taccuino e una matita.

## L'enunciato {#enunciato}

Per passare da un'orbita circolare di raggio $r_1$ a un'orbita circolare complanare di raggio $r_2 > r_1$, il trasferimento di Hohmann usa un'ellisse tangente alle due orbite, con il pericentro su quella interna e l'apocentro su quella esterna. Le due variazioni di velocità valgono

$$ \Delta v_1 = \sqrt{\frac{GM}{r_1}} \left( \sqrt{\frac{2 r_2}{r_1 + r_2}} - 1 \right) , \qquad \Delta v_2 = \sqrt{\frac{GM}{r_2}} \left( 1 - \sqrt{\frac{2 r_1}{r_1 + r_2}} \right) , $$

e il trasferimento dura metà del periodo dell'ellisse.

## La dimostrazione {#dimostrazione}

**Ipotesi.** Il pianeta è sferico e attrae come un punto di massa $M$; le due orbite sono circolari e stanno sullo stesso piano; le accensioni sono così brevi da cambiare la velocità senza spostare il veicolo; la massa del veicolo è trascurabile rispetto a quella del pianeta.

**Le velocità sull'ellisse.** Sull'ellisse di trasferimento si conservano l'energia e il momento angolare. Al pericentro, a distanza $r_1$, e all'apocentro, a distanza $r_2$, la velocità è perpendicolare al raggio, e la conservazione del momento angolare dà $v_p r_1 = v_a r_2$. La conservazione dell'energia per unità di massa dà

$$ \tfrac12 v_p^2 - \frac{GM}{r_1} = \tfrac12 v_a^2 - \frac{GM}{r_2} . $$

Sostituendo $v_a = v_p r_1/r_2$ e risolvendo per $v_p$:

$$ \tfrac12 v_p^2 \left( 1 - \frac{r_1^2}{r_2^2} \right) = GM \left( \frac{1}{r_1} - \frac{1}{r_2} \right) \quad\Longrightarrow\quad v_p^2 = \frac{2 GM\, r_2}{r_1 (r_1 + r_2)} . $$

Il passaggio usa la scomposizione $1 - r_1^2/r_2^2 = (r_2 - r_1)(r_2 + r_1)/r_2^2$ e $1/r_1 - 1/r_2 = (r_2 - r_1)/(r_1 r_2)$. Per simmetria, $v_a^2 = 2GM r_1/(r_2(r_1 + r_2))$.

**Le due accensioni.** Sull'orbita interna il veicolo va alla velocità circolare $\sqrt{GM/r_1}$; per entrare nell'ellisse deve passare a $v_p$, e la prima accensione vale $\Delta v_1 = v_p - \sqrt{GM/r_1}$, che si riscrive nella forma dell'enunciato raccogliendo $\sqrt{GM/r_1}$. All'apocentro il veicolo va a $v_a$, più lento della velocità circolare $\sqrt{GM/r_2}$ dell'orbita esterna; la seconda accensione vale $\Delta v_2 = \sqrt{GM/r_2} - v_a$.

**La durata.** Il veicolo percorre metà dell'ellisse, di semiasse $a = (r_1 + r_2)/2$. Per la terza legge di Kepler il tempo è $\pi\sqrt{a^3/GM}$.

## Un esempio sul pianeta {#esempio}

Dmitri applica le formule al trasferimento di un satellite dalla stazione orbitale, a 100 km di quota, a un'orbita circolare a 2000 km. Sull'orbita bassa il satellite va a circa {{v1|0}} m/s; al pericentro dell'ellisse deve andare a circa {{vp|0}} m/s, con una prima accensione di circa {{d1|0}} m/s. Dopo circa {{tt|0}} minuti arriva all'apocentro a circa {{va|0}} m/s, mentre l'orbita a 2000 km richiede circa {{v2|0}} m/s: la seconda accensione vale circa {{d2|0}} m/s. In tutto, poco più di novecento metri al secondo.

## Perché due accensioni tangenti {#perche}

Sigrid spiega a Dmitri perché la manovra di Hohmann sia la più economica fra quelle con due accensioni. Ogni accensione tangente alla traiettoria usa tutta la variazione di velocità per cambiare l'energia dell'orbita, senza spenderne per cambiarne la direzione. La prima accensione avviene dove il veicolo è più veloce, e una variazione di velocità vi produce la massima variazione di energia cinetica, perché la variazione dell'energia per chilogrammo vale circa la velocità per la variazione di velocità.

## Da un pianeta all'altro {#pianeti}

Walter Hohmann pubblicò il suo calcolo nel 1925 pensando ai viaggi fra i pianeti, e le sue formule valgono per qualunque corpo centrale: basta sostituire la massa del pianeta con quella della stella. Per un viaggio dalla Terra a Marte l'ellisse di trasferimento ha il perielio sull'orbita della Terra e l'afelio su quella di Marte, un semiasse maggiore di circa 1,26 unità astronomiche, e il viaggio dura metà del suo periodo, circa 259 giorni. La partenza, però, è possibile soltanto quando Marte si trova nel punto giusto della sua orbita per arrivare all'afelio insieme al veicolo, e questa configurazione si ripete ogni 26 mesi circa. Le finestre di lancio verso Marte, che scandiscono ancora oggi il calendario delle agenzie spaziali, sono una conseguenza diretta della geometria di Hohmann.

Sigrid fa lo stesso conto per una spedizione che la colonia progetta verso un corpo del sistema esterno, a 5 unità astronomiche dalla stella. Il pianeta della colonia gira a {{a|2}} unità astronomiche, e la stella, come insegna la terza legge applicata all'anno del pianeta, ha una massa di circa {{ms|2}} masse solari. L'ellisse di trasferimento ha un semiasse maggiore di circa $({{a|2}} + 5)/2$ unità astronomiche, e metà del suo periodo, con le distanze in unità astronomiche e i tempi in anni, vale

$$t = \frac12 \sqrt{\frac{a_t^3}{M_\star}} \approx {{tp|2}}\ \text{anni},$$

circa {{tpd|0}} giorni. La massa della stella accorcia i tempi rispetto a un viaggio della stessa lunghezza attorno al Sole, perché a parità di distanza le orbite attorno a una stella più massiccia sono più veloci.

## Limiti di validità {#limiti}

La dimostrazione suppone orbite complanari: se i piani sono diversi, il cambio di piano va aggiunto e può costare più del trasferimento stesso. Suppone accensioni istantanee: con motori deboli, che spingono per ore, la traiettoria diventa una spirale e il consumo cresce. Infine, la manovra di Hohmann smette di essere la più economica quando il rapporto fra i raggi supera circa 11,9: in quel caso conviene un trasferimento a tre accensioni, che sale prima molto più in alto dell'orbita finale, dove una piccola spinta cambia molto la forma dell'orbita, e poi ridiscende. Per i trasferimenti fra le orbite basse e quella sincrona del pianeta, con un rapporto di circa 7,5, il trasferimento di Hohmann resta il migliore.

## Domande di controllo {#controllo}

::: esercizio Il ritorno [base]
Per tornare dall'orbita a 2000 km a quella a 100 km, quali accensioni servono, e in che verso?
>>> soluzione
Le stesse due, invertite e frenanti: una sull'orbita alta, che riduce la velocità della seconda variazione e porta il veicolo sull'ellisse, e una al pericentro, che lo frena della prima variazione e lo rende circolare sull'orbita bassa.
:::

::: esercizio Il caso dei raggi uguali [base]
Che cosa danno le formule di Hohmann se $r_2 = r_1$?
>>> soluzione
Entrambe le variazioni sono nulle: con $r_2 = r_1$, $\sqrt{2r_2/(r_1+r_2)} = 1$ e $\sqrt{2r_1/(r_1+r_2)} = 1$. Restare sulla stessa orbita non costa nulla.
:::

::: esercizio Il rapporto dei raggi [medio]
Verifica che il rapporto fra il raggio dell'orbita sincrona del pianeta e quello dell'orbita a 100 km è circa 7,5.
>>> soluzione
Il raggio sincrono è circa {{rs|0}} km, quello dell'orbita bassa circa {{r1|0}} km: il rapporto vale circa {{rr|1}}.
:::

::: esercizio Verso Marte [medio]
Ricava la durata del viaggio di Hohmann dalla Terra a Marte, con l'orbita di Marte a 1,52 unità astronomiche dal Sole.
>>> soluzione
Il semiasse maggiore dell'ellisse vale $(1 + 1{,}52)/2 = 1{,}26$ unità astronomiche, e il periodo, per la terza legge, $1{,}26^{3/2} \approx 1{,}42$ anni. Il viaggio dura metà del periodo, circa 0,71 anni, cioè circa 259 giorni.
:::

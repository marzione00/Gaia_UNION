---
id: m09
titolo: Il raggio critico di Krogh
sottotitolo: Dalla legge di Fick alla dimensione massima di un tessuto
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:camini
concetti: diffusione; legge di Fick; raggio critico di Krogh; limite di dimensione; rapporto fra superficie e volume
fonti: A. Krogh, The Number and Distribution of Capillaries in Muscles, Journal of Physiology 52 (1919) 409-415; H. C. Berg, Random Walks in Biology, Princeton University Press, 1993, capitoli 1 e 2; S. Vogel, Life in Moving Fluids, 2ª edizione, Princeton University Press, 1994, capitolo 5; B. Alberts e altri, Molecular Biology of the Cell, 7ª edizione, Norton, 2022, capitoli 1 e 11; Libro della galassia, capitolo «Cellule, scala e superficie», sezione «La dimensione massima di un organismo senza circolazione»
---

## Il problema {#problema}

Si consideri una sfera di raggio $R$, immersa in un mezzo a concentrazione $c_0$ di una sostanza, che la consumi a velocità costante $M$ per unità di volume.

Si cerca la concentrazione al centro in stato stazionario, e il raggio oltre il quale la concentrazione al centro si annulla.

## L'equazione {#equazione}

In stato stazionario, in ogni guscio sferico il flusso entrante eguaglia la somma del flusso uscente e del consumo nel guscio.

Il bilancio su un guscio di raggio $r$ e spessore $\mathrm{d}r$ dà

$$\frac{1}{r^2}\frac{\mathrm{d}}{\mathrm{d}r}\left(r^2 D \frac{\mathrm{d}c}{\mathrm{d}r}\right) = M ,$$

che è l'equazione di diffusione con consumo in coordinate sferiche.

## L'integrazione {#integrazione}

Moltiplicando per $r^2/D$ e integrando una prima volta:

$$r^2 \frac{\mathrm{d}c}{\mathrm{d}r} = \frac{M r^3}{3D} + A .$$

La costante $A$ si annulla, perché al centro il gradiente deve essere finito, quindi

$$\frac{\mathrm{d}c}{\mathrm{d}r} = \frac{M r}{3D} .$$

Integrando una seconda volta:

$$c(r) = \frac{M r^2}{6D} + B .$$

La condizione al bordo, $c(R) = c_0$, dà $B = c_0 - MR^2/(6D)$, quindi

$$c(r) = c_0 - \frac{M}{6D}\left(R^2 - r^2\right) .$$

## Il raggio critico {#critico}

Al centro, $r = 0$, la concentrazione vale

$$c(0) = c_0 - \frac{M R^2}{6D} .$$

La sfera resta rifornita dappertutto finché $c(0) \ge 0$, cioè finché

$$R \le R_c = \sqrt{\frac{6 D c_0}{M}} .$$

Il raggio critico cresce con la radice del coefficiente di diffusione e della concentrazione esterna, e diminuisce con la radice del consumo.

La dipendenza dalla radice ha una conseguenza pratica importante: raddoppiare la concentrazione esterna aumenta il raggio critico soltanto del quarantuno per cento.

## I valori {#valori}

La tabella riporta il raggio critico per alcune situazioni, con $D = 2{,}1\times10^{-9}$ metri quadrati al secondo e $c_0 = 0{,}20$ moli per metro cubo, cioè l'ossigeno disciolto in acqua in equilibrio con l'aria terrestre.

| Situazione | $M$ (mol/(m³·s)) | $R_c$ |
|---|---|---|
| tessuto a riposo | 0,010 | 0,50 mm |
| tessuto attivo | 0,10 | 0,16 mm |
| muscolo in esercizio | 1,0 | 50 μm |
| cellula di *Chlorella* | 0,59 | 65 μm |
| sedimento microbico | 1,0×10⁻³ | 1,6 mm |

L'ultima riga spiega una caratteristica dei sedimenti terrestri: l'ossigeno penetra per pochi millimetri, e sotto quella profondità la vita usa altri ossidanti. Il capitolo sui metabolismi vi torna.

## L'uso che ne fece Krogh {#krogh}

August Krogh applicò il calcolo ai capillari del muscolo nel 1919, in un lavoro che precede di un anno il suo premio Nobel.

La geometria del muscolo è cilindrica invece che sferica: ogni capillare rifornisce un cilindro di tessuto attorno a sé, e la domanda è quale raggio possa avere quel cilindro.

Il conto analogo in coordinate cilindriche dà

$$c(r) = c_0 + \frac{M}{4D}\left(r^2 - r_c^2\right) - \frac{M R^2}{2D}\ln\frac{r}{r_c} ,$$

con $r_c$ il raggio del capillare e $R$ quello del cilindro di tessuto: più complicato e con la stessa struttura.

Krogh ne ricavò la densità di capillari necessaria, e la confrontò con quella misurata in muscoli di animali diversi. L'accordo fu buono, e il risultato stabilì che la struttura del tessuto è determinata dal trasporto dell'ossigeno.

## La verifica sui reattori {#verifica}

Il reparto di Teodora usa la relazione per dimensionare la densità delle colture.

Una coltura densa consuma ossigeno in proporzione alla concentrazione di cellule, quindi $M$ cresce con la densità. Il raggio critico, che qui è la distanza dalla superficie gassata, cala con la radice.

| Densità (g/L) | $M$ (mol/(m³·s)) | Distanza critica |
|---|---|---|
| 0,5 | 0,0074 | 0,58 mm |
| 1,0 | 0,015 | 0,41 mm |
| 2,0 | 0,030 | 0,29 mm |
| 4,0 | 0,059 | 0,21 mm |

I valori spiegano perché i reattori abbiano un sistema di gassaggio distribuito invece che una sola presa: a quattro grammi per litro, una zona a più di 0,2 millimetri da una bolla resta priva di ossigeno.

In pratica il mescolamento riduce il problema, perché porta il liquido vicino alle bolle, e il calcolo dà il limite in assenza di mescolamento.

## Il caso della lastra e quello del cilindro {#geometrie}

Le tre geometrie elementari danno formule simili con coefficienti diversi, e vale la pena di averle insieme.

| Geometria | Concentrazione al centro | Dimensione critica |
|---|---|---|
| lastra, spessore $2L$, rifornita da due lati | $c_0 - ML^2/(2D)$ | $L_c = \sqrt{2Dc_0/M}$ |
| cilindro, raggio $R$ | $c_0 - MR^2/(4D)$ | $R_c = \sqrt{4Dc_0/M}$ |
| sfera, raggio $R$ | $c_0 - MR^2/(6D)$ | $R_c = \sqrt{6Dc_0/M}$ |

I coefficienti 2, 4 e 6 sono il doppio del numero di dimensioni lungo le quali il rifornimento arriva.

La conseguenza è che, a parità di consumo, una sfera può essere più grande di un cilindro, che a sua volta può essere più grande di una lastra: la sfera riceve da tutte le direzioni.

Il rapporto fra le dimensioni critiche è $\sqrt{6}:\sqrt{4}:\sqrt{2}$, cioè 1,73 : 1,41 : 1, quindi la sfera guadagna il settantatré per cento rispetto alla lastra.

Il guadagno è modesto rispetto a quello che si otterrebbe riducendo il consumo, e questo spiega perché le cellule abbiano forme molto varie: la forma conta poco, la dimensione conta moltissimo.

## Un controllo del risultato {#controllo}

Vale la pena di verificare la formula con un argomento dimensionale, che è il controllo più rapido.

Le grandezze in gioco sono $D$, in metri quadrati al secondo, $c_0$, in moli per metro cubo, e $M$, in moli per metro cubo al secondo.

L'unica combinazione con le dimensioni di una lunghezza è $\sqrt{Dc_0/M}$: le moli per metro cubo si semplificano, restano metri quadrati, la cui radice è un metro.

Il controllo conferma la struttura della formula e lascia indeterminato il coefficiente numerico, che dipende dalla geometria e richiede l'integrazione.

L'esercizio è generale: un'analisi dimensionale dà la forma di una relazione e mai il suo coefficiente, e questo è il motivo per cui le derivazioni servono.

## Domande {#esercizi}

::: esercizio La costante che si annulla [avanzato]
Perché la costante $A$ della prima integrazione vale zero?
>>> soluzione
Perché il gradiente di concentrazione al centro deve essere finito. Con $A$ diverso da zero il termine $A/r^2$ divergerebbe per $r \to 0$.
:::

::: esercizio La dipendenza dalla radice [medio]
Di quanto aumenta il raggio critico raddoppiando la concentrazione esterna?
>>> soluzione
Del quarantuno per cento, perché $R_c$ è proporzionale alla radice di $c_0$ e $\sqrt{2} = 1{,}41$.
:::

::: esercizio Il sedimento [medio]
Perché l'ossigeno penetra soltanto per pochi millimetri in un sedimento microbico?
>>> soluzione
Perché con un consumo di $10^{-3}$ moli per metro cubo al secondo il raggio critico vale 1,6 millimetri. Sotto quella profondità l'ossigeno è esaurito e la vita usa altri ossidanti.
:::

::: esercizio Il gassaggio distribuito [avanzato]
Perché un reattore a quattro grammi per litro richiede molte prese di gas?
>>> soluzione
Perché a quella densità il consumo vale 0,059 moli per metro cubo al secondo e la distanza critica scende a 0,21 millimetri. Senza mescolamento, ogni punto più lontano di così da una bolla resterebbe privo di ossigeno.
:::

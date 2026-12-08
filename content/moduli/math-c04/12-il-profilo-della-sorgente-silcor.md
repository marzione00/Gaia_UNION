---
id: m12
titolo: Il profilo della Scaturigo Silcor
sottotitolo: Sette temperature misurate lungo un raggio di una sorgente calda; un sistema di due equazioni dà un modello lineare, i residui mostrano che non basta, un sistema di tre equazioni dà un modello di secondo grado, e un'equazione di secondo grado dice dove passa il confine fra due anelli di colore
tipo: dati
livello: applica
minuti: 35
luogo: raro:sorgente
concetti: sistemi lineari e posizione delle rette; sostituzione, confronto e riduzione; formula risolutiva e discriminante; dal testo all'equazione; insieme soluzione
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Proporzioni e sistemi» e «Costruire l'equazione dal testo»; i dati sono di fantasia, coerenti con la temperatura di ebollizione alla pressione del pianeta
---
## La sorgente {#sorgente}

La Scaturigo Silcor è una vasca d'acqua calda larga 37 metri, al centro di una conca di depositi minerali. Con una pressione di {{pBar|1}} bar l'acqua bolle a 212 gradi: la temperatura di ebollizione cresce con la pressione, secondo la relazione di Clausius e Clapeyron. Al centro l'acqua arriva vicina all'ebollizione e si raffredda verso il bordo, dove l'aria ha in media {{Tc|0}} gradi. Gli anelli di colore sono tappeti di microrganismi diversi, ciascuno adatto a un intervallo di temperatura, e il centro resta azzurro.

Arrigo Sacchetti e Livia Righini misurano il profilo della temperatura per i biologi di {{colonia}}, che vogliono sapere dove passano i confini fra gli anelli. Un braccio telescopico, appoggiato sul bordo, porta una sonda termica lungo un raggio, dal centro verso la riva.

## I dati {#dati}

La tabella riporta la distanza $r$ dal centro, in metri, e la temperatura $T$, in gradi, con un'incertezza di circa un grado.

| $r$ (m) | 0 | 3 | 6 | 9 | 12 | 15 | 18 |
|---|---|---|---|---|---|---|---|
| $T$ (°C) | 209 | 197 | 182 | 166 | 147 | 126 | 101 |

La temperatura scende di 108 gradi in 18 metri. Livia guarda le differenze fra misure successive: $-12$, $-15$, $-16$, $-19$, $-21$, $-25$. La discesa accelera verso il bordo, dove l'acqua è più bassa e cede calore all'aria e al fondo. Una retta avrebbe differenze tutte uguali, quindi i dati suggeriscono già che un modello lineare sarà approssimativo.

## Un modello lineare {#lineare}

Arrigo propone comunque di provare con una retta, $T=a+br$, e di fissarla con i due punti estremi. Le due condizioni danno un sistema:
$$\begin{cases}a+0\cdot b=209\\a+18\,b=101.\end{cases}$$
La prima equazione dà subito $a=209$, e sostituendo nella seconda $18b=-108$, cioè $b=-6$. Il modello è $T=209-6r$: sei gradi in meno per ogni metro.

Il controllo si fa sui punti interni. A 9 metri il modello prevede 155 gradi, mentre la misura dà 166: lo scarto, la differenza fra misura e modello, è di 11 gradi, molto più dell'incertezza della sonda. A 3 metri lo scarto è $197-191=+6$, a 15 metri $126-119=+7$. Tutti gli scarti interni sono positivi: la retta passa sotto i dati in mezzo e li tocca soltanto agli estremi. Un modello buono lascerebbe scarti piccoli e di segno alternato; scarti tutti dello stesso segno, disposti ad arco, segnalano una forma sbagliata.

## Un modello di secondo grado {#parabola}

Il passo successivo è una parabola, $T=a+br+cr^2$, con tre coefficienti incogniti. Servono tre condizioni, e Livia sceglie i punti a 0, 9 e 18 metri:
$$\begin{cases}a=209\\a+9b+81c=166\\a+18b+324c=101.\end{cases}$$
Con $a=209$ restano due equazioni, $9b+81c=-43$ e $18b+324c=-108$. Moltiplicando la prima per 2 e sottraendola dalla seconda si elimina $b$: $162c=-22$, cioè $c=-\tfrac{11}{81}\approx-0{,}136$. Tornando indietro, $9b=-43+11=-32$, quindi $b=-\tfrac{32}9\approx-3{,}56$. Il modello è
$$T\approx209-3{,}56\,r-0{,}136\,r^2.$$
Il controllo sui quattro punti non usati dà 197,1 a 3 metri, 182,8 a 6, 146,8 a 12 e 125,1 a 15, contro le misure 197, 182, 147 e 126. Gli scarti sono tutti inferiori a un grado, cioè dentro l'incertezza della sonda, e hanno segni diversi. La parabola descrive i dati.

La costruzione mostra un uso dei sistemi diverso da quello dei problemi di miscela: le incognite sono i coefficienti di un modello, e ogni misura scelta fornisce un'equazione lineare in quei coefficienti, anche se il modello, nella variabile $r$, è di secondo grado. Con più misure che incognite si potrebbero usare tutte, cercando i coefficienti che rendono minima la somma dei quadrati degli scarti: è il metodo dei minimi quadrati, che porta anch'esso a un sistema lineare.

## Dove passa il confine {#confine}

I biologi sanno che il tappeto arancione cresce sotto i 150 gradi e quello verde sopra. Livia deve trovare la distanza in cui il modello vale 150:
$$209-\frac{32}9r-\frac{11}{81}r^2=150.$$
Moltiplicando per 81 e riordinando si ottiene l'equazione di secondo grado $11r^2+288r-4779=0$. Il discriminante vale $288^2+4\cdot11\cdot4779=293\,220$, positivo, e le due radici sono
$$r=\frac{-288\pm\sqrt{293\,220}}{22}\approx\frac{-288\pm541{,}5}{22}.$$
La radice negativa, circa $-37{,}7$, va scartata, perché una distanza dal centro è positiva o nulla; resta $r\approx11{,}5$ metri. Il prodotto delle radici, $-4779/11$, è negativo, e le relazioni fra coefficienti e radici lo avevano annunciato: una radice positiva e una negativa. Il confine fra gli anelli verde e arancione passa dunque a circa 11,5 metri dal centro, e Arrigo lo trova, sulla riva, a pochi decimetri dalla previsione.

## Dentro e fuori dai dati {#estrapolare}

Usare un modello fra due misure si dice interpolare; usarlo oltre l'ultima misura si dice estrapolare. Livia prova entrambe le cose. A 7,5 metri dal centro la parabola prevede circa 174 gradi, un valore fra le misure a 6 e a 9 metri, del tutto plausibile. Sulla riva, a 18,5 metri, prevede circa 97 gradi, appena oltre l'ultima misura, ancora ragionevole perché l'aria vicina è a 87 gradi.

A 25 metri, invece, la parabola darebbe circa 35 gradi: più fredda dell'aria circostante, su un terreno riscaldato da una sorgente calda. Il numero è assurdo, perché a 25 metri l'acqua è finita e la fisica è diversa. Un modello costruito sui dati vale dentro l'intervallo in cui i dati sono stati raccolti, e la sua forma matematica, che prosegue all'infinito, tace su ciò che succede fuori.

## Che cosa dicono i dati {#bilancio}

Un modello si fissa con un sistema: tante equazioni quanti sono i coefficienti, una per ogni punto scelto. Gli scarti sui punti rimasti fuori dalla costruzione servono a giudicare il modello. Scarti grandi e tutti dello stesso segno chiedono una forma diversa, scarti piccoli e alterni dicono che la forma va bene. Una volta scelto il modello, le domande dei biologi diventano equazioni, e il significato fisico seleziona le soluzioni. Il modello vale soltanto nell'intervallo misurato: oltre la riva, dove l'acqua finisce, la parabola continuerebbe a scendere sotto la temperatura dell'aria, e nessuno dovrebbe usarla.

## Domande di controllo {#controllo}

::: esercizio Un altro confine [medio]
Con il modello lineare $T=209-6r$, a quale distanza la temperatura vale 150 gradi? Di quanto differisce dalla previsione del modello di secondo grado?
>>> soluzione
Da $209-6r=150$ si ottiene $r=59/6\approx9{,}8$ m. Il modello di secondo grado dà circa 11,5 m: la differenza è di quasi due metri, perché la retta passa sotto i dati nella parte centrale e anticipa il confine.
:::

::: esercizio Una parabola per tre punti [medio]
Trova la parabola $T=a+br+cr^2$ che passa per $(0,10)$, $(1,12)$ e $(2,18)$.
>>> soluzione
Dal primo punto $a=10$. Dagli altri: $b+c=2$ e $2b+4c=8$, cioè $b+2c=4$. Sottraendo, $c=2$ e $b=0$. La parabola è $T=10+2r^2$, e la verifica dà 10, 12 e 18.
:::

::: esercizio Il segno degli scarti [medio]
Perché scarti tutti positivi nei punti interni indicano che una retta è il modello sbagliato, anche quando nessuno scarto è enorme?
>>> soluzione
Errori di misura casuali producono scarti di segno variabile, a volte sopra e a volte sotto il modello. Scarti tutti dello stesso segno, crescenti verso il centro, mostrano una tendenza sistematica: i dati si incurvano e la retta no. Il problema è la forma del modello, e misurare con più cura non lo risolverebbe.
:::

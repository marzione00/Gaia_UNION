---
id: m09
titolo: Da come cambia a dove sarà
sottotitolo: In un impianto abbandonato di {{pianeta}}, Anjali Raghunathan ricava le leggi integrate dei tre ordini partendo dalle leggi differenziali, ne deduce i tempi di dimezzamento e mostra perché lo stadio lento detta la legge cinetica di un meccanismo in due passaggi
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: sito:abbandonato
concetti: reazioni di ordine zero; reazioni del primo ordine; reazioni del secondo ordine; tempo di dimezzamento; passaggi elementari e meccanismo; legge cinetica
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17B; K. J. Laidler, Chemical Kinetics, 3ª edizione, Harper and Row, 1987, capitolo 3; J. E. House, Principles of Chemical Kinetics, 2ª edizione, Academic Press, 2007, capitolo 2; Libro della galassia, capitolo «Velocità di reazione», sezioni «Reazioni del primo ordine» e «Passaggi elementari e meccanismo»
---
## Il reattore fermo {#fermo}

Lungo la galleria ovest c'è il primo reattore della colonia, fermo da anni e lasciato in posa con il suo agitatore e i suoi rubinetti. Anjali Raghunathan ci porta gli studenti più grandi di Rasmus Thorvald perché quel recipiente, dice, è il sistema a cui si riferiscono tutte le formule del capitolo: un volume chiuso, mescolato, a temperatura costante.

«Le tre leggi integrate le avete usate. Oggi si ricavano, perché ciascuna viene da un'integrazione di mezza riga e perché sapere da dove vengono dice anche quando valgono.»

## L'ordine zero {#zero}

La legge differenziale è

$$-\frac{\mathrm{d}[\mathrm{A}]}{\mathrm{d}t} = k ,$$

cioè la concentrazione cala a ritmo costante. Separando le variabili e integrando da zero a $t$:

$$\int_{[\mathrm{A}]_0}^{[\mathrm{A}]} \mathrm{d}[\mathrm{A}] = -k \int_0^t \mathrm{d}t \qquad \Longrightarrow \qquad [\mathrm{A}] = [\mathrm{A}]_0 - k\,t .$$

Il tempo di dimezzamento si ottiene ponendo $[\mathrm{A}] = [\mathrm{A}]_0/2$:

$$t_{1/2} = \frac{[\mathrm{A}]_0}{2k} ,$$

proporzionale alla concentrazione iniziale. La legge vale finché il reagente c'è: quando si esaurisce la reazione si ferma di colpo, e la retta andrebbe a valori negativi, che non hanno senso.

## Il primo ordine {#primo}

La legge differenziale è

$$-\frac{\mathrm{d}[\mathrm{A}]}{\mathrm{d}t} = k\,[\mathrm{A}] .$$

Dividendo per $[\mathrm{A}]$ e integrando:

$$\int_{[\mathrm{A}]_0}^{[\mathrm{A}]} \frac{\mathrm{d}[\mathrm{A}]}{[\mathrm{A}]} = -k \int_0^t \mathrm{d}t \qquad \Longrightarrow \qquad \ln\frac{[\mathrm{A}]}{[\mathrm{A}]_0} = -k\,t ,$$

cioè $[\mathrm{A}] = [\mathrm{A}]_0 e^{-kt}$. Il dimezzamento:

$$\frac{1}{2} = e^{-k t_{1/2}} \qquad \Longrightarrow \qquad t_{1/2} = \frac{\ln 2}{k} ,$$

che non contiene la concentrazione iniziale. Anjali sottolinea il punto: la costanza del dimezzamento non è una proprietà osservata per caso, è una conseguenza algebrica della forma della legge.

## Il secondo ordine {#secondo}

Con

$$-\frac{\mathrm{d}[\mathrm{A}]}{\mathrm{d}t} = k\,[\mathrm{A}]^2$$

si divide per $[\mathrm{A}]^2$ e si integra:

$$\int_{[\mathrm{A}]_0}^{[\mathrm{A}]} \frac{\mathrm{d}[\mathrm{A}]}{[\mathrm{A}]^2} = -k\,t \qquad \Longrightarrow \qquad \frac{1}{[\mathrm{A}]} - \frac{1}{[\mathrm{A}]_0} = k\,t .$$

Il dimezzamento vale $t_{1/2} = 1/(k[\mathrm{A}]_0)$, inversamente proporzionale alla concentrazione iniziale: una soluzione diluita impiega molto più tempo, e la coda di una reazione del secondo ordine è lunghissima. È il motivo per cui togliere le ultime tracce di un'impurezza con una reazione del secondo ordine è quasi impossibile.

## La tabella delle tre {#tabella}

| Ordine | Legge integrata | Grafico rettilineo | $t_{1/2}$ |
|---|---|---|---|
| zero | $[\mathrm{A}] = [\mathrm{A}]_0 - kt$ | $[\mathrm{A}]$ contro $t$ | $[\mathrm{A}]_0/2k$ |
| primo | $\ln[\mathrm{A}] = \ln[\mathrm{A}]_0 - kt$ | $\ln[\mathrm{A}]$ contro $t$ | $\ln 2/k$ |
| secondo | $1/[\mathrm{A}] = 1/[\mathrm{A}]_0 + kt$ | $1/[\mathrm{A}]$ contro $t$ | $1/(k[\mathrm{A}]_0)$ |

## Lo stadio lento {#lento}

Resta da dimostrare l'affermazione usata nei capitoli: in un meccanismo con uno stadio molto più lento degli altri, la legge cinetica complessiva è quella dello stadio lento.

Si consideri il meccanismo

$$\mathrm{A + B \xrightarrow{\ k_1\ } I} \qquad \mathrm{I + C \xrightarrow{\ k_2\ } P} ,$$

con il primo passaggio molto più lento del secondo. L'intermedio I si forma con velocità $k_1[\mathrm{A}][\mathrm{B}]$ e si consuma con velocità $k_2[\mathrm{I}][\mathrm{C}]$. Poiché il secondo passaggio è rapidissimo, ogni molecola di I viene consumata quasi subito, e la sua concentrazione resta minuscola e quasi costante: è l'approssimazione dello stato stazionario, per cui la velocità di formazione uguaglia quella di consumo,

$$k_1[\mathrm{A}][\mathrm{B}] = k_2[\mathrm{I}][\mathrm{C}] .$$

La velocità di formazione del prodotto è $v = k_2[\mathrm{I}][\mathrm{C}]$, che per l'uguaglianza appena scritta vale

$$v = k_1[\mathrm{A}][\mathrm{B}] .$$

La costante $k_2$ e la concentrazione di C sono sparite: la legge cinetica è quella dello stadio lento, e le specie che intervengono dopo non compaiono. È la dimostrazione del criterio usato per interpretare gli ordini.

## Quando i due stadi hanno velocità simili {#simili}

L'ultima osservazione riguarda il caso in cui nessuno stadio domina. Allora la legge cinetica contiene le costanti di entrambi, in una frazione, e gli ordini osservati risultano frazionari o dipendenti dalle concentrazioni. Gli studenti riconoscono qui l'origine delle leggi cinetiche complicate citate nel secondo capitolo, come quella della reazione fra idrogeno e bromo.

Anjali chiude elencando le ipotesi di tutto il modulo: volume costante, temperatura costante, miscelazione completa e reazione che procede in un solo verso. In un reattore reale la prima si viola con i gas, la seconda con le reazioni molto esotermiche, la terza nei liquidi viscosi, e la quarta appena la reazione inversa diventa apprezzabile, cioè quando ci si avvicina all'equilibrio.

## Una quarta legge: il primo ordine reversibile {#reversibile}

Anjali aggiunge una dimostrazione che apre la strada ai pianeti successivi. Si consideri una reazione del primo ordine che procede nei due versi,

$$\mathrm{A} \underset{k_{-1}}{\overset{k_1}{\rightleftharpoons}} \mathrm{B} ,$$

con la concentrazione totale costante, $[\mathrm{A}] + [\mathrm{B}] = c_0$. La velocità netta di consumo di A è

$$-\frac{\mathrm{d}[\mathrm{A}]}{\mathrm{d}t} = k_1[\mathrm{A}] - k_{-1}[\mathrm{B}] = k_1[\mathrm{A}] - k_{-1}(c_0 - [\mathrm{A}]) .$$

La velocità si annulla quando $k_1[\mathrm{A}] = k_{-1}[\mathrm{B}]$, cioè quando il rapporto fra le concentrazioni vale $k_1/k_{-1}$. Quel rapporto è la costante di equilibrio, e la dimostrazione mostra il legame che i pianeti successivi svilupperanno: l'equilibrio è il punto in cui due velocità opposte si pareggiano, e la sua costante è il rapporto fra due costanti cinetiche.

Integrando, si trova che la concentrazione si avvicina al valore di equilibrio in modo esponenziale, con una costante di tempo che vale $1/(k_1 + k_{-1})$: più veloci sono le due reazioni, più in fretta il sistema raggiunge l'equilibrio, indipendentemente da dove quell'equilibrio si trovi.

Gli studenti notano la conseguenza che Anjali considera la più importante del modulo: la cinetica dice quando si arriva, la termodinamica dice dove. Sono due domande indipendenti, e servono due misure diverse per rispondere.

## Domande {#esercizi}

::: esercizio Il dimezzamento del secondo ordine [avanzato]
Una reazione del secondo ordine ha $k = 0{,}25$ litri per mole al secondo. Quanto valgono i tempi di dimezzamento partendo da 1,0 e da 0,10 moli per litro?
>>> soluzione
$t_{1/2} = 1/(0{,}25 \times 1{,}0) = 4{,}0$ secondi e $1/(0{,}25 \times 0{,}10) = 40$ secondi: la soluzione diluita impiega dieci volte tanto.
:::

::: esercizio Lo stato stazionario [avanzato]
Nel meccanismo del modulo, che cosa cambierebbe se il primo passaggio fosse velocissimo e il secondo lento?
>>> soluzione
L'intermedio si accumulerebbe e la velocità sarebbe $v = k_2[\mathrm{I}][\mathrm{C}]$, con $[\mathrm{I}]$ fissata dal primo passaggio: la legge cinetica conterrebbe C, che nel caso precedente spariva.
:::

::: esercizio Il tempo di avvicinamento all'equilibrio [avanzato]
Una reazione reversibile del primo ordine ha $k_1 = 0{,}020$ e $k_{-1} = 0{,}005$ al secondo. Quanto vale la costante di equilibrio, e con quale costante di tempo il sistema vi si avvicina?
>>> soluzione
$K = k_1/k_{-1} = 4$; la costante di tempo è $1/(k_1 + k_{-1}) = 1/0{,}025 = 40$ secondi.
:::

---
id: m09
titolo: Il segnale di trasmissione
sottotitolo: Dall'anello atmosferico alla variazione della profondità
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: minore:affioramento
concetti: anello atmosferico; altezza di scala; massa molare media; spettro di trasmissione
fonti: registro delle occultazioni di {{colonia}}, quaderno di calcolo; Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione La spettroscopia di trasmissione
c-gr: g/9.81
c-albp: 100*albedo
---

L'affioramento di arenaria lungo il sentiero della stazione espone la stratificazione del bacino, e vi si tiene la sessione di calcolo sul segnale atmosferico.

## L'enunciato {#enunciato}

Un anello atmosferico di spessore pari a un'altezza di scala attorno al disco di un pianeta cambia la profondità del transito di

$$\Delta\delta\approx\frac{2HR_p}{R_s^2},\qquad H=\frac{RT}{\mathcal M g}$$

dove $\mathcal M$ è la massa molare media dell'atmosfera e $g$ la gravità del pianeta.

## I passi {#passi}

Il primo passo riguarda l'area dell'anello. Un anello di raggio interno $R_p$ e spessore $H$ ha area pari alla differenza fra i due cerchi, cioè $\pi(R_p+H)^2-\pi R_p^2=\pi(2R_pH+H^2)$. Poiché l'altezza di scala è assai minore del raggio del pianeta, il secondo termine si trascura e l'area vale circa $2\pi R_pH$.

Il secondo passo rapporta l'area dell'anello a quella del disco stellare. La profondità di un transito è il rapporto fra l'area occultata e l'area del disco della stella, quindi l'aggiunta dell'anello produce

$$\Delta\delta=\frac{2\pi R_pH}{\pi R_s^2}=\frac{2HR_p}{R_s^2}.$$

Il terzo passo introduce l'altezza di scala. Dall'equilibrio idrostatico e dalla legge dei gas, come il volume mostra altrove, la pressione decresce esponenzialmente con la quota con scala $H=RT/(\mathcal Mg)$, dove $R$ è la costante dei gas.

Il quarto passo giustifica l'uso dell'altezza di scala come spessore efficace. L'opacità lungo la linea di vista è proporzionale alla densità del gas, che decresce esponenzialmente con la quota: la quota alla quale l'atmosfera smette di essere opaca si sposta quindi di un'altezza di scala per ogni fattore pari alla base dei logaritmi naturali di variazione della sezione d'urto di assorbimento. Una banda intensa, con una sezione d'urto cento volte maggiore di quella del continuo, sposta il raggio apparente di circa quattro altezze e mezzo.

## Che cosa gli esponenti significano {#esponenti}

| Grandezza | Compare come | Conseguenza |
|---|---|---|
| temperatura dell'atmosfera | proporzionale | le atmosfere calde danno segnali grandi |
| massa molare media | inversamente proporzionale | le atmosfere leggere danno segnali grandi |
| gravità del pianeta | inversamente proporzionale | i pianeti massicci danno segnali piccoli |
| raggio del pianeta | proporzionale | i pianeti grandi danno segnali grandi |
| raggio della stella | inversamente al quadrato | le stelle piccole amplificano il segnale |

Le cinque righe insieme spiegano la gerarchia dei bersagli, e la quinta è l'unica che riguarda la stella invece del pianeta.

| Bersaglio | Prodotto dei fattori rispetto alla Terra davanti al Sole |
|---|---|
| gioviano caldo con idrogeno | circa 770 |
| {{pianeta}} davanti a {{stella}} | circa 20 |
| Terra davanti a una nana rossa di 0,12 raggi solari | circa 71 |

La terza riga supera la seconda malgrado il pianeta sia più piccolo, perché la massa molare media di un'atmosfera di azoto è inferiore a quella di una ricca di anidride carbonica e la gravità è minore.

## Dove la dimostrazione si ferma {#limiti}

| Ipotesi | Realtà |
|---|---|
| atmosfera isoterma | la temperatura varia con la quota |
| spessore dell'anello pari a un'altezza di scala | dipende dall'intensità della banda |
| assenza di nubi | le nubi tagliano la base delle bande |
| assenza di rifrazione | la rifrazione limita gli strati sondabili |
| anello sottile rispetto al raggio | valida per i pianeti, cade per le atmosfere gonfie |

La seconda riga è la più importante in pratica, perché il fattore fra una e cinque altezze di scala resta la fonte principale di incertezza nelle stime rapide.

## La verifica locale {#verifica}

| Passaggio | Valore per {{pianeta}} |
|---|---|
| massa molare media | 40,2 grammi per mole |
| temperatura | {{T|1}} kelvin |
| gravità | {{g|2}} metri al secondo quadrato |
| altezza di scala | 5 106 metri |
| raggio del pianeta | {{R|0}} chilometri |
| raggio della stella | 136 357 chilometri |
| segnale di un'altezza di scala | 4,4 parti per milione |

Il calcolo richiede attenzione alle unità, e il registro delle occultazioni prescrive di esprimere tutte le lunghezze in metri prima del rapporto finale.

## Perché il segnale si esprime in altezze di scala {#unita}

La convenzione di esprimere l'ampiezza di una banda in altezze di scala invece che in parti per milione ha una ragione pratica. Il numero di altezze di scala dipende soltanto dal rapporto fra la sezione d'urto nella banda e quella nel continuo, quindi dalla fisica molecolare, mentre il valore in parti per milione dipende anche dal raggio del pianeta e da quello della stella. Due pianeti con la stessa atmosfera e stelle diverse producono bande di uguale ampiezza in altezze di scala e assai diversa in parti per milione.

La convenzione permette perciò di separare due contributi che si confondono con facilità. Un'ampiezza di cinque altezze di scala descrive la chimica dell'atmosfera; il valore di un'altezza di scala in parti per milione descrive la geometria del sistema. Un risultato espresso nel primo modo si trasferisce da un sistema all'altro, un risultato espresso nel secondo no.

| Grandezza | Da che cosa dipende | Si trasferisce fra sistemi? |
|---|---|---|
| ampiezza della banda in altezze di scala | sezione d'urto, profilo di temperatura | sì |
| valore di un'altezza di scala in parti per milione | raggio del pianeta, raggio della stella | no |
| ampiezza della banda in parti per milione | entrambi | no |

La terza riga è la grandezza che gli strumenti misurano, e la sua scomposizione nei due fattori precedenti costituisce il primo passo di ogni analisi.

Esiste un valore tipico utile come riferimento: le bande molecolari intense negli spettri osservati raggiungono fra due e cinque altezze di scala, raramente di più. Il limite superiore deriva dal fatto che una sezione d'urto cento volte maggiore del continuo produce circa quattro altezze e mezzo, e rapporti assai maggiori sono rari perché il continuo stesso contiene il contributo delle ali delle altre bande. Quando un'analisi fornisce un'ampiezza di dieci o più altezze di scala, la prima ipotesi da verificare riguarda un errore nella stima dell'altezza di scala invece di una chimica inattesa.

| Ampiezza misurata | Lettura |
|---|---|
| fino a 2 altezze di scala | banda debole o parzialmente coperta da nubi |
| da 2 a 5 | banda intensa, caso ordinario |
| oltre 5 | verificare l'altezza di scala assunta |

L'ultima riga costituisce un controllo di coerenza che il programma applica a ogni risultato, perché l'altezza di scala dipende dalla temperatura e dalla massa molare media, grandezze assunte invece che misurate.

## Domande {#esercizi}

::: esercizio L'approssimazione dell'anello [base]
Perché il termine quadratico nell'area dell'anello si trascura?
>>> soluzione
Perché l'altezza di scala è assai minore del raggio del pianeta: per {{pianeta}} vale 5,1 chilometri contro {{R|0}}, quindi il termine quadratico pesa meno di un millesimo.
:::

::: esercizio Il fattore della banda [medio]
Perché una banda intensa sposta il raggio apparente di più altezze di scala?
>>> soluzione
Perché la quota in cui l'atmosfera diventa opaca si sposta di un'altezza di scala per ogni fattore e di sezione d'urto: una banda con sezione d'urto cento volte maggiore del continuo sposta il raggio di circa quattro altezze e mezzo.
:::

::: esercizio Il confronto dei bersagli [avanzato]
Perché una Terra davanti a una nana rossa batte {{pianeta}} davanti alla propria stella?
>>> soluzione
Perché tre fattori su cinque agiscono a favore. La massa molare media di un'atmosfera di azoto vale 28 grammi per mole contro i 40,2 locali, quindi l'altezza di scala cresce di un fattore 1,44. La gravità terrestre vale 9,81 metri al secondo quadrato contro {{g|2}}, con un guadagno di 1,26. Il raggio stellare, 0,12 raggi solari contro 0,196, produce un guadagno di 2,67 sul quadrato. A sfavore agiscono il raggio del pianeta, 6 371 chilometri contro {{R|0}}, e la temperatura, 288 kelvin contro {{T|1}}. Il prodotto complessivo resta a favore della Terra davanti alla nana rossa di circa tre volte e mezzo, e mostra che il raggio stellare domina sugli altri fattori.
:::

## Fonti {#fonti}

Registro delle occultazioni di {{colonia}}, quaderno di calcolo. Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione La spettroscopia di trasmissione.

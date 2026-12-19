---
id: m20
titolo: Problemi sull'effetto serra e sul clima
sottotitolo: Quattordici esercizi sui dati di {{colonia}}
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: profondità ottica; legge di Beer e Lambert; atmosfera grigia; effetto serra; gradiente adiabatico; livello di emissione; albedo; temperatura di equilibrio; equilibri multipli; sensibilità climatica
fonti: quaderno del clima di {{colonia}}; J. F. Kasting, Runaway and moist greenhouse atmospheres and the evolution of Earth and Venus, Icarus, 1988; Libro della galassia, capitolo «Atmosfere, effetto serra e clima», sezione Esercizi
c-gr: g/9.81
c-albp: 100*albedo
---

Il relitto del modulo di discesa, conservato sul ghiaccio dove si è posato, ospita la postazione di calcolo del programma, e i dati di questi problemi provengono dal quaderno tenuto lì.

## Dati di riferimento {#dati}

| Grandezza | Simbolo | Valore |
|---|---|---|
| flusso stellare | $S$ | {{S|0}} watt al metro quadrato |
| albedo | $A$ | {{albedo|2}} |
| temperatura di equilibrio | $T_{eq}$ | {{Teq|2}} kelvin |
| temperatura superficiale | $T_s$ | {{T|2}} kelvin |
| profondità ottica infrarossa | $\tau$ | 0,207 |
| gravità | $g$ | {{g|2}} metri al secondo quadrato |
| calore specifico dell'anidride carbonica | $c_p$ | 844 joule per chilogrammo e kelvin |
| pressione superficiale | $p$ | {{pPa|0}} pascal |

Le prime cinque righe servono ai problemi sul bilancio e sull'effetto serra, le altre tre a quelli sulla struttura verticale.

| Relazione | Espressione |
|---|---|
| temperatura di equilibrio | $T_{eq}=[(1-A)S/(4\sigma)]^{1/4}$ |
| atmosfera grigia | $T_s=T_{eq}(1+3\tau/4)^{1/4}$ |
| legge di Beer e Lambert | $I=I_0e^{-\tau}$ |
| gradiente adiabatico secco | $g/c_p$ |
| massa per unità di area | $p/g$ |
| effetto serra per livelli | gradiente per quota del livello di emissione |

Le sei righe coprono tutti i conti di questo modulo, e il quaderno del clima raccomanda di convertire le temperature in kelvin prima di ogni potenza.

## Costanti e conversioni {#costanti}

| Costante | Valore |
|---|---|
| costante di Stefan e Boltzmann | 5,670×10⁻⁸ watt al metro quadrato per kelvin alla quarta |
| calore specifico del ghiaccio | 2 000 joule per chilogrammo e kelvin |
| calore latente di fusione del ghiaccio | 334 chilojoule al chilogrammo |
| densità del ghiaccio | 917 chilogrammi al metro cubo |

Le ultime tre righe servono ai problemi sull'energia della transizione, e il quaderno annota che il calore specifico del ghiaccio dipende dalla temperatura e che il valore riportato è la media sull'intervallo da 225 a 273 kelvin.

| Conversione ricorrente | Fattore |
|---|---|
| da gradi a kelvin | aggiungere 273,15 |
| da anni locali a giorni terrestri | moltiplicare per {{year|1}} |
| da kelvin al chilometro a kelvin al metro | dividere per mille |
| da joule a chilowattora | dividere per 3,6 milioni |

Le quattro righe bastano per tutti i conti del modulo, e la seconda è quella che le classi dimenticano più spesso quando confrontano i tempi di transizione con la storia del pianeta.

## Avvertenze {#avvertenze}

| Indicazione | Contenuto |
|---|---|
| cifre significative | tre, salvo diversa indicazione |
| temperature | sempre in kelvin nei calcoli, in gradi nei commenti |
| confronto con il valore misurato | riportato dove disponibile |

La seconda riga è la regola che il quaderno del clima ripete in ogni pagina di calcolo, perché la quarta potenza di una temperatura in gradi non ha significato fisico.

## Grandezze di confronto {#confronto}

| Pianeta | Flusso in unità terrestri | Albedo | Profondità ottica | Effetto serra |
|---|---|---|---|---|
| Venere | 1,91 | 0,77 | quasi 150 | oltre 500 gradi |
| Terra | 1,00 | 0,29 | 0,84 | 32,7 |
| Marte | 0,43 | 0,25 | circa 0,1 | circa 5 |
| {{pianeta}} | {{flux|4}} | {{albedo|2}} | 0,207 | 7,99 |

Le quattro righe servono ai problemi di confronto, e il quaderno del clima raccomanda di verificarle con le formule invece di assumerle.

| Grandezza utile | Valore |
|---|---|
| calore specifico dell'aria a pressione costante | 1 005 joule per chilogrammo e kelvin |
| calore specifico dell'anidride carbonica | 844 |
| massa molare dell'anidride carbonica | 0,044 chilogrammi per mole |
| costante dei gas | 8,314 joule per mole e kelvin |

Le ultime due righe servono al calcolo della scala di altezza, e il quaderno annota che per {{pianeta}} dà 3,7 chilometri contro gli 8,5 terrestri.

## Che cosa i problemi mettono alla prova {#prova}

| Gruppo di esercizi | Grandezze coinvolte | Livello |
|---|---|---|
| dal primo al quinto | bilancio radiativo e struttura dell'atmosfera | base |
| dal sesto al decimo | inversioni delle formule e confronti | medio |
| dall'undicesimo al quattordicesimo | interpretazione e limiti dei modelli | avanzato |

La terza riga comprende i problemi che richiedono di spiegare un risultato invece di calcolarlo, e il quaderno del clima annota che sono quelli su cui le classi impiegano più tempo.

| Errore ricorrente nelle verifiche | Effetto |
|---|---|
| temperature in gradi nelle potenze | risultato privo di senso |
| profondità ottica confusa con l'emissività | effetto serra sbagliato |
| albedo confuso con la frazione assorbita | temperatura sbagliata in difetto |
| scala di altezza confusa con la quota della tropopausa | profilo sbagliato |

L'ultima riga è l'errore più recente dell'elenco, comparso dopo l'introduzione dei sondaggi, e il quaderno annota che le due grandezze su {{pianeta}} valgono 3,7 e 11,2 chilometri.

## Esercizi {#esercizi}

::: esercizio La temperatura di equilibrio [base]
Calcola la temperatura di equilibrio di {{pianeta}}.
>>> soluzione
$T_{eq}=[(1-0{,}56)\cdot1147/(4\cdot5{,}670\times10^{-8})]^{1/4}=[2{,}225\times10^{9}]^{1/4}=217{,}2$ kelvin.
:::

::: esercizio La temperatura superficiale [base]
Calcola la temperatura superficiale dal modello grigio.
>>> soluzione
$T_s=217{,}17\cdot(1+0{,}75\cdot0{,}207)^{1/4}=217{,}17\cdot1{,}0367=225{,}2$ kelvin.
:::

::: esercizio La trasmittanza [base]
Quale frazione della radiazione del suolo attraversa l'atmosfera senza essere assorbita?
>>> soluzione
$e^{-0{,}207}=0{,}813$, cioè l'81,3 per cento.
:::

::: esercizio Il gradiente adiabatico [base]
Calcola il gradiente adiabatico secco di {{pianeta}}.
>>> soluzione
$g/c_p=11{,}42/844=0{,}01354$ kelvin al metro, cioè 13,5 kelvin al chilometro.
:::

::: esercizio La massa della colonna [base]
Calcola la massa atmosferica per unità di area.
>>> soluzione
$p/g=1\,528/11{,}42=134$ chilogrammi al metro quadrato.
:::

::: esercizio La profondità ottica per il punto di fusione [medio]
Quale profondità ottica porterebbe la superficie a 273,15 kelvin?
>>> soluzione
$1+3\tau/4=(273{,}15/217{,}17)^4=2{,}502$, quindi $\tau=4(1{,}502)/3=2{,}00$, cioè quasi dieci volte l'attuale.
:::

::: esercizio La quota del livello di emissione [medio]
Ricava la quota del livello di emissione dal gradiente e dall'effetto serra.
>>> soluzione
Dividendo l'effetto serra per il gradiente: $7{,}99/13{,}5=0{,}59$ chilometri. Il valore misurato dai sondaggi è 0,61.
:::

::: esercizio L'albedo dello stato libero [medio]
Calcola la temperatura superficiale con albedo 0,22 e la stessa profondità ottica.
>>> soluzione
$T_{eq}=[(1-0{,}22)\cdot1147/(4\sigma)]^{1/4}=250{,}6$ kelvin, quindi $T_s=250{,}6\cdot1{,}0367=259{,}8$ kelvin.
:::

::: esercizio Il raddoppio dell'anidride carbonica [medio]
Con la profondità ottica che cresce come la radice della quantità di gas, calcola la temperatura superficiale dopo un raddoppio.
>>> soluzione
$\tau=0{,}207\cdot\sqrt2=0{,}293$, quindi $T_s=217{,}17\cdot(1+0{,}75\cdot0{,}293)^{1/4}=228{,}2$ kelvin: un aumento di 3,1 gradi.
:::

::: esercizio La massa per il punto di fusione [medio]
Quanta atmosfera servirebbe per portare la profondità ottica a 2,00?
>>> soluzione
Con $\tau$ proporzionale alla radice della massa: $m=134\cdot(2{,}00/0{,}207)^2=1{,}25\times10^{4}$ chilogrammi al metro quadrato, cioè una pressione di 1,43 bar.
:::

::: esercizio Il confronto con la Terra [avanzato]
{{pianeta}} ha venti volte l'anidride carbonica terrestre in colonna e un effetto serra quattro volte minore. Spiega la discrepanza e stima l'effetto che la stessa massa avrebbe a un bar di pressione totale.
>>> soluzione
L'assorbimento dipende dalla larghezza delle righe, che cresce con la pressione totale per effetto delle collisioni. A {{pBar|4}} bar le righe restano strettissime e la radiazione passa negli intervalli fra l'una e l'altra. Portando la stessa massa a un bar di pressione totale, con un gas inerte come diluente, la larghezza crescerebbe di un fattore sessantasei e la profondità ottica di circa un ordine di grandezza, fino a valori intorno a 2: la superficie salirebbe oltre il punto di fusione dell'acqua.
:::

::: esercizio I due stati [avanzato]
Verifica che a parità di flusso esistono due stati stabili e stima l'albedo dello stato instabile.
>>> soluzione
Con albedo 0,56 la temperatura superficiale vale 225,2 kelvin, abbastanza bassa perché il ghiaccio resti; con albedo 0,22 vale 259,8 kelvin, abbastanza alta perché il ghiaccio non si formi alle basse latitudini. Entrambi gli stati sono quindi coerenti con se stessi. Lo stato instabile si trova dove la temperatura è appena sufficiente a mantenere la copertura esistente: le misure per fasce lo collocano a un albedo di 0,38, cui corrisponde una temperatura superficiale di 245,3 kelvin.
:::

::: esercizio L'energia della transizione [avanzato]
Stima quanto tempo richiederebbe la fusione della calotta se l'albedo scendesse a 0,22, con una massa di ghiaccio di 2,01×10²⁰ chilogrammi.
>>> soluzione
Riscaldare il ghiaccio da 225,16 a 273,15 kelvin richiede circa 1,9×10²⁵ joule con un calore specifico di 2 000 joule per chilogrammo e kelvin, e la fusione altri 6,7×10²⁵: in tutto 8,6×10²⁵ joule. L'energia aggiuntiva assorbita con albedo 0,22 vale il settantasette per cento di 1,5×10²⁵ joule all'anno locale, cioè 1,2×10²⁵. Il tempo risulta di circa sette anni locali, quindi la transizione è brusca rispetto ai tempi geologici.
:::

::: esercizio Il modello grigio e le bande [avanzato]
Il modello grigio dà una sensibilità di 3,4 gradi e il calcolo a bande 3,1. Spiega il segno della differenza.
>>> soluzione
Il modello grigio tratta l'atmosfera come se assorbisse a ogni lunghezza d'onda infrarossa, quindi aggiungere gas aumenta l'opacità ovunque. Nella realtà l'anidride carbonica assorbe in bande, e fra l'una e l'altra restano finestre da cui la radiazione esce quale che sia la quantità di gas: l'aumento di opacità riguarda solo le bande, e là dove sono già sature produce poco. Il modello grigio sovrastima quindi la sensibilità, e lo scarto di 0,3 gradi su 3,4 sarebbe maggiore su un'atmosfera a più gas, dove le bande si sovrappongono.
:::

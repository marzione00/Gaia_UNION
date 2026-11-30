---
id: m12
titolo: Il ferro che viene dal cielo
sottotitolo: Dati raccolti su un grande meteorite di ferro e nichel mezzo sepolto nella piana, dove cinque frammenti metallici misurati per il renio e l'osmio si allineano su un'isocrona, per ricavare l'età del sistema planetario della colonia e confrontarla con quella del Sistema solare misurata da Clair Patterson con il piombo di un altro meteorite di ferro
tipo: dati
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: datazione radiometrica; decadimento beta e neutrini; legge del decadimento e tempo di dimezzamento
fonti: Libro della galassia, capitolo «Nuclei, decadimenti e datazioni», paragrafi «Prima di cominciare», «La datazione radiometrica» e «Orologi cosmici»; per il metodo renio-osmio nei meteoriti di ferro, M. I. Smoliar, R. J. Walker e J. W. Morgan, Science 271, 1099, 1996; i dati del meteorite sono di fantasia
c-sl: (0.42158-0.13140)/(5.80-0.50)
c-age: ln(1+sl)/1.666e-11/1e9
c-agp: age*365.25/year
c-in: 0.13140-0.50*sl
---
## Il meteorite di Terfen {#terfen}

Nella piana a sud di {{colonia}} un blocco di ferro e nichel di circa 39 tonnellate, largo due metri, giace mezzo sepolto in un basso anello di terra smossa. Con un'atmosfera così sottile il corpo da cui proviene arrivò quasi senza frenare, ad almeno 13,3 chilometri al secondo, e nell'urto si frantumò; il blocco di Terfen è uno dei frammenti rimasti. Viviana Castelbarco ne ha fatto tagliare cinque campioni da parti diverse, e li ha analizzati nel laboratorio della colonia. Vuole rispondere alla domanda che ogni meteorite di ferro permette di porre: quando si è formato il nucleo metallico del corpo da cui viene, e quindi, con buona approssimazione, quanti anni ha il sistema planetario della colonia.

## Perché il renio {#renio}

I meteoriti di ferro sono i frammenti dei nuclei di piccoli corpi che, nei primi milioni di anni di un sistema planetario, si scaldarono abbastanza da fondere, anche per il calore di isotopi radioattivi di vita breve come l'alluminio-26. Il metallo, più denso, scese al centro e formò un nucleo, poi il corpo si raffreddò e, molto più tardi, fu spezzato da un urto. Il metallo contiene poco uranio e poco potassio, ma accoglie bene due elementi rari, il renio e l'osmio. Il renio-187 decade per decadimento beta in osmio-187, con un tempo di dimezzamento di circa 41,6 miliardi di anni. È un orologio lentissimo, adatto a età di miliardi di anni.

Quando il metallo del nucleo cristallizzò, le sue parti si arricchirono in modo diverso di renio e di osmio, e i campioni di Terfen hanno quindi rapporti diversi fra renio e osmio. Tutti però partirono con lo stesso rapporto fra osmio-187 e osmio-188, un isotopo stabile che nessun decadimento produce. È la situazione ideale per un'isocrona.

## I dati {#dati}

Per ogni campione lo spettrometro di massa ha misurato il rapporto fra renio-187 e osmio-188, in ascissa, e quello fra osmio-187 e osmio-188, in ordinata.

| campione | renio-187 / osmio-188 | osmio-187 / osmio-188 |
|---|---|---|
| T1 | 0,50 | 0,13140 |
| T2 | 1,40 | 0,18070 |
| T3 | 2,60 | 0,24631 |
| T4 | 4,10 | 0,32856 |
| T5 | 5,80 | 0,42158 |

Le incertezze sui rapporti di osmio sono di circa tre unità sull'ultima cifra.

## La retta {#retta}

Arnaldo Sabatini riporta i cinque punti in un grafico. Si allineano su una retta con una precisione che lo sorprende: nessun punto si discosta di più di qualche decimillesimo. Calcola la pendenza con i due estremi,
$$m=\frac{0{,}42158-0{,}13140}{5{,}80-0{,}50}\approx{{sl|5}},$$
e controlla che i tre punti intermedi stiano sulla stessa retta. L'intercetta, il rapporto iniziale fra osmio-187 e osmio-188, vale circa {{in|4}}. Dall'equazione delle isocrone, la pendenza vale $e^{\lambda t}-1$, con $\lambda=1{,}666\cdot10^{-11}$ per anno, e l'età è
$$t=\frac{\ln(1+m)}{\lambda}\approx{{age|2}}\ \text{miliardi di anni}.$$
Nel calendario del pianeta sono circa {{agp|2}} miliardi di anni locali.

## Che cosa dicono i numeri {#lettura}

Viviana commenta tre aspetti. Il primo è l'allineamento: se il metallo avesse perso o acquistato renio o osmio dopo la cristallizzazione, i punti si disperderebbero. La retta pulita dice che il sistema è rimasto chiuso per tutto quel tempo. Il secondo è l'età. Il nucleo del corpo progenitore cristallizzò circa {{age|1}} miliardi di anni fa; i nuclei metallici dei piccoli corpi si formano entro pochi milioni di anni dalla nascita di un sistema planetario, e quindi il sistema della stella della colonia ha più o meno quell'età, più giovane del Sistema solare, che ha 4,567 miliardi di anni. Una stella di tipo F come quella del pianeta, un poco più massiccia del Sole, consuma l'idrogeno più in fretta e vive meno, e un'età di tre miliardi di anni le lascia ancora qualche miliardo di anni di vita tranquilla.

Il terzo aspetto è l'intercetta. Il rapporto iniziale fra osmio-187 e osmio-188 nel Sistema solare valeva circa 0,095. Quello del sistema della colonia è più alto, ed è ragionevole: il renio della galassia decade in osmio da più di dieci miliardi di anni, e un sistema nato più tardi ha ereditato un gas un poco più ricco di osmio-187.

## Il piombo di Patterson {#patterson}

Viviana ricorda come fu misurata l'età del Sistema solare. Nel 1953 Clair Patterson, al California Institute of Technology, misurò con uno spettrometro di massa la composizione isotopica del piombo contenuto nella troilite, un solfuro di ferro, del meteorite di ferro di Canyon Diablo, il corpo che cinquantamila anni fa scavò il Meteor Crater in Arizona. La troilite contiene pochissimo uranio, e il suo piombo è rimasto quasi quello primordiale. Confrontandolo con il piombo di meteoriti rocciosi, arricchito dal decadimento dell'uranio, Patterson trovò che tutti cadevano su una stessa isocrona, e nel 1956 pubblicò un'età di 4,55 miliardi di anni, con un'incertezza di settanta milioni. Per arrivarci dovette costruire uno dei primi laboratori ultrapuliti, perché i campioni erano contaminati dal piombo della benzina presente ovunque nell'ambiente; le sue misure successive contribuirono a far vietare la benzina con piombo. Viviana mostra ad Arnaldo che il blocco di Terfen contiene noduli scuri di troilite, e che il suo prossimo lavoro sarà una seconda datazione, con il piombo, per verificare quella dell'osmio con un orologio indipendente.

## Gli orologi brevi {#brevi}

Viviana aggiunge che l'isocrona del renio dice quando il metallo cristallizzò, con un'incertezza di qualche decina di milioni di anni. Per sapere quanto tempo dopo la nascita del sistema si formò il nucleo del corpo progenitore servono orologi più rapidi, che oggi sono spenti. L'afnio-182, con un tempo di dimezzamento di circa nove milioni di anni, decade in tungsteno-182. L'afnio resta nei silicati, il tungsteno segue il metallo: quando un nucleo metallico si separa dal mantello, porta con sé il tungsteno presente in quel momento e lascia indietro l'afnio. Se la separazione avviene presto, mentre l'afnio-182 è ancora vivo, il metallo ha poco tungsteno-182 e il mantello ne accumula in eccesso; se avviene tardi, la differenza sparisce.

Misurando il tungsteno dei meteoriti di ferro del Sistema solare, i geochimici hanno trovato che i nuclei dei loro corpi progenitori si separarono entro pochi milioni di anni dalla formazione dei primi solidi. Viviana spera di ripetere la misura sul blocco di Terfen, quando il laboratorio avrà uno spettrometro abbastanza sensibile: un'età di pochi milioni di anni dopo l'inizio, aggiunta all'età assoluta del renio, darebbe la data di nascita del sistema della colonia con una precisione mai raggiunta.

## Domande di controllo {#controllo}

::: esercizio La pendenza [base]
Verificate che il punto T3 cada sulla retta che passa per T1 e T5.
>>> soluzione
Con pendenza {{sl|5}} e intercetta {{in|4}}, la retta dà per $x=2{,}60$ il valore $0{,}1040+2{,}60\times0{,}05475\approx0{,}2464$, contro 0,24631 misurato: la differenza è di circa un decimillesimo, entro le incertezze.
:::

::: esercizio L'età [medio]
Calcolate l'età del meteorite dalla pendenza, con $\lambda=1{,}666\times10^{-11}$ per anno. Quale età si otterrebbe con l'approssimazione $m\approx\lambda t$?
>>> soluzione
$t=\ln(1{,}05475)/1{,}666\times10^{-11}\approx{{age|2}}\times10^9$ anni. Con l'approssimazione, $0{,}05475/1{,}666\times10^{-11}\approx3{,}29\times10^9$ anni: circa il 3% in più.
:::

::: esercizio La pendenza del Sistema solare [avanzato]
Quale pendenza avrebbe l'isocrona renio-osmio di un meteorite di ferro del Sistema solare, con un'età di 4,56 miliardi di anni?
>>> soluzione
$m=e^{1{,}666\times10^{-11}\times4{,}56\times10^9}-1=e^{0{,}0760}-1\approx0{,}0789$.
:::

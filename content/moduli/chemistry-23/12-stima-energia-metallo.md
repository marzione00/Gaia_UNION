---
id: m12
titolo: Quanta energia costa un metallo
sottotitolo: Una stima dal potenziale, e il confronto con il consumo reale
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: elettrolisi; leggi di Faraday; costante di Faraday; sovratensione; energia di Gibbs ed elettrochimica; potenziale standard di riduzione
fonti: A. J. Bard, R. Parsons, J. Jordan, Standard Potentials in Aqueous Solution, Marcel Dekker, 1985; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 20-8; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 6C; Libro della galassia, capitolo «Ossidazione, riduzione ed elettrochimica», sezione «Le leggi di Faraday»
---

## La domanda {#domanda}

Il consiglio di {{colonia}} deve decidere quali metalli produrre localmente e quali importare, e la decisione richiede di sapere quanta energia costa ciascuno.

La stima si fa dal potenziale standard, in tre righe per metallo, e il modulo la svolge per i cinque metalli che la miniera può fornire.

## Il conto teorico {#teorico}

L'energia minima per depositare una mole di metallo vale $nFE$, dove $E$ è la tensione termodinamica della cella e $n$ il numero di elettroni.

Per un'estrazione da soluzione acquosa, la reazione anodica è lo sviluppo di ossigeno, con potenziale più 1,23 volt, quindi la tensione di cella vale $1{,}23 - E^\circ_{\text{metallo}}$.

Dividendo per la massa molare si ottiene l'energia per chilogrammo:

$$\frac{W}{m} = \frac{nF(1{,}23 - E^\circ)}{M} .$$

| Metallo | $E^\circ$ (V) | $n$ | $M$ (g/mol) | Tensione (V) | Energia teorica (kWh/kg) |
|---|---|---|---|---|---|
| rame | +0,34 | 2 | 63,55 | 0,89 | 0,75 |
| piombo | −0,13 | 2 | 207,2 | 1,36 | 0,35 |
| nichel | −0,26 | 2 | 58,69 | 1,49 | 1,36 |
| zinco | −0,76 | 2 | 65,38 | 1,99 | 1,63 |
| ferro | −0,44 | 2 | 55,85 | 1,67 | 1,60 |

La colonna dell'energia teorica è il limite inferiore: nessun impianto può fare meglio.

## Il confronto con l'impianto {#confronto}

L'impianto di {{colonia}} produce rame, zinco e nichel, e per i primi due i consumi misurati sono questi.

| Metallo | Teorico (kWh/kg) | Impianto (kWh/kg) | Rapporto |
|---|---|---|---|
| rame, estrazione | 0,75 | 1,52 | 2,0 |
| rame, raffinazione | 0 | 0,25 | infinito |
| zinco, estrazione | 1,63 | 3,30 | 2,0 |

Il rapporto di due fra reale e teorico è il valore tipico dell'elettrometallurgia, e si scompone in tre contributi.

La resa di corrente, che vale il 94 per cento per il rame e l'89 per lo zinco: una parte della carica va in reazioni parassite, soprattutto sviluppo di idrogeno al catodo, che per lo zinco è il problema principale perché il suo potenziale è molto negativo.

Le sovratensioni, cioè la tensione in eccesso necessaria perché la reazione proceda a velocità utile: per lo sviluppo di ossigeno all'anodo vale fra 0,4 e 0,7 volt, ed è il contributo maggiore.

La caduta ohmica, nell'elettrolita e nei contatti, che vale fra 0,3 e 0,6 volt.

Il quaderno riporta la scomposizione per lo zinco: 1,99 volt teorici, più 0,70 di sovratensione anodica, più 0,30 catodica, più 0,59 ohmica, per un totale di 3,58 volt, che con la resa di corrente dell'89 per cento dà i 3,30 chilowattora per chilogrammo misurati.

## La decisione {#decisione}

Il confronto che il consiglio doveva fare riguarda il costo del trasporto.

Portare un chilogrammo di metallo dal pianeta più vicino costa l'equivalente di 4 200 chilowattora, e produrlo localmente costa fra 0,25 e 3,3. La differenza è di tre ordini di grandezza, e la decisione sembrerebbe ovvia.

Il controllo trova che l'energia non è l'unico costo. Produrre localmente richiede l'impianto, i reagenti, il personale e la gestione dei residui, e quei costi si distribuiscono sulla quantità prodotta: per un metallo di cui la colonia consuma pochi chilogrammi all'anno, l'ammortamento dell'impianto supera il trasporto.

La soglia, calcolata dal consiglio, sta attorno ai duecento chilogrammi all'anno. Sopra quella soglia conviene produrre, sotto conviene importare.

| Metallo | Consumo annuo (kg) | Decisione |
|---|---|---|
| rame | 2 400 | produrre |
| zinco | 1 100 | produrre |
| nichel | 310 | produrre |
| piombo | 140 | importare |
| argento | 12 | importare |

Il nichel sta appena sopra la soglia, e la sua produzione è stata avviata nell'ottavo anno dopo due riunioni e un ricalcolo. La tabella conta il solo consumo interno della colonia: quello che l'impianto produce in più parte con i carichi di ritorno.

## Che cosa la stima trascura {#trascura}

Il quaderno elenca tre cose che il conto non contiene e che la decisione ha dovuto considerare a parte.

La disponibilità del minerale. Il piombo della miniera è in forma di solfuro misto con lo zinco, quindi la sua estrazione separata richiederebbe un circuito dedicato. Il conto energetico non lo dice.

La dipendenza. Importare significa dipendere da un carico che arriva ogni sette mesi, e per i metalli critici la colonia accetta un costo maggiore in cambio dell'autonomia.

I sottoprodotti. La raffinazione del rame produce fanghi anodici contenenti argento e oro, e il loro recupero cambia il bilancio: dodici chilogrammi di argento all'anno escono dall'impianto del rame senza costo aggiuntivo, e la riga della tabella sull'argento andrebbe riscritta.

Tove Lindqvist usa l'ultimo punto in classe come esempio di una stima che si corregge da sola: il conto sul rame, fatto bene, contiene già la risposta sulla riga dell'argento.

## Domande {#esercizi}

::: esercizio L'energia teorica [medio]
Calcola l'energia teorica per depositare un chilogrammo di nichel, con $E^\circ = -0{,}26$ volt e sviluppo di ossigeno all'anodo.
>>> soluzione
La tensione vale $1{,}23 + 0{,}26 = 1{,}49$ volt. Per un chilogrammo servono $1000/58{,}69 = 17{,}04$ moli, cioè $17{,}04 \times 2 \times 96\,485 = 3{,}29\times10^{6}$ coulomb. L'energia vale $3{,}29\times10^{6} \times 1{,}49 = 4{,}90\times10^{6}$ joule, cioè 1,36 chilowattora.
:::

::: esercizio Il piombo conveniente [medio]
Perché il piombo ha l'energia teorica per chilogrammo più bassa, pur avendo una tensione di cella maggiore di quella del rame?
>>> soluzione
Perché ha la massa molare più alta: 207,2 grammi su mole contro i 63,55 del rame. A parità di elettroni per atomo, un atomo più pesante porta più massa per unità di carica.
:::

::: esercizio La scomposizione [avanzato]
Per lo zinco, scomponi i 3,30 chilowattora per chilogrammo nei suoi contributi.
>>> soluzione
1,99 volt teorici, 0,70 di sovratensione anodica, 0,30 catodica, 0,59 ohmica, per 3,58 volt complessivi; con la resa di corrente dell'89 per cento, danno il consumo misurato.
:::

::: esercizio La riga da riscrivere [avanzato]
Perché la riga dell'argento nella tabella delle decisioni andrebbe riscritta?
>>> soluzione
Perché l'argento esce come sottoprodotto dei fanghi anodici della raffinazione del rame, in quantità pari al consumo annuo, senza costo energetico aggiuntivo. La decisione di importarlo si basa su un conto che ignora il sottoprodotto.
:::

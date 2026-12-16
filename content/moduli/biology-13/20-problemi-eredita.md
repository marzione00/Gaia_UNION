---
id: m20
titolo: Quattordici problemi su ereditarietà e selezione
sottotitolo: Dai rapporti di Mendel al tempo di sostituzione
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: legge della segregazione; quadrato di Punnett; test del chi quadro; frequenza allelica; equilibrio di Hardy-Weinberg; fitness; coefficiente di selezione; risposta alla selezione; ereditabilità; deriva genetica
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §16.1-21.4; Libro della galassia, capitolo «Ereditarietà e selezione naturale», sezione Esercizi
c-gr: g/9.81
c-co2p: 100*co2
c-fluxp: 100*flux
---

Il relitto del modulo di discesa, a ottocento metri dalle serre, serve da deposito ai contenitori di semi, e la paratia interna porta scritti i problemi usati per l'addestramento.

## Dati di riferimento {#dati}

| Grandezza | Valore su {{pianeta}} |
|---|---|
| gravità superficiale | {{g|2}} m/s², pari a {{gr|3}} volte quella terrestre |
| pressione atmosferica | {{pBar|3}} bar |
| anidride carbonica | {{co2p|1}} % |
| luce ricevuta | {{fluxp|0}} % di quella terrestre |
| temperatura media | {{Tc|1}} °C |
| durata dell'anno | {{year|1}} giorni terrestri |

| Parametro del programma | Valore |
|---|---|
| piante per generazione, linee sperimentali | 480 |
| frazione scelta come genitori | 10 %, pari a 1,76 scarti tipo |
| ereditabilità del diametro, iniziale | 0,49 |
| generazioni di orzo per anno locale | 1,8 |
| valori critici del chi quadro al 5 % | 3,84 con 1 grado, 7,81 con 3 |

## Come affrontarli {#metodo}

| Relazione | Quando si usa |
|---|---|
| rapporti mendeliani 3:1 e 9:3:3:1 | si contano fenotipi in una progenie |
| chi quadro, somma di scarti al quadrato diviso l'atteso | si verifica un rapporto |
| frequenze alleliche da genotipi | si parte da conteggi di individui |
| p², 2pq, q² | si chiede l'atteso all'equilibrio |
| p' = p(1+s)/(1+sp) | si chiede la frequenza successiva |
| tempo = differenza di logaritmi diviso ln(1+s) | si chiede quante generazioni |
| R = h²S | si chiede la risposta alla selezione |
| radice di pq/2N | si chiede l'effetto della deriva |

**Primo passaggio.** Stabilire se il problema riguarda un individuo, una progenie oppure una popolazione, perché le tre famiglie di formule non si mescolano.

**Secondo passaggio.** Distinguere frequenze alleliche da genotipiche, contando copie nel primo caso e individui nel secondo.

**Terzo passaggio.** Verificare gli ordini di grandezza: una frequenza resta fra zero e uno, un chi quadro è positivo, e un tempo di sostituzione è dell'ordine delle decine o delle centinaia di generazioni.

## Errori ricorrenti {#ricorrenti}

Il registro delle generazioni elenca gli errori che compaiono più spesso nelle correzioni, con il controllo che li intercetta.

| Errore | Come accorgersene |
|---|---|
| confondere frequenze alleliche e genotipiche | la somma non torna nella categoria sbagliata |
| applicare l'equilibrio a una linea autoimpollinante | gli eterozigoti risultano molti più del vero |
| usare il differenziale nominale invece di quello effettivo | la risposta prevista eccede quella osservata |
| attribuire alla selezione una variazione da deriva | il confronto con la radice di pq/2N la spiega |
| sommare i guadagni percentuali invece di moltiplicarli | il totale risulta minore del vero |

La quinta riga riguarda il calcolo dei guadagni cumulati: sette generazioni al sette e mezzo per cento danno un fattore 1,66, cioè il sessantasei per cento, invece del cinquantadue e mezzo che si otterrebbe sommando.

La terza riga è l'errore più frequente nei problemi con popolazioni piccole, dove il differenziale effettivo è sensibilmente inferiore a quello nominale.

| Piante disponibili | Scelte al 10 % | Differenziale effettivo |
|---|---|---|
| 480 | 48 | 1,76 |
| 120 | 12 | 1,69 |
| 61 | 6 | 1,58 |
| 20 | 2 | 1,32 |

La quarta colonna cala perché con pochi individui il campione non contiene gli estremi della distribuzione.

| Controllo finale | Che cosa verifica |
|---|---|
| somma delle frequenze | vale uno |
| ordine di grandezza | una frequenza resta fra zero e uno |
| segno dell'effetto | la selezione sposta nella direzione attesa |
| caso limite | con s nullo la frequenza resta ferma |

La quarta riga è richiesta nei problemi di livello avanzato: ponendo il coefficiente a zero nella formula della selezione, la frequenza successiva deve coincidere con quella iniziale, e verificarlo intercetta gli errori di trascrizione.

## Problemi {#esercizi}

::: esercizio Il rapporto atteso [base]
Un incrocio fra due eterozigoti produce 364 piante. Quante si attendono con il fenotipo recessivo?
>>> soluzione
Un quarto, cioè 91 piante.
:::

::: esercizio Le frequenze alleliche [base]
Da 120 AA, 360 Aa e 520 aa, calcolare p e q.
>>> soluzione
$p = (240+360)/2\,000 = 0{,}30$ e $q = (1\,040+360)/2\,000 = 0{,}70$.
:::

::: esercizio L'atteso all'equilibrio [base]
Con p = 0,30, quali frequenze genotipiche all'equilibrio su 1 000 individui?
>>> soluzione
$p^2 = 0{,}09$, $2pq = 0{,}42$, $q^2 = 0{,}49$, cioè 90, 420 e 490 individui.
:::

::: esercizio La frequenza successiva [base]
Con p = 0,40 e s = 0,25, quale frequenza nella generazione successiva?
>>> soluzione
$p' = 0{,}40 \times 1{,}25/(1+0{,}25 \times 0{,}40) = 0{,}50/1{,}10 = 0{,}455$.
:::

::: esercizio La risposta attesa [base]
Con un differenziale di +0,88 mm e un'ereditabilità di 0,49, quale risposta?
>>> soluzione
$R = 0{,}49 \times 0{,}88 = 0{,}43$ mm.
:::

::: esercizio Il chi quadro [medio]
Su 364 piante se ne contano 281 dominanti e 83 recessive. Il rapporto 3 a 1 è compatibile?
>>> soluzione
Gli attesi sono 273 e 91. Il chi quadro vale $64/273 + 64/91 = 0{,}23 + 0{,}70 = 0{,}94$, sotto il valore critico di 3,84, quindi compatibile.
:::

::: esercizio I portatori [medio]
Un carattere recessivo compare nel 4 per cento delle piante. Quale frazione è portatrice eterozigote?
>>> soluzione
$q = \sqrt{0{,}04} = 0{,}20$, quindi $2pq = 2 \times 0{,}80 \times 0{,}20 = 0{,}32$, cioè il trentadue per cento.
:::

::: esercizio Il tempo di sostituzione [medio]
Quante generazioni per passare da 0,10 a 0,90 con s = 0,25?
>>> soluzione
Il numeratore vale $2\ln 9 = 4{,}39$, quindi $t = 4{,}39/\ln 1{,}25 = 20$ generazioni.
:::

::: esercizio Gli anni locali [medio]
Venti generazioni di orzo corrispondono a quanti anni locali?
>>> soluzione
Con 1,8 generazioni per anno, $20/1{,}8 = 11$ anni locali.
:::

::: esercizio La deriva [medio]
In una linea di 40 piante con p = 0,5, quale variazione tipica di frequenza per generazione?
>>> soluzione
$\sqrt{0{,}25/80} = 0{,}056$, cioè poco meno di sei punti percentuali.
:::

::: esercizio L'equilibrio con vantaggio dell'eterozigote [avanzato]
Con s₁ = 0,24 contro un omozigote e s₂ = 0,06 contro l'altro, quale frequenza all'equilibrio e quale carico genetico?
>>> soluzione
La frequenza vale $q^* = 0{,}24/0{,}30 = 0{,}80$, e il carico $s_1s_2/(s_1+s_2) = 0{,}0144/0{,}30 = 0{,}048$, cioè la fitness media all'equilibrio è 0,952. Il risultato mostra che un polimorfismo equilibrato costa poco quando uno dei due coefficienti è piccolo, perché all'equilibrio l'omozigote svantaggiato è quello raro.
:::

::: esercizio L'eliminazione di un recessivo [avanzato]
Un allele recessivo letale ha frequenza 0,20. Quante generazioni per portarla a 0,02, eliminando tutti gli omozigoti?
>>> soluzione
Con selezione completa contro l'omozigote recessivo la frequenza segue $q_t = q_0/(1+tq_0)$. Imponendo $q_t = 0{,}02$ si ottiene $t = (1/0{,}02 - 1/0{,}20) = 50 - 5 = 45$ generazioni. Portarla a 0,002 ne richiederebbe altre 450, e ogni decuplicazione della rarità costa dieci volte il tempo precedente.
:::

::: esercizio Il guadagno complessivo [avanzato]
Una selezione parte da 4,12 mm con scarto tipo 0,58 e ereditabilità 0,49, che cala del 6 per cento a ogni generazione. Quale guadagno dopo sette generazioni?
>>> soluzione
Il differenziale vale $1{,}76 \times 0{,}58 = 1{,}02$ mm nella prima generazione, e cala con lo scarto tipo. Assumendo che lo scarto tipo diminuisca del tre per cento per generazione e l'ereditabilità del sei, il guadagno della generazione $n$ vale $0{,}49 \times 0{,}94^{n-1} \times 1{,}02 \times 0{,}97^{n-1}$.
:::

::: esercizio Dal fabbisogno alla superficie [avanzato]
La colonia richiede 24 000 kg di cereali all'anno locale, la resa vale 1,84 kg per metro quadrato per generazione e le generazioni sono 1,8 per anno. Quale superficie serve, e quale resa renderebbe sufficienti i 2 800 m² dedicati alla produzione?
>>> soluzione
La resa annua per metro quadrato vale $1{,}84 \times 1{,}8 = 3{,}31$ kg, quindi servono $24\,000/3{,}31 = 7\,250$ m². Con i 2 800 m² disponibili la produzione copre $2\,800 \times 3{,}31 = 9\,270$ kg, cioè il trentanove per cento del fabbisogno.
:::

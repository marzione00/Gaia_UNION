---
id: m09
titolo: Da dove viene l'equazione di van 't Hoff
sottotitolo: Due derivazioni e il loro significato
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: equazione di van 't Hoff; entalpia standard di reazione; costante di equilibrio; reazione esotermica; reazione endotermica
fonti: J. H. van 't Hoff, Études de dynamique chimique, Frederik Muller, Amsterdam, 1884; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 6B; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 13-5; M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998; Libro della galassia, capitolo «Perturbazioni dell’equilibrio», sezione «L’equazione di van 't Hoff»
---

## La derivazione termodinamica {#termodinamica}

Si parte dalle due relazioni che il pianeta precedente e quello della termochimica hanno stabilito:

$$\Delta G^\circ = -RT\ln K, \qquad \Delta G^\circ = \Delta H^\circ - T\Delta S^\circ .$$

Uguagliando e dividendo per $-RT$:

$$\ln K = -\frac{\Delta H^\circ}{RT} + \frac{\Delta S^\circ}{R} .$$

L'espressione dice già tutto. Il logaritmo della costante è una funzione lineare dell'inverso della temperatura, con pendenza $-\Delta H^\circ/R$ e intercetta $\Delta S^\circ/R$.

Derivando rispetto alla temperatura, nell'ipotesi che entalpia ed entropia restino costanti nell'intervallo, si ottiene la forma differenziale:

$$\frac{\mathrm{d}\ln K}{\mathrm{d}T} = \frac{\Delta H^\circ}{RT^2} ,$$

e integrando fra due temperature la forma usata nei conti.

## Che cosa dice l'intercetta {#intercetta}

La derivazione fornisce un risultato che la forma integrata nasconde: il grafico di van 't Hoff dà anche l'entropia di reazione, dall'intercetta.

Il fatto ha un uso pratico. Misurando la costante a quattro o cinque temperature si ottengono insieme l'entalpia e l'entropia standard della reazione, senza calorimetro. Per molte reazioni in soluzione questa è la via più accurata, e per le reazioni lente è l'unica praticabile.

L'intercetta richiede però un'estrapolazione fino a $1/T = 0$, cioè a temperatura infinita, quindi la sua incertezza è molto maggiore di quella della pendenza. Ingrid Solberg prescrive di riportare l'entropia con una cifra significativa in meno rispetto all'entalpia, e di dichiarare l'intervallo di temperature su cui la retta è stata tracciata.

## La derivazione cinetica {#cinetica}

La seconda derivazione parte dalla relazione fra costante di equilibrio e costanti cinetiche, stabilita sul pianeta precedente, e dall'equazione di Arrhenius del pianeta della temperatura.

Si ha $K = k_d/k_i$, con

$$k_d = A_d \exp\!\left(-\frac{E_d}{RT}\right), \qquad k_i = A_i \exp\!\left(-\frac{E_i}{RT}\right) .$$

Il rapporto vale

$$K = \frac{A_d}{A_i}\exp\!\left(-\frac{E_d - E_i}{RT}\right) ,$$

e confrontando con la forma termodinamica si identifica $E_d - E_i$ con l'entalpia di reazione, e il rapporto dei fattori preesponenziali con l'esponenziale dell'entropia di reazione divisa per $R$.

Il risultato ha un contenuto geometrico immediato. La differenza fra la barriera diretta e quella inversa è il dislivello fra reagenti e prodotti, cioè l'entalpia di reazione. Il profilo di energia lungo il cammino di reazione mostra le tre grandezze insieme: due altezze dalla cima alle due valli, e il dislivello fra le valli.

## Perché le due derivazioni sono d'accordo {#accordo}

L'accordo non è ovvio e merita un commento, perché le due derivazioni partono da ipotesi diverse.

Quella termodinamica non suppone nulla sul meccanismo, e vale per qualunque reazione, elementare o in più stadi. Quella cinetica suppone che la reazione sia elementare in entrambi i versi, e si estende ai meccanismi complessi passando per il bilancio dettagliato.

L'accordo discende dal fatto che l'entalpia è una funzione di stato: il dislivello fra reagenti e prodotti non dipende dal cammino seguito, quindi la differenza fra le barriere di un meccanismo qualsiasi deve coincidere con l'entalpia di reazione.

Kwame Adjei lo fa verificare agli studenti su un meccanismo in due stadi, come esercizio. La somma delle differenze fra le barriere dei singoli stadi deve dare l'entalpia complessiva, e il calcolo esce per costruzione perché gli intermedi si semplificano.

## Il limite dell'ipotesi {#limite}

L'integrazione dell'equazione presuppone che l'entalpia di reazione resti costante nell'intervallo di temperature, e la verifica si fa con la legge di Kirchhoff:

$$\Delta H^\circ(T_2) = \Delta H^\circ(T_1) + \Delta C_p\,(T_2 - T_1) .$$

Per la sintesi dell'ammoniaca la differenza di capacità termica vale circa meno 25 joule per mole e per kelvin, quindi fra 600 e 800 kelvin l'entalpia cambia di 5 kilojoule per mole su 92, cioè del cinque per cento. La correzione è dell'ordine dell'incertezza sperimentale, e per intervalli maggiori va fatta.

Il quaderno riporta la regola che la stazione applica: fino a cento gradi di intervallo si integra con entalpia costante, oltre si usa la forma corretta, e sopra i trecento gradi si rimisura.

## Un controllo numerico {#controllo}

La derivazione si verifica sui dati, e il controllo è un esercizio che Kwame assegna ogni anno.

Per la dimerizzazione del biossido di azoto, la costante cinetica diretta a 25 gradi vale $4{,}5\times10^{8}$ litri per mole e per secondo, e quella della dissociazione del dimero $2{,}1\times10^{6}$ al secondo. Il rapporto vale $2{,}1\times10^{2}$ litri per mole, che è la costante di equilibrio misurata a quella temperatura.

Le energie di attivazione misurate valgono 2 kilojoule per mole per la dimerizzazione, che è praticamente senza barriera, e 59 per la dissociazione. La differenza vale meno 57 kilojoule per mole, in accordo con l'entalpia di reazione tabulata di meno 57,2.

L'accordo è il contenuto della derivazione cinetica, verificato su due misure indipendenti: le costanti cinetiche da un lato, le entalpie di formazione dall'altro.

Il caso è anche istruttivo per la forma del profilo. Una barriera diretta quasi nulla significa che due molecole di biossido che si incontrano con l'orientamento giusto si legano senza dover superare nulla, e che la reazione inversa deve invece pagare l'intero legame. È il profilo tipico di una reazione di associazione fra radicali.

## Che cosa la derivazione non dà {#tace}

Due limiti vanno segnati, e il quaderno li riporta accanto alla derivazione.

Il primo riguarda i fattori preesponenziali. La derivazione li identifica con l'esponenziale dell'entropia di reazione, e questo vale per le reazioni elementari; per un meccanismo in più stadi il rapporto dei fattori contiene anche le costanti degli stadi intermedi, e l'identificazione richiede cautela.

Il secondo riguarda la direzione dell'inferenza. Dalle costanti cinetiche si ricava la costante di equilibrio, mentre il cammino inverso richiede una misura in più, per esempio il tempo di rilassamento.

## Domande {#esercizi}

::: esercizio La forma lineare [base]
Dalla relazione $\ln K = -\Delta H^\circ/(RT) + \Delta S^\circ/R$, che cosa danno la pendenza e l'intercetta di un grafico di $\ln K$ contro $1/T$?
>>> soluzione
La pendenza vale $-\Delta H^\circ/R$, quindi dà l'entalpia standard di reazione; l'intercetta vale $\Delta S^\circ/R$ e dà l'entropia standard.
:::

::: esercizio L'entropia meno precisa [medio]
Perché l'entropia ricavata dal grafico è meno precisa dell'entalpia?
>>> soluzione
Perché richiede di estrapolare la retta fino a $1/T = 0$, cioè molto lontano dai dati, mentre la pendenza si determina dentro l'intervallo misurato.
:::

::: esercizio Le due barriere [avanzato]
Perché la differenza fra l'energia di attivazione diretta e quella inversa coincide con l'entalpia di reazione?
>>> soluzione
Perché entrambe si misurano dalla stessa cima: la prima dalla valle dei reagenti, la seconda da quella dei prodotti. La loro differenza è il dislivello fra le due valli, cioè l'entalpia di reazione, che è una funzione di stato.
:::

::: esercizio La correzione di Kirchhoff [avanzato]
Per la sintesi dell'ammoniaca, con $\Delta C_p = -25$ J/(mol·K), di quanto cambia l'entalpia di reazione fra 600 e 800 kelvin?
>>> soluzione
$\Delta H^\circ$ cambia di $-25 \times 200 = -5\,000$ joule per mole, cioè diventa più negativa di 5 kilojoule per mole su 92, pari al cinque per cento.
:::

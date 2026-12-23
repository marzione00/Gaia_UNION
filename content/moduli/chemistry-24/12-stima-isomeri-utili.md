---
id: m12
titolo: Quanti isomeri servono davvero
sottotitolo: Una stima di quanto una frazione sia separabile, e il suo limite
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: isomeria di struttura; serie omologa; alcano; formula bruta; catena carboniosa
fonti: D. A. Skoog, F. J. Holler, S. R. Crouch, Principles of Instrumental Analysis, 7ª edizione, Cengage, 2018, capitolo 27; T. W. G. Solomons, C. B. Fryhle, S. A. Snyder, Organic Chemistry, 12ª edizione, Wiley, 2016, capitolo 4; F. W. Billmeyer, Textbook of Polymer Science, 3ª edizione, Wiley, 1984, capitolo 1; Libro della galassia, capitolo «Chimica organica e scheletri carboniosi», sezione «L’isomeria di struttura»
---

## La domanda {#domanda}

Signe Dahlberg deve decidere se vale la pena di installare una colonna di distillazione più efficiente per la frazione dei solventi.

La domanda si riduce a una stima: quanti composti distinti contiene la frazione, e quanti ne servirebbero separati per ottenere i prodotti che il laboratorio chiede.

## Primo numero: quanti composti ci sono {#quanti}

La frazione bolle fra 60 e 100 gradi, e in quell'intervallo cadono gli isomeri con sei e sette atomi di carbonio, più le code a cinque e a otto.

Dal conteggio teorico: cinque isomeri per l'esano, nove per l'eptano, tre per il pentano, diciotto per l'ottano. In più ci sono gli alcheni e i cicloalcani corrispondenti, che il cromatogramma mostra in quantità minore.

Il conto dà trentacinque alcani, più una ventina fra alcheni e cicli, per un totale di circa cinquantacinque composti. Il cromatogramma ne risolve tredici picchi, alcuni dei quali contengono più composti sovrapposti.

## Secondo numero: quanti ne servono {#servono}

Il laboratorio chiede quattro prodotti dalla frazione.

Il solvente per ottiche, che richiede il 2-metilpentano con meno dell'uno per cento di eptani e di composti più pesanti.

Il solvente generico per sgrassaggio, che richiede soltanto un intervallo di ebollizione e tollera qualunque miscela.

La carica per la deidrogenazione, che richiede eptani e tollera una miscela di isomeri.

Il riferimento analitico, cioè piccole quantità di ciascun isomero puro per tarare il gascromatografo.

Soltanto il primo e il quarto richiedono separazione, e il quarto in quantità di grammi invece di chilogrammi.

## Terzo numero: quanto costa separare {#costa}

La separazione di due composti per distillazione richiede un numero di piatti teorici che dipende dalla differenza fra i loro punti di ebollizione.

La relazione approssimata, che il taccuino riporta, è che servono circa venti piatti per separare composti che differiscono di dieci gradi, quaranta per cinque gradi, e oltre cento per differenze inferiori a due gradi.

| Coppia da separare | Differenza (°C) | Piatti necessari |
|---|---|---|
| esano da eptano | 29 | 8 |
| 2-metilpentano da esano | 9 | 22 |
| 2-metilpentano da 3-metilpentano | 3 | 65 |
| 2-metilesano da 3-metilesano | 1,4 | 140 |

La colonna attuale ha sei piatti; una colonna da un metro con riempimento strutturato ne ha trenta; una colonna industriale da dieci metri ne ha un centinaio.

## La stima e il suo esito {#esito}

Per il solvente ottico servono ventidue piatti, cioè una colonna da un metro. Il costo è l'acquisto del riempimento, che va importato, e il raddoppio del tempo di distillazione.

Per i riferimenti analitici servirebbero centoquaranta piatti, cioè una colonna da quindici metri, e la quantità richiesta è di pochi grammi all'anno.

La conclusione è di installare la colonna da un metro per il solvente ottico, e di acquistare i riferimenti analitici invece di produrli: pochi grammi importati costano meno di una colonna da quindici metri.

## Il controllo che cambia la risposta {#controllo}

Il controllo trova un errore nella seconda conclusione.

I riferimenti analitici servono per tarare il gascromatografo, cioè per attribuire i tempi di ritenzione ai composti. La taratura, però, si può fare in un altro modo: iniettando una miscela nota e identificando i picchi con lo spettrometro di massa, che il laboratorio ha già.

Il metodo alternativo richiede uno spettrometro e nessun composto puro, e il laboratorio lo usa già per i composti che non ha come riferimento. La richiesta di riferimenti puri nasceva da un'abitudine invece che da una necessità.

Signe annota nel taccuino che la stima è servita a scoprire che uno dei quattro requisiti non era un requisito, e che questo è l'esito più comune di una stima fatta bene.

## La lezione sulle separazioni {#lezione}

Il taccuino chiude con un'osservazione generale sulle separazioni.

Il costo di separare due composti cresce in fretta con la loro somiglianza: dimezzare la differenza fra i punti di ebollizione raddoppia i piatti necessari, e i piatti si pagano in altezza di colonna e in riflusso, cioè in energia.

La conseguenza è che le separazioni spinte si fanno soltanto quando il prodotto le richiede, e che la maggior parte dell'industria degli idrocarburi lavora su miscele proprio per questo.

La seconda conseguenza riguarda la progettazione. Quando una separazione è troppo costosa, conviene cambiare la sintesi per produrre meno isomeri invece di separarli dopo. È il principio che il reparto chiama selettività.

## La tabella dei piatti {#piatti}

La relazione fra differenza di punto di ebollizione e piatti necessari merita una giustificazione, perché il numero sembra arbitrario.

La separazione per distillazione dipende dalla volatilità relativa, cioè dal rapporto fra le tensioni di vapore dei due componenti alla stessa temperatura. Per idrocarburi simili, la volatilità relativa si stima dalla differenza fra i punti di ebollizione con una relazione approssimata:

$$\ln \alpha \approx \frac{\Delta T_{\text{eb}}}{T_{\text{eb}}} \times \frac{\Delta H_{\text{vap}}}{R\,T_{\text{eb}}} ,$$

dove le temperature sono in kelvin e l'entalpia di vaporizzazione si prende dalla regola di Trouton, pari a circa 88 joule per mole e per kelvin moltiplicati per la temperatura di ebollizione.

Per due composti che bollono attorno a 350 kelvin con una differenza di dieci gradi, la relazione dà $\ln \alpha = (10/350) \times (88 \times 350/(8{,}314 \times 350)) = 0{,}30$, cioè una volatilità relativa di 1,35.

Il numero minimo di piatti si ottiene dall'equazione di Fenske:

$$N_{\min} = \frac{\ln\left[\frac{x_A}{x_B}\Big|_{\text{testa}} \times \frac{x_B}{x_A}\Big|_{\text{coda}}\right]}{\ln \alpha} .$$

Per ottenere il novanta per cento di purezza da entrambe le parti, il numeratore vale $\ln(9 \times 9) = 4{,}4$, quindi $N_{\min} = 4{,}4/0{,}30 = 15$ piatti.

Il valore minimo vale a riflusso totale, cioè senza prelievo, e un funzionamento reale ne richiede circa la metà in più, cioè ventidue. La tabella del modulo è costruita su questa base; per il novantanove per cento il numeratore raddoppia, e con esso i piatti.

## Il compromesso riflusso-piatti {#compromesso}

Una colonna si può progettare con molti piatti e poco riflusso, oppure con pochi piatti e molto riflusso, e i due parametri si scambiano.

Il riflusso è la frazione del distillato che viene rimandata in colonna invece di essere prelevata, e costa energia: ogni mole rimandata va rivaporizzata.

I piatti costano altezza e investimento, e lasciano intatto il bilancio energetico.

Per un impianto che lavora in continuo e per molti anni, conviene investire in piatti e risparmiare riflusso. Per un impianto che fa poche campagne all'anno, conviene il contrario.

Signe Dahlberg fa notare che su {{pianeta}} il calcolo pende sempre verso i piatti, perché l'energia è la risorsa scarsa e l'acciaio si produce in colonia.

## Domande {#esercizi}

::: esercizio I piatti necessari [medio]
Perché separare il 2-metilpentano dal 3-metilpentano richiede sessantacinque piatti e separarlo dall'esano solo ventidue?
>>> soluzione
Perché i punti di ebollizione differiscono di tre gradi nel primo caso e di nove nel secondo, e il numero di piatti necessari cresce al diminuire della differenza: un terzo della differenza, il triplo dei piatti.
:::

::: esercizio Il requisito che cade [medio]
Perché i riferimenti analitici puri si sono rivelati non necessari?
>>> soluzione
Perché la taratura del gascromatografo si può fare identificando i picchi con lo spettrometro di massa, che il laboratorio già possiede, invece di confrontare i tempi di ritenzione con composti puri.
:::

::: esercizio Separare o non produrre [avanzato]
Perché conviene cambiare la sintesi invece di migliorare la separazione, quando gli isomeri da separare sono troppo simili?
>>> soluzione
Perché il costo della separazione cresce senza limite quando la differenza si riduce, mentre una sintesi più selettiva produce meno isomeri a monte. Intervenire sulla reazione costa una volta sola, mentre la separazione si paga a ogni lotto.
:::

::: esercizio Il conto dei composti [medio]
Quanti composti contiene approssimativamente la frazione, e quanti picchi li rappresentano nel cromatogramma?
>>> soluzione
Circa cinquantacinque composti, fra alcani, alcheni e cicloalcani con cinque, sei, sette e otto atomi di carbonio; il cromatogramma ne risolve tredici picchi, alcuni dei quali contengono più composti sovrapposti.
:::

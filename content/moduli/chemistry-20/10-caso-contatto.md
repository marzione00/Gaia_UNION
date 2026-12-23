---
id: m10
titolo: L'impianto di contatto
sottotitolo: Quattro letti catalitici, tre raffreddamenti e una sottrazione
tipo: caso
livello: applica
minuti: 50
luogo: sito:miniera
concetti: processo di contatto; compromesso fra resa e velocità; reazione esotermica; sottrazione continua del prodotto; catalizzatore; variazione di pressione totale
fonti: W. Müller, H. Schlichting, Sulphuric Acid and Sulphur Trioxide, in Ullmann’s Encyclopedia of Industrial Chemistry, Wiley-VCH, 2012; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 15-7; M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998, voci «SO2» e «SO3»; Libro della galassia, capitolo «Perturbazioni dell’equilibrio», sezione «Il triossido di zolfo e l’acido solforico»
c-patm: pBar
---

## Perché l'acido solforico {#perche}

L'acido solforico è il reagente che la stazione consuma di più: serve all'estrazione dei metalli dalla miniera, alla preparazione dei fertilizzanti per le serre, al trattamento delle acque e alla produzione dell'acciaio con cui si costruiscono i reattori in pressione.

La materia prima è gratuita. L'atmosfera di {{pianeta}} contiene anidride solforosa in quantità, e l'impianto di Sunniva Krogh la estrae per assorbimento invece di bruciare zolfo come fa un impianto terrestre. Il primo stadio della catena industriale, su questo pianeta, è quindi già fatto.

Il passaggio difficile è il secondo:

$$2\,\mathrm{SO_2} + \mathrm{O_2} \rightleftharpoons 2\,\mathrm{SO_3}, \qquad \Delta H^\circ = -197{,}8 \ \text{kJ/mol} .$$

La reazione è fortemente esotermica e riduce il numero di moli gassose, quindi vorrebbe temperature basse e pressioni alte. È il caso di scuola del compromesso del modulo sulla temperatura.

## Il problema in numeri {#numeri}

La costante di equilibrio della reazione, scritta per comodità nella forma con mezza mole di ossigeno,

$$\mathrm{SO_2} + \tfrac{1}{2}\mathrm{O_2} \rightleftharpoons \mathrm{SO_3} ,$$

cala rapidamente con la temperatura.

| T (°C) | $K_p$ (bar^−1/2) | Conversione a 1 bar | Conversione a {{patm|1}} bar |
|---|---|---|---|
| 400 | 397 | 99,0 % | 99,8 % |
| 450 | 129 | 97,0 % | 99,5 % |
| 500 | 48,1 | 92,6 % | 98,8 % |
| 550 | 20,4 | 84,4 % | 97,2 % |
| 600 | 9,53 | 72,5 % | 94,2 % |

Le conversioni sono calcolate per una miscela con il dieci per cento di anidride solforosa e l'undici per cento di ossigeno, che è la composizione in ingresso dell'impianto.

La colonna di destra è il vantaggio del pianeta. A {{patm|1}} bar di pressione ambiente, usati senza alcuna compressione, la conversione di equilibrio a seicento gradi passa dal 72,5 al 94,2 per cento, perché la reazione riduce il numero di moli gassose.

La cinetica va nel verso opposto. Il catalizzatore in uso, pentossido di vanadio su supporto di silice, ha una temperatura di accensione di circa 410 gradi: sotto quel valore la massa fusa che costituisce la fase attiva solidifica e l'attività crolla. Sopra i 620 gradi il supporto degrada e il vanadio migra.

La finestra operativa è quindi fra 410 e 620 gradi, ed è stretta.

## Il calore liberato {#calore}

Il vincolo decisivo, su questo impianto, è il calore invece dell'equilibrio.

La miscela contiene il dieci per cento di anidride solforosa, e la conversione completa libera 98,9 kilojoule per mole di triossido formato, cioè 9,89 kilojoule per mole di miscela. Con una capacità termica media di 36 joule per mole e per kelvin, la conversione completa alzerebbe la temperatura di 275 gradi.

Partendo da 420 gradi, il letto raggiungerebbe quindi 695 gradi a conversione completa, e il catalizzatore cede a 620. Il primo letto va fermato prima.

Su un impianto terrestre a un bar il problema non si pone, perché l'equilibrio stesso ferma la reazione attorno al settanta per cento, cioè attorno ai 610 gradi. Qui, a {{patm|1}} bar, l'equilibrio consentirebbe l'ottantotto per cento, e il letto si surriscalderebbe prima di arrivarci.

La soluzione adottata è l'iniezione di gas freddo a metà del primo letto, che diluisce e raffredda insieme, fermando la conversione al sessantanove per cento con un'uscita a 610 gradi.

## La sequenza dei letti {#stadi}

| Stadio | T in (°C) | T out (°C) | Conversione cumulativa | Che cosa ferma lo stadio |
|---|---|---|---|---|
| letto 1 | 420 | 610 | 69,1 % | temperatura massima del catalizzatore |
| letto 2 | 440 | 520 | 98,3 % | equilibrio |
| letto 3 | 435 | 439 | 99,6 % | equilibrio |
| assorbimento | 180 | 180 | invariata | triossido rimosso |
| letto 4 | 425 | 425 | 99,999 % | equilibrio |

Fra un letto e il successivo il gas passa in uno scambiatore e viene raffreddato. La composizione resta quella, e la costante di equilibrio cresce: il quoziente diventa molto minore della costante, e la reazione riparte.

L'aumento di temperatura in ciascun letto cala, perché la reazione che resta da fare è sempre meno e con essa il calore liberato. Nel terzo letto l'aumento è di quattro gradi.

## Il doppio assorbimento {#assorbimento}

All'uscita del terzo letto il gas contiene ancora 380 parti per milione di anidride solforosa, che su una portata industriale è una quantità rilevante di emissioni.

La soluzione è la sottrazione del prodotto, cioè il principio del pianeta applicato nel modo più diretto. Fra il terzo e il quarto letto il gas viene raffreddato a 180 gradi e passa attraverso una torre dove il triossido viene assorbito in acido solforico concentrato, che lo trattiene formando oleum.

Tolto il prodotto, il quoziente crolla a zero, e il quarto letto riparte da un sistema lontanissimo dall'equilibrio. La frazione di anidride solforosa residua convertita nel quarto letto è del 99,7 per cento, e il gas che esce dall'impianto ne contiene circa una parte per milione.

Sunniva fa osservare che il guadagno dell'assorbimento intermedio, da 99,6 a 99,999 per cento, sembra irrisorio in conversione e divide le emissioni per trecentocinquanta. Quando il numero di interesse è la parte che resta invece della parte convertita, il confronto va fatto su quella.

## Che cosa cambia su questo pianeta {#cambia}

Tre differenze rispetto a un impianto terrestre, e il quaderno le riporta accanto allo schema.

La materia prima si estrae dall'aria invece che bruciando zolfo, il che elimina il forno di combustione e il suo consumo. L'estrazione costa energia per il soffiante, molto meno del forno.

Il raffreddamento fra gli stadi è il punto dolente. Un impianto terrestre usa il calore recuperato per produrre vapore e lo vende; qui il calore va smaltito verso un'atmosfera a {{Tc|1}} gradi, e l'impianto ha tre torri di raffreddamento ad aria che occupano più spazio dei reattori.

La pressione ambiente sposta l'equilibrio e sposta anche il collo di bottiglia. A {{patm|1}} bar la conversione di equilibrio è ovunque più alta che a un bar, e il primo letto smette di essere limitato dall'equilibrio per diventare limitato dalla temperatura massima del catalizzatore. L'impianto guadagna due letti su quattro rispetto allo schema terrestre, e in cambio deve iniettare gas freddo nel primo.

## Il bilancio {#bilancio}

L'impianto produce quattordici tonnellate di acido al giorno con un consumo di 310 kilowattora per tonnellata, di cui il trentadue per cento va al raffreddamento. L'impianto terrestre equivalente consuma 90 kilowattora per tonnellata ed esporta vapore.

Il confronto è sfavorevole e il bilancio della stazione resta a favore, perché il trasporto di una tonnellata di acido solforico dal pianeta più vicino costa l'equivalente di 4 200 kilowattora.

Il quaderno chiude con la nota di Sunniva: il processo di contatto è lo stesso ovunque, e le ragioni per cui conviene farlo in un posto invece che in un altro stanno fuori dalla chimica.

## Domande {#esercizi}

::: esercizio Il compromesso [base]
Perché l'ossidazione dell'anidride solforosa vorrebbe temperature basse, e perché l'impianto lavora a oltre 400 gradi?
>>> soluzione
Perché la reazione è esotermica, quindi la costante cresce abbassando la temperatura; l'impianto lavora caldo perché il catalizzatore di vanadio si disattiva sotto i 410 gradi.
:::

::: esercizio Il raffreddamento fra gli stadi [medio]
Che cosa cambia il raffreddamento fra un letto e il successivo, dato che la composizione resta la stessa?
>>> soluzione
Cambia la costante di equilibrio, che cresce abbassando la temperatura. Il quoziente resta quello, quindi diventa molto minore della costante e la reazione riparte.
:::

::: esercizio L'assorbimento intermedio [avanzato]
Perché togliere il triossido fra il terzo e il quarto letto porta la conversione finale a cinque nove?
>>> soluzione
Perché riduce il numeratore del quoziente, portandolo molto sotto la costante. Il quarto letto lavora quindi su un sistema lontano dall'equilibrio, e converte una frazione elevata dell'anidride solforosa residua.
:::

::: esercizio Il residuo invece della resa [medio]
Perché il passaggio da 99,6 a 99,999 per cento di conversione è importante, se la resa cresce di meno di mezzo punto?
>>> soluzione
Perché il residuo non convertito passa da 380 a circa una parte per milione, cioè si divide per trecentocinquanta. Quando il numero che conta è l'emissione, il confronto va fatto sulla frazione che resta invece che su quella convertita.
:::

---
id: m02
titolo: Quanto si sbaglia, e con quale probabilità
sottotitolo: Tassi di mutazione, regolarità di Drake e distribuzione di Poisson
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: tasso di mutazione; regolarità di Drake; distribuzione di Poisson; mutazione; duplicazione genica
fonti: J. W. Drake, PNAS 88, 7160 (1991); J. R. Morris et al., Biology: How Life Works, 2ª ed., §12.4; Libro della galassia, capitolo «Mutazioni e soglia d'errore», sezioni Quanto si sbaglia e La probabilità di un errore
c-gr: g/9.81
---

La base avanzata sul bordo del campo di pozzi conserva il secondo calcolatore del programma, e la parete della stanza di analisi porta la tavola dei tassi che Siv Hovland aggiorna a ogni misura.

## I tassi misurati {#tassi}

Il tasso di mutazione si esprime come numero di mutazioni per nucleotide, per replicazione oppure per generazione.

| Gruppo | Genoma | Tasso per nucleotide |
|---|---|---|
| virus a RNA | 10⁴ nucleotidi | 10⁻⁶-10⁻⁴ per replicazione |
| batteriofago con DNA | 4×10⁴ coppie | 7×10⁻⁸ |
| Escherichia coli | 4,6×10⁶ coppie | 2×10⁻¹⁰ per generazione |
| lievito | 1,2×10⁷ coppie | 2×10⁻¹⁰ |
| essere umano | 3,1×10⁹ coppie | 1,2×10⁻⁸ per generazione |

I virus a RNA stanno in cima perché le loro polimerasi mancano della correzione delle bozze.

L'ultima riga sembra contraddire la tendenza, e la spiegazione sta nell'unità: una generazione umana comprende molte divisioni cellulari nella linea germinale, quindi il tasso per generazione accumula gli errori di tutte.

| Grandezza per l'essere umano | Valore |
|---|---|
| mutazioni nuove per figlio | 60-70 |
| aumento con l'età paterna | circa 2 all'anno |
| divisioni nella linea germinale maschile a 30 anni | circa 400 |
| divisioni nella linea germinale femminile | circa 24 |

La seconda riga segue dalla terza e dalla quarta: la linea maschile continua a dividersi per tutta la vita adulta, quindi accumula errori.

## La regolarità di Drake {#drake}

Moltiplicando il tasso per nucleotide per la lunghezza del genoma si ottiene il numero di mutazioni per genoma per replicazione.

| Organismo | Tasso per nucleotide | Lunghezza | Mutazioni per genoma |
|---|---|---|---|
| batteriofago M13 | 7,2×10⁻⁷ | 6 400 | 0,0046 |
| batteriofago T2 | 2,7×10⁻⁸ | 1,7×10⁵ | 0,0046 |
| Escherichia coli | 5,4×10⁻¹⁰ | 4,6×10⁶ | 0,0025 |
| lievito | 2,2×10⁻¹⁰ | 1,2×10⁷ | 0,0026 |
| Neurospora | 7,2×10⁻¹¹ | 4,2×10⁷ | 0,0030 |

L'ultima colonna resta quasi costante mentre la terza varia di quattromila volte.

::: legge Regolarità di Drake
Nei microrganismi a DNA il numero di mutazioni per genoma per replicazione vale circa 0,003, indipendentemente dalla lunghezza del genoma. Nei virus a RNA vale fra 0,1 e 1.
:::

La regolarità implica che organismi con genomi più lunghi copino con precisione proporzionalmente maggiore, come se la selezione mantenesse costante il numero di errori per copia.

Il modulo sulla soglia d'errore spiega da dove venga quel limite.

## La probabilità di un errore {#probabilita}

Con un tasso per nucleotide $\mu$ e un tratto di $n$ nucleotidi, la probabilità che almeno una mutazione cada nel tratto vale

$$P = 1 - (1-\mu)^n$$

Quando $\mu$ è piccolo e il prodotto $n\mu$ resta dell'ordine dell'unità, conviene l'approssimazione

$$P \simeq 1 - \mathrm e^{-n\mu}$$

| n·μ | P esatta con μ = 10⁻⁴ | P approssimata |
|---|---|---|
| 0,01 | 0,00995 | 0,00995 |
| 0,1 | 0,0952 | 0,0952 |
| 0,5 | 0,3936 | 0,3935 |
| 1,0 | 0,6321 | 0,6321 |
| 2,0 | 0,8648 | 0,8647 |

Le due colonne coincidono alle cifre riportate, e l'approssimazione diventa imprecisa soltanto per tassi grandi.

Il numero di mutazioni in un tratto segue la distribuzione di Poisson con media $\lambda = n\mu$.

| Numero di mutazioni | Probabilità con λ = 0,5 | Con λ = 2 |
|---|---|---|
| 0 | 0,607 | 0,135 |
| 1 | 0,303 | 0,271 |
| 2 | 0,076 | 0,271 |
| 3 | 0,013 | 0,180 |
| 4 o più | 0,002 | 0,143 |

La prima riga contiene la grandezza che il modulo successivo usa: la probabilità che un genoma venga copiato senza alcuna mutazione.

## Perché la distribuzione è di Poisson {#perche}

Le tre condizioni che generano una distribuzione di Poisson sono tutte soddisfatte.

| Condizione | Verificata perché |
|---|---|
| eventi rari | il tasso per nucleotide è piccolissimo |
| eventi indipendenti | un errore in una posizione non influenza le altre |
| tasso costante lungo il tratto | approssimativamente vero |

La terza riga è la più debole: esistono posizioni più soggette a mutazione di altre, chiamate punti caldi, e in loro presenza la distribuzione ha una coda più lunga di quella di Poisson.

| Posizione | Tasso relativo |
|---|---|
| media del genoma | 1 |
| citosina metilata | 10-50 |
| sequenze ripetute brevi | 100-1 000 per inserzioni e delezioni |
| sequenza media senza caratteristiche | 0,5 |

La terza riga riguarda lo scivolamento della polimerasi su tratti ripetitivi, un meccanismo diverso dalla sostituzione e con tassi molto più alti.

Siv Hovland annota nel quaderno delle sostituzioni che ogni conteggio di mutanti va confrontato con l'attesa di Poisson prima di essere interpretato, perché uno scarto dalla distribuzione segnala un punto caldo oppure un errore di procedura, e distinguere i due casi richiede di ripetere la misura su un altro tratto.

## Come si misura un tasso {#misurare}

Il tasso di mutazione si deduce contando i mutanti che compaiono in una popolazione, invece di osservarlo direttamente.

| Metodo | Che cosa conta | Limite |
|---|---|---|
| conteggio dei mutanti resistenti | cellule che crescono su un terreno selettivo | copre solo le mutazioni che danno resistenza |
| accumulo per linee singole | differenze fra linee isolate per molte generazioni | lento, mesi di lavoro |
| sequenziamento diretto | tutte le mutazioni in un genoma | costoso, richiede alta copertura |
| reporter fluorescente | mutazioni in un gene marcatore | copre un solo gene |

La prima riga è il metodo classico e ha un problema statistico: il numero di mutanti in colture parallele varia enormemente, perché una mutazione avvenuta presto produce una discendenza numerosa.

| Coltura parallela | Mutanti contati |
|---|---|
| prima | 1 |
| seconda | 0 |
| terza | 4 |
| quarta | 0 |
| quinta | 182 |
| sesta | 2 |

La quinta riga esemplifica il fenomeno: una sola mutazione avvenuta nelle prime divisioni produce centinaia di discendenti mutanti, e la media su poche colture risulta dominata da quel singolo evento.

La conseguenza è che il tasso va stimato dalla frazione di colture senza alcun mutante invece che dalla media.

$$P_0 = \mathrm e^{-m} \quad \Longrightarrow \quad m = -\ln P_0$$

dove $m$ è il numero atteso di eventi mutazionali per coltura.

| Colture senza mutanti | Frazione | m stimato |
|---|---|---|
| 2 su 6 | 0,33 | 1,10 |
| 10 su 20 | 0,50 | 0,69 |
| 3 su 20 | 0,15 | 1,90 |
| 1 su 50 | 0,02 | 3,91 |

Il metodo richiede molte colture parallele, e il programma ne usa quaranta per ogni misura.

Siv Hovland annota che il conteggio dei soli zeri scarta gran parte dei dati e produce comunque la stima migliore, perché il numero di mutanti in una coltura dipende dal momento in cui la mutazione è avvenuta, mentre la presenza di almeno un mutante dipende soltanto dal fatto che sia avvenuta.

## Dal conteggio al tasso per nucleotide {#conversione}

La stima del numero di eventi per coltura va convertita in un tasso per nucleotide, e la conversione richiede tre grandezze.

| Grandezza | Simbolo | Come si ottiene |
|---|---|---|
| eventi mutazionali per coltura | m | dalla frazione di colture senza mutanti |
| cellule finali per coltura | N | conteggio diretto |
| nucleotidi del gene marcatore | n | dalla sequenza |

Il tasso per nucleotide per generazione vale

$$\mu = \frac{m}{N\,n}$$

perché il numero di divisioni in una coltura che cresce fino a $N$ cellule partendo da poche vale approssimativamente $N$.

| Misura del programma | Valore |
|---|---|
| colture parallele | 40 |
| colture senza mutanti | 6 |
| m stimato | 1,90 |
| cellule finali per coltura | 2,0×10⁸ |
| nucleotidi del marcatore | 1 350 |
| tasso ricavato | 7,0×10⁻¹² |

L'ultimo valore è più basso di quello atteso per un batterio, e la ragione è nota: il marcatore rileva soltanto le mutazioni che inattivano il gene, cioè una frazione di tutte quelle possibili.

| Tipo di mutazione nel marcatore | Rilevata |
|---|---|
| nonsenso | sì |
| di senso alterato in posizione critica | sì |
| di senso alterato altrove | no |
| sinonima | no |
| con spostamento della cornice | sì |

La correzione si stima dalla frazione di mutazioni inattivanti, misurata sequenziando i mutanti ottenuti.

| Grandezza | Valore |
|---|---|
| mutanti sequenziati | 112 |
| mutazioni inattivanti fra tutte le possibili | 28 % |
| tasso corretto | 2,5×10⁻¹¹ |

Il valore corretto resta inferiore a quello della letteratura, e il quaderno delle sostituzioni attribuisce la differenza alle condizioni di coltura, più fredde di quelle standard perché la colonia lavora a venticinque gradi.

Il quaderno delle sostituzioni riporta accanto a ogni misura le condizioni di coltura, perché un tasso misurato a venticinque gradi e uno misurato a trentasette restano incomparabili. La velocità di replicazione cambia, e con essa il tempo disponibile alla riparazione prima del passaggio della forcella successiva. Il programma conserva la temperatura più bassa per ragioni logistiche e riporta sempre il valore accanto al dato.

Una seconda cautela riguarda il confronto fra marcatori diversi. Un gene lungo offre più posizioni in cui una mutazione lo inattiva, quindi produce più mutanti a parità di tasso, e un gene la cui proteina tollera molte sostituzioni ne produce meno. Il programma usa lo stesso marcatore in tutte le misure proprio per rendere i valori confrontabili fra loro, accettando che il valore assoluto resti meno affidabile del rapporto fra due misure.

## Domande {#esercizi}

::: esercizio La probabilità su mille basi [base]
Con μ = 10⁻⁴ per nucleotide, quale probabilità che un tratto di 1 000 basi subisca almeno una mutazione?
>>> soluzione
$P = 1 - 0{,}9999^{1000} \simeq 1 - \mathrm e^{-0{,}1} = 0{,}095$, cioè circa il dieci per cento.
:::

::: esercizio Le mutazioni per figlio [medio]
Con un tasso di 1,2×10⁻⁸ per nucleotide e 3,1×10⁹ coppie per corredo, quante mutazioni nuove in un figlio?
>>> soluzione
$1{,}2\times10^{-8} \times 2 \times 3{,}1\times10^{9} \simeq 74$, contando entrambi i corredi.
:::

::: esercizio La regolarità di Drake [avanzato]
Perché un numero costante di mutazioni per genoma implica che i genomi lunghi siano copiati meglio?
>>> soluzione
Perché il numero per genoma vale il tasso per nucleotide moltiplicato per la lunghezza, quindi mantenerlo costante mentre la lunghezza cresce richiede che il tasso diminuisca nella stessa proporzione. Un genoma mille volte più lungo deve essere copiato con un tasso mille volte minore.
:::

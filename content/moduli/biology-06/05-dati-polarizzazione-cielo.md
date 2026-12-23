---
id: m05
titolo: La polarizzazione circolare del cielo
sottotitolo: Trentadue direzioni misurate dall'osservatorio e che cosa dicono
tipo: dati
livello: applica
minuti: 45
luogo: sito:osservatorio
concetti: luce polarizzata circolarmente; chiralità; eccesso enantiomerico
fonti: J. Bailey et al., Science 281, 672 (1998); A. M. Shaw, Astrochemistry, §8.6; Libro della galassia, capitolo «Chiralità e omochiralità», sezione Da dove viene la prima asimmetria
c-gr: g/9.81
c-fluxp: 100*flux
---

L'osservatorio di {{pianeta}} ha un solo strumento dedicato: un polarimetro circolare che misura, per ciascuna direzione del cielo, quanta della luce ricevuta sia polarizzata circolarmente e in quale verso.

La misura è possibile grazie all'assenza di atmosfera. La diffusione nell'aria altera la polarizzazione prima che arrivi a terra, e qui quella diffusione manca.

## La grandezza misurata {#grandezza}

Si chiama grado di polarizzazione circolare, e si definisce come

$$V = \frac{I_{\text{d}} - I_{\text{s}}}{I_{\text{d}} + I_{\text{s}}} ,$$

dove $I_d$ e $I_s$ sono le intensità delle due componenti circolari, destrorsa e sinistrorsa.

Il valore sta fra meno uno e più uno, vale zero per luce non polarizzata circolarmente, e il segno dice quale verso prevale.

Per confronto, la luce solare diretta ha un grado di polarizzazione circolare inferiore a $10^{-4}$, e la nebulosa di Orione raggiunge il 17 per cento nell'infrarosso vicino.

## Le trentadue direzioni {#direzioni}

La tabella riporta i valori misurati in otto delle trentadue direzioni, scelte perché coprono i casi interessanti.

| Direzione | Oggetto | V (%) | Incertezza (%) |
|---|---|---|---|
| 1 | la stella {{stella}} | +0,02 | 0,01 |
| 7 | nube molecolare vicina, bordo | +4,8 | 0,3 |
| 11 | stessa nube, centro | +0,6 | 0,3 |
| 14 | stessa nube, bordo opposto | −4,2 | 0,3 |
| 18 | regione di formazione stellare lontana | +2,1 | 0,4 |
| 23 | cielo vuoto | +0,01 | 0,02 |
| 27 | disco di detriti di una stella vicina | +1,4 | 0,2 |
| 31 | ammasso aperto | −0,3 | 0,2 |

Le righe 7, 11 e 14 sono il risultato più importante: la stessa nube mostra polarizzazione di segno opposto ai due bordi e quasi nulla al centro.

Questa struttura è esattamente quella che la diffusione su grani allineati prevede, perché il segno dipende dall'angolo fra la direzione di osservazione, la sorgente e l'orientamento dei grani.

## Che cosa la struttura implica {#implica}

Una regione dove si formano stelle riceve quindi luce polarizzata circolarmente di un verso in alcune zone e dell'altro verso altrove.

Il ghiaccio che circonda i grani di polvere in quelle zone subisce una fotolisi leggermente asimmetrica, e l'eccesso che ne risulta dipende dal verso locale.

Il conto dell'eccesso prodotto si fa con l'anisotropia di dissociazione $g$, che misura la differenza relativa fra le sezioni d'urto per le due componenti circolari. Per gli amminoacidi vale fra $10^{-3}$ e $10^{-2}$.

L'eccesso prodotto quando una frazione $f$ della sostanza è stata distrutta vale approssimativamente

$$ee \approx -\frac{g \, V}{2} \ln(1-f) .$$

Con $g = 5\times10^{-3}$, $V = 0{,}048$ e una distruzione del novanta per cento, cioè $\ln(0{,}10) = -2{,}30$:

$$ee \approx \frac{5\times10^{-3} \times 0{,}048}{2} \times 2{,}30 = 2{,}8\times10^{-4} ,$$

cioè lo 0,028 per cento.

L'eccesso prodotto dalla sola fotolisi è quindi piccolissimo, e questo è il risultato che la tabella serve a stabilire.

## Il confronto con i ghiacci locali {#confronto}

Il laboratorio misura l'eccesso dell'isovalina nei ghiacci raccolti sulla superficie, e la tabella seguente confronta le due serie.

| Sito | Esposizione | ee isovalina (%) |
|---|---|---|
| cratere in ombra permanente | nessuna | 0,4 ± 0,2 |
| fondo di valle, ombra stagionale | parziale | 1,1 ± 0,3 |
| piana esposta, superficie | continua | 2,7 ± 0,3 |
| piana esposta, 40 cm di profondità | schermata | 0,6 ± 0,2 |

La quarta riga è il controllo che rende credibili le altre tre: a quaranta centimetri di profondità, dove la luce non arriva, l'eccesso torna al valore dei crateri in ombra.

La correlazione fra esposizione ed eccesso è quindi reale.

## Il problema che resta {#problema}

Il conto della sezione precedente prevede uno 0,028 per cento, la misura dà 2,7 per cento: un fattore cento di differenza.

Tre spiegazioni sono in discussione nella colonia.

**La prima** attribuisce la differenza a un'anisotropia di dissociazione maggiore di quella assunta, possibile se la molecola misurata è particolarmente sensibile.

**La seconda** invoca un'amplificazione successiva, per esempio la sublimazione e ricondensazione ripetuta del ghiaccio, che concentra il soluto e può favorire la cristallizzazione di una forma.

**La terza** mette in dubbio la misura, e propone che la cromatografia stia introducendo un'asimmetria che cresce con la quantità di materiale organico nel campione, maggiore nei ghiacci esposti.

Ingrid Halvorsen sostiene la seconda, Ferreira la terza, e il registro annota che la questione si decide misurando l'eccesso di una molecola di controllo che la fotolisi non tocca.

## Come lo strumento misura il verso {#verso}

Separare le due componenti circolari richiede un elemento ottico che le tratti in modo diverso, e la soluzione standard combina una lamina a quarto d'onda con un polarizzatore lineare.

La lamina trasforma luce polarizzata circolarmente in luce polarizzata linearmente, con il piano che dipende dal verso: una componente esce verticale, l'altra orizzontale.

Il polarizzatore successivo seleziona uno dei due piani, quindi misura una componente per volta.

| Posizione della lamina | Componente trasmessa |
|---|---|
| asse veloce a +45° | destrorsa |
| asse veloce a −45° | sinistrorsa |

Lo strumento alterna le due posizioni a venti hertz, e un amplificatore sincrono estrae la differenza fra i due segnali.

La modulazione è ciò che rende possibile misurare differenze di una parte su diecimila: la grandezza cercata diventa un segnale alternato a frequenza nota, mentre le derive dello strumento e della sorgente restano continue e vengono respinte.

Il limite della tecnica viene dalla lamina, che è perfetta a una sola lunghezza d'onda. Fuori da quella si introduce una componente spuria, e la correzione si fa misurando una sorgente di polarizzazione nulla nota.

L'osservatorio usa come riferimento la stella {{stella}} stessa, la cui polarizzazione circolare vale più 0,02 per cento, cioè vicino alla soglia dello strumento.

## La media pesata sul cielo {#media}

La grandezza che interessa all'astrobiologia è la polarizzazione della luce che effettivamente cade sulla superficie, invece di quella di una singola direzione.

Il calcolo pesa ciascuna direzione per la luminosità della sorgente e per l'angolo solido:

$$\bar{V} = \frac{\sum_i V_i \, L_i \, \Omega_i}{\sum_i L_i \, \Omega_i} .$$

Il contributo della stella domina il denominatore, perché la sua luminosità supera di molti ordini di grandezza quella di qualunque sorgente del cielo notturno.

| Contributo | Peso relativo | V (%) |
|---|---|---|
| stella {{stella}} | 0,9994 | +0,02 |
| nube molecolare vicina | 4,1×10⁻⁴ | +4,8 e −4,2 secondo il bordo |
| regioni di formazione stellare | 1,2×10⁻⁴ | +2,1 |
| resto del cielo | 6×10⁻⁵ | variabile |

Con questi pesi la media risulta dominata dalla stella, quindi vale circa più 0,02 per cento.

Il valore di più 0,6 per cento che la relazione annuale riporta si riferisce invece alla sola luce ultravioletta, dove la stella contribuisce molto meno perché una nana rossa emette poco sotto i trecento nanometri, mentre le sorgenti calde del cielo emettono di più.

La distinzione è essenziale, perché la fotolisi degli amminoacidi avviene nell'ultravioletto, quindi è la media ultravioletta a contare.

Questo è anche il motivo per cui un pianeta attorno a una nana rossa è un buon banco di prova: la sua stella illumina poco nell'ultravioletto, quindi il contributo del cielo diventa relativamente importante.

## Domande {#esercizi}

::: esercizio Leggere il segno [base]
Che cosa significa un valore di V negativo, e che cosa un valore nullo?
>>> soluzione
Negativo significa che prevale la componente polarizzata circolarmente in senso sinistrorso. Nullo significa che le due componenti arrivano in quantità uguale, quindi la luce non è polarizzata circolarmente.
:::

::: esercizio L'eccesso dalla fotolisi [medio]
Ripetere il conto dell'eccesso con $g = 10^{-2}$ e una distruzione del 99 per cento, lasciando $V = 0{,}048$.
>>> soluzione
$\ln(0{,}01) = -4{,}61$, quindi $ee \approx (10^{-2} \times 0{,}048/2) \times 4{,}61 = 1{,}1\times10^{-3}$, cioè lo 0,11 per cento. Anche con i valori più favorevoli l'eccesso resta sotto un quarto di punto percentuale, mentre distruggere il 99 per cento della sostanza ne lascia pochissima.
:::

::: esercizio Il controllo a quaranta centimetri [avanzato]
Che cosa dimostra il campione prelevato a quaranta centimetri di profondità nella piana esposta, e quale obiezione resta aperta?
>>> soluzione
Dimostra che l'eccesso alto si trova solo dove la luce arriva, quindi che la causa è legata all'esposizione invece che alla composizione del sito. L'obiezione aperta riguarda la terza ipotesi del modulo: se la cromatografia introducesse un'asimmetria dipendente dalla quantità di organico, e se il ghiaccio superficiale ne contenesse di più perché l'esposizione ne modifica la composizione, la correlazione resterebbe spiegata senza chiamare in causa la polarizzazione.
:::

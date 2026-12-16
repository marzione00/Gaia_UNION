---
id: m12
titolo: Quanto conviene comprimere
sottotitolo: Una stima del guadagno e del costo, e il punto in cui si incontrano
tipo: stima
livello: applica
minuti: 40
luogo: raro:camini
concetti: variazione di pressione totale; condizioni di lavoro; costante in pressione; compromesso fra resa e velocità; processo Haber-Bosch
fonti: M. Appl, Ammonia, Wiley-VCH, 1999, capitolo 3; O. Levenspiel, Chemical Reaction Engineering, 3ª edizione, Wiley, 1999, capitolo 5; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 2D; Libro della galassia, capitolo «Perturbazioni dell’equilibrio», sezione «Comprimere ed espandere»
c-patm: pBar
---

## La domanda {#domanda}

Mateo Arrieta deve decidere se portare il reattore dell'ammoniaca da centoventi a centottanta bar. La decisione richiede due numeri: quanto si guadagna in resa e quanto costa in energia e in acciaio.

La stima si fa in mezza pagina, e il modulo la svolge per intero perché è il modello di tutte le decisioni di questo genere.

## Il guadagno in resa {#guadagno}

Dalla tabella del capitolo sulla pressione, a 450 gradi la frazione di ammoniaca all'equilibrio vale il 20,0 per cento a centoventi bar e il 25,8 per cento a centottanta.

Il guadagno di 5,8 punti si traduce in produzione in modo meno diretto, perché l'impianto ricicla. Con il riciclo, ciò che conta è il numero di passaggi necessari per convertire una data quantità di gas fresco, e quel numero è inversamente proporzionale alla conversione per passaggio.

Passando da 20,0 a 25,8 per cento, i passaggi necessari calano nel rapporto 20,0 su 25,8, cioè del ventidue per cento. A parità di capacità del compressore di riciclo, la produzione di ammoniaca cresce quindi del ventinove per cento.

## Il costo in energia {#energia}

Il lavoro di compressione isoterma vale

$$W = nRT\ln\frac{p_2}{p_1} ,$$

e per il gas fresco il rapporto passa da $120/{{patm|1}}$ a $180/{{patm|1}}$, cioè da 2,72 a 4,08. Il logaritmo passa da 1,00 a 1,41, quindi il lavoro di compressione del gas fresco cresce del quarantuno per cento.

Il gas di riciclo, che circola a pressione quasi costante, richiede soltanto di vincere le perdite di carico, e il suo consumo cresce in proporzione alla portata volumetrica, che a pressione maggiore è minore. Il consumo del compressore di riciclo cala quindi del trenta per cento circa.

Il bilancio complessivo, calcolato sull'impianto, dà un aumento del consumo energetico del nove per cento a fronte di un aumento della produzione del ventinove. Il consumo specifico per tonnellata di ammoniaca migliora del sedici per cento.

## Il costo in acciaio {#acciaio}

Lo spessore della parete di un recipiente cilindrico sotto pressione cresce in proporzione alla pressione, secondo la formula di Mariotte:

$$t = \frac{p\,r}{\sigma} ,$$

dove $r$ è il raggio interno e $\sigma$ la tensione ammissibile del materiale alla temperatura di esercizio.

Per il reattore della stazione, con raggio interno di 0,60 metri e un acciaio con tensione ammissibile di 80 megapascal a 450 gradi, lo spessore a centoventi bar vale $1{,}2\times10^7 \times 0{,}60/8{,}0\times10^7 = 0{,}090$ metri, cioè nove centimetri. A centottanta bar diventa 13,5 centimetri.

La massa del guscio cresce in proporzione allo spessore, quindi del cinquanta per cento. Per un reattore da tre metri di lunghezza utile, la massa passa da 9,8 a 14,8 tonnellate, e le cinque tonnellate in più di acciaio speciale richiedono quattro mesi di produzione dell'impianto siderurgico della stazione.

## Il punto di incontro {#incontro}

Il conto finale confronta il valore della produzione aggiuntiva con il costo dell'investimento, espressi nell'unità che la stazione usa per queste decisioni, cioè i kilowattora equivalenti.

La produzione aggiuntiva vale 2,2 tonnellate di ammoniaca al giorno. Attribuendo a ciascuna tonnellata il valore del trasporto evitato, cioè 4 200 kilowattora, si ottengono 9 200 kilowattora al giorno.

L'investimento costa 5 tonnellate di acciaio speciale a 2 100 kilowattora per tonnellata, cioè 10 500 kilowattora, più la lavorazione, stimata in 6 000: in tutto 16 500.

Il tempo di recupero è quindi di 16 500 diviso 9 200, cioè meno di due giorni di produzione aggiuntiva.

## Il controllo che cambia la risposta {#controllo}

Un risultato così favorevole richiede un controllo, e il controllo trova due difetti.

Il primo riguarda il valore attribuito al prodotto. Il trasporto evitato vale soltanto per la quota di ammoniaca effettivamente esportata, e i tre pianeti riforniti ne assorbono una quantità fissa, già coperta. La produzione aggiuntiva, oltre quella quota, vale quanto il suo uso locale nelle serre, cioè un decimo: 920 kilowattora al giorno invece di 9 200.

Il secondo riguarda il costo dell'acciaio. Le cinque tonnellate richieste non si comprano, si producono, e impegnano l'impianto siderurgico della stazione per quattro mesi. In quei quattro mesi l'impianto non produce i due recipienti che l'impianto di contatto ha in programma, e il loro rinvio ha un costo che il conto energetico non vede.

Rifatto il bilancio con il valore corretto del prodotto, il recupero energetico richiede diciotto giorni, che resta favorevole. La decisione, però, si sposta su un terreno diverso: la domanda non è più se convenga comprimere, è se i quattro mesi di siderurgia convengano qui o all'impianto di contatto.

La riunione decise per il rinvio. Il reattore a centottanta bar è in programma per l'anno successivo, dopo i recipienti dell'acido.

## La lezione {#lezione}

Il quaderno riporta l'episodio come esempio di stima in cui i numeri tecnici erano giusti e la decisione stava altrove.

I guadagni in resa, i costi in energia e gli spessori delle pareti erano calcolati correttamente. Il valore attribuito al prodotto aggiuntivo era sbagliato, perché assumeva una domanda illimitata, e il costo vero era una capacità produttiva contesa fra due reparti, che nessuna formula contiene.

Mateo fa notare ai tecnici che la parte chimica di queste decisioni si verifica con le tabelle, la parte economica con qualcuno che conosca la domanda, e la parte residua in riunione. L'errore sta quasi sempre dopo la prima.

## Domande {#esercizi}

::: esercizio Il guadagno in passaggi [medio]
Se la conversione per passaggio sale dal 20,0 al 25,8 per cento, di quanto cala il numero di passaggi necessari?
>>> soluzione
Del rapporto fra le due conversioni: $1 - 20{,}0/25{,}8 = 0{,}225$, cioè del ventidue per cento. A parità di capacità di riciclo la produzione cresce del ventinove per cento.
:::

::: esercizio Lo spessore della parete [medio]
Con raggio interno 0,60 metri e tensione ammissibile 80 megapascal, calcola lo spessore richiesto a 180 bar.
>>> soluzione
$t = p r/\sigma = 1{,}8\times10^7 \times 0{,}60/8{,}0\times10^7 = 0{,}135$ metri, cioè 13,5 centimetri.
:::

::: esercizio Il numero sbagliato [avanzato]
Nell'episodio, quale numero era errato e come si sarebbe scoperto prima?
>>> soluzione
Il valore attribuito all'ammoniaca aggiuntiva, calcolato sul trasporto evitato come se tutta la produzione fosse esportabile. Si sarebbe scoperto chiedendo ai pianeti riforniti quale quantità assorbono, cioè verificando la domanda prima di calcolare il ricavo.
:::

::: esercizio Il consumo specifico [avanzato]
Con un aumento del consumo del nove per cento e della produzione del ventinove, di quanto migliora il consumo per tonnellata?
>>> soluzione
Il rapporto diventa $1{,}09/1{,}29 = 0{,}845$, cioè il consumo specifico cala del sedici per cento.
:::

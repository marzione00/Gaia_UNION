---
id: m07
titolo: Il segno invertito
sottotitolo: Un errore sul verso della corrente, e come si riconosce
tipo: errore
livello: applica
minuti: 40
luogo: sito:serre
concetti: anodo; catodo; forza elettromotrice; elettrolisi; cella galvanica; corrosione
fonti: R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 20-2 e 20-8; A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2ª edizione, Wiley, 2001, capitolo 1; D. A. Jones, Principles and Prevention of Corrosion, 2ª edizione, Prentice Hall, 1996, capitolo 4; Libro della galassia, capitolo «Ossidazione, riduzione ed elettrochimica», sezione «Errori frequenti»
---

## L'episodio {#episodio}

Il quaderno degli elettrodi riporta l'episodio alla pagina trentuno, con la firma di Ivan Horvat e la data del quarto anno.

Le serre di {{colonia}} hanno un impianto di protezione catodica a corrente impressa sulle tubazioni di irrigazione interrate, installato dopo che due tratti erano stati perforati dalla corrosione.

L'impianto fu montato da una squadra che aveva fatto lo stesso lavoro sulle condotte principali, con lo stesso schema. Dopo un anno terrestre, il tratto protetto mostrava perforazioni in sei punti della parete da 2,8 millimetri, cioè una velocità di corrosione di 2 800 micrometri all'anno, più di venti volte quella del tratto A, senza protezione.

## Che cosa era successo {#successo}

La diagnosi richiese dieci minuti e un multimetro.

L'alimentatore era stato collegato al contrario: il polo positivo alla tubazione e il negativo all'anodo interrato. In quella configurazione la tubazione è l'anodo del sistema, cioè la sede dell'ossidazione, e la corrente imposta accelera la sua dissoluzione invece di impedirla.

Il conto quantitativo lo conferma. Con una corrente di 1,8 ampere distribuita su un tratto di quattrocento metri di tubo da due pollici, la perdita di ferro vale

$$m = \frac{I\,t\,M}{nF} = \frac{1{,}8 \times 3{,}156\times10^{7} \times 55{,}85}{2 \times 96\,485} = 16\,440 \ \text{g all'anno} ,$$

cioè 16,4 chilogrammi di ferro all'anno. Distribuiti uniformemente sulla superficie del tratto, che vale 64 metri quadrati, sarebbero 33 micrometri all'anno; concentrati nei punti dove la corrente esce preferenzialmente, danno le velocità misurate.

L'impianto, progettato per proteggere, aveva funzionato come una cella elettrolitica che scioglieva la tubazione.

## Perché l'errore è possibile {#possibile}

Il quaderno dedica una pagina alla ragione per cui questo errore si commette, perché è istruttiva.

La difficoltà sta nel fatto che i nomi degli elettrodi e i segni dei poli non si corrispondono nello stesso modo in una pila e in una cella elettrolitica.

| | Pila | Cella elettrolitica |
|---|---|---|
| Anodo | ossidazione, polo negativo | ossidazione, polo positivo |
| Catodo | riduzione, polo positivo | riduzione, polo negativo |

In ogni riga la reazione è costante: anodo è sempre dove si ossida. Il segno cambia, perché in una pila gli elettroni sono prodotti dalla reazione e in una cella elettrolitica sono imposti dall'esterno.

Per la protezione catodica, la struttura da proteggere deve essere il catodo, quindi va collegata al polo negativo dell'alimentatore. Il nome stesso lo dice, e la squadra aveva montato il contrario.

## La regola che il quaderno prescrive {#regola}

Dopo l'episodio, la procedura di collaudo di ogni impianto di protezione catodica richiede tre verifiche prima della messa in esercizio.

**La verifica del collegamento**, con il multimetro in tensione continua fra la struttura e l'anodo: la struttura deve risultare negativa rispetto all'anodo.

**La verifica del potenziale**, con l'elettrodo di riferimento interrato: il potenziale della struttura deve scendere, rispetto al valore a impianto spento, invece di salire.

**La verifica dopo ventiquattro ore**, perché il potenziale si stabilizza lentamente e una lettura immediata può ingannare.

La seconda verifica è quella decisiva, perché non dipende dalle convenzioni sui nomi. Se il potenziale scende, la protezione funziona; se sale, l'impianto sta corrodendo la struttura.

Ivan fa notare ai tecnici nuovi che la seconda verifica richiede trenta secondi e avrebbe risparmiato quattrocento metri di tubazione.

## La forma generale dell'errore {#forma}

L'errore ha una forma che il quaderno enuncia così: fidarsi di un nome invece di una misura.

La parola «catodica» nella protezione catodica dice esattamente che cosa fare, e chi la legge senza ricordare che cosa significhi catodo può montare l'impianto al contrario. Il nome è corretto, e resta inutile per chi non lo capisce.

La stessa forma si presenta altrove nel capitolo. L'ossidante è la specie che si riduce, e chiamarla ossidante induce a pensare il contrario. L'anodo di una pila è negativo e quello di una cella elettrolitica positivo, e chi ricorda il segno invece della definizione sbaglia uno dei due casi.

Il rimedio è sempre lo stesso: tornare alla definizione, che è una sola e vale ovunque, invece che alla conseguenza, che cambia da caso a caso.

## Domande {#esercizi}

::: esercizio Il collegamento giusto [base]
A quale polo dell'alimentatore va collegata una struttura da proteggere catodicamente, e perché?
>>> soluzione
Al polo negativo, perché la struttura deve essere il catodo, cioè la sede della riduzione. In una cella elettrolitica il catodo è collegato al polo negativo.
:::

::: esercizio La verifica decisiva [medio]
Perché la verifica del potenziale è più affidabile di quella del collegamento?
>>> soluzione
Perché misura l'effetto invece della configurazione, quindi resta indipendente dalle convenzioni sui nomi e dalla correttezza dello schema. Se il potenziale della struttura scende rispetto al valore a impianto spento, la protezione funziona.
:::

::: esercizio Il nome che inganna [medio]
Quale altra coppia di termini del capitolo presenta la stessa difficoltà di «protezione catodica»?
>>> soluzione
Ossidante e riducente: l'ossidante è la specie che si riduce, e il riducente quella che si ossida. I nomi descrivono l'effetto sull'altra specie invece del destino proprio.
:::

::: esercizio Il conto della perdita [avanzato]
Con una corrente di 1,8 ampere che scioglie ferro bivalente, quanti chilogrammi si perdono in un anno terrestre?
>>> soluzione
$m = I\,t\,M/(nF) = 1{,}8 \times 3{,}156\times10^{7} \times 55{,}85/(2 \times 96\,485) = 1{,}64\times10^{4}$ grammi, cioè 16,4 chilogrammi.
:::

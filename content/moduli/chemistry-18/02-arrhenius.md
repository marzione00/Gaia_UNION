---
id: m02
titolo: L'equazione che lega velocità e temperatura
sottotitolo: L'equazione di Arrhenius con il suo fattore preesponenziale e la sua energia di attivazione, il grafico che la rende una retta, la formula a due temperature che si usa ogni giorno e la regola dei dieci gradi, nella stazione di ricerca di {{pianeta}}
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: equazione di Arrhenius; fattore preesponenziale; energia di attivazione; grafico di Arrhenius; confronto fra due temperature; regola dei dieci gradi; distribuzione delle energie molecolari
fonti: S. Arrhenius, Über die Reaktionsgeschwindigkeit bei der Inversion von Rohrzucker durch Säuren, Zeitschrift für physikalische Chemie 4 (1889) 226-248; K. J. Laidler, The development of the Arrhenius equation, Journal of Chemical Education 61 (1984) 494-498; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17D; Libro della galassia, capitolo «Temperatura e attivazione», sezioni «L'equazione di Arrhenius», «Il grafico di Arrhenius» e «Confrontare due temperature»
---
## Il banco termostatato {#banco}

La stazione di ricerca di {{pianeta}}, a due ore di rover dalla colonia, ha cinque bagni termostatati in fila, ciascuno regolato a una temperatura diversa. Olof Lindén ci porta la classe di Ingvild Rasch e indica i cinque coperchi: «Qui dentro c'è la stessa reazione cinque volte. Alla fine della mattina avremo un numero che vale per tutte le temperature, anche per quelle che non abbiamo provato.»

## L'equazione {#equazione}

La dipendenza della costante di velocità dalla temperatura è descritta dall'equazione che Svante Arrhenius propose nel 1889:

$$k = A\,e^{-E_a/RT} .$$

Il fattore esponenziale è quello del capitolo precedente: la frazione di molecole che superano la barriera. Il fattore $A$, chiamato fattore preesponenziale o fattore di frequenza, raccoglie tutto il resto, cioè quanti urti avvengono per secondo e quale frazione ha l'orientamento giusto. Ha le stesse unità della costante di velocità, e per le reazioni in soluzione vale tipicamente fra $10^{10}$ e $10^{13}$.

Dei due fattori, l'esponenziale è quello che cambia tanto con la temperatura; $A$ dipende dalla temperatura in modo debole, e nell'intervallo di una misura ordinaria si tratta come costante.

## Il grafico di Arrhenius {#grafico}

Prendendo il logaritmo naturale dei due membri si ottiene

$$\ln k = \ln A - \frac{E_a}{R}\cdot\frac{1}{T} ,$$

che è l'equazione di una retta, se si riportano $\ln k$ in ordinata e $1/T$, con $T$ in kelvin, in ascissa. La pendenza vale $-E_a/R$ e l'intercetta $\ln A$.

Olof mostra i dati raccolti sul banco, cinque temperature per la stessa reazione.

| $T$ (K) | $k$ (L mol⁻¹ s⁻¹) | $1/T$ (10⁻³ K⁻¹) | $\ln k$ |
|---|---|---|---|
| 273 | 0,343 | 3,663 | −1,071 |
| 293 | 2,21 | 3,413 | 0,793 |
| 313 | 11,2 | 3,195 | 2,419 |
| 333 | 47,0 | 3,003 | 3,850 |
| 353 | 167 | 2,833 | 5,119 |

I cinque punti stanno su una retta. La pendenza, calcolata fra il primo e l'ultimo punto, vale

$$\frac{5{,}119 - (-1{,}071)}{(2{,}833 - 3{,}663)\times 10^{-3}} = -7457\ \text{K},$$

e quindi $E_a = 7457 \times 8{,}314 = 62\,000$ joule per mole, cioè 62 kilojoule per mole. L'intercetta dà $\ln A = 26{,}2$, cioè $A = 2{,}4 \times 10^{11}$ litri per mole al secondo.

## Perché il grafico è utile {#utile}

Il grafico ha tre pregi che Olof elenca.

Usa tutti i punti, e quindi una misura un poco sbagliata pesa meno; la pendenza si ricava con una regressione invece che da due soli valori.

Mostra subito un'anomalia. Se i punti si curvano, l'energia di attivazione apparente cambia con la temperatura, e questo indica un meccanismo che cambia, un controllo diffusivo, o una reazione in competizione.

Permette di prevedere la costante a temperature non misurate, purché dentro l'intervallo, o appena fuori. Alla temperatura della superficie di {{pianeta}}, 260 kelvin, la retta prevede $\ln k = -2{,}48$, cioè $k = 0{,}085$ litri per mole al secondo, ventisei volte meno che a venti gradi.

## La formula a due temperature {#due}

Quando bastano due punti, o quando si conosce l'energia di attivazione e si vuole la costante a un'altra temperatura, si usa la forma che si ottiene sottraendo l'equazione a una temperatura da quella all'altra:

$$\ln\frac{k_2}{k_1} = -\frac{E_a}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) .$$

Il fattore $A$ è sparito, ed è il motivo per cui questa forma si usa più dell'altra: $A$ è difficile da misurare con precisione e quasi mai serve.

Con i dati del banco, fra 293 e 313 kelvin: $\ln(k_2/k_1) = (62\,000/8{,}314)(1/293 - 1/313) = 1{,}63$, cioè un rapporto di 5,1. La tabella dà $11{,}2/2{,}21 = 5{,}1$: l'accordo è esatto, come dev'essere, perché i dati sono stati costruiti con la stessa equazione.

## La regola dei dieci gradi {#dieci}

La regola pratica che molti ricordano dice che una reazione raddoppia la velocità ogni dieci gradi. Da dove viene, e quando vale?

Imponendo $k_2/k_1 = 2$ fra 288 e 298 kelvin si ricava $E_a \approx 49$ kilojoule per mole. La regola vale quindi per le reazioni con energia di attivazione intorno ai cinquanta kilojoule per mole, misurate intorno alla temperatura ambiente, e sono molte; fuori da quelle condizioni sbaglia.

| $E_a$ (kJ mol⁻¹) | Fattore per 10 gradi a 25 °C |
|---|---|
| 20 | 1,31 |
| 50 | 1,97 |
| 80 | 2,95 |
| 120 | 5,07 |

La tabella mostra anche l'altra dipendenza, che la regola nasconde: lo stesso salto di dieci gradi vale di più a bassa temperatura che ad alta, perché nell'esponente compare $1/T$. Fra 0 e 10 gradi una reazione con 50 kilojoule per mole accelera di 2,18 volte; fra 90 e 100 gradi, di 1,56.

## Che cosa significa il fattore preesponenziale {#fattore}

Ingvild chiede che cosa sia davvero quel numero grandissimo che moltiplica l'esponenziale.

Olof lo scompone. Nella teoria degli urti, $A$ è il prodotto di due cose: la frequenza con cui due molecole si incontrano in un litro di soluzione a una data concentrazione, che è dell'ordine di $10^{11}$ al secondo per mole per litro, e il fattore sterico, cioè la frazione di incontri con l'orientamento giusto, che va da uno per le particelle piccole e sferiche a un milionesimo per le molecole grandi che devono combaciare in un punto preciso.

Da qui una lettura utile dei valori misurati. Un fattore preesponenziale vicino a $10^{11}$ indica una reazione in cui quasi ogni urto abbastanza energico funziona; un valore molto minore indica che l'orientamento conta, e quindi una geometria esigente. Nel caso del banco, $2{,}4 \times 10^{11}$ litri per mole al secondo dice che il fattore sterico è vicino a uno, cioè che le due molecole possono incontrarsi come capita.

Olof avverte però di un limite: $A$ si ricava dall'intercetta della retta, cioè estrapolando fino a $1/T$ uguale a zero, che è una temperatura infinita. L'estrapolazione è lunghissima, e un piccolo errore sulla pendenza diventa un grande errore sull'intercetta. Per questo le energie di attivazione pubblicate hanno due o tre cifre significative, e i fattori preesponenziali spesso soltanto l'ordine di grandezza.

## Che cosa serve ricordare {#ricordare}

L'equazione di Arrhenius lega la costante di velocità alla temperatura con due parametri: il fattore preesponenziale e l'energia di attivazione. Il grafico di $\ln k$ contro $1/T$ è una retta di pendenza $-E_a/R$. La formula a due temperature confronta due costanti senza bisogno di $A$. La regola dei dieci gradi è un caso particolare, valido per barriere intorno a cinquanta kilojoule per mole e vicino alla temperatura ambiente.

## Usare l'equazione al contrario {#contrario}

L'equazione serve anche a rispondere alla domanda che Zeynep Aydın si pone più spesso: a quale temperatura devo lavorare per avere il ciclo che mi serve?

Il conto si fa con la formula a due temperature, risolta rispetto alla temperatura incognita. Se a venti gradi un ciclo dura dieci giorni e ne serve uno da sei ore, il rapporto fra le costanti dev'essere quaranta, e con un'energia di attivazione di 62 kilojoule per mole si ricava

$$\frac{1}{T_2} = \frac{1}{T_1} - \frac{R\ln 40}{E_a} = \frac{1}{293} - \frac{8{,}314 \times 3{,}69}{62\,000} ,$$

cioè $T_2 = 343$ kelvin, settanta gradi. È proprio la temperatura a cui il reattore lavora, e il conto mostra da dove quella scelta viene: dal tempo di ciclo richiesto e dall'energia di attivazione misurata.

Olof fa notare la sensibilità del risultato. Con un'energia di attivazione di 45 invece che di 62 kilojoule per mole, la stessa accelerazione richiederebbe di salire fino a 366 kelvin, novantatré gradi; con 90 kilojoule per mole basterebbero 325 kelvin, cioè cinquantadue. Una barriera alta rende la reazione lenta al freddo e facile da accelerare; una barriera bassa la rende meno lenta e più ostinata.

È il motivo per cui l'energia di attivazione si misura prima di progettare un impianto, invece di stimarla. Decide la temperatura di lavoro, che a sua volta decide il consumo, i materiali e la sicurezza.

## Un avvertimento sulle unità {#unita}

Ingvild chiude la mattina con l'errore che vede più spesso nei compiti. Nell'equazione di Arrhenius la temperatura è assoluta, in kelvin, perché compare come $1/T$ in un esponente: usare i gradi Celsius dà risultati privi di senso, e vicino a zero gradi dà una divisione per zero.

La costante dei gas va presa coerente con l'energia di attivazione: 8,314 joule per mole e per kelvin con $E_a$ in joule per mole, oppure 8,314 × 10⁻³ kilojoule se si preferisce lavorare in kilojoule. Mescolare le due cose sposta il risultato di un fattore mille, che però si riconosce subito.

L'ascissa del grafico, infine, è il reciproco della temperatura, e cresce verso sinistra in temperatura: il punto più a destra del grafico è quello più freddo. Chi dimentica questo dettaglio legge la retta al contrario e trova energie di attivazione negative.

## Le energie di attivazione tipiche {#tipiche}

Per orientarsi, Olof dà alla classe una scala di valori, perché un'energia di attivazione dice subito molto di una reazione.

| $E_a$ (kJ mol⁻¹) | Comportamento | Esempi |
|---|---|---|
| sotto 20 | quasi istantanea a ogni temperatura | reazioni fra ioni di carica opposta, trasferimenti di protone |
| da 40 a 60 | sensibile alla temperatura, comoda da seguire | molte reazioni in soluzione, idrolisi |
| da 80 a 120 | lenta a freddo, richiede riscaldamento | rotture di legami covalenti forti, molte decomposizioni |
| oltre 200 | ferma senza una fiamma o un catalizzatore | combustioni non innescate, rottura dell'azoto molecolare |

La scala spiega anche che cosa si può fare e che cosa no su {{pianeta}}. Le reazioni della prima riga funzionano all'aperto; quelle della seconda richiedono un locale riscaldato; quelle della terza richiedono un reattore; quelle dell'ultima richiedono un catalizzatore, ed è il motivo per cui il laboratorio di Olof esiste.

Gli studenti notano una differenza con l'entalpia di reazione. L'entalpia si calcola dalle tabelle di formazione, mentre l'energia di attivazione va misurata per ogni reazione, con il banco dei cinque bagni o con qualcosa di equivalente. È una grandezza sperimentale fino in fondo.

## Domande {#esercizi}

::: esercizio L'energia di attivazione dalla pendenza [medio]
Un grafico di Arrhenius ha pendenza $-5200$ kelvin. Quanto vale l'energia di attivazione?
>>> soluzione
$E_a = 5200 \times 8{,}314 = 43\,200$ joule per mole, cioè 43,2 kilojoule per mole.
:::

::: esercizio Il rapporto fra due temperature [medio]
Con $E_a = 75$ kilojoule per mole, di quante volte cresce la costante passando da 290 a 310 kelvin?
>>> soluzione
$\ln(k_2/k_1) = (75\,000/8{,}314)(1/290 - 1/310) = 2{,}01$, quindi il rapporto è 7,4.
:::

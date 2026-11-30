---
id: m12
titolo: La sbarra del campo
sottotitolo: Dati del registro conservato al campo della prima spedizione, che misurò la dilatazione di una sbarra metallica contando le frange di un interferometro mentre il campo passava dal freddo della notte al caldo del giorno, e analisi che ne ricava il coefficiente di dilatazione, riconosce il metallo e scopre nel registro un conteggio perduto durante un impatto
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: misure di lunghezza con la luce; interferometro di Michelson; differenza di cammino; coerenza
fonti: Libro della galassia, capitolo «Interferenza e interferometri», paragrafi «L'interferometro di Michelson» e «Misurare con le frange»; i dati del registro e il nome di chi lo compilò sono di fantasia
c-tm: Tc
---
## Il registro della sbarra {#registro}

Al campo della prima spedizione, in una cassa sigillata accanto ai moduli abitativi abbandonati, la colonia di {{colonia}} ha ritrovato il registro di laboratorio di Brenno Lunardi, il fisico della spedizione. Una delle sue prime misure riguardava il materiale delle travi dei moduli: Lunardi voleva sapere di quanto si allungassero fra la notte e il giorno, dato che senza atmosfera il suolo del pianeta passa in poche ore da un freddo intenso a un caldo da forno, intorno a una media di circa {{tm|0}} gradi. Tagliò dalla trave una sbarra lunga 200,0 millimetri, la chiuse in una scatola isolata con una resistenza elettrica e un termometro, e la usò come braccio mobile di un interferometro di Michelson.

## Il metodo {#metodo}

Un'estremità della sbarra era fissata a una base di vetro di silice, che si dilata pochissimo; sull'altra estremità era incollato lo specchio mobile dell'interferometro. Quando la sbarra si allunga di $\Delta L$, lo specchio si sposta di $\Delta L$ e il cammino del fascio che lo raggiunge cambia di $2\Delta L$, perché la luce percorre quel tratto all'andata e al ritorno. Ogni frangia che passa davanti al rivelatore corrisponde quindi a uno spostamento di mezza lunghezza d'onda. Lunardi usava un laser a elio e neon da 632,8 nanometri: una frangia ogni 316,4 nanometri di allungamento. Contando $N$ frange,

$$\Delta L = N\,\frac{\lambda}{2}.$$

Il coefficiente di dilatazione lineare $\alpha$ si ricava da $\Delta L = \alpha L_0 \Delta T$, dove $L_0$ è la lunghezza iniziale e $\Delta T$ la variazione di temperatura.

## I dati {#dati}

Lunardi scaldò la sbarra lentamente da −40 °C a +80 °C e annotò il conteggio cumulativo delle frange ogni venti gradi. Accanto alla riga dei 60 °C il registro porta una nota a matita: «impatto vicino al campo, il segnale salta per qualche secondo».

| Temperatura (°C) | Frange contate da −40 °C |
|---|---|
| −40 | 0 |
| −20 | 108 |
| 0 | 218 |
| 20 | 325 |
| 40 | 436 |
| 60 | 503 |
| 80 | 613 |

## Gli incrementi {#incrementi}

Il primo passo dell'analisi è calcolare quante frange passano in ogni intervallo di venti gradi: 108, 110, 107, 111, 67 e 110. Cinque incrementi stanno fra 107 e 111, con una media di 109,2; uno vale 67, ed è quello dell'intervallo in cui cadde l'impatto. La vibrazione del suolo ha fatto oscillare lo specchio e confuso le frange, e il contatore ne ha perse circa 42. Poiché il conteggio è cumulativo, l'errore si trascina in tutte le righe successive: il valore a 80 °C è sbagliato della stessa quantità, mentre l'incremento fra 60 e 80 °C è corretto. La correzione più ragionevole sostituisce l'incremento sbagliato con la media degli altri cinque, e riporta il totale a circa 655 frange.

## Il coefficiente {#coefficiente}

Con 655 frange in 120 gradi l'allungamento totale vale $655 \times 316{,}4 \text{ nm} \approx 207$ micrometri, e

$$\alpha = \frac{\Delta L}{L_0 \Delta T} = \frac{207 \times 10^{-6}}{0{,}200 \times 120} \approx 8{,}6 \times 10^{-6}\ \text{K}^{-1}.$$

Il confronto con le tabelle dei materiali è eloquente. L'acciaio ordinario ha un coefficiente di circa $12 \times 10^{-6}$ per kelvin, l'alluminio di circa $23 \times 10^{-6}$, il rame di circa $17 \times 10^{-6}$, la lega invar di circa $1{,}2 \times 10^{-6}$; il titanio si colloca intorno a $8{,}6 \times 10^{-6}$. Le travi della spedizione erano dunque di titanio o di una sua lega, una scelta sensata per strutture leggere che devono sopportare grandi escursioni di temperatura.

## Un coefficiente che cresce {#cresce}

Dividendo i dati in due metà si nota un dettaglio. Fra −40 e 20 °C passano 325 frange, cioè 5,42 frange per grado; fra 20 e 80 °C, con la correzione, ne passano circa 330, cioè 5,50 per grado. Il coefficiente cresce leggermente con la temperatura, da circa $8{,}57$ a circa $8{,}70 \times 10^{-6}$ per kelvin, come accade a quasi tutti i metalli. La differenza è di cinque frange su più di trecento, e il conteggio di Lunardi è affidabile entro una o due frange per intervallo: il segnale è debole, e prima di trarne conclusioni servirebbe ripetere la misura.

## Gli errori nascosti {#sistematici}

Il conteggio delle frange è soltanto una delle fonti d'errore. La seconda è il termometro. La resistenza scaldava la scatola dall'esterno, e il centro della sbarra seguiva la temperatura con un certo ritardo: se Lunardi avesse letto il termometro mentre la sbarra era ancora più fredda, avrebbe attribuito a ogni temperatura un allungamento troppo piccolo. Il registro dice che riscaldava di venti gradi in un'ora e aspettava mezz'ora prima di ogni lettura; con una sbarra di pochi millimetri di sezione, mezz'ora basta perché la temperatura si uniformi. La terza fonte è la base. Lunardi fissò la sbarra e il divisore di fascio allo stesso blocco di silice, così che la dilatazione della base, già quindici volte più piccola di quella del titanio, spostasse insieme i due bracci senza cambiare la differenza dei cammini. La quarta fonte, che sulla Terra sarebbe la più fastidiosa, qui manca. Nell'aria la lunghezza d'onda del laser cambia con l'indice di rifrazione, che dipende da temperatura e pressione; nella scatola della spedizione, vuota d'aria come ogni luogo all'aperto sul pianeta, la lunghezza d'onda era quella nominale.

## Che cosa dice per le travi {#travi}

Una trave di titanio lunga dieci metri, che passi da −40 °C a +80 °C, si allunga di circa $8{,}6 \times 10^{-6} \times 10 \times 120 \approx 10$ millimetri. Le giunzioni dei moduli abitativi della colonia sono progettate con giochi di qualche centimetro proprio per questo, e i sigilli fra una cupola e l'altra sono elastici. La stessa misura, ripetuta oggi dalla colonia sulle nuove leghe della miniera, si fa con lo stesso metodo di Lunardi, con un contatore elettronico che segue le frange anche quando il suolo vibra.

## Riassunto {#riassunto}

Il registro della prima spedizione misura la dilatazione di una sbarra di 200 mm contando le frange di un interferometro di Michelson: ogni frangia corrisponde a mezza lunghezza d'onda, 316,4 nm con il laser a elio e neon. Gli incrementi ogni venti gradi rivelano un conteggio perduto durante un impatto, che si corregge con la media degli altri. Con circa 655 frange in 120 gradi il coefficiente vale circa $8{,}6 \times 10^{-6}$ per kelvin, quello del titanio, e cresce leggermente con la temperatura. Una trave di dieci metri si allunga di circa un centimetro fra la notte e il giorno.

## Domande di controllo {#controllo}

::: esercizio Una frangia di troppo [base]
Di quanto cambia la stima di $\Delta L$ se il conteggio totale è sbagliato di una sola frangia?
>>> soluzione
Di mezza lunghezza d'onda, 316,4 nm, cioè circa lo 0,15% dell'allungamento totale di 207 µm.
:::

::: esercizio La sbarra di alluminio [medio]
Quante frange avrebbe contato Lunardi, nello stesso intervallo di temperatura, con una sbarra di alluminio di 200 mm?
>>> soluzione
$\Delta L = 23 \times 10^{-6} \times 0{,}200 \times 120 \approx 552$ µm, e $N = 2\Delta L/\lambda = 2 \times 552 \times 10^{-6}/632{,}8 \times 10^{-9} \approx 1745$ frange.
:::

::: esercizio La correzione alternativa [avanzato]
Invece della media degli altri cinque incrementi, si potrebbe usare la media dei due incrementi vicini, 111 e 110. Quanto cambia $\alpha$, e quale scelta è più difendibile?
>>> soluzione
Con 110,5 al posto di 109,2 il totale sale da circa 655,2 a circa 656,5 frange, e $\alpha$ cambia di circa lo 0,2%, molto meno dell'incertezza del conteggio. Usare i vicini tiene conto della crescita del coefficiente con la temperatura, quindi è leggermente più difendibile; la differenza fra le due scelte è comunque trascurabile.
:::

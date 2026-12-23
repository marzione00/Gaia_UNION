---
id: m12
titolo: I prismi della prima spedizione
sottotitolo: Dati del quaderno conservato al campo della prima spedizione, che tagliò prismi da due cristalli del pianeta e misurò la deviazione minima delle righe scure dell'idrogeno nella luce della stella, e analisi che ne ricava gli indici di rifrazione, la dispersione dei due materiali e la possibilità di costruire con essi lenti senza aloni colorati
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: indice di rifrazione e dispersione; rifrazione e legge di Snell; aberrazioni; lenti sottili e punti coniugati
fonti: Libro della galassia, capitolo «Specchi, lenti e telescopi», paragrafo «Riflessione e rifrazione»; i dati del quaderno sono di fantasia
---
## Il quaderno dei prismi {#quaderno}

La prima spedizione arrivata sul pianeta portava poco vetro ottico, e uno dei suoi compiti era capire se i cristalli del pianeta potessero servire a costruire lenti e finestre per gli strumenti. Nel magazzino del campo, che i coloni di {{colonia}} conservano, c'è ancora il quaderno del tecnico che se ne occupò, con due prismi di sessanta gradi tagliati da due cristalli diversi: uno limpido e incolore, trovato nelle grotte dell'entroterra, e uno verde chiaro, molto più pesante, trovato in un affioramento della miniera. Sakura Hayashi ed Eitan Mizrahi ne rianalizzano i dati.

## Il metodo della deviazione minima {#metodo}

Un raggio che attraversa un prisma viene deviato verso la base, e la deviazione dipende dall'angolo con cui entra. Ruotando il prisma si trova una posizione in cui la deviazione è minima: in quella posizione il raggio attraversa il prisma in modo simmetrico, parallelo alla base. Dalla legge di Snell applicata alle due facce si ricava che l'indice del prisma vale

$$n = \frac{\sin\left(\frac{A + D_{\min}}{2}\right)}{\sin\frac{A}{2}},$$

dove $A$ è l'angolo del prisma e $D_{\min}$ la deviazione minima. Il metodo è preciso perché la deviazione minima è un estremo: vicino a essa, piccoli errori nella posizione del prisma cambiano pochissimo la deviazione.

Il tecnico non aveva una lampada con righe di lunghezza d'onda nota. Usò la luce della stella. Le stelle di tipo A hanno nel loro spettro righe scure d'assorbimento dell'idrogeno molto intense, e le loro lunghezze d'onda sono note con grande precisione: 656,3 nanometri la riga rossa, 486,1 l'azzurra, 434,0 e 410,2 le due violette. Con un piccolo cannocchiale montato su un cerchio graduato, il tecnico misurò per ogni riga la deviazione minima.

## I dati {#dati}

| Riga (nm) | $D_{\min}$, cristallo limpido | $D_{\min}$, cristallo verde |
|---|---|---|
| 656,3 | 33,47° | 47,70° |
| 486,1 | 34,04° | 48,94° |
| 434,0 | 34,35° | 49,70° |
| 410,2 | 34,58° | 50,26° |

## Gli indici {#indici}

Con $A = 60°$ la formula diventa $n = 2\sin(30° + D_{\min}/2)$. Eitan calcola gli indici:

| Riga (nm) | $n$, cristallo limpido | $n$, cristallo verde |
|---|---|---|
| 656,3 | 1,4564 | 1,6150 |
| 486,1 | 1,4632 | 1,6276 |
| 434,0 | 1,4669 | 1,6353 |
| 410,2 | 1,4696 | 1,6409 |

Il cristallo limpido ha indici molto vicini a quelli del quarzo fuso, e potrebbe essere una forma di silice; il cristallo verde rifrange molto di più. In entrambi l'indice cresce verso il violetto, e cresce sempre più in fretta: fra la riga rossa e l'azzurra, distanti 170 nanometri, l'indice del cristallo limpido cresce di 0,0068, fra l'azzurra e la violetta più lontana, distanti 76 nanometri, di 0,0064. È l'andamento tipico dei materiali trasparenti, la cui dispersione aumenta avvicinandosi all'ultravioletto, dove cominciano ad assorbire.

## L'incertezza della misura {#incertezza}

Il cerchio graduato del tecnico si leggeva con una precisione di circa un centesimo di grado. Eitan calcola quanto questa incertezza pesi sull'indice. Derivando $n = 2\sin(30° + D_{\min}/2)$ rispetto alla deviazione, un errore $\delta D$ produce un errore $\delta n = \cos(30° + D_{\min}/2)\,\delta D$, con $\delta D$ in radianti. Per il cristallo limpido il coseno vale circa 0,68, e un centesimo di grado, 0,000175 radianti, cambia l'indice di circa 0,00012: le cifre dei quattro decimali sono affidabili fino all'ultima, a meno di un'unità. La differenza fra gli indici del rosso e dell'azzurro, 0,0068, è più di cinquanta volte questo errore, e la dispersione è misurata con sicurezza. L'errore più insidioso, osserva Sakura, è un altro: l'angolo del prisma. Un prisma tagliato a 60,1 gradi invece che a 60 sposta tutti gli indici di circa un millesimo nello stesso verso, e il tecnico lo controllò misurando l'angolo con lo stesso cerchio, riflettendo la luce sulle due facce.

## La dispersione {#dispersione}

Per un ottico conta, oltre a quanto un materiale piega la luce, quanto separa i colori rispetto a quanto la piega. La misura usata è il rapporto fra la differenza degli indici per la riga azzurra e per la rossa, $n_F - n_C$, e la rifrazione media, $n - 1$. Per il cristallo limpido vale circa 0,0148, cioè circa uno su 68; per il cristallo verde circa 0,0203, circa uno su 49. L'inverso di questo rapporto, che gli ottici chiamano numero di Abbe, è circa 68 per il cristallo limpido e 49 per quello verde: più è grande, meno il materiale disperde i colori.

## Una lente senza aloni {#acromatica}

Una lente semplice porta i colori a fuoco in punti diversi, e la differenza fra la distanza focale per il rosso e per l'azzurro è circa la distanza focale divisa per il numero di Abbe. Con il cristallo limpido una lente da un metro avrebbe i fuochi del rosso e dell'azzurro separati di circa un centimetro e mezzo. Combinando una lente convergente di un materiale e una divergente di un altro, con dispersioni diverse, si possono portare due colori nello stesso fuoco: è il principio degli obiettivi acromatici. La condizione è che i poteri delle due lenti, divisi per i rispettivi numeri di Abbe, si annullino a vicenda.

Con i due cristalli del pianeta la correzione è possibile, ma i numeri di Abbe sono vicini, 68 e 49, e per correggere i colori le due lenti devono avere poteri grandi e opposti, con superfici molto curve. Il tecnico concluse nel quaderno che i cristalli limpidi andavano bene per finestre e prismi, mentre per gli obiettivi conveniva aspettare un vetro con una dispersione molto più alta. Sakura ha poi trovato proprio quel vetro, fondendo sabbia di quarzo dell'entroterra con ossido di piombo, e i primi obiettivi acromatici della colonia sono nati così.

## Riassunto {#riassunto}

La prima spedizione misurò con il metodo della deviazione minima, usando come riferimento le righe dell'idrogeno nella luce della stella, gli indici di rifrazione di due cristalli del pianeta: da 1,4564 a 1,4696 per il cristallo limpido e da 1,6150 a 1,6409 per quello verde, fra 656 e 410 nm. In entrambi l'indice cresce verso il violetto sempre più rapidamente. I numeri di Abbe, circa 68 e 49, misurano quanto poco i materiali disperdono i colori. Una lente semplice separa i fuochi dei colori di circa $f/V$; una coppia di lenti di materiali con dispersioni diverse può correggere l'aberrazione cromatica, tanto più facilmente quanto più i numeri di Abbe sono diversi.

## Domande di controllo {#controllo}

::: esercizio Un indice dal quaderno [base]
Verifica l'indice del cristallo verde per la riga a 486,1 nm.
>>> soluzione
$n = 2\sin(30° + 48{,}94°/2) = 2\sin 54{,}47° \approx 2 \times 0{,}8138 \approx 1{,}6276$.
:::

::: esercizio La deviazione del vetro [medio]
Quale deviazione minima produrrebbe un prisma di 60° di vetro con indice 1,52?
>>> soluzione
$\sin(30° + D/2) = 0{,}76$, quindi $30° + D/2 \approx 49{,}46°$ e $D \approx 38{,}9°$.
:::

::: esercizio I due fuochi [medio]
Una lente di cristallo verde ha una distanza focale di 50 cm per la luce gialla. Di quanto distano i fuochi del rosso e dell'azzurro?
>>> soluzione
Circa $f/V = 50/49 \approx 1{,}0$ cm.
:::

::: esercizio La coppia acromatica [avanzato]
Si vuole un obiettivo da 2,0 diottrie con una lente di cristallo limpido, $V = 68$, e una di cristallo verde, $V = 49$. Quali poteri devono avere le due lenti?
>>> soluzione
$P_1 + P_2 = 2{,}0$ e $P_1/68 + P_2/49 = 0$. Dalla seconda $P_2 = -0{,}72P_1$, e dalla prima $0{,}28P_1 = 2{,}0$: $P_1 \approx 7{,}2$ diottrie e $P_2 \approx -5{,}2$ diottrie, lenti molto curve.
:::

::: esercizio L'errore sull'indice [medio]
Di quanto cambia l'indice del cristallo verde, per la riga rossa, se la deviazione minima è sbagliata di 0,02°?
>>> soluzione
$\cos(30° + 23{,}85°) = \cos 53{,}85° \approx 0{,}59$, e $\delta n = 0{,}59 \times 0{,}02 \times \pi/180 \approx 0{,}0002$.
:::

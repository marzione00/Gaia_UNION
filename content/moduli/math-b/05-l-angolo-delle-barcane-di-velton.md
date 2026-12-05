---
id: m05
titolo: L'angolo delle barcane di Velton
sottotitolo: Ai piedi di quattro dune a mezzaluna, la classe trova l'angolo di riposo della sabbia inclinando una tavola e dimezzando a ogni prova l'intervallo degli angoli possibili; la bisezione dà un intervallo sempre più stretto, finché la variabilità della sabbia e la precisione del goniometro dicono che continuare non ha più senso
tipo: laboratorio
livello: applica
minuti: 40
luogo: raro:barcane
concetti: metodo di bisezione; intervallo che contiene la radice; errore massimo del punto medio; criterio di arresto; numero di passi necessari; segno calcolato con valori arrotondati
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafi «Bisezione: un intervallo che certifica la risposta» e «Dalla soluzione esatta all'errore controllato»; le prove con la tavola sono di fantasia
---
## Le dune e il loro fianco ripido {#dune}

Le Barcane di Velton sono quattro dune a mezzaluna, alte da 2,9 a 8,8 m, con le corna rivolte verso sud: il vento dominante soffia da nord. Il fianco esposto al vento è dolce, quello opposto è ripido, vicino all'angolo di riposo della sabbia, l'inclinazione massima a cui un mucchio di sabbia asciutta resta fermo. Baldassarre Spadoni vuole conoscere quell'angolo per la sabbia di queste dune, perché ne dipende la stabilità dei pendii su cui la colonia {{colonia}} ha in progetto una strada. Nerina Orlandini propone alla classe di misurarlo con una tavola, un goniometro e un metodo già noto.

## La prova e la sua risposta {#prova}

Sulla tavola, lunga un metro e coperta da un sottile strato di sabbia incollata perché il fondo sia ruvido come la duna, la classe versa un mucchietto di sabbia della cresta. Poi inclina la tavola a un angolo fissato, la blocca, e osserva: la sabbia scivola oppure resta ferma. Ogni prova dà una risposta sì o no, come il segno di una funzione. Se la sabbia resta ferma a un certo angolo, resterà ferma anche a ogni angolo minore; se scivola, scivolerà a ogni angolo maggiore. Esiste quindi un angolo di soglia, e uno solo, che separa le due risposte: è la radice da cercare.

Iacopo Testoni osserva che la situazione ha le stesse ipotesi della bisezione: una risposta che cambia una sola volta passando da un estremo all'altro dell'intervallo, e la possibilità di fare una prova in qualunque punto.

## La ricerca a metà {#bisezione}

La classe parte dall'intervallo $[20°;45°]$: a $20°$ la sabbia resta ferma, a $45°$ scivola. La prima prova si fa a metà, a $32{,}5°$.

| Prova | Angolo | Risultato | Intervallo conservato |
|---|---|---|---|
| 1 | $32{,}5°$ | ferma | $[32{,}5°;\,45°]$ |
| 2 | $38{,}75°$ | scivola | $[32{,}5°;\,38{,}75°]$ |
| 3 | $35{,}6°$ | scivola | $[32{,}5°;\,35{,}6°]$ |
| 4 | $34{,}1°$ | scivola | $[32{,}5°;\,34{,}1°]$ |
| 5 | $33{,}3°$ | ferma | $[33{,}3°;\,34{,}1°]$ |
| 6 | $33{,}7°$ | scivola | $[33{,}3°;\,33{,}7°]$ |

Dopo sei prove l'intervallo è lungo circa $0{,}4°$, e il suo punto medio, $33{,}5°$, dista dalla soglia al più $0{,}2°$. La formula della bisezione lo prevedeva: da un intervallo lungo $25°$, dopo sei dimezzamenti la lunghezza è $\tfrac{25}{64}\approx0{,}39°$.

## Quante prove ha senso fare {#quante}

Iacopo vorrebbe continuare fino al decimo di grado: servirebbero $\tfrac{25}{2^{n+1}}\le0{,}1$, cioè $2^{n+1}\ge250$, otto prove in tutto, due in più. Nerina propone prima un controllo: ripetere la prova a $33{,}5°$ cinque volte, con sabbia presa ogni volta dalla cresta. La sabbia scivola tre volte e resta ferma due. Vicino alla soglia la risposta diventa inaffidabile, perché dipende da come i granelli si sono disposti, da quanto è stata versata la sabbia, da piccole vibrazioni.

Nella bisezione numerica succede lo stesso quando il valore di $f$ nel punto medio è così piccolo che gli errori di arrotondamento ne rendono incerto il segno. Continuare a dimezzare, in quelle condizioni, produce intervalli sempre più stretti che possono non contenere più la soglia. Il criterio di arresto, quindi, tiene conto della precisione desiderata e anche di quanto è affidabile ogni singola risposta.

## La variabilità della sabbia {#variabilita}

Per capire quanto varia la soglia, la classe ripete l'intera ricerca con sabbia presa ai piedi della duna più alta e con sabbia della duna più bassa. Le due nuove ricerche si fermano a $33{,}1°$ e a $34{,}0°$. La soglia della sabbia di Velton sta quindi intorno ai $33{,}5°$, con una variabilità di circa mezzo grado da un campione all'altro, più grande dell'errore di $0{,}2°$ di una singola ricerca. Il goniometro, poi, si legge al mezzo grado. Nerina conclude che otto prove avrebbero dato un risultato utile quanto sei, perché la precisione del metodo aveva già superato quella dei dati.

Baldassarre confronta il risultato con il fianco ripido della duna più alta, misurato con un clinometro: $33°$. Il fianco sottovento di una barcana sta proprio sull'angolo di riposo, perché la sabbia che il vento porta oltre la cresta vi si accumula fino a franare.

## Due soglie {#due-soglie}

Baldassarre aggiunge un'avvertenza sul modo di fare le prove. Per i materiali granulari si distinguono due angoli: quello a cui un pendio fermo comincia a franare e quello a cui una frana già in corso si arresta, più basso di qualche grado. Fra i due la sabbia può restare ferma oppure scorrere, a seconda di ciò che è successo prima. Nelle prove della classe la tavola parte orizzontale e viene inclinata fino all'angolo scelto, quindi la soglia trovata è la prima, l'angolo a cui la sabbia ferma comincia a muoversi. Il fianco della duna, dove la sabbia arriva franando, si assesta invece vicino alla seconda, e questo potrebbe spiegare una parte della differenza fra i 33° della duna e i 33,5° delle prove.

Iacopo ne trae una conseguenza per il metodo. La bisezione presuppone che la risposta in un punto sia sempre la stessa, comunque ci si arrivi. Se in alcune prove la tavola venisse inclinata partendo da orizzontale e in altre riportata indietro da un angolo più ripido, la stessa inclinazione potrebbe dare risposte diverse, e la ricerca mescolerebbe due soglie. Il protocollo va fissato prima di cominciare, come la funzione va definita prima di calcolarne i segni.

## La gravità conta poco {#gravita}

Iacopo chiede se su questo pianeta, con una gravità di {{gRel|2}} volte quella terrestre, l'angolo sia diverso. In prima approssimazione no: l'angolo di riposo dipende dal rapporto fra la forza che spinge un granello lungo il pendio e quella che lo tiene fermo per attrito, e la gravità compare in entrambe allo stesso modo. Esperimenti in voli a gravità ridotta indicano che, con una gravità molto più bassa di quella terrestre, l'angolo tende a crescere, per le forze di coesione fra i granelli, che contano di più quando il peso è minore; con una gravità vicina a quella terrestre, come qui, la differenza è piccola. Con un'aria così rada, poi, la resistenza dell'aria sui granelli che rotolano è trascurabile.

## Che cosa resta {#bilancio}

Una soglia fisica, a cui una risposta sì o no cambia una sola volta, si trova con la bisezione come una radice: ogni prova dimezza l'intervallo, e dopo $n$ prove da un intervallo lungo $L$ l'errore è al più $L/2^{n+1}$. Quando le risposte vicino alla soglia diventano incerte, come i segni calcolati con poche cifre, continuare a dimezzare non migliora il risultato. La precisione utile è decisa dalla variabilità dei dati e dagli strumenti di misura, prima ancora che dal numero di passi che si potrebbero fare. La sabbia di Velton ha un angolo di riposo di circa $33{,}5°$, e la strada sarà progettata con pendii sotto i $30°$.

## Domande di controllo {#controllo}

::: esercizio Prove per il quarto di grado [medio]
Quante prove servono, partendo da $[20°;45°]$, per avere un errore del punto medio non superiore a $0{,}25°$?
>>> soluzione
$25/2^{n+1}\le0{,}25$, cioè $2^{n+1}\ge100$: $n+1=7$, $n=6$ prove.
:::

::: esercizio Un'altra sabbia [medio]
Per una sabbia più fine, le prime tre prove da $[20°;40°]$ danno: a $30°$ ferma, a $35°$ scivola, a $32{,}5°$ ferma. Qual è l'intervallo conservato e l'errore del suo punto medio?
>>> soluzione
$[32{,}5°;35°]$, lungo $2{,}5°$. Punto medio $33{,}75°$, errore al più $1{,}25°$.
:::

::: esercizio Una risposta sbagliata [medio]
Nella tabella del laboratorio, se alla prova 3 la sabbia fosse rimasta ferma per un caso, quale intervallo sarebbe stato conservato? Che cosa sarebbe successo alle prove successive?
>>> soluzione
$[35{,}6°;38{,}75°]$, che non contiene la soglia. Tutte le prove successive avrebbero dato «scivola», e l'intervallo si sarebbe ristretto verso $35{,}6°$, senza mai includere il valore vero, $33{,}5°$ circa.
:::

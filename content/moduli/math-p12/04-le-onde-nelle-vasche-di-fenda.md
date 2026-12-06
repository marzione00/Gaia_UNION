---
id: m04
titolo: Le onde nelle vasche di Fenda
sottotitolo: Un'analogia fra l'acqua che oscilla da una sponda all'altra delle vasche di travertino, le note di una corda tesa e i livelli di una particella chiusa in una scatola; ciò che le condizioni al bordo impongono in tutti e tre i casi, e il punto in cui l'analogia smette di valere
tipo: analogia
livello: base
minuti: 30
luogo: raro:travertino
concetti: onde stazionarie e condizioni al bordo; particella in una scatola e livelli di energia; sovrapposizione di stati e fase temporale
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», paragrafi «Le condizioni al bordo scelgono i modi», «La particella in una scatola infinita» e «La fase temporale e l'interferenza fra stati»; formula di Merian per il periodo delle sesse in un bacino rettangolare chiuso; le misure delle vasche sono di fantasia
---
## L'acqua che va e viene {#scena}

Le terrazze di Fenda sono otto vasche di travertino scese una dall'altra lungo un pendio, a qualche ora di cammino dalla colonia {{colonia}}. Il carbonato si deposita soprattutto lungo i bordi, che crescendo trattengono l'acqua. Quando Rosolino Landolfi appoggia un piede sul bordo della vasca più grande, la superficie comincia a inclinarsi da una sponda all'altra: l'acqua si alza a un'estremità mentre si abbassa all'altra, poi il movimento si inverte, con un ritmo lento e regolare di circa cinque secondi. Clementina Bertolini spiega che sui laghi e nei porti questo movimento si chiama sessa, ed è un'onda stazionaria. Poi propone di confrontarlo con due sistemi che sembrano lontanissimi, una corda tesa fra due chiodi e una particella chiusa in una scatola, chiedendo per ciascun confronto che cosa resti uguale e che cosa cambi. Un'analogia utile, dice, va usata come una mappa: aiuta a orientarsi finché si sa dove il territorio cambia.

## Che cosa impongono i bordi {#bordi}

In una vasca rettangolare lunga $L$ e profonda $h$, se le onde sono molto più lunghe della profondità, la superficie si muove con la velocità $c=\sqrt{gh}$. Alle pareti l'acqua non può attraversare il travertino, quindi la velocità orizzontale deve annullarsi. Le onde che si propagano avanti e indietro si sommano, e sopravvivono soltanto le forme che rispettano questa condizione a entrambe le estremità. Le lunghezze d'onda ammesse sono $2L/n$, e i periodi seguono la formula di Merian:
$$T_n=\frac{2L}{n\sqrt{gh}},\qquad n=1,2,3,\dots$$
Per la vasca grande, lunga 4 metri e profonda 25 centimetri, la velocità è di circa 1,6 metri al secondo e il periodo fondamentale di circa 5 secondi; il secondo modo, con il livello che sale ai due bordi mentre scende al centro, ha periodo dimezzato.

Rosolino usa la formula al contrario. Con un cronometro misura cinque secondi per il modo fondamentale, conosce la lunghezza della vasca, e ricava la velocità delle onde, $2L/T_1=1{,}6$ metri al secondo, e da questa la profondità media, $c^2/g\approx25$ centimetri. Un'asta graduata immersa in tre punti conferma il valore entro un paio di centimetri. Il periodo di una sessa diventa così uno strumento per stimare la profondità di un bacino senza entrarci.

Una corda di chitarra fissata ai due estremi segue la stessa logica. Lo spostamento deve essere nullo ai chiodi, le lunghezze d'onda permesse sono di nuovo $2L/n$, e le frequenze $f_n=nv/(2L)$ sono multiple della fondamentale. In entrambi i casi le condizioni al bordo selezionano le forme e le frequenze dei modi normali, e lasciano libera l'ampiezza.

Una vasca che invece si apre, con un bordo basso che la mette in comunicazione con la vasca sottostante molto più grande, cambia condizione a quell'estremità: lì il livello resta quasi fermo. Le forme permesse diventano quelle di un tubo chiuso da una parte sola, con lunghezze d'onda $4L/(2n+1)$, e il periodo fondamentale raddoppia rispetto alla vasca chiusa della stessa lunghezza.

## La scatola {#scatola}

Nella meccanica quantistica una particella di massa $m$ confinata in un segmento lungo $L$, con pareti impenetrabili, è descritta da una funzione d'onda $\psi(x)$ che deve annullarsi ai bordi. L'equazione di Schrödinger stazionaria all'interno è
$$-\frac{\hbar^2}{2m}\psi''=E\psi,$$
formalmente simile all'equazione delle forme della corda. Le soluzioni che si annullano ai due estremi sono di nuovo i seni con $n$ mezze lunghezze d'onda nella scatola, $\psi_n\propto\sin(n\pi x/L)$. Le forme sono le stesse della corda: la somiglianza è reale, ed è prodotta dalla stessa condizione al bordo.

## Dove l'analogia si spezza {#limiti}

La differenza compare nei numeri. Per la corda e per la vasca la frequenza è proporzionale al numero d'onda, quindi a $n$. Per la scatola l'energia vale
$$E_n=\frac{n^2\pi^2\hbar^2}{2mL^2},$$
e cresce come $n^2$: il secondo livello ha energia quadrupla del primo, il terzo nove volte. Il motivo sta nell'equazione del moto: l'onda della corda ha una derivata seconda nel tempo, l'equazione di Schrödinger ne ha una prima, e la relazione fra frequenza e numero d'onda cambia.

Cambia anche il significato delle grandezze. Nella vasca l'ampiezza di un modo può avere qualunque valore, e l'energia di un'onda si regola con continuità spingendo più o meno forte. Nella scatola l'energia di uno stato stazionario è uno dei valori $E_n$, la funzione d'onda va normalizzata, e il suo modulo al quadrato è una densità di probabilità di trovare la particella in un punto, che non descrive nessuno spostamento materiale. Clementina ricorda che la scatola richiede un postulato nuovo, la regola di Born, che nessuna osservazione dell'acqua può suggerire.

Anche il livello più basso segna una differenza. La vasca può restare perfettamente ferma, con tutti i modi di ampiezza nulla. Nella scatola il valore $n=0$ darebbe una funzione identicamente nulla, cioè nessuna particella, e lo stato più basso ha energia $E_1>0$: una particella confinata conserva sempre un'energia cinetica minima, tanto più grande quanto più la scatola è stretta e la particella leggera. Per un elettrone in una scatola lunga un nanometro il primo livello vale circa 0,38 elettronvolt, e il salto fra i primi due circa 1,1 elettronvolt, un'energia paragonabile a quella della luce visibile o del vicino infrarosso. Per un granello di sabbia di un microgrammo in una scatola di un millimetro, invece, i livelli distano fra loro una quantità così piccola, attorno a $10^{-52}$ joule, che nessuna misura potrebbe separarli, e la quantizzazione scompare di fatto.

Resta un punto di contatto inatteso. Se Rosolino eccita insieme i primi due modi della vasca, la forma della superficie cambia nel tempo con un ritmo dato dalla differenza fra le due frequenze. In una scatola, la sovrapposizione dei due stati più bassi produce una densità di probabilità che oscilla da un lato all'altro con frequenza $(E_2-E_1)/h$, perché i due stati portano fattori di fase $e^{-iE_nt/\hbar}$ che ruotano con velocità diverse. In entrambi i casi conta la differenza: un fattore comune a tutte le parti non cambia nulla di osservabile.

::: esercizio Una vasca più piccola [base]
Una vasca chiusa è lunga 3 metri e profonda 20 centimetri. Con $g=10{,}4$ metri al secondo quadrato trova la velocità delle onde lunghe e i periodi dei primi due modi.
>>> soluzione
$c=\sqrt{10{,}4\cdot0{,}20}\approx1{,}44$ metri al secondo, $T_1=6/1{,}44\approx4{,}2$ secondi, $T_2\approx2{,}1$ secondi.
:::

::: esercizio Note e livelli [base]
Una corda lunga 65 centimetri ha fondamentale di 200 hertz. Trova la velocità delle onde e le prime tre frequenze, e confronta i rapporti con quelli dei primi tre livelli di una scatola.
>>> soluzione
$v=2Lf_1=260$ metri al secondo; frequenze 200, 400 e 600 hertz, in rapporto 1, 2, 3. Nella scatola i rapporti delle energie sono 1, 4, 9.
:::

::: esercizio Il bordo aperto [medio]
La vasca dell'esercizio precedente comunica da un lato con una vasca molto più grande, dove il livello resta fermo. Stima il nuovo periodo fondamentale e spiega perché aumenta.
>>> soluzione
Con un'estremità aperta la lunghezza d'onda fondamentale è $4L=12$ metri, e il periodo $12/1{,}44\approx8{,}3$ secondi, il doppio di quello della vasca chiusa: nella vasca entra soltanto un quarto di lunghezza d'onda.
:::

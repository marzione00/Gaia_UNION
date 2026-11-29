---
id: m06
titolo: Pesare la stella
sottotitolo: Stime fatte alla stazione meteorologica, con pochi dati e ipotesi dichiarate, della massa della stella dalla durata dell'anno, della massa del pianeta dalla gravità, della massa dell'aria dalla pressione e della durata della vita della stella dalla sua luminosità
tipo: stima
livello: applica
minuti: 40
luogo: sito:stazione
concetti: legge di gravitazione universale; costante di gravitazione; gravità superficiale; campo gravitazionale; massa e peso
fonti: Libro della galassia, capitolo «Gravitazione», paragrafi «La legge di gravitazione universale» e «Corpi sferici e gravità vicino alla superficie»; B. W. Carroll, D. A. Ostlie, An Introduction to Modern Astrophysics (Cambridge University Press, 2017), sulla relazione fra massa e luminosità delle stelle
c-am: a*1.496e11/1e11
c-ts: year*86400/1e8
c-ms: 4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2)/1e30
c-mo: 4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2)/1.989e30
c-mp: g*(R*1000)^2/6.6743e-11/1e24
c-ma: pPa*4*pi*(R*1000)^2/g/1e18
c-ml: (4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2)/1.989e30)^4
c-vt: (4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2)/1.989e30)/Lstar*10
c-rb: a*1.496e11*(g*(R*1000)^2/6.6743e-11)/(4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2))/1000
c-vb: 2*pi*a*1.496e11*(g*(R*1000)^2/6.6743e-11)/(4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2))/(year*86400)*100
c-rs: 4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2)/(g*(R*1000)^2/6.6743e-11)/1e6
---
## La domanda della stazione {#domanda}

La stazione meteorologica sull'isola orientale di {{colonia}} misura vento, pressione e temperatura, ma il suo responsabile ha un debole per l'astronomia, e ogni anno, quando la stella torna nella stessa posizione rispetto alle costellazioni, organizza una serata con Bao Tran. Quest'anno Mateus Ribeiro propone un gioco: pesare tutto ciò che si può pesare con i dati appesi alla parete della stazione, la durata dell'anno, la distanza dalla stella, la gravità, il raggio del pianeta e la pressione al suolo. Le stime vanno fatte con numeri arrotondati e con le ipotesi scritte accanto.

## La stella {#stella}

Il pianeta gira attorno alla stella su un'orbita quasi circolare, e la forza che lo tiene in orbita è l'attrazione della stella. Uguagliando la forza di gravitazione alla forza centripeta necessaria per un'orbita circolare di raggio $a$ e periodo $T$,

$$ \frac{G M_\star m}{a^2} = m\, \frac{4\pi^2 a}{T^2} \quad\Longrightarrow\quad M_\star = \frac{4\pi^2 a^3}{G T^2} . $$

La massa del pianeta si semplifica: per pesare la stella basta sapere quanto è lontana e quanto dura l'anno. La distanza, circa {{am|2}} × 10¹¹ m, è nota dalle misure della nave; l'anno dura circa {{ts|2}} × 10⁸ s. La massa della stella risulta di circa {{ms|2}} × 10³⁰ kg, circa {{mo|2}} volte quella del Sole. Le ipotesi sono due: l'orbita è circolare, e la massa del pianeta è trascurabile rispetto a quella della stella. Entrambe sono buone, e la stima vale entro qualche punto percentuale.

## Il pianeta {#pianeta}

Per pesare il pianeta, Mateus usa il campo alla superficie: $g = GM/R^2$, quindi $M = gR^2/G$. Con il campo misurato e il raggio noto, la massa del pianeta vale circa {{mp|2}} × 10²⁴ kg. La stella pesa circa {{rs|2}} milioni di volte il pianeta. Bao osserva che questa stima richiede la costante $G$, e che prima che Cavendish la misurasse si potevano conoscere soltanto i rapporti fra le masse dei corpi celesti, senza il loro valore in chilogrammi: per questo l'esperimento di Cavendish fu chiamato «pesare la Terra».

## La stella che si muove {#oscilla}

Mateus chiede se anche il pianeta attiri la stella. Certo, risponde Bao: per il terzo principio, con la stessa forza. Stella e pianeta girano entrambi attorno al loro centro di massa comune, e la stella descrive un cerchietto il cui raggio sta alla distanza del pianeta come la massa del pianeta sta a quella della stella. Per il pianeta della colonia, il cerchietto ha un raggio di circa {{rb|0}} km, un'inezia rispetto alle dimensioni della stella, percorso in un anno a una velocità di circa {{vb|1}} centimetri al secondo. È con oscillazioni di questo tipo, misurate nello spettro della luce delle stelle, che gli astronomi terrestri hanno scoperto molti pianeti di altre stelle: Giove fa oscillare il Sole a circa dodici metri al secondo, la Terra a circa nove centimetri al secondo. Un astronomo lontano che osservasse la stella del pianeta faticherebbe a scoprire la colonia.

## L'aria {#aria}

Poi tocca all'atmosfera. La pressione al suolo è il peso della colonna d'aria sopra ogni metro quadrato. Moltiplicandola per la superficie del pianeta, $4\pi R^2$, si ottiene il peso di tutta l'aria; dividendo per $g$, la sua massa. Con una pressione di circa {{pBar|2}} bar, la massa dell'atmosfera risulta di circa {{ma|2}} × 10¹⁸ kg, circa un terzo di quella dell'atmosfera terrestre, che vale circa $5 \times 10^{18}$ kg. L'ipotesi è che il campo sia lo stesso a tutte le quote in cui si trova l'aria, ed è buona perché quasi tutta la massa dell'atmosfera sta nei primi trenta chilometri, una frazione piccola del raggio. Il responsabile della stazione è soddisfatto: ha pesato l'aria che misura ogni giorno.

## La vita della stella {#vita}

L'ultima stima è la più audace. Per le stelle che, come il Sole, bruciano idrogeno nel nucleo, la luminosità cresce molto rapidamente con la massa: grosso modo con la quarta potenza. Una stella di circa {{mo|2}} masse solari dovrebbe essere circa {{ml|1}} volte più luminosa del Sole; le misure della nave danno circa {{Lstar|1}}, un accordo ragionevole per una regola così grossolana. La durata della vita di una stella è proporzionale al combustibile che possiede, cioè alla sua massa, diviso il ritmo a cui lo consuma, cioè la sua luminosità. Il Sole ha una vita di circa dieci miliardi di anni; la stella del pianeta, con una massa {{mo|2}} volte maggiore e una luminosità {{Lstar|1}} volte maggiore, dovrebbe vivere circa {{vt|0}} miliardi di anni.

Bao avverte che l'ultimo numero è il più incerto della serata: la relazione fra massa e luminosità cambia con il tipo di stella, e la frazione del combustibile effettivamente bruciata non è la stessa per tutte le stelle. Ma l'ordine di grandezza è istruttivo. Una stella più grande del Sole vive meno, e un pianeta che le gira attorno ha avuto meno tempo per evolvere.

## Che cosa resta fuori {#fuori}

Bao conclude la serata con le stime che i dati della stazione non permettono. La massa della luna, per esempio: per pesarla servirebbe un corpo che le giri attorno, o la misura di quanto la luna fa oscillare il pianeta attorno al loro centro di massa comune nel corso di un mese. La nave ha un dato di questo tipo nei suoi archivi, ma Bao preferisce che la colonia lo misuri da sé, con le maree dello stretto e con un satellite che un giorno, forse, le girerà attorno. Anche la massa delle isole sfugge a ogni stima diretta: la si può ricavare soltanto con le carte gravimetriche di Lucía, una stazione alla volta. Mateus annota che la gravitazione pesa con facilità i corpi lontani e grandi, purché abbiano qualcosa che orbita attorno a loro, e con fatica quelli vicini e piccoli.

## Le incertezze {#incertezze}

Nel quaderno di Mateus la serata si chiude con una tabella delle incertezze. La massa della stella dipende dal cubo della distanza e dal quadrato del periodo: un errore dell'uno per cento sulla distanza dà un errore del tre per cento sulla massa. La massa del pianeta dipende dal quadrato del raggio e dalla costante $G$, nota con un'incertezza di poche parti su centomila. La massa dell'aria dipende dalla pressione media, che cambia con il tempo meteorologico di qualche punto percentuale. La durata della vita della stella, infine, è affidabile al più entro un fattore due.

## Domande di controllo {#controllo}

::: esercizio La distanza doppia [base]
Se un pianeta girasse attorno alla stessa stella a una distanza doppia, quanto durerebbe il suo anno?
>>> soluzione
$T^2$ è proporzionale ad $a^3$: il periodo crescerebbe di $2^{3/2} \approx 2{,}8$ volte.
:::

::: esercizio Il Sole [medio]
Con la distanza della Terra dal Sole, $1{,}496 \times 10^{11}$ m, e la durata dell'anno, $3{,}156 \times 10^7$ s, calcola la massa del Sole.
>>> soluzione
$M = 4\pi^2 a^3/(G T^2) \approx 4\pi^2 \times 3{,}35 \times 10^{33}/(6{,}67 \times 10^{-11} \times 9{,}96 \times 10^{14}) \approx 2{,}0 \times 10^{30}$ kg.
:::

::: esercizio L'aria della Terra [medio]
Con una pressione al suolo di 101 300 Pa, un raggio di 6371 km e un campo di 9,81 m/s², stima la massa dell'atmosfera terrestre.
>>> soluzione
$M = p \cdot 4\pi R^2/g \approx 101\,300 \times 5{,}10 \times 10^{14}/9{,}81 \approx 5{,}3 \times 10^{18}$ kg.
:::

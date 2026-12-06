---
id: m04
titolo: Il cavo dei ragni di Osrin
sottotitolo: Un cavo lungo più di un chilometro si interrompe da qualche parte fra la colonia e i sensori posati sui canali a raggiera dei ragni di Osrin; cercare il guasto controllando a metà, e poi a metà della metà, diventa l'immagine della bisezione, con i suoi passi contati, il suo errore garantito e i suoi limiti
tipo: analogia
livello: base
minuti: 30
luogo: raro:ragni
concetti: metodo di bisezione; intervallo che contiene la radice; numero di passi necessari; continuità come ipotesi; segno calcolato con valori arrotondati; confronto fra metodi
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafo «Bisezione: un intervallo che certifica la risposta», ed esercizio svolto B.05
---
## I ragni e i loro sensori {#ragni}

I Ragni di Osrin sono tre ragnatele di canali scuri, larghe fino a 23 m, che si diramano a raggiera da un punto centrale. In primavera la luce della stella passa attraverso una lastra limpida di ghiaccio di anidride carbonica e riscalda il terreno sottostante; il ghiaccio evapora dal basso, e il gas, compresso sotto la lastra, la spacca e sfugge in getti carichi di polvere scura. Baldassarre Spadoni, il ricercatore che studia l'alterazione delle rocce nude, ha posato sui canali alcuni sensori per osservare i getti, collegati alla colonia {{colonia}} da un cavo lungo 1600 m, steso sul terreno.

Un mattino i sensori tacciono. Il cavo si è interrotto da qualche parte, forse per il gelo, forse per un sasso caduto. Nerina Orlandini accompagna la classe con i tecnici, perché il modo in cui cercheranno il guasto è la migliore immagine di un metodo che la classe ha appena studiato.

## Dimezzare il cavo {#dimezzare}

Il tecnico non percorre il cavo metro per metro. Va a metà, a 800 m dalla colonia, apre la guaina in un punto previsto per le ispezioni e controlla se il segnale che parte dalla colonia arriva fin lì. Arriva: il guasto sta nella seconda metà, fra 800 e 1600 m. Va allora a 1200 m e ripete il controllo. Il segnale manca, e quindi il guasto sta fra 800 e 1200 m. Poi a 1000 m: arriva, e il guasto sta fra 1000 e 1200 m. A ogni controllo il tratto sospetto si dimezza.

Iacopo Testoni riconosce subito la bisezione. Il cavo è l'intervallo; il punto in cui il segnale smette di passare è la radice; il controllo del segnale in un punto è il calcolo del segno della funzione nel punto medio; la metà conservata è quella in cui il segnale c'è a un estremo e manca all'altro, come la metà agli estremi della quale i segni sono opposti.

## Quanti controlli {#controlli}

Il tecnico sa in anticipo quanti controlli gli serviranno. Per riparare il cavo deve sapere dove tagliare la guaina con un errore di un metro. Dopo $n$ controlli il tratto sospetto è lungo $\tfrac{1600}{2^n}$ metri. Serve $\tfrac{1600}{2^n}\le2$, perché, scavando nel punto medio dell'ultimo tratto, l'errore è al più metà della sua lunghezza; quindi $2^n\ge800$. Poiché $2^9=512$ e $2^{10}=1024$, bastano dieci controlli. Percorrere il cavo metro per metro ne richiederebbe fino a 1600.

Iacopo nota la ragione della rapidità: ogni controllo dimezza l'incertezza, e dieci dimezzamenti dividono per più di mille. Per arrivare al decimetro basterebbero tre controlli in più.

## Il cammino del tecnico {#cammino}

Quirino Lazzarini, che accompagna i tecnici, fa notare un costo che il conto dei controlli trascura: per ogni controllo bisogna raggiungere il punto in cui aprire la guaina. Dalla colonia il tecnico cammina 800 m fino al primo punto, poi 400 m fino al secondo, poi 200 m, e ogni spostamento è metà del precedente. La somma degli spostamenti resta sotto i 1600 m, la lunghezza del cavo. Un tecnico che percorresse il cavo dall'inizio controllando ogni 100 m camminerebbe, nel caso peggiore, la stessa distanza, farebbe sedici controlli e saprebbe soltanto in quale tratto di 100 m cercare.

Per il cammino, dunque, la bisezione vale quanto la ricerca in fila. Il vantaggio sta tutto nel numero dei controlli, che qui sono la parte lenta, perché ogni volta bisogna aprire la guaina e richiuderla a tenuta di polvere. Nella ricerca di una radice spostarsi da un punto all'altro dell'intervallo è gratuito, e ogni valutazione della funzione costa più o meno lo stesso dovunque. L'analogia mostra quindi che il vantaggio della bisezione dipende da quale operazione è costosa.

## Che cosa l'analogia insegna {#lezioni}

Il cavo rende concrete tre proprietà della bisezione. La prima: al metodo basta sapere se il segnale passa o no, senza misurarne l'intensità, come alla bisezione basta il segno della funzione. La seconda: dopo ogni controllo il tecnico sa con certezza in quale tratto sta il guasto, e quanto è lungo quel tratto; la bisezione porta sempre con sé un intervallo che contiene la radice e il suo errore massimo. La terza: il numero dei controlli si decide dalla precisione richiesta, prima di cominciare.

## Dove l'analogia cede {#limiti}

Iacopo chiede che cosa succederebbe se il cavo fosse interrotto in due punti. Il controllo a 800 m direbbe soltanto se il segnale arriva fin lì, e il metodo porterebbe al primo guasto partendo dalla colonia. Anche la bisezione, con più radici nell'intervallo, ne trova una, senza dire quale né quante ce ne siano: l'unicità va stabilita a parte.

Il secondo limite riguarda i controlli incerti. Un connettore ossidato può far passare il segnale a tratti, e un controllo fatto nel momento sbagliato indicherebbe la metà sbagliata. Da quel momento il tecnico cercherebbe con cura, e inutilmente, in un tratto senza guasto. È ciò che accade alla bisezione quando il segno di $f$ vicino alla radice viene calcolato con troppe poche cifre.

Il terzo limite riguarda la continuità. A 600 m il cavo passa per una cassetta di giunzione che, per sicurezza, durante le tempeste di particelle della stella viene aperta. Con la cassetta aperta, il segnale si ferma a 600 m anche se il cavo è intatto, e produce un salto, simile alla discontinuità di $\tfrac1x$, che produce un cambio di segno senza che ci sia uno zero. Prima di cercare, il tecnico controlla che la cassetta sia chiusa, come prima di applicare il teorema degli zeri si controlla che la funzione sia continua.

L'ultimo limite riguarda la velocità. Esistono strumenti che mandano un impulso nel cavo e misurano il tempo dopo cui torna l'eco riflessa dal guasto: dalla velocità dell'impulso si ricava direttamente la distanza, con un solo controllo. Sono più rapidi perché usano un'informazione in più, il tempo dell'eco, come i metodi numerici che usano la pendenza della funzione sono più rapidi della bisezione. In cambio richiedono uno strumento più delicato, e la loro risposta va verificata.

## Che cosa resta {#bilancio}

Cercare un guasto controllando a metà del tratto sospetto è la bisezione: si usa soltanto un'informazione del tipo sì o no, il tratto si dimezza a ogni controllo e il numero di controlli si decide dalla precisione richiesta. L'analogia mostra anche i limiti del metodo: con più guasti ne trova uno, un controllo incerto porta fuori strada, una discontinuità finge un guasto che non c'è, e un'informazione in più permette metodi più rapidi. Il tecnico trova il guasto a 1143 m, dove un sasso ha schiacciato il cavo, e lo ripara prima di sera.

## Domande di controllo {#controllo}

::: esercizio Un cavo più lungo [base]
Quanti controlli servono per localizzare un guasto entro un metro su un cavo di 5000 m, scavando nel punto medio dell'ultimo tratto?
>>> soluzione
Serve $5000/2^n\le2$, cioè $2^n\ge2500$. Poiché $2^{11}=2048$ e $2^{12}=4096$, bastano 12 controlli.
:::

::: esercizio Le tre metà [base]
Partendo da $[0;1600]$, il segnale arriva a 800 m, manca a 1200 m e arriva a 1000 m. In quale tratto sta il guasto, e quanto è lungo?
>>> soluzione
Fra 1000 e 1200 m, un tratto lungo 200 m. Il punto medio, 1100 m, dista dal guasto al più 100 m.
:::

::: esercizio Il controllo sbagliato [base]
Se il controllo a 1200 m fosse stato sbagliato, e il segnale fosse sembrato arrivare, dove avrebbe cercato il tecnico? Come se ne sarebbe accorto?
>>> soluzione
Avrebbe conservato il tratto fra 1200 e 1600 m, che non contiene il guasto. Tutti i controlli successivi avrebbero trovato il segnale assente, e il tratto si sarebbe ristretto verso i 1200 m; scavando lì avrebbe trovato il cavo intatto, e ripetendo il controllo a 1200 m si sarebbe accorto dell'errore.
:::

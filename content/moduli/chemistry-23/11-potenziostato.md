---
id: m11
titolo: Il potenziostato
sottotitolo: Lo strumento che impone un potenziale e misura la corrente
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: potenziale standard di riduzione; sovratensione; elettrolisi; anodo; catodo; corrosione
fonti: A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2ª edizione, Wiley, 2001, capitoli 1 e 15; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitoli 22 e 23; D. A. Jones, Principles and Prevention of Corrosion, 2ª edizione, Prentice Hall, 1996, capitolo 3; Libro della galassia, capitolo «Ossidazione, riduzione ed elettrochimica», sezione «L’elettrolisi»
---

## A che cosa serve {#serve}

Un potenziostato impone fra un elettrodo di lavoro e un elettrodo di riferimento una differenza di potenziale scelta dall'operatore, e misura la corrente che ne risulta.

L'operazione sembra semplice e richiede un accorgimento. Se la corrente passasse attraverso l'elettrodo di riferimento, ne altererebbe il potenziale, e la misura perderebbe il suo riferimento. Lo strumento usa quindi tre elettrodi: quello di lavoro, dove avviene la reazione in studio; quello di riferimento, che misura il potenziale senza portare corrente; e il controelettrodo, che chiude il circuito e porta tutta la corrente.

Il circuito interno è un amplificatore in controreazione: misura la differenza fra il potenziale desiderato e quello letto al riferimento, e regola la corrente nel controelettrodo per annullarla.

## Che cosa si misura {#misura}

Tre tipi di esperimento coprono quasi tutto l'uso che l'avamposto ne fa.

**La voltammetria a scansione lineare.** Il potenziale viene fatto variare lentamente e si registra la corrente. La curva risultante mostra a quali potenziali le specie presenti si riducono o si ossidano, e con quale intensità.

**Le curve di polarizzazione per la corrosione.** Si registra la corrente in un intervallo attorno al potenziale di corrosione libera, e dall'estrapolazione dei tratti rettilinei si ricava la corrente di corrosione, cioè la velocità. È il metodo che Ivan Horvat usa per le prove sui materiali nuovi, perché dà in un'ora un risultato che le sonde a perdita di massa danno in un anno.

**La cronoamperometria.** Si impone un potenziale costante e si registra la corrente nel tempo. Serve a studiare la formazione dei depositi e la passivazione.

## Gli elettrodi {#elettrodi}

L'elettrodo di lavoro è il campione in studio: un disco del metallo da testare, montato in resina in modo che sia esposta un'area nota, oppure un elettrodo di platino o di carbonio vetroso per le misure su specie in soluzione.

L'elettrodo di riferimento, nell'avamposto, è argento e cloruro d'argento in cloruro di potassio saturo, che vale più 0,197 volt rispetto all'elettrodo standard a idrogeno a 25 gradi. Va conservato immerso nella sua soluzione e tarato mensilmente contro un secondo riferimento tenuto di scorta.

Il controelettrodo è una rete di platino, di area molto maggiore di quella dell'elettrodo di lavoro, perché la sua reazione non deve limitare la corrente. Quando la reazione al controelettrodo produce specie che interferiscono, lo si separa con un setto poroso.

## La correzione della caduta ohmica {#ohmica}

Il problema principale di ogni misura con potenziostato è la caduta di tensione nella soluzione fra l'elettrodo di lavoro e la punta del riferimento.

Il potenziostato controlla il potenziale al punto in cui il riferimento lo legge, e il potenziale all'interfaccia dell'elettrodo di lavoro differisce da quello per la caduta ohmica, cioè per il prodotto fra la corrente e la resistenza della soluzione interposta.

Due accorgimenti la riducono. Il primo è il capillare di Luggin, cioè un tubicino sottile che porta la punta del riferimento a meno di un millimetro dalla superficie dell'elettrodo di lavoro. Il secondo è l'elettrolita di supporto, cioè un sale inerte a concentrazione elevata che abbassa la resistenza della soluzione.

Quando i due accorgimenti non bastano, si misura la resistenza residua e si corregge il dato. I potenziostati moderni la misurano automaticamente con un impulso di corrente e la compensano in tempo reale.

Il quaderno riporta il caso che ha reso la procedura obbligatoria: una serie di curve di polarizzazione su acciaio in soluzione poco conduttiva, dove la caduta ohmica non corretta valeva 0,15 volt a corrente elevata, e le pendenze estratte erano sbagliate di un fattore due.

## Che cosa falsa le misure {#falsa}

Quattro cause, in ordine di frequenza nell'avamposto.

**L'ossigeno disciolto.** Si riduce al catodo a potenziali vicini a quelli di interesse, aggiungendo una corrente che si somma a quella della reazione in studio. Si elimina gorgogliando azoto per dieci minuti prima della misura e mantenendo un battente di azoto durante.

**L'area non nota.** La corrente si riporta sempre come densità, cioè divisa per l'area, e un'area incerta sposta tutto il risultato. Gli elettrodi montati in resina vanno controllati al microscopio per escludere infiltrazioni ai bordi, che creano aree nascoste.

**La contaminazione del riferimento.** Il cloruro di potassio del riferimento esce lentamente dal setto e contamina la soluzione, e specie della soluzione entrano nel riferimento alterandone il potenziale. Per misure lunghe si usa un doppio setto.

**La velocità di scansione.** Una scansione troppo rapida non lascia al sistema il tempo di equilibrarsi, e la curva risultante dipende dalla velocità invece che dal sistema. Il controllo consiste nel ripetere a velocità dimezzata e verificare che la curva non cambi.

## Il confronto con gli altri metodi {#confronto}

Per la corrosione, il potenziostato compete con due metodi più semplici.

Le sonde a perdita di massa danno la velocità media su un periodo lungo, sono economiche e richiedono mesi. Il potenziostato dà la velocità istantanea in un'ora, e la sua estrapolazione a tempi lunghi richiede l'ipotesi che il meccanismo non cambi.

La resistenza di polarizzazione, misurata con un piccolo segnale attorno al potenziale di corrosione, è una versione semplificata della stessa misura, che un apparecchio portatile esegue in campo.

Ivan usa tutti e tre, con la regola che il quaderno prescrive: il potenziostato per confrontare materiali, la resistenza di polarizzazione per il monitoraggio in campo, le sonde a perdita di massa per la verifica a lungo termine. Nessuno dei tre sostituisce gli altri.

## Come si legge una curva di polarizzazione {#legge}

La curva di polarizzazione è il risultato più usato nell'avamposto, e la sua lettura richiede qualche cautela.

Si riporta il potenziale contro il logaritmo del valore assoluto della densità di corrente. La curva ha la forma di una V rovesciata e appiattita, con un minimo al potenziale di corrosione, dove la corrente misurata si annulla perché le due componenti si compensano.

Lontano dal minimo, le due branche diventano rettilinee: sono le rette di Tafel, e le loro pendenze caratterizzano le due reazioni. Estrapolando le due rette fino al potenziale di corrosione si ottiene la corrente di corrosione, cioè la velocità con cui il metallo si ossida in condizioni libere.

Tre controlli accompagnano l'estrapolazione.

Le due branche devono avere almeno una decade di tratto rettilineo, altrimenti l'estrapolazione è arbitraria.

Le due estrapolazioni devono incontrarsi allo stesso potenziale di corrosione misurato, entro pochi millivolt.

Le pendenze devono essere compatibili con i valori attesi per le reazioni in questione, fra 0,03 e 0,12 volt per decade.

Il quaderno riporta l'errore che la procedura ha prodotto una volta: su un campione passivato, la branca anodica non ha tratto rettilineo, perché la corrente è limitata dal film invece che dalla cinetica di trasferimento, e l'estrapolazione aveva dato una corrente di corrosione dieci volte troppo alta.

## Il metodo della resistenza di polarizzazione {#resistenza}

Per il monitoraggio in campo l'avamposto usa una versione semplificata, che richiede un apparecchio portatile invece del potenziostato da banco.

Si applica una piccola perturbazione, di venti millivolt attorno al potenziale di corrosione, e si misura la corrente che ne risulta. Il rapporto fra la perturbazione e la corrente è la resistenza di polarizzazione, e la corrente di corrosione è inversamente proporzionale a essa:

$$i_{\text{corr}} = \frac{B}{R_p} ,$$

dove $B$ è una costante che dipende dalle pendenze di Tafel e vale tipicamente fra 0,02 e 0,05 volt.

Il metodo è rapido, poco invasivo e meno accurato: l'incertezza su $B$ si trasferisce direttamente sul risultato, quindi la misura dà un fattore due invece di un numero. Ivan lo usa per i confronti nel tempo sullo stesso punto, dove l'incertezza su $B$ si elide, e lo considera inaffidabile per confronti fra materiali diversi.

## Domande {#esercizi}

::: esercizio I tre elettrodi [base]
Perché un potenziostato usa tre elettrodi invece di due?
>>> soluzione
Perché se la corrente passasse attraverso l'elettrodo di riferimento ne altererebbe il potenziale. Il controelettrodo porta la corrente, il riferimento misura il potenziale senza portarne, e l'elettrodo di lavoro ospita la reazione in studio.
:::

::: esercizio Il capillare di Luggin [medio]
A che cosa serve avvicinare la punta del riferimento alla superficie dell'elettrodo di lavoro?
>>> soluzione
A ridurre la caduta ohmica nella soluzione interposta, che altrimenti si somma al potenziale controllato e falsa la misura. La caduta è proporzionale alla distanza e alla corrente.
:::

::: esercizio L'ossigeno [medio]
Perché l'ossigeno disciolto falsa le misure catodiche?
>>> soluzione
Perché si riduce a potenziali vicini a quelli di interesse, aggiungendo alla corrente misurata un contributo che non appartiene alla reazione in studio.
:::

::: esercizio I tre metodi [avanzato]
Perché il potenziostato non sostituisce le sonde a perdita di massa?
>>> soluzione
Perché dà la velocità istantanea nelle condizioni della misura, e la sua estrapolazione a tempi lunghi presuppone che il meccanismo resti lo stesso. Le sonde danno la media reale su anni, comprendendo i cambiamenti di condizioni che nessuna misura breve coglie.
:::

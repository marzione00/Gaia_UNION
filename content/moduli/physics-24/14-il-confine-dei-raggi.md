---
id: m14
titolo: Il confine dei raggi
sottotitolo: Limiti del modello, discussi nella galleria buia di una miniera abbandonata alla luce di un puntatore laser e di una lampada frontale, sull'ottica dei raggi che smette di valere quando le aperture diventano piccole, sul limite di risoluzione di ogni strumento, sui colori delle pellicole sottili, sul magnetismo che la fisica classica non sa spiegare e sulla luce che arriva a pacchetti
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: interferenza e diffrazione; riflessione, rifrazione e principio di Fermat; onde elettromagnetiche; materiali magnetici e magnetizzazione; equazioni di Maxwell
fonti: Libro della galassia, capitolo «Induzione elettromagnetica», paragrafi «Ottica geometrica: fase, eiconale e principio di Fermat» e «Ottica fisica: interferenza, coerenza e diffrazione», con la sezione «Risoluzione: perché l'ingrandimento non crea dettaglio»
---
## La galleria {#galleria}

La miniera Tento fu chiusa quando la vena di rame si esaurì, e la sua galleria principale, scavata nella roccia, è oggi un tunnel buio e umido dove l'acqua gocciola dal soffitto. Sindre Aune vi accompagna Tommaso Rizzi per recuperare vecchie lenti di proiettori, e approfitta del buio per mostrargli dove l'ottica dei raggi, che regola la lente del faro, arriva al suo confine.

## Quando le aperture diventano piccole {#diffrazione}

Sindre punta un laser verde contro una fessura che ha aperto stringendo due lame di rasoio. Finché la fessura è larga qualche millimetro, sulla parete in fondo compare una macchia netta, larga quanto la fessura: la luce procede in linea retta, come vuole l'ottica dei raggi. Quando la fessura si stringe a pochi decimi di millimetro, la macchia, invece di restringersi, si allarga, e ai suoi lati compaiono macchie più deboli separate da zone buie. È la diffrazione.

L'ottica dei raggi è il limite delle onde quando la lunghezza d'onda è molto minore di ogni dimensione in gioco. Un'onda che passa attraverso un'apertura di larghezza $a$ si allarga di un angolo dell'ordine di $\lambda/a$, e il primo minimo d'intensità compare dove $a\sin\theta = \lambda$. Con una fessura di 0,1 mm e luce verde di 532 nm l'allargamento è di circa 5 milliradianti: su una parete a dieci metri la macchia centrale è larga dieci centimetri, molto più della fessura. Il principio di Fermat, che seleziona un solo percorso, è un'approssimazione che funziona quando i percorsi vicini interferiscono in modo costruttivo su una zona stretta; con aperture piccole quella zona si allarga, e la luce va dove i raggi non la porterebbero.

## Il limite di ogni strumento {#risoluzione}

La stessa diffrazione fissa il dettaglio più fine che uno strumento ottico può distinguere. Un obiettivo circolare di diametro $D$ trasforma ogni punto luminoso in una piccola macchia, e due punti vicini si confondono quando le loro macchie si sovrappongono. Il criterio di Rayleigh pone il limite alla separazione angolare

$$\theta_R \approx 1{,}22\,\frac{\lambda}{D}.$$

Per l'occhio umano, con una pupilla di tre millimetri e luce di 550 nm, $\theta_R$ vale circa $2{,}2 \times 10^{-4}$ rad, un po' meno di un minuto d'arco: a un chilometro, due lampade distanti meno di una ventina di centimetri sembrano una sola. Ingrandire l'immagine è inutile, perché ingrandisce anche le macchie di diffrazione: l'unico modo di vedere più dettagli è usare un obiettivo più grande o una lunghezza d'onda più corta. È il motivo per cui i telescopi hanno specchi di metri, e i microscopi più potenti usano elettroni invece della luce.

## I colori delle pellicole {#pellicole}

In una pozza sul pavimento della galleria galleggia una macchia d'olio lasciata dai vecchi macchinari, e alla luce della lampada frontale si colora di bande verdi, viola e gialle. L'ottica dei raggi, che segue un raggio riflesso dalla superficie dell'olio e uno dalla superficie dell'acqua sotto di esso, resta muta davanti a quei colori; per spiegarli servono le onde: le due riflessioni percorrono cammini che differiscono del doppio dello spessore della pellicola, e se quella differenza è un numero intero di lunghezze d'onda, tenendo conto dei salti di fase alle riflessioni, le onde si rinforzano; se è un numero semintero, si annullano. Ogni colore ha la sua lunghezza d'onda, e ogni spessore rinforza colori diversi: la macchia d'olio è una mappa dei suoi spessori, misurati in frazioni di micrometro. Le stesse interferenze colorano le bolle di sapone e le ali di alcuni insetti, e i trattamenti antiriflesso delle lenti del faro sfruttano pellicole spesse un quarto di lunghezza d'onda per annullare il riflesso.

## Quando le onde smettono di sommarsi {#nonlineare}

Il laser verde di Sindre nasconde un'altra frontiera. Dentro il puntatore lavora un laser che emette luce infrarossa a 1064 nanometri, e un cristallo che la trasforma in luce verde a 532 nanometri, con frequenza doppia. In un materiale ordinario la polarizzazione degli elettroni è proporzionale al campo dell'onda, e due onde attraversano il materiale sommandosi senza disturbarsi: è il principio di sovrapposizione su cui poggiano l'interferenza e la diffrazione. Con i campi intensissimi di un laser concentrato, in certi cristalli la polarizzazione contiene anche termini proporzionali al quadrato del campo, che oscillano al doppio della frequenza e producono luce di colore nuovo. L'ottica lineare, quella delle lenti e dei reticoli, è il limite di campi deboli; oltre, la luce interagisce con se stessa attraverso la materia.

::: esercizio Il raddoppio [base]
Quale lunghezza d'onda si ottiene raddoppiando la frequenza di un laser a 1550 nm?
>>> soluzione
La lunghezza d'onda si dimezza: 775 nm, nel rosso profondo.
:::

## Il magnetismo che la fisica classica non spiega {#magnetismo}

Sindre raccoglie da terra un vecchio magnete di un motore. Tutta la teoria del percorso spiega il campo di un magnete con correnti microscopiche dentro gli atomi, e i ferromagneti con l'allineamento di quelle correnti. Eppure la fisica classica, da sola, resta senza risposta davanti a due domande: perché gli atomi abbiano un momento magnetico, e perché si allineino. Un teorema dimostrato da Niels Bohr nel 1911 e da Hendrika van Leeuwen nel 1919 mostra anzi che in un sistema classico di cariche in equilibrio termico la magnetizzazione media è sempre nulla. Il magnetismo dei materiali è un effetto quantistico: nasce dallo spin degli elettroni, un momento magnetico intrinseco che non corrisponde a nessuna rotazione classica, e dall'interazione di scambio, che allinea gli spin vicini nel ferro e che si spiega soltanto con il principio di esclusione.

## Quando la teoria è troppo perfetta {#einstein}

Le equazioni di Maxwell hanno una proprietà che i fisici dell'Ottocento trovarono inconciliabile con la meccanica di Newton: prevedono per la luce una velocità $c$ fissata, senza dire rispetto a che cosa. Albert Einstein aprì il suo articolo sulla relatività del 1905 proprio con un esempio di induzione: un magnete e un conduttore in moto relativo producono la stessa corrente, sia che si muova il magnete sia che si muova il conduttore, eppure la teoria dell'epoca descriveva i due casi in modi diversi. La relatività ristretta mostrò che le equazioni di Maxwell erano giuste, e che a dover cambiare era la meccanica.

## La luce a pacchetti {#fotoni}

L'ultimo confine riguarda la luce stessa. Sindre spegne la lampada frontale e lascia acceso soltanto un rivelatore molto sensibile, che quando la luce è debolissima registra scatti separati, uno per volta. A intensità molto basse la luce arriva in pacchetti d'energia, i fotoni, ciascuno con energia proporzionale alla frequenza. L'onda di Maxwell descrive perfettamente la luce quando i fotoni sono moltissimi; quando sono pochi, la descrizione deve diventare quantistica. Il prossimo pianeta del percorso, dedicato ai [fotoni](unit:physics-25), comincia da qui.

## Riassunto {#riassunto}

L'ottica dei raggi è il limite delle onde per lunghezze d'onda molto minori delle aperture; con aperture piccole la diffrazione allarga i fasci di un angolo dell'ordine di $\lambda/a$. La diffrazione fissa il limite di risoluzione di ogni strumento, $1{,}22\lambda/D$, che l'ingrandimento non supera. I colori delle pellicole sottili richiedono l'interferenza delle onde. Il magnetismo dei materiali è un effetto quantistico, dovuto allo spin e all'interazione di scambio; la fisica classica prevede una magnetizzazione nulla all'equilibrio. Le equazioni di Maxwell restano valide nella relatività, che modifica la meccanica; a intensità bassissime la luce rivela la sua natura a pacchetti.

## Domande di controllo {#controllo}

::: esercizio La fessura [base]
Luce di 650 nm attraversa una fessura larga 0,20 mm. A quale angolo compare il primo minimo?
>>> soluzione
$\sin\theta = \lambda/a = 650 \times 10^{-9}/2{,}0 \times 10^{-4} = 3{,}25 \times 10^{-3}$, cioè circa 3,3 milliradianti.
:::

::: esercizio Il telescopio [medio]
Quale separazione angolare minima distingue un telescopio di 20 cm di diametro a 550 nm, e a quale distanza fra due fari, a 10 km, corrisponde?
>>> soluzione
$\theta_R = 1{,}22 \cdot 550 \times 10^{-9}/0{,}20 \approx 3{,}4 \times 10^{-6}$ rad; a 10 km corrispondono circa 3,4 cm.
:::

::: esercizio La pellicola antiriflesso [medio]
Quale spessore deve avere uno strato antiriflesso con indice 1,38 per annullare il riflesso della luce di 550 nm?
>>> soluzione
Un quarto della lunghezza d'onda nello strato: $550/(4 \cdot 1{,}38) \approx 100$ nm.
:::

---
id: m07
titolo: La cassa caduta sul relitto
sottotitolo: Il verbale di un incidente di scarico e i due errori che lo causarono
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: pendolo semplice; dipendenza del periodo da g e dalla lunghezza; periodo e frequenza; isocronismo; limiti del modello ideale (grandi ampiezze, attrito)
fonti: Libro della galassia, capitolo «Oscillazioni armoniche», sezioni 5.2 e 5.5; il verbale e i personaggi sono di fantasia
c-Lg: 6
c-Pg: 2*pi*sqrt(Lg/g)
c-Pexp: 2*Pg
c-half: Pg/2
c-fg: 1/Pg
c-PgE: 2*pi*sqrt(Lg/g0)
c-th: 25*pi/180
c-corr: 1+th^2/16
c-Pbig: Pg*corr
---
## Il verbale {#verbale}

Il relitto che giace nella zona è lo scafo di una vecchia chiatta da carico, danneggiata durante uno scarico e mai riparata. Nel registro della colonia l'incidente è descritto da un verbale breve, che riportiamo nelle sue parti essenziali.

::: storia Verbale dell'incidente
Durante lo scarico della chiatta, la gru del molo sollevava le casse di materiale dalla stiva e le depositava sulla piattaforma accanto. Per guadagnare tempo l'operatore evitava di riportare ogni cassa sulla verticale della piattaforma; la sollevava, la lasciava oscillare appesa al cavo e la sganciava nel punto più lontano dell'oscillazione, quando la cassa si fermava per un istante sopra la piattaforma. Il cavo era lungo sei metri. Con le casse da 400 kg l'operatore aveva cronometrato l'oscillazione completa e aveva imparato ad aspettare il tempo giusto. Quando arrivò una cassa da 800 kg, ragionò che, pesando il doppio, avrebbe oscillato con un periodo doppio, e aspettò il doppio del tempo prima di sganciarla. La cassa cadde sulla coperta della chiatta e la sfondò.
:::

Il compito di questo modulo è trovare gli errori, capire perché sembravano ragionevoli e stabilire che cosa avrebbe dovuto fare l'operatore. Il caso è inventato, ma gli errori sono fra i più comuni nello studio delle oscillazioni.

## Primo errore: la massa e il periodo {#massa}

La cassa appesa alla gru è un pendolo. Se le dimensioni della cassa sono piccole rispetto al cavo e il cavo è teso e quasi inestensibile, il modello del pendolo semplice descrive bene il moto, con periodo

$$T = 2\pi\sqrt{\frac{L}{g}} = 2\pi\sqrt{\frac{{{Lg}}\un{m}}{{{g|2}}\un{m/s^2}}} = {{Pg|2}}\un{s}.$$

Nella formula la massa non compare. La cassa da 800 kg oscilla con lo stesso periodo di quella da 400 kg. L'operatore si aspettava un periodo di {{Pexp|1}} s; il periodo vero era {{Pg|2}} s.

L'errore è plausibile per una ragione profonda. Nella vita quotidiana gli oggetti più pesanti si muovono davvero più lentamente sotto la stessa spinta, e un'altalena con un adulto sembra più «pigra» di una con un bambino. Il caso del pendolo è speciale perché la forza che lo muove è il peso stesso, che raddoppia con la massa: doppia forza su doppia inerzia dà la stessa accelerazione. Per una massa su una molla, invece, la forza viene dalla molla e non dipende dal corpo appeso; lì un corpo più pesante oscilla davvero più lentamente, con un periodo che cresce come la radice della massa. Chi ha in mente le molle applica al pendolo una regola che vale per un altro oscillatore.

C'è anche un secondo strato nell'errore: anche per una molla il periodo crescerebbe con la radice della massa, quindi di un fattore $\sqrt2 \approx 1{,}41$, e mai del doppio. L'operatore ha confuso proporzionalità diretta e proporzionalità alla radice. È un errore di modello matematico, distinto dal primo, che è un errore di modello fisico.

## Secondo errore: quale tempo aspettare {#tempo}

Il secondo errore riguarda la scelta dell'istante. Lasciata oscillare dal bordo della stiva, la cassa raggiunge il punto opposto, sopra la piattaforma, dopo mezzo periodo, e torna al punto di partenza dopo un periodo intero. L'operatore, con le casse leggere, aspettava mezzo periodo: {{half|2}} s. Con la cassa pesante, convinto che il periodo fosse raddoppiato, aspettò il doppio, cioè un periodo intero di quelli veri. In quell'istante la cassa era tornata esattamente sopra la chiatta. Sganciata lì, cadde sulla coperta.

Il disastro è quindi la conseguenza di un ragionamento sbagliato combinato con un fatto vero: il moto del pendolo è periodico. Se l'operatore avesse aspettato un tempo qualunque, la cassa sarebbe caduta in un punto qualunque fra la stiva e la piattaforma; aspettando proprio un periodo, l'ha riportata con precisione al punto di partenza.

::: errore Periodo e frequenza
Un terzo errore, assente dal verbale e frequente negli esercizi, è confondere il periodo con la frequenza. Il periodo della cassa è {{Pg|2}} s; la frequenza è il suo inverso, {{fg|3}} oscillazioni al secondo. Una grandezza che raddoppia fa dimezzare l'altra.
:::

## Che cosa avrebbe dovuto fare {#rimedio}

Un operatore attento avrebbe potuto ragionare in tre modi. Il primo è il calcolo: con la formula del pendolo avrebbe saputo che il periodo dipende soltanto dalla lunghezza del cavo e dalla gravità, e che quindi il tempo d'attesa restava lo stesso per qualunque cassa. Il secondo è la misura: avrebbe potuto cronometrare un'oscillazione della cassa pesante prima di sganciarla, come aveva fatto con quelle leggere. Il terzo, il più semplice, è la regola pratica che si ricava dal modello: con lo stesso cavo, stesso tempo.

Un'ultima precisazione rende il rimedio completo. Per lanciare la cassa sopra la piattaforma, l'operatore la faceva oscillare con un'ampiezza grande, circa 25 gradi. A quell'ampiezza l'approssimazione dei piccoli angoli comincia a cedere e il periodo vero è un poco più lungo di quello della formula: circa {{Pbig|2}} s invece di {{Pg|2}} s, secondo la correzione che il modulo «Modello e limiti» spiega. Per uno sgancio preciso conviene misurare il periodo alle ampiezze effettivamente usate.

## Che cosa cambia sul pianeta {#pianeta}

Lo stesso cavo di sei metri, sulla Terra, darebbe un periodo di {{PgE|2}} s. Gli operatori arrivati dalla Terra con l'abitudine dei porti terrestri trovano su {{pianeta}} oscillazioni più lente, e tendono a sganciare troppo presto. La colonia ha appeso nella cabina della gru una tabella con i periodi corrispondenti alle diverse lunghezze del cavo, calcolati con la gravità del pianeta. È una piccola misura di sicurezza che nasce da una formula.

## Domande di controllo {#controllo}

::: esercizio Il cavo accorciato [base]
Con un cavo lungo un quarto, cioè un metro e mezzo, quanto tempo deve aspettare l'operatore per sganciare la cassa sopra la piattaforma?
>>> soluzione
Il periodo è proporzionale alla radice della lunghezza: con un cavo lungo un quarto il periodo si dimezza. Il mezzo periodo da aspettare diventa la metà di {{half|2}} s. La massa della cassa, ancora una volta, è irrilevante.
:::

::: esercizio La regola sbagliata [medio]
Spiega in due righe perché la regola «doppia massa, doppio periodo» è sbagliata due volte per un pendolo e una volta per una massa su una molla.
>>> soluzione
Per il pendolo il periodo è indipendente dalla massa, quindi la regola sbaglia sia sulla dipendenza sia sul fattore. Per una massa su una molla il periodo dipende dalla massa, ma come la radice quadrata: doppia massa dà un periodo più lungo del fattore $\sqrt2$, e la regola sbaglia soltanto il fattore.
:::

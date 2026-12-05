---
id: m15
titolo: Il masso che testimonia
sottotitolo: Ponte fra la logica, la geologia, la filosofia della scienza e l'informatica, costruito accanto a un masso erratico rimasto in bilico, che con la sola presenza esclude i grandi terremoti del passato, per vedere la contronominale e il controesempio al lavoro fuori dalla matematica
tipo: ponte
livello: applica
minuti: 30
luogo: raro:masso
concetti: inversa e contronominale; controesempio; quantificatori; condizioni necessarie e sufficienti
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico», paragrafi «Una conclusione deve seguire dalle ipotesi» e «Quantificatori, negazioni e controesempi»; K. R. Popper, Logik der Forschung, Springer, Vienna, 1935, uscito alla fine del 1934; J. N. Brune, Precariously balanced rocks and ground-motion maps for Southern California, Bulletin of the Seismological Society of America 86, 1996
c-wk: 535*g
c-wt: 535*9.80665
---
## Un masso in bilico {#masso}

Il Masso di Tonbe pesa circa 535 tonnellate. Un ghiacciaio lo trasportò fin qui e, ritirandosi, lo lasciò appoggiato su una roccia più piccola, in un equilibrio che sembra precario. Con la gravità del pianeta il suo peso vale circa {{wk|0}} kN, contro i {{wt|0}} kN che avrebbe sulla Terra; la condizione di equilibrio però è indipendente dal peso: il masso resta in piedi finché la verticale del suo baricentro cade dentro l'appoggio. Tobia Venturelli vi porta Dario Pescarolo per mostrargli che un sasso può testimoniare in tribunale, se si sa ragionare.

Il ragionamento è questo. Un terremoto con accelerazioni del suolo pari a una frazione apprezzabile della gravità farebbe cadere il masso. Il masso è in piedi. Dunque, da quando il ghiacciaio lo ha lasciato, nessun terremoto così forte ha scosso questa valle.

## La contronominale in geologia {#geologia}

Il ragionamento di Tobia ha una forma precisa. La regola fisica è un'implicazione: «se il suolo trema oltre una certa accelerazione, il masso cade», $T\Rightarrow C$. L'osservazione è la negazione della conseguenza: il masso non è caduto, $\neg C$. La conclusione è la negazione della premessa: nessun tremore oltre quella soglia, $\neg T$. È la contronominale $\neg C\Rightarrow\neg T$ usata come regola di deduzione, che i logici medievali chiamavano *modus tollens*.

Dario prova a ragionare nell'altra direzione: se il masso fosse caduto, potremmo dire che c'è stato un terremoto forte? No, perché un masso cade anche per l'erosione della roccia d'appoggio, per un fulmine, per il gelo nelle fessure. Dalla caduta si risalirebbe alla premessa usando l'inversa, che non è garantita dalla regola. Un masso in piedi dice molto; un masso caduto dice poco.

Sulla Terra i sismologi usano questo ragionamento dagli anni Novanta. In California e nel Nevada hanno censito centinaia di rocce in equilibrio precario, ne hanno stimato con prove di trazione e con modelli l'accelerazione necessaria a farle cadere, e con la datazione delle superfici esposte hanno stimato da quanto tempo sono in bilico. Le rocce rimaste in piedi pongono un limite superiore ai terremoti delle ultime migliaia di anni, e in alcune zone hanno mostrato che le mappe di pericolosità sismica sovrastimavano i movimenti più forti. Le stesse rocce tacciono sui terremoti deboli, incapaci di abbatterle; la loro testimonianza riguarda soltanto ciò che avrebbe fatto cadere.

## La contronominale in filosofia della scienza {#popper}

Nel 1934 il filosofo austriaco Karl Popper pubblicò a Vienna la Logik der Forschung, in cui osservava che le leggi scientifiche hanno la forma di proposizioni universali, «per ogni caso, accade questo», e che nessun numero di casi favorevoli può dimostrarle. Un solo caso contrario, invece, le smentisce. La frase «tutti i cigni sono bianchi» era confermata da secoli di osservazioni europee, e cadde quando nel 1697 una spedizione olandese guidata da Willem de Vlamingh vide cigni neri nell'Australia occidentale.

Per Popper una teoria è scientifica se dichiara quali osservazioni la smentirebbero, cioè se è falsificabile. Il controllo di una teoria è la ricerca di un controesempio: si deduce dalla teoria una previsione, $T\Rightarrow P$, e si controlla $P$. Se $P$ è falsa, la teoria cade per contronominale. Se $P$ è vera, la teoria non è dimostrata, perché affermare la conseguenza non permette di risalire alla premessa; ha soltanto superato una prova. L'asimmetria fra conferma e smentita è la stessa che separa un «per ogni» da un «esiste».

La pratica della scienza è più complicata dello schema. Quando una previsione fallisce, l'errore può stare nella teoria, nello strumento o in un'ipotesi ausiliaria, e gli scienziati devono decidere quale parte abbandonare. Il ragionamento di Tobia sul masso contiene ipotesi di questo tipo: che il masso sia arrivato con il ghiacciaio, prima dei terremoti da escludere, che la roccia d'appoggio non sia stata erosa e ricostruita. La logica garantisce il passaggio; le ipotesi vanno controllate una per una.

## La contronominale in un'aula di giustizia {#alibi}

Un alibi segue lo stesso schema. L'accusa sostiene che l'imputato era nel magazzino alle dieci; la difesa osserva che, se fosse stato lì, la telecamera dell'ingresso lo avrebbe ripreso, e la telecamera non lo ha ripreso. Per contronominale, l'imputato non era nel magazzino. Il ragionamento è valido, e la sua forza dipende interamente dalla regola: se esiste un secondo ingresso senza telecamera, l'implicazione «se era lì, la telecamera lo ha ripreso» è falsa, e la conclusione cade. Gli avvocati attaccano quasi sempre le regole, e quasi mai la logica, perché la logica è inattaccabile e le regole spesso no.

L'errore opposto è altrettanto comune. «Se avesse rubato, avrebbe avuto denaro in tasca; aveva denaro in tasca; quindi ha rubato» usa l'inversa della regola, e da solo non prova nulla, perché il denaro in tasca ha mille spiegazioni. Nei processi, come nella geologia e nella scienza, una conseguenza confermata rende un'ipotesi più credibile, e soltanto una conseguenza smentita la esclude con certezza.

## La contronominale in un programma {#programma}

Dario, che a scuola impara a programmare, nota che il calcolatore della sala radio usa lo stesso schema. Per controllare che tutti i sensori di una stazione funzionino, il programma esamina i sensori uno alla volta e si ferma al primo guasto: un «per ogni» è falso appena si trova un controesempio, e la ricerca può interrompersi. Per controllare che almeno un sensore segnali neve, il programma si ferma al primo sensore che la segnala: un «esiste» è vero appena si trova un testimone. Nei due casi il programma conclude «vero per tutti» o «falso per tutti» soltanto dopo aver esaminato l'intero elenco. La regola sui quantificatori diventa una regola sull'arresto dei cicli.

## Che cosa resta {#bilancio}

Il masso, la teoria scientifica e il programma usano la stessa struttura. Una regola $P\Rightarrow Q$ e l'osservazione di $\neg Q$ permettono di concludere $\neg P$; l'osservazione di $Q$ non permette di concludere $P$. Un controesempio basta a smentire un universale; per confermarlo serve un argomento che copra tutti i casi, oppure l'esame completo di un dominio finito. Tobia annota sul taccuino la posizione del baricentro del masso, misurata con il telemetro, per il catalogo delle rocce in bilico della valle.

## Domande di controllo {#controllo}

::: esercizio Che cosa testimonia [medio]
Un secondo masso, vicino al primo, è caduto. Un collega conclude che nella valle c'è stato un terremoto forte. Che errore commette? Che cosa si può concludere con sicurezza dai due massi insieme?
>>> soluzione
Usa l'inversa della regola: la caduta ha molte cause possibili. Dal masso rimasto in piedi segue, per contronominale, che nessun terremoto abbastanza forte da abbattere il primo masso ha colpito la valle da quando il masso è lì. Il secondo masso, se era meno stabile, può essere caduto per un terremoto più debole o per altre cause.
:::

::: esercizio Una teoria falsificabile [medio]
La frase «ogni geyser della valle erutta entro tre ore dal tramonto» è falsificabile? Quale osservazione la smentirebbe? Quale osservazione la confermerebbe in modo definitivo?
>>> soluzione
È falsificabile: basta osservare un geyser che dopo un tramonto resta fermo per più di tre ore. Nessuna osservazione la conferma in modo definitivo, perché riguarda tutti i tramonti futuri; molte osservazioni favorevoli la rendono soltanto più credibile.
:::

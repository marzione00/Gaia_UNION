---
id: m13
titolo: L'acqua della miniera Marora
sottotitolo: Nei serbatoi di una miniera chiusa resta acqua salata a buon mercato, nella miniera attiva ghiaccio puro e costoso; la miscela più economica che rispetta il limite di sale, il certificato che lo dimostra e dà un prezzo all'acqua in più, e il piano protetto quando la salinità dei serbatoi è nota soltanto entro un intervallo
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: programmazione lineare e certificati; regioni ammissibili e convessità; aritmetica degli intervalli e scelte robuste; grandezze, unità e scale
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Una regione costruita con semipiani», «Il segmento che rimane dentro», «Misure incerte e calcoli con intervalli» e «Una scelta che resiste all'incertezza»; il caso e i suoi numeri sono di fantasia
---
## Il caso {#caso}

La Miniera Marora è stata chiusa otto anni fa, quando il filone di ghiaccio d'acqua si è esaurito. Portare il minerale in orbita costava ormai più di quanto valesse, e così i serbatoi, i container e le macchine sono rimasti dov'erano. Nei serbatoi c'è ancora acqua, sciolta e ricongelata più volte, con molto sale disciolto dalle rocce del vecchio filone. Agenore Mancinelli, che dirige la miniera Solten, l'unica ancora attiva, propone di usarla: fondere il ghiaccio dei serbatoi costa poco, mentre estrarre ghiaccio nuovo costa molto. Ma la colonia {{colonia}} ha bisogno di acqua con poco sale, per le persone e soprattutto per le serre.

Agenore porta il caso alla classe di Romilda Ferracuti, con i numeri del prossimo inverno. La colonia richiede almeno 30 m³ d'acqua alla settimana. L'acqua dei serbatoi di Marora contiene circa 1,2 g di sale per litro, quella della miniera Solten 0,2 g. La miscela non deve superare 0,5 g per litro. Ogni metro cubo da Marora costa 1 unità di lavoro, ogni metro cubo da Solten 3. Solten può fornire al più 25 m³ alla settimana, i rover possono portare da Marora al più 15 m³.

## I vincoli {#vincoli}

Con $x$ metri cubi alla settimana da Marora e $y$ da Solten, Fosca Benvenuti scrive i vincoli e controlla le unità. La richiesta è $x+y\ge30$. Il sale totale, in chilogrammi, è $1{,}2x+0{,}2y$, perché un grammo al litro corrisponde a un chilogrammo al metro cubo; il limite chiede che non superi $0{,}5\,(x+y)$. Semplificando, $0{,}7x\le0{,}3y$, cioè $7x\le3y$. Poi $y\le25$, $x\le15$, e naturalmente $x\ge0$ e $y\ge0$. Si vuole rendere minimo il costo $x+3y$.

Romilda fa notare che il vincolo del sale, scritto come rapporto, sembrava sfuggire ai metodi lineari, perché la concentrazione della miscela è una frazione, con $x$ e $y$ sia sopra sia sotto. Moltiplicando per la quantità totale, che è positiva, il vincolo diventa lineare. La regione ammessa è quindi un'intersezione di semipiani, convessa, e il minimo del costo si cerca nei vertici.

## La miscela più economica {#ottimo}

Il costo diminuisce usando più acqua di Marora, ma il sale lo impedisce oltre una certa quota. Lungo la retta del sale, $x=\tfrac37y$, la quantità totale vale $\tfrac{10}7y$, e per arrivare a 30 m³ servono $y=21$ e $x=9$. La classe controlla gli altri vincoli: $9\le15$ e $21\le25$. Il costo è $9+63=72$ unità alla settimana. Il vertice $(9;21)$ è l'incontro della retta della richiesta con quella del sale.

Agenore chiede se si possa fare meglio. Romilda costruisce il certificato. Si moltiplica il vincolo della richiesta, $x+y\ge30$, per 2,4, e quello del sale, scritto come $3y-7x\ge0$, per 0,2, e si sommano:
$$2{,}4\,(x+y)+0{,}2\,(3y-7x)=x+3y\ge2{,}4\cdot30+0{,}2\cdot0=72.$$
I moltiplicatori sono positivi, e la combinazione dà esattamente il costo. Ogni piano ammesso costa almeno 72. Fosca nota che qui il problema è di minimo, e i vincoli sono scritti con il segno «maggiore o uguale»: il certificato dà un limite inferiore invece che superiore, con la stessa logica delle serre di Ismo.

Il moltiplicatore della richiesta ha un significato concreto. Se la colonia chiedesse un metro cubo in più alla settimana, il costo minimo crescerebbe di 2,4 unità: il nuovo ottimo, sempre sulle due rette, sarebbe $(9{,}3;21{,}7)$, con costo $9{,}3+65{,}1=74{,}4$. È il prezzo marginale dell'acqua, utile per decidere se valga la pena di ridurre i consumi.

## Una salinità incerta {#incertezza}

Lamberto Lucchesini, che ha prelevato campioni da tre serbatoi di Marora, avverte che 1,2 g per litro è una media. L'acqua dei serbatoi è stratificata: il sale si concentra in basso, e la salinità di ciò che i rover porteranno può variare fra 1,0 e 1,4 g per litro, secondo il serbatoio e l'altezza del prelievo.

Romilda chiede di controllare il piano $(9;21)$ con l'aritmetica degli intervalli. Con salinità $s$ fra 1,0 e 1,4, la concentrazione della miscela è $(9s+0{,}2\cdot21)/30$, cioè fra $(9+4{,}2)/30=0{,}44$ e $(12{,}6+4{,}2)/30=0{,}56$ g per litro. Nel caso peggiore il limite di 0,5 è superato. Il piano ottimo per la salinità media non è protetto.

Per un piano che rispetti il limite con ogni salinità ammessa, il vincolo va scritto per il caso più sfavorevole, $s=1{,}4$, poiché $x$ è positivo o nullo: $1{,}4x+0{,}2y\le0{,}5\,(x+y)$, cioè $0{,}9x\le0{,}3y$, cioè $y\ge3x$. Con la richiesta di 30 m³, il nuovo vertice è $x=7{,}5$, $y=22{,}5$, con costo $7{,}5+67{,}5=75$. La miscela ha ora una concentrazione fra $(7{,}5+4{,}5)/30=0{,}40$ e $(10{,}5+4{,}5)/30=0{,}50$ g per litro: sempre entro il limite.

Il certificato del piano protetto si costruisce come prima. Con i moltiplicatori $p$ per la richiesta e $q$ per il nuovo vincolo del sale, $y-3x\ge0$, servono $p-3q=1$ e $p+q=3$: $q=0{,}5$ e $p=2{,}5$. Il limite è $2{,}5\cdot30=75$. La protezione contro l'incertezza costa 3 unità alla settimana, circa il 4%, e il prezzo marginale dell'acqua sale da 2,4 a 2,5.

Fosca nota un'ultima proprietà della regione ammessa. Il piano protetto $(7{,}5;22{,}5)$ e il piano $(5;25)$, che sfrutta tutta la capacità di Solten, sono entrambi protetti, e lo è anche ogni piano intermedio, come la loro media $(6{,}25;23{,}75)$: la regione è convessa, e i vincoli valgono anche per le miscele di piani ammessi. Romilda aggiunge che questo permette di cambiare gradualmente il piano durante l'inverno, passando da una scelta ammessa a un'altra senza mai uscire dalla regione, se le condizioni cambiano.

## La decisione {#decisione}

Agenore riassume per il consiglio della colonia. Usare l'acqua di Marora conviene: anche il piano protetto costa 75 unità, contro le 90 di un piano che usasse soltanto Solten, se Solten potesse fornire 30 m³. In realtà Solten arriva a 25, e senza Marora la richiesta non sarebbe soddisfatta. Il piano protetto preleva 7,5 m³ alla settimana dai serbatoi. Lamberto stima che nei serbatoi restino circa 200 m³ utilizzabili: bastano per circa ventisette settimane, quasi tutto l'inverno.

Fosca aggiunge una proposta: prelevare dai serbatoi soltanto l'acqua degli strati alti, meno salata. Se si potesse garantire una salinità al più di 1,2 g per litro, il piano tornerebbe a $(9;21)$, con costo 72. Romilda la incoraggia a calcolare quanto costerebbe la misura in più necessaria per dare quella garanzia: se costasse meno di 3 unità alla settimana, converrebbe.

## Che cosa resta {#bilancio}

Un problema di miscela si scrive con vincoli lineari, anche quando un limite di concentrazione sembra un rapporto: basta moltiplicare per la quantità totale. Il minimo del costo sta in un vertice, e una combinazione dei vincoli attivi con moltiplicatori positivi lo certifica; i moltiplicatori sono prezzi marginali. Quando un coefficiente è incerto, l'aritmetica degli intervalli mostra se il piano ottimo resta ammesso, e il piano protetto si ottiene scrivendo il vincolo per il caso peggiore. La differenza fra i due costi è il prezzo della sicurezza, da confrontare con il costo di ridurre l'incertezza. Il consiglio approva il piano protetto e il programma di misure proposto da Fosca.

## Domande di controllo {#controllo}

::: esercizio Un limite più severo [avanzato]
Se il limite di sale scendesse a 0,4 g per litro, con la salinità di Marora pari a 1,2, quale sarebbe la miscela più economica per 30 m³? Rispetta la capacità di Solten?
>>> soluzione
Il vincolo diventa $0{,}8x\le0{,}2y$, cioè $y\ge4x$. Con $x+y=30$: $x=6$, $y=24$, costo $6+72=78$. Solten fornisce al più 25, quindi $y=24$ è ammesso.
:::

::: esercizio Il certificato del limite severo [avanzato]
Per il problema dell'esercizio precedente, trova i moltiplicatori della richiesta e del sale che certificano il costo minimo.
>>> soluzione
Con $p\,(x+y)+q\,(y-4x)$ si chiedono $p-4q=1$ e $p+q=3$: $q=0{,}4$, $p=2{,}6$. Il limite è $2{,}6\cdot30=78$.
:::

::: esercizio La concentrazione come intervallo [avanzato]
Per il piano $(8;22)$ e salinità di Marora fra 1,0 e 1,4 g per litro, calcola l'intervallo della concentrazione della miscela. Il piano è protetto?
>>> soluzione
$(8s+4{,}4)/30$ con $s$ fra 1,0 e 1,4: fra $12{,}4/30\approx0{,}41$ e $15{,}6/30=0{,}52$. Nel caso peggiore supera 0,5, e il piano resta esposto: infatti $22<3\cdot8=24$.
:::

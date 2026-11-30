---
id: m15
titolo: Dalle rocce ai dischi
sottotitolo: Ponte costruito fra i cristalli di un affioramento e l'archivio della colonia, per scoprire che un disco rigido registra i dati con la stessa fisica con cui una lava registra il campo, che i granuli troppo piccoli dimenticano per agitazione termica nelle rocce come nei dischi, e che i dischi più recenti scrivono scaldando, come fa una roccia che si raffredda
tipo: ponte
livello: approfondisci
minuti: 40
luogo: raro:cristalli
concetti: ferromagnetismo e domini; isteresi e temperatura di Curie; paleomagnetismo; momento magnetico dell'elettrone
fonti: Libro della galassia, capitolo «Equazioni di Maxwell e magnetismo della materia», paragrafi «Il momento magnetico dell'elettrone», «Ferromagnetismo, domini e isteresi» e «Paleomagnetismo: le rocce che ricordano»; per la storia dei dischi, il Computer History Museum sul disco IBM 350 e sulle testine magnetoresistive, e il comunicato di Seagate del gennaio 2024 sulla registrazione assistita dal calore
---
## Un archivio fra i cristalli {#archivio}

I Cristalli di Zater sono un affioramento di grandi cristalli trasparenti, alcuni lunghi più di un metro, cresciuti in una cavità che l'erosione ha aperto sul fianco di una collina. Costanza Scalzi ci viene per i basalti che li circondano, ricchi di granuli di magnetite, e porta con sé Gioele Albertini. Mentre il trapano raffredda, Gioele le chiede dove finiscano le migliaia di misure del suo laboratorio. In un disco rigido, risponde Costanza, con una copia su nastro nell'archivio di {{colonia}}. Poi aggiunge che il disco e il basalto, a guardarli bene, fanno lo stesso lavoro.

## Bit magnetici {#bit}

Un disco rigido conserva i dati in uno strato sottilissimo di una lega magnetica, depositato su un piatto che ruota. Lo strato è fatto di granuli ferromagnetici larghi pochi nanometri. Una testina di scrittura, una piccola bobina con un nucleo appuntito, produce un campo intenso su una zona minuscola e ne orienta la magnetizzazione in un verso o nell'altro: ogni zona, fatta di qualche decina di granuli, è un bit. Tolto il campo, la magnetizzazione residua resta, grazie al campo coercitivo della lega, scelta per avere un ciclo di isteresi largo, come quello dei materiali duri.

Il primo disco commerciale, il modello 350 dell'IBM, consegnato nel 1956, aveva cinquanta piatti di 24 pollici che giravano a 1200 giri al minuto e conservavano cinque milioni di caratteri, l'equivalente di circa 3,75 milioni di byte. Un disco di oggi, grande come un libro tascabile, ne contiene diversi milioni di volte di più.

## Granuli che dimenticano {#superpara}

Gioele trova il parallelo con le rocce: anche il basalto conserva un orientamento nei suoi granuli. Costanza gli racconta allora un limite che geofisici e ingegneri hanno scoperto, ciascuno per conto suo.

La magnetizzazione di un granulo a dominio unico preferisce alcune direzioni del cristallo, e per passare da un verso all'altro deve superare una barriera di energia proporzionale al volume del granulo, $E=KV$, dove $K$ misura la forza della preferenza. L'agitazione termica tenta di continuo di superare la barriera. Se l'energia della barriera è qualche decina di volte più grande di $kT$, i salti sono così rari che la magnetizzazione resta stabile per secoli o per miliardi di anni. Se il granulo è più piccolo, la barriera cala con il suo volume, i salti diventano frequenti, e il granulo si comporta come un paramagnete con un momento enorme: si allinea a un campo esterno e dimentica tutto appena il campo sparisce. Questo comportamento si chiama **superparamagnetismo**.

Nelle rocce, i granuli di magnetite più piccoli di qualche centesimo di micrometro sono superparamagnetici e non conservano alcun ricordo; per questo i paleomagnetisti cercano rocce con granuli di dimensioni intermedie, abbastanza piccoli da essere domini unici e abbastanza grandi da essere stabili. Nei dischi, rimpicciolire i bit per stiparne di più rende i granuli via via più piccoli, finché l'agitazione termica minaccia di cancellarli. L'unica via d'uscita è aumentare $K$, cioè usare leghe con una preferenza di direzione più forte.

## Scrivere con il calore {#calore}

Le leghe con una $K$ molto alta, come quelle di ferro e platino, hanno però un difetto: il loro campo coercitivo è così grande che nessuna testina riesce a invertirle. La soluzione è stata trovata nella fisica delle lave. Scaldando un materiale ferromagnetico, il campo coercitivo cala, e vicino alla temperatura di Curie quasi si annulla. Nel gennaio del 2024 l'azienda Seagate ha annunciato dischi da 30 terabyte, consegnati da quei mesi ai grandi centri di calcolo, che usano la registrazione assistita dal calore: un minuscolo laser, montato sulla testina, scalda per un istante la zona da scrivere, il campo della testina la orienta mentre è calda, e raffreddandosi in pochi miliardesimi di secondo la zona conserva l'orientazione. È una magnetizzazione termoresidua, prodotta a comando, nanometro per nanometro.

## Leggere con lo spin {#lettura}

Resta la lettura. I primi dischi leggevano i bit per induzione: il campo di ogni bit che scorreva sotto la testina induceva una piccola tensione in una bobina. Con bit sempre più piccoli il segnale diventò troppo debole. Nel 1988 Albert Fert, in Francia, e Peter Grünberg, in Germania, scoprirono in modo indipendente che una pila di strati di ferro e cromo spessi pochi atomi cambia molto la sua resistenza elettrica a seconda che le magnetizzazioni degli strati di ferro siano parallele o opposte. La ragione sta nello spin degli elettroni di conduzione: quelli con il momento magnetico allineato alla magnetizzazione di uno strato lo attraversano più facilmente degli altri. Il fenomeno, chiamato **magnetoresistenza gigante**, arrivò nelle testine dei dischi già nel 1997, e nel 2007 valse a Fert e Grünberg il premio Nobel per la fisica.

Il momento magnetico dell'elettrone, che Stern e Gerlach videro dividere in due un fascio d'argento, è così diventato, con le testine a magnetoresistenza e con quelle che le hanno seguite, il cuore della lettura di quasi tutti i dischi rigidi costruiti da allora.

## Il nastro dell'archivio {#nastro}

La copia di sicurezza delle misure di Costanza non sta su un disco. L'archivio di {{colonia}} conserva i dati su nastri magnetici, avvolti in cassette e chiusi in armadi. Il nastro usa la stessa fisica del disco, con granuli magnetici su una pellicola di plastica che scorre sotto una testina, ma ha due vantaggi per un archivio: costa poco per ogni byte e, una volta riposto, resta scollegato da ogni rete e da ogni guasto elettrico. I suoi nemici sono il calore, che avvicina i granuli all'oblio termico e degrada la pellicola, e l'umidità. Per questo l'archivio della colonia sta in un modulo interrato, a una temperatura fresca e costante, e i nastri vengono ricopiati ogni pochi anni su supporti nuovi.

## Il ritorno al basalto {#ritorno}

Gioele riassume il ponte. Una lava che si raffredda nel campo della dinamo e un disco che si raffredda nel campo della testina fanno la stessa cosa: bloccano una magnetizzazione mentre il materiale scende sotto la temperatura a cui il campo coercitivo diventa grande. In entrambi i casi la memoria dipende dalla dimensione dei granuli e dalla barriera che li separa dall'oblio. Costanza aggiunge una differenza: un disco promette qualche decina d'anni, il basalto di Zater ha mantenuto la promessa per più di quattro miliardi.

## Domande di controllo {#controllo}

::: esercizio Il primo disco [base]
Il disco IBM 350 conservava circa 3,75 milioni di byte su cinquanta piatti. Quanti byte per piatto? Quante volte di più contiene un disco moderno da 30 terabyte, cioè $3\times10^{13}$ byte?
>>> soluzione
$3{,}75\times10^6/50=7{,}5\times10^4$ byte per piatto. Il rapporto fra le capacità totali vale $3\times10^{13}/3{,}75\times10^6\approx8\times10^6$.
:::

::: esercizio La barriera del granulo [medio]
Un granulo cubico di 8 nm di lato ha $K=5\times10^5$ J/m³. Quanto vale la barriera $KV$, e quante volte supera $kT$ a 300 K? E per un granulo di 6 nm?
>>> soluzione
$V=5{,}12\times10^{-25}$ m³ e $KV\approx2{,}6\times10^{-19}$ J; $kT\approx4{,}1\times10^{-21}$ J, e il rapporto vale circa 62. Per 6 nm, $V=2{,}16\times10^{-25}$ m³ e il rapporto scende a circa 26: il granulo è molto meno stabile.
:::

::: esercizio La scrittura a caldo [avanzato]
In una lega per la registrazione assistita dal calore la barriera vale 80 volte $kT$ a 300 K. Scaldata a 700 K, la sua $K$ si riduce a un decimo. Quanto vale il rapporto fra barriera e $kT$ durante la scrittura?
>>> soluzione
La barriera diventa 8 volte $kT_{300}$, e $kT$ a 700 K è $7/3$ volte quello a 300 K: il rapporto vale $8\times3/7\approx3{,}4$, e la zona si inverte con facilità.
:::

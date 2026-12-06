---
id: m13
titolo: Le pompe della miniera Riri
sottotitolo: Caso di studio su un regolatore di livello che faceva oscillare l'acqua in una miniera costiera, ricostruito con le iterazioni; il fattore di correzione e la stabilità del punto fisso, il ritardo di un sensore che cambia la ricorrenza, le radici che decidono la crescita delle oscillazioni, il ciclo prodotto dal limite delle pompe e la scelta del rimedio
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: orbite e punti fissi; stabilità e derivata nel punto fisso; cicli e moltiplicatore; contrazioni e stime dell'errore; biforcazioni
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «Orbite, punti fissi e costruzione a ragnatela», «Una pendenza misura l'effetto delle perturbazioni» e «Quando un equilibrio lascia posto a un ciclo»; il regolatore, i livelli e le decisioni sono di fantasia
---
## Una vasca di dragaggio sotto il livello del mare {#miniera}

La miniera Riri fu chiusa sei anni fa, quando il filone di minerale dei fondali costieri si esaurì: portare il carico in orbita richiedeva di superare la velocità di fuga del pianeta, 14,6 chilometri al secondo, e con un filone povero il costo superava il valore del minerale. Nella vasca di dragaggio, scavata sotto il livello del mare e protetta da un argine, sono rimasti i serbatoi, i container e le pompe ferme. Ezio Marangon, che oggi dirige per la colonia {{colonia}} la miniera Marri, lavorava qui come tecnico e porta la classe di Benvenuta Lazzarotto a vedere le pompe. Racconta un problema che negli ultimi anni di attività tormentò la miniera: il livello dell'acqua nella vasca oscillava, le pompe si consumavano, e due volte l'acqua invase la galleria più bassa.

## Il regolatore originale {#regolatore}

L'acqua di mare filtrava attraverso l'argine, e le pompe la rimandavano fuori. Un regolatore misurava il livello ogni minuto e regolava la portata delle pompe in proporzione allo scarto dal livello desiderato. Indicando con $e_n$ lo scarto al minuto $n$, in centimetri, e con $k$ il fattore di correzione, il livello seguiva la ricorrenza
$$e_{n+1}=e_n-k\,e_n=(1-k)\,e_n.$$
Benvenuta riconosce un'iterazione affine con punto fisso zero, lo scarto nullo. Lo scarto si riduce se $|1-k|<1$, cioè per $0<k<2$. Con $k$ fra 0 e 1 il livello si avvicina all'obiettivo da un solo lato; con $k=1$ lo raggiunge in un passo; con $k$ fra 1 e 2 lo supera e torna indietro, alternando i lati con oscillazioni che si smorzano; con $k>2$ le oscillazioni crescono.

Dopo una mareggiata, i tecnici portarono $k$ a 1,6 per far reagire le pompe più in fretta. Con uno scarto iniziale di 10 centimetri il livello passava a $-6$, poi a $3{,}6$, poi a $-2{,}2$: il fattore $1-k=-0{,}6$ faceva oscillare il livello, ma l'oscillazione si smorzava. Soravi, studente che viene dal {{villaggio}}, osserva che la regolazione era più nervosa ma ancora stabile.

## Un sensore in ritardo {#ritardo}

Il problema cominciò quando il vecchio sensore fu sostituito con uno più preciso, montato in fondo a un tubo di calma che smorzava le onde. Il nuovo sensore era più affidabile, ma la sua lettura arrivava al regolatore con un minuto di ritardo. La correzione applicata al minuto $n$ usava quindi lo scarto del minuto precedente:
$$e_{n+1}=e_n-k\,e_{n-1}.$$
Benvenuta mostra alla classe che cosa cambia. La nuova ricorrenza coinvolge due valori passati, e le sue soluzioni sono combinazioni di potenze $\lambda^n$, dove $\lambda$ risolve l'equazione $\lambda^2-\lambda+k=0$. Lo scarto si smorza soltanto se entrambe le radici hanno modulo minore di 1. Per $k>\frac14$ le radici sono complesse coniugate, e il loro modulo è $\sqrt k$, perché il prodotto delle radici vale $k$. La condizione diventa $k<1$: il ritardo di un minuto ha dimezzato l'intervallo dei fattori accettabili.

Con $k=1{,}6$ il modulo vale $\sqrt{1{,}6}\approx1{,}26$, e ogni minuto l'oscillazione cresce del 26 per cento. Ezio ricorda i registri: partendo da 10 centimetri lo scarto passava a $-6$, poi a $-22$, poi a $-12$, poi a $23$, poi a $43$. Il regolatore, che con il vecchio sensore era stabile, era diventato instabile per il solo ritardo.

## Un ciclo creato dal limite delle pompe {#ciclo}

La crescita dell'oscillazione aveva però un limite. Le pompe avevano una portata massima, che in un minuto poteva correggere al più 15 centimetri. Benvenuta inserisce il limite nella ricorrenza: la correzione è $k\,e_{n-1}$, ma tagliata a $\pm15$. Dopo qualche decina di minuti il livello si assesta su una sequenza che si ripete ogni sei minuti: $15$, $15$, $0$, $-15$, $-15$, $0$, poi di nuovo 15. È un ciclo attrattivo, prodotto dalla non linearità del limite.

Soravi riconosce l'andamento della mappa logistica: un punto fisso che perde la stabilità lascia il posto a un'orbita periodica, e la periodicità nasce dalla parte non lineare del modello. Ezio aggiunge le conseguenze pratiche: le pompe passavano ogni tre minuti dal massimo in un verso al massimo nell'altro, i motori si surriscaldavano, e quando un'onda di mareggiata si sommava alla fase alta del ciclo l'acqua superava la soglia della galleria inferiore.

## Le soluzioni discusse {#decisione}

Il consiglio della miniera discusse tre rimedi, e Benvenuta chiede alla classe di valutarli con la ricorrenza.

Il primo rimedio era tornare al vecchio sensore, senza ritardo. La ricorrenza tornava $e_{n+1}=(1-k)e_n$, stabile per $k=1{,}6$, ma il vecchio sensore era disturbato dalle onde, e le sue letture facevano agire le pompe a vuoto. Il secondo rimedio era ridurre il fattore di correzione mantenendo il nuovo sensore. Con $k=0{,}5$ le radici hanno modulo $\sqrt{0{,}5}\approx0{,}71$, e lo scarto si smorza oscillando: 10, 10, 5, 0, $-2{,}5$, $-2{,}5$, poi valori sempre più piccoli. Con $k=\frac14$ le due radici coincidono in $\frac12$, e lo scarto scende senza oscillare: 10, 10, 7,5, 5, 3,1, 1,9. Il terzo rimedio era un regolatore più complesso, che prevedeva lo scarto del minuto corrente a partire dalla lettura ritardata e dalla correzione appena applicata.

Il consiglio scelse il secondo rimedio, con $k=0{,}25$, perché si poteva applicare cambiando un solo numero. Le oscillazioni sparirono, e il livello tornava all'obiettivo in circa otto minuti dopo un disturbo. Ezio ammette che la scelta fu presa per tentativi, provando diversi valori di $k$ sul regolatore in funzione, e che nessuno all'epoca scrisse l'equazione delle radici.

## Che cosa il caso insegna {#lezione}

La classe raccoglie tre lezioni. La prima: la stabilità di un punto fisso dipende da tutto il percorso dell'informazione, e un ritardo, anche con uno strumento più preciso, cambia l'iterazione e può rendere instabile ciò che era stabile. La seconda: per ricorrenze lineari la stabilità si legge nelle radici dell'equazione associata, che svolgono il ruolo della derivata nel punto fisso. La terza: i limiti fisici, come la portata massima delle pompe, trasformano una crescita senza fine in un ciclo, che può essere stabile e dannoso insieme. Benvenuta aggiunge che il caso si sarebbe potuto prevedere con una pagina di calcoli, prima di installare il nuovo sensore.

## Domande di controllo {#controllo}

::: esercizio Il fattore senza ritardo [base]
Con il regolatore senza ritardo e $k=0{,}7$, quanto vale lo scarto dopo tre minuti se all'inizio è di 20 centimetri? Il livello oscilla?
>>> soluzione
$e_3=(1-0{,}7)^3\cdot20=0{,}027\cdot20=0{,}54$ centimetri. Il fattore $0{,}3$ è positivo, quindi lo scarto si riduce senza cambiare segno.
:::

::: esercizio Il limite con il ritardo [medio]
Per quale intervallo di valori di $k$ il regolatore con un minuto di ritardo è stabile? Per quali valori lo scarto si smorza senza oscillare?
>>> soluzione
Le radici di $\lambda^2-\lambda+k=0$ hanno modulo minore di 1 per $0<k<1$. Sono reali, e lo scarto non oscilla, per $k\le\frac14$; per $\frac14<k<1$ sono complesse e lo scarto si smorza oscillando.
:::

::: esercizio La velocità di smorzamento [medio]
Con il ritardo e $k=0{,}5$, di quale fattore si riduce in media l'ampiezza dell'oscillazione ogni minuto? Dopo quanti minuti si riduce a meno di un centesimo?
>>> soluzione
Il modulo delle radici è $\sqrt{0{,}5}\approx0{,}707$. Serve $0{,}707^n<0{,}01$, cioè $n>\ln100/\ln\sqrt2\approx13{,}3$: circa 14 minuti.
:::

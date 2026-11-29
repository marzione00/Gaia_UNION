---
id: m01
titolo: Girare
sottotitolo: Angoli, velocità angolari e accelerazioni angolari, il legame fra la rotazione e il moto dei singoli punti e l'idea di corpo rigido, imparati sotto le pale della turbina che dà energia alla colonia
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: posizione e velocità angolare; accelerazione angolare; relazione fra grandezze angolari e lineari; corpo rigido; rotazione del pianeta
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafo «Cinematica angolare e corpi rigidi»; D. Halliday, R. Resnick, J. Walker, Fondamenti di fisica, capitolo 10
c-om: 15*2*pi/60
c-vt: 15*2*pi/60*20
c-vm: 15*2*pi/60*5
c-ac: (15*2*pi/60)^2*20
c-acg: (15*2*pi/60)^2*20/g
c-al: -(15*2*pi/60)/40
c-th: 0.5*(15*2*pi/60)*40
c-gi: 0.5*(15*2*pi/60)*40/(2*pi)
c-op: 2*pi/(dayH*3600)
c-ve: 2*pi*R*1000/(dayH*3600)
c-vte: 2*pi*6371000/86164
c-acp: (2*pi/(dayH*3600))^2*R*1000
---
## Le pale sulla duna {#pale}

Sulla cresta della duna più alta, a nord di {{colonia}}, girano le tre turbine eoliche che danno alla colonia gran parte della sua energia. Ognuna ha tre pale lunghe venti metri, montate su un mozzo in cima a una torre. Henrik Aalto, l'ingegnere che le cura, sale ogni settimana sulla navicella per controllare i cuscinetti, e quella mattina porta con sé Ravi Menon, uno studente che costruisce trottole e vuole capire come si descrive una cosa che gira.

Dalla navicella, la domanda di Ravi diventa concreta. Le pale girano piano, un giro ogni quattro secondi, eppure la punta di ciascuna fischia nell'aria, mentre la parte vicino al mozzo sembra quasi ferma. Tutte le parti della pala compiono lo stesso giro nello stesso tempo; perché si muovono a velocità così diverse? Per rispondere servono grandezze nuove, adatte a un moto in cui ogni punto descrive un cerchio.

## L'angolo in radianti {#radianti}

La posizione di una pala si descrive con un angolo, misurato a partire da una direzione di riferimento, per esempio la verticale. In fisica l'angolo si misura quasi sempre in radianti: l'angolo in radianti è il rapporto fra la lunghezza dell'arco descritto da un punto e la distanza del punto dall'asse,

$$ \theta = \frac{s}{r} . $$

Un giro completo corrisponde a un arco pari alla circonferenza, $2\pi r$, e quindi a $2\pi$ radianti, circa 6,28. Un radiante vale circa 57,3 gradi. Il vantaggio del radiante è proprio la sua definizione: l'arco percorso da un punto è l'angolo per la distanza dall'asse, senza fattori di conversione.

## La velocità angolare {#velocita}

La rapidità della rotazione si misura con la velocità angolare, l'angolo descritto nell'unità di tempo:

$$ \omega = \frac{\Delta\theta}{\Delta t} , $$

in radianti al secondo. Gli ingegneri usano spesso i giri al minuto. Le pale di Henrik compiono quindici giri al minuto: quindici volte $2\pi$ radianti in sessanta secondi, cioè circa {{om|3}} rad/s. Il periodo, il tempo di un giro, vale quattro secondi; la frequenza, il numero di giri al secondo, un quarto di giro al secondo. Le tre grandezze sono legate: $\omega = 2\pi/T = 2\pi f$.

## Dalla rotazione al moto dei punti {#punti}

Ora la risposta alla domanda di Ravi. In un intervallo di tempo, tutta la pala ruota dello stesso angolo; un punto a distanza $r$ dall'asse percorre un arco pari all'angolo per $r$. Dividendo per il tempo, la velocità del punto lungo la sua circonferenza è

$$ v = \omega\, r . $$

La velocità cresce in proporzione alla distanza dall'asse. La punta della pala, a venti metri, viaggia a circa {{vt|1}} m/s, più di cento chilometri all'ora; un punto a cinque metri dal mozzo viaggia a circa {{vm|1}} m/s. Il fischio delle punte viene da lì: sono le parti più veloci della macchina, e le pale delle turbine sono progettate perché la loro punta non superi certe velocità, oltre le quali il rumore e l'usura crescono rapidamente.

Ogni punto della pala, inoltre, percorre una circonferenza, e ha quindi un'accelerazione diretta verso il centro, l'accelerazione centripeta, che vale $v^2/r$, cioè $\omega^2 r$. Alla punta della pala vale circa {{ac|1}} m/s², circa {{acg|1}} volte la gravità del pianeta. Il materiale della pala deve reggere la forza necessaria a mantenere ogni sua parte sulla circonferenza, e quella forza è massima vicino al mozzo, dove la pala deve trattenere tutto ciò che sta più all'esterno.

## Il corpo rigido {#rigido}

La descrizione con un solo angolo funziona perché la pala è un corpo rigido: le distanze fra i suoi punti non cambiano. In un corpo rigido che ruota attorno a un asse fisso, tutti i punti hanno lo stesso angolo, la stessa velocità angolare e la stessa accelerazione angolare; differiscono soltanto per la distanza dall'asse, che decide la velocità e l'accelerazione di ciascuno. Un solo numero descrive il moto di miliardi di atomi.

Nessun corpo reale è perfettamente rigido. Le pale di Henrik, lunghe e sottili, si flettono sotto il vento e vibrano; un pattinatore che allarga le braccia cambia la distanza delle sue parti dall'asse. Il modello del corpo rigido è un'approssimazione, ottima per un volano d'acciaio o una ruota, accettabile per una pala, inadatta per un corpo che cambia forma mentre ruota.

## L'accelerazione angolare {#accelerazione}

Quando il vento cala, le pale rallentano. La rapidità con cui cambia la velocità angolare è l'accelerazione angolare,

$$ \alpha = \frac{\Delta\omega}{\Delta t} , $$

in radianti al secondo quadrato. Un punto a distanza $r$ dall'asse ha, oltre all'accelerazione centripeta, un'accelerazione lungo la sua circonferenza, l'accelerazione tangenziale, che vale $\alpha\, r$.

Se il freno della turbina porta le pale da quindici giri al minuto a zero in quaranta secondi, con un rallentamento uniforme, l'accelerazione angolare vale circa {{al|4}} rad/s². Le leggi del moto uniformemente accelerato valgono anche per la rotazione, con l'angolo al posto della posizione, la velocità angolare al posto della velocità e l'accelerazione angolare al posto dell'accelerazione:

$$ \omega = \omega_0 + \alpha\, t , \qquad \theta = \omega_0\, t + \tfrac12\,\alpha\, t^2 . $$

Durante la frenata le pale descrivono un angolo di circa {{th|1}} radianti, cioè circa {{gi|0}} giri, prima di fermarsi. Henrik usa questo numero per decidere da quale posizione cominciare a frenare se vuole fermare una pala in verticale per un'ispezione.

## Misurare una rotazione {#misurare}

Ravi chiede come si misura la velocità angolare delle pale. Henrik gli mostra tre metodi, ciascuno adatto a un caso diverso. Il più semplice è cronometrare dieci giri e dividere: funziona per le pale, che girano piano, e il conto dà il periodo con un errore di qualche centesimo di secondo. Per la trottola, che compie venti giri al secondo, il cronometro è inutile, e serve uno stroboscopio, una lampada che lampeggia a una frequenza regolabile. Quando la frequenza dei lampi coincide con quella dei giri, un segno sulla trottola appare fermo, illuminato sempre nella stessa posizione, e la manopola della lampada indica la frequenza. Il terzo metodo è quello della turbina stessa: un disco forato montato sull'albero interrompe a ogni foro il raggio di una fotocellula, e un piccolo calcolatore conta gli impulsi al secondo e li converte in giri al minuto. È il principio dei contagiri delle automobili e delle biciclette.

Lo stroboscopio nasconde una trappola che Ravi scopre subito. Se la lampada lampeggia a metà della frequenza dei giri, la trottola compie esattamente due giri fra un lampo e l'altro, e il segno appare di nuovo fermo. La frequenza giusta è la più alta per cui il segno resta immobile: con frequenze doppie il segno compare in due posizioni opposte. Lo stesso effetto fa sembrare ferme, o addirittura girare all'indietro, le ruote delle automobili riprese da una telecamera.

## Un verso per la rotazione {#verso}

Una rotazione ha anche un verso, orario o antiorario, e un asse. Per descriverli in un solo oggetto, i fisici associano alla velocità angolare un vettore diretto lungo l'asse di rotazione, con il verso dato dalla regola della mano destra: chiudendo le dita della mano destra nel verso della rotazione, il pollice indica il verso del vettore. Per le pale di Henrik, che girano in un piano verticale, il vettore è orizzontale, lungo l'asse del mozzo. La convenzione sembra arbitraria, ed è arbitraria, ma permette di trattare le rotazioni con le regole dei vettori, e i moduli successivi la usano per il momento angolare.

## La rotazione del pianeta {#pianeta}

Anche il pianeta è un corpo che ruota, quasi rigido. Su {{pianeta}} il giorno dura circa {{dayH|1}} ore, e la velocità angolare di rotazione vale circa {{op}} rad/s. Un punto dell'equatore, a una distanza dall'asse pari al raggio del pianeta, si muove a circa {{ve|0}} m/s, più veloce di un punto dell'equatore terrestre, che si muove a circa {{vte|0}} m/s. L'accelerazione centripeta all'equatore vale circa {{acp|3}} m/s², una piccola frazione della gravità, che riduce di poco il peso apparente dei corpi all'equatore rispetto ai poli.

Il giorno breve del pianeta ha conseguenze sulla vita della colonia: il sole sorge e tramonta più spesso che sulla Terra, e le turbine, le serre e i turni di lavoro sono organizzati su giornate di diciotto ore. L'asse del pianeta è quasi perpendicolare al piano dell'orbita, inclinato di un paio di gradi, e le stagioni dipendono soprattutto dalla distanza dalla stella, che cambia lungo un'orbita lunga e lenta.

## Che cosa portare con sé {#portare}

La rotazione di un corpo rigido attorno a un asse fisso si descrive con un angolo in radianti, una velocità angolare e un'accelerazione angolare, le stesse per tutti i punti del corpo. Un punto a distanza $r$ dall'asse ha una velocità $\omega r$, un'accelerazione centripeta $\omega^2 r$ e un'accelerazione tangenziale $\alpha r$. Le leggi del moto uniformemente accelerato valgono anche per la rotazione, con le grandezze angolari al posto di quelle lineari. Il libro della galassia sviluppa questi temi nel paragrafo [«Cinematica angolare e corpi rigidi»](unit:physics-10#s-2-20-1).

## Domande di controllo {#controllo}

::: esercizio I giri della trottola [base]
La trottola di Ravi gira a 1200 giri al minuto. Quanto vale la sua velocità angolare in radianti al secondo? Quanto vale la velocità di un punto del bordo, a 3 cm dall'asse?
>>> soluzione
$\omega = 1200 \times 2\pi/60 \approx 126$ rad/s. Al bordo, $v = 126 \times 0{,}03 \approx 3{,}8$ m/s.
:::

::: esercizio La turbina che parte [medio]
Al mattino la turbina parte da ferma e raggiunge 15 giri al minuto in 60 s, con un'accelerazione angolare costante. Quanto vale l'accelerazione angolare? Quanti giri compie nel frattempo?
>>> soluzione
$\alpha = 1{,}571/60 \approx 0{,}026$ rad/s². L'angolo vale $\tfrac12 \times 1{,}571 \times 60 \approx 47{,}1$ rad, circa 7,5 giri.
:::

::: esercizio Le due accelerazioni [medio]
Durante la frenata della turbina, quando la velocità angolare è scesa a metà, quanto valgono l'accelerazione centripeta e quella tangenziale della punta di una pala?
>>> soluzione
Con $\omega \approx 0{,}785$ rad/s, la centripeta vale $0{,}785^2 \times 20 \approx 12{,}3$ m/s². La tangenziale vale $0{,}0393 \times 20 \approx 0{,}79$ m/s², molto più piccola.
:::

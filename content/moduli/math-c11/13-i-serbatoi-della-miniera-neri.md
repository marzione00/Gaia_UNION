---
id: m13
titolo: I serbatoi della miniera Neri
sottotitolo: Una miniera chiusa lascia serbatoi cilindrici che la colonia vorrebbe riusare; a parità di volume la sfera espone la superficie minore e disperde meno calore, ma il pianale del rover non la lascia passare, l'isolante allarga le misure e la scelta finale nasce dal confronto fra geometria, vincoli e dati che bastano
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: prismi e cilindri; sfera e principio di Cavalieri; leggi di scala per aree e volumi; dati sufficienti e costruzioni ausiliarie; circonferenza e cerchio
fonti: Matematica di base, dispensa del corso, capitolo «Geometria elementare», paragrafi «Solidi: superfici e volumi», «Progettare una misura e controllare le unità» e «Dati sufficienti e costruzioni ausiliarie»; le misure dei serbatoi e del rover sono di fantasia
---
## Una miniera chiusa {#miniera}

La Fodina Neri fu abbandonata diciassette anni fa, quando il filone di minerale e terre rare si esaurì. Ogni carico spedito in orbita doveva superare la velocità di fuga del pianeta, e alla fine la spedizione costava più di quanto valesse il minerale. Sul piazzale sono rimasti container, macchine ferme e serbatoi. Agostina Ferrante, che ha lavorato qui prima di passare alla Fodina Neel, conosce i serbatoi: tre cilindri d'acciaio coricati, ciascuno con raggio interno 1,5 m e lunghezza 7,0 m.

La colonia {{colonia}} ha bisogno di una riserva d'acqua di 100 m³ per il nuovo modulo della scuola. Ottorino Pagliarini deve decidere se riusare due dei vecchi serbatoi o costruirne di nuovi, e chiede alla classe di Ersilia Mancuso di preparare il confronto. All'esterno la temperatura media è di {{Tc|0}} gradi, e l'acqua va tenuta liquida: il calore disperso attraverso le pareti dovrà essere reintegrato, ed è proporzionale, a parità di isolante, alla superficie del serbatoio.

## I vecchi serbatoi {#vecchi}

Un serbatoio cilindrico di raggio 1,5 m e lunghezza 7,0 m contiene $\pi\cdot1{,}5^2\cdot7{,}0\approx49{,}5$ m³, e due ne contengono circa 99 m³, quanto basta. La superficie di ciascuno, fondi compresi, è
$$2\pi\cdot1{,}5\cdot7{,}0+2\pi\cdot1{,}5^2\approx66{,}0+14{,}1=80{,}1\ \text{m}^2,$$
e per due serbatoi 160 m².

## Quale forma disperde meno {#forme}

Damiano Casadei chiede quale forma, a parità di volume, avrebbe la superficie più piccola. La classe confronta quattro forme per un volume di 50 m³.

- Una sfera: $\tfrac43\pi r^3=50$ dà $r\approx2{,}29$ m e una superficie $4\pi r^2\approx65{,}6$ m².
- Un cilindro alto quanto il suo diametro, $h=2r$: $2\pi r^3=50$ dà $r\approx2{,}00$ m e una superficie $2\pi rh+2\pi r^2=6\pi r^2\approx75{,}1$ m².
- Un cubo: lato $\sqrt[3]{50}\approx3{,}68$ m, superficie $6\cdot3{,}68^2\approx81{,}4$ m².
- Il vecchio serbatoio, allungato: 80,1 m² per 49,5 m³.

La sfera vince, con circa il 18% di superficie in meno del vecchio serbatoio. Il cilindro con altezza uguale al diametro è il migliore fra i cilindri, e il vecchio, quasi due volte e mezzo più lungo che largo, ne perde un poco. Ersilia ricorda che la sfera è la forma che, fra tutti i solidi con lo stesso volume, ha la superficie minore: una proprietà nota fin dall'antichità e dimostrata in modo completo soltanto nell'Ottocento.

## Il vincolo del rover {#rover}

Agostina introduce un dato che il confronto ignorava. Il serbatoio deve viaggiare dalla Fodina Neri alla colonia sul pianale di un rover, largo 3,2 m e lungo 8,0 m, e i corridoi della colonia non lasciano passare carichi più larghi. La sfera da 50 m³ ha un diametro di 4,57 m, il cilindro con $h=2r$ un diametro di 4,0 m: nessuno dei due passa. Una sfera da 25 m³, la metà, avrebbe diametro 3,63 m, e neppure lei passa.

La sfera più grande che sta sul pianale ha diametro 3,0 m, lasciando un margine per gli ancoraggi: contiene $\tfrac43\pi\cdot1{,}5^3\approx14{,}1$ m³, e per 100 m³ ne servirebbero otto, con una superficie complessiva di $8\cdot4\pi\cdot1{,}5^2\approx226$ m². Molte sfere piccole disperdono più di due cilindri grandi, perché la superficie per unità di volume cresce quando le dimensioni diminuiscono: per una sfera è $3/r$.

Il cilindro più largo che sta sul pianale ha raggio 1,6 m. Per 50 m³ deve essere lungo $50/(\pi\cdot1{,}6^2)\approx6{,}22$ m, e la sua superficie è circa 78,6 m², meno del 2% in meno dei vecchi serbatoi. Il guadagno non giustifica la costruzione di serbatoi nuovi.

## Un serbatoio solo o due {#uno-due}

Damiano propone un serbatoio unico da 100 m³, montato sul posto. Per forme simili la superficie cresce come il volume elevato a due terzi: raddoppiando il volume, la superficie cresce di $2^{2/3}\approx1{,}59$ volte. Un serbatoio solo, simile a uno dei vecchi ma con volume doppio, avrebbe circa $80{,}1\cdot1{,}59\approx127$ m² invece di 160 m², un quinto in meno. Agostina obietta che un serbatoio unico andrebbe saldato nella colonia a partire da lamiere, con tempi e costi molto superiori, e che due serbatoi permettono di svuotarne uno per la manutenzione senza restare senz'acqua.

## L'isolante cambia le misure {#isolante}

Ottorino ricorda un ultimo dato. I serbatoi vanno avvolti in uno strato di schiuma isolante spesso 15 cm, e con l'isolante il diametro esterno di un vecchio serbatoio diventa $3{,}0+0{,}30=3{,}30$ m, più largo del pianale. L'isolante andrà dunque applicato alla colonia, dopo il trasporto. Il volume di schiuma per serbatoio si stima con superficie per spessore, $80{,}1\cdot0{,}15\approx12$ m³; il calcolo esatto, come differenza fra il cilindro esterno e quello interno, dà circa 13,0 m³, perché la superficie esterna è più grande di quella interna.

## Quanto calore se ne va {#calore}

Ottorino traduce le superfici in potenza. Una schiuma isolante tipica ha una conducibilità di circa 0,03 W per metro e per kelvin; con uno strato di 15 cm e una differenza di temperatura di circa 75 gradi fra l'acqua, tenuta poco sopra lo zero, e l'esterno, ogni metro quadrato disperde circa $0{,}03\cdot75/0{,}15=15$ W. I due vecchi serbatoi, con 160 m², disperdono circa 2,4 kW, giorno e notte; il serbatoio unico ne disperderebbe circa 1,9 kW. La differenza, mezzo kilowatt, è la potenza che la colonia pagherà in ogni momento per aver scelto serbatoi trasportabili e già pronti. La geometria fissa il rapporto fra le due soluzioni, la fisica dell'isolante ne fissa il valore assoluto.

## La decisione {#decisione}

La classe riassume il confronto in una tabella per Ottorino. Due vecchi serbatoi: 99 m³, 160 m² di superficie, trasportabili, disponibili subito. Due cilindri nuovi della larghezza massima: 100 m³, 157 m², da costruire. Un serbatoio unico simile: 100 m³, circa 127 m², da costruire sul posto, senza possibilità di manutenzione senza interruzioni. Otto sfere: 113 m³, 226 m², trasportabili, molto più costose da isolare. Ottorino sceglie i due vecchi serbatoi, e annota che la dispersione sarà circa un quarto più alta di quella del serbatoio unico.

## Che cosa resta {#bilancio}

A parità di volume la sfera ha la superficie minore, e fra i cilindri il migliore è quello alto quanto il suo diametro. Per forme simili la superficie cresce come il volume elevato a due terzi, e per questo molti contenitori piccoli disperdono più di pochi contenitori grandi. Un confronto geometrico va completato con i vincoli reali, come la larghezza di un pianale o di un corridoio, che possono escludere la forma migliore. Lo spessore di un rivestimento cambia le misure esterne, e superficie per spessore approssima il suo volume per difetto quando la superficie interna è quella usata. La decisione nasce dalla geometria e dai dati che il problema impone.

## Domande di controllo {#controllo}

::: esercizio La sfera da 100 metri cubi [avanzato]
Calcola raggio e superficie di una sfera da 100 m³, e confronta la superficie con quella di due sfere da 50 m³.
>>> soluzione
$r=\sqrt[3]{300/(4\pi)}\approx2{,}88$ m; superficie $4\pi r^2\approx104$ m². Due sfere da 50 m³ espongono $2\cdot65{,}6\approx131$ m², circa $2^{1/3}\approx1{,}26$ volte di più.
:::

::: esercizio L'isolante esatto [avanzato]
Verifica il volume di schiuma per un vecchio serbatoio, considerando il cilindro esterno di raggio 1,65 m e lunghezza 7,30 m, che include i due fondi, meno il serbatoio.
>>> soluzione
Esterno: $\pi\cdot1{,}65^2\cdot7{,}30\approx62{,}4$ m³. Interno: 49,5 m³. Differenza circa 13,0 m³.
:::

::: esercizio Il cilindro migliore [avanzato]
Per un cilindro da 50 m³, calcola la superficie totale con raggio 1,5 m, 2,0 m e 2,5 m. Quale valore è il più piccolo?
>>> soluzione
Altezze: $50/(\pi r^2)\approx7{,}07$, 3,98, 2,55 m. Superfici: $2\pi rh+2\pi r^2\approx66{,}7+14{,}1=80{,}8$; $50{,}0+25{,}1=75{,}1$; $40{,}0+39{,}3=79{,}3$ m². Il minimo è vicino a $r=2{,}0$ m, dove l'altezza è circa uguale al diametro.
:::

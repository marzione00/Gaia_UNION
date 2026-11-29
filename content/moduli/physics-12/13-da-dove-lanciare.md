---
id: m13
titolo: Da dove lanciare
sottotitolo: Il caso della scelta del luogo da cui lanciare verso la nave in orbita i campioni raccolti dalla colonia, fra il molo della colonia, un avamposto abbandonato vicino all'equatore e lo spostamento dell'orbita della nave, con l'energia, la rotazione del pianeta e la sicurezza come criteri
tipo: caso
livello: applica
minuti: 45
luogo: sito:abbandonato
concetti: energia potenziale gravitazionale; velocità di fuga; potenziale gravitazionale; variazione del campo con la quota; legge di gravitazione universale; gravità superficiale
fonti: Libro della galassia, capitolo «Gravitazione», paragrafo «Potenziale ed energia gravitazionale»; H. D. Curtis, Orbital Mechanics for Engineering Students (Butterworth-Heinemann, 2014), capitoli sulle orbite circolari e sui cambi di piano; il caso è di fantasia, e i valori sono arrotondati
c-vo: sqrt(g*(R*1000)^2/((R+200)*1000))
c-ve: 2*pi*R*1000/(dayH*3600)
c-v35: 2*pi*R*1000/(dayH*3600)*cos(35*pi/180)
c-v5: 2*pi*R*1000/(dayH*3600)*cos(5*pi/180)
c-dk: (0.5*(sqrt(g*(R*1000)^2/((R+200)*1000)))^2+g*R*1000*200/(R+200))/1e6
c-pc: 2*sqrt(g*(R*1000)^2/((R+200)*1000))*sin(35/2*pi/180)
c-v60: 2*pi*R*1000/(dayH*3600)*0.5
c-v2: 2*2*pi*R*1000/(dayH*3600)*cos(5*pi/180)
c-p20: 2*sqrt(g*(R*1000)^2/((R+200)*1000))*sin(10*pi/180)
c-pv: 2*sqrt(g*(R*1000)^2/((R+200)*1000))*sin(5/2*pi/180)
---
## Il problema {#problema}

La nave che portò i coloni resta in orbita attorno al pianeta, a circa 200 km di quota, su un'orbita sopra l'equatore, e ogni anno riparte per un viaggio di rifornimento. La colonia deve mandarle i campioni di roccia, di acqua e di organismi raccolti nell'anno, alcune centinaia di chilogrammi, con un piccolo razzo a due stadi costruito nell'officina. Bao Tran e Lucía Ferreyra devono proporre al consiglio il luogo del lancio. Mateus Ribeiro partecipa alle riunioni e prepara le tabelle.

## Quanta energia serve {#energia}

Per arrivare in orbita, ogni chilogrammo di carico deve guadagnare due cose: l'energia potenziale per salire a 200 km, e l'energia cinetica per muoversi alla velocità di un'orbita circolare a quella quota. La velocità orbitale si ricava uguagliando l'attrazione del pianeta alla forza centripeta: $v = \sqrt{GM/(R+h)}$, circa {{vo|0}} m/s. L'energia totale, sommando quella cinetica dell'orbita e la differenza di energia potenziale fra il suolo e i 200 km, è di circa {{dk|1}} milioni di joule per chilogrammo, circa metà di quella necessaria a sfuggire del tutto al pianeta. A questa energia ideale vanno aggiunte le perdite per la resistenza dell'aria, piccole nell'atmosfera sottile del pianeta, e quelle dovute al tempo passato a spingere contro la gravità durante la salita.

## L'aiuto del pianeta {#rotazione}

Il pianeta ruota, e un razzo fermo sulla rampa si muove già verso est con la velocità del suolo. All'equatore questa velocità vale $2\pi R$ diviso la durata del giorno, circa {{ve|0}} m/s; a una latitudine $\varphi$ si riduce del fattore $\cos\varphi$. Lanciando verso est, il razzo parte con quella velocità in regalo, e deve fornire soltanto la differenza fino alla velocità orbitale. Il molo della colonia si trova a circa 35 gradi di latitudine, dove il suolo si muove a circa {{v35|0}} m/s; l'avamposto abbandonato su un'isola minore dell'arcipelago, a circa 5 gradi dall'equatore, a circa {{v5|0}} m/s.

## Il piano dell'orbita {#piano}

La differenza di velocità del suolo fra i due luoghi è piccola. Conta molto di più un altro fattore, che Bao spiega con un mappamondo. Un razzo lanciato da una latitudine di 35 gradi entra in un'orbita che passa sopra quella latitudine, e quindi inclinata di almeno 35 gradi rispetto all'equatore; la nave, invece, orbita sopra l'equatore. Per raggiungerla, il razzo dovrebbe ruotare il piano della propria orbita, e cambiare la direzione di una velocità di quasi sei chilometri al secondo costa moltissimo. Per un cambio di piano di un angolo $\Delta i$, la variazione di velocità vale circa $2v\sin(\Delta i/2)$: per 35 gradi, circa {{pc|0}} m/s, più della metà della velocità orbitale stessa. Dall'avamposto a 5 gradi, il cambio di piano costa circa {{pv|0}} m/s, un costo modesto.

## Le perdite della salita {#perdite}

Mateus fa notare che l'energia calcolata è quella ideale, e chiede quanto se ne perda davvero. Bao spiega le due perdite principali. La prima è la resistenza dell'aria, che frena il razzo nei primi chilometri, dove l'aria è più densa; sul pianeta, con meno di mezza atmosfera al suolo, costa al razzo poche decine di metri al secondo, molto meno che sulla Terra. La seconda è la perdita di gravità: finché il razzo sale con i motori accesi, una parte della spinta serve soltanto a sostenerlo contro il proprio peso, senza aumentarne la velocità. Più il razzo accelera in fretta, meno tempo passa a lottare contro la gravità e più piccola è questa perdita; ma un'accelerazione troppo forte sollecita il carico e la struttura. Per il razzo della colonia, Bao stima perdite totali di qualche centinaio di metri al secondo, da aggiungere alla velocità orbitale, meno della differenza fra le proposte dovuta al piano dell'orbita.

## Tre proposte {#proposte}

La prima proposta è lanciare dal molo della colonia, dove c'è l'officina, e far eseguire al razzo il cambio di piano. È la più comoda per la logistica e la più costosa in propellente: il razzo dovrebbe essere molto più grande, o il carico molto più piccolo.

La seconda è lanciare dall'avamposto abbandonato vicino all'equatore. Il razzo è il più piccolo possibile, ma bisogna trasportare il razzo, il propellente e la squadra con le barche, riaprire l'avamposto e costruire una rampa. L'isola è disabitata, e il lancio verso est sorvola soltanto mare aperto.

La terza è chiedere alla nave di spostarsi su un'orbita inclinata di 35 gradi, che passi sopra la colonia. È la nave, allora, a pagare il cambio di piano, con i suoi motori e il suo propellente, che però le servono per il viaggio di rifornimento.

## La sicurezza {#sicurezza}

Mateus aggiunge alla tabella una colonna che i primi conti avevano trascurato: dove cadono gli stadi. Il primo stadio del razzo, esaurito, si stacca dopo un paio di minuti e ricade in mare, a qualche centinaio di chilometri dalla rampa nella direzione del lancio. Dal molo della colonia, verso est, la zona di caduta attraverserebbe lo stretto e le acque in cui pescano le barche del villaggio di {{villaggio}}. Dall'avamposto equatoriale cadrebbe in mare aperto. Lucía propone che, qualunque sia la scelta, il calendario dei lanci venga concordato con il villaggio, e che le zone di caduta siano annunciate con anticipo.

## Il ritorno {#ritorno}

Mateus pone un'ultima domanda: che cosa succede all'energia quando qualcosa torna giù dalla nave, come le casse di rifornimento? Bao spiega che la discesa è il processo inverso, e che l'energia di un chilogrammo in orbita, quasi diciannove milioni di joule, va dissipata prima dell'atterraggio. Una parte la toglie un'accensione dei motori che rallenta la capsula e la fa cadere nell'atmosfera; il resto lo dissipa l'aria, trasformandolo in calore sullo scudo termico. Nell'atmosfera sottile del pianeta la frenata è più lenta e più lunga che sulla Terra, e le capsule della colonia usano paracadute più grandi e un ultimo razzo frenante. La gravitazione, che regala al razzo in salita la velocità del suolo, gli presenta in discesa il conto dell'energia accumulata.

## La decisione {#decisione}

Il consiglio sceglie l'avamposto equatoriale. Il risparmio di propellente rispetto al lancio dal molo è così grande che compensa il costo della logistica, e la nave conserva il suo propellente per il viaggio. Il razzo e il propellente verranno portati sull'isola con due viaggi in barca nella stagione calma, e l'avamposto, riaperto, diventerà la base di lancio della colonia. La rotazione del pianeta, che a 5 gradi regala quasi tutta la sua velocità, è un vantaggio aggiuntivo. Bao annota nel verbale che sulla Terra le basi di lancio si costruiscono vicino all'equatore per le stesse ragioni, e che per un'orbita equatoriale il fattore decisivo è quasi sempre il piano dell'orbita, più della velocità del suolo.

## Domande di controllo {#controllo}

::: esercizio La velocità del suolo [base]
Quanto vale la velocità del suolo dovuta alla rotazione a 60 gradi di latitudine sul pianeta?
>>> soluzione
La velocità all'equatore per $\cos 60° = 0{,}5$: circa {{v60|0}} m/s.
:::

::: esercizio Lanciare verso ovest [medio]
Di quanto crescerebbe la velocità che il razzo deve fornire se, dall'avamposto equatoriale, lo si lanciasse verso ovest invece che verso est?
>>> soluzione
Verso est il suolo regala circa {{v5|0}} m/s; verso ovest il razzo deve prima annullarli e poi raggiungere la velocità orbitale in verso opposto. La differenza è il doppio della velocità del suolo, circa {{v2|0}} m/s.
:::

::: esercizio Il costo del cambio di piano [medio]
Con una velocità orbitale di circa {{vo|0}} m/s, quanto costerebbe un cambio di piano di 20 gradi?
>>> soluzione
$2v\sin(10°)$, circa {{p20|0}} m/s.
:::

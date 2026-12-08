---
id: m10
titolo: La corda a dodici nodi dell'avamposto Dune
sottotitolo: Con una corda divisa in dodici tratti uguali e una rotella metrica, i ricercatori che studiano le fratture della crosta tracciano angoli retti, assi di corde e centri di archi; una frattura ad arco rivela il centro e il raggio di un antico bacino da impatto, e la freccia dell'arco mostra quanto pesa un errore di un metro
tipo: strumento
livello: applica
minuti: 35
luogo: sito:avamposto
concetti: teorema di Pitagora; assi, bisettrici e circonferenze; circonferenza e cerchio; dati sufficienti e costruzioni ausiliarie
fonti: Matematica di base, dispensa del corso, capitolo «Geometria elementare», paragrafi «Pitagora e teoremi di Euclide», «Quattro centri, quattro costruzioni», «Circonferenza, cerchio e angoli» e «Dati sufficienti e costruzioni ausiliarie»; le misure della frattura sono di fantasia
---
## Le fratture ad arco {#fratture}

L'Excubitorium Dune sta a 1,5 km dalla base di {{colonia}}, e i sette ricercatori che vi lavorano studiano le fratture della crosta. Cornelio Biffi ha notato che a sud dell'avamposto alcune fratture curvano e descrivono archi lunghi centinaia di metri, che sembrano appartenere a una stessa circonferenza. Fratture concentriche di questo tipo circondano spesso i grandi bacini da impatto, dove la crosta si è assestata dopo l'urto. Se gli archi appartengono a una circonferenza, il suo centro indica dove cadde il corpo, e il raggio dà un'idea delle dimensioni del bacino.

Gli strumenti dell'avamposto sono semplici: una rotella metrica da cento metri, picchetti, un ricevitore di posizione che sulle brevi distanze sbaglia di qualche metro, e una corda divisa da nodi in dodici tratti uguali. Ersilia Mancuso porta la classe a imparare a usarli.

## L'angolo retto con dodici nodi {#nodi}

La corda ha dodici tratti di un metro, segnati da nodi. Tenendo fermi tre nodi in modo che i lati del triangolo misurino 3, 4 e 5 tratti, e tendendo la corda, si ottiene un triangolo rettangolo, perché $3^2+4^2=5^2$ e per l'inverso del teorema di Pitagora l'angolo opposto al lato di 5 è retto. Una tradizione moderna attribuisce questo metodo agli agrimensori egizi, che i Greci chiamavano tenditori di corde; le fonti antiche sono incerte, ma la corda funziona.

Damiano Casadei chiede quanto sia preciso l'angolo. Se un tratto fosse lungo 1,02 m invece di 1 m, e la corda si allungasse in modo uniforme, il triangolo resterebbe simile e l'angolo esatto. Se invece si allungasse soltanto il lato di 5 tratti, diventando 5,05 m, l'angolo crescerebbe di poco più di un grado. Per questo la corda va controllata, nodo per nodo, sulla rotella.

## L'asse di una corda {#asse}

Per trovare il centro di una circonferenza servono due proprietà già dimostrate all'osservatorio. L'asse di un segmento, la perpendicolare nel suo punto medio, è il luogo dei punti equidistanti dai suoi estremi. Il centro di una circonferenza è equidistante da tutti i suoi punti, e quindi sta sull'asse di ogni corda. Gli assi di due corde non parallele si incontrano nel centro.

Sul campo la costruzione richiede tre operazioni. Si piantano due picchetti $A$ e $B$ sulla frattura, si misura la loro distanza con la rotella e si pianta un terzo picchetto nel punto medio $M$. Con la corda a dodici nodi si traccia in $M$ la perpendicolare ad $AB$, tenendo il lato di 3 tratti lungo $AB$ e prolungando il lato di 4 tratti con una fila di picchetti allineati. Lo stesso si ripete con un'altra coppia di picchetti, $C$ e $D$, più avanti lungo l'arco.

## Quando il centro è lontano {#lontano}

Cornelio avverte che, per un arco grande, gli assi si incontrano centinaia di metri più in là, e una fila di picchetti così lunga devia facilmente. Esiste una scorciatoia che richiede soltanto misure vicino all'arco. Si tende la rotella da $A$ a $B$, una corda lunga $c$, e si misura la freccia $f$, cioè la distanza fra il punto medio $M$ della corda e l'arco, lungo l'asse. Se $r$ è il raggio e $O$ il centro, il triangolo $OMA$ è rettangolo in $M$, con ipotenusa $OA=r$, cateto $AM=c/2$ e cateto $OM=r-f$. Per Pitagora,
$$r^2=\left(\frac c2\right)^2+(r-f)^2,$$
e sviluppando il quadrato i termini $r^2$ si cancellano:
$$r=\frac{c^2/4+f^2}{2f}.$$

Sulla frattura principale la classe tende la rotella fra due picchetti a 300 m di distanza, misurando il tratto in tre tesate, e misura una freccia di 12 m. Il raggio è
$$r=\frac{150^2+12^2}{24}=\frac{22\,500+144}{24}\approx944\ \text{m}.$$
Il centro sta lungo l'asse della corda, a $944-12=932$ m dal punto medio $M$, dalla parte opposta all'arco.

## Quanto pesa un metro di freccia {#sensibilita}

Damiano prova a cambiare la freccia di un metro. Con 11 m il raggio diventa circa 1028 m, con 13 m circa 872 m: un errore di un metro sulla freccia, cioè dell'otto per cento, sposta il raggio di circa l'otto per cento, ottanta metri. Quando la freccia è piccola rispetto alla corda, il raggio è quasi inversamente proporzionale alla freccia, e il suo errore relativo è circa quello della freccia.

Il rimedio è allungare la corda. La freccia cresce circa con il quadrato della corda: con una corda di 600 m sulla stessa circonferenza la freccia sarebbe circa 49 m, e lo stesso errore di un metro peserebbe soltanto il due per cento. Cornelio decide di misurare una corda più lunga, usando il ricevitore di posizione per gli estremi e la rotella soltanto per la freccia.

## Arco e corda {#arco}

Damiano vuole sapere di quanto l'arco della frattura sia più lungo della corda di 300 m. L'angolo al centro che insiste sulla corda è il doppio dell'angolo il cui seno vale $150/944\approx0{,}159$, cioè circa $2\cdot9{,}1°\approx18{,}3°$, pari a 0,319 radianti. L'arco misura quindi $944\cdot0{,}319\approx301$ m, appena un metro più della corda. Per archi così piatti la differenza fra arco e corda è minima, e per questo la freccia, che misura proprio quanto l'arco si scosta dalla corda, è un dato tanto delicato.

## Il controllo con tre punti {#controllo-tre}

Per controllare la circonferenza la classe sceglie un terzo punto $E$ sulla frattura, lontano da $A$ e $B$, e verifica che la sua distanza dal centro stimato sia vicina al raggio. Con il ricevitore di posizione, $E$ risulta a 951 m dal centro, contro 944 m: lo scarto è meno dell'uno per cento, compatibile con gli errori. Tre punti di una circonferenza la determinano: il centro è il circocentro del triangolo che formano, l'incontro degli assi dei suoi lati. Un quarto punto che cade sulla stessa circonferenza conferma che l'arco è davvero un arco di cerchio, e una frattura che se ne allontanasse molto suggerirebbe un'altra origine.

## Che cosa resta {#bilancio}

Una corda divisa in dodici tratti uguali, tesa a formare un triangolo di lati 3, 4 e 5, dà un angolo retto per l'inverso del teorema di Pitagora. Il centro di una circonferenza sta sull'asse di ogni sua corda, e due assi lo individuano. Con una corda di lunghezza $c$ e la sua freccia $f$, Pitagora dà il raggio, $r=(c^2/4+f^2)/(2f)$. Se la freccia è piccola, il suo errore relativo passa quasi intero al raggio, e conviene misurare corde lunghe. Il bacino a sud dell'avamposto ha un raggio vicino ai 950 m, e Cornelio prepara una spedizione verso il suo centro.

## Domande di controllo {#controllo}

::: esercizio Un arco piccolo [medio]
Una corda di 8 m sottende un arco con freccia 2 m. Calcola il raggio.
>>> soluzione
$r=\dfrac{16+4}{4}=5$ m.
:::

::: esercizio La freccia da raggio e corda [medio]
Su una circonferenza di raggio 944 m, quale freccia corrisponde a una corda di 600 m?
>>> soluzione
$OM=\sqrt{944^2-300^2}=\sqrt{891\,136-90\,000}=\sqrt{801\,136}\approx895$ m; freccia $944-895=49$ m.
:::

::: esercizio Una corda di nodi diversa [medio]
Con una corda di 30 tratti uguali, quale triangolo rettangolo si può formare usando tutta la corda? Ne esiste uno solo?
>>> soluzione
I lati devono sommare a 30 e soddisfare Pitagora: 5, 12, 13. La terna 3, 4, 5 moltiplicata per 2,5 darebbe 7,5, 10, 12,5, con lati non interi; fra le terne intere, quella con perimetro 30 è soltanto 5, 12, 13.
:::

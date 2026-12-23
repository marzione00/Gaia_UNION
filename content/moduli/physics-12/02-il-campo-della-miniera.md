---
id: m02
titolo: Il campo nel pozzo della miniera
sottotitolo: Il campo gravitazionale, la differenza fra massa e peso, l'uguaglianza fra massa inerziale e gravitazionale e il modo in cui la gravità cambia salendo su una cima e scendendo in un pozzo, misurati con un gravimetro fra la cima dell'isola e il fondo della miniera
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:miniera
concetti: campo gravitazionale; massa e peso; massa inerziale e massa gravitazionale; teorema dei gusci; variazione del campo con la quota; campo all'interno di un pianeta; gravità superficiale; sovrapposizione dei campi
fonti: Libro della galassia, capitolo «Gravitazione», paragrafi «Campo gravitazionale, massa e peso» e «Corpi sferici e gravità vicino alla superficie»; P. Touboul e altri, «MICROSCOPE Mission: Final Results of the Test of the Equivalence Principle», Physical Review Letters 129 (2022), 121102; W. Lowrie, Fundamentals of Geophysics (Cambridge University Press, 2007), capitolo sulla gravità
c-fa: 2*g/(R*1000)*1e5
c-dh: 2*g/(R*1000)*1200*1e5
c-gu: g*600/(R*1000)*1e5
c-br: 4*pi*6.6743e-11*2800*1e5
c-dp: (2*g/(R*1000)-4*pi*6.6743e-11*2800)*1e5
c-d6: (2*g/(R*1000)-4*pi*6.6743e-11*2800)*600*1e5
c-dn: 2*g/(R*1000)*1200
c-dw: 60*2*g/(R*1000)*1200
c-hr: R/2
c-ce: (2*pi/(dayH*3600))^2*R*1000
c-an: 6.6743e-11*4/3*pi*100^3*1000/200^2*1e5
---
## Il gravimetro nel pozzo {#pozzo}

Lucía Ferreyra, geofisica della colonia, porta il suo gravimetro, una scatola cilindrica grande come un secchio, al fondo della miniera attiva sull'isola maggiore, seicento metri sotto l'imbocco. Con lei scende Mateus Ribeiro. Lucía vuole sapere se la gravità, laggiù, è più forte o più debole che in superficie. Mateus ha una risposta pronta: più debole, perché scendendo si lascia sopra di sé una parte del pianeta, che tira verso l'alto. Lucía sorride e gli propone di fare la misura prima di decidere, e intanto, durante la discesa nella gabbia, gli spiega che cosa misura il suo strumento.

## Il campo gravitazionale {#campo}

Il gravimetro misura il campo gravitazionale, la forza che il pianeta esercita su ogni chilogrammo di massa che si trova in un punto:

$$ \vec g = \frac{\vec F}{m} . $$

Il campo si misura in newton per chilogrammo, un'unità equivalente al metro al secondo quadrato, perché il campo è anche l'accelerazione di un corpo in caduta libera in quel punto. Il campo è una proprietà dello spazio attorno al pianeta, presente anche dove manca un corpo che lo senta: il pianeta riempie lo spazio di una grandezza vettoriale, diretta verso il suo centro, la cui intensità diminuisce con la distanza. Il concetto di campo, sviluppato nell'Ottocento, risponde in parte al disagio di Newton per l'azione a distanza: un corpo risente del campo nel punto in cui si trova.

I geofisici misurano le piccole variazioni del campo in milligal: un milligal è un centomillesimo di metro al secondo quadrato, e un buon gravimetro distingue un centesimo di milligal, circa una parte su cento milioni del campo del pianeta.

## Massa e peso {#peso}

La massa di un corpo misura la sua inerzia ed è la stessa ovunque; il peso è la forza con cui il campo locale lo attrae, $\vec P = m\,\vec g$, e cambia da un luogo all'altro. Lucía, con i suoi 60 kg, pesa circa 450 N sul pianeta e circa 590 N sulla Terra. Una bilancia pesapersone, però, misura un'altra cosa: la forza con cui il pavimento sostiene la persona. In una gabbia di miniera che accelera verso il basso, la bilancia segnerebbe meno; in una gabbia in caduta libera, zero. La persona conserverebbe massa e peso; le mancherebbe soltanto il sostegno.

## Due masse che coincidono {#equivalenza}

La massa compare due volte nella fisica della gravitazione. Nel secondo principio, $F = m a$, misura quanto un corpo resiste a essere accelerato: è la massa inerziale. Nella legge di gravitazione misura quanto intensamente il corpo è attratto: è la massa gravitazionale. Nulla, nella fisica di Newton, imponeva che le due fossero uguali, ma lo sono: per questo tutti i corpi cadono con la stessa accelerazione. L'uguaglianza è stata verificata con precisioni crescenti. Loránd Eötvös, fra Ottocento e Novecento, confrontò con bilance di torsione corpi di materiali diversi e trovò che le due masse coincidono entro qualche parte su un miliardo. Fra il 2016 e il 2018 il satellite francese MICROSCOPE ha confrontato la caduta libera di due cilindri di titanio e di platino in orbita, e i risultati finali, pubblicati nel 2022, escludono differenze superiori a qualche parte su un milione di miliardi. Einstein fece di questa uguaglianza il punto di partenza della relatività generale.

## Il pianeta come un punto {#gusci}

Il pianeta è una sfera fatta di strati concentrici di densità diversa, ben lontana da un punto. Newton dimostrò un teorema che rende semplice il calcolo del suo campo: un guscio sferico omogeneo attrae un corpo esterno come se tutta la sua massa fosse nel centro, e lascia senza forza un corpo al suo interno, dove le attrazioni delle parti opposte del guscio si compensano esattamente. Un pianeta fatto di gusci concentrici, ciascuno omogeneo, attrae quindi i corpi esterni come un punto di massa $M$ nel centro, qualunque sia il modo in cui la densità cambia con la profondità.

## Salire sulla cima {#cima}

Fuori dal pianeta, a quota $h$ sopra la superficie, il campo vale

$$ g(h) = \frac{G M}{(R + h)^2} = g_0 \left( \frac{R}{R + h} \right)^2 . $$

Per piccole quote la diminuzione è quasi lineare: il campo cala di circa $2g/R$ per ogni metro di salita. Sul pianeta questo gradiente vale circa {{fa|3}} milligal per metro, quasi lo stesso valore della Terra, perché il pianeta, più piccolo, ha anche una gravità più bassa. Sulla cima dell'isola, a 1200 m d'altezza, il campo è più basso che al livello del mare di circa {{dh|0}} milligal, cinque parti su diecimila: poco, ma ben misurabile. La montagna stessa, con la sua massa, attrae il gravimetro verso il basso e compensa in parte la diminuzione, e i geofisici ne tengono conto con una correzione.

## Scendere nel pozzo {#scendere}

Dentro il pianeta il teorema dei gusci dice che contano soltanto le masse più vicine al centro del punto in cui ci si trova: i gusci esterni non attraggono. Se il pianeta avesse densità uniforme, la massa interna crescerebbe con il cubo della distanza dal centro, e il campo, che divide quella massa per il quadrato della distanza, crescerebbe in proporzione alla distanza: massimo alla superficie, nullo al centro. In un pozzo profondo 600 m, il campo diminuirebbe di circa {{gu|0}} milligal, come prevedeva Mateus.

Il gravimetro, al fondo, dà un risultato opposto: il campo è più alto che all'imbocco, di qualche decina di milligal. Lucía spiega il perché. Scendendo, il gravimetro si avvicina al centro, e questo fa crescere il campo con lo stesso gradiente di $2g/R$ che si incontra salendo. Nello stesso tempo lascia sopra di sé uno strato di roccia, che non attrae più verso il basso; per uno strato di roccia della crosta, con densità di circa 2,8 g/cm³, l'effetto vale circa {{br|3}} milligal per metro. Il primo effetto è più grande del secondo, e il campo cresce di circa {{dp|3}} milligal per metro, circa {{d6|0}} milligal in seicento metri. La differenza rispetto al modello uniforme rivela che la crosta è molto meno densa della media del pianeta: la massa è concentrata in profondità. Sulla Terra George Airy fece una misura simile nel 1854, confrontando due pendoli in cima e in fondo alla miniera di carbone di Harton, profonda 383 m: in fondo la gravità risultò maggiore di circa una parte su diciannovemila, e Airy ne ricavò che la densità media della Terra è molto superiore a quella delle rocce di superficie.

## Il campo all'equatore e ai poli {#rotazione}

Lucía aggiunge una complicazione che i suoi colleghi non dimenticano mai. Il pianeta ruota, e un gravimetro fermo sulla superficie ruota con lui: per seguire la circonferenza su cui si muove ha bisogno di un'accelerazione centripeta, che una parte dell'attrazione del pianeta fornisce. All'equatore questa parte vale $\omega^2 R$, circa {{ce|3}} m/s², poco più della metà di un centesimo del campo; ai poli è nulla. Il campo che si misura, la gravità effettiva, è quindi più debole all'equatore che ai poli. Con un giorno di {{dayH|1}} ore, sul pianeta l'effetto è più marcato che sulla Terra, dove vale circa 0,034 m/s². La rotazione, inoltre, ha schiacciato il pianeta ai poli, e chi sta all'equatore si trova un poco più lontano dal centro: anche questo riduce il campo. Le isole della colonia stanno a latitudini medie, e Lucía corregge ogni misura per la latitudine prima di confrontarla con le altre.

## Le masse nascoste {#nascoste}

Lucía usa il gravimetro soprattutto per cercare minerali. Un corpo più denso delle rocce circostanti, nascosto sottoterra, aggiunge al campo un piccolo contributo, che si sovrappone a quello del pianeta. Una lente di minerale di ferro, approssimata come una sfera di 100 m di raggio con una densità maggiore di quella della roccia di 1 g/cm³, sepolta con il centro a 200 m di profondità, produce sulla verticale un aumento del campo di circa {{an|2}} milligal, ampiamente sopra la sensibilità dello strumento. Misurando il campo su una griglia di punti, Lucía disegna una mappa delle anomalie e decide dove perforare. Il principio di sovrapposizione, qui, è uno strumento di prospezione.

## Che cosa portare con sé {#portare}

Il campo gravitazionale è la forza per unità di massa, e coincide con l'accelerazione di caduta libera. Il peso è la forza del campo su un corpo; la massa resta la stessa ovunque. Massa inerziale e gravitazionale coincidono entro parti su un milione di miliardi. Un pianeta a strati sferici attrae dall'esterno come un punto; il campo diminuisce salendo in quota e, dentro un pianeta reale, può crescere scendendo, perché la massa è concentrata verso il centro. I paragrafi del libro [«Campo gravitazionale, massa e peso»](unit:physics-12#s-4-3) e [«Corpi sferici e gravità vicino alla superficie»](unit:physics-12#s-4-4) sviluppano i calcoli.

## Domande di controllo {#controllo}

::: esercizio Il peso sulla cima [base]
Di quanti newton diminuisce il peso di Lucía, 60 kg, salendo dal livello del mare alla cima dell'isola?
>>> soluzione
Il campo diminuisce di circa {{dh|0}} milligal, cioè di circa {{dn|4}} m/s²; il peso diminuisce di 60 volte quel valore, circa {{dw|2}} N.
:::

::: esercizio Il centro del pianeta [medio]
Quanto vale il campo gravitazionale al centro di un pianeta? Perché?
>>> soluzione
Zero: tutta la massa si trova all'esterno del punto, e le attrazioni delle parti opposte si compensano.
:::

::: esercizio Il modello uniforme [medio]
In un pianeta di densità uniforme, a che profondità il campo vale metà di quello in superficie?
>>> soluzione
Il campo è proporzionale alla distanza dal centro: vale metà a metà raggio, cioè a una profondità di circa {{hr|0}} km.
:::

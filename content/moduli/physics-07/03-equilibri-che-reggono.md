---
id: m03
titolo: Equilibri che reggono, equilibri che cedono
sottotitolo: La condizione di equilibrio, la stabilità, le oscillazioni di una molla e le forze che compaiono in un riferimento accelerato, studiate fra le rovine dell'osservatorio sulla collina
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:osservatorio
concetti: condizione di equilibrio; stabilità dell'equilibrio; oscillazioni di una massa su una molla; riferimenti accelerati e forze apparenti; forza centripeta; reazioni vincolari
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafi «Molle, equilibrio e piccole oscillazioni», «Equilibrio e stabilità», «Dinamica del moto circolare» e «Riferimenti accelerati e peso apparente»; A. P. French, Vibrations and Waves (Norton, 1971); D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), capitoli 3 e 9
c-pb: 2*pi*sqrt(0.5/g)
c-sx: 0.4*g/40*100
c-ps: 2*pi*sqrt(0.4/40)
c-ps2: 2*pi*sqrt(1.6/40)
c-th: atan(1.5/g)*180/pi
c-ap: sqrt(g^2+1.5^2)
c-om: 2*pi/4
c-ac: (2*pi/4)^2*2
c-fc: 50*(2*pi/4)^2*2
c-mu: (2*pi/4)^2*2/g
---
## Le rovine sulla collina {#rovine}

Sulla collina che domina il porto restano i muri di un osservatorio costruito dai primi coloni e poi abbandonato, quando ci si accorse che le nubi del pianeta lasciano vedere il cielo poche notti all'anno. Della cupola rimane l'anello di rotaie su cui girava, della montatura del telescopio un pilastro di basalto con una piattaforma girevole. Mei Zhou ci sale con i compagni per un pomeriggio di esperimenti: una ciotola e una biglia, una molla e qualche massa, un filo a piombo, e la piattaforma girevole, che ancora ruota se la si spinge.

Ogni esperimento riguarda lo stesso tema: un corpo in equilibrio, e che cosa succede quando lo si sposta. Il modulo segue gli esperimenti nell'ordine in cui Mei li ha fatti.

## La condizione di equilibrio {#condizione}

Un corpo puntiforme è in equilibrio quando la risultante delle forze che agiscono su di esso è nulla:

$$ \sum \vec F = \vec 0 . $$

Per il primo principio, un corpo in equilibrio fermo resta fermo. L'uguaglianza è vettoriale, e si scrive componente per componente: la somma delle componenti orizzontali è nulla, e così quella delle componenti verticali. Per un corpo esteso, che può anche ruotare, serve una seconda condizione, sui momenti delle forze, che il modulo lascia ad altri capitoli: qui i corpi sono piccoli, o le forze passano tutte per uno stesso punto.

La biglia ferma sul fondo della ciotola è in equilibrio perché il peso, verso il basso, è bilanciato dalla reazione della ciotola, perpendicolare alla superficie, che sul fondo punta verso l'alto. La stessa biglia ferma in cima a una ciotola rovesciata è anch'essa in equilibrio: la reazione della superficie, nel punto più alto, punta ancora verso l'alto, e bilancia il peso. La condizione di equilibrio è soddisfatta in entrambi i casi. Eppure chiunque sa che i due equilibri sono diversissimi.

## Stabile, instabile, indifferente {#stabilita}

La differenza si vede spostando la biglia di poco. Nella ciotola diritta, la biglia spostata verso il bordo si trova su una superficie inclinata, la reazione si inclina verso il centro, e la risultante fra peso e reazione spinge la biglia verso il fondo: la biglia torna indietro. Sulla ciotola rovesciata, la biglia spostata dal punto più alto si trova su una superficie inclinata verso l'esterno, la risultante la spinge ancora più lontano, e la biglia rotola via. Su un tavolo orizzontale, infine, la biglia spostata resta dove la si mette, perché la risultante resta nulla in ogni punto.

I tre casi definiscono tre tipi di equilibrio. Un equilibrio è stabile se, dopo un piccolo spostamento, la risultante delle forze riporta il corpo verso la posizione di equilibrio; è instabile se lo allontana; è indifferente se resta nulla. Il criterio riguarda gli spostamenti piccoli: una biglia nella ciotola, spostata fino a superare il bordo, cade fuori, e un equilibrio stabile resta tale soltanto entro una certa distanza.

Il criterio ha un uso pratico continuo. Una gru, un rover su un pendio, un traliccio sotto il vento, una pila di casse nel magazzino del porto: per ciascuno si chiede se l'equilibrio regge e fino a quale spostamento. Un ingegnere, per giudicare la stabilità di una struttura, sposta virtualmente la struttura di poco e guarda il verso della forza risultante. Se la forza riporta indietro, la struttura regge; se allontana, basta un soffio per farla cadere.

## La forza di richiamo {#richiamo}

Nell'equilibrio stabile della ciotola, la forza che riporta indietro la biglia cresce con lo spostamento: per spostamenti piccoli è con buona approssimazione proporzionale allo spostamento e opposta a esso. È lo stesso comportamento di una molla, e la somiglianza è profonda. Vicino a un equilibrio stabile, quasi ogni sistema si comporta come una massa attaccata a una molla, con una forza di richiamo

$$ F = -k\,x , $$

dove $x$ è lo spostamento dalla posizione di equilibrio e $k$ una costante che misura la rigidità del richiamo. Per la biglia nella ciotola, la costante dipende dalla curvatura del fondo; per una molla vera, dal materiale e dalla forma della spirale; per il ponte di un traghetto che beccheggia, dalla forma dello scafo.

La conseguenza di una forza di richiamo proporzionale allo spostamento è un moto oscillatorio. La biglia lasciata andare da un punto vicino al fondo della ciotola scende, supera il fondo, risale dall'altra parte, si ferma, torna indietro, e oscilla attorno al fondo. Se il fondo della ciotola è una calotta sferica di raggio 50 cm, e la biglia scivola senza rotolare, le piccole oscillazioni hanno un periodo di circa {{pb|2}} s, lo stesso di un pendolo lungo mezzo metro.

## La molla e le sue oscillazioni {#molla}

Mei appende alla molla una massa di 400 grammi. La molla, con una costante di 40 N/m, si allunga fino a una nuova posizione di equilibrio, dove la forza elastica eguaglia il peso: l'allungamento vale $m g/k$, circa {{sx|1}} cm. Poi Mei tira la massa di qualche centimetro verso il basso e la lascia.

La massa oscilla attorno alla posizione di equilibrio, e il secondo principio, scritto per lo spostamento $x$ dalla posizione di equilibrio, dà

$$ m\,a = -k\,x . $$

Il peso è sparito dall'equazione: è già bilanciato dalla parte della forza elastica che corrisponde all'allungamento di equilibrio, e conta soltanto la forza aggiuntiva dovuta allo spostamento. La soluzione dell'equazione è un'oscillazione armonica, con un periodo

$$ T = 2\pi\sqrt{\frac{m}{k}} . $$

Con i numeri di Mei il periodo vale circa {{ps|3}} s. Il periodo ha tre proprietà che si verificano facilmente. Cresce con la radice della massa: con una massa quattro volte maggiore, 1,6 chilogrammi, raddoppia, e diventa circa {{ps2|2}} s. Diminuisce con la radice della costante: una molla più rigida oscilla più in fretta. Ed è indipendente dall'ampiezza, almeno finché la molla segue la legge di Hooke: un'oscillazione di un centimetro e una di cinque durano lo stesso tempo.

Il periodo è anche indipendente dalla gravità. La stessa molla con la stessa massa oscilla con lo stesso periodo sulla Terra, su {{pianeta}} e su una stazione in orbita, dove la massa ha un peso apparente nullo. La gravità cambia soltanto la posizione di equilibrio, l'allungamento iniziale. Per questo, sulle stazioni orbitali, gli astronauti si pesano con una molla che oscilla: dal periodo ricavano la massa.

## L'aria densa smorza {#smorzamento}

Sulla Terra la massa di Mei oscillerebbe per minuti prima di fermarsi. Su {{pianeta}} si ferma dopo poche decine di oscillazioni, perché l'aria densa la frena a ogni passaggio. La resistenza dell'aria toglie energia all'oscillazione, e l'ampiezza diminuisce a ogni ciclo: è un'oscillazione smorzata. Con un disco di cartone attaccato alla massa, che aumenta la sezione, Mei ottiene un'oscillazione che si spegne in tre o quattro cicli. Il periodo, intanto, cambia pochissimo: lo smorzamento riduce l'ampiezza molto più di quanto allunghi il periodo, almeno finché resta debole.

Lo smorzamento è il principio degli ammortizzatori dei rover. La molla della sospensione assorbe le asperità del terreno, e da sola farebbe oscillare il rover a lungo dopo ogni buca; l'ammortizzatore, un pistone che si muove in un olio viscoso, smorza l'oscillazione in un ciclo o poco più.

## Il filo a piombo nel rover {#piombo}

Il quarto esperimento si fa durante il viaggio di ritorno. Mei appende al soffitto del rover un filo a piombo, e osserva il filo mentre il rover parte. Il filo, verticale finché il rover è fermo, si inclina all'indietro durante l'accelerazione, e torna verticale quando la velocità si stabilizza.

Visto da chi sta fuori dal rover, in un riferimento inerziale, il fenomeno si spiega con il secondo principio. Il piombo accelera insieme al rover, con un'accelerazione orizzontale $a$. Sul piombo agiscono soltanto due forze: il peso, verticale, e la tensione del filo. Perché la risultante sia orizzontale e valga $m\,a$, la tensione deve inclinarsi in avanti, con una componente orizzontale $m\,a$ e una verticale $m\,g$. Il filo forma con la verticale un angolo la cui tangente vale $a/g$. Con un'accelerazione di 1,5 m/s², l'angolo vale circa {{th|1}} gradi.

Visto da chi sta dentro il rover, il piombo è fermo, e il filo è inclinato. Per spiegare l'equilibrio di un corpo fermo con un filo inclinato, l'osservatore a bordo deve aggiungere una terza forza, orizzontale, diretta all'indietro, uguale a $-m\,\vec a$. È una forza apparente: nessun corpo la esercita, e compare soltanto perché il riferimento del rover accelera. Con questa forza aggiunta, il passeggero può usare le condizioni di equilibrio come se il riferimento fosse inerziale. L'insieme del peso e della forza apparente si comporta come una gravità efficace, inclinata, di intensità $\sqrt{g^2 + a^2}$, circa {{ap|2}} m/s²: è la forza che il passeggero sente premerlo contro lo schienale e il sedile.

## La piattaforma girevole {#piattaforma}

L'ultimo esperimento è il più divertente. La piattaforma della montatura ha un raggio di due metri, e i ragazzi la fanno girare con un giro ogni quattro secondi. Mei si siede sul bordo, e sente una forza che la spinge verso l'esterno.

Per chi guarda da terra, Mei percorre una circonferenza di due metri di raggio con velocità angolare di circa {{om|2}} rad/s. Un corpo in moto circolare uniforme ha un'accelerazione diretta verso il centro, l'accelerazione centripeta, che vale $\omega^2 r$, circa {{ac|2}} m/s². Per il secondo principio serve una forza diretta verso il centro, la forza centripeta, che per una ragazza di 50 chilogrammi vale circa {{fc|0}} N. Nessuna corda trattiene Mei: la forza centripeta è l'attrito statico fra i suoi pantaloni e la piattaforma, diretto verso il centro. Il coefficiente di attrito statico deve valere almeno {{mu|2}}, altrimenti Mei scivola verso l'esterno.

La parola centripeta descrive il ruolo della forza, e la forza, ogni volta, ha un'origine concreta: la tensione di una fune che fa girare un sasso, l'attrito degli pneumatici in una curva, la gravità della stella per un pianeta in orbita. Il diagramma di corpo libero di un corpo in moto circolare contiene soltanto le forze vere; la forza centripeta è la loro risultante, e aggiungerla come forza a parte significherebbe contarla due volte.

Per Mei, seduta sulla piattaforma, il riferimento ruota, e lei è ferma. Per spiegare il proprio equilibrio deve aggiungere una forza apparente, diretta verso l'esterno, la forza centrifuga, di intensità $m\,\omega^2 r$: è quella che sente. Nel riferimento della piattaforma la forza centrifuga equilibra l'attrito; nel riferimento di terra la forza centrifuga è assente, e l'attrito è la forza centripeta che piega la traiettoria. Le due descrizioni sono equivalenti, purché ciascuna resti coerente con il proprio riferimento.

## Che cosa portare con sé {#portare}

Un corpo è in equilibrio quando la risultante delle forze è nulla, e l'equilibrio è stabile se un piccolo spostamento produce una forza che riporta indietro. Vicino a un equilibrio stabile la forza di richiamo è proporzionale allo spostamento, e il corpo oscilla con un periodo $2\pi\sqrt{m/k}$, indipendente dall'ampiezza e dalla gravità. In un riferimento accelerato compaiono forze apparenti, $-m\,\vec a$ per un'accelerazione rettilinea e la forza centrifuga per una rotazione: permettono di trattare il corpo in equilibrio nel riferimento che accelera, e scompaiono nel riferimento inerziale, dove la forza centripeta è la risultante delle forze vere.

Le curve, i piani inclinati e i corpi collegati da fili tornano nei paragrafi [«Piano inclinato»](unit:physics-07#s-2-14) e [«Corpi collegati e vincoli»](unit:physics-07#s-2-15).

## Domande di controllo {#controllo}

::: esercizio La bilancia a molla delle stazioni orbitali [medio]
Un sedile montato su molle, con una costante complessiva di 2000 N/m, oscilla con un periodo di 0,80 s quando è vuoto e di 1,50 s con un astronauta seduto. Quanto vale la massa del sedile? E quella dell'astronauta?
>>> soluzione
Da $T = 2\pi\sqrt{m/k}$ si ricava $m = k T^2/(4\pi^2)$. Vuoto: $m \approx 2000 \times 0{,}64/39{,}5 \approx 32$ kg. Con l'astronauta: $m \approx 2000 \times 2{,}25/39{,}5 \approx 114$ kg. L'astronauta ha quindi una massa di circa 82 kg. Uno strumento di questo tipo volò sulla stazione Skylab nel 1973.
:::

::: esercizio Il filo a piombo in frenata [base]
Il rover frena con una decelerazione di 2 m/s². Da che parte si inclina il filo a piombo, e di quale angolo?
>>> soluzione
Il filo si inclina in avanti, nel verso del moto, di un angolo con tangente $2/{{g|2}}$, circa 12,5 gradi.
:::

::: esercizio Il punto più alto [medio]
Una pallina appoggiata in cima a una cupola liscia è in equilibrio. Di che tipo? Che cosa cambierebbe se la cupola avesse in cima una piccola conca?
>>> soluzione
In cima alla cupola liscia l'equilibrio è instabile. Con una piccola conca, la pallina è in equilibrio stabile per spostamenti minori della larghezza della conca, e instabile per spostamenti maggiori: la stabilità dipende dall'entità dello spostamento.
:::

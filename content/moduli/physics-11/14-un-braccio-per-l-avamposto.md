---
id: m14
titolo: Un braccio per l'avamposto
sottotitolo: Il caso del dispositivo per sollevare le casse di rifornimento su una piattaforma rialzata, in un avamposto abbandonato da riaprire, dove una gru a bandiera, una leva con contrappeso e un paranco su una trave a sbalzo vengono confrontati con i momenti, le reazioni e il vento
tipo: caso
livello: applica
minuti: 45
luogo: sito:abbandonato
concetti: leve e vantaggio meccanico; travi e mensole; reazioni vincolari; condizioni di equilibrio del corpo rigido; momento di una forza; stabilità e ribaltamento; generi di leva
fonti: Libro della galassia, capitolo «Momenti, leve ed equilibrio», paragrafi «Le condizioni di equilibrio del corpo rigido» e «Le leve»; il caso è di fantasia, e i valori sono arrotondati
c-wc: 200*g
c-tj: g*(200*3+60*1.5)/(3*sin(45*pi/180))
c-hj: g*(200*3+60*1.5)/3
c-mj: g*(200*3+60*1.5)
c-fs: (200*3-200*1.5)*g/3
c-t3: g*(200*3+60*1.5)/(3*sin(30*pi/180))
---
## L'avamposto da riaprire {#avamposto}

L'avamposto sulla piana a nord di {{colonia}} fu abbandonato quando una frana bloccò la strada; ora la strada è stata riaperta, e la colonia vuole tornarci per sorvegliare i geyser della valle. Le baracche sono su una piattaforma di cemento alta quattro metri, costruita sopra il livello delle piene di fango che le eruzioni portano a valle. Le casse di rifornimento, fino a 200 kg, arrivano con il rover e vanno sollevate dal cassone fino alla piattaforma. Il vecchio montacarichi è distrutto. Diego Salvatierra deve proporre un sostituto semplice, che l'avamposto possa mantenere da solo, e Marta Kovač lo aiuta con i conti. Kofi Asante prende appunti.

## I vincoli {#vincoli}

Il dispositivo deve sollevare 200 kg per quattro metri, una cassa alla volta, e portarla sulla piattaforma partendo dal cassone del rover, che si ferma a tre metri dal bordo. Deve funzionare anche senza corrente, con la forza di una o due persone. Deve resistere alle tempeste, durante le quali resta fermo. Il cemento della piattaforma è vecchio, e Marta vuole limitare i carichi concentrati sul bordo. Una cassa di 200 kg pesa qui circa {{wc|0}} N.

## Prima soluzione: la gru a bandiera {#bandiera}

Una gru a bandiera è un palo verticale, fissato alla piattaforma, con un braccio orizzontale incernierato al palo e sostenuto da un tirante obliquo. Il braccio può ruotare attorno al palo come una bandiera, portando il carico dal rover alla piattaforma. Un argano a mano, con una manovella e un riduttore, solleva il carico.

Con un braccio di 3 m, di 60 kg, e un tirante che va dalla punta del braccio al palo con un angolo di 45 gradi, l'equilibrio dei momenti rispetto alla cerniera del braccio dà una tensione del tirante di circa {{tj|0}} N con la cassa appesa in punta. La cerniera spinge il braccio verso l'esterno con circa {{hj|0}} N. Il palo, nel suo complesso, è una trave a sbalzo incastrata nella piattaforma: il momento d'incastro alla base vale circa {{mj|0}} N·m, e Marta prescrive una piastra di base larga, bullonata su una zona della piattaforma lontana dal bordo, per distribuirlo.

La gru a bandiera è compatta e versatile, ma concentra un momento importante sulla base del palo. La forza sulla manovella dipende dall'argano: con un riduttore che moltiplica la forza per quaranta, una persona solleva la cassa spingendo con meno di 50 N, al prezzo di molti giri di manovella.

## Seconda soluzione: la leva con contrappeso {#leva}

Diego propone di ispirarsi a un dispositivo antichissimo, lo shaduf, la leva con contrappeso con cui ancora oggi in alcune regioni della Terra si solleva l'acqua dai canali. Un'asta lunga 4,5 m è incernierata su un cavalletto in cima alla piattaforma, con il braccio lungo di 3 m verso il rover e quello corto di 1,5 m verso l'interno, dove porta un contrappeso. La cassa si aggancia all'estremità del braccio lungo, una persona tira una fune, e l'asta ruota sollevandola.

Marta calcola il contrappeso. Per bilanciare completamente la cassa, il contrappeso dovrebbe avere un momento uguale: 200 kg a 3 m richiedono 400 kg a 1,5 m. Ma con un contrappeso così, l'asta a vuoto scatterebbe verso l'alto con tutta la forza del contrappeso. Il compromesso classico è un contrappeso che bilanci metà del carico: 200 kg a 1,5 m. Allora, sollevando la cassa, la persona deve fornire all'estremità del braccio lungo una forza di circa {{fs|0}} N; riportando giù l'asta vuota, deve trattenerla con la stessa forza. La fatica è distribuita nei due versi, ma la forza resta grande: la leva con contrappeso funziona bene per secchi d'acqua di pochi chilogrammi, e male per casse di duecento.

## Terza soluzione: la trave a sbalzo con il paranco {#paranco}

La terza proposta è la più semplice: una trave d'acciaio murata nella parete della baracca, che sporge di 3 m oltre il bordo della piattaforma, con un paranco a catena appeso all'estremità. Il paranco, con un rapporto di riduzione di trenta, permette a una persona di sollevare la cassa tirando una catena con meno di 100 N. La trave, incastrata nella parete, ha all'incastro lo stesso momento del palo della gru a bandiera, ma lo scarica su una parete invece che sulla piattaforma. Lo svantaggio è che la trave è fissa: la cassa sale in verticale e va poi tirata a mano sulla piattaforma con un carrello.

## Il confronto {#confronto}

| soluzione | forza della persona | carico più critico | vento |
|---|---|---|---|
| gru a bandiera | meno di 50 N, molti giri | momento alla base del palo, circa {{mj|0}} N·m | il braccio si orienta sottovento |
| leva con contrappeso | circa {{fs|0}} N | cerniera del cavalletto | asta lunga esposta |
| trave con paranco | meno di 100 N | momento all'incastro nella parete | trave fissa, poco esposta |

Kofi osserva che il momento del carico rispetto al bordo è lo stesso in tutte e tre le soluzioni: il peso della cassa per i tre metri che la separano dal bordo. Cambia chi lo fornisce: la base del palo nella gru a bandiera, la parete nella trave a sbalzo, il contrappeso e la persona nella leva. È una conseguenza diretta dell'equilibrio: chi porta un carico a una certa distanza deve, da qualche parte, fornire il momento corrispondente.

## La decisione {#decisione}

Il consiglio dell'avamposto sceglie la gru a bandiera con l'argano a mano, per la sua capacità di depositare la cassa direttamente sulla piattaforma. Marta pone tre condizioni. La piastra di base del palo va ancorata con tirafondi passanti fino alla trave di bordo della piattaforma, che è la parte più solida del cemento. Durante le tempeste il braccio va lasciato libero di ruotare, perché si disponga sottovento come una banderuola e offra al vento la sagoma più piccola. Sul braccio va dipinta, ben visibile, la portata massima, con l'avvertenza che vale con il carico in punta e che nessun allungamento del braccio è permesso: la storia della gru del relitto è nota a tutti.

## Il braccio nella tempesta {#tempesta}

Kofi aggiunge al dossier un conto che il consiglio non aveva chiesto. Durante una tempesta il braccio della gru a bandiera, libero di ruotare, si dispone sottovento e offre al vento soltanto la sezione del proprio profilato. Se invece restasse bloccato di traverso, con il gancio vuoto, la spinta del vento sui suoi tre metri, nell'aria densa del pianeta, produrrebbe sul palo un momento torcente, attorno all'asse verticale, che il palo e la sua piastra non sono progettati a sopportare a lungo. La regola di lasciarlo libero, dunque, protegge la base del palo oltre a ridurre la spinta. Marta la fa scrivere sulla targa, accanto alla portata.

## Domande di controllo {#controllo}

::: esercizio Il contrappeso pieno [base]
Quale contrappeso, a 1,5 m dal fulcro, bilancerebbe completamente una cassa di 200 kg a 3 m?
>>> soluzione
$200 \times 3/1{,}5 = 400$ kg.
:::

::: esercizio Il tirante più piatto [medio]
Se il tirante della gru a bandiera formasse un angolo di 30 gradi con il braccio, invece di 45, come cambierebbe la sua tensione?
>>> soluzione
La tensione è inversamente proporzionale al seno dell'angolo: crescerebbe del fattore $\sin 45°/\sin 30° \approx 1{,}41$, a circa {{t3|0}} N.
:::

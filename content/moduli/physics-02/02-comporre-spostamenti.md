---
id: m02
titolo: Comporre spostamenti e velocità
sottotitolo: La somma di vettori sul diario delle carovane e nel triangolo del vento che i piloti di droni risolvono a ogni consegna
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: somma e differenza di vettori; componenti cartesiane; coordinate polari e angoli di rotta; velocità relativa; navigazione stimata; incertezza delle misure vettoriali; trigonometria e radianti
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafi «Somma e differenza: comporre spostamenti, velocità e forze» e «Vettori relativi: ciò che si osserva dipende da chi osserva»; i dati delle consegne sono di fantasia
c-va: 20
c-wv: 8
c-sa: asin(wv/va)*180/3.14159265
c-hd: 360-sa
c-vg: sqrt(va^2-wv^2)
c-tg: 12000/vg/60
c-vn: sqrt(va^2+wv^2)
c-dn: atan(wv/va)*180/3.14159265
c-dr: wv*600/1000
c-lx: 4*sin(50*3.14159265/180)+6*sin(160*3.14159265/180)+3*sin(290*3.14159265/180)
c-ly: 4*cos(50*3.14159265/180)+6*cos(160*3.14159265/180)+3*cos(290*3.14159265/180)
c-lr: sqrt(lx^2+ly^2)
c-lb: 180+atan(lx/ly)*180/3.14159265
c-rb: lb+180
c-ls: -ly
---
## Il diario di una giornata storta {#diario}

La stazione meteorologica della colonia è una torre di traliccio con tre anemometri a diverse altezze, un barometro e una piccola rimessa dove si ricaricano i droni da carico. Kwame Mensah, il pilota più esperto, parte da qui ogni mattina con le consegne per gli avamposti. Il suo diario di volo di un giorno di vento forte comincia così: «Ore 7.10, rotta verso nord, consegna all'avamposto a 12 km. Arrivato con quasi cinque chilometri di scarto verso est. Il vento da ovest era più forte del previsto. Ricalcolo e riparto.»

Lo scarto di Kwame è il risultato di una somma di vettori che lui non aveva fatto. Il drone si muove rispetto all'aria con una velocità che dipende dalla sua spinta e dalla direzione verso cui punta; l'aria si muove rispetto al suolo con la velocità del vento; la velocità del drone rispetto al suolo, quella che conta per arrivare, è la somma delle due. Questo capitolo mostra come si sommano i vettori, prima con i disegni e poi con le componenti, e come la somma diventa uno strumento di navigazione.

## La regola della punta e della coda {#punta-coda}

Due spostamenti successivi si compongono nel modo più naturale possibile. Se una carovana si sposta di 4 chilometri verso nord-est e poi di 6 verso sud-sud-est, la posizione finale si trova disegnando la seconda freccia a partire dalla punta della prima; lo spostamento complessivo è la freccia che va dalla coda della prima alla punta della seconda. È la regola della punta e della coda, e definisce la somma di due vettori: $\vec c = \vec a + \vec b$.

Lo stesso risultato si ottiene con la regola del parallelogramma: si disegnano le due frecce a partire dallo stesso punto, si completa il parallelogramma che le ha come lati, e la diagonale uscente dal punto comune è la somma. La regola del parallelogramma mostra subito che la somma è commutativa: percorrere prima $\vec a$ e poi $\vec b$, oppure prima $\vec b$ e poi $\vec a$, porta nello stesso punto, lungo i due lati opposti del parallelogramma. Con tre o più vettori si continua ad attaccare ogni freccia alla punta della precedente, in qualunque ordine.

Il modulo della somma è in generale minore della somma dei moduli. Due spostamenti di 4 e 6 chilometri danno uno spostamento complessivo che può valere qualunque cosa fra 2 e 10 chilometri: 10 se le due frecce sono parallele e concordi, 2 se sono opposte, valori intermedi negli altri casi. È la disuguaglianza triangolare, $|\vec a + \vec b| \le |\vec a| + |\vec b|$, la versione geometrica del fatto che la linea retta è il percorso più breve.

## Sommare con le componenti {#componenti}

I disegni aiutano a capire; per calcolare con precisione si usano le componenti. La regola è semplice: le componenti della somma sono le somme delle componenti,

$$ c_x = a_x + b_x, \qquad c_y = a_y + b_y . $$

Selin Aydın usa questa regola ogni sera per ricostruire le tappe delle carovane dal diario di bordo. In una delle giornate annotate la carovana percorse tre tappe: 4,0 km con rotta 50°, 6,0 km con rotta 160°, 3,0 km con rotta 290°. Con l'asse $x$ verso est e l'asse $y$ verso nord, ogni tappa ha componenti $d\sin\beta$ e $d\cos\beta$:

| Tappa | Lunghezza | Rotta | $d_x$ (km) | $d_y$ (km) |
|---|---|---|---|---|
| 1 | 4,0 km | 50° | 3,06 | 2,57 |
| 2 | 6,0 km | 160° | 2,05 | −5,64 |
| 3 | 3,0 km | 290° | −2,82 | 1,03 |
| Totale | | | {{lx|2}} | {{ly|2}} |

Lo spostamento complessivo ha una componente di circa {{lx|2}} km verso est e una componente negativa verso nord, cioè di circa {{ls|2}} km verso sud. Il modulo vale circa {{lr|2}} km, e la rotta, ricavata dalla tangente con attenzione al quadrante, vale circa {{lb|0}} gradi. Per tornare alla colonia la carovana deve percorrere {{lr|2}} km con la rotta opposta, circa {{rb|0}} gradi. Tredici chilometri di pista per uno spostamento di circa tre: il diario mostra quanto la sabbia costringa a girare.

Il calcolo con le componenti ha un vantaggio decisivo sul disegno: non accumula gli errori della riga e del goniometro, e si estende senza sforzo a cento tappe o a tre dimensioni. La componente $z$ si aggiunge con la stessa regola delle altre due.

## La differenza fra due vettori {#differenza}

Sottrarre un vettore significa sommare il suo opposto: $\vec a - \vec b = \vec a + (-\vec b)$. Nel disegno con le due frecce che partono dallo stesso punto, la differenza $\vec a - \vec b$ è la freccia che va dalla punta di $\vec b$ alla punta di $\vec a$. Con le componenti si sottraggono le componenti.

La differenza compare ovunque si confrontano due stati. Lo spostamento di un drone fra due istanti è la differenza fra le sue posizioni, $\Delta\vec r = \vec r_2 - \vec r_1$. La variazione di velocità di un rover che percorre una curva è la differenza fra la velocità all'uscita e quella all'ingresso: se il rover entra nella curva a 10 m/s verso nord ed esce a 10 m/s verso est, il modulo della velocità è rimasto lo stesso, eppure la velocità è cambiata. La variazione vale $\Delta\vec v = (10, 0) - (0, 10) = (10, -10)$ m/s, con un modulo di circa 14 m/s diretto verso sud-est. Un passeggero la sente come una spinta laterale, ed è proprio l'accelerazione che la curva richiede.

## Il triangolo del vento {#vento}

Torniamo al volo di Kwame. Il drone vola a {{va}} m/s rispetto all'aria. Il vento soffia da ovest a {{wv}} m/s: l'aria si muove verso est, rispetto al suolo, con velocità $\vec w = (8, 0)$ m/s. La velocità del drone rispetto al suolo è

$$ \vec v_\text{suolo} = \vec v_\text{aria} + \vec w . $$

Quella mattina Kwame puntò il drone verso nord, con $\vec v_\text{aria} = (0, 20)$ m/s. La velocità al suolo diventò $(8, 20)$ m/s, con un modulo di circa {{vn|1}} m/s e una rotta di circa {{dn|1}} gradi. Il drone raggiunse la latitudine dell'avamposto dopo 600 secondi, come previsto, ma spostato verso est di $8 \times 600$ metri, circa {{dr|1}} km: lo scarto annotato nel diario.

Per volare davvero verso nord il drone deve puntare un poco controvento, verso nord-ovest, in modo che la componente est della sua velocità rispetto all'aria annulli quella del vento. La condizione è

$$ v_\text{aria} \sin\alpha = w \qquad\Rightarrow\qquad \sin\alpha = \frac{8}{20} = 0{,}4, $$

dove $\alpha$ è l'angolo di correzione, cioè l'angolo fra la prua del drone e la rotta voluta. L'angolo vale circa {{sa|1}} gradi, e la prua va tenuta a circa {{hd|1}} gradi. La velocità al suolo, ora tutta verso nord, vale $\sqrt{20^2 - 8^2} \approx {{vg|1}}$ m/s, minore della velocità rispetto all'aria: una parte della spinta serve a contrastare il vento. La consegna richiede circa {{tg|1}} minuti invece di 10.

Piloti e navigatori distinguono quindi la prua, cioè la direzione verso cui punta il veicolo, dalla rotta, cioè la direzione in cui il veicolo si muove davvero rispetto al suolo. Le due coincidono soltanto in assenza di vento, oppure con il vento esattamente in coda o in prua. Il triangolo formato dalla velocità rispetto all'aria, dalla velocità del vento e dalla velocità al suolo si chiama triangolo del vento, e si risolve con le stesse regole di qualunque somma vettoriale. Il paragrafo [Vettori relativi](unit:physics-02#s-0-15) del libro lo generalizza a ogni coppia di osservatori in moto.

Il triangolo ha anche un limite. Se il vento fosse più veloce del drone, il seno dell'angolo di correzione dovrebbe superare 1, e nessuna prua permetterebbe di volare controvento verso nord. Su {{pianeta}}, dove l'atmosfera è sottile e i droni devono avere eliche grandi e leggere per sostenersi, le raffiche più forti costringono a lasciarli a terra.

## Navigazione stimata e incertezza {#stimata}

Prima dei ricevitori di posizione, i navigatori ricostruivano la propria posizione sommando gli spostamenti stimati: direzione dalla bussola, velocità dal solcometro, tempo dall'orologio. È la navigazione stimata. Le carovane di {{colonia}} la usano ancora quando una tempesta di sabbia disturba i segnali, e Selin la insegna a ogni nuovo autista.

Il punto debole della navigazione stimata è l'accumulo degli errori. Ogni tappa ha un'incertezza sulla lunghezza e una sulla direzione. Un errore di un grado sulla rotta di una tappa di 10 km sposta il punto di arrivo di circa 175 metri in direzione trasversale, perché lo spostamento laterale vale $d\,\Delta\beta$ con l'angolo in radianti: $10\,000 \times 0{,}0175 \approx 175$ m. Su molte tappe gli errori casuali tendono a compensarsi in parte e crescono come la radice del numero delle tappe; un errore sistematico, come una bussola con una deviazione costante, cresce invece in proporzione alla distanza percorsa. Selin per questo corregge la stima ogni volta che la carovana passa accanto a un punto noto: un faro in rovina, un masso segnato sulle carte, una cresta riconoscibile.

## Che cosa ricordare {#ricordare}

La somma di vettori si fa punta su coda nel disegno e componente per componente nel calcolo. La differenza è la somma con l'opposto. Una velocità si osserva sempre rispetto a qualcosa: quella di un drone rispetto all'aria e quella rispetto al suolo differiscono per la velocità del vento, e la prua da tenere si ricava dal triangolo del vento. Infine la somma di molti spostamenti stimati accumula incertezza, in modi diversi per gli errori casuali e per quelli sistematici, e va corretta con punti di riferimento esterni.

## Domande di controllo {#controllo}

::: esercizio Due tappe [base]
Una carovana percorre 5,0 km verso est e poi 12,0 km verso nord. Calcola modulo e rotta dello spostamento complessivo.
>>> soluzione
Le componenti sono $(5{,}0;\ 12{,}0)$ km, il modulo vale $\sqrt{25 + 144} = 13{,}0$ km. La rotta vale $\arctan(5/12) \approx 22{,}6^\circ$, verso nord-nord-est.
:::

::: esercizio Vento in prua [medio]
Il drone di Kwame vola a 20 m/s rispetto all'aria verso un avamposto a nord, con un vento che soffia da nord a 8 m/s. Quanto vale la velocità al suolo? E con lo stesso vento al ritorno?
>>> soluzione
All'andata il vento è contrario: $20 - 8 = 12$ m/s. Al ritorno è in coda: $20 + 8 = 28$ m/s. Il tempo medio di un viaggio di andata e ritorno è maggiore di quello senza vento, perché il drone passa più tempo nel tratto lento.
:::

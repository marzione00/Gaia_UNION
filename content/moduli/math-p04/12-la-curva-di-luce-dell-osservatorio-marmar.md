---
id: m12
titolo: La curva di luce dell'Observatorium Marmar
sottotitolo: Dati di un'eclissi parziale registrata minuto per minuto; la luminosità della stella in una tabella, la rapidità dell'oscuramento stimata con i rapporti incrementali, il minimo, l'energia mancante calcolata con i rettangoli, i trapezi e la regola di Simpson, e ciò che i dati lasciano indeterminato fra un campione e l'altro
tipo: dati
livello: applica
minuti: 45
luogo: sito:osservatorio
concetti: somme di Riemann e integrale; derivata come approssimazione lineare; derivata seconda e convessità; massimi e minimi su un intervallo chiuso
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «La derivata come parte lineare della variazione», «Dalla pendenza locale a un controllo su un intervallo» e «Rettangoli, sezioni e integrale di Riemann»; regole dei trapezi e di Simpson per l'integrazione numerica; la curva di luce è di fantasia
---
## Un archivio fra le rovine {#archivio}

L'Observatorium Marmar fu costruito dalla prima spedizione e lasciato quando la colonia {{colonia}} costruì il proprio. Da lì si misurarono la durata dell'anno, {{year|0}} giorni terrestri, e la distanza del pianeta dalla stella, due grandezze che la terza legge di Keplero lega fra loro. La cupola è crollata e il telescopio è stato portato nella colonia, ma nel calcolatore dell'osservatorio sono rimaste le registrazioni di molte eclissi della luna. Gilberta Mazzocchi ne sceglie una, un'eclissi parziale durata venti minuti, e la porta in classe con Olimpia Sbaraglia, che studia come le eclissi raffreddano il suolo.

Il fotometro misurava la luminosità della stella ogni minuto; la tabella riporta un valore ogni due minuti, come frazione della luminosità normale. La seconda riga è la frazione di luce mancante.

| tempo (min) | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| luminosità | 1,00 | 0,92 | 0,78 | 0,62 | 0,48 | 0,40 | 0,48 | 0,62 | 0,78 | 0,92 | 1,00 |
| luce mancante | 0 | 0,08 | 0,22 | 0,38 | 0,52 | 0,60 | 0,52 | 0,38 | 0,22 | 0,08 | 0 |

La curva è simmetrica: la luna entra davanti alla stella, ne copre al massimo il 60% della luce al minuto 10, e poi esce.

## Con quale rapidità si oscura {#rapidita}

Ninfa Bellagamba vuole sapere in quale momento la stella si oscura più in fretta. Con i dati si possono calcolare soltanto rapporti incrementali. Fra il minuto 0 e il minuto 2 la luminosità cala di 0,08 in due minuti, cioè di 0,04 al minuto; fra 2 e 4 di 0,07 al minuto; fra 4 e 6 di 0,08; fra 6 e 8 di 0,07; fra 8 e 10 di 0,04. L'oscuramento è lento all'inizio, quando la luna sfiora il bordo della stella, diventa più rapido a metà dell'ingresso, e rallenta di nuovo vicino al massimo. Ninfa nota che il rapporto più grande, in valore assoluto, cade fra il minuto 4 e il minuto 6, dove il disco della luna avanza sulla parte centrale, più ampia, del disco della stella.

Gilberta fa calcolare anche come cambiano questi rapporti, una stima della derivata seconda. Fino al minuto 5 la velocità di oscuramento aumenta, e la curva della luminosità è concava, curvata verso il basso; dopo, rallenta, e la curva diventa convessa, curvata verso l'alto, fino al minimo. Il punto in cui la curvatura cambia, un flesso, cade fra il quarto e il sesto minuto. Al minuto 10 i rapporti incrementali a sinistra e a destra hanno segni opposti, $-0{,}04$ e $+0{,}04$ al minuto: in mezzo c'è un minimo, dove la derivata, se esiste, vale zero.

## L'energia mancante {#energia}

Olimpia vuole sapere quanta luce è mancata in tutto, per confrontarla con il raffreddamento misurato dalla stazione meteorologica. La luce mancante è una frazione che varia nel tempo, e il totale è il suo integrale fra 0 e 20 minuti, che si misura in «minuti di stella piena»: il numero di minuti di luce normale che l'eclissi ha tolto.

Ninfa usa prima i rettangoli, con il valore all'inizio di ogni intervallo di due minuti. La somma è $2\cdot(0+0{,}08+0{,}22+0{,}38+0{,}52+0{,}60+0{,}52+0{,}38+0{,}22+0{,}08)=6{,}00$. Poi usa i trapezi, con la media dei valori agli estremi di ogni intervallo; poiché la curva comincia e finisce a zero, il risultato è ancora 6,00. Infine Gilberta mostra la regola di Simpson, che su ogni coppia di intervalli sostituisce alla curva una parabola per tre punti: con pesi 1, 4, 2, 4, …, 4, 1 moltiplicati per un terzo del passo, si ottiene
$$\frac23\bigl[0+4\,(0{,}08+0{,}38+0{,}60+0{,}38+0{,}08)+2\,(0{,}22+0{,}52+0{,}52+0{,}22)+0\bigr]\approx6{,}03.$$
I tre metodi concordano entro mezzo punto percentuale: l'eclissi ha tolto alla stazione circa sei minuti di stella piena, distribuiti su venti minuti. Olimpia osserva che, a parità di energia mancante, un'eclissi più breve e più profonda raffredderebbe di più la piastra, perché il raffreddamento è più rapido quando la piastra è più calda: l'integrale dice quanta energia è mancata, e la forma della curva dice come.

Olimpia traduce il risultato in energia. In cima all'atmosfera la luce della stella porta quasi 9 kW per metro quadrato, e al suolo ne arriva una parte; sei minuti di stella piena corrispondono quindi al più a circa 3 megajoule per metro quadrato sottratti al suolo durante l'eclissi. È un'energia piccola rispetto a quella di un giorno intero, e spiega perché il suolo, dopo un'eclissi, recupera in pochi minuti la temperatura di prima. Ninfa osserva che un'eclissi con la stessa forma ma lunga il doppio darebbe un deficit doppio: l'integrale cresce in proporzione alla durata, come cresce in proporzione all'altezza della curva.

## Il passo dei campioni {#passo}

Gilberta chiede di ripetere i conti usando un campione ogni quattro minuti, cioè soltanto i valori ai minuti 0, 4, 8, 12, 16 e 20. I trapezi danno $4\cdot(0{,}22+0{,}52+0{,}52+0{,}22)=5{,}92$, poco meno di prima. Con passi più lunghi il metodo perde i dettagli della curva fra un campione e l'altro. Ninfa chiede quale sia il valore vero. Gilberta risponde che con i soli dati nessuno può saperlo con certezza: fra due campioni la curva potrebbe fare qualunque cosa. Si può fidarsi dei campioni perché la luminosità di una stella eclissata da una luna varia in modo regolare, con una derivata seconda limitata, e per funzioni di questo tipo l'errore dei trapezi diminuisce come il quadrato del passo. Dimezzando il passo da quattro a due minuti, l'errore dovrebbe ridursi di circa quattro volte; la differenza fra 5,92 e 6,00 suggerisce che con il passo di due minuti l'errore sia ormai di qualche centesimo.

## Ciò che i dati dicono e ciò che tacciono {#limiti}

Olimpia ricorda che il fotometro misurava con un'incertezza di circa un centesimo. Ogni stima della derivata, che divide una differenza di due misure per due minuti, ha quindi un'incertezza di circa un centesimo al minuto: i rapporti 0,07 e 0,08 di metà ingresso sono distinguibili a stento. Le stime dell'integrale, invece, sommano molte misure, e i loro errori in parte si compensano: l'energia mancante è nota con più precisione della rapidità dell'oscuramento. Gilberta conclude con una regola pratica: derivare dati misurati amplifica il rumore, integrarli lo attenua.

## Che cosa resta {#bilancio}

Da una tabella di valori la derivata si stima con rapporti incrementali, e i loro cambiamenti segnalano la curvatura e i punti di flesso; un minimo si riconosce dal cambio di segno dei rapporti. Un'accumulazione si calcola con somme di rettangoli, di trapezi o con la regola di Simpson, e i risultati concordano quando i campioni sono abbastanza fitti. Fra un campione e l'altro i dati tacciono, e la fiducia nei metodi numerici poggia su ipotesi di regolarità della grandezza misurata. Derivare dati misurati amplifica il rumore, integrarli lo attenua.

## Domande di controllo {#controllo}

::: esercizio La luce mancante a metà [base]
Con i trapezi e il passo di due minuti, quanta luce è mancata nei primi dieci minuti dell'eclissi?
>>> soluzione
$2\cdot\bigl(\tfrac02+0{,}08+0{,}22+0{,}38+0{,}52+\tfrac{0{,}60}2\bigr)=2\cdot1{,}50=3{,}00$ minuti di stella piena, metà del totale, come richiede la simmetria.
:::

::: esercizio Un'eclissi più profonda [base]
In un'altra eclissi la luce mancante è il doppio di quella della tabella in ogni istante. Quanto vale l'energia mancante? E la massima rapidità dell'oscuramento?
>>> soluzione
L'integrale è lineare: 12 minuti di stella piena. Anche i rapporti incrementali raddoppiano: la massima rapidità diventa 0,16 al minuto.
:::

::: esercizio Simpson con passo quattro [medio]
Applica la regola di Simpson ai campioni presi ogni quattro minuti, se possibile. Che cosa impedisce il calcolo?
>>> soluzione
Con i minuti 0, 4, 8, 12, 16, 20 gli intervalli sono cinque, un numero dispari, e la regola di Simpson richiede di raggrupparli a coppie. Servirebbe un numero pari di intervalli, per esempio usando i campioni ogni due minuti.
:::

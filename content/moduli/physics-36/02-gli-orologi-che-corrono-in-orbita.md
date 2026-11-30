---
id: m02
titolo: Gli orologi che corrono in orbita
sottotitolo: Capitolo di lavoro alla stazione meteorologica che ospita l'antenna di controllo dei satelliti di navigazione, dove un orologio atomico va regolato prima del lancio, per calcolare quanto lo rallenta la velocità orbitale, quanto lo accelera la quota e perché, senza correzioni, la navigazione del pianeta sbaglierebbe di chilometri ogni giorno
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: dilatazione dei tempi; relatività e navigazione satellitare; postulati della relatività
fonti: Libro della galassia, capitolo «Relatività ristretta», paragrafi «La dilatazione dei tempi» e «La relatività in orbita: il GPS»
c-gm: g*(R*1000)^2
c-rs: R+15000
c-vs: sqrt(gm/(rs*1000))
c-per: 2*pi*rs*1000/vs/3600
c-sr: vs^2/(2*299792458^2)*86400e6
c-gr: gm/299792458^2*(1/(R*1000)-1/(rs*1000))*86400e6
c-net: gr-sr
c-err: net*1e-6*299792458/1000
c-fr: net/8.64
---
## La rete di Rais {#rete}

La stazione meteorologica di Rais sorge su un dosso a est di {{colonia}}, sopra il livello delle piene del fiume. Oltre ai pali degli anemometri e ai palloni sonda, ospita una grande antenna parabolica che comunica con i satelliti della rete di navigazione del pianeta: otto satelliti, in orbite circolari a 15 000 chilometri dal suolo, che i coloni e il {{villaggio}} usano per orientarsi nella foresta, guidare i veicoli fra le miniere e coordinare le squadre durante le tempeste. Un nono satellite è pronto per il lancio, e Velio Gherardini deve regolarne l'orologio. Leonida Pellandini, il tecnico della stazione, lo aiuta, e Ivano Calamai è venuto a guardare.

## Come si trova una posizione {#posizione}

Ogni satellite trasmette continuamente un segnale con l'ora del suo orologio atomico e la propria posizione. Un ricevitore a terra misura l'istante in cui riceve ciascun segnale e, moltiplicando per $c$ la differenza fra l'istante di ricezione e quello di emissione, ottiene la distanza dal satellite. Tre distanze individuano un punto nello spazio; ne serve una quarta perché l'orologio del ricevitore, economico e impreciso, ha un errore che va calcolato insieme alla posizione. Per questo un ricevitore deve vedere almeno quattro satelliti. Conta anche la loro disposizione nel cielo: se i satelliti visibili sono tutti nella stessa regione, le sfere di distanza si tagliano ad angoli stretti e un piccolo errore sui tempi si allarga in un grande errore sulla posizione; se sono sparsi in direzioni diverse, si tagliano ad angoli ampi e la posizione è precisa. Per questo gli otto satelliti di {{colonia}} sono distribuiti su più piani orbitali, in modo che da ogni punto del pianeta se ne vedano sempre almeno quattro ben separati.

Il metodo funziona soltanto se gli orologi dei satelliti battono tutti allo stesso ritmo e in accordo con quelli della stazione. Un errore di un nanosecondo sul tempo diventa un errore di 30 centimetri sulla distanza. Velio fa notare a Ivano che qui la relatività smette di essere una curiosità: alle velocità e alle quote dei satelliti, gli orologi si spostano di microsecondi al giorno.

## L'effetto della velocità {#velocita}

Un satellite in orbita circolare di raggio $r$ attorno a un pianeta di massa $M$ ha velocità $v=\sqrt{GM/r}$. Il prodotto $GM$ si ricava dalla gravità al suolo, $GM=gR^2$. Con un raggio del pianeta di {{R|0}} chilometri e un'orbita a 15 000 chilometri di quota, il raggio dell'orbita vale {{rs|0}} chilometri, la velocità circa {{vs|0}} metri al secondo, e un giro dura circa {{per|1}} ore.

Per la dilatazione dei tempi, un orologio che si muove a velocità $v$ batte più lentamente di uno fermo, di una frazione $\gamma-1\approx v^2/(2c^2)$ per velocità piccole rispetto a $c$. Con la velocità del satellite la frazione vale circa un decimo di miliardesimo; in un giorno di 86 400 secondi l'orologio in orbita resta indietro di circa {{sr|1}} microsecondi rispetto a uno fermo.

Ivano obietta che il satellite vede l'orologio della stazione muoversi, e che quindi dovrebbe vederlo rallentare. Velio riconosce che la domanda è giusta e la rimanda al modulo sul paradosso dei gemelli. Qui basta osservare che i due orologi si confrontano sempre attraverso lo stesso sistema di riferimento, quello che non ruota con il pianeta e ha origine nel suo centro, in cui la stazione e il satellite si muovono entrambi; in quel sistema il satellite è il più veloce.

## L'effetto della quota {#quota}

La relatività ristretta non è tutta la storia. La relatività generale, la teoria della gravità che Einstein completò nel 1915, prevede che un orologio più in alto in un campo gravitazionale batta più in fretta di uno più in basso. La frazione di cui differiscono è la differenza del potenziale gravitazionale divisa per $c^2$:

$$\frac{\Delta f}{f}=\frac{GM}{c^2}\left(\frac1R-\frac1r\right).$$

Per i satelliti di {{colonia}} l'orologio in orbita guadagna per questo effetto circa {{gr|1}} microsecondi al giorno. È un effetto più grande di quello della velocità, e di segno opposto.

Ivano vuole sapere se qualcuno abbia mai misurato questo effetto senza satelliti. Velio gli racconta tre esperimenti. Nel 1960, a Harvard, Robert Pound e Glen Rebka mandarono raggi gamma dalla base alla cima di una torre di circa 22 metri e misurarono che arrivavano con una frequenza più bassa di circa 2,5 parti su $10^{15}$, come previsto, con un'incertezza del dieci per cento, poi ridotta all'uno per cento. Nel 1976 la missione Gravity Probe A portò un orologio a maser d'idrogeno fino a 10 000 chilometri di quota su un razzo e confermò l'effetto con una precisione migliore di un decimillesimo. Nel 2010, al NIST di Boulder, James Chou e i suoi colleghi confrontarono due orologi ottici a ioni d'alluminio, uno dei quali sollevato di 33 centimetri, e videro quello più alto battere più in fretta. Con gli orologi di oggi, osserva Velio, si può misurare la differenza di quota fra due stanze dalla differenza del ritmo dei loro orologi.

## Il bilancio {#bilancio}

Sommando i due effetti, l'orologio di un satellite anticipa di circa {{net|1}} microsecondi al giorno rispetto a quelli della stazione. Moltiplicato per la velocità della luce, è un errore di distanza di circa {{err|1}} chilometri al giorno. Leonida commenta che dopo una settimana un rover guidato dai satelliti cercherebbe la miniera nel mezzo del fiume.

La correzione si fa prima del lancio. L'orologio del satellite è regolato in fabbrica a una frequenza un po' più bassa di quella nominale, in modo che, una volta in orbita, i due effetti lo riportino esattamente al ritmo degli orologi a terra. La frazione di cui va abbassata è {{fr|2}} parti su $10^{10}$: per un oscillatore che a terra dovrebbe battere a 10 megahertz, una differenza di circa {{fr|2}} millesimi di hertz. Velio inserisce il valore nel programma dell'orologio e Ivano lo trascrive nel registro della stazione.

## Dopo il lancio {#dopo}

La correzione di fabbrica è soltanto il primo passo. Una volta in orbita, l'orologio del satellite viene confrontato ogni giorno con quelli della stazione di Rais attraverso l'antenna di controllo. Nessun orologio è perfetto: anche un buon orologio atomico deriva di qualche miliardesimo di secondo al giorno per cause sue, come piccole variazioni di temperatura. La stazione calcola lo scarto residuo di ogni satellite e glielo trasmette, e ogni satellite lo include nel suo segnale: il ricevitore a terra corregge l'ora del satellite prima di calcolare la distanza. Leonida mostra a Ivano la tabella del giorno, con gli scarti degli otto satelliti, tutti di pochi nanosecondi. Senza la correzione relativistica, la stessa tabella mostrerebbe scarti di decine di microsecondi dopo il primo giorno.

## Il confronto con la Terra {#terra}

Sulla Terra la rete statunitense GPS usa satelliti a circa 20 200 chilometri di quota, che viaggiano a circa 3,87 chilometri al secondo. Per la relatività ristretta i loro orologi ritardano di circa 7 microsecondi al giorno; per la relatività generale anticipano di circa 46. L'effetto netto è un anticipo di circa 38 microsecondi al giorno, che senza correzioni produrrebbe errori di posizione di più di dieci chilometri al giorno. Anche lì gli orologi dei satelliti vengono regolati prima del lancio a una frequenza leggermente più bassa, e le stesse correzioni sono applicate dagli altri sistemi di navigazione, dall'europeo Galileo al russo GLONASS e al cinese BeiDou. La relatività, osserva Velio, è diventata una correzione d'ingegneria che miliardi di telefoni usano ogni giorno.

Restano piccole correzioni periodiche. Un'orbita leggermente ellittica porta il satellite più in alto e più in basso, e più lento e più veloce, a ogni giro; il ricevitore le calcola dalla posizione trasmessa dal satellite. E poiché il pianeta ruota mentre il segnale viaggia, anche la rotazione va considerata nel calcolo dei tempi di volo. Un segnale che scende da 15 000 chilometri impiega circa cinquanta millesimi di secondo, e in quel tempo un ricevitore sull'equatore, trascinato dalla rotazione a più di cinquecento metri al secondo, si sposta di una ventina di metri: senza questa correzione la posizione calcolata sarebbe sbagliata proprio di tanto.

## Riassunto {#riassunto}

Un sistema di navigazione satellitare misura distanze cronometrando segnali radio, e un nanosecondo di errore vale 30 centimetri. Gli orologi in orbita sono rallentati dalla loro velocità, di una frazione $v^2/(2c^2)$ per la dilatazione dei tempi, e accelerati dalla quota, di una frazione $GM(1/R-1/r)/c^2$ per la relatività generale. Per i satelliti del pianeta, a 15 000 chilometri, il bilancio è un anticipo di circa {{net|1}} microsecondi al giorno, cioè un errore di circa {{err|1}} chilometri al giorno; per il GPS terrestre l'anticipo è di circa 38 microsecondi. Gli orologi vengono regolati prima del lancio a una frequenza leggermente più bassa.

## Domande di controllo {#controllo}

::: esercizio Nanosecondi e metri [base]
Un errore di 1 ns sul tempo di volo corrisponde a 30 cm di distanza. A quanti metri corrisponde un errore di 1 μs?
>>> soluzione
$1\ \mu{\rm s}=1000$ ns, cioè $1000\times0{,}30=300$ m.
:::

::: esercizio Il ritardo per la velocità [medio]
Si calcoli il ritardo giornaliero, dovuto soltanto alla velocità, di un orologio che viaggia a {{vs|0}} m/s, usando $\gamma-1\approx v^2/(2c^2)$.
>>> soluzione
$v^2/(2c^2)\approx({{vs|0}})^2/(2\times(3{,}00\times10^8)^2)$; moltiplicando per 86 400 s si ottengono circa {{sr|1}} μs al giorno.
:::

::: esercizio La frequenza di fabbrica [avanzato]
Gli orologi dei satelliti anticipano di {{net|1}} μs al giorno. Di quale frazione va abbassata in fabbrica la frequenza dei loro oscillatori, e di quanti hertz per un oscillatore da 10 MHz?
>>> soluzione
La frazione è $\Delta t/t={{net|1}}\times10^{-6}/86\,400\approx{{fr|2}}\times10^{-10}$; per 10 MHz la differenza è circa ${{fr|2}}\times10^{-3}$ Hz.
:::

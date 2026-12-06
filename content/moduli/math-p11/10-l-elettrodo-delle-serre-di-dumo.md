---
id: m10
titolo: L'elettrodo delle serre di Dumo
sottotitolo: Lo strumento che misura il pH della soluzione nutritiva, letto attraverso l'equazione di Nernst; la membrana di vetro e l'elettrodo di riferimento, la pendenza in millivolt per unità di pH e la sua dipendenza dalla temperatura, la taratura con due tamponi, l'efficienza dell'elettrodo, la lettura di un campione e gli errori che lo strumento non vede
tipo: strumento
livello: applica
minuti: 40
luogo: sito:serre
concetti: equazione di Nernst; pH ed equilibrio di un acido debole; retta di calibrazione e incertezza; soluzioni tampone e relazione di Henderson e Hasselbalch; dimensioni e omogeneità delle leggi
fonti: Matematica di base, dispensa del corso, argomento avanzato P11 «Scala, energia, equilibrio e trasformazioni», paragrafi «Logaritmi, acidità e potenziale elettrico» e «L'equazione di Nernst»; le letture dell'elettrodo sono di fantasia
---
## Il pH delle radici {#radici}

Nelle serre di Dumo undici coltivatori della colonia {{colonia}} fanno crescere le piante con le radici immerse in una soluzione nutritiva, senza terra. Le radici assorbono i sali in modo diverso a seconda dell'acidità della soluzione, e i coltivatori la mantengono di solito fra pH 5,5 e 6,5, un intervallo in cui la maggior parte dei nutrienti resta disponibile. Ogni mattina Ambrogina Tomasello controlla il pH con un elettrodo di vetro collegato a un piccolo strumento. Bonifacio Brugnoli, che ne cura la manutenzione, ha accettato di smontarlo davanti alla classe di Tecla Pedrazzini: il suo funzionamento è un'applicazione diretta dell'equazione di Nernst.

## Una membrana di vetro {#membrana}

L'elettrodo è un tubo che termina con un bulbo di vetro speciale, sottilissimo. Il vetro scambia ioni idrogeno con le soluzioni che lo bagnano, quella interna al bulbo, di acidità fissata, e quella esterna da misurare. Se le due acidità sono diverse, fra le due facce della membrana si stabilisce una differenza di potenziale. Per misurarla serve un secondo elettrodo, di riferimento, il cui potenziale non dipende dalla soluzione; nei modelli moderni i due elettrodi sono riuniti in un unico corpo. Lo strumento misura la tensione fra i due, in millivolt.

La relazione fra tensione e acidità segue dall'equazione di Nernst. Per uno ione con una carica positiva, un rapporto fra le attività dei due lati produce una tensione proporzionale al suo logaritmo:
$$E=E^\circ-\frac{RT\ln10}F\,\mathrm{pH},$$
dove $E^\circ$ raccoglie i contributi costanti dell'elettrodo, $R$ è la costante dei gas, $T$ la temperatura assoluta e $F$ la costante di Faraday. Arcangelo Iacobelli controlla le unità: $RT$ è un'energia per mole, $F$ una carica per mole, e il loro rapporto è un'energia per unità di carica, cioè una tensione. Il coefficiente si chiama pendenza dell'elettrodo. A 25 gradi vale circa 59,16 millivolt per unità di pH, a 20 gradi 58,17, a 5 gradi 55,19: è proporzionale alla temperatura assoluta.

## La taratura con due tamponi {#taratura}

Un elettrodo reale si scosta un poco dalla teoria. Il valore di $E^\circ$ cambia da un elettrodo all'altro e con l'invecchiamento, e la pendenza è di solito un poco inferiore a quella ideale. Per questo lo strumento va tarato ogni giorno con due soluzioni tampone di pH noto, che resistono alle piccole contaminazioni e mantengono il loro valore. Ambrogina usa due tamponi con pH 7,00 e 4,01 alla temperatura della serra, 20 gradi, e legge rispettivamente $-4{,}0$ e $+167{,}5$ millivolt.

La retta per due punti è la retta di calibrazione. La pendenza misurata è
$$s=\frac{167{,}5-(-4{,}0)}{4{,}01-7{,}00}\approx-57{,}36\ \text{millivolt per unità di pH},$$
e il rapporto con la pendenza ideale a 20 gradi, $57{,}36/58{,}17\approx0{,}986$, si chiama efficienza dell'elettrodo. Un valore del 98,6 per cento indica un elettrodo in buono stato; quando l'efficienza scende molto sotto il 95 per cento, Bonifacio pulisce o sostituisce il bulbo. Con due soli punti la retta passa esattamente per entrambi, senza residui da esaminare: per controllare la linearità servirebbe un terzo tampone, per esempio a pH 10, che Ambrogina usa una volta al mese.

## La lettura di un campione {#lettura}

Il campione della vasca principale dà una tensione di $+55{,}0$ millivolt. Invertendo la retta di calibrazione,
$$\mathrm{pH}=7{,}00+\frac{55{,}0-(-4{,}0)}{-57{,}36}\approx5{,}97.$$
La soluzione è dentro l'intervallo desiderato. Arcangelo nota che la scala è sensibile: una differenza di un millivolt corrisponde a meno di due centesimi di unità di pH, quindi lo strumento deve misurare tensioni con la precisione di un decimo di millivolt per dare il pH al centesimo.

C'è una seconda difficoltà, meno evidente. La membrana di vetro ha una resistenza elettrica enorme, di centinaia di megaohm. Se lo strumento assorbisse anche una piccolissima corrente, la caduta di tensione sulla membrana falserebbe la lettura. Lo strumento è dunque un voltmetro con una resistenza d'ingresso molto maggiore di quella del vetro, e per questo i cavi dell'elettrodo sono schermati e le connessioni vanno tenute asciutte: l'umidità sui contatti può creare percorsi di corrente che alterano la misura.

## Quando la temperatura cambia {#temperatura}

Di notte la serra si raffredda, e la soluzione può scendere a 12 gradi. A quella temperatura la pendenza dell'elettrodo diminuisce nella proporzione delle temperature assolute, $285{,}15/293{,}15$, e diventa circa $-55{,}79$ millivolt per unità di pH. Se lo strumento usasse ancora la pendenza tarata a 20 gradi, la stessa soluzione a pH 5,97 produrrebbe una tensione di circa $+53{,}5$ millivolt, e lo strumento leggerebbe pH 6,00. L'errore, tre centesimi, è piccolo vicino a pH 7, dove le rette alle due temperature si incrociano, e cresce allontanandosi da quel valore. Per questo lo strumento ha un sensore di temperatura nel corpo dell'elettrodo e corregge automaticamente la pendenza. Tecla precisa che la correzione riguarda soltanto l'elettrodo: il pH vero della soluzione cambia anch'esso con la temperatura, perché cambiano gli equilibri chimici, e quella variazione è reale e va lasciata nella misura.

## Che cosa lo strumento non vede {#limiti}

Lo strumento misura l'attività degli ioni idrogeno, la grandezza che compare nell'equazione di Nernst; nelle soluzioni diluite coincide quasi con la concentrazione divisa per una mole al litro, ma nelle soluzioni ricche di sali le due grandezze si separano. La soluzione nutritiva contiene parecchi sali, e il pH misurato descrive l'acidità che le radici effettivamente sentono, senza dare direttamente la concentrazione degli ioni. Bonifacio aggiunge due avvertenze pratiche. Un elettrodo che resta a secco perde la sua risposta, perché lo strato idratato della membrana si altera; e un elettrodo sporco di depositi delle soluzioni nutritive risponde lentamente, con letture che si stabilizzano soltanto dopo minuti. In entrambi i casi la taratura quotidiana se ne accorge, perché l'efficienza cala o il valore a pH 7 si sposta.

## Domande sullo strumento {#esercizi}

::: esercizio La pendenza ideale [base]
Calcola la pendenza ideale dell'elettrodo a 30 gradi, sapendo che a 25 gradi vale 59,16 millivolt per unità di pH.
>>> soluzione
La pendenza è proporzionale alla temperatura assoluta: $59{,}16\cdot303{,}15/298{,}15\approx60{,}15$ millivolt per unità di pH.
:::

::: esercizio Un campione più acido [medio]
Con la taratura del modulo, un campione dà $+110{,}0$ millivolt. Qual è il suo pH, e di quante volte è maggiore l'attività degli ioni idrogeno rispetto al campione a pH 5,97?
>>> soluzione
$\mathrm{pH}=7{,}00+(110{,}0+4{,}0)/(-57{,}36)\approx5{,}01$. La differenza di pH è circa 0,96, e il rapporto delle attività è $10^{0{,}96}\approx9{,}1$.
:::

::: esercizio Un elettrodo invecchiato [medio]
Il giorno dopo un elettrodo dà $-2{,}0$ millivolt a pH 7,00 e $+152{,}0$ millivolt a pH 4,01, sempre a 20 gradi. Calcola l'efficienza e commenta.
>>> soluzione
La pendenza è $154{,}0/(-2{,}99)\approx-51{,}5$ millivolt per unità di pH, e l'efficienza $51{,}5/58{,}17\approx0{,}885$. È molto sotto il 95 per cento: l'elettrodo va pulito o sostituito, perché anche dopo la taratura risponderebbe lentamente e in modo poco affidabile.
:::

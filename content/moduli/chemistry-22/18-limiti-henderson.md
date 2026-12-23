---
id: m18
titolo: Dove l'equazione sbaglia
sottotitolo: Cinque casi in cui Henderson-Hasselbalch dà il valore sbagliato
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:masso
concetti: equazione di Henderson-Hasselbalch; pH apparente; forza ionica; diluizione di un tampone; acido poliprotico; capacità tamponante
fonti: R. G. Bates, Determination of pH: Theory and Practice, 2ª edizione, Wiley, 1973, capitoli 2 e 4; K. S. Pitzer, Activity Coefficients in Electrolyte Solutions, 2ª edizione, CRC Press, 1991, capitolo 3; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitolo 9; W. Stumm, J. J. Morgan, Aquatic Chemistry, 3ª edizione, Wiley, 1996, capitolo 3; Libro della galassia, capitolo «Soluzioni tampone», sezione «Errori frequenti»
---

## Che cosa l'equazione assume {#assume}

L'equazione di Henderson-Hasselbalch si ricava dalla costante di dissociazione con tre passaggi, e ciascun passaggio porta con sé un'assunzione.

Il primo è l'uso delle concentrazioni al posto delle attività, che vale a forza ionica bassa.

Il secondo è l'identificazione delle concentrazioni all'equilibrio con quelle nominali, cioè con quelle pesate, che vale quando la dissociazione dell'acido e l'idrolisi della base coniugata sono trascurabili rispetto alle quantità presenti.

Il terzo è la trascuratezza degli ioni dell'acqua, che vale quando le concentrazioni della coppia sono grandi rispetto a $10^{-7}$ molari.

Il registro dei tamponi raccoglie in una pagina i cinque casi in cui una delle tre assunzioni cade, e Pietro Sandri la fa copiare a chiunque entri in laboratorio.

## Primo caso: la forza ionica {#ionica}

È il caso più frequente e il meno grave.

A forza ionica 0,1 molari i coefficienti di attività degli ioni monovalenti valgono circa 0,78, e l'equazione scritta con le concentrazioni dà un pH che si discosta da quello misurato di circa 0,1 unità per una coppia acido neutro e base monovalente.

L'entità dello scostamento dipende dalle cariche delle due specie. Per la coppia acetico e acetato, che passa da neutro a monovalente, lo scostamento vale circa 0,11 unità a forza ionica 0,1. Per la coppia diidrogenofosfato e idrogenofosfato, che passa da monovalente a bivalente, vale circa 0,33 unità, tre volte tanto.

La correzione si fa con la legge di Debye e Hückel estesa, oppure, nella pratica, misurando il pH e correggendo per aggiunta. Il registro prescrive la seconda via per tutti i tamponi operativi e la prima per i lavori pubblicabili.

## Secondo caso: i tamponi molto diluiti {#diluiti}

Sotto il millimolare l'equazione cessa di valere, perché le concentrazioni della coppia si avvicinano a quelle degli ioni dell'acqua.

Il caso limite è istruttivo. Un tampone acetato $10^{-7}$ molari in tutto, con le due specie equimolari, dovrebbe avere pH 4,74 secondo l'equazione. Il calcolo esatto, che impone il bilancio di carica insieme ai bilanci di massa, dà pH 6,89, cioè più di due unità più alto.

La ragione è che a quelle concentrazioni l'acqua domina: gli ioni idrogeno che l'acqua fornisce sono più numerosi di quelli che la coppia può scambiare, e il pH si avvicina a quello dell'acqua pura.

La regola pratica che il laboratorio applica è che sotto il millimolare si risolve il sistema completo e sopra si usa l'equazione.

## Terzo caso: le coppie con costanti estreme {#estreme}

Per un acido molto forte o molto debole, la seconda assunzione cade anche a concentrazioni ordinarie.

Si consideri un acido con $K_a = 10^{-2}$, cioè pKa 2, e un tampone 0,010 molari con le due specie equimolari. L'equazione darebbe pH 2,00. Il calcolo esatto dà 2,55, perché a quel pH la dissociazione dell'acido è così estesa che le concentrazioni all'equilibrio si discostano molto da quelle nominali.

La regola, che il registro riporta, è che l'equazione vale quando $K_a$ è piccolo rispetto alla concentrazione della coppia. Per $K_a$ superiore a un centesimo della concentrazione, il calcolo esatto è obbligatorio.

Il caso simmetrico riguarda le coppie la cui base coniugata è troppo forte, e la regola è la stessa con $K_b$ al posto di $K_a$.

## Quarto caso: gli acidi poliprotici {#poliprotici}

Per un acido con più protoni, l'equazione vale per una dissociazione alla volta, e soltanto se le costanti successive sono abbastanza separate.

Per l'acido fosforico, con pKa a 2,15, 7,20 e 12,35, la separazione è di cinque unità e l'approssimazione regge: un tampone a pH 7,0 contiene praticamente solo le due specie centrali, e le altre due sono trascurabili.

Per l'acido citrico, con pKa a 3,13, 4,76 e 6,40, la separazione è di circa 1,6 unità, e a pH 4,76 sono presenti quattro specie invece di due, due delle quali in piccola quantità. L'equazione applicata alla seconda dissociazione è giusta per la miscela equimolare, dove i due errori si compensano, e sbaglia da uno a tre decimi verso gli estremi dell'intervallo.

Per un acido con due costanti ancora più vicine, come l'acido succinico con pKa 4,21 e 5,61, separati da 1,4 unità, l'equazione non è utilizzabile e serve il trattamento completo.

## Quinto caso: i tamponi con un componente volatile {#volatile}

Il caso del sistema carbonato è il quinto, ed è quello che è costato un circuito a {{colonia}}.

L'equazione presuppone che le quantità delle due specie restino quelle pesate, e per il sistema carbonato questo richiede che l'anidride carbonica non sfugga. In un recipiente chiuso la condizione vale; in un circuito ventilato il componente acido si perde.

L'equazione resta formalmente vera: il pH continua a essere dato dal rapporto fra le specie presenti. Quello che cade è l'uso che se ne fa, cioè calcolare il pH dalle quantità pesate invece che da quelle residue.

Lo stesso limite riguarda i tamponi che precipitano, come il fosfato in presenza di calcio, e quelli che vengono metabolizzati, come l'acetato nelle serre.

## Come riconoscere quando serve il calcolo esatto {#riconoscere}

Il registro riassume in cinque controlli, da eseguire prima di usare l'equazione.

La concentrazione della coppia è sopra il millimolare?

La costante è piccola rispetto alla concentrazione, cioè $K_a < C/100$?

Le costanti successive, per un poliprotico, distano almeno tre unità?

La forza ionica è sotto 0,05 molari, oppure la correzione è stata applicata?

Le specie della coppia restano nella soluzione, senza evaporare, precipitare o essere consumate?

Cinque risposte affermative autorizzano l'equazione. Una negativa richiede il calcolo esatto o la misura diretta, e il laboratorio preferisce la seconda, perché richiede cinque minuti contro i trenta del primo.

## Che cosa fare quando l'equazione cade {#cade}

I cinque casi hanno rimedi diversi, e il registro li mette in fila con il tempo che ciascuno richiede.

**Per la forza ionica**, due vie. La correzione con Debye e Hückel esteso richiede dieci minuti di calcolo e conoscere i parametri di dimensione degli ioni. La misura diretta con correzione per aggiunta richiede quindici minuti di laboratorio e nessun parametro. Il registro prescrive la seconda per i tamponi operativi.

**Per i tamponi diluiti**, il calcolo esatto. Il sistema da risolvere comprende la costante di dissociazione, il prodotto ionico dell'acqua, il bilancio di massa sulla coppia e il bilancio di carica: quattro equazioni in quattro incognite, che si riducono a un'equazione di terzo grado in $[\mathrm{H^+}]$ e si risolvono numericamente in pochi secondi.

**Per le coppie con costanti estreme**, lo stesso calcolo esatto, con la stessa struttura.

**Per i poliprotici con costanti vicine**, il calcolo completo con tutte le specie, che per un triprotico dà un'equazione di quinto grado. Il laboratorio usa un programma scritto da Pietro Sandri.

**Per i tamponi con componenti volatili o reattivi**, nessun calcolo rimedia: serve la misura periodica della capacità, perché la composizione reale si discosta da quella nominale in modo imprevedibile.

L'ultimo caso è quello che il registro considera più importante, perché è l'unico in cui il rimedio è una procedura invece di un calcolo.

## Una regola che riassume {#regola}

Il modulo si chiude con la regola che Pietro ripete a chi entra in laboratorio.

L'equazione di Henderson-Hasselbalch è esatta quando si usa con le attività e con le concentrazioni all'equilibrio. Tutto ciò che la fa sbagliare è l'uso delle concentrazioni nominali al posto delle attività all'equilibrio, e i cinque casi del modulo sono cinque modi diversi in cui quella sostituzione cade.

La riformulazione è utile perché riduce cinque regole a una. Davanti a un caso nuovo, la domanda da porsi è se le concentrazioni nominali coincidano con le attività all'equilibrio, e la risposta si ottiene chiedendosi che cosa potrebbe far differire le due cose: ioni che si attraggono, acqua che contribuisce, specie che si dissociano troppo, altre specie della stessa famiglia, componenti che se ne vanno.

## Domande {#esercizi}

::: esercizio La coppia bivalente [medio]
Perché lo scostamento dovuto alla forza ionica è maggiore per la coppia fosfato che per quella acetato?
>>> soluzione
Perché la coppia fosfato passa da uno ione monovalente a uno bivalente, e il coefficiente di attività di uno ione bivalente si discosta dall'unità molto più di quello di un monovalente. Lo scostamento è circa tre volte maggiore.
:::

::: esercizio Il tampone diluitissimo [avanzato]
Perché un tampone acetato $10^{-7}$ molari in tutto, equimolare, ha pH 6,89 invece di 4,74?
>>> soluzione
Perché a quella concentrazione gli ioni idrogeno forniti dall'acqua superano quelli che la coppia può scambiare, quindi il pH è dominato dall'autoprotolisi dell'acqua e si avvicina a 7.
:::

::: esercizio L'acido troppo forte [avanzato]
Perché l'equazione sbaglia per un acido con $K_a = 10^{-2}$ in un tampone 0,010 molari?
>>> soluzione
Perché a quel pH la dissociazione dell'acido è estesa, quindi le concentrazioni all'equilibrio si discostano molto da quelle nominali. L'equazione presuppone che le due coincidano, e la condizione richiede $K_a$ piccolo rispetto alla concentrazione.
:::

::: esercizio I cinque controlli [medio]
Elenca i cinque controlli da eseguire prima di usare l'equazione.
>>> soluzione
Concentrazione sopra il millimolare; costante piccola rispetto alla concentrazione; costanti successive separate di almeno tre unità; forza ionica bassa o corretta; specie che restano in soluzione senza evaporare, precipitare o essere consumate.
:::

---
id: m13
titolo: Il cavo sopra il cratere
sottotitolo: Quanto deve abbassarsi un cavo teso perché non si spezzi, deciso con un diagramma di forze e una tabella di numeri
tipo: caso
livello: applica
minuti: 35
luogo: raro:cratere
concetti: equilibrio di forze; scomposizione lungo direzioni oblique; somma e differenza di vettori; componenti cartesiane; modulo, direzione e verso; momento di una forza
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafi «Somma e differenza: comporre spostamenti, velocità e forze» ed «Equazioni vettoriali e vincoli geometrici»; il progetto della teleferica è di fantasia
c-mc: 250
c-pc: mc*g
c-th: atan(15/150)
c-tc: pc/(2*sin(th))
c-te: mc*9.81/(2*sin(th))
c-tk: tc/1000
c-t5: pc/(2*sin(atan(5/150)))
c-sl: pc/40000
c-ts: asin(sl)
c-fr: 150*tan(ts)
c-a1: atan(15/100)
c-a2: atan(15/200)
c-t1: pc/(sin(a1)+cos(a1)*tan(a2))
c-t2: t1*cos(a1)/cos(a2)
c-hh: t1*cos(a1)
---
## Il caso {#caso}

Il cratere a est della colonia è largo poco più di trecento metri, con pareti ripide e un fondo dove i geologi hanno trovato un affioramento di minerali rari. Scendere e risalire a piedi richiede mezza giornata; aggirarlo con il rover, ancora di più. La squadra tecnica propone di tendere un cavo d'acciaio da un bordo all'altro, tra due piloni piantati alla stessa quota a 300 metri di distanza, e di farci scorrere un carrello con un verricello, per calare attrezzature nel fondo e trasportare campioni da un lato all'altro. Il carrello carico ha una massa di {{mc}} kg.

Il cavo disponibile in magazzino ha un carico di rottura di 60 kN. Le norme di sicurezza della colonia, copiate da quelle terrestri per gli impianti a fune, chiedono un coefficiente di sicurezza di almeno tre: in esercizio la tensione non deve superare un terzo del carico di rottura, cioè 20 kN. La domanda per il consiglio tecnico è quanto deve abbassarsi il cavo sotto il carico, cioè quale freccia deve avere, perché la tensione resti sotto quel limite.

## Il modello {#modello}

Il primo modello trascura per ora il peso del cavo e considera il carrello fermo a metà campata. Il punto in cui il carrello tocca il cavo è in equilibrio sotto tre forze: il peso del carrello, verticale e verso il basso, e le due tensioni dei tratti di cavo, dirette lungo il cavo verso i due piloni. La somma vettoriale delle tre forze deve essere nulla.

Con il carrello a metà campata la figura è simmetrica. Se ciascun tratto di cavo forma un angolo $\theta$ con l'orizzontale, le componenti orizzontali delle due tensioni sono uguali e opposte e si annullano; le componenti verticali, entrambe verso l'alto, devono equilibrare il peso:

$$ 2T\sin\theta = mg \qquad\Rightarrow\qquad T = \frac{mg}{2\sin\theta} . $$

L'angolo dipende dalla freccia $f$, cioè dall'abbassamento del cavo sotto la retta fra i piloni, e dalla semicampata di 150 metri: $\tan\theta = f/150$.

## I numeri {#numeri}

Su {{pianeta}} il peso del carrello carico vale $mg \approx {{pc|0}}$ N. Con una freccia di 15 metri l'angolo vale circa 5,7 gradi, e la tensione in ciascun tratto vale circa {{tc|0}} N, cioè circa {{tk|1}} kN. La formula mostra subito un fatto sorprendente: la tensione è circa cinque volte il peso del carrello. Un cavo quasi orizzontale deve tirare molto forte per sostenere anche un carico modesto, perché soltanto una piccola parte della sua tensione è diretta verso l'alto.

La squadra prepara una tabella per diverse frecce:

| Freccia | Angolo | Tensione su {{pianeta}} |
|---|---|---|
| 5 m | 1,9° | {{t5|0}} N |
| 15 m | 5,7° | {{tc|0}} N |
| 30 m | 11,3° | circa 7200 N |

Con una freccia di 5 metri la tensione supererebbe di molto il limite di esercizio e si avvicinerebbe al carico di rottura. Con 15 metri resta sotto il limite con un buon margine.

La freccia minima si ricava imponendo $T = 20\,000$ N nella formula: $\sin\theta = mg/40\,000 \approx {{sl|4}}$, e la freccia corrispondente vale $150\tan\theta \approx {{fr|1}}$ m. Sotto questa freccia il cavo lavora oltre il limite di sicurezza.

La gravità del pianeta pesa nel calcolo. Sulla Terra lo stesso carrello, con la stessa freccia di 15 metri, tenderebbe il cavo con circa {{te|0}} N, circa il 13 per cento in meno. Un progetto copiato da un impianto terrestre senza rifare i conti perderebbe una parte del suo margine di sicurezza.

## Il carrello fuori centro {#fuori-centro}

Il carrello non resta sempre a metà campata. Quando si trova a 100 metri dal pilone ovest, con la stessa freccia di 15 metri sotto di sé, i due tratti di cavo formano angoli diversi: circa 8,5 gradi verso il pilone vicino e circa 4,3 gradi verso quello lontano. La simmetria è perduta, e servono le due equazioni dell'equilibrio, una per componente:

$$ T_1\cos\theta_1 = T_2\cos\theta_2, \qquad T_1\sin\theta_1 + T_2\sin\theta_2 = mg . $$

La prima dice che le componenti orizzontali sono uguali: il cavo tira i due piloni verso l'interno con la stessa forza orizzontale. Ricavando $T_2$ dalla prima e sostituendo nella seconda si ottiene $T_1 \approx {{t1|0}}$ N e $T_2 \approx {{t2|0}}$ N. La componente orizzontale comune vale circa {{hh|0}} N. Le due tensioni sono quasi uguali, e entrambe minori di quella con il carrello al centro alla stessa freccia: la posizione più critica è quella centrale, dove gli angoli sono più piccoli a parità di abbassamento.

## La decisione {#decisione}

Il consiglio tecnico approva il progetto con una freccia di progetto di 15 metri sotto il carico massimo, che dà una tensione di circa 14 kN, sotto il limite di 20 kN. Il cavo viene tensionato a vuoto in modo che, con il carrello carico al centro, si abbassi proprio di quella quantità. Il verbale riporta anche le ipotesi del calcolo e i loro limiti.

Il peso proprio del cavo è stato trascurato nel primo calcolo. Un cavo pesante appeso fra due punti assume la forma di una catenaria, e la sua tensione cresce verso i piloni. Un cavo d'acciaio di questa portata pesa circa quattro decimi di chilogrammo al metro, e i suoi trecento metri pesano su {{pianeta}} circa la metà del carrello carico. Una stima con la formula della catenaria aggiunge circa 3 kN alla tensione: il totale resta sotto i 20 kN, con un margine minore di quello calcolato all'inizio. Il vento, che sul pianeta soffia forte e quasi sempre da ovest, spinge lateralmente il carrello: il diagramma delle forze diventa tridimensionale, e il cavo si inclina fuori dal piano verticale. Infine il carrello che parte e si ferma produce forze dinamiche, che si sommano al peso. Per tutte e tre le ragioni il coefficiente di sicurezza di tre non è un lusso.

## Che cosa si generalizza {#generalizza}

Il caso contiene una lezione che vale per ogni struttura tesa, dai fili del bucato ai ponti sospesi: una fune quasi orizzontale sostiene un carico verticale soltanto con una tensione molto più grande del carico stesso. Il diagramma delle forze, la scomposizione lungo gli assi e l'equazione vettoriale dell'equilibrio bastano a capirlo e a quantificarlo. Una persona che prova a tendere perfettamente orizzontale una corda con un peso appeso al centro scopre la stessa cosa con le mani: per quanto tiri, la corda si abbassa sempre un poco.

## Domande di controllo {#controllo}

::: esercizio La corda del bucato [base]
Una corda lunga 4 m è tesa fra due pali e regge al centro una borsa di 2 kg, abbassandosi di 10 cm. Stima la tensione della corda sulla Terra.
>>> soluzione
$\tan\theta = 0{,}10/2{,}0 = 0{,}05$, quindi $\sin\theta \approx 0{,}05$. La tensione vale $2 \times 9{,}81/(2 \times 0{,}05) \approx 196$ N, circa dieci volte il peso della borsa.
:::

::: esercizio Il cavo più robusto [medio]
Con un cavo da 90 kN di carico di rottura e lo stesso coefficiente di sicurezza, quale freccia minima serve su {{pianeta}} per il carrello di {{mc}} kg al centro?
>>> soluzione
Il limite di esercizio diventa 30 kN, quindi $\sin\theta = {{pc|0}}/60\,000 \approx 0{,}047$. La freccia minima vale $150\tan\theta \approx 7{,}0$ m.
:::

::: esercizio Il cavo sulla Terra [medio]
Lo stesso impianto, con lo stesso carrello e lo stesso cavo, viene costruito sulla Terra. Quale freccia minima serve per restare entro i 20 kN con il carrello al centro?
>>> soluzione
$\sin\theta = 250 \times 9{,}81/40\,000 \approx 0{,}0613$, e la freccia vale $150\tan\theta \approx 9{,}2$ m, circa 1,4 m meno che su {{pianeta}}.
:::

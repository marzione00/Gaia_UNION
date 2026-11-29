---
id: m03
titolo: Stare in piedi
sottotitolo: Il baricentro, la base d'appoggio e il ribaltamento, i tre tipi di equilibrio e il ruolo dell'attrito, studiati sul serbatoio e sulla scala dell'avamposto, dove il vento nell'aria densa e la gravità leggera congiurano contro la stabilità
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: baricentro; stabilità e ribaltamento; equilibrio stabile, instabile e indifferente; attrito nell'equilibrio; condizioni di equilibrio del corpo rigido; momento di una forza; reazioni vincolari
fonti: Libro della galassia, capitolo «Momenti, leve ed equilibrio», paragrafo «Baricentro e stabilità»; J. L. Meriam, L. G. Kraige, Engineering Mechanics: Statics (Wiley), capitoli sull'attrito; D. Halliday, R. Resnick, J. Walker, Fondamenti di fisica (Zanichelli), capitolo sull'equilibrio
c-zg: (2000*4+800*2)/2800
c-wf: 0.8*2.56*0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-vf: sqrt(2800*g*1/4/(0.8*2.56)*2/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
c-ve: sqrt(1100*g*1/4/(0.8*2.56)*2/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
c-vt: sqrt(1100*9.81*1/4/(0.8*2.56)*2/1.225)
c-tg: sqrt(1/g)
c-tt: sqrt(1/9.81)
c-th: atan(1/(2*0.4))*180/pi
c-tc: atan((0.5+2)/(3*0.4))*180/pi
---
## L'avamposto sulla cresta {#cresta}

L'avamposto a est di {{colonia}} sta su una cresta di basalto, da cui si sorvegliano i geyser della valle. Sul tetto della baracca principale c'è un serbatoio d'acqua, un cilindro d'acciaio montato su quattro gambe, che raccoglie la condensa e la distribuisce per gravità. Alla parete è appoggiata una scala d'alluminio per salire al serbatoio. Dopo l'ultima tempesta, il serbatoio, svuotato per la pulizia, è stato trovato inclinato e con una gamba piegata, e la scala a terra, scivolata sulla ghiaia. Marta Kovač sale all'avamposto per capire che cosa sia successo, con Kofi Asante che porta il metro e il taccuino.

## Il baricentro {#baricentro}

Il peso di un corpo esteso è la somma dei pesi dei suoi pezzi, distribuiti in tutto il suo volume. Per il momento rispetto a un asse orizzontale, però, tutti quei pesi si comportano come un'unica forza, pari al peso totale, applicata in un punto: il baricentro. In un campo gravitazionale uniforme, come quello vicino alla superficie del pianeta, il baricentro coincide con il centro di massa, la media delle posizioni dei pezzi pesata con le loro masse.

Per un corpo omogeneo e simmetrico il baricentro sta sul suo centro di simmetria. Per un corpo composto si calcola come media pesata dei baricentri delle parti. Il serbatoio pieno ha 2000 kg di acqua e acciaio con il baricentro a 4 m dal suolo; il traliccio e la piattaforma, 800 kg con il baricentro a 2 m. Il baricentro dell'insieme sta a circa {{zg|2}} m d'altezza, più vicino a quello della parte più pesante. Svuotando il serbatoio, il peso in alto diminuisce e il baricentro dell'insieme scende; il modulo sull'esperimento alle terrazze mostra come si trova il baricentro di un corpo irregolare appendendolo.

## Quando un corpo si ribalta {#ribalta}

Un corpo appoggiato su una base resta in piedi finché la verticale che passa per il suo baricentro cade dentro la base d'appoggio, cioè dentro il poligono che ha per vertici i punti di contatto con il suolo. In quel caso il peso, rispetto a ogni spigolo della base, ha un momento che riporta il corpo verso il basso, dalla parte della base. Se la verticale esce dalla base, il peso ha un momento che lo fa girare attorno allo spigolo, e il corpo si ribalta.

Per un corpo con base larga $b$ e baricentro all'altezza $h$, inclinato lentamente attorno a uno spigolo, il ribaltamento comincia quando l'angolo d'inclinazione $\theta$ soddisfa

$$ \tan\theta = \frac{b/2}{h} . $$

Una base larga e un baricentro basso danno un angolo critico grande e un corpo difficile da ribaltare. Per questo i carichi pesanti si mettono in basso, i rover da cantiere hanno le ruote larghe e le gru allargano gli stabilizzatori prima di sollevare. La gravità manca dalla formula: un corpo inclinato lentamente si ribalta allo stesso angolo su qualsiasi pianeta.

## Tre tipi di equilibrio {#tipi}

Kofi appoggia sul tavolo dell'avamposto tre oggetti: una biglia in una ciotola, una biglia in cima a una ciotola rovesciata, una biglia su un ripiano piatto. Tutte e tre sono in equilibrio, perché il peso e la reazione del sostegno si equilibrano. Che cosa succede se le si sposta di poco? La prima torna indietro: l'equilibrio è stabile. La seconda si allontana sempre di più: l'equilibrio è instabile. La terza resta dove la si mette: l'equilibrio è indifferente.

Il criterio si legge con l'energia potenziale. Nell'equilibrio stabile un piccolo spostamento solleva il baricentro, e l'energia potenziale ha un minimo; nell'equilibrio instabile il baricentro si abbassa, e l'energia ha un massimo; nell'equilibrio indifferente il baricentro resta alla stessa quota. Un corpo appoggiato su una base è in equilibrio stabile per piccole inclinazioni, perché inclinandolo attorno a uno spigolo il baricentro sale; diventa instabile quando il baricentro arriva sopra lo spigolo, nel punto più alto del suo arco, e da lì in poi scende ribaltandosi.

## L'equilibrio instabile e il tempo {#tempo}

Un equilibrio instabile si può mantenere, purché si corregga in fretta. Una persona in piedi, un ragazzo che tiene in equilibrio un bastone sul palmo, un equilibrista sul filo sono corpi in equilibrio instabile che restano in piedi grazie a correzioni continue. La fisica dice quanto tempo hanno per correggere. Un corpo che si inclina attorno a un perno, con il baricentro sopra il perno, si allontana dall'equilibrio in modo esponenziale, con un tempo caratteristico che per un corpo sottile vale circa $\sqrt{h/g}$, dove $h$ è l'altezza del baricentro. Per un bastone lungo due metri, con il baricentro a un metro, il tempo vale circa {{tg|2}} s sul pianeta e circa {{tt|2}} s sulla Terra: con la gravità leggera di {{pianeta}} c'è un poco più di tempo per reagire, e un bastone in equilibrio sul palmo è leggermente più facile da tenere.

L'asta lunga dell'equilibrista sfrutta lo stesso principio in un altro modo. Aumenta il momento d'inerzia del sistema attorno al filo, e con esso il tempo caratteristico: un'inclinazione accidentale si sviluppa più lentamente, e l'equilibrista ha il tempo di spostare l'asta per riportare il baricentro sopra il filo. Le aste da funambolo più lunghe sono anche flessibili e pendono alle estremità, e il loro peso, più in basso del filo, abbassa il baricentro dell'insieme.

## Il vento e il serbatoio {#vento}

Marta ricostruisce la tempesta. Il vento preme sul serbatoio, un cilindro di 1,6 m di diametro e 1,6 m di altezza, con una forza che si può stimare come $C \cdot \tfrac12 \rho v^2 \cdot A$, dove $A$ è l'area che il serbatoio presenta al vento, circa 2,56 m², $\rho$ la densità dell'aria e $C$ un coefficiente che per un cilindro vale circa 0,8. Con l'aria del pianeta, la forza vale circa {{wf|2}} N moltiplicati per il quadrato della velocità del vento in metri al secondo. La forza agisce a circa 4 m d'altezza e tende a far ruotare il traliccio attorno ai piedi sottovento. Il peso dell'insieme, applicato al baricentro, a 1 m in orizzontale dai piedi sottovento perché le gambe sono distanti 2 m, si oppone.

Il serbatoio si ribalta quando il momento del vento supera quello del peso. Pieno, con 2800 kg in tutto, resiste fino a circa {{vf|0}} m/s. Vuoto, con 1100 kg, cede già a circa {{ve|0}} m/s, una velocità che le tempeste della valle raggiungono. Sulla Terra lo stesso serbatoio vuoto resisterebbe fino a circa {{vt|0}} m/s: il pianeta gioca due volte contro la stabilità, con una gravità più bassa che riduce il momento del peso e con un'aria più densa che aumenta quello del vento. Marta prescrive tiranti d'acciaio ancorati alla roccia e una regola d'esercizio: il serbatoio non si svuota mai quando è annunciata una tempesta.

## L'attrito e la scala {#scala}

Resta la scala. Una scala appoggiata a una parete liscia è in equilibrio sotto quattro forze: il suo peso, nel baricentro; la reazione della parete, orizzontale, perché la parete liscia può soltanto spingere; la reazione normale del suolo, verticale; l'attrito del suolo, orizzontale, che impedisce al piede di scivolare via dalla parete. Con il polo nel piede della scala, le due forze del suolo spariscono, e l'equazione dei momenti lega la spinta della parete al peso. L'equilibrio orizzontale dice che l'attrito deve uguagliare la spinta della parete.

Per una scala omogenea, il calcolo dà una condizione semplice: la scala resta ferma se il coefficiente d'attrito statico $\mu$ fra piede e suolo soddisfa

$$ \mu \geq \frac{1}{2 \tan\theta} , $$

dove $\theta$ è l'angolo fra la scala e il suolo. Con un coefficiente di 0,4, tipico di gomma su ghiaia sciolta, la scala deve formare con il suolo almeno circa {{th|0}} gradi. Quando una persona sale, il peso si sposta verso l'alto e la condizione diventa più severa: con una persona in cima, pesante quanto due scale, l'angolo minimo sale a circa {{tc|0}} gradi. La scala dell'avamposto era appoggiata a circa 60 gradi, sufficienti senza carico; quando un operaio è salito a staccare il tubo del serbatoio, il piede è scivolato.

Anche qui la gravità scompare dal risultato: tutte le forze sono proporzionali al peso, e una scala scivola allo stesso angolo su qualsiasi pianeta, a parità di attrito. Marta fa montare sul piede della scala due puntali di gomma dura e una barra che la lega alla parete.

## Che cosa portare con sé {#portare}

Il peso di un corpo agisce, per i momenti, nel baricentro, che in un campo uniforme coincide con il centro di massa. Un corpo appoggiato resta in piedi finché la verticale del baricentro cade dentro la base d'appoggio; si ribalta, se inclinato lentamente, quando $\tan\theta$ supera il rapporto fra la semilarghezza della base e l'altezza del baricentro. L'equilibrio è stabile, instabile o indifferente secondo che un piccolo spostamento sollevi, abbassi o lasci alla stessa quota il baricentro. L'attrito statico è una reazione che può crescere fino a un massimo, e decide quando una scala scivola. Il paragrafo del libro [«Baricentro e stabilità»](unit:physics-11#g-baricentro) riprende il calcolo del ribaltamento di una cassa.

## Domande di controllo {#controllo}

::: esercizio La cassa sul rover [base]
Una cassa alta 1,2 m e larga 0,8 m, con il baricentro al centro, viaggia sul pianale di un rover. Oltre quale inclinazione del pianale si ribalta, se l'attrito le impedisce di scivolare?
>>> soluzione
$\tan\theta = 0{,}4/0{,}6$, quindi $\theta \approx 34°$.
:::

::: esercizio La matita in piedi [base]
Una matita appoggiata sulla punta e una matita appoggiata sulla base piatta sono entrambe in equilibrio. Di che tipo è l'equilibrio in ciascun caso?
>>> soluzione
Sulla punta è instabile: ogni piccola inclinazione abbassa il baricentro. Sulla base è stabile per piccole inclinazioni, perché il baricentro sale finché la sua verticale resta dentro la base.
:::

::: esercizio La scala più liscia [medio]
Con un coefficiente d'attrito di 0,25, a quale angolo minimo con il suolo deve stare una scala omogenea senza carico?
>>> soluzione
$\tan\theta \geq 1/(2 \times 0{,}25) = 2$, quindi $\theta \geq 63{,}4°$.
:::

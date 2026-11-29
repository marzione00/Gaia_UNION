---
id: m01
titolo: La pompa che scalda
sottotitolo: Capitolo di campo nei moduli della colonia, dove una pompa a mano si scalda gonfiando un pallone e il compressore della camera stagna recupera l'aria prima di ogni uscita, sul primo principio della termodinamica, sul lavoro di un gas, sull'energia interna come funzione di stato e sulle quattro trasformazioni elementari lette sul piano della pressione e del volume
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: primo principio della termodinamica; lavoro termodinamico; trasformazioni isobare e isocore; trasformazioni isoterme; trasformazioni adiabatiche
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», paragrafo «Primo principio e lavoro termodinamico»
c-t2: 295*3^(0.4/1.4)
c-t2c: 295*3^(0.4/1.4)-273.15
c-wib: 1e5*0.002*ln(3)
c-ws: 1e5*10*(1-pPa/1e5-pPa/1e5*ln(1e5/pPa))/1000
c-ns: 1e5*10/(8.314*295)
c-ms: 1e5*10/(8.314*295)*0.029
c-wsx: 1e5*10*(1-pPa/1e5-pPa/1e5*ln(1e5/pPa))/(1e5*10/(8.314*295)*0.029)/1000
---
## Il pallone di Fatou {#pallone}

Nella sala comune di {{colonia}} Fatou Ndiaye gonfia un pallone per la partita della sera con una pompa a mano. Dopo una trentina di colpi la pompa scotta, soprattutto vicino alla valvola. Hamid Rahimi, il tecnico delle pompe di calore, passa di lì e le chiede se sa perché. Fatou pensa all'attrito dello stantuffo contro il cilindro. Hamid le risponde che l'attrito c'entra poco: a scaldare la pompa è soprattutto l'aria stessa, che si scalda quando viene compressa.

Per capirlo servono due concetti che la fisica del calore aveva lasciato separati, il calore e il lavoro, e il principio che li mette nello stesso bilancio.

## L'energia interna {#energia}

Ogni sistema ha un'energia interna $U$, la somma delle energie delle sue particelle: l'energia cinetica del loro moto disordinato e l'energia potenziale delle loro interazioni. Per un gas ideale, dove le interazioni sono trascurabili, l'energia interna dipende soltanto dalla temperatura e dalla quantità di gas: $U = nC_{V,m}T$.

L'energia interna è una funzione di stato. Il suo valore dipende soltanto dallo stato del sistema, cioè dalla sua pressione, dal suo volume e dalla sua temperatura; la storia con cui il sistema vi è arrivato è irrilevante. Un litro d'aria a 22 °C e 100 kPa ha la stessa energia interna, che sia stato scaldato al sole o compresso da una pompa.

## Due modi di cambiare l'energia {#modi}

L'energia interna di un sistema può cambiare in due modi. Il primo è il calore $Q$, l'energia che entra o esce a causa di una differenza di temperatura. Il secondo è il lavoro $W$, l'energia che il sistema scambia con l'ambiente attraverso forze che spostano i suoi confini: uno stantuffo spinto, un'elica fatta girare, una membrana che si gonfia.

Il [primo principio della termodinamica](unit:physics-20#s-6-7) dice che l'energia si conserva anche in questi scambi. Con la convenzione che $W$ è il lavoro compiuto dal sistema sull'ambiente,

$$\Delta U = Q - W.$$

L'energia interna cresce del calore ricevuto e cala del lavoro compiuto. La convenzione opposta, in cui si conta il lavoro compiuto sul sistema, è altrettanto corretta: basta dichiararla e mantenerla fino alla fine.

Nella pompa di Fatou lo stantuffo spinge l'aria e compie lavoro su di essa: il lavoro compiuto dall'aria è negativo. La compressione è rapida, l'aria ha poco tempo per cedere calore alle pareti, e $Q$ è quasi nullo. Il primo principio dice allora che $\Delta U = -W > 0$: l'energia interna dell'aria cresce, e con essa la sua temperatura. L'aria calda scalda poi il cilindro.

## Nessuna energia dal nulla {#perpetuo}

Il primo principio esclude una famiglia intera di invenzioni che per secoli hanno affascinato artigiani e sognatori: le macchine del moto perpetuo di prima specie, capaci di produrre lavoro senza ricevere né calore né altra energia. Una macchina che torna ogni volta al suo stato iniziale, compiendo un ciclo, ha alla fine la stessa energia interna dell'inizio: $\Delta U = 0$. Il lavoro che compie in un ciclo è allora uguale al calore che riceve, $W = Q$, e senza calore in ingresso il lavoro è nullo.

Il principio nacque a metà dell'Ottocento, quando James Prescott Joule, Julius Robert Mayer e Hermann von Helmholtz mostrarono, con misure e ragionamenti diversi, che il calore e il lavoro sono due forme di trasferimento della stessa grandezza, l'energia. Joule misurò quanto lavoro meccanico serve per scaldare una certa quantità d'acqua facendo girare un mulinello immerso, e trovò il valore che oggi esprimiamo dicendo che una caloria vale 4,184 joule.

## Il lavoro di un gas {#lavoro}

Un gas chiuso in un cilindro da uno stantuffo, che si espande di un piccolo volume $dV$ contro una pressione esterna $p_\text{ext}$, compie un lavoro $p_\text{ext}\,dV$. Per un'espansione finita il lavoro è la somma di questi contributi:

$$W = \int_{V_i}^{V_f} p_\text{ext}\,dV.$$

Se la trasformazione è lenta, quasi statica, la pressione del gas resta in ogni istante uguale a quella esterna, e il lavoro è l'area sotto la curva della trasformazione sul piano pressione e volume. Se il gas si espande, il lavoro è positivo; se è compresso, è negativo.

Il lavoro dipende dal percorso. Due trasformazioni che portano il gas dallo stesso stato iniziale allo stesso stato finale possono avere aree diverse sotto la curva, e quindi lavori diversi. Anche il calore scambiato dipende dal percorso. La loro differenza, invece, è sempre la stessa, perché è la variazione dell'energia interna, una funzione di stato.

## Le quattro trasformazioni {#trasformazioni}

Hamid disegna per Fatou, su un foglio, il piano della pressione e del volume, e vi traccia le quattro trasformazioni elementari di un gas ideale.

La trasformazione isocora avviene a volume costante, ed è una retta verticale. Il lavoro del gas è nullo, e tutto il calore ricevuto va in energia interna: $Q = \Delta U = nC_{V,m}\Delta T$. È ciò che accade all'aria di una bombola lasciata al sole.

La trasformazione isobara avviene a pressione costante, ed è una retta orizzontale. Il gas si espande compiendo un lavoro $W = p\,\Delta V$, e il calore ricevuto è maggiore della variazione d'energia interna: $Q = nC_{P,m}\Delta T$. È la trasformazione di un pallone che si scalda lentamente al sole, con la pressione esterna costante.

La trasformazione isoterma avviene a temperatura costante, ed è un ramo d'iperbole, $pV = \text{costante}$. L'energia interna di un gas ideale resta la stessa, e il calore ricevuto è uguale al lavoro compiuto:

$$Q = W = nRT\,\ln\frac{V_f}{V_i}.$$

Una compressione molto lenta, in un cilindro che scambia bene calore con l'ambiente, si avvicina a un'isoterma.

La trasformazione adiabatica avviene senza scambi di calore, $Q = 0$. Tutto il lavoro va a spese dell'energia interna, o la alimenta: un gas che si espande in modo adiabatico si raffredda, uno che viene compresso si scalda. Per un gas ideale, in una trasformazione adiabatica quasi statica,

$$pV^\gamma = \text{costante}, \qquad \gamma = \frac{C_{P,m}}{C_{V,m}}.$$

Sul piano la curva adiabatica scende più ripida dell'isoterma, perché durante l'espansione la pressione cala sia per l'aumento di volume sia per il raffreddamento.

## Quanto si scalda l'aria nella pompa {#conto}

Fatou usa le formule. L'aria dei moduli è a 295 K e 100 kPa, con $\gamma = 1{,}4$. Nell'ultimo colpo di pompa lo stantuffo la comprime fino a 300 kPa, la pressione del pallone. In una trasformazione adiabatica la temperatura e la pressione sono legate da $T \propto p^{(\gamma-1)/\gamma}$, e la temperatura finale vale

$$T_2 = 295 \times 3^{0{,}4/1{,}4} \approx {{t2|0}}\ \text{K},$$

circa {{t2c|0}} °C. L'aria che entra nel pallone, alla fine di ogni colpo, è molto più calda della pompa, e la scalda a poco a poco. Se invece Fatou pompasse molto lentamente, lasciando all'aria il tempo di cedere calore alle pareti, la compressione si avvicinerebbe a un'isoterma, e la pompa resterebbe quasi fredda.

## Il compressore della camera stagna {#camera}

Hamid porta poi Fatou alla camera stagna principale, una stanza di dieci metri cubi fra i moduli e l'esterno. Prima di ogni uscita, la camera va svuotata fino alla pressione esterna, {{pBar|3}} bar. Lasciar uscire l'aria sarebbe uno spreco: in dieci metri cubi a 100 kPa e 295 K ci sono circa {{ns|0}} moli d'aria, quasi {{ms|0}} chili. Un compressore la aspira e la spinge di nuovo nei moduli.

Il lavoro del compressore è considerevole. Anche nel caso ideale di una compressione isoterma, ogni porzione d'aria aspirata dalla camera a una pressione $p$ va compressa fino ai 100 kPa dei moduli, e il lavoro necessario cresce man mano che la camera si svuota. Sommando tutti i contributi, Hamid trova per l'intero svuotamento circa {{ws|0}} kJ, circa {{wsx|0}} kJ per ogni chilo d'aria recuperata. Un compressore reale, che non lavora in modo isotermo e ha le sue perdite, ne consuma quasi il doppio. È uno dei motivi per cui le uscite della colonia sono programmate e raggruppate.

## Riassunto {#riassunto}

L'energia interna di un sistema è una funzione di stato; per un gas ideale dipende soltanto dalla temperatura. Può cambiare per calore o per lavoro, e il primo principio della termodinamica, $\Delta U = Q - W$, dice che l'energia si conserva in questi scambi. Il lavoro di un gas è l'area sotto la curva della trasformazione sul piano pressione e volume, e dipende dal percorso. Nelle trasformazioni isocore il lavoro è nullo, nelle isobare vale $p\Delta V$, nelle isoterme l'energia interna non cambia e il calore uguaglia il lavoro, nelle adiabatiche il calore è nullo e vale $pV^\gamma$ costante. Una compressione rapida, quasi adiabatica, scalda il gas: è il motivo per cui la pompa di Fatou scotta.

## Domande di controllo {#controllo}

::: esercizio Il segno del lavoro [base]
Un gas riceve 500 J di calore e compie 200 J di lavoro sull'ambiente. Come cambia la sua energia interna?
>>> soluzione
$\Delta U = Q - W = 500 - 200 = 300$ J: cresce di 300 J.
:::

::: esercizio La bombola al sole [base]
Una bombola rigida d'aria si scalda al sole. Quanto lavoro compie l'aria? Dove va il calore ricevuto?
>>> soluzione
Il volume non cambia, e il lavoro è nullo. Tutto il calore ricevuto aumenta l'energia interna dell'aria, che si scalda e aumenta di pressione.
:::

::: esercizio Il lavoro isotermo [medio]
Due litri d'aria a 100 kPa vengono compressi lentamente, a temperatura costante, fino a un terzo del volume. Quanto lavoro serve?
>>> soluzione
Il lavoro compiuto dal gas vale $nRT\ln(V_f/V_i) = pV\ln(1/3) \approx -{{wib|0}}$ J. Serve quindi un lavoro esterno di circa {{wib|0}} J, e il gas cede all'ambiente la stessa quantità di calore.
:::

::: esercizio Adiabatica e isoterma [medio]
Partendo dallo stesso stato, un gas si espande fino al doppio del volume una volta in modo isotermo e una volta in modo adiabatico. In quale caso la pressione finale è più bassa? Perché?
>>> soluzione
Nell'adiabatica: il gas si raffredda mentre si espande, e la pressione cala sia per l'aumento di volume sia per la diminuzione di temperatura. Nell'isoterma la pressione si dimezza soltanto.
:::

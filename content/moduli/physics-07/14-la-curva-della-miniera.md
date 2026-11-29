---
id: m14
titolo: La curva della strada della miniera
sottotitolo: Un caso di progetto sulla curva più stretta della strada per la miniera, fra forza centripeta, sopraelevazione, fango e vento laterale, con tre soluzioni a confronto
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera
concetti: forza centripeta; curve sopraelevate; attrito statico e soglia di scorrimento; piano inclinato e scomposizione delle forze; reazioni vincolari; resistenza quadratica
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafi [«Dinamica del moto circolare»](unit:physics-07#s-2-16) e [«Piano inclinato»](unit:physics-07#s-2-14); progetto della strada della miniera, archivio del porto di {{colonia}}; dati del caso di fantasia, con coefficienti di attrito tipici di pneumatici su roccia bagnata e su fango
c-v: 25/3.6
c-fc: 12000*(25/3.6)^2/40
c-vfl: sqrt(0.3*g*40)
c-vflk: sqrt(0.3*g*40)*3.6
c-th: atan((25/3.6)^2/(40*g))*180/pi
c-vb: sqrt(40*g*(sin(atan((25/3.6)^2/(40*g)))+0.3*cos(atan((25/3.6)^2/(40*g))))/(cos(atan((25/3.6)^2/(40*g)))-0.3*sin(atan((25/3.6)^2/(40*g)))))
c-vbk: sqrt(40*g*(sin(atan((25/3.6)^2/(40*g)))+0.3*cos(atan((25/3.6)^2/(40*g))))/(cos(atan((25/3.6)^2/(40*g)))-0.3*sin(atan((25/3.6)^2/(40*g)))))*3.6
c-fm: 0.3*12000*g
c-fw: 0.5*pPa*0.029/(8.314*T)*15*10^2
c-vw: sqrt(2*0.3*12000*g/(pPa*0.029/(8.314*T)*15))
c-fw8: 0.5*pPa*0.029/(8.314*T)*15*8^2
---
## La curva dello sperone {#curva}

La strada che collega il porto di {{colonia}} alla miniera attiva, sull'altopiano interno, sale lungo una valle e, a metà percorso, aggira uno sperone di roccia con una curva stretta, di 40 metri di raggio. Per la curva passano ogni giorno i camion del minerale, dodici tonnellate a pieno carico, a una velocità prevista di 25 chilometri all'ora, circa {{v|2}} m/s. La curva è piatta, e nella stagione delle piogge il fondo di basalto si copre di un fango fine che riduce il coefficiente di attrito statico degli pneumatici a circa 0,3. In un anno, tre camion sono usciti di strada in quella curva, per fortuna senza feriti.

Farida Nazari deve proporre una modifica. Il caso segue il suo ragionamento: che cosa tiene un camion in curva, che cosa cambia con una sopraelevazione, e che cosa nessuna sopraelevazione può risolvere.

## Che cosa tiene il camion in curva {#centripeta}

Un camion che percorre una curva a velocità costante ha un'accelerazione diretta verso il centro della curva, di intensità $v^2/r$. Per il secondo principio, la risultante delle forze sul camion deve essere diretta verso il centro e valere $m\,v^2/r$: è la forza centripeta. Sul camion in una curva piatta agiscono il peso, la forza normale della strada e l'attrito degli pneumatici; il peso e la normale sono verticali, e si bilanciano. L'unica forza orizzontale è l'attrito, e tocca a lui fornire tutta la forza centripeta.

A {{v|2}} m/s, per un camion di dodici tonnellate, la forza centripeta vale circa {{fc|0}} N. L'attrito è statico, perché gli pneumatici rotolano senza strisciare lateralmente, e può arrivare al massimo a $\mu_s\, m g$, circa {{fm|0}} N sul fango. A velocità prevista c'è un margine ampio. La velocità massima, oltre la quale l'attrito non basta più, si ottiene uguagliando la forza centripeta alla soglia dell'attrito, $v_{max} = \sqrt{\mu_s\, g\, r}$, circa {{vfl|1}} m/s, cioè circa {{vflk|0}} km/h. La massa del camion scompare dal risultato: un camion vuoto e uno carico hanno la stessa velocità massima.

## Prima soluzione: la sopraelevazione {#sopraelevazione}

La soluzione classica è inclinare la strada verso l'interno della curva. Su una strada sopraelevata di un angolo $\theta$, la forza normale è perpendicolare alla superficie inclinata, e ha quindi una componente orizzontale diretta verso il centro. La normale contribuisce alla forza centripeta, e l'attrito deve fornirne una parte minore.

Esiste una velocità per cui la normale basta da sola, e l'attrito non serve affatto. Scomponendo la normale, la componente verticale bilancia il peso e quella orizzontale fornisce la forza centripeta:

$$ N\cos\theta = m g , \qquad N\sin\theta = \frac{m v^2}{r} \qquad\Rightarrow\qquad \tan\theta = \frac{v^2}{r\, g} . $$

Per la velocità prevista di 25 km/h e un raggio di 40 m, l'angolo vale circa {{th|1}} gradi. A quella velocità il camion percorrerebbe la curva anche su una strada di ghiaccio perfettamente liscio. A velocità diverse l'attrito torna a lavorare, verso l'interno se il camion va più veloce, verso l'esterno se va più piano. Con la sopraelevazione di {{th|1}} gradi e il fango, la velocità massima sale a circa {{vb|1}} m/s, circa {{vbk|0}} km/h, contro i {{vflk|0}} della curva piatta.

La sopraelevazione ha un limite verso il basso. Un camion fermo in curva, per un guasto, tende a scivolare verso l'interno lungo la pendenza, e l'attrito statico lo trattiene soltanto se la tangente dell'angolo resta minore del coefficiente. Con un angolo di {{th|1}} gradi, la tangente vale circa 0,13, molto meno di 0,3: il camion fermo resta al suo posto anche sul fango.

## Il problema che resta: il vento {#vento}

Il rapporto sugli incidenti, però, contiene un dettaglio che cambia il quadro: in tutti e tre i casi soffiava un vento forte dalla valle, che investiva i camion di fianco. Nell'aria densa del pianeta, un vento laterale di 10 m/s, su una fiancata di circa 15 metri quadrati con un coefficiente di resistenza vicino a 1, spinge il camion con circa {{fw|0}} N. È più del doppio della forza centripeta, e supera di poco l'intera soglia dell'attrito sul fango.

Il calcolo mostra che, sul fango, un camion fermo su una strada piatta comincia a scivolare di lato con venti superiori a circa {{vw|1}} m/s, qualunque sia la curva. La sopraelevazione aiuta poco: inclina la strada di pochi gradi, e la spinta del vento resta quasi orizzontale. Se il vento soffia dall'interno della curva verso l'esterno, si somma alla richiesta di forza centripeta; se soffia dall'esterno, si sottrae, ma un camion lento o fermo, su una strada sopraelevata, verrebbe spinto verso l'interno. In entrambi i casi la strada da sola non basta.

## Seconda soluzione: un frangivento {#frangivento}

Un muro frangivento lungo il lato della curva esposto alla valle riduce la velocità del vento sulla strada. Un muro pieno alto quanto i camion protegge bene il tratto subito dietro, ma crea vortici che, a qualche decina di metri, producono raffiche irregolari; un muro forato, con circa metà della superficie aperta, rallenta il vento in modo più uniforme. Farida stima che un muro forato riduca il vento sulla strada a circa metà. La forza, che cresce con il quadrato della velocità, scende a un quarto: per un vento di valle di 10 m/s, da circa {{fw|0}} N a circa un quarto di quel valore.

## Terza soluzione: una regola di chiusura {#regola}

La terza misura costa poco e funziona sempre: chiudere la curva ai camion quando il vento di valle supera una soglia. La stazione meteorologica ha già un anemometro sul crinale. Con il frangivento e la sopraelevazione, Farida propone di fissare la soglia a 8 m/s nel tratto non protetto, dove il vento spinge un camion con circa {{fw8|0}} N, lasciando un margine sufficiente rispetto all'attrito disponibile sul fango.

## La proposta {#proposta}

Il progetto finale combina le tre soluzioni: sopraelevazione di {{th|0}} gradi, muro frangivento forato sul lato della valle, chiusura della curva con vento di valle sopra gli 8 m/s e fango. Nessuna delle tre, da sola, avrebbe evitato tutti e tre gli incidenti. La sopraelevazione risolve il problema della forza centripeta, il frangivento e la regola quello del vento, che sul pianeta, con la sua aria densa, pesa più della curva stessa.

## Domande per la discussione {#domande}

::: esercizio La curva asciutta [base]
Con la strada asciutta, il coefficiente di attrito statico degli pneumatici sul basalto vale circa 0,7. Quale velocità massima consente la curva piatta?
>>> soluzione
$v_{max} = \sqrt{0{,}7 \times {{g|2}} \times 40} \approx 15{,}9$ m/s, circa 57 km/h.
:::

::: esercizio La sopraelevazione per i camion veloci [medio]
Se la curva fosse percorsa a 40 km/h, quale angolo di sopraelevazione renderebbe superfluo l'attrito? Quale problema creerebbe quell'angolo per un camion fermo sul fango?
>>> soluzione
$\tan\theta = (40/3{,}6)^2/(40 \times {{g|2}}) \approx 0{,}34$, cioè circa 19 gradi. La tangente supera il coefficiente di 0,3: un camion fermo sul fango scivolerebbe verso l'interno della curva.
:::

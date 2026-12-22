---
id: m06
titolo: Quanto spinge
sottotitolo: Dal vento quasi impalpabile del deserto all'urto di un meteorite e alla stella che trattiene il pianeta, una scala di forze stimata con il secondo principio e qualche ipotesi
tipo: stima
livello: applica
minuti: 30
luogo: minore:meteorite
concetti: secondo principio della dinamica; forza come interazione; resistenza del mezzo; peso e massa; forza come vettore e risultante
fonti: Libro della galassia, capitolo «Forze e leggi di Newton», paragrafi «Secondo principio: forza, massa e accelerazione» e «Le forze che incontrerai più spesso»; le stime per il pianeta usano i dati della sua scheda
c-rh: pPa*0.031/(8.314*T)
c-qw: 0.5*rh*20^2
c-fw: 1.2*qw*2
c-fe: 1.2*0.5*1.2*20^2*2
c-fm: 1*5000^2/(2*0.5)
c-gc: 6.674e-11*70*70/1
c-ms: M
c-vo: 2*pi*a*1.496e11/(year*86400)
c-fs: ms*vo^2/(a*1.496e11)
c-th: 20000*g/1000
c-td: 20000*(g+100^2/(2*1000))/1000
---
## Un meteorite nella sabbia {#meteorite}

Sulla piana a est dell'altopiano, i ragazzi della colonia hanno trovato un meteorite di ferro grande come un mandarino, conficcato per metà nel suolo duro, al centro di una piccola conca. Léo Marchand si chiede con quanta forza abbia colpito il suolo. La domanda è difficile da misurare e facile da stimare, con il secondo principio e un'ipotesi sullo spazio in cui il meteorite si è fermato. Da lì il gruppo allarga la domanda a una scala di forze, dalla più piccola che la colonia conosca alla più grande.

## L'urto {#urto}

Il meteorite ha una massa di circa un chilogrammo, forse un po' di più. L'atmosfera del pianeta, molto sottile, lo ha frenato poco: ipotizziamo che sia arrivato al suolo a circa cinque chilometri al secondo. Si è fermato scavando la conca, in uno spazio di circa mezzo metro. Se la decelerazione fosse costante, la relazione fra velocità e spazio darebbe un'accelerazione $v^2/(2d)$, e il secondo principio una forza media

$$ F = m\,\frac{v^2}{2d} \approx {{fm}}\ \mathrm{N} , $$

decine di milioni di newton, applicati per una frazione di millesimo di secondo. È una forza enorme per un oggetto di un chilogrammo, ed è il motivo per cui il ferro del meteorite si è deformato e il suolo intorno si è fuso in piccole gocce di vetro. Ogni ipotesi della stima può sbagliare di un fattore due o tre, ma l'ordine di grandezza è robusto.

## Il vento che quasi non spinge {#vento}

All'estremo opposto, fra le forze che la colonia incontra ogni giorno, c'è quella del vento sui pannelli solari. La forza dell'aria su una superficie esposta al vento cresce con la densità dell'aria e con il quadrato della velocità del vento. L'aria del pianeta ha una pressione di pochi centesimi di quella terrestre e una temperatura alta, e la sua densità vale circa {{rh|3}} chilogrammi al metro cubo, meno di un decimo di quella dell'aria terrestre al livello del mare. Un vento di 20 m/s, una raffica forte, produce sulla superficie una pressione di circa $\tfrac12 \rho v^2 \approx {{qw|0}}$ pascal. Su un pannello di due metri quadrati, con un coefficiente di forma di circa 1,2, la forza vale circa {{fw|0}} N, il peso di un paio di bottiglie d'acqua.

Sulla Terra, lo stesso vento sullo stesso pannello spingerebbe con circa {{fe|0}} N, il peso di un adulto. È la ragione per cui i pannelli della colonia sono fissati con supporti leggeri, e per cui le tempeste del deserto spaventano per la sabbia che trasportano più che per la forza del vento.

## Le forze di tutti i giorni {#quotidiane}

Fra i due estremi ci sono le forze che i coloni conoscono con il corpo. Una persona che spinge un carrello pesante esercita qualche centinaio di newton; un meccanico che stringe un bullone con una chiave lunga, qualche centinaio di newton all'estremità della chiave. Il peso di una persona di settanta chilogrammi, sul pianeta, è di circa 640 newton. L'argano dell'officina tira i rover con duemila newton; il motore di un rover in salita spinge con qualche migliaio. Le funi che reggono la gabbia della miniera sopportano decine di migliaia di newton.

## La navetta che scende dall'orbita {#navetta}

Un'altra forza grande, che la colonia vede quasi ogni mese, è la spinta dei motori della navetta di rifornimento quando atterra sulla piazzola. La navetta, a pieno carico, ha una massa di circa venti tonnellate. Per restare sospesa a mezz'aria, immobile sopra la piazzola, i motori devono equilibrarne il peso: la spinta vale $m\,g$, circa {{th|0}} kN, quasi duecentomila newton.

La discesa richiede di più. La navetta arriva sopra la colonia a circa cento metri al secondo e deve fermarsi in un chilometro di quota. Supponendo una decelerazione costante, la relazione fra velocità e spazio dà $a = v^2/(2d)$, cinque metri al secondo quadrato, e il secondo principio, scritto con il verso positivo verso l'alto, dà una spinta $m\,(g + a)$, circa {{td|0}} kN. L'atmosfera sottile del pianeta frena la navetta pochissimo, e quasi tutto il lavoro tocca ai motori: su un pianeta con un'atmosfera densa, un paracadute farebbe gran parte della frenata.

## Le forze minuscole {#minuscole}

Sotto la soglia del vento sui pannelli ci sono forze che nessuno sente. Due coloni di settanta chilogrammi, seduti a un metro di distanza, si attirano per gravità con una forza di circa {{gc}} N: meno di un milionesimo di newton. È la gravitazione universale, che agisce fra tutti i corpi dotati di massa, ma che diventa importante soltanto quando almeno uno dei due corpi ha una massa enorme, come un pianeta. Alla fine del Settecento Henry Cavendish riuscì a misurare forze di questo ordine fra sfere di piombo, con una bilancia di torsione chiusa in una stanza per evitare le correnti d'aria.

## Le forze gigantesche {#gigantesche}

In cima alla scala c'è la forza con cui la stella attira il pianeta. Una misura diretta è impossibile, e la si stima con il secondo principio dal moto del pianeta. Il pianeta, con una massa di circa {{ms}} chilogrammi, percorre un'orbita quasi circolare di {{a|3}} unità astronomiche in {{year|1}} giorni terrestri, a circa {{vo|0}} m/s. La sua accelerazione centripeta è $v^2/r$, e la forza che la produce vale massa per accelerazione:

$$ F = M\,\frac{v^2}{r} \approx {{fs}}\ \mathrm{N} . $$

È la forza di gravità della stella sul pianeta, e per il terzo principio anche quella del pianeta sulla stella.

## La scala {#scala}

Fra l'attrazione di due coloni e quella della stella sul pianeta ci sono circa trenta ordini di grandezza. Il secondo principio serve a stimarle tutte allo stesso modo: si stima una massa, si stima un'accelerazione, e si moltiplica. A volte l'accelerazione si ricava da una velocità e da uno spazio di arresto, come per il meteorite; a volte da un'orbita, come per il pianeta; a volte dall'equilibrio con un'altra forza nota, come per il peso. La stessa equazione, $F = ma$, collega un pannello che vibra nel vento a un pianeta che gira intorno alla sua stella.

## Domande di controllo {#controllo}

::: esercizio Un meteorite più lento [base]
Se il meteorite fosse arrivato a 2 km/s e si fosse fermato in 0,2 m, quale sarebbe stata la forza media?
>>> soluzione
$F = 1 \times 2000^2/(2 \times 0{,}2) = 10^7$ N, dieci milioni di newton.
:::

::: esercizio Il pannello sulla Terra e qui [medio]
Di quante volte è più debole la spinta del vento sul pannello sul pianeta, rispetto alla Terra, con lo stesso vento? Da quale grandezza dipende il rapporto?
>>> soluzione
Il rapporto vale circa ${{fe|0}}/{{fw|0}} \approx 17$. Dipende soltanto dal rapporto fra le densità dell'aria, perché velocità, area e coefficiente di forma sono gli stessi.
:::

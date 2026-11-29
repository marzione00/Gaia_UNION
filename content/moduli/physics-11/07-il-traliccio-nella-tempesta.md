---
id: m07
titolo: Il traliccio nella tempesta
sottotitolo: Una stima, fatta alla stazione meteorologica, del momento con cui una tempesta tenta di ribaltare il traliccio degli strumenti, e di quanto cemento o quanti tiranti servano per tenerlo in piedi, sul pianeta e sulla Terra
tipo: stima
livello: applica
minuti: 40
luogo: sito:stazione
concetti: stabilità e ribaltamento; momento di una forza; condizioni di equilibrio del corpo rigido; reazioni vincolari; baricentro; braccio e retta d'azione
fonti: Libro della galassia, capitolo «Momenti, leve ed equilibrio», paragrafi «Le condizioni di equilibrio del corpo rigido» e «Baricentro e stabilità»; E. Simiu, D. H. Yeo, Wind Effects on Structures (Wiley, 2019), sui coefficienti di forza delle strutture reticolari
c-rh: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-q: 0.5*rh*45^2
c-fm: 1.8*q*0.25
c-ft: fm*20/1000
c-mt: fm*20*10/1000
c-fs: 1.2*q*0.5
c-ms: fs*20/1000
c-mm: mt+ms
c-wp: 1500*g/1000
c-mr: wp*0.25
c-hg: mm/15
c-tg: hg/cos(atan(15/10))
c-wb: mm/1.5
c-mb: mm/1.5*1000/g/1000
c-vb: mm/1.5*1000/g/2400
c-me: (0.5*1.225*45^2*(1.8*0.25*20*10+1.2*0.5*20))/1000
c-be: (0.5*1.225*45^2*(1.8*0.25*20*10+1.2*0.5*20))/1.5/9.81/1000
c-rr: mb/be
c-t1: mm/10/cos(45*pi/180)
---
## Il traliccio {#traliccio}

La stazione meteorologica a ovest di {{colonia}} misura il vento su un traliccio d'acciaio alto venti metri, una torre reticolare a sezione triangolare con i lati di mezzo metro, che porta in cima anemometri, sensori di temperatura e una cassetta di elettronica. La colonia vuole costruirne un secondo sul crinale, dove le tempeste sono più forti, e Marta Kovač deve decidere come ancorarlo. Prima di disegnare il progetto, fa con Kofi Asante una stima, con numeri arrotondati e ipotesi dichiarate, per capire l'ordine di grandezza dei momenti in gioco.

## Le ipotesi {#ipotesi}

La prima ipotesi riguarda il vento di progetto. Il registro della stazione mostra raffiche fino a 40 m/s nelle tempeste peggiori degli ultimi anni; Marta prende 45 m/s, con un margine. La seconda riguarda l'aria: con la pressione e la temperatura del pianeta, la densità vale circa {{rh|2}} kg/m³. La terza riguarda la forma: il vento esercita su una superficie una forza pari a un coefficiente di forma, per la pressione dinamica $\tfrac12 \rho v^2$, per l'area esposta. Per una torre reticolare conta l'area piena delle aste, circa un quarto dell'area della sagoma; Marta assume un'area piena di 0,25 m² per ogni metro d'altezza e un coefficiente di 1,8, un valore tipico delle torri a traliccio. Per la cassetta degli strumenti, mezzo metro quadrato con un coefficiente di 1,2.

## La spinta del vento {#spinta}

A 45 m/s la pressione dinamica vale circa {{q|0}} Pa. Ogni metro di traliccio riceve una spinta di circa {{fm|0}} N, e i venti metri, nel complesso, circa {{ft|1}} kN. La cassetta in cima riceve circa {{fs|0}} N. Il vento, in realtà, cresce con l'altezza, e una stima più fine ne terrebbe conto; Marta lo considera uniforme e compensa con il margine sul vento di progetto.

## Il momento alla base {#momento}

La spinta sul traliccio, distribuita in modo uniforme, equivale a una forza applicata a metà altezza, a 10 m dal suolo, con un momento rispetto alla base di circa {{mt|0}} kN·m. La cassetta, a 20 m, aggiunge circa {{ms|0}} kN·m. Il momento ribaltante totale è di circa {{mm|0}} kN·m.

Il peso del traliccio, circa 1500 kg, cioè circa {{wp|1}} kN, si oppone con il suo momento rispetto allo spigolo sottovento della base. Con la base larga mezzo metro, il braccio del peso vale soltanto 25 cm, e il momento stabilizzante vale circa {{mr|1}} kN·m, più di settanta volte meno del momento del vento. Un traliccio appoggiato al suolo senza ancoraggi cadrebbe alla prima tempesta.

## Due soluzioni {#soluzioni}

La prima soluzione è un plinto di cemento, un blocco largo 3 m su cui il traliccio è imbullonato. Il blocco, se il traliccio è ben fissato, fa parte del corpo che rischia di ribaltarsi, e con la base di 3 m il braccio del suo peso diventa 1,5 m. Perché il momento del peso equilibri quello del vento, il peso del blocco deve valere circa {{wb|0}} kN: una massa di circa {{mb|1}} tonnellate di cemento, circa {{vb|1}} m³.

La seconda soluzione sono i tiranti. Tre cavi d'acciaio, a 120 gradi l'uno dall'altro, legano il traliccio a 15 m d'altezza ad ancoraggi nella roccia a 10 m dalla base. Quando il vento spinge, il cavo sopravento si tende e la sua componente orizzontale, applicata a 15 m, fa un momento opposto a quello del vento. Con il polo alla base, la componente orizzontale deve valere circa {{hg|1}} kN, e poiché il cavo forma con il suolo un angolo di circa 56 gradi, la tensione del cavo sale a circa {{tg|1}} kN. Un cavo d'acciaio da 16 mm la sopporta con ampio margine, e la base del traliccio, che con i tiranti lavora soprattutto a compressione, può restare piccola.

## Il confronto con la Terra {#terra}

Sulla Terra, con aria di densità 1,225 kg/m³ e lo stesso vento, il momento ribaltante varrebbe circa {{me|0}} kN·m, e il plinto richiederebbe circa {{be|1}} tonnellate di cemento. Sul pianeta ne servono circa {{rr|1}} volte di più. Le ragioni sono due, e si moltiplicano: l'aria più densa aumenta il momento del vento, e la gravità più bassa riduce il momento stabilizzante di ogni tonnellata di cemento. Per questo, sulle creste della colonia, i progettisti preferiscono quasi sempre i tiranti, che sfruttano la resistenza dell'acciaio e la roccia invece del peso.

## Le raffiche {#raffiche}

Kofi chiede se il vento di 45 m/s sia da intendere come vento medio o come raffica. Marta spiega che la differenza conta. Il vento di una tempesta soffia a strappi: alterna raffiche di pochi secondi a pause, e una torre alta e flessibile, spinta da una raffica, si piega, oscilla e può superare per un istante la deformazione che avrebbe sotto un vento costante della stessa forza. I progettisti tengono conto dell'effetto moltiplicando la spinta media per un fattore di raffica, che per torri leggere vale di solito fra 1,5 e 2. Nella stima, Marta ha preso il vento di progetto già al livello delle raffiche registrate, con un margine: il fattore è dunque in parte incluso, e il progetto definitivo lo calcolerà con i dati del registro.

## La scelta {#scelta}

Con la stima in mano, Marta sceglie i tiranti. Il plinto richiederebbe di portare sul crinale quasi venti tonnellate di cemento, lungo una strada di montagna che i rover percorrono a fatica; i tre ancoraggi nella roccia si realizzano con un trapano, tre barre filettate e una piccola quantità di malta. I tiranti hanno un costo di manutenzione: vanno ispezionati dopo ogni tempesta e ritensionati ogni anno, perché i cavi si allungano un poco e gli ancoraggi possono allentarsi. Marta aggiunge la verifica al registro della stazione, accanto alle letture degli anemometri.

## Le incertezze {#incertezze}

La stima dipende soprattutto dal vento di progetto, che entra al quadrato: un vento di 50 m/s al posto di 45 aumenterebbe tutti i momenti di circa un quarto. Il coefficiente di forma delle torri reticolari varia fra circa 1,5 e 3 a seconda della densità delle aste e della direzione del vento, e le raffiche fanno oscillare la torre, con effetti dinamici che una stima statica trascura. L'ordine di grandezza, un paio di centinaia di kN·m alla base, è però solido, e basta per scegliere fra plinto e tiranti.

## Domande di controllo {#controllo}

::: esercizio Il vento al quadrato [base]
Di quanto cambia il momento ribaltante se il vento di progetto passa da 45 a 30 m/s?
>>> soluzione
Il momento è proporzionale al quadrato della velocità: si riduce al fattore $(30/45)^2 \approx 0{,}44$, meno della metà.
:::

::: esercizio Tiranti più bassi [medio]
Se i tiranti fossero legati a 10 m d'altezza invece che a 15, con gli ancoraggi sempre a 10 m dalla base, come cambierebbero la componente orizzontale e la tensione del cavo?
>>> soluzione
La componente orizzontale diventa $M/10$, una volta e mezza quella di prima; il cavo forma con il suolo 45 gradi, e la tensione vale la componente orizzontale divisa per $\cos 45°$, circa {{t1|1}} kN.
:::

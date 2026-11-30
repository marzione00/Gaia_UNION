---
id: m06
titolo: Il punto di fuoco
sottotitolo: Stima fatta all'ombra del masso di Quasil con una lente d'ingrandimento e una pietra scura, per calcolare quanto è grande l'immagine della stella nel fuoco di una lente, quanta potenza vi si concentra e di quante volte cresce l'intensità, e per scoprire che nessuna lente può scaldare un punto più della superficie della stella, che qui appare più piccola del Sole visto dalla Terra ma più brillante
tipo: stima
livello: applica
minuti: 30
luogo: raro:masso
concetti: lenti sottili e punti coniugati; raccolta della luce e magnitudine limite; ingrandimento; occhio come strumento ottico
fonti: Libro della galassia, capitolo «Specchi, lenti e telescopi», paragrafi «Lenti sottili» e «Raccogliere la luce»
c-ig: flux*1361*0.85
c-th: 2*sqrt(flux*1361/(5.67e-8*7760^4))*180/pi
c-im: 100*2*sqrt(flux*1361/(5.67e-8*7760^4))
c-pw: ig*pi*0.025^2
c-cc: (50/im)^2
c-ir: ig*cc/1e6
c-cm: 1/(flux*1361/(5.67e-8*7760^4))/1000
c-ey: 17*2*sqrt(flux*1361/(5.67e-8*7760^4))*1000
---
## La lente e la pietra {#lente}

Il masso di Quasil è un blocco di basalto nero isolato sulla spiaggia esterna dell'atollo, a un'ora di barca da {{colonia}}. Lorenzo Gatti ci porta Eitan Mizrahi con una lente d'ingrandimento di cinque centimetri di diametro e dieci di distanza focale, e una regola ferrea: mai guardare la stella, né a occhio nudo né attraverso la lente. Eitan tiene la lente sopra una pietra scura, all'ombra del masso, e la sposta finché sulla pietra compare un punto luminoso piccolissimo. Dopo pochi secondi dal punto sale un filo di fumo: un granello di sale e di alghe secche sta bruciando. Lorenzo chiede a Eitan di stimare quanto è grande quel punto e quanto è calda la luce che vi arriva.

## Quanto è grande l'immagine {#immagine}

Il punto luminoso è l'immagine della stella formata dalla lente. La stella è così lontana che i suoi raggi arrivano paralleli, e la sua immagine si forma nel fuoco, a dieci centimetri dalla lente. La stella però è un disco, che visto dal pianeta sottende un angolo di circa {{th|2}} gradi, poco più della metà del Sole visto dalla Terra. L'angolo si ricava dalla temperatura della superficie della stella, circa 7760 kelvin, e dal flusso che arriva al pianeta: la stella emette per unità di superficie $\sigma T^4$, e la frazione che arriva a noi dipende dal quadrato del suo raggio apparente.

Nel fuoco un angolo $\theta$ corrisponde a una dimensione $f\theta$. Con dieci centimetri di distanza focale l'immagine della stella è un dischetto di circa {{im|2}} millimetri. Nell'occhio umano, con una distanza focale di circa diciassette millimetri, l'immagine della stella sulla retina sarebbe larga circa {{ey|0}} micrometri: per questo guardare la stella brucia un punto della retina in pochi secondi.

## Quanta luce si concentra {#concentra}

Al suolo, con la stella alta, arrivano circa {{ig|0}} watt per metro quadrato. La lente, con un'area di circa venti centimetri quadrati, ne raccoglie circa {{pw|1}} watt, e li concentra nel dischetto. Il rapporto fra l'area della lente e quella del dischetto, $(50\ \text{mm}/d)^2$, vale circa {{cc|0}}: l'intensità nel punto di fuoco è circa {{ir|0}} milioni di watt per metro quadrato. Una pietra scura assorbe quasi tutta questa potenza su una superficie minuscola, e la sua superficie si scalda in pochi secondi di centinaia di gradi, finché la conduzione verso l'interno della pietra e il raffreddamento dell'aria non bilanciano il riscaldamento.

## Il limite della lente {#limite}

Eitan chiede se una lente più grande, o più potente, potrebbe scaldare il punto quanto si vuole. Lorenzo risponde con un ragionamento che ha la forza di una legge di natura. Una lente non può concentrare la luce più di quanto la stella stessa la concentri sulla sua superficie. Il motivo è geometrico: l'immagine della stella non può essere più piccola di quanto permetta l'angolo sotto cui la stella si vede, e anche la lente più grande e più corta raccoglie la luce in un cono che, al massimo, arriva sul punto da tutte le direzioni del semispazio. Il fattore di concentrazione massimo, per un sistema ottico ideale che raccoglie la luce in tutte le direzioni del semispazio, è l'inverso del quadrato del seno del raggio angolare della stella: circa {{cm|0}} mila volte. Con quella concentrazione l'intensità nel fuoco sarebbe uguale a quella sulla superficie della stella, e un corpo nero posto nel fuoco raggiungerebbe al massimo la temperatura della stella.

È una conseguenza del secondo principio della termodinamica. Se uno specchio o una lente potessero scaldare un corpo più della superficie della stella, il calore passerebbe spontaneamente da un corpo più freddo, la stella, a uno più caldo, il punto di fuoco, senza lavoro. Nessuna combinazione di specchi e lenti lo permette.

## Le gocce sulle foglie {#gocce}

Eitan chiede se allora anche le gocce di rugiada possano bruciare le foglie al sole del mattino, come si sente dire. Lorenzo ricorda uno studio del 2010 in cui un gruppo di fisici ungheresi provò proprio questo, con gocce d'acqua su foglie di diverse piante esposte al Sole. Le gocce posate su foglie lisce, quasi emisferiche, hanno il fuoco ben oltre la foglia, e la luce concentrata la attraversa troppo allargata per bruciarla; le bruciature comparvero soltanto in casi particolari, con la luce bassa sull'orizzonte o con gocce sostenute sopra la foglia dai peli di alcune piante, che le tengono alla distanza giusta. Su una foglia liscia una goccia d'acqua è una lente troppo spessa e troppo vicina per fare danni. Il consiglio di non annaffiare le piante al sole pieno ha altre ragioni.

## Il pianeta e la Terra {#confronto}

La stella del pianeta, vista dal pianeta, ha un diametro apparente poco più della metà di quello del Sole visto dalla Terra, ma il pianeta ne riceve quasi lo stesso flusso. La stessa energia arriva da un disco più piccolo: ogni grado quadrato della superficie della stella è circa tre volte più brillante di un grado quadrato del Sole, perché la stella è più calda. Per questo la concentrazione massima possibile è più alta che sulla Terra, e anche il limite termodinamico, la temperatura della superficie della stella, è più alto: circa 7760 kelvin contro i circa 5770 del Sole.

## La regola di sicurezza {#sicurezza}

Tornando alla colonia, Lorenzo ricorda a Eitan perché la regola di non guardare la stella è assoluta. La retina è priva di recettori del dolore: un'ustione da luce concentrata non si sente mentre avviene, e i danni compaiono ore dopo, come una macchia cieca al centro della vista. I filtri per osservare le eclissi, che l'osservatorio distribuisce ai coloni, lasciano passare meno di un centomillesimo della luce, e vanno usati interi, senza graffi, mai insieme a un binocolo o a un telescopio senza un filtro montato davanti all'obiettivo.

## Riassunto {#riassunto}

La lente forma nel fuoco l'immagine del disco della stella, larga $f\theta$: con $f = 10$ cm e un diametro apparente di circa {{th|2}} gradi, un dischetto di circa {{im|2}} mm. La lente di cinque centimetri vi concentra circa {{pw|1}} W, con un'intensità circa {{cc|0}} volte quella della luce diretta. Nell'occhio l'immagine della stella sarebbe un punto di poche decine di micrometri, ed è per questo che non si deve guardare la stella. Nessun sistema ottico può concentrare la luce più di circa l'inverso del quadrato del raggio angolare della stella, né scaldare un corpo oltre la temperatura della superficie della stella: lo vieta il secondo principio.

## Domande di controllo {#controllo}

::: esercizio Il Sole nella lente [base]
Il Sole, visto dalla Terra, ha un diametro apparente di circa 0,53°, cioè 0,0093 rad. Quanto è grande la sua immagine nel fuoco di una lente da 10 cm?
>>> soluzione
$d = f\theta = 100 \times 0{,}0093 \approx 0{,}93$ mm.
:::

::: esercizio La lente più grande [medio]
Con una lente di 10 cm di diametro e la stessa distanza focale, quanta potenza si concentra nel punto, e di quanto cresce l'intensità?
>>> soluzione
L'area raddoppia di diametro, quindi quadruplica: quattro volte la potenza e, con lo stesso dischetto, quattro volte l'intensità.
:::

::: esercizio La concentrazione massima del Sole [medio]
Calcola la concentrazione massima possibile per la luce del Sole sulla Terra, con un raggio angolare di 0,00465 rad.
>>> soluzione
$1/\sin^2(0{,}00465) \approx 1/(2{,}16 \times 10^{-5}) \approx 46\,000$.
:::

::: esercizio La retina [avanzato]
L'occhio ha una pupilla di circa 3 mm alla luce del giorno. Di quante volte l'intensità sulla retina, nell'immagine della stella, supera quella della luce che arriva all'occhio?
>>> soluzione
È il rapporto fra l'area della pupilla e quella dell'immagine: $(3\ \text{mm}/0{,}087\ \text{mm})^2 \approx 1200$ volte, ridotto un poco dagli assorbimenti dell'occhio.
:::

---
id: m08
titolo: La zona abitabile e i suoi confini
sottotitolo: Dove il modello classico regge, dove cede, e perché una foresta può essere cresciuta troppo vicino alla stella
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:faro
concetti: zona abitabile; acqua liquida e abitabilità; perdita dell'atmosfera; ambiente abitabile e ambiente abitato
fonti: J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus 101 (1993) 108-128; R. K. Kopparapu e altri, Habitable zones around main-sequence stars: new estimates, The Astrophysical Journal 765 (2013) 131; Y. Abe, A. Abe-Ouchi, N. H. Sleep, K. J. Zahnle, Habitable zone limits for dry planets, Astrobiology 11 (2011) 443-460; A. Zsom e altri, Toward the minimum inner edge distance of the habitable zone, The Astrophysical Journal 778 (2013) 109; D. O. Gough, Solar interior structure and luminosity variations, Solar Physics 74 (1981) 21-34
c-seff: Lstar/a^2
c-seffr: (round(Lstar*100)/100)/(round(a*100)/100)^2
c-din: sqrt(Lstar/1.01)
c-dout: sqrt(Lstar/0.35)
c-dven: sqrt(Lstar/1.78)
c-dland: sqrt(Lstar/1.69)
c-dzs: sqrt(Lstar/6.9)
c-spast: 0.75*seff
---
## Il modello {#modello}

Dal faro in rovina sul promontorio, Ilaria Fenwick indica agli studenti la stella di {{pianeta}}, una nana gialla di tipo {{stella}}, un po' più fredda e meno luminosa del Sole. «Secondo i manuali», dice, «questo pianeta non avrebbe mai dovuto ospitare una foresta.» Il modulo esamina il modello su cui si basa quel giudizio, la zona abitabile, e i limiti che le sue ipotesi impongono.

La zona abitabile di una stella è l'intervallo di distanze in cui un pianeta simile alla Terra potrebbe mantenere acqua liquida alla superficie. Il modello moderno risale a James Kasting e collaboratori, che nel 1993 calcolarono i confini con un modello del clima di un pianeta con oceani, un'atmosfera di azoto, anidride carbonica e vapore acqueo, e un ciclo dei carbonati che regola l'anidride carbonica. Il confine interno è il punto in cui il pianeta, troppo illuminato, perde i suoi oceani: il vapore acqueo sale fino all'alta atmosfera, dove la luce ultravioletta lo spezza e l'idrogeno sfugge nello spazio. Il confine esterno è il punto in cui nemmeno l'effetto serra massimo dell'anidride carbonica basta a evitare il congelamento.

Nel 2013 Ravi Kopparapu e collaboratori aggiornarono il calcolo. Espressi come flusso di energia ricevuto rispetto a quello della Terra, i confini conservativi sono a circa 1,01 volte il flusso terrestre all'interno e 0,35 all'esterno. Per il sistema solare corrispondono a 0,99 e 1,70 unità astronomiche. Confini più ottimistici si ricavano dalla storia dei pianeti vicini: Venere sembra aver perso l'acqua quando riceveva circa 1,78 volte il flusso terrestre attuale, e Marte aveva acqua liquida quando ne riceveva circa 0,32.

## {{pianeta}} secondo il modello {#pianeta}

La stella di {{pianeta}} ha una luminosità di circa {{Lstar|2}} volte quella del Sole. Il pianeta orbita a {{a|2}} unità astronomiche e riceve quindi un flusso pari a $L/a^2 \approx {{seff|2}}$ volte quello terrestre. Il calcolo dei confini per questa stella dà:

| Confine | Flusso rispetto alla Terra | Distanza per la stella di {{pianeta}} (UA) |
|---|---|---|
| interno conservativo, perdita dell'acqua | 1,01 | {{din|2}} |
| interno ottimistico, «Venere recente» | 1,78 | {{dven|2}} |
| esterno conservativo, effetto serra massimo | 0,35 | {{dout|2}} |

Il pianeta, a {{a|2}} unità astronomiche, sta all'interno anche del confine ottimistico. Per il modello classico un pianeta simile alla Terra in quella posizione avrebbe perso gli oceani, e l'assenza attuale di acqua e di atmosfera sembra confermarlo. La foresta, però, c'è.

## Prima ipotesi che cede: il pianeta acquatico {#acquatico}

Il modello classico descrive un pianeta coperto per due terzi da oceani. Un pianeta con poca acqua si comporta in modo diverso. Nel 2011 Yutaka Abe e collaboratori studiarono con modelli climatici tridimensionali i «pianeti terrestri asciutti», con l'acqua confinata in poche regioni fredde vicino ai poli. Su un pianeta così le regioni tropicali sono secche, l'aria non è satura di vapore e può irradiare nello spazio più calore; l'alta atmosfera resta asciutta e l'idrogeno sfugge lentamente. Il confine interno della zona abitabile si sposta molto più vicino alla stella: per il Sole, a circa 0,77 unità astronomiche, cioè a un flusso di circa 1,69 volte quello terrestre. Gli autori notarono che Venere stessa potrebbe essere stata un pianeta asciutto abitabile fino a circa un miliardo di anni fa.

Per la stella di {{pianeta}} il confine dei pianeti asciutti cade a circa {{dland|2}} unità astronomiche, ancora un po' più lontano del pianeta. Il pianeta, oggi, sarebbe troppo illuminato anche in questa versione del modello. Ma la foresta non è di oggi.

## Seconda ipotesi che cede: la stella costante {#stella}

Le stelle come il Sole aumentano lentamente di luminosità durante la loro vita, perché nel nucleo l'idrogeno si trasforma in elio e il nucleo si contrae e si scalda. Secondo i modelli dell'evoluzione solare, come quello di Douglas Gough del 1981, il Sole di quattro miliardi di anni fa era circa il 25-30% meno luminoso di oggi. Lo stesso vale, in prima approssimazione, per la stella di {{pianeta}}.

Il conteggio dei crateri dà alla foresta un'età di circa 3,5 miliardi di anni. A quel tempo il pianeta riceveva un flusso di circa il 75% di quello attuale, cioè circa {{spast|2}} volte il flusso terrestre: sotto il confine dei pianeti asciutti, sopra quello degli oceani. Un pianeta asciutto, con l'acqua raccolta in laghi e bacini nelle regioni più fredde, poteva essere abitabile allora e non esserlo più oggi. La foresta della valle, cresciuta in un bacino umido di un pianeta in gran parte arido, è compatibile con questo quadro.

## Terza ipotesi che cede: la zona come garanzia {#garanzia}

Il modello ha un terzo limite, più semplice: dire che un pianeta è nella zona abitabile non dice che è abitabile. Marte si trova oggi dentro i confini conservativi del sistema solare, a 1,52 unità astronomiche, e la sua superficie, per quanto ne sappiamo, è priva di vita. La zona abitabile riguarda soltanto l'energia ricevuta dalla stella. Ignora la massa del pianeta, che decide se può trattenere un'atmosfera; il suo campo magnetico; l'attività geologica che ricicla l'anidride carbonica; l'età e la storia. Un pianeta piccolo come Marte perde l'atmosfera e si raffredda anche a una distanza ideale.

All'estremo opposto, alcuni modelli spingono il confine interno ancora più vicino. Nel 2013 Andras Zsom e collaboratori mostrarono che un pianeta desertico con un'umidità relativa dell'1% e una superficie molto chiara potrebbe mantenere acqua liquida in piccole quantità fino a 0,38 unità astronomiche dal Sole, cioè a un flusso di quasi sette volte quello terrestre. Per la stella di {{pianeta}}, quel confine estremo cadrebbe a circa {{dzs|2}} unità astronomiche. La zona abitabile è quindi una famiglia di fasce dai bordi sfumati, ciascuna valida per un tipo di pianeta.

## Che cosa tenere del modello {#tenere}

Il modello della zona abitabile resta utile. Per un astronomo che deve scegliere quali pianeti osservare fra migliaia, è un primo filtro ragionevole: i pianeti dentro la zona conservativa sono i candidati più promettenti. Diventa fuorviante quando lo si usa come un verdetto, in una direzione o nell'altra. La foresta di {{pianeta}} mostra entrambe le cose: il modello classico avrebbe escluso il pianeta, una versione più attenta alla quantità d'acqua e alla storia della stella lo riammette per il passato e lo esclude per il presente.

## Domande di controllo {#controllo}

::: esercizio Il flusso del pianeta [base]
Verifica che {{pianeta}}, con una stella di luminosità {{Lstar|2}} volte quella del Sole e a {{a|2}} UA, riceve circa {{seffr|2}} volte il flusso terrestre.
>>> soluzione
Il flusso scala come $L/a^2$: ${{Lstar|2}}/{{a|2}}^2 \approx {{seffr|2}}$, con $L$ in luminosità solari e $a$ in unità astronomiche.
:::

::: esercizio Marte nella zona [medio]
Marte si trova dentro la zona abitabile conservativa. Indica due ragioni per cui la sua superficie oggi non è abitabile.
>>> soluzione
La sua massa piccola ha reso difficile trattenere l'atmosfera, che è oggi così sottile da rendere instabile l'acqua liquida; la mancanza di un campo magnetico globale e di un'attività geologica che ricicli i gas ha favorito la perdita dell'atmosfera e il raffreddamento. La posizione rispetto alla stella è soltanto una delle condizioni.
:::

::: esercizio Il passato della foresta [avanzato]
Spiega con i numeri del modulo perché {{pianeta}} poteva essere abitabile 3,5 miliardi di anni fa come pianeta asciutto, e perché non lo sarebbe stato come pianeta acquatico.
>>> soluzione
Con la stella più debole del 25% il flusso era circa {{spast|2}} volte quello terrestre. È sotto il confine dei pianeti asciutti, circa 1,69, e quindi compatibile con acqua liquida in bacini isolati; è sopra il confine conservativo dei pianeti acquatici, circa 1,01, e un pianeta con oceani avrebbe perso l'acqua.
:::

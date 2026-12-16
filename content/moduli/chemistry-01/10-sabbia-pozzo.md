---
id: m10
titolo: La sabbia del pozzo
sottotitolo: Un fango di miniera da cui recuperare un minerale di ferro e acqua pulita, con tre soluzioni a confronto
tipo: caso
livello: applica
minuti: 40
luogo: sito:miniera
concetti: tecniche di separazione; miscugli omogenei ed eterogenei; sostanze pure e miscugli; galleggiamento e densità relativa; densità dei miscugli
fonti: B. A. Wills, J. A. Finch, Wills' Mineral Processing Technology, 8ª edizione, Butterworth-Heinemann, 2016, capitoli sulla classificazione, sulla concentrazione per gravità e sulla separazione magnetica; G. G. Stokes, On the effect of the internal friction of fluids on the motion of pendulums, Transactions of the Cambridge Philosophical Society 9 (1851) 8-106; Libro della galassia, capitolo «Materia, proprietà e densità», paragrafo «Separare i miscugli»
c-mu: 0.00091
c-d: 5e-5
c-vq: (2650-997)*g*d^2/(18*mu)*100
c-vm: (5180-997)*g*d^2/(18*mu)*100
c-rq: vm/vq
c-eq: sqrt((5180-997)/(2650-997))
c-dc: 2e-6
c-vc: (2650-997)*g*dc^2/(18*mu)*100*3600
c-tc: 100/vc
c-ev: 2.44e9/3.6e6
---
## Il problema {#problema}

La miniera a monte di {{colonia}} estrae dal fondo di un pozzo un fango grigio scuro. Il registro della miniera ne descrive la composizione: circa il 60% in massa di granuli di quarzo, il 25% di granuli di magnetite, un ossido di ferro che la colonia vuole usare per produrre metallo, il 10% di argilla finissima e il resto di acqua salmastra, con alcuni grammi di sali disciolti per litro. Il responsabile della miniera chiede due cose: separare la magnetite dal resto con la minore spesa di energia possibile, e recuperare l'acqua, che sul pianeta {{pianeta}} è preziosa, almeno abbastanza pulita da poterla riusare nel lavaggio.

Prima di scegliere un metodo conviene classificare il miscuglio. Il fango è un miscuglio eterogeneo: i granuli di quarzo e di magnetite e le particelle d'argilla restano distinguibili, e possono essere separati con metodi meccanici. L'acqua salmastra è invece un miscuglio omogeneo, una soluzione: i sali sono dispersi come ioni fra le molecole d'acqua, e nessun filtro li trattiene.

## Le proprietà da sfruttare {#proprieta}

Ogni tecnica di separazione sfrutta una differenza di proprietà fra i componenti. Nel fango le differenze utili sono tre. La dimensione: i granuli di sabbia misurano decimi di millimetro, le particelle d'argilla pochi micrometri. La densità: il quarzo ha 2,65 grammi per centimetro cubo, la magnetite 5,18. Il comportamento magnetico: la magnetite è attratta con forza da un magnete, il quarzo e l'argilla no. Per l'acqua salmastra la proprietà utile è la volatilità: l'acqua evapora, i sali no.

## Prima soluzione: separare per densità {#gravita}

In acqua ferma un granulo sedimenta a una velocità costante, quando la spinta e la resistenza viscosa del liquido bilanciano il peso. Per granuli piccoli la velocità segue la legge che George Gabriel Stokes ricavò nel 1851:

$$v = \frac{(\rho_p - \rho_f)\, g\, d^2}{18\,\mu} ,$$

dove $\rho_p$ e $\rho_f$ sono le densità del granulo e del liquido, $d$ il diametro del granulo e $\mu$ la viscosità del liquido, circa 0,00091 pascal per secondo per l'acqua a 25 gradi. Con la gravità di {{pianeta}}, {{g|2}} metri al secondo quadrato, un granulo di quarzo di cinque centesimi di millimetro sedimenta a circa {{vq|2}} centimetri al secondo, un granulo di magnetite delle stesse dimensioni a circa {{vm|2}}: {{rq|1}} volte più in fretta. Su questa differenza si basano i separatori per gravità, come le tavole a scosse e i crivelli a pulsazione, che lasciano depositare i granuli pesanti mentre una corrente d'acqua trascina via quelli leggeri.

La formula mostra anche un limite. La velocità dipende dal quadrato del diametro, quindi un granulo di quarzo più grosso può cadere veloce quanto uno di magnetite più piccolo. I due sedimentano alla stessa velocità quando il rapporto fra i diametri vale circa {{eq|2}}. Per questo la separazione per gravità funziona bene soltanto su una sabbia già classificata per dimensione, con una setacciatura preliminare che raccolga in ogni frazione granuli di diametro simile.

## Seconda soluzione: il magnete {#magnete}

La magnetite può essere separata con un tamburo rotante con magneti permanenti, sul quale il fango scorre in un velo sottile: i granuli magnetici aderiscono al tamburo e vengono raccolti dall'altro lato, gli altri scivolano via. Il metodo richiede poca energia, funziona anche su granuli fini e dà un concentrato più puro della separazione per gravità, perché sfrutta una proprietà che il quarzo non possiede affatto. Il suo limite è la specificità: vale per i minerali fortemente magnetici, e se domani la colonia volesse recuperare un minerale non magnetico, come la cassiterite da cui si ricava lo stagno, servirebbe un altro metodo.

## Terza soluzione: l'acqua {#acqua}

Tolte le sabbie, l'acqua resta torbida per l'argilla. Una particella d'argilla di due micrometri sedimenta, secondo la stessa legge di Stokes, a circa {{vc|2}} centimetri all'ora: in una vasca profonda un metro servirebbero circa {{tc|0}} ore perché si depositi tutta. Si accelera la sedimentazione aggiungendo un flocculante, una sostanza che fa aggregare le particelle in fiocchi più grandi: un fiocco di cinquanta micrometri, anche se poroso e meno denso del quarzo, sedimenta centinaia di volte più in fretta di una particella isolata. Dopo la decantazione una filtrazione su sabbia trattiene il resto.

L'acqua chiarificata contiene ancora i sali disciolti. Per il lavaggio dei minerali va bene così; per l'irrigazione delle serre no. Separare i sali richiede la distillazione o l'osmosi inversa. La distillazione è semplice ma costosa: per evaporare un metro cubo d'acqua servono circa 2,44 miliardi di joule, cioè {{ev|0}} chilowattora, a meno di recuperare il calore di condensazione. L'osmosi inversa spinge l'acqua attraverso una membrana che trattiene gli ioni, e gli impianti terrestri moderni per l'acqua di mare consumano qualche chilowattora per metro cubo; per un'acqua salmastra, meno concentrata, ne bastano ancora meno.

## Un'alternativa scartata: i liquidi densi {#liquidi}

Nei laboratori di mineralogia si separano i minerali per densità in un modo più diretto: si versa la sabbia in un liquido con densità intermedia fra quelle dei due minerali, e uno galleggia mentre l'altro affonda. Il bromoformio, con densità 2,89 grammi per centimetro cubo, fa galleggiare il quarzo e affondare la magnetite; le soluzioni di politungstato di sodio arrivano a circa 3,1 e hanno sostituito in molti laboratori i liquidi organici, che sono tossici. Il metodo è preciso, perché separa granuli di qualsiasi dimensione in base alla sola densità, e risolve il problema dei granuli piccoli e grandi che sedimentano insieme.

Per la miniera di {{colonia}}, però, resta un metodo da laboratorio. Trattare tonnellate di fango richiederebbe tonnellate di liquido denso, costoso da produrre e da recuperare, e ogni perdita disperderebbe nell'ambiente una sostanza tossica o un sale di tungsteno. Il laboratorio della colonia lo usa invece per controllare, su pochi grammi, la purezza dei concentrati prodotti dall'impianto.

## La scelta {#scelta}

| Fase | Metodo | Proprietà sfruttata | Costo energetico |
|---|---|---|---|
| Classificazione | setacci vibranti | dimensione | basso |
| Recupero della magnetite | tamburo magnetico | magnetismo | basso |
| Pulizia del quarzo residuo | tavola a scosse | densità | basso |
| Chiarificazione | flocculazione e decantazione | dimensione e densità | molto basso |
| Dissalazione parziale | osmosi inversa | permeabilità della membrana | medio |

Il gruppo di lavoro della miniera sceglie la sequenza della tabella. La separazione magnetica sostituisce quella per gravità come passaggio principale, perché dà un concentrato più puro con meno energia; la tavola a scosse resta come passaggio di controllo, utile se in futuro il filone contenesse minerali pesanti non magnetici. L'acqua di lavaggio viene riciclata dopo la sola chiarificazione, e soltanto una parte viene dissalata per le serre. Ogni scelta ha un'alternativa ragionevole: una colonia con energia abbondante e acqua scarsa potrebbe, per esempio, distillare tutta l'acqua recuperando il calore.

## Domande di controllo {#controllo}

::: esercizio Su un pianeta più leggero [medio]
Come cambierebbero le velocità di sedimentazione e il loro rapporto su un pianeta con gravità pari alla metà di quella di {{pianeta}}?
>>> soluzione
Tutte le velocità si dimezzerebbero, perché sono proporzionali a $g$. Il loro rapporto resterebbe {{rq|1}}, perché dipende soltanto dalle densità. La separazione funzionerebbe allo stesso modo, ma in tempi doppi.
:::

::: esercizio Il filtro e il sale [base]
Perché un filtro, anche molto fine, toglie l'argilla dall'acqua ma lascia passare il sale disciolto?
>>> soluzione
L'argilla è dispersa in particelle solide di qualche micrometro, che un filtro trattiene. Il sale sciolto forma ioni di dimensioni atomiche distribuiti uniformemente in una soluzione, cioè in un miscuglio omogeneo, e passa attraverso i pori del filtro insieme all'acqua.
:::

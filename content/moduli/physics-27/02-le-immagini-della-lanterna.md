---
id: m02
titolo: Le immagini della lanterna
sottotitolo: Capitolo di campo nella lanterna del vecchio faro di Momar, sulla barriera dell'atollo, dove una grande lente a gradini concentrava la luce di una lampada in un fascio visibile dal mare aperto, per capire come una lente convergente o divergente forma le immagini, come si calcolano posizione e grandezza di un'immagine, che cosa misura il potere di una lente in diottrie e perché la lente di un faro è fatta a gradini
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:faro
concetti: lenti sottili e punti coniugati; ingrandimento; rifrazione e legge di Snell; indice di rifrazione e dispersione
fonti: Libro della galassia, capitolo «Specchi, lenti e telescopi», paragrafo «Lenti sottili»
c-hz: (sqrt(2*R*1000*30)+sqrt(2*R*1000*3))/1000
---
## La lanterna di Momar {#lanterna}

Il faro di Momar sorge sulla barriera corallina che chiude la laguna di {{colonia}}, e guidava le barche attraverso l'unico canale dell'atollo prima che le boe luminose lo sostituissero. Lorenzo Gatti, l'ingegnere che ne ha ancora la responsabilità, ci sale con Eitan Mizrahi per controllare la grande lente della lanterna, che la colonia vuole conservare. È un cilindro di vetro alto quanto una persona, fatto di anelli concentrici, e al suo centro, dove un tempo stava la lampada, c'è ora soltanto un supporto vuoto. Lorenzo spiega che il compito della lente era trasformare la luce che la lampada emetteva in tutte le direzioni in un fascio orizzontale, visibile da lontano.

## Lenti convergenti e divergenti {#lenti}

Una lente è un pezzo di vetro o di plastica trasparente con due superfici curve. Ogni raggio che la attraversa si rifrange due volte, entrando e uscendo, e cambia direzione. Una lente più spessa al centro che ai bordi piega i raggi verso il proprio asse: è convergente, e un fascio di raggi paralleli all'asse, dopo averla attraversata, passa per un punto, il fuoco. La distanza fra la lente e il fuoco è la distanza focale $f$. Una lente più sottile al centro che ai bordi allarga invece i raggi: è divergente, e i raggi paralleli ne escono come se provenissero da un fuoco virtuale, dalla parte della luce incidente. Per convenzione la sua distanza focale è negativa.

Una lente si dice sottile quando il suo spessore è piccolo rispetto alla distanza focale e ai raggi di curvatura delle superfici. In questo caso si può trattare la deviazione come se avvenisse in un solo piano, quello della lente.

## Tre raggi per trovare un'immagine {#raggi}

Per trovare l'immagine di un punto attraverso una lente convergente bastano due dei tre raggi più semplici. Un raggio parallelo all'asse esce passando per il fuoco dall'altra parte. Un raggio che passa per il centro della lente prosegue senza deviare, perché lì le due superfici sono quasi parallele. Un raggio che passa per il fuoco dalla parte dell'oggetto esce parallelo all'asse. Il punto in cui i raggi uscenti si incontrano è l'immagine del punto di partenza; se i raggi uscenti divergono, l'immagine è il punto da cui sembrano provenire, e si trova dalla parte dell'oggetto.

Eitan disegna sul taccuino un oggetto lontano e vede i raggi incontrarsi poco oltre il fuoco, in un'immagine capovolta e rimpicciolita. Avvicina l'oggetto alla lente, e l'immagine si allontana e cresce. Quando l'oggetto è nel fuoco, i raggi escono paralleli e l'immagine va all'infinito: è la configurazione del faro, con la lampada nel fuoco e il fascio parallelo verso il mare.

::: figura libro-lente
{"w":760,"h":290,"items":[{"t":"line","p":[40,150,740,150],"c":"ax","w":1.2},{"t":"poly","pts":[[390,50],[400,42],[410,50],[410,250],[400,258],[390,250]],"c":"body","w":2.4,"close":true},{"t":"circle","p":[305,150,3.5],"c":"ax"},{"t":"text","p":[305,170],"s":"F","c":"ax","size":12},{"t":"circle","p":[495,150,3.5],"c":"ax"},{"t":"text","p":[495,170],"s":"F′","c":"ax","size":12},{"t":"arrow","p":[115,150,115,90],"c":"force","w":2.6,"head":8},{"t":"text","p":[115,80],"s":"oggetto","c":"force","size":11},{"t":"arrow","p":[542.5,150,542.5,180],"c":"force2","w":2.6,"head":8},{"t":"text","p":[548.5,198],"s":"immagine","c":"force2","size":11,"a":"start"},{"t":"line","p":[115,90,400,90],"c":"force3","w":1.4},{"t":"line","p":[400,90,582.5,205.3],"c":"force3","w":1.4},{"t":"line","p":[115,90,582.5,188.4],"c":"muted","w":1.4},{"t":"line","p":[115,90,400,180.0],"c":"force4","w":1.4},{"t":"line","p":[400,180.0,582.5,180.0],"c":"force4","w":1.4},{"t":"text","p":[115,170],"s":"3f","c":"muted","size":11},{"t":"text","p":[400,30],"s":"lente convergente","c":"body","size":11}]}
---
Formazione dell'immagine in una lente convergente sottile per un oggetto a $3f$: il raggio parallelo all'asse passa per il secondo fuoco, il raggio che passa per il centro della lente prosegue diritto, il raggio che passa per il primo fuoco esce parallelo. L'immagine è reale, capovolta e grande la metà.
:::

## L'equazione delle lenti {#equazione}

I disegni si traducono in un'equazione. Indicando con $p$ la distanza dell'oggetto dalla lente e con $q$ quella dell'immagine, positiva se l'immagine è dall'altra parte della lente, vale

$$\frac{1}{p} + \frac{1}{q} = \frac{1}{f},$$

l'equazione dei punti coniugati. L'ingrandimento lineare, il rapporto fra l'altezza dell'immagine e quella dell'oggetto, è

$$m = -\frac{q}{p},$$

dove il segno meno indica che un'immagine reale è capovolta.

Con una lente convergente di distanza focale 20 centimetri e un oggetto a 60 centimetri, $1/q = 1/20 - 1/60 = 1/30$, e l'immagine è reale, capovolta, a 30 centimetri dalla lente e grande la metà dell'oggetto. Con l'oggetto a 30 centimetri l'immagine va a 60 centimetri ed è grande il doppio. Con l'oggetto a 10 centimetri, dentro la distanza focale, $1/q = 1/20 - 1/10 = -1/20$: l'immagine è virtuale, dalla stessa parte dell'oggetto, diritta e grande il doppio. È il funzionamento di una lente d'ingrandimento.

## Reali e virtuali {#reali}

Un'immagine reale si forma dove i raggi si incontrano davvero, e si può raccogliere su uno schermo: è quella che una lente proietta su un muro, o che l'obiettivo di una fotocamera forma sul sensore. Un'immagine virtuale si forma dove i raggi sembrano provenire, e si vede soltanto guardando attraverso la lente. Una lente divergente forma sempre immagini virtuali, diritte e rimpicciolite, di oggetti reali; è per questo che lo spioncino delle porte delle case su palafitte mostra tutto il pianerottolo in piccolo.

## Il potere di una lente {#potere}

Gli ottici misurano una lente con l'inverso della sua distanza focale, il potere, espresso in diottrie quando la distanza è in metri. Una lente di 20 centimetri ha un potere di 5 diottrie, una divergente di mezzo metro di $-2$ diottrie. Il potere è comodo perché, per lenti sottili a contatto, i poteri si sommano: due lenti da 5 e da $-2$ diottrie equivalgono a una lente da 3 diottrie.

Il potere dipende dalla forma e dal materiale. Per una lente sottile di indice $n$, con superfici di raggi di curvatura $R_1$ e $R_2$ presi con il segno, vale la formula del costruttore di lenti:

$$\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right).$$

Una lente biconvessa di vetro con $n = 1{,}5$ e due superfici di raggio 20 centimetri ha quindi $1/f = 0{,}5 \times 2/0{,}20$, cioè 5 diottrie. La stessa lente immersa nell'acqua della laguna, dove la differenza d'indice si riduce, piega molto meno la luce.

## Due lenti in fila {#serie}

Quando le lenti sono due, separate da una certa distanza, il metodo resta lo stesso, applicato due volte. La prima lente forma un'immagine dell'oggetto; quell'immagine fa da oggetto per la seconda lente, che ne forma un'altra. L'ingrandimento complessivo è il prodotto dei due ingrandimenti. Eitan prova con due lenti trovate nel magazzino del faro, una da 20 centimetri e una da 5, poste a 40 centimetri l'una dall'altra, con un oggetto a 30 centimetri dalla prima. La prima forma un'immagine reale a 60 centimetri, cioè 20 centimetri oltre la seconda lente: per la seconda è un oggetto virtuale, da cui i raggi convergono invece di divergere, e nell'equazione va inserito con distanza negativa, $p = -20$ centimetri. Allora $1/q = 1/5 + 1/20 = 1/4$, e l'immagine finale si forma a 4 centimetri dalla seconda lente. La seconda lente ha un ingrandimento $-q/p = 0{,}2$, e quello complessivo è $(-2) \times 0{,}2 = -0{,}4$: l'immagine finale è capovolta e più piccola. Lorenzo gli fa notare che, avvicinando le lenti in modo che l'immagine della prima cada nel fuoco della seconda, i raggi escono paralleli: è il principio del cannocchiale.

## La lente a gradini {#gradini}

Una lente capace di raccogliere la luce di una lampada da quasi tutte le direzioni dovrebbe essere grande e molto curva, e quindi spessissima e pesantissima. All'inizio dell'Ottocento il fisico francese Augustin Fresnel osservò che la deviazione di un raggio dipende soltanto dall'inclinazione delle superfici nel punto in cui il raggio le attraversa, mentre lo spessore del vetro in mezzo è indifferente. Tagliò allora la lente in anelli concentrici, ciascuno con l'inclinazione giusta e con poco spessore, eliminando il vetro inutile. Nel 1823 la prima lente di questo tipo fu montata nel faro di Cordouan, alla foce della Gironda, e in pochi decenni le lenti a gradini si diffusero nei fari di tutto il mondo. La lente di Momar è una di queste, con anelli di prismi in alto e in basso che sfruttano anche la riflessione totale per raccogliere i raggi più inclinati.

## La lampada fuori fuoco {#fuori}

Lorenzo mostra a Eitan anche che cosa accade se la lampada non sta esattamente nel fuoco. Se sta un poco più vicina alla lente, i raggi escono divergenti e il fascio si allarga: si vede più vicino ma si spegne presto con la distanza. Se sta un poco più lontana, i raggi convergono, si incrociano a qualche decina di metri e poi divergono ancora di più. Il guardiano del faro doveva quindi centrare la lampada nel fuoco con una precisione di pochi millimetri, e controllarla dopo ogni sostituzione. La stessa regolazione si fa oggi con le lampade a diodi delle boe, che hanno piccole lenti davanti a ogni diodo.

## Fino a dove si vede il faro {#orizzonte}

Lorenzo ricorda a Eitan che la portata di un faro dipende anche dalla curvatura del pianeta. La lanterna di Momar sta a circa trenta metri sul mare, e l'occhio di un marinaio su una barca a circa tre metri. Su un pianeta di raggio {{R|0}} chilometri la distanza dell'orizzonte da un'altezza $h$ è circa $\sqrt{2Rh}$, e la luce del faro resta visibile finché la somma delle distanze dell'orizzonte del faro e del marinaio supera la loro distanza: circa {{hz|0}} chilometri. Oltre, la luce passa sopra la testa del marinaio, nascosta dalla curva del mare.

## Riassunto {#riassunto}

Una lente convergente concentra i raggi paralleli nel fuoco, a distanza $f$; una divergente li allarga, con $f$ negativa. Le immagini si trovano con il raggio parallelo, quello centrale e quello focale, o con l'equazione $1/p + 1/q = 1/f$ e l'ingrandimento $m = -q/p$. Un oggetto oltre il fuoco dà un'immagine reale e capovolta, uno dentro il fuoco un'immagine virtuale e diritta. Il potere in diottrie è l'inverso della distanza focale in metri, e per lenti a contatto i poteri si sommano; la formula del costruttore lega il potere all'indice e alle curvature. Fresnel ridusse le lenti dei fari ad anelli sottili con la stessa inclinazione delle superfici.

## Domande di controllo {#controllo}

::: esercizio L'immagine della lanterna [base]
Una lente convergente di distanza focale 15 cm forma l'immagine di un oggetto posto a 45 cm. Dove si trova l'immagine, e quanto è grande rispetto all'oggetto?
>>> soluzione
$1/q = 1/15 - 1/45 = 2/45$, quindi $q = 22{,}5$ cm; $m = -22{,}5/45 = -0{,}5$: reale, capovolta, grande la metà.
:::

::: esercizio La lente d'ingrandimento [medio]
Una lente da 8 diottrie viene usata per leggere una scritta posta a 10 cm. Dove si forma l'immagine e quanto è ingrandita?
>>> soluzione
$f = 12{,}5$ cm. $1/q = 1/12{,}5 - 1/10 = -0{,}02$, quindi $q = -50$ cm: immagine virtuale a 50 cm dalla lente, dalla parte della scritta, ingrandita $m = 50/10 = 5$ volte e diritta.
:::

::: esercizio Due lenti a contatto [base]
Quale potere e quale distanza focale ha una lente da 4 diottrie accostata a una da $-1{,}5$ diottrie?
>>> soluzione
$4 - 1{,}5 = 2{,}5$ diottrie, cioè $f = 40$ cm.
:::

::: esercizio Il costruttore [medio]
Una lente piano-convessa di vetro con $n = 1{,}52$ ha la superficie curva di raggio 26 cm. Quale distanza focale ha?
>>> soluzione
Con la superficie piana $1/R_2 = 0$: $1/f = 0{,}52/0{,}26 = 2{,}0$ diottrie, $f = 50$ cm.
:::

::: esercizio La seconda lente [avanzato]
La prima lente forma un'immagine reale 12 cm prima di una seconda lente convergente da 8 cm. Dove si forma l'immagine finale, e quale ingrandimento introduce la seconda lente?
>>> soluzione
$1/q = 1/8 - 1/12 = 1/24$, quindi $q = 24$ cm oltre la seconda lente, con $m_2 = -24/12 = -2$.
:::

---
id: m03
titolo: Il telescopio di Raca
sottotitolo: Capitolo di campo nel laboratorio d'ottica dell'avamposto di Raca, dove un'ottica molatura dopo molatura uno specchio di trenta centimetri per il primo grande telescopio della colonia, per capire come funzionano il cannocchiale a lenti e il telescopio a specchio, che cosa decidono l'ingrandimento, la scala dell'immagine e il rapporto focale, perché gli specchi hanno vinto sulle lenti, quanta luce raccoglie un'apertura e come si costruiscono i telescopi giganti
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:avamposto
concetti: telescopio rifrattore; telescopio riflettore; specchi sferici; raccolta della luce e magnitudine limite; aberrazioni; ingrandimento; lenti sottili e punti coniugati
fonti: Libro della galassia, capitolo «Specchi, lenti e telescopi», paragrafi «Specchi sferici», «Il telescopio», «Raccogliere la luce» e «Specchi sempre più grandi»
c-gl: (300/7)^2
c-ml: 6+5*log10(300/7)
---
## Il laboratorio di Raca {#laboratorio}

L'avamposto di Raca sta sulle colline sopra la laguna, dove l'aria è più ferma e più asciutta, e ospita il laboratorio d'ottica di {{colonia}}. Sakura Hayashi vi lavora da mesi a uno specchio di vetro di trenta centimetri di diametro, che diventerà il cuore del primo grande telescopio della colonia. Lo specchio è appoggiato su un banco, e Sakura lo lavora strofinandolo con un altro disco di vetro e una pasta abrasiva sempre più fine, ruotandolo un poco a ogni passata. Eitan Mizrahi, che ha appena costruito un cannocchiale con due lenti, le chiede perché i grandi telescopi usino specchi invece di lenti.

## Il cannocchiale a due lenti {#cannocchiale}

Il cannocchiale più semplice, proposto da Keplero nel 1611, ha due lenti convergenti. L'obiettivo, con una lunga distanza focale $f_{\text{ob}}$, forma nel proprio fuoco un'immagine reale e capovolta di un oggetto lontano. L'oculare, con una distanza focale corta $f_{\text{oc}}$, è posto in modo che quell'immagine cada nel suo fuoco, e ne fa uscire raggi di nuovo paralleli, che l'occhio vede come se provenissero da un oggetto lontano ma sotto un angolo maggiore. L'ingrandimento angolare è

$$M = -\frac{f_{\text{ob}}}{f_{\text{oc}}}.$$

Il cannocchiale di Eitan ha un obiettivo di 90 centimetri e un oculare di 2,5 centimetri, e ingrandisce 36 volte. Sakura gli spiega che l'ingrandimento è la grandezza meno importante di un telescopio: si cambia sostituendo l'oculare, e oltre un certo valore non mostra niente di più, perché ingrandisce soltanto l'immagine sfocata.

::: figura libro-telescopio
{"w":760,"h":330,"items":[{"t":"line","p":[40,150,740,150],"c":"ax","w":1.2},{"t":"poly","pts":[[112,55],[120,47],[128,55],[128,245],[120,253],[112,245]],"c":"body","w":2.2,"close":true},{"t":"poly","pts":[[642,105],[650,97],[658,105],[658,195],[650,203],[642,195]],"c":"body","w":2.2,"close":true},{"t":"line","p":[540,40,540,260],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[40,73.7,120,80],"c":"force","w":1.4},{"t":"line","p":[120,80,540,183.1],"c":"force","w":1.4},{"t":"line","p":[40,143.7,120,150],"c":"force","w":1.4},{"t":"line","p":[120,150,540,183.1],"c":"force","w":1.4},{"t":"line","p":[40,213.7,120,220],"c":"force","w":1.4},{"t":"line","p":[120,220,540,183.1],"c":"force","w":1.4},{"t":"line","p":[540,183.1,650,120],"c":"force2","w":1.4},{"t":"line","p":[650,120,770,83.9],"c":"force2","w":1.4},{"t":"line","p":[540,183.1,650,150],"c":"force2","w":1.4},{"t":"line","p":[650,150,770,113.9],"c":"force2","w":1.4},{"t":"line","p":[540,183.1,650,180],"c":"force2","w":1.4},{"t":"line","p":[650,180,770,143.9],"c":"force2","w":1.4},{"t":"text","p":[120,35],"s":"obiettivo, f_ob","c":"body","size":11},{"t":"text","p":[650,88],"s":"oculare, f_oc","c":"body","size":11},{"t":"text","p":[540,278],"s":"fuoco comune","c":"muted","size":10},{"t":"line","p":[120,315,540,315],"c":"muted","w":1.2},{"t":"text","p":[330.0,308],"s":"f_ob","c":"muted","size":11},{"t":"line","p":[540,315,650,315],"c":"muted","w":1.2},{"t":"text","p":[595.0,308],"s":"f_oc","c":"muted","size":11},{"t":"text","p":[40,255],"s":"luce da una stella","c":"force","size":11,"a":"start"}]}
---
Schema di un telescopio kepleriano. L'obiettivo forma nel fuoco comune un'immagine reale e capovolta di un oggetto lontano; l'oculare la trasforma di nuovo in raggi paralleli, inclinati di un angolo maggiore. L'ingrandimento angolare è il rapporto fra le due distanze focali.
:::

## La scala dell'immagine {#scala}

Nei telescopi moderni l'occhio è sostituito da un sensore posto nel piano focale dell'obiettivo, e conta la scala dell'immagine. Un oggetto che sottende un angolo $\theta$, in radianti, forma nel fuoco un'immagine di dimensione $s = f\theta$. Un telescopio con un metro e mezzo di distanza focale forma l'immagine di una luna larga mezzo grado, cioè 0,0087 radianti, in un dischetto di circa 13 millimetri. Il rapporto fra distanza focale e diametro, il rapporto focale $f/D$, fissa invece la luminosità dell'immagine di un oggetto esteso: un telescopio con rapporto focale piccolo distribuisce la luce di una nebulosa su un'immagine più piccola e quindi più luminosa.

## Gli specchi sferici {#specchi}

Uno specchio concavo fa ciò che fa una lente convergente. Uno specchio sferico di raggio di curvatura $R$ concentra i raggi paralleli vicini all'asse in un fuoco a distanza $f = R/2$, e per gli oggetti a distanza finita vale la stessa equazione delle lenti, $1/p + 1/q = 1/f$, con le distanze misurate davanti allo specchio. Ma uno specchio sferico ha un difetto: i raggi paralleli che lo colpiscono lontano dall'asse vengono riflessi un poco più vicino allo specchio di quelli centrali, e l'immagine di una stella diventa una macchia. È l'aberrazione sferica. Una superficie parabolica concentra invece tutti i raggi paralleli all'asse esattamente nello stesso punto.

Lo specchio di Sakura avrà una distanza focale di un metro e mezzo, con un rapporto focale di cinque. La differenza fra un paraboloide con queste misure e la sfera che più gli si avvicina è di poco più di mezzo micrometro, circa una lunghezza d'onda di luce. Sakura la ottiene nelle ultime ore di lavoro, con passate più lunghe al centro, e la controlla con una prova che usa una lama e una sorgente puntiforme posta nel centro di curvatura: le ombre che la lama proietta sullo specchio rivelano differenze di forma di una frazione di lunghezza d'onda.

## Dove mettere l'occhio {#schemi}

Uno specchio concavo forma l'immagine davanti a sé, sulla strada della luce che arriva, e la testa dell'osservatore la coprirebbe. Isaac Newton risolse il problema nel 1668 con un piccolo specchio piano inclinato di 45 gradi, posto vicino al fuoco, che devia la luce di lato verso un oculare montato sul fianco del tubo: è lo schema che Sakura userà. Nello schema di Cassegrain, preferito nei grandi osservatori, un secondo specchio convesso rimanda la luce indietro attraverso un foro al centro del primario, e allunga la distanza focale in un tubo corto. In entrambi i casi lo specchio secondario fa ombra a una piccola parte dell'apertura, e i suoi sostegni producono le croci luminose che si vedono intorno alle stelle brillanti nelle fotografie astronomiche.

## Perché gli specchi hanno vinto {#vinto}

Sakura elenca a Eitan le ragioni per cui tutti i grandi telescopi moderni usano specchi. La prima è il colore. Una lente rifrange in modo diverso i diversi colori, perché l'indice del vetro cambia con la lunghezza d'onda, e i colori vanno a fuoco a distanze diverse: è l'aberrazione cromatica, che circonda le stelle di aloni colorati. La riflessione invece è uguale per tutti i colori. La seconda è il sostegno. Una lente si può sostenere soltanto dal bordo, perché la luce deve attraversarla, e una lente di più di un metro si deforma sotto il proprio peso; uno specchio si sostiene da dietro in molti punti. La terza è il materiale. Uno specchio deve avere la forma giusta soltanto in superficie, dove porta uno strato sottilissimo d'alluminio o d'argento, mentre il vetro dietro può avere bolle, essere opaco o alleggerito da cavità.

Il più grande telescopio a lenti mai costruito, quello dell'osservatorio di Yerkes, inaugurato nel 1897, ha un obiettivo di poco più di un metro. Gli specchi sono andati molto oltre.

## Quanta luce raccoglie {#luce}

Per un astronomo il compito principale di un telescopio è raccogliere luce. Una stella lontana resta un punto anche nei telescopi più grandi, e ciò che conta è quanta della sua luce finisce sul rivelatore, proporzionale all'area dell'apertura, cioè al quadrato del diametro. Lo specchio di Sakura raccoglie $(300/7)^2$, circa {{gl|0}} volte più luce della pupilla di un occhio adattato al buio, larga circa sette millimetri.

La luminosità delle stelle si misura in magnitudini: una differenza di cinque magnitudini corrisponde a un fattore cento nel flusso, e le stelle più deboli hanno magnitudini maggiori. Se l'occhio nudo, sotto un cielo buio, arriva alla sesta magnitudine, un telescopio di diametro $D$ usato con l'occhio arriva a

$$m_{\text{lim}} = 6 + 5\log_{10}\frac{D}{7\ \text{mm}},$$

e per lo specchio di Sakura a circa la magnitudine {{ml|1}}, circa duemila volte più debole delle stelle più deboli visibili a occhio nudo. Con un sensore elettronico, che registra la maggior parte dei fotoni e accumula la luce per minuti o ore, il limite si sposta ancora molto più in là.

::: figura libro-raccolta
{"w":760,"h":290,"items":[{"t":"axes","o":[90,255],"x":[660,"diametro D, cm"],"y":[240,"magnitudine limite"],"sx":200,"sy":9,"xt":[[0,"1"],[1,"10"],[2,"100"]],"yt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"]]},{"t":"plot","o":[90,255],"sx":200,"sy":9,"pts":[[0.0,6.7745098],[0.05,7.0245098],[0.1,7.2745098],[0.15,7.5245098],[0.2,7.7745098],[0.25,8.0245098],[0.3,8.2745098],[0.35,8.5245098],[0.4,8.7745098],[0.45,9.0245098],[0.5,9.2745098],[0.55,9.5245098],[0.6,9.7745098],[0.65,10.0245098],[0.7,10.2745098],[0.75,10.5245098],[0.8,10.7745098],[0.85,11.0245098],[0.9,11.2745098],[0.95,11.5245098],[1.0,11.7745098],[1.05,12.0245098],[1.1,12.2745098],[1.15,12.5245098],[1.2,12.7745098],[1.25,13.0245098],[1.3,13.2745098],[1.35,13.5245098],[1.4,13.7745098],[1.45,14.0245098],[1.5,14.2745098],[1.55,14.5245098],[1.6,14.7745098],[1.65,15.0245098],[1.7,15.2745098],[1.75,15.5245098],[1.8,15.7745098],[1.85,16.0245098],[1.9,16.2745098],[1.95,16.5245098],[2.0,16.7745098],[2.05,17.0245098],[2.1,17.2745098],[2.15,17.5245098],[2.2,17.7745098],[2.25,18.0245098],[2.3,18.2745098],[2.35,18.5245098],[2.4,18.7745098],[2.45,19.0245098],[2.5,19.2745098],[2.55,19.5245098],[2.6,19.7745098],[2.65,20.0245098],[2.7,20.2745098],[2.75,20.5245098],[2.8,20.7745098],[2.85,21.0245098],[2.9,21.2745098],[2.95,21.5245098],[3.0,21.7745098]],"c":"force2","w":2.4},{"t":"text","p":[550.0,80.5],"s":"cielo buio","c":"force2","size":10},{"t":"plot","o":[90,255],"sx":200,"sy":9,"pts":[[0.0,4.7745098],[0.05,5.0245098],[0.1,5.2745098],[0.15,5.5245098],[0.2,5.7745098],[0.25,6.0245098],[0.3,6.2745098],[0.35,6.5245098],[0.4,6.7745098],[0.45,7.0245098],[0.5,7.2745098],[0.55,7.5245098],[0.6,7.7745098],[0.65,8.0245098],[0.7,8.2745098],[0.75,8.5245098],[0.8,8.7745098],[0.85,9.0245098],[0.9,9.2745098],[0.95,9.5245098],[1.0,9.7745098],[1.05,10.0245098],[1.1,10.2745098],[1.15,10.5245098],[1.2,10.7745098],[1.25,11.0245098],[1.3,11.2745098],[1.35,11.5245098],[1.4,11.7745098],[1.45,12.0245098],[1.5,12.2745098],[1.55,12.5245098],[1.6,12.7745098],[1.65,13.0245098],[1.7,13.2745098],[1.75,13.5245098],[1.8,13.7745098],[1.85,14.0245098],[1.9,14.2745098],[1.95,14.5245098],[2.0,14.7745098],[2.05,15.0245098],[2.1,15.2745098],[2.15,15.5245098],[2.2,15.7745098],[2.25,16.0245098],[2.3,16.2745098],[2.35,16.5245098],[2.4,16.7745098],[2.45,17.0245098],[2.5,17.2745098],[2.55,17.5245098],[2.6,17.7745098],[2.65,18.0245098],[2.7,18.2745098],[2.75,18.5245098],[2.8,18.7745098],[2.85,19.0245098],[2.9,19.2745098],[2.95,19.5245098],[3.0,19.7745098]],"c":"force4","w":2.4},{"t":"text","p":[550.0,132.5],"s":"cielo cittadino","c":"force4","size":10},{"t":"circle","p":[229.8,162.6,4],"c":"force"},{"t":"text","p":[221.8,154.6],"s":"binocolo","c":"ax","size":10,"a":"end"},{"t":"circle","p":[290.0,149.0,4],"c":"force"},{"t":"text","p":[282.0,141.0],"s":"10 cm","c":"ax","size":10,"a":"end"},{"t":"circle","p":[490.0,104.0,4],"c":"force"},{"t":"text","p":[482.0,96.0],"s":"1 m","c":"ax","size":10,"a":"end"}]}
---
Magnitudine limite in funzione del diametro dell'obiettivo, su scala logaritmica, per un occhio che a occhio nudo arriva alla magnitudine $6$ sotto un cielo buio e alla magnitudine $4$ sotto un cielo cittadino. Ogni fattore dieci nel diametro guadagna cinque magnitudini, cioè un fattore cento nel flusso.
:::

## Gli specchi giganti {#giganti}

Nel Novecento la corsa ai grandi telescopi è stata una corsa agli specchi. Lo specchio del telescopio Hale di Monte Palomar, cinque metri di diametro, inaugurato nel 1948, rimase per decenni il più grande del mondo: uno specchio di un solo pezzo molto più grande diventa troppo pesante e si deforma con la temperatura e con l'inclinazione. La soluzione fu dividere lo specchio in segmenti. I telescopi Keck, alle Hawaii, hanno specchi di dieci metri formati da 36 segmenti esagonali, tenuti allineati da sensori e attuatori con una precisione di pochi nanometri. Il telescopio spaziale James Webb, lanciato il 25 dicembre 2021, ha uno specchio di sei metri e mezzo formato da diciotto segmenti di berillio ricoperti d'oro, che riflette bene l'infrarosso. L'Extremely Large Telescope dell'osservatorio europeo, in costruzione nel deserto di Atacama, avrà uno specchio di 39 metri formato da 798 segmenti.

Dal suolo, però, un telescopio grande raccoglie più luce ma non vede automaticamente più dettagli. La turbolenza dell'aria deforma le immagini delle stelle molte volte al secondo, e le allarga a circa un secondo d'arco. I grandi telescopi la correggono con l'ottica adattiva, uno specchio deformabile comandato centinaia di volte al secondo dalle misure di una stella di riferimento. Sakura ha scelto le colline di Raca proprio perché sopra di esse l'aria è più ferma che sulla laguna.

## Il cielo di Raca {#cielo}

Quando lo specchio sarà finito, il telescopio servirà a tre programmi. Il primo seguirà le eclissi della luna del pianeta, misurando il tempo esatto dei contatti per affinare la sua orbita. Il secondo fotograferà le aurore che accendono il cielo notturno, con una camera a grande campo montata in parallelo al tubo. Il terzo, il più ambizioso, cercherà altri pianeti intorno alla stella, misurando le minime variazioni della sua luce quando un pianeta le passa davanti. Per quest'ultimo serve raccogliere molta luce e misurarla con precisione, più che ingrandire: è il compito per cui uno specchio grande serve davvero.

## Riassunto {#riassunto}

Il cannocchiale di Keplero ha un obiettivo che forma un'immagine reale e un oculare che la osserva, con ingrandimento angolare $-f_{\text{ob}}/f_{\text{oc}}$. Nel piano focale la scala è $s = f\theta$, e il rapporto focale fissa la luminosità delle immagini estese. Uno specchio concavo sferico ha fuoco a $R/2$ e aberrazione sferica, che il paraboloide elimina. Gli specchi hanno vinto perché riflettono allo stesso modo tutti i colori, si sostengono da dietro e richiedono la forma giusta soltanto in superficie. La luce raccolta cresce con il quadrato del diametro, e la magnitudine limite con $5\log_{10}(D/7\ \text{mm})$. Gli specchi giganti sono segmentati, e l'ottica adattiva ne corregge le immagini dalla turbolenza.

## Domande di controllo {#controllo}

::: esercizio L'oculare più corto [base]
Con un obiettivo da 90 cm, quale oculare dà un ingrandimento di 90 volte?
>>> soluzione
$f_{\text{oc}} = 90/90 = 1{,}0$ cm.
:::

::: esercizio Il fuoco dello specchio [base]
Uno specchio concavo ha un raggio di curvatura di 3,0 m. Dove si forma l'immagine di una stella?
>>> soluzione
Nel fuoco, a $R/2 = 1{,}5$ m dallo specchio.
:::

::: esercizio La scala [medio]
Un telescopio ha una distanza focale di 10 m. Quanto è grande nel piano focale l'immagine di un oggetto largo un secondo d'arco, $4{,}85 \times 10^{-6}$ rad?
>>> soluzione
$s = f\theta = 10 \times 4{,}85 \times 10^{-6} \approx 4{,}9 \times 10^{-5}$ m, circa 49 µm.
:::

::: esercizio Il binocolo [medio]
Quante magnitudini guadagna un binocolo con obiettivi di 50 mm rispetto all'occhio nudo?
>>> soluzione
$5\log_{10}(50/7) \approx 5 \times 0{,}854 \approx 4{,}3$ magnitudini.
:::

::: esercizio Lo specchio da quattro metri [avanzato]
Quante volte più luce raccoglie uno specchio di 4 m rispetto a quello di 30 cm di Sakura, e quale magnitudine limite raggiunge a occhio?
>>> soluzione
$(400/30)^2 \approx 178$ volte. $m_{\text{lim}} = 6 + 5\log_{10}(4000/7) \approx 6 + 13{,}8 = 19{,}8$, valore che a occhio è solo teorico, perché il fondo del cielo diventa il limite.
:::

::: esercizio Il transito [avanzato]
Un pianeta grande come la Terra passa davanti a una stella con un raggio 1,75 volte quello del Sole. Di quale frazione cala la luce della stella? Il raggio del Sole è circa 109 volte quello della Terra.
>>> soluzione
La frazione è il rapporto fra le aree dei dischi: $(1/(1{,}75 \times 109))^2 \approx 2{,}7 \times 10^{-5}$, circa tre parti su centomila.
:::

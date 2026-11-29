---
id: m01
titolo: Il peso di un fluido
sottotitolo: Capitolo di campo sulla pressione, dalle racchette da sabbia del porto alla legge di Stevino, con la pressione che cresce scendendo sotto la barra, la differenza fra pressione assoluta e relativa e i vasi comunicanti che portano l'acqua in tutte le case della colonia
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: pressione; legge di Stevino; pressione assoluta e relativa; vasi comunicanti; pressione atmosferica; manometri e barometri
fonti: Libro della galassia, capitolo «Fluidi e pressione», paragrafi «La pressione come grandezza», «La legge di Stevino» e «Manometri e barometri»; S. Stevin, De Beghinselen des Waterwichts (Leida, 1586)
c-pr: round(70*g/(2*0.25*0.60)/100)*100
c-pc: 70*g/0.002/1000
c-p10: 1020*g*10/1000
c-ab: (pPa+1020*g*10)/1e5
c-hd: pPa/(1020*g)
c-pt: 1020*9.81*10/1000
c-fw: round(1020*g*6*0.25/100)*100
c-fe: 1020*g*1*0.5e-4
c-pt3: (pPa+1020*g*30)/1e5
c-ht: 1000*g*12/1000
c-hp: 1000*g*20/1e5
---
## Una passeggiata sulla barra {#barra}

Il bacino di {{colonia}} è chiuso verso il mare da una barra di sabbia lunga qualche chilometro, che le maree della stella, piccole su un pianeta senza lune, coprono e scoprono appena. Quando Jonah Petrakis vi cammina per la prima volta, con il respiratore sul viso e gli stivali da lavoro ai piedi, affonda nella sabbia bagnata fino alle caviglie a ogni passo. Haruto Mori, il palombaro del porto, che lo accompagna, porta invece ai piedi due larghe racchette di vimini intrecciato, e cammina quasi in superficie.

La differenza fra i due nasce dalla superficie su cui il peso si distribuisce, visto che Haruto pesa più di Jonah. Lo stesso corpo che affonda con gli stivali resta a galla sulla sabbia con le racchette, perché la sabbia cede quando la forza che riceve su ogni centimetro quadrato supera un certo limite, e le racchette dividono la stessa forza su una superficie molto più grande.

È la prima osservazione da cui parte lo studio dei fluidi. Per descrivere come un corpo preme su un altro serve una grandezza diversa dalla forza: la forza per unità di superficie, che si chiama [pressione](unit:physics-14#g-pressione).

## La pressione {#pressione}

Se una forza $F$ agisce perpendicolarmente su una superficie di area $A$ e si distribuisce in modo uniforme, la pressione vale

$$p = \frac{F}{A}.$$

Nel Sistema internazionale la pressione si misura in pascal, un newton per metro quadrato. Il pascal è un'unità piccola: un foglio di carta appoggiato su un tavolo preme con circa un pascal. Per questo si usano spesso i multipli, il kilopascal e il bar, che vale centomila pascal ed è quasi uguale alla pressione dell'aria sulla Terra al livello del mare. In medicina e in meteorologia sopravvivono unità più antiche, il millimetro di mercurio e l'atmosfera, legate agli strumenti con cui la pressione fu misurata per la prima volta.

Jonah fa il conto per sé. Con lo zaino ha una massa di 70 kg, e sul pianeta, dove la gravità vale {{g|2}} m/s², il suo peso è di circa 610 newton. Su un solo stivale, con una suola di 25 per 12 centimetri, mentre fa un passo, preme sulla sabbia con circa 20 kilopascal; fermo su due piedi, le due suole si dividono il peso a metà. Con le racchette di Haruto, larghe 25 centimetri e lunghe 60, ritto su entrambe, premerebbe con circa {{pr|0}} pascal, due kilopascal. Con i tacchetti di un paio di scarpe da corsa, che toccano la sabbia in tutto con una ventina di centimetri quadrati, la pressione salirebbe a circa {{pc|0}} kilopascal, e i tacchetti affonderebbero fino alla suola.

La pressione spiega perché un coltello affilato taglia e uno smussato schiaccia, perché i chiodi hanno la punta e i camion pesanti molte ruote, perché un ago penetra la pelle con una forza piccolissima. In tutti i casi conta il rapporto fra forza e superficie.

Un errore comune è confondere pressione e forza. Una stessa forza può produrre pressioni molto diverse, e una stessa pressione può produrre forze molto diverse: la pressione dell'aria che preme su un francobollo e su una vela è la stessa, ma la forza totale sulla vela è migliaia di volte più grande.

## La pressione in un fluido {#fluido}

In un solido la forza si trasmette in una direzione precisa: il peso di Jonah spinge la suola verso il basso, e la sabbia sotto la suola. In un fluido, un liquido o un gas, le cose vanno diversamente. Un fluido in quiete non sopporta forze che tendano a far scivolare uno strato sull'altro, e quindi preme su ogni superficie con una forza perpendicolare alla superficie stessa, qualunque sia la sua orientazione. In un punto di un fluido in quiete la pressione ha un solo valore, uguale in tutte le direzioni.

Haruto lo spiega con un'immagine del suo mestiere. Quando scende sotto la barra, l'acqua gli preme sul petto, sulla schiena, sul casco e sulle piante dei piedi, da tutte le parti, con la stessa intensità a ogni profondità. Se la pressione premesse soltanto dall'alto, come il peso di un sacco, un palombaro verrebbe schiacciato verso il fondo; invece l'acqua lo circonda e lo stringe.

## La legge di Stevino {#stevino}

Più si scende, più la pressione cresce. Per capire di quanto, conviene immaginare una colonna d'acqua verticale, di sezione $A$ e altezza $h$, che va dalla superficie fino a una certa profondità. L'acqua della colonna è ferma, e quindi le forze che agiscono su di essa si bilanciano. Verso il basso agiscono il peso della colonna e la forza dell'aria sulla sua faccia superiore, $p_0 A$; verso l'alto agisce la forza dell'acqua sottostante sulla sua faccia inferiore, $pA$. Le forze laterali si annullano a due a due. Il peso della colonna vale $\rho A h g$, dove $\rho$ è la densità dell'acqua. Dall'equilibrio:

$$pA = p_0 A + \rho g h A \quad\Rightarrow\quad p = p_0 + \rho g h.$$

È la [legge di Stevino](unit:physics-14#g-stevino), dal nome dell'ingegnere fiammingo Simon Stevin, che la ricavò in un trattato sull'equilibrio dei liquidi pubblicato a Leida nel 1586. La pressione a una profondità $h$ è uguale alla pressione sulla superficie più il peso di una colonna di fluido alta $h$ con base di un metro quadrato.

L'acqua del porto, salmastra, ha una densità di circa 1020 kg/m³. A dieci metri di profondità la pressione dell'acqua, da sola, vale

$$\rho g h = 1020 \times {{g|2}} \times 10 \approx {{p10|1}}\ \text{kPa}.$$

Sulla Terra, con una gravità maggiore, la stessa colonna d'acqua salmastra premerebbe con circa {{pt|0}} kPa; sul pianeta, a parità di profondità, la pressione cresce più lentamente, nella stessa proporzione in cui la gravità è minore.

Per Haruto, il numero importante è un altro: a quale profondità l'acqua aggiunge una pressione uguale a quella dell'aria? La risposta si ottiene dividendo la pressione atmosferica, {{pBar|2}} bar, per $\rho g$, e vale circa {{hd|1}} metri. Ogni {{hd|1}} metri di discesa, quindi, la pressione cresce di un'atmosfera locale. A trenta metri, la profondità massima a cui Haruto lavora con l'aria compressa, la pressione totale è di circa {{pt3|1}} bar.

La legge di Stevino contiene due sorprese. La prima: la pressione dipende soltanto dalla profondità e dalla densità del fluido, e la forma del recipiente è indifferente. In un lago, in un pozzo stretto o in un serbatoio a imbuto, a dieci metri sotto la superficie la pressione è la stessa. La seconda: nella formula manca la quantità totale di fluido. Un tubo sottile alto venti metri, pieno d'acqua, preme sul suo fondo con la stessa pressione di un lago profondo venti metri, circa {{hp|2}} bar oltre quella dell'aria.

## Pressione assoluta e pressione relativa {#relativa}

La pressione $p$ della legge di Stevino è la pressione assoluta, misurata a partire dal vuoto. Molti strumenti, però, misurano soltanto la differenza fra la pressione di un fluido e quella dell'aria circostante: è la pressione relativa, o manometrica, $p - p_\text{atm}$. Il manometro dei pneumatici del porto, che segna «due bar», dice che dentro la gomma la pressione è di due bar più alta di quella esterna; la pressione assoluta, sul pianeta, è di circa {{pBar|1}} bar in più.

La distinzione conta in molte situazioni. Le forze su una parete dipendono dalla differenza di pressione fra le due facce, e quindi dalla pressione relativa: una finestra subacquea del laboratorio del porto, a sei metri di profondità, larga mezzo metro e alta mezzo metro, riceve dall'acqua una forza netta di circa {{fw|0}} newton, perché dall'altra parte c'è aria alla pressione atmosferica, che si sottrae. Il comportamento dei gas, invece, dipende dalla pressione assoluta: le bolle d'aria che Haruto espira a circa {{hd|1}} metri, dove la pressione assoluta è doppia di quella dell'aria, raddoppiano di volume risalendo in superficie, perché la pressione assoluta si dimezza.

Anche il corpo del palombaro sente la differenza. Il timpano separa il condotto dell'orecchio, pieno d'acqua alla pressione esterna, dall'orecchio medio, pieno d'aria alla pressione con cui Haruto si è immerso. Già a un metro di profondità la differenza di pressione spinge sul timpano, che misura circa mezzo centimetro quadrato, con una forza di circa {{fe|2}} newton, sufficiente a dare fastidio. Per questo i palombari compensano, soffiando con il naso chiuso per spingere aria nell'orecchio medio attraverso un canale che lo collega alla gola, e riportare l'equilibrio.

## I vasi comunicanti {#vasi}

Dalla legge di Stevino segue una proprietà che la colonia usa ogni giorno. Se due recipienti aperti, collegati sul fondo da un tubo, contengono lo stesso liquido in quiete, il liquido si dispone alla stessa altezza in entrambi, qualunque sia la loro forma. Se le altezze fossero diverse, la pressione sul fondo del recipiente più pieno sarebbe maggiore, e il liquido scorrerebbe verso l'altro fino a uguagliare le pressioni, e quindi i livelli.

È il principio dell'acquedotto della colonia. L'acqua del fiume, filtrata, viene pompata in una cisterna sulla collina sopra il porto, e da lì scende per gravità nelle tubazioni che raggiungono le case. In ogni rubinetto, chiuso, l'acqua preme con una pressione relativa pari a $\rho g$ per il dislivello fra il rubinetto e la superficie dell'acqua nella cisterna. Lieke Vermeulen, l'ingegnera idraulica del porto, ha calcolato la quota della cisterna in modo che nelle case più alte la pressione relativa sia di almeno un bar, sufficiente per una doccia, e che in quelle vicine al porto non superi i cinque bar, oltre i quali le guarnizioni dei rubinetti cederebbero. Con la gravità del pianeta, ogni metro di dislivello aggiunge circa 0,087 bar.

Lo stesso principio spiega il livello ad acqua, un tubo trasparente pieno d'acqua che i muratori della colonia usano per riportare la stessa quota da un muro all'altro, anche dietro un angolo; e spiega perché i pozzi artesiani zampillano da soli, quando lo strato di roccia permeabile che li alimenta affiora più in alto, sulle colline.

## La pressione dell'aria {#aria}

L'aria è anch'essa un fluido, e anche per l'aria vale l'idea della legge di Stevino: la pressione che l'aria esercita al suolo è il peso della colonna d'aria che sta sopra ogni metro quadrato. Sul pianeta questa pressione vale circa {{pBar|2}} bar. La legge di Stevino nella forma semplice non si applica a tutta l'altezza dell'atmosfera, perché l'aria è comprimibile e diventa sempre più rarefatta salendo; per dislivelli di qualche decina di metri, però, la densità dell'aria resta quasi costante, e la differenza di pressione si calcola come per un liquido.

L'aria del pianeta è più densa di quella terrestre, perché è fatta in gran parte di anidride carbonica, un gas più pesante dell'azoto e dell'ossigeno. Un metro cubo d'aria pesa qui quasi una volta e mezza un metro cubo d'aria terrestre, e la pressione dell'aria diminuisce salendo un poco più in fretta. È una differenza che Jonah misurerà con i suoi barometri ad acqua, che sul pianeta sono alti circa dodici metri e mezzo: una colonna d'acqua di quell'altezza pesa quanto l'intera colonna d'aria che le sta sopra.

## Riassunto {#riassunto}

La pressione è la forza per unità di superficie, misurata in pascal. In un fluido in quiete la pressione in un punto è uguale in tutte le direzioni e agisce perpendicolarmente su ogni superficie. Scendendo in un liquido, la pressione cresce secondo la legge di Stevino, $p = p_0 + \rho g h$, in proporzione alla profondità, alla densità e alla gravità, e indipendentemente dalla forma del recipiente. La pressione assoluta si misura dal vuoto, quella relativa dalla pressione atmosferica. I vasi comunicanti portano un liquido alla stessa quota, e su questo principio si basano gli acquedotti a gravità. L'aria preme sul suolo con il peso della colonna che la sovrasta.

## Domande di controllo {#controllo}

::: esercizio La pressione di un passo [base]
Una persona di 60 kg appoggia su un tacco largo 1 cm² metà del suo peso. Quale pressione esercita sul pavimento, con la gravità del pianeta?
>>> soluzione
La forza vale $30 \times {{g|2}} \approx 260$ N, e la pressione $260/10^{-4} = 2{,}6 \times 10^6$ Pa, circa ventisei bar.
:::

::: esercizio Dieci metri sotto la barra [base]
Calcola la pressione assoluta a dieci metri di profondità nell'acqua del porto.
>>> soluzione
$p = p_0 + \rho g h \approx {{pBar|2}} + {{p10|1}}/100$ bar, cioè circa {{ab|2}} bar.
:::

::: esercizio Il tubo e il lago [medio]
Un tubo verticale di un centimetro di diametro e un lago profondo hanno entrambi l'acqua a 12 metri sopra un certo punto. In quale dei due la pressione in quel punto è maggiore?
>>> soluzione
In nessuno dei due: la pressione dipende soltanto dalla profondità e dalla densità, ed è la stessa, circa {{ht|0}} kPa oltre quella dell'aria.
:::

::: esercizio La bolla che sale [medio]
Una bolla d'aria espirata a 25 metri di profondità sale fino alla superficie. Di quante volte aumenta il suo volume, a temperatura costante?
>>> soluzione
Il volume è inversamente proporzionale alla pressione assoluta. A 25 m la pressione vale circa {{pBar|2}} bar più $1020 \times {{g|2}} \times 25$ Pa, circa tre volte quella in superficie: il volume diventa circa tre volte più grande.
:::

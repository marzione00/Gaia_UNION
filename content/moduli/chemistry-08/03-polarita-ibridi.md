---
id: m03
titolo: Forma, polarità e orbitali ibridi
sottotitolo: Come la forma decide se una molecola è polare, come gli orbitali ibridi descrivono le stesse forme e dove il modello VSEPR comincia a sbagliare, all'avamposto che misura la pioggia acida di {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:avamposto
concetti: forma e polarità; somma vettoriale dei dipoli; orbitali ibridi; carattere s e relazione di Coulson; limiti del modello VSEPR; coppie solitarie e angoli di legame; ordini di grandezza
fonti: A. L. McClellan, Tables of Experimental Dipole Moments, W. H. Freeman, 1963; L. Pauling, The nature of the chemical bond, Journal of the American Chemical Society 53 (1931) 1367-1400; C. A. Coulson, Valence, 2ª edizione, Oxford University Press, 1961, capitolo 8; R. Sander, Compilation of Henry's law constants (version 5.0.0) for water as solvent, Atmospheric Chemistry and Physics 23 (2023) 10901-12440; Libro della galassia, capitolo «Geometria molecolare e VSEPR», sezioni «Forma e polarità», «Gli orbitali ibridi» e «Quando il modello sbaglia»
---
## L'avamposto della pioggia {#avamposto}

A metà strada fra la regione vulcanica e {{colonia}}, un piccolo avamposto raccoglie la pioggia in grandi imbuti di plastica e ne misura l'acidità. Quando il vento porta il pennacchio delle fumarole verso la città, l'acqua raccolta diventa acida in poche ore; quando il vento gira, l'acidità torna a valori modesti, dovuti all'anidride carbonica dell'atmosfera. Obiageli Ezeh e Lin Yuhan vi lavorano insieme per una settimana ogni mese, e la domanda che li guida è quella da cui era partito il primo capitolo: perché il diossido di zolfo finisce nella pioggia molto più dell'anidride carbonica? La risposta passa per la polarità, e la polarità passa per la forma.

## Dipoli di legame e dipolo della molecola {#dipoli}

Un legame fra atomi di elettronegatività diversa è polare: gli elettroni di legame sono spostati verso l'atomo più elettronegativo, che porta una piccola carica negativa, mentre l'altro porta una piccola carica positiva. Ogni legame polare ha un momento dipolare, un vettore diretto lungo il legame. Una molecola è polare se ha un momento dipolare complessivo diverso da zero, cioè se il centro delle cariche positive non coincide con quello delle cariche negative. In prima approssimazione il momento della molecola è la somma vettoriale dei momenti dei suoi legami, con un contributo aggiuntivo delle coppie solitarie.

La somma vettoriale tiene conto delle direzioni. Nell'anidride carbonica i due legami fra carbonio e ossigeno sono polari, ma la molecola è lineare: i due dipoli sono uguali e opposti, e si annullano. La molecola è apolare. Nel diossido di zolfo i due legami formano un angolo di 119 gradi, e i loro dipoli si sommano lungo la bisettrice dell'angolo: la molecola ha un momento di 1,63 debye. L'acqua, piegata a 104,5 gradi, ha un momento di 1,85 debye.

::: figura libro-dipoli
{"w":660,"h":236,"items":[{"t":"line","p":[64,106,97,106],"c":"ax","w":2},{"t":"line","p":[64,114,97,114],"c":"ax","w":2},{"t":"line","p":[123,106,156,106],"c":"ax","w":2},{"t":"line","p":[123,114,156,114],"c":"ax","w":2},{"t":"circle","p":[54,110,10],"c":"ax"},{"t":"text","p":[54,114.5],"s":"O","c":"ax","size":11},{"t":"circle","p":[166,110,10],"c":"ax"},{"t":"text","p":[166,114.5],"s":"O","c":"ax","size":11},{"t":"circle","p":[110,110,13],"c":"body"},{"t":"text","p":[110,114.5],"s":"C","c":"ax","size":12},{"t":"arrow","p":[102,80,58,80],"c":"force4","w":2.4,"head":8},{"t":"arrow","p":[118,80,162,80],"c":"force4","w":2.4,"head":8},{"t":"text","p":[110,162],"s":"CO₂ lineare","c":"ax","size":12},{"t":"text","p":[110,180],"s":"μ = 0","c":"force2","size":13},{"t":"line","p":[320.0,99.0,320.0,74.0],"c":"ax","w":2.2},{"t":"circle","p":[320.0,64.0,10],"c":"ax"},{"t":"text","p":[320.0,68.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[336.0,96.0,336.0,68.0],"c":"force4","w":2.4,"head":8},{"t":"line","p":[308.7,118.5,287.1,131.0],"c":"ax","w":2.2},{"t":"circle","p":[278.4,136.0,10],"c":"ax"},{"t":"text","p":[278.4,140.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[298.1,106.1,273.9,120.1],"c":"force4","w":2.4,"head":8},{"t":"line","p":[331.3,118.5,352.9,131.0],"c":"ax","w":2.2},{"t":"circle","p":[361.6,136.0,10],"c":"ax"},{"t":"text","p":[361.6,140.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[325.9,133.9,350.1,147.9],"c":"force4","w":2.4,"head":8},{"t":"circle","p":[320,112,13],"c":"body"},{"t":"text","p":[320,116.5],"s":"B","c":"ax","size":12},{"t":"text","p":[320,172],"s":"BF₃ triangolare","c":"ax","size":12},{"t":"text","p":[320,190],"s":"μ = 0","c":"force2","size":13},{"t":"line","p":[519.7,94.0,493.6,114.2],"c":"ax","w":2.2},{"t":"circle","p":[485.7,120.3,10],"c":"ax"},{"t":"text","p":[485.7,124.8],"s":"H","c":"ax","size":11},{"t":"arrow","p":[483.8,104.1,510.4,83.5],"c":"force4","w":2.4,"head":8},{"t":"line","p":[540.3,94.0,566.4,114.2],"c":"ax","w":2.2},{"t":"circle","p":[574.3,120.3,10],"c":"ax"},{"t":"text","p":[574.3,124.8],"s":"H","c":"ax","size":11},{"t":"arrow","p":[576.2,104.1,549.6,83.5],"c":"force4","w":2.4,"head":8},{"t":"circle","p":[530,86,13],"c":"body"},{"t":"text","p":[530,90.5],"s":"O","c":"ax","size":12},{"t":"arrow","p":[530,156,530,106],"c":"force2","w":3,"head":10},{"t":"text","p":[530,172],"s":"H₂O piegata","c":"ax","size":12},{"t":"text","p":[530,190],"s":"μ = 1,85 D","c":"force2","size":13},{"t":"text","p":[330,222],"s":"frecce rosse: dipoli dei legami, verso l'estremità negativa","c":"muted","size":11}]}
---
I dipoli dei legami, in rosso, e la loro somma. Nell'anidride carbonica e nel trifluoruro di boro i dipoli si annullano per simmetria; nell'acqua la forma piegata lascia un momento dipolare risultante, in blu, diretto verso l'ossigeno.
:::

## Il dipolo di un legame dell'acqua {#acqua}

Il momento dell'acqua permette di stimare quello di ciascun legame fra ossigeno e idrogeno. I due dipoli, di modulo $\mu_{\mathrm{OH}}$, formano ciascuno un angolo di $52{,}25^\circ$ con la bisettrice. Le componenti perpendicolari alla bisettrice si annullano, quelle parallele si sommano:

$$\mu = 2\,\mu_{\mathrm{OH}}\cos 52{,}25^\circ ,$$

da cui $\mu_{\mathrm{OH}} = 1{,}85/1{,}224 \simeq 1{,}51$ debye. Il valore include anche il contributo delle coppie solitarie dell'ossigeno, che il calcolo additivo attribuisce ai legami.

## Simmetria e atomi esterni {#simmetria}

In tutte le disposizioni simmetriche con atomi esterni uguali, i dipoli dei legami si compensano: sono apolari il trifluoruro di boro, triangolare, il metano e il tetracloruro di carbonio, tetraedrici, l'esafluoruro di zolfo, ottaedrico. Se gli atomi esterni sono diversi, la compensazione si rompe. Il clorometano ha un momento di 1,89 debye, il diclorometano di 1,60, il cloroformio di 1,04; il tetracloruro di carbonio, di nuovo simmetrico, torna a zero.

Le coppie solitarie possono sommarsi ai dipoli dei legami o opporsi a essi. Ammoniaca e trifluoruro di azoto hanno la stessa forma piramidale. Nell'ammoniaca l'azoto è più elettronegativo dell'idrogeno, i dipoli dei legami puntano verso l'azoto, nello stesso verso del contributo della coppia solitaria, e il momento vale 1,47 debye. Nel trifluoruro di azoto il fluoro è più elettronegativo dell'azoto, i dipoli dei legami puntano dalla parte opposta rispetto alla coppia solitaria, e il momento scende a 0,23 debye, sebbene i legami con il fluoro siano più polari di quelli con l'idrogeno.

## La pioggia acida {#pioggia}

Una molecola polare si scioglie meglio nell'acqua, anch'essa polare, perché le cariche parziali delle due molecole si attraggono. Lin ha confrontato nel diario dell'avamposto le costanti di Henry dei due gas, che misurano quanto gas si scioglie per ogni bar di pressione parziale. A 25 gradi il diossido di zolfo si scioglie in ragione di circa 1,2 moli per litro e per bar, l'anidride carbonica di circa 0,034: un rapporto di circa 35. Una parte del diossido di zolfo disciolto reagisce poi con l'acqua stessa e si trasforma in acido solforoso e, ossidandosi, in acido solforico. La differenza di solubilità non dipende soltanto dalla polarità, perché conta anche la reazione con l'acqua; ma la polarità è il primo passo, e la polarità è una conseguenza della forma.

## Gli orbitali ibridi {#ibridi}

Il modello VSEPR prevede le forme senza dire nulla degli orbitali. La teoria del legame di valenza deve invece spiegare le stesse forme con la sovrapposizione degli orbitali atomici, e incontra subito una difficoltà. Il carbonio, con configurazione $1s^2\,2s^2\,2p^2$, ha due elettroni spaiati negli orbitali $2p$, perpendicolari fra loro: con essi formerebbe due legami a 90 gradi. Il metano ha invece quattro legami equivalenti a 109,5 gradi.

Linus Pauling propose nel 1931 la soluzione dell'ibridazione. Gli orbitali di uno stesso atomo si possono combinare fra loro, come si sommano due onde, e le combinazioni sono ancora orbitali dell'atomo. Combinando l'orbitale $2s$ con i tre orbitali $2p$ si ottengono quattro ibridi $sp^3$ equivalenti, diretti ai vertici di un tetraedro, ciascuno con un quarto di carattere $s$. Promuovendo un elettrone dall'orbitale $2s$ a un orbitale $2p$, il carbonio ha quattro elettroni spaiati, uno per ibrido, e forma quattro legami sigma; l'energia della promozione è più che ripagata dai due legami in più.

Combinando l'orbitale $s$ con due soli orbitali $p$ si ottengono tre ibridi $sp^2$, in un piano a 120 gradi, e resta un orbitale $p$ perpendicolare, che nell'etilene forma il legame pi greco. Combinando l'orbitale $s$ con un solo orbitale $p$ si ottengono due ibridi $sp$ opposti, a 180 gradi, e restano due orbitali $p$, che nell'acetilene formano i due legami pi greco del triplo legame.

L'ibridazione si sceglie dopo aver conosciuto la geometria, dal modello VSEPR o dalla misura: quattro gruppi corrispondono a ibridi $sp^3$, anche se alcuni sono coppie solitarie; tre gruppi a ibridi $sp^2$; due a ibridi $sp$. Per cinque e sei gruppi si usavano un tempo ibridi con orbitali $d$, che i calcoli moderni hanno mostrato poco rilevanti.

## Il carattere s {#carattere-s}

Un ibrido si può scrivere come $s + \sqrt{\lambda}\,p$, dove $\lambda$ misura il peso degli orbitali $p$; la frazione di carattere $s$ vale $1/(1+\lambda)$. Per due ibridi equivalenti dello stesso atomo, la condizione che siano ortogonali lega $\lambda$ all'angolo $\theta$ fra di essi con la relazione di Coulson:

$$\cos\theta = -\frac{1}{\lambda} .$$

Per $\lambda = 1$, 2 e 3 si ritrovano gli angoli degli ibridi $sp$, $sp^2$ e $sp^3$. Applicata all'acqua, con $\theta = 104{,}5^\circ$, la relazione dà $\lambda \simeq 4$: gli ibridi di legame hanno circa il 20 per cento di carattere $s$, meno di un ibrido $sp^3$, e le coppie solitarie ricevono il resto. La dimostrazione completa è svolta in un modulo successivo.

## Da dove vengono gli angoli {#misure}

Gli angoli e i momenti dipolari citati in questo capitolo vengono da misure, che Lin conosce bene perché ne esegue di simili all'osservatorio. La diffrazione dei raggi X su un cristallo rivela la distribuzione degli elettroni e quindi la posizione degli atomi nelle molecole solide. La diffrazione di elettroni in un gas dà le distanze fra tutte le coppie di atomi di molecole isolate. La spettroscopia rotazionale misura le frequenze delle microonde assorbite dalle molecole polari mentre ruotano, che dipendono dai loro momenti d'inerzia; confrontando più versioni isotopiche della stessa molecola si ricavano lunghezze e angoli con precisioni di frazioni di picometro e di centesimi di grado. Il momento dipolare stesso si misura dallo spostamento delle righe rotazionali in un campo elettrico. Le previsioni del modello vanno sempre confrontate con questi numeri.

## Dove il modello sbaglia {#limiti}

All'avamposto, insieme all'acidità, si misura anche l'acido solfidrico, il gas dall'odore di uova marce che esce dalle fumarole. La sua molecola ha la stessa struttura di Lewis dell'acqua, due legami e due coppie solitarie, e il modello VSEPR prevede per essa un angolo poco inferiore a quello dell'acqua. L'angolo misurato vale invece 92,1 gradi. Lo stesso accade alla fosfina, $\mathrm{PH_3}$, con 93,3 gradi contro i 106,7 dell'ammoniaca; il silano, $\mathrm{SiH_4}$, senza coppie solitarie, resta tetraedrico.

Il modello prevede che una coppia solitaria stringa un poco gli angoli; una diminuzione di una quindicina di gradi gli sfugge. La spiegazione richiede gli orbitali. Negli atomi del terzo periodo gli orbitali $3s$ e $3p$ sono più grandi e più diffusi di quelli del secondo, e l'energia guadagnata con l'ibridazione non compensa più la differenza di energia fra gli orbitali $s$ e $p$. Il fosforo e lo zolfo legano gli idrogeni con orbitali quasi puramente $p$, a circa 90 gradi, e lasciano l'orbitale $s$ quasi intero alle coppie solitarie. Con la relazione di Coulson, l'angolo dell'acido solfidrico corrisponde a un carattere $s$ dei legami di appena il 3,5 per cento circa.

::: figura libro-idruri
{"w":660,"h":272,"items":[{"t":"axes","o":[90,236],"x":[470,""],"y":[170,""],"sx":170,"sy":6.0,"xt":[],"yt":[[5,"90"],[15,"100"],[25,"110"]]},{"t":"text","p":[52,40],"s":"angolo di legame (°)","c":"ax","size":12,"a":"start"},{"t":"line","p":[91,89.2,532.0,89.2],"c":"force3","w":1.2,"dash":true},{"t":"text","p":[532.0,83.2],"s":"tetraedro","c":"force3","size":11,"a":"end"},{"t":"plot","o":[90,236],"sx":170,"sy":6.0,"pts":[[0.5,24.47],[1.4,21.67],[2.3,19.48]],"c":"force2","w":2.2},{"t":"plot","o":[90,236],"sx":170,"sy":6.0,"pts":[[0.5,24.47],[1.4,8.3],[2.3,7.1]],"c":"force","w":2.2},{"t":"circle","p":[175.0,89.2,5],"c":"force2"},{"t":"circle","p":[328.0,106.0,5],"c":"force2"},{"t":"circle","p":[481.0,119.1,5],"c":"force2"},{"t":"circle","p":[175.0,89.2,5],"c":"force"},{"t":"circle","p":[328.0,186.2,5],"c":"force"},{"t":"circle","p":[481.0,193.4,5],"c":"force"},{"t":"text","p":[175.0,77.2],"s":"CH₄ e SiH₄ 109,5°","c":"ax","size":11},{"t":"text","p":[328.0,128.0],"s":"NH₃  106,7°","c":"force2","size":11},{"t":"text","p":[328.0,206.2],"s":"PH₃  93,3°","c":"force","size":11},{"t":"text","p":[481.0,141.1],"s":"H₂O  104,5°","c":"force2","size":11},{"t":"text","p":[481.0,213.4],"s":"H₂S  92,1°","c":"force","size":11},{"t":"text","p":[175.0,256.0],"s":"0 coppie solitarie","c":"muted","size":11},{"t":"text","p":[328.0,256.0],"s":"1 coppia solitaria","c":"muted","size":11},{"t":"text","p":[481.0,256.0],"s":"2 coppie solitarie","c":"muted","size":11},{"t":"text","p":[300,40],"s":"secondo periodo","c":"force2","size":12,"a":"start"},{"t":"text","p":[300,58],"s":"terzo periodo","c":"force","size":12,"a":"start"}]}
---
Angoli di legame degli idruri del secondo periodo, in blu, e del terzo periodo, in giallo, in funzione del numero di coppie solitarie dell'atomo centrale. Per il secondo periodo la diminuzione è graduale; nel terzo l'angolo crolla vicino a $90^\circ$ appena compare una coppia solitaria.
:::

## Una conseguenza per l'avamposto {#conseguenza}

La forma dell'acido solfidrico ha una conseguenza pratica. Con un angolo vicino a 90 gradi e legami poco polari, perché zolfo e idrogeno hanno elettronegatività simili, la molecola ha un momento dipolare di appena 0,97 debye, circa la metà di quello dell'acqua, e si scioglie nella pioggia molto meno del diossido di zolfo. Il suo destino nell'atmosfera di {{pianeta}} è un altro: si ossida lentamente a diossido di zolfo, e soltanto allora finisce nella pioggia.

## Domande {#esercizi}

::: esercizio Polare o apolare [medio]
Stabilisci quali di queste molecole sono polari: $\mathrm{BF_3}$, $\mathrm{NF_3}$, $\mathrm{CH_2Cl_2}$, $\mathrm{XeF_4}$, $\mathrm{OCS}$.
>>> soluzione
Polari: $\mathrm{NF_3}$, piramidale; $\mathrm{CH_2Cl_2}$, tetraedrica con atomi esterni diversi; $\mathrm{OCS}$, lineare con estremità diverse. Apolari: $\mathrm{BF_3}$, triangolare simmetrica, e $\mathrm{XeF_4}$, quadrata planare simmetrica.
:::

::: esercizio Il carattere s della fosfina [avanzato]
Usa la relazione di Coulson per calcolare il carattere $s$ degli orbitali di legame della fosfina, con un angolo di 93,3 gradi.
>>> soluzione
$\cos 93{,}3^\circ \simeq -0{,}0576$, quindi $\lambda \simeq 17{,}4$ e il carattere $s$ vale $1/18{,}4 \approx 5{,}4$ per cento.
:::

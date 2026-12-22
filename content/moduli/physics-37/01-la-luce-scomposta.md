---
id: m01
titolo: La luce scomposta
sottotitolo: Capitolo di scuola nella città sulla banchisa, dove uno spettroscopio di plastica puntato sulla neve illuminata mostra le righe scure della stella, per capire come ogni elemento emette e assorbe soltanto alcuni colori, perché l'idrogeno ordina le sue righe in serie e come i livelli di energia degli atomi le spiegano tutte
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: livelli dell'atomo di idrogeno; serie spettrali e formula di Rydberg; righe delle stelle e temperatura
fonti: Libro della galassia, capitolo «Onde di materia, atomi e righe spettrali», paragrafi «Prima di cominciare», «L'atomo di idrogeno», «Le serie spettrali» e «Le righe delle stelle»
---
## Righe nella neve {#neve}

Tobia Merlini ha costruito uno spettroscopio con un tubo di cartone, una fessura ritagliata in un foglio d'alluminio e un pezzo di reticolo di plastica, un foglio trasparente inciso con cinquecento righe per millimetro. Nel laboratorio della scuola di {{colonia}}, un blocco d'acciaio sollevato su piloni sopra la banchisa, lo punta verso una finestra da cui si vede la neve illuminata dalla stella. Dentro il tubo compare un arcobaleno: dal violetto al rosso, i colori della luce bianca separati dal reticolo, che devia ogni lunghezza d'onda di un angolo diverso. Guardando meglio, Tobia vede che l'arcobaleno è attraversato da sottili righe scure. Lavinia Corbetta, l'astronoma che gli ha regalato il reticolo, gli spiega che quelle righe sono una firma: la stella vi ha scritto la propria composizione.

## Le righe di Fraunhofer {#fraunhofer}

Le righe scure della luce del Sole furono notate all'inizio dell'Ottocento, e nel 1814 Joseph von Fraunhofer, un ottico bavarese che fabbricava prismi di qualità eccezionale, ne contò più di 570. Indicò le più evidenti con le lettere da A a K, e alcune di quelle lettere si usano ancora: la riga D è una coppia gialla, la riga C una riga rossa, la riga F una riga azzurra, le righe H e K due righe nel violetto. Fraunhofer ne misurò con cura le posizioni senza poterne spiegare l'origine. Per lui erano soprattutto uno strumento di lavoro: poiché cadevano sempre negli stessi punti, gli servivano come colori di riferimento per misurare con precisione l'indice di rifrazione dei vetri e costruire lenti senza aloni colorati. Le stesse lettere, per questo, si trovano ancora nei cataloghi dei vetri ottici.

La spiegazione arrivò nel 1859, a Heidelberg, da Gustav Kirchhoff e Robert Bunsen. Bunsen aveva perfezionato un bruciatore che dava una fiamma quasi incolore, in cui un pizzico di sale da cucina produceva una luce gialla intensa. Scomposta con un prisma, quella luce si riduceva a una coppia di righe gialle, nella stessa posizione della riga D di Fraunhofer. Kirchhoff fece allora passare la luce del Sole attraverso la fiamma col sodio e vide le righe D diventare ancora più scure. Ne ricavò tre regole. Un corpo solido o un gas denso e caldo emette uno spettro continuo. Un gas rarefatto e caldo emette soltanto alcune righe chiare, tipiche dei suoi atomi. Un gas più freddo davanti a una sorgente continua più calda ne assorbe proprio quelle stesse lunghezze d'onda, e lascia righe scure.

Le righe scure della stella nascono così: la luce continua degli strati profondi attraversa gli strati esterni, più freddi e rarefatti, i cui atomi assorbono i propri colori. Con questo metodo Kirchhoff e Bunsen riconobbero nel Sole il sodio, il ferro, il calcio, il magnesio e molti altri elementi, e scoprirono in laboratorio due elementi nuovi, il cesio e il rubidio, dalle loro righe.

## L'idrogeno e i suoi numeri {#idrogeno}

Fra tutti gli elementi, l'idrogeno ha lo spettro più ordinato. Nel visibile mostra quattro righe: una rossa, una azzurra, una blu e una violetta, sempre più vicine fra loro verso il violetto. Nel 1885 Johann Balmer, un insegnante di matematica di Basilea, trovò una formula che le riproduceva tutte con un solo numero; nel 1888 Johannes Rydberg la generalizzò nella forma

$$\frac1\lambda=R_H\left(\frac1{n_1^2}-\frac1{n_2^2}\right),$$

con $n_1$ e $n_2$ numeri interi, $n_2$ maggiore di $n_1$, e una costante $R_H\approx1{,}0968\times10^7$ m⁻¹. Le quattro righe di Balmer hanno $n_1=2$ e $n_2=3,4,5,6$: la riga rossa, chiamata H alfa, cade a 656,5 nanometri, ed è la riga C di Fraunhofer; la riga azzurra, H beta, a 486,3 ed è la riga F.

Altri valori di $n_1$ danno altre famiglie di righe, chiamate **serie**. Con $n_1=1$ si ha la serie di Lyman, nell'ultravioletto lontano, che parte da 121,6 nanometri; con $n_1=3$ la serie di Paschen, nell'infrarosso vicino, che parte da 1875 nanometri. In ogni serie le righe si addensano verso un limite, raggiunto quando $n_2$ diventa grandissimo.

::: figura libro-balmer
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[660,"livello n₂"],"y":[225,"lunghezza d'onda, nm"],"sx":72,"sy":0.6,"xt":[[0,"2"],[2,"4"],[4,"6"],[6,"8"]],"yt":[[50,"400"],[150,"500"],[250,"600"],[350,"700"]]},{"t":"plot","o":[90,250],"sx":72,"sy":0.6,"pts":[[0,14.7],[8.6,14.7]],"c":"muted","w":1.4,"dash":true},{"t":"text","p":[97.2,233.2],"s":"limite della serie, 364,7 nm","c":"muted","size":10,"a":"start"},{"t":"circle","p":[162,66.1,4.5],"c":"force"},{"t":"circle","p":[234,168.2,4.5],"c":"force"},{"t":"circle","p":[306,199.5,4.5],"c":"force"},{"t":"circle","p":[378,213.8,4.5],"c":"force"},{"t":"circle","p":[450,221.7,4.5],"c":"force"},{"t":"circle","p":[522,226.6,4.5],"c":"force"},{"t":"circle","p":[594,229.8,4.5],"c":"force"},{"t":"circle","p":[666,232.1,4.5],"c":"force"},{"t":"text","p":[172,70.1],"s":"Hα, 656,5 nm","c":"force","size":10,"a":"start"},{"t":"text","p":[244,172.2],"s":"Hβ, 486,3 nm","c":"force","size":10,"a":"start"},{"t":"text","p":[316,193.5],"s":"Hγ, 434,2 nm","c":"force","size":10,"a":"start"},{"t":"text","p":[388,203.8],"s":"Hδ, 410,3 nm","c":"force","size":10,"a":"start"}]}
---
La lunghezza d'onda delle righe di Balmer in funzione del livello superiore $n_2$, calcolata con la formula di Rydberg. Le righe si addensano verso il limite della serie a $364{,}7$ nm, oltre il quale l'atomo assorbe con continuità perché il fotone basta a ionizzarlo.
:::

## La lampada dell'idrogeno {#lampada}

Lavinia ha portato una piccola lampada a scarica, un tubo di vetro pieno d'idrogeno a bassa pressione con due elettrodi alle estremità. Quando la accende, il tubo brilla di un rosa violaceo. Tobia lo guarda con lo spettroscopio: invece dell'arcobaleno compaiono poche righe chiare isolate, una rossa intensa, una azzurra, una blu più debole e, con un po' di attenzione, una violetta. Poi gira lo spettroscopio verso la finestra e confronta: la riga rossa e quella azzurra della lampada cadono esattamente dove la luce della stella mostra due righe scure. È la regola di Kirchhoff vista con i propri occhi. Gli atomi d'idrogeno della lampada, eccitati dalla scarica, emettono quei colori; gli atomi d'idrogeno degli strati esterni della stella, più freddi della luce che li attraversa, li assorbono.

## Perché proprio quei colori {#livelli}

Tobia chiede perché un atomo debba scegliere i suoi colori fra pochi numeri interi. Lavinia risponde con l'idea che Niels Bohr propose nel 1913 e che la meccanica quantistica ha poi giustificato: l'energia di un elettrone legato a un nucleo può assumere soltanto alcuni valori, i **livelli di energia**. Per l'idrogeno valgono

$$E_n=-\frac{13{,}6\ {\rm eV}}{n^2},\qquad n=1,2,3,\dots$$

Il segno meno indica che l'elettrone è legato: per liberarlo dallo stato più basso servono 13,6 elettronvolt. Quando l'elettrone salta da un livello più alto a uno più basso, l'atomo emette un fotone che porta via esattamente la differenza di energia, $hf=E_{n_2}-E_{n_1}$; quando assorbe un fotone di quella stessa energia, compie il salto inverso. Dividendo per $hc$ si ritrova la formula di Rydberg: le serie sono i salti verso lo stesso livello di arrivo. La serie di Lyman finisce sul livello più basso, la serie di Balmer sul secondo, la serie di Paschen sul terzo.

La meccanica quantistica dice anche perché i livelli sono discreti. L'elettrone si comporta come un'onda, e un'onda chiusa attorno a un nucleo può esistere soltanto in alcune configurazioni stazionarie, come una corda di chitarra vibra soltanto con alcune frequenze. Lavinia promette a Tobia di tornare su questo punto in un altro modulo, sotto i seracchi della costa, dove il vento fa cantare il ghiaccio con alcune note soltanto.

## I colori invisibili {#invisibili}

Le righe che Tobia vede sono soltanto una piccola parte dello spettro dell'idrogeno. La serie di Lyman cade tutta nell'ultravioletto lontano: la sua prima riga, Lyman alfa, a 121,6 nanometri, porta 10,2 elettronvolt ed è la riga più intensa che l'idrogeno emetta nell'universo, ma l'aria del pianeta, come quella della Terra, la assorbe del tutto, e per osservarla servono strumenti in orbita. La serie di Paschen e quelle successive cadono nell'infrarosso, dove le osservano le telecamere termiche e gli spettrografi raffreddati. Il visibile, osserva Lavinia, è una finestra stretta, che ha avuto il merito di mostrarsi per prima.

## Le righe della stella {#stella}

Tobia torna allo spettroscopio e cerca di riconoscere le righe. La stella del pianeta è una stella di tipo F, un po' più calda del Sole. Nel suo spettro le righe dell'idrogeno sono più marcate che in quello solare, e le due righe del calcio ionizzato, H e K, nel violetto, restano fra le più scure. La coppia del sodio, nel giallo, è sottile e netta. Le bande d'assorbimento dell'anidride carbonica dell'aria del pianeta, che la luce attraversa prima di arrivare alla neve, cadono tutte nell'infrarosso, oltre il rosso che l'occhio percepisce; lo spettrografo dell'osservatorio, sensibile all'infrarosso, le mostra come larghe fasce scure.

Lavinia lo avverte che l'intensità di una riga dice poco, da sola, su quanto di quell'elemento ci sia nella stella. Conta soprattutto la temperatura, che decide quanti atomi si trovano nel livello da cui parte il salto e quanti hanno già perso il loro elettrone. Un altro modulo, all'osservatorio di Duto, mostra come le due cose si separano.

## Riassunto {#riassunto}

Un gas denso e caldo emette uno spettro continuo; un gas rarefatto e caldo emette righe chiare; un gas più freddo davanti a una sorgente calda assorbe le stesse righe, che appaiono scure. Le righe di Fraunhofer nella luce del Sole e delle stelle rivelano gli elementi dei loro strati esterni. Le righe dell'idrogeno seguono la formula di Rydberg, $1/\lambda=R_H(1/n_1^2-1/n_2^2)$, e si raggruppano in serie: Lyman verso il livello 1, Balmer verso il 2, Paschen verso il 3. Le righe nascono dai salti fra livelli di energia discreti, $E_n=-13{,}6\ {\rm eV}/n^2$ per l'idrogeno, e l'energia del fotone è la differenza fra i due livelli.

## Domande di controllo {#controllo}

::: esercizio La riga rossa [base]
Si calcoli con la formula di Rydberg la lunghezza d'onda della riga con $n_1=2$ e $n_2=3$, usando $R_H=1{,}097\times10^7$ m⁻¹.
>>> soluzione
$1/\lambda=1{,}097\times10^7\times(1/4-1/9)\approx1{,}524\times10^6$ m⁻¹, quindi $\lambda\approx656$ nm: la riga H alfa.
:::

::: esercizio L'energia della riga azzurra [medio]
Si calcoli l'energia del fotone della riga H beta, prodotta nel salto da $n=4$ a $n=2$, e la si confronti con quella ricavata dalla lunghezza d'onda di 486,3 nm, con $E\approx1240/\lambda$ eV nm.
>>> soluzione
$13{,}6\times(1/4-1/16)=2{,}55$ eV; $1240/486{,}3\approx2{,}55$ eV.
:::

::: esercizio Il limite della serie [avanzato]
Qual è la lunghezza d'onda più corta della serie di Balmer? Quale energia serve per strappare l'elettrone dal livello $n=2$?
>>> soluzione
Con $n_2\to\infty$: $1/\lambda=R_H/4$, cioè $\lambda\approx365$ nm. L'energia vale $13{,}6/4=3{,}4$ eV, quella di un fotone di 365 nm.
:::

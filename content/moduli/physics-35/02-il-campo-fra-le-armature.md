---
id: m02
titolo: Il campo fra le armature
sottotitolo: Capitolo di laboratorio nella stazione meteorologica, dove una piccola bobina posata fra le armature di un condensatore misura un campo magnetico prodotto senza alcuna corrente di cariche, per capire la corrente di spostamento di Maxwell, scrivere le quattro equazioni del campo e ricavare dalle costanti di laboratorio la velocità della luce
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: corrente di spostamento; equazioni di Maxwell; velocità della luce dalle costanti
fonti: Libro della galassia, capitolo «Equazioni di Maxwell e magnetismo della materia», paragrafi «Campi magnetici indotti e corrente di spostamento» e «Le equazioni di Maxwell»; per la storia, la misura di Weber e Kohlrausch del 1855-1856 e la memoria di Maxwell del 1865
---
## Un laboratorio fra gli anemometri {#stazione}

La stazione meteorologica di Rapa sorge su una cresta a nord di {{colonia}}, fra pali carichi di anemometri, termometri schermati e trappole per la polvere. Iolanda Brivio, la meteorologa che la dirige, misura il vento, la pressione, la polvere sollevata dalle tempeste e anche il campo elettrico dell'aria, che durante i turbini di sabbia cresce di molto perché i granelli si caricano strofinandosi. Nella sala degli strumenti, riscaldata e pressurizzata, c'è un banco di elettronica con generatori di segnale, amplificatori e un oscilloscopio, e Amparo Carrasco l'ha chiesto in prestito per un pomeriggio.

Vuole mostrare a Gioele Albertini un campo magnetico che nasce senza alcuna corrente di cariche. Sul banco ha montato un condensatore fatto di due dischi d'alluminio di 10 centimetri di raggio, distanti 2 centimetri e tenuti paralleli da tre distanziatori di plastica. Fra i dischi, vicino al bordo, ha infilato una bobina piatta di duecento spire sottilissime, con una sezione di un centimetro quadrato, collegata a un amplificatore. Prima di accendere il generatore, Amparo chiede a Gioele di prevedere che cosa misurerà la bobina.

## Il problema del condensatore {#problema}

La legge di Ampère, che la classe ha già studiato, lega il campo magnetico attorno a una linea chiusa alla corrente che attraversa una superficie delimitata da quella linea:

$$\oint\vec B\cdot d\vec s=\mu_0\,i_{\rm conc}.$$

Gioele immagina una circonferenza attorno al filo che porta corrente al condensatore. Una superficie piana tesa su quella circonferenza è attraversata dal filo, e la corrente concatenata vale $i$. Amparo gli chiede di deformare la superficie, come una bolla di sapone tirata da un lato, fino a farla passare fra i due dischi senza toccare il filo. Il bordo è sempre lo stesso, e quindi anche il campo lungo la circonferenza; eppure fra i dischi nessuna carica attraversa la superficie, e la corrente concatenata vale zero. La legge, così com'è scritta, dà due risposte diverse per la stessa linea.

James Clerk Maxwell incontrò questa difficoltà intorno al 1861 e la risolse osservando che fra le armature qualcosa cambia davvero. Mentre il condensatore si carica, il campo elettrico fra i dischi cresce, e con esso il suo flusso.

## La corrente di spostamento {#spostamento}

Maxwell aggiunse alla legge di Ampère un termine proporzionale alla rapidità di variazione del flusso elettrico, a cui diede il nome di **corrente di spostamento**:

$$i_s=\varepsilon_0\,\frac{d\Phi_E}{dt}.$$

Il nome è storico, e Amparo avverte Gioele di prenderlo come un'etichetta: fra le armature nessuna carica si sposta, e la corrente di spostamento è un campo elettrico che cambia. La legge completata diventa

$$\oint\vec B\cdot d\vec s=\mu_0\,i+\mu_0\varepsilon_0\,\frac{d\Phi_E}{dt}.$$

Per un condensatore piano il conto è breve. Con una carica $q$ sulle armature di area $A$, il campo fra i dischi vale $q/(\varepsilon_0A)$ e il suo flusso $q/\varepsilon_0$. La corrente di spostamento vale quindi $dq/dt$, cioè esattamente la corrente $i$ che scorre nel filo. La superficie piana è attraversata dalla corrente di conduzione, quella deformata dalla corrente di spostamento, e le due danno lo stesso risultato. La legge di Ampère torna coerente.

::: figura libro-spostamento
{"w":760,"h":290,"items":[{"t":"line","p":[40,150,300,150],"c":"body","w":4},{"t":"line","p":[460,150,720,150],"c":"body","w":4},{"t":"rect","p":[300,60,14,180],"c":"force4","r":2},{"t":"rect","p":[446,60,14,180],"c":"force2","r":2},{"t":"arrow","p":[120,150,220,150],"c":"force","w":2.6,"head":9},{"t":"text","p":[170,138],"s":"i","c":"force","size":13},{"t":"arrow","p":[560,150,660,150],"c":"force","w":2.6,"head":9},{"t":"text","p":[610,138],"s":"i","c":"force","size":13},{"t":"arrow","p":[318,85,442,85],"c":"muted","w":1.4,"head":7},{"t":"arrow","p":[318,115,442,115],"c":"muted","w":1.4,"head":7},{"t":"arrow","p":[318,185,442,185],"c":"muted","w":1.4,"head":7},{"t":"arrow","p":[318,215,442,215],"c":"muted","w":1.4,"head":7},{"t":"text","p":[380,52],"s":"E cresce","c":"muted","size":11},{"t":"poly","pts":[[402.0,150.0],[401.9,156.3],[401.5,162.5],[400.9,168.5],[400.1,174.4],[399.1,180.0],[397.8,185.3],[396.3,190.1],[394.7,194.6],[392.9,198.5],[391.0,202.0],[388.9,204.8],[386.8,207.1],[384.6,208.7],[382.3,209.7],[380.0,210.0],[377.7,209.7],[375.4,208.7],[373.2,207.1],[371.1,204.8],[369.0,202.0],[367.1,198.5],[365.3,194.6],[363.7,190.1],[362.2,185.3],[360.9,180.0],[359.9,174.4],[359.1,168.5],[358.5,162.5],[358.1,156.3],[358.0,150.0],[358.1,143.7],[358.5,137.5],[359.1,131.5],[359.9,125.6],[360.9,120.0],[362.2,114.7],[363.7,109.9],[365.3,105.4],[367.1,101.5],[369.0,98.0],[371.1,95.2],[373.2,92.9],[375.4,91.3],[377.7,90.3],[380.0,90.0],[382.3,90.3],[384.6,91.3],[386.8,92.9],[388.9,95.2],[391.0,98.0],[392.9,101.5],[394.7,105.4],[396.3,109.9],[397.8,114.7],[399.1,120.0],[400.1,125.6],[400.9,131.5],[401.5,137.5],[401.9,143.7],[402.0,150.0]],"c":"accent","w":1.8},{"t":"poly","pts":[[414.0,150.0],[413.8,159.6],[413.3,169.1],[412.3,178.4],[411.1,187.4],[409.4,196.0],[407.5,204.1],[405.3,211.6],[402.8,218.4],[400.0,224.4],[397.0,229.7],[393.8,234.0],[390.5,237.5],[387.1,240.0],[383.6,241.5],[380.0,242.0],[376.4,241.5],[372.9,240.0],[369.5,237.5],[366.2,234.0],[363.0,229.7],[360.0,224.4],[357.2,218.4],[354.7,211.6],[352.5,204.1],[350.6,196.0],[348.9,187.4],[347.7,178.4],[346.7,169.1],[346.2,159.6],[346.0,150.0],[346.2,140.4],[346.7,130.9],[347.7,121.6],[348.9,112.6],[350.6,104.0],[352.5,95.9],[354.7,88.4],[357.2,81.6],[360.0,75.6],[363.0,70.3],[366.2,66.0],[369.5,62.5],[372.9,60.0],[376.4,58.5],[380.0,58.0],[383.6,58.5],[387.1,60.0],[390.5,62.5],[393.8,66.0],[397.0,70.3],[400.0,75.6],[402.8,81.6],[405.3,88.4],[407.5,95.9],[409.4,104.0],[411.1,112.6],[412.3,121.6],[413.3,130.9],[413.8,140.4],[414.0,150.0]],"c":"accent","w":1.8},{"t":"poly","pts":[[184.0,150.0],[183.9,154.2],[183.7,158.3],[183.3,162.4],[182.8,166.3],[182.1,170.0],[181.3,173.5],[180.4,176.8],[179.4,179.7],[178.2,182.4],[177.0,184.6],[175.7,186.5],[174.3,188.0],[172.9,189.1],[171.5,189.8],[170.0,190.0],[168.5,189.8],[167.1,189.1],[165.7,188.0],[164.3,186.5],[163.0,184.6],[161.8,182.4],[160.6,179.7],[159.6,176.8],[158.7,173.5],[157.9,170.0],[157.2,166.3],[156.7,162.4],[156.3,158.3],[156.1,154.2],[156.0,150.0],[156.1,145.8],[156.3,141.7],[156.7,137.6],[157.2,133.7],[157.9,130.0],[158.7,126.5],[159.6,123.2],[160.6,120.3],[161.8,117.6],[163.0,115.4],[164.3,113.5],[165.7,112.0],[167.1,110.9],[168.5,110.2],[170.0,110.0],[171.5,110.2],[172.9,110.9],[174.3,112.0],[175.7,113.5],[177.0,115.4],[178.2,117.6],[179.4,120.3],[180.4,123.2],[181.3,126.5],[182.1,130.0],[182.8,133.7],[183.3,137.6],[183.7,141.7],[183.9,145.8],[184.0,150.0]],"c":"accent","w":1.6},{"t":"poly","pts":[[624.0,150.0],[623.9,154.2],[623.7,158.3],[623.3,162.4],[622.8,166.3],[622.1,170.0],[621.3,173.5],[620.4,176.8],[619.4,179.7],[618.2,182.4],[617.0,184.6],[615.7,186.5],[614.3,188.0],[612.9,189.1],[611.5,189.8],[610.0,190.0],[608.5,189.8],[607.1,189.1],[605.7,188.0],[604.3,186.5],[603.0,184.6],[601.8,182.4],[600.6,179.7],[599.6,176.8],[598.7,173.5],[597.9,170.0],[597.2,166.3],[596.7,162.4],[596.3,158.3],[596.1,154.2],[596.0,150.0],[596.1,145.8],[596.3,141.7],[596.7,137.6],[597.2,133.7],[597.9,130.0],[598.7,126.5],[599.6,123.2],[600.6,120.3],[601.8,117.6],[603.0,115.4],[604.3,113.5],[605.7,112.0],[607.1,110.9],[608.5,110.2],[610.0,110.0],[611.5,110.2],[612.9,110.9],[614.3,112.0],[615.7,113.5],[617.0,115.4],[618.2,117.6],[619.4,120.3],[620.4,123.2],[621.3,126.5],[622.1,130.0],[622.8,133.7],[623.3,137.6],[623.7,141.7],[623.9,145.8],[624.0,150.0]],"c":"accent","w":1.6},{"t":"text","p":[380,272],"s":"campo magnetico indotto dalla corrente di spostamento","c":"accent","size":10}]}
---
Condensatore piano che si carica. Nei fili scorre la corrente di conduzione $i$; fra le armature il campo elettrico cresce, e la corrente di spostamento $\varepsilon_0\,d\Phi_E/dt$, uguale a $i$, produce linee di campo magnetico circolari come quelle attorno ai fili.
:::

## Il campo fra le armature {#campo}

Fra i dischi la corrente di spostamento è distribuita uniformemente sull'area, e produce linee di campo magnetico circolari attorno all'asse, come quelle attorno a un filo. Applicando la legge di Ampère completata a una circonferenza di raggio $r$ minore del raggio $R$ dei dischi, la corrente concatenata è la frazione $r^2/R^2$ della corrente totale, e il campo vale

$$B=\frac{\mu_0\,i\,r}{2\pi R^2}.$$

Cresce in proporzione alla distanza dall'asse e sul bordo raggiunge $\mu_0i/(2\pi R)$, lo stesso valore che avrebbe a quella distanza da un filo percorso dalla corrente $i$. Fuori dai dischi diminuisce come $1/r$.

Il campo è debolissimo. Con una corrente di un ampere e dischi di 5 centimetri di raggio, a 3 centimetri dall'asse vale circa 2,4 microtesla. Sulla Terra, dove il campo del pianeta ne vale una cinquantina, questo campo andrebbe cercato sotto un fondo venti volte più grande. Sul pianeta di {{colonia}} il fondo è molto più debole, ma Amparo preferisce comunque un altro trucco.

## La misura {#misura}

Il trucco è far cambiare il campo. Amparo collega il condensatore a un generatore che applica una tensione alternata di 200 volt di ampiezza a 1 megahertz. La capacità dei dischi è di circa 14 picofarad, e nel filo scorre una corrente alternata di circa 17,5 milliampere di ampiezza. Fra i dischi la corrente di spostamento ha la stessa ampiezza, e a 8 centimetri dall'asse il campo magnetico oscilla con un'ampiezza di circa 28 nanotesla.

Un campo così piccolo e costante sarebbe quasi impossibile da misurare con una bobina. Un campo che oscilla un milione di volte al secondo, invece, induce nella bobina una forza elettromotrice proporzionale alla sua rapidità di variazione: per duecento spire di un centimetro quadrato l'ampiezza attesa è di circa 3,5 millivolt. L'amplificatore, regolato per ascoltare soltanto quella frequenza, ignora il campo statico delle rocce e i disturbi della rete elettrica. L'oscilloscopio mostra una sinusoide di 3,4 millivolt. Gioele ruota la bobina di un quarto di giro, con l'asse in direzione radiale, e il segnale quasi scompare, come previsto per linee di campo circolari attorno all'asse. Poi la sposta fuori dai dischi, a 16 centimetri dall'asse, e il segnale scende a circa 2,7 millivolt, come previsto per un campo che diminuisce con la distanza.

Il campo misurato è prodotto da un campo elettrico che cambia. È la prima metà di una simmetria che Maxwell aveva intuito: un campo magnetico variabile genera un campo elettrico, per la legge di Faraday, e un campo elettrico variabile genera un campo magnetico.

Prima di cambiare argomento, Gioele chiede se l'aria della stazione abbia disturbato la misura. Amparo risponde che fra le armature c'è l'aria della sala strumenti, alla pressione di una città terrestre, e che la sua costante dielettrica supera quella del vuoto di qualche decimillesimo. La capacità dei dischi e la corrente di spostamento cambiano della stessa piccola frazione, molto al di sotto dell'incertezza della bobina. Con un isolante solido, come una lastra di plastica, il termine di Maxwell andrebbe moltiplicato per la costante dielettrica del materiale, e il campo magnetico fra le armature, a parità di tensione, crescerebbe nella stessa proporzione insieme alla corrente nei fili.

## Le quattro equazioni {#equazioni}

Con il termine di Maxwell le leggi del campo si riassumono in quattro **equazioni di Maxwell**, valide per qualunque distribuzione di cariche e correnti:

$$\begin{aligned}\oint\vec E\cdot d\vec A&=\frac{q_{\rm int}}{\varepsilon_0},\\ \oint\vec B\cdot d\vec A&=0,\\ \oint\vec E\cdot d\vec s&=-\frac{d\Phi_B}{dt},\\ \oint\vec B\cdot d\vec s&=\mu_0\varepsilon_0\frac{d\Phi_E}{dt}+\mu_0i.\end{aligned}$$

La prima è la legge di Gauss: le cariche sono le sorgenti del campo elettrico. La seconda è la legge di Gauss per il magnetismo: il campo magnetico è privo di sorgenti puntiformi. La terza è la legge di Faraday, la quarta la legge di Ampère completata. Gioele nota che nello spazio vuoto, senza cariche e senza correnti, le equazioni diventano quasi simmetriche: un flusso magnetico che cambia fa circolare il campo elettrico, un flusso elettrico che cambia fa circolare il campo magnetico, e i due campi possono alimentarsi a vicenda lontano da qualunque sorgente.

## La luce dalle costanti {#luce}

Combinando le equazioni nel vuoto si ottiene, per ciascun campo, un'equazione d'onda. Le onde viaggiano con la velocità

$$c=\frac1{\sqrt{\mu_0\varepsilon_0}},$$

e con i valori attuali delle costanti, $\mu_0\approx1{,}2566\times10^{-6}$ T·m/A ed $\varepsilon_0\approx8{,}854\times10^{-12}$ F/m, il conto dà circa $2{,}998\times10^8$ metri al secondo.

Le due costanti erano state misurate con condensatori, bobine e galvanometri, senza alcun riferimento alla luce. Nel 1855 e 1856, a Gottinga, Wilhelm Weber e Rudolf Kohlrausch avevano scaricato una bottiglia di Leida attraverso un galvanometro e confrontato due modi di misurare la stessa carica, uno elettrostatico e uno magnetico. Il rapporto fra le due unità aveva le dimensioni di una velocità e valeva circa $3{,}1\times10^8$ metri al secondo. Le misure della velocità della luce allora disponibili davano numeri vicini: Hippolyte Fizeau, nel 1849, aveva trovato poco più di 310 000 chilometri al secondo, e Léon Foucault, nel 1862, circa 298 000. Nel 1865 Maxwell presentò la sua teoria completa e scrisse che la luce doveva essere un'onda elettromagnetica. Ventidue anni dopo Heinrich Hertz produsse e rivelò in laboratorio onde lunghe qualche metro, con le proprietà previste.

Oggi la relazione è rovesciata. Dal 1983 la velocità della luce ha un valore esatto per definizione, 299 792 458 metri al secondo, e dal 2019 la costante $\mu_0$ è una grandezza misurata, da cui $\varepsilon_0$ si ricava attraverso $c$. Prima di smontare il condensatore, Iolanda fa notare che i segnali delle sue sonde meteorologiche arrivano alla stazione proprio così, come onde radio che viaggiano alla velocità calcolata dalle costanti di un condensatore e di una bobina.

## Riassunto {#riassunto}

La legge di Ampère, applicata a un condensatore che si carica, dà risultati diversi per superfici diverse con lo stesso bordo. Maxwell la completò con la corrente di spostamento $\varepsilon_0\,d\Phi_E/dt$, che fra le armature di un condensatore piano è uguale alla corrente nei fili e produce un campo magnetico circolare, proporzionale alla distanza dall'asse fino al bordo. Una bobina fra le armature, con una tensione alternata ad alta frequenza, misura quel campo e ne conferma la forma. Le quattro equazioni di Maxwell riassumono l'elettromagnetismo; nel vuoto prevedono onde che viaggiano a $1/\sqrt{\mu_0\varepsilon_0}$, la velocità della luce, già suggerita dalla misura di Weber e Kohlrausch.

## Domande di controllo {#controllo}

::: esercizio Il campo del libro [base]
Un condensatore con armature circolari di 5,0 cm di raggio si carica con una corrente di 1,0 A. Quanto vale il campo magnetico fra le armature a 3,0 cm dall'asse?
>>> soluzione
$B=\mu_0ir/(2\pi R^2)=2\times10^{-7}\times1{,}0\times0{,}030/0{,}0025\approx2{,}4\times10^{-6}$ T, cioè 2,4 μT.
:::

::: esercizio Il campo che cresce [medio]
Fra due armature di 0,020 m² il campo elettrico cresce di $1{,}0\times10^{12}$ V/m ogni secondo. Quanto vale la corrente di spostamento?
>>> soluzione
$i_s=\varepsilon_0A\,dE/dt=8{,}85\times10^{-12}\times0{,}020\times1{,}0\times10^{12}\approx0{,}18$ A.
:::

::: esercizio Le costanti di Gottinga [avanzato]
Si calcoli $1/\sqrt{\mu_0\varepsilon_0}$ con $\mu_0=1{,}2566\times10^{-6}$ T·m/A ed $\varepsilon_0=8{,}854\times10^{-12}$ F/m, e si dica di quanto per cento il valore di Weber e Kohlrausch, $3{,}107\times10^8$ m/s, supera il risultato.
>>> soluzione
$\mu_0\varepsilon_0\approx1{,}1126\times10^{-17}$ s²/m², e $c\approx2{,}998\times10^8$ m/s. Il rapporto $3{,}107/2{,}998\approx1{,}036$: il valore storico è più alto di circa il 3,6%.
:::

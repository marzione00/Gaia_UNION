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

Vuole mostrare a Gioele Albertini un campo magnetico che nasce senza alcuna corrente di cariche. Sul banco ha montato un condensatore fatto di due dischi d'alluminio di 10 centimetri di raggio, distanti 2 millimetri e tenuti paralleli da tre distanziatori di plastica. Fra i dischi, vicino al bordo, ha infilato una bobina piatta di duemila spire sottilissime, con una sezione di un centimetro quadrato, collegata a un amplificatore. Prima di accendere il generatore, Amparo chiede a Gioele di prevedere che cosa misurerà la bobina.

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

## Il campo fra le armature {#campo}

Fra i dischi la corrente di spostamento è distribuita uniformemente sull'area, e produce linee di campo magnetico circolari attorno all'asse, come quelle attorno a un filo. Applicando la legge di Ampère completata a una circonferenza di raggio $r$ minore del raggio $R$ dei dischi, la corrente concatenata è la frazione $r^2/R^2$ della corrente totale, e il campo vale

$$B=\frac{\mu_0\,i\,r}{2\pi R^2}.$$

Cresce in proporzione alla distanza dall'asse e sul bordo raggiunge $\mu_0i/(2\pi R)$, lo stesso valore che avrebbe a quella distanza da un filo percorso dalla corrente $i$. Fuori dai dischi diminuisce come $1/r$.

Il campo è debolissimo. Con una corrente di un ampere e dischi di 5 centimetri di raggio, a 3 centimetri dall'asse vale circa 2,4 microtesla. Sulla Terra, dove il campo del pianeta ne vale una cinquantina, questo campo andrebbe cercato sotto un fondo venti volte più grande. Sul pianeta di {{colonia}} il fondo è molto più debole, ma Amparo preferisce comunque un altro trucco.

## La misura {#misura}

Il trucco è far cambiare il campo. Amparo collega il condensatore a un generatore che applica una tensione alternata di 200 volt di ampiezza a 100 kilohertz. La capacità dei dischi è di circa 139 picofarad, e nel filo scorre una corrente alternata di circa 17,5 milliampere di ampiezza. Fra i dischi la corrente di spostamento ha la stessa ampiezza, e a 8 centimetri dall'asse il campo magnetico oscilla con un'ampiezza di circa 28 nanotesla.

Un campo così piccolo e costante sarebbe quasi impossibile da misurare con una bobina. Un campo che oscilla centomila volte al secondo, invece, induce nella bobina una forza elettromotrice proporzionale alla sua rapidità di variazione: per duemila spire di un centimetro quadrato l'ampiezza attesa è di circa 3,5 millivolt. L'amplificatore, regolato per ascoltare soltanto i 100 kilohertz, ignora il campo statico delle rocce e i disturbi della rete elettrica. L'oscilloscopio mostra una sinusoide di 3,4 millivolt. Gioele ruota la bobina di un quarto di giro, con l'asse in direzione radiale, e il segnale quasi scompare, come previsto per linee di campo circolari attorno all'asse. Poi la sposta fuori dai dischi, a 16 centimetri dall'asse, e il segnale scende a circa 2,7 millivolt, come previsto per un campo che diminuisce con la distanza.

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

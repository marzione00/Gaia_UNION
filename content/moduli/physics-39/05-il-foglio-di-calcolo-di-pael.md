---
id: m05
titolo: Il foglio di calcolo di Pael
sottotitolo: Esperimento numerico svolto nella stazione meteorologica automatica durante una visita di manutenzione, dove un foglio di calcolo ricostruisce il picco di Gamow nel nucleo del Sole, mostra quanto il ritmo delle reazioni dipenda dalla temperatura e perché il ciclo del carbonio ha bisogno di stelle più calde
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:stazione
concetti: picco di Gamow; barriera coulombiana ed effetto tunnel; ciclo CNO
fonti: Libro della galassia, capitolo «Energia dal nucleo: fusione nelle stelle», paragrafi «La fusione termonucleare», «Il ciclo CNO» e «Un'esperienza: il picco di Gamow in un foglio di calcolo»
c-dh: dayH
---
## Una visita alla stazione {#visita}

La stazione meteorologica di Pael è automatica: registra una temperatura media al suolo di 84 gradi e una pressione di 30,4 bar, e i tecnici di {{colonia}} la visitano una volta al mese per pulire i sensori e scaricare i dati. Durante la visita di questo mese Eleonora Bassignana ha portato con sé Albertina Quaglieri, e mentre i tecnici lavorano le due si siedono al terminale del piccolo modulo pressurizzato. Eleonora propone un esperimento che si fa con il solo terminale: ripetere con un foglio di calcolo il ragionamento con cui, alla fine degli anni Venti, George Gamow, Robert Atkinson e Fritz Houtermans capirono come brillano le stelle.

## Il montaggio del foglio {#montaggio}

Il foglio si costruisce in cinque passi.

1. Nella colonna A si scrivono le energie relative di due protoni, da 0,5 a 40 keV, a passi di 0,5 keV.
2. Nella colonna B si calcola il fattore di Maxwell e Boltzmann, $e^{-E/kT}$, con $kT=1{,}353$ keV, il valore del nucleo del Sole a 15,7 milioni di kelvin. È la frazione relativa di coppie di protoni che hanno quell'energia.
3. Nella colonna C si calcola il fattore di tunnel, $e^{-\sqrt{E_G/E}}$, con $E_G=493$ keV per due protoni. È la probabilità che una coppia con quell'energia attraversi la barriera elettrica.
4. Nella colonna D si calcola il prodotto delle colonne B e C, che misura il contributo di ciascuna energia al ritmo delle reazioni.
5. Si cerca il massimo della colonna D, e si riportano le tre colonne in un grafico, ciascuna divisa per il proprio massimo perché abbiano tutte lo stesso valore massimo.

## I risultati {#risultati}

Albertina riempie le colonne e guarda il grafico. La colonna B scende rapidissima: a 10 keV vale circa un millesimo del valore a 0,5 keV, a 20 keV circa mezzo milionesimo. La colonna C sale altrettanto rapida da valori minuscoli: a 1 keV vale circa $2\cdot10^{-10}$, a 10 keV circa $10^{-3}$. La colonna D è una campana stretta, con il massimo a 6,0 keV, in accordo con la formula del picco di Gamow, che dà 6,1. Quasi tutto il contributo cade fra 3 e 10 keV.

Eleonora fa notare due cose. Il massimo cade a più di quattro volte l'energia termica media: le reazioni sono fatte dalle coppie della coda veloce della distribuzione. E il valore del massimo della colonna D è minuscolo, circa un milionesimo e mezzo: anche nella finestra migliore la probabilità che una coppia reagisca in un urto è piccolissima. Per questo la stella non esplode, e brucia lentamente.

## La sensibilità alla temperatura {#temperatura}

Il secondo esperimento cambia la temperatura. Albertina sostituisce $kT=1{,}353$ keV con 1,488 keV, un aumento del dieci per cento, e somma i valori della colonna D nei due casi: la somma cresce di circa il 65%. Un aumento del dieci per cento della temperatura fa crescere di due terzi la somma, e di poco meno della metà il ritmo vero, che contiene anche un fattore lento trascurato dal foglio. Eleonora spiega che è questa sensibilità a rendere la stella un termostato, e che per la reazione fra due protoni il ritmo cresce, in questa regione, all'incirca come la quarta potenza della temperatura.

## Il ciclo del carbonio {#carbonio}

Il terzo esperimento cambia la reazione. Per un protone che deve attraversare la barriera di un nucleo di carbonio-12, con sei volte la carica, l'energia di Gamow sale a circa 32,8 MeV. Albertina allunga la colonna A fino a 100 keV e ripete i calcoli. Il picco si sposta a circa 25 keV, molto più in alto. La somma della colonna D crolla di circa diciotto ordini di grandezza rispetto a quella dei due protoni: alla temperatura del Sole il carbonio è quasi inaccessibile. Un aumento del dieci per cento della temperatura moltiplica però questa somma per circa sei, contro il 65% della reazione fra protoni.

Eleonora riassume il significato. Nel Sole il ciclo del carbonio fornisce circa l'uno per cento dell'energia; in una stella poco più massiccia, con un nucleo appena più caldo, la sua sensibilità estrema alla temperatura lo fa crescere molto più in fretta della catena dei protoni, finché, oltre circa 1,3 masse solari, diventa la fonte principale. La stella di {{colonia}}, con poco meno di 1,2 masse solari, sta vicino a quel confine.

## Che cosa manca al foglio {#limiti}

Prima di chiudere il terminale, Eleonora elenca ciò che il foglio trascura. Manca il fattore nucleare, che misura quanto è probabile la reazione una volta che i due nuclei sono vicini: per due protoni è piccolissimo, perché richiede un decadimento beta, mentre per un protone e un carbonio è molto più grande. Per confrontare davvero i ritmi delle due reazioni bisognerebbe moltiplicare per quel fattore, misurato o calcolato. Mancano anche l'abbondanza del carbonio, che nel Sole è alcune migliaia di volte minore di quella dell'idrogeno, e lo schermo degli elettroni del plasma, che abbassa leggermente la barriera. Manca infine un fattore della distribuzione termica che diminuisce come la potenza tre mezzi della temperatura: per un aumento del dieci per cento vale 0,87, e riduce il 65% a circa il 43%. Albertina salva il foglio con un nome che ricorda il luogo, e lo porta a scuola: nel giorno del pianeta, che dura {{dh|1}} ore, ha ripetuto un calcolo che un tempo richiedeva settimane di lavoro a mano.

## Un calcolo del 1929 {#storia}

Eleonora racconta ad Albertina chi fece per primo questo conto. Nel 1929 Robert Atkinson, un astronomo gallese, e Fritz Houtermans, un fisico tedesco, pubblicarono sulla Zeitschrift für Physik un articolo in cui applicavano alle stelle il fattore di tunnel che Gamow aveva appena ricavato per il decadimento alfa. Mancavano molti ingredienti: il neutrone, il positrone e il deuterio non erano ancora stati scoperti, e la composizione delle stelle era nota male. Eppure il loro ragionamento conteneva già l'idea essenziale, la stessa che il foglio di calcolo mostra: le reazioni avvengono in una finestra di energie dove la coda della distribuzione termica incontra la probabilità di tunnel. Atkinson e Houtermans fecero i conti a mano, con le tavole dei logaritmi; ad Albertina sono bastati pochi minuti. Eleonora osserva che il foglio rende facile il calcolo, e che resta difficile la parte che i due fisici del 1929 risolsero con l'intuito: capire quali due fattori moltiplicare.

## Il foglio come strumento {#strumento}

Prima di andare, Eleonora mostra un ultimo uso del foglio. Cambiando l'energia di Gamow e la temperatura, si può confrontare qualunque coppia di nuclei in qualunque stella: protoni e deuterio, elio ed elio, elio e carbonio. Gli astrofisici fanno lo stesso con programmi molto più completi, che includono il fattore nucleare misurato in laboratorio, lo schermo degli elettroni e le abbondanze di ogni nucleo, e seguono migliaia di reazioni insieme. Ma la logica è quella delle quattro colonne di Albertina, e per capire un risultato di quei programmi conviene sempre rifare a mano, in piccolo, il conto del picco di Gamow.

## Domande di controllo {#controllo}

::: esercizio La colonna B [base]
Calcolate il fattore di Maxwell e Boltzmann, $e^{-E/kT}$, a 6 keV e a 20 keV, con $kT=1{,}353$ keV.
>>> soluzione
A 6 keV, $e^{-4{,}43}\approx1{,}2\times10^{-2}$; a 20 keV, $e^{-14{,}8}\approx3{,}8\times10^{-7}$.
:::

::: esercizio La colonna C [base]
Calcolate il fattore di tunnel, $e^{-\sqrt{493/E}}$, a 1 keV, a 6 keV e a 20 keV.
>>> soluzione
A 1 keV, $e^{-22{,}2}\approx2{,}3\times10^{-10}$; a 6 keV, $e^{-9{,}06}\approx1{,}2\times10^{-4}$; a 20 keV, $e^{-4{,}96}\approx7{,}0\times10^{-3}$.
:::

::: esercizio Il picco del carbonio [medio]
Con la formula $E_0=(E_G(kT)^2/4)^{1/3}$, calcolate il picco di Gamow per un protone e un nucleo di carbonio-12 nel nucleo del Sole, con $E_G=32{,}8$ MeV.
>>> soluzione
$E_0=(32\,800\times1{,}353^2/4)^{1/3}=(15\,010)^{1/3}\approx24{,}7$ keV.
:::

::: esercizio La somma che cresce [medio]
Se la somma della colonna D cresce del 65% per un aumento del 10% della temperatura, quale esponente $\nu$ descrive la crescita, nella forma $r\propto T^\nu$?
>>> soluzione
$1{,}1^\nu=1{,}65$, quindi $\nu=\ln1{,}65/\ln1{,}1\approx0{,}501/0{,}0953\approx5{,}3$.
:::

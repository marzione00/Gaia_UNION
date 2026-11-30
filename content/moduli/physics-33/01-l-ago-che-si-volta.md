---
id: m01
titolo: L'ago che si volta
sottotitolo: Capitolo di campo nella sala dei quadri elettrici del borgo, dove una bussola appoggiata accanto al cavo principale dei pannelli solari ruota ogni mattina all'accensione della linea, per capire come una corrente produce un campo magnetico, come la legge di Biot-Savart somma i contributi dei tratti di filo, perché il campo di un filo cala come l'inverso della distanza e quello di una spira, da lontano, come l'inverso del cubo
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: legge di Biot-Savart; campo di un filo e di una spira; campo di dipolo
fonti: Libro della galassia, capitolo «Correnti, dipoli e dinamo dei pianeti», paragrafi «Prima di cominciare», «Correnti che generano campi: la legge di Biot-Savart» e «Il campo di una spira»
---
## La bussola sul quadro {#quadro}

La sala dei quadri elettrici di {{colonia}} è una galleria bassa sotto il tetto dei pannelli solari, dove arrivano i cavi che portano al borgo la corrente continua prodotta di giorno. Rosalba Fumagalli, che cura gli impianti, vi accompagna Edoardo Caprioli un'ora prima dell'alba. Sul bancone, accanto al cavo principale, ha lasciato una bussola da escursione. L'ago punta verso il nord magnetico del pianeta. Quando la stella sorge e i pannelli cominciano a produrre, Rosalba chiude l'interruttore della linea: la corrente nel cavo sale in pochi minuti a qualche centinaio di ampere, e l'ago della bussola ruota lentamente di quasi novanta gradi, fino a disporsi di traverso rispetto al cavo. Se Rosalba sposta la bussola dall'altra parte del cavo, l'ago si gira nel verso opposto. Edoardo osserva che il cavo è fatto di rame e di plastica, senza un grammo di ferro, eppure fa ruotare l'ago. La corrente stessa produce un campo magnetico.

## Ørsted e i mesi del 1820 {#orsted}

Per secoli l'elettricità e il magnetismo erano sembrati fenomeni separati. Già nel 1600 il medico inglese William Gilbert, nel *De Magnete*, aveva sostenuto che la Terra è una grande calamita, ma nessuno sapeva legare le calamite alle cariche elettriche. Nell'aprile del 1820, a Copenaghen, Hans Christian Ørsted vide l'ago di una bussola deviare accanto a un filo percorso dalla corrente di una pila. La notizia corse per l'Europa, e nel giro di pochi mesi a Parigi Jean-Baptiste Biot, Félix Savart e André-Marie Ampère trasformarono l'osservazione in leggi quantitative. Rosalba fa notare a Edoardo che la stessa scena si ripete ogni mattina nella sala dei quadri, con un cavo molto più grosso del filo di Ørsted.

## La legge di Biot-Savart {#biot}

Biot e Savart misurarono il campo prodotto da fili di varie forme e trovarono una regola per i contributi dei singoli tratti. Un tratto di filo $d\vec s$, percorso dalla corrente $I$, produce in un punto a distanza $r$ il campo

$$d\vec B = \frac{\mu_0}{4\pi}\,\frac{I\,d\vec s\times\hat r}{r^2},$$

con $\hat r$ versore che va dal tratto al punto e $\mu_0 = 4\pi\times10^{-7}$ tesla per metro e per ampere, la permeabilità magnetica del vuoto. Il contributo cresce con la corrente, cala con il quadrato della distanza e, per la presenza del prodotto vettoriale, è perpendicolare sia al filo sia alla congiungente. Un tratto di filo, quindi, produce un campo che gira attorno al filo. Il campo totale si ottiene sommando i contributi di tutti i tratti, come si sommano i campi elettrici delle cariche di un corpo carico.

## Il campo di un filo {#filo}

Per un filo rettilineo molto lungo la somma si può fare una volta per tutte, e dà un risultato semplice:

$$B = \frac{\mu_0 I}{2\pi r},$$

con $r$ distanza dal filo. Le linee del campo sono circonferenze concentriche attorno al filo, e il verso si trova con la mano destra: con il pollice nel verso della corrente, le dita piegate indicano il verso del campo. Rosalba fa il conto per il cavo del quadro. Con 400 ampere, a 20 centimetri dal cavo il campo vale

$$B = \frac{4\pi\times10^{-7}\times400}{2\pi\times0{,}20}\ \text{T} = 4{,}0\times10^{-4}\ \text{T},$$

cioè 400 microtesla, circa otto volte il campo del pianeta nella sala, che vale circa 51 microtesla. L'ago della bussola, che segue la somma dei due campi, si allinea quasi del tutto con il campo del cavo. A due metri il campo del cavo scende a 40 microtesla, confrontabile con quello del pianeta, e la bussola ruota di poco meno di sessanta gradi.

## Le linee rese visibili {#linee}

Per mostrare a Edoardo la forma del campo, Rosalba infila un tratto del cavo attraverso un foglio di cartone tenuto orizzontale e vi sparge sopra un pizzico di limatura di ferro. Finché la linea è spenta, la limatura resta sparsa a caso. Quando la corrente sale, Rosalba picchietta il cartone con una matita, e i granelli si dispongono in anelli concentrici attorno al cavo: ogni granello si magnetizza e si allinea con il campo locale, come un piccolo ago. Gli anelli sono fitti vicino al cavo e si diradano allontanandosi, e oltre una ventina di centimetri la limatura torna disordinata, perché il campo del cavo non riesce più a vincere l'attrito dei granelli sul cartone. La figura che Ørsted non poteva vedere è lì, sul bancone.

## Un tratto finito {#tratto}

Edoardo nota che il cavo del quadro, nella sala, corre diritto soltanto per un metro, poi piega verso il soffitto. Rosalba gli mostra come la legge di Biot-Savart tratta un tratto finito. Per un segmento lungo $L$, visto dal suo punto medio a distanza $r$, la somma dei contributi dà

$$B = \frac{\mu_0 I L}{2\pi r\sqrt{L^2 + 4r^2}}.$$

Se il segmento è molto più lungo della distanza, la radice vale circa $L$ e si ritrova il filo infinito; se è molto più corto, si ritrova il contributo di un singolo tratto, $\mu_0 IL/(4\pi r^2)$. Per il metro di cavo del quadro, a 20 centimetri, il campo vale circa 371 microtesla, il 7 per cento meno del valore per un filo infinito. La formula del filo lungo, conclude Rosalba, è una buona stima finché la distanza resta piccola rispetto alla lunghezza del tratto diritto.

## Andata e ritorno {#ritorno}

Edoardo chiede perché le bussole del borgo non impazziscano vicino a tutti i cavi. Rosalba gli mostra un cavo bipolare, con i due conduttori di andata e di ritorno affiancati sotto la stessa guaina. Le correnti sono uguali e opposte, e i loro campi, a una distanza grande rispetto alla separazione $d$ fra i conduttori, quasi si annullano. Il campo che resta è la differenza fra due campi di verso opposto prodotti da fili a distanze appena diverse, e vale circa

$$B \approx \frac{\mu_0 I d}{2\pi r^2},$$

perché cala come l'inverso del quadrato della distanza. Con due conduttori distanti 2 centimetri e 400 ampere, a due metri restano circa 0,4 microtesla, cento volte meno che con un conduttore isolato. Il cavo del quadro, invece, ha il conduttore di ritorno in un'altra canalina, a più di un metro, ed è per questo che fa girare la bussola.

## Il campo di una spira {#spira}

Rosalba prende un filo di rame, lo piega in un anello di 5 centimetri di raggio e lo collega a un alimentatore. Nel centro di una spira circolare di raggio $R$ tutti i tratti del filo stanno alla stessa distanza e contribuiscono nello stesso verso, perpendicolare al piano della spira; la somma dà

$$B = \frac{\mu_0 I}{2R}.$$

Con 5 ampere il campo al centro vale circa 63 microtesla, abbastanza da far ruotare la bussola appoggiata nel mezzo dell'anello. Lungo l'asse della spira, a distanza $z$ dal centro, la legge di Biot-Savart dà

$$B(z) = \frac{\mu_0 I R^2}{2\,(R^2 + z^2)^{3/2}}.$$

Edoardo sposta la bussola lungo l'asse e la vede tornare al nord magnetico già a una ventina di centimetri. Lontano dalla spira, quando $z$ è molto maggiore di $R$, il campo diventa $\mu_0 I R^2/(2z^3)$ e cala come l'inverso del cubo della distanza, molto più in fretta del campo di un filo. Con $N$ spire avvolte una sull'altra, il campo si moltiplica per $N$.

## La spira come una calamita {#calamita}

Rosalba appende la spira a un filo sottile, in modo che possa ruotare, e fa passare la corrente. La spira si gira lentamente e si ferma con il suo asse lungo il campo del pianeta, come l'ago di una bussola. Lontano dalla spira, il suo campo ha la stessa forma di quello di una piccola calamita: linee che escono da una faccia e rientrano dall'altra. Una spira percorsa da corrente è un **dipolo magnetico**, e la sua intensità si misura con il momento magnetico, il prodotto della corrente per l'area, $\mu = IA$. Edoardo collega l'idea a quello che ha letto sulle calamite. Anche il campo di una calamita, dice Rosalba, nasce dagli elettroni degli atomi del materiale, dal loro moto e da una proprietà chiamata spin, che li rende minuscoli dipoli, e lo stesso vale, in grande, per il campo del pianeta, prodotto da correnti nel ferro fuso del suo nucleo.

## Riassunto {#riassunto}

Le correnti elettriche producono campi magnetici, come vide Ørsted nel 1820. Secondo la legge di Biot-Savart un tratto di filo $d\vec s$ con corrente $I$ contribuisce con $\mu_0 I\,d\vec s\times\hat r/(4\pi r^2)$, e il campo totale è la somma dei contributi. Un filo lungo produce un campo $\mu_0 I/(2\pi r)$, con linee circolari attorno al filo orientate con la mano destra. Due conduttori con correnti opposte, vicini, producono un campo che cala come $1/r^2$ e quasi si annulla. Una spira produce al centro $\mu_0 I/(2R)$ e, lontano, un campo che cala come $1/z^3$: è un dipolo magnetico, di momento $IA$, che in un campo si orienta come una bussola.

## Domande di controllo {#controllo}

::: esercizio Il filo di Ørsted [base]
Un filo percorso da 3,0 A passa a 2,0 cm da una bussola. Quale campo produce nella posizione dell'ago?
>>> soluzione
$B = \mu_0 I/(2\pi r) = 2\times10^{-7}\times3{,}0/0{,}020 = 3{,}0\times10^{-5}$ T, cioè 30 µT, simile al campo di un pianeta.
:::

::: esercizio L'angolo dell'ago [medio]
Il cavo da 400 A corre in direzione nord-sud sotto una bussola, a 2,0 m di distanza. La componente orizzontale del campo del pianeta vale 26 µT. Di quanto ruota l'ago?
>>> soluzione
Il campo del cavo vale $2\times10^{-7}\times400/2{,}0 = 4{,}0\times10^{-5}$ T, orizzontale e perpendicolare al cavo, quindi in direzione est-ovest. L'ago ruota di $\arctan(40/26) \approx 57°$.
:::

::: esercizio La spira da lontano [avanzato]
Calcola il campo sull'asse della spira di 5,0 cm di raggio, con 5,0 A, a 20 cm dal centro, con la formula esatta e con quella approssimata $\mu_0 IR^2/(2z^3)$. Di quanto differiscono?
>>> soluzione
Esatta: $4\pi\times10^{-7}\times5{,}0\times0{,}0025/[2\times(0{,}0025 + 0{,}040)^{3/2}] \approx 1{,}57\times10^{-8}/(2\times8{,}76\times10^{-3}) \approx 0{,}90$ µT. Approssimata: $1{,}57\times10^{-8}/(2\times8{,}0\times10^{-3}) \approx 0{,}98$ µT, circa il 9 per cento in più.
:::

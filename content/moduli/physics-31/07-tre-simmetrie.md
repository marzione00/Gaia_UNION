---
id: m07
titolo: Tre simmetrie
sottotitolo: Dimostrazione scritta su un quaderno appoggiato al monolite di Ulrin, per ricavare con la legge di Gauss e con tre superfici scelte bene il campo di un filo carico, di un piano carico e di una sfera, piena o cava, e per capire perché il campo appena fuori da un conduttore vale la densità di carica divisa per epsilon zero e perché il campo decresce più lentamente quanto più la sorgente è estesa
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: campo di filo, piano e sfera; legge di Gauss; conduttori e gabbia di Faraday; potere delle punte
fonti: Libro della galassia, capitolo «Legge di Gauss: gusci, pianeti e condensatori», paragrafi «Conduttori carichi» e «Simmetrie: filo, piano e sfera»
---
## Il quaderno sul monolite {#quaderno}

Il monolite di Ulrin è un pilastro di roccia grigia che si alza isolato sulla pianura, a qualche ora da {{colonia}}, e chi attraversa la pianura lo usa come punto di riferimento. Lucía Ibarra e Viola Sartirana vi si fermano all'ombra durante una misura del campo elettrico, e Lucía apre il quaderno. Le propone di ricavare tre risultati che i fisici usano continuamente, con un solo strumento: la legge di Gauss e la simmetria.

## La ricetta {#ricetta}

La legge di Gauss vale per qualunque superficie chiusa, ma per ricavare il campo serve una superficie in cui il campo sia costante, o almeno nullo in alcune parti, così che il flusso diventi un semplice prodotto. La simmetria della distribuzione di carica dice in quale direzione punta il campo e da che cosa può dipendere; la superficie gaussiana si sceglie di conseguenza. La ricetta ha tre passi: usare la simmetria per fissare la direzione del campo, scegliere una superficie che la rispetti, uguagliare il flusso alla carica racchiusa divisa per $\varepsilon_0$.

## Il filo {#filo}

Si consideri un filo rettilineo molto lungo, con una carica $\lambda$ per unità di lunghezza. Il filo è uguale a sé stesso se lo si ruota attorno al suo asse o lo si fa scorrere lungo di esso: il campo deve essere radiale, perpendicolare al filo, e dipendere soltanto dalla distanza $r$. La superficie adatta è un cilindro coassiale di raggio $r$ e lunghezza $h$. Sulle due basi il campo è parallelo alla superficie e il flusso è nullo; sulla superficie laterale il campo è perpendicolare e costante, e il flusso vale $E \cdot 2\pi rh$. La carica racchiusa è $\lambda h$, e

$$E \cdot 2\pi r h = \frac{\lambda h}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{\lambda}{2\pi\varepsilon_0 r}.$$

Il campo decresce come $1/r$, più lentamente di quello di una carica puntiforme. Viola nota che la lunghezza $h$ scompare: un cilindro più lungo racchiude più carica e ha più superficie nella stessa proporzione.

## Il piano {#piano}

Per un piano infinito con densità di carica $\sigma$ la simmetria impone un campo perpendicolare al piano, uguale in modulo alle stesse distanze sui due lati e diretto in versi opposti. La superficie adatta è un cilindro che attraversa il piano, con le basi di area $A$ parallele a esso. Sulla superficie laterale il campo è parallelo e il flusso nullo; ciascuna base contribuisce con $EA$. La carica racchiusa è $\sigma A$, e

$$2EA = \frac{\sigma A}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{\sigma}{2\varepsilon_0}.$$

Il campo non dipende dalla distanza dal piano. Due piani paralleli con densità $+\sigma$ e $-\sigma$ sommano i loro campi fra loro e li annullano all'esterno: fra le armature di un condensatore piano il campo vale $\sigma/\varepsilon_0$, e fuori è nullo.

## La sfera {#sfera}

Per una sfera di raggio $R$ con carica totale $Q$ distribuita con simmetria sferica, la superficie adatta è una sfera concentrica di raggio $r$, su cui il campo è radiale e costante. All'esterno, per $r \ge R$, la superficie racchiude tutta la carica, e il campo è quello di una carica puntiforme nel centro, $Q/(4\pi\varepsilon_0 r^2)$. All'interno il risultato dipende da come è fatta la sfera. Se la sfera è isolante e carica uniformemente, la carica racchiusa vale $Qr^3/R^3$, e

$$E(r) = \frac{Q}{4\pi\varepsilon_0 R^3}\,r \qquad (r < R):$$

il campo cresce linearmente dal centro, dove è nullo, fino alla superficie. Se la sfera è un conduttore, o un guscio sottile, la carica sta tutta sulla superficie, la sfera gaussiana interna non racchiude nulla, e il campo interno è nullo. Viola riconosce le due curve: sono le stesse della gravità dentro un pianeta uniforme e dentro un guscio.

## Il campo sopra un conduttore {#conduttore}

Lucía aggiunge un quarto caso, il più utile in pratica. Dentro un conduttore in equilibrio il campo è nullo, perché altrimenti le cariche libere si muoverebbero; appena fuori il campo è perpendicolare alla superficie, perché una componente parallela le farebbe scorrere. Un piccolo cilindro con una base dentro il metallo e una appena fuori, parallele alla superficie, ha flusso soltanto attraverso la base esterna, $EA$, e racchiude la carica $\sigma A$ della superficie. Quindi

$$E = \frac{\sigma}{\varepsilon_0}$$

appena fuori da qualunque conduttore, qualunque sia la sua forma. Il doppio del piano isolato, perché tutte le linee escono da una parte sola. Nelle punte di un conduttore la carica si addensa, e il campo cresce: sopra una punta sottile il campo può superare la soglia a cui l'aria si ionizza, e la punta perde carica nell'aria con una debole luminescenza.

## Il cavo con la calza {#coassiale}

Lucía mostra a Viola un'applicazione del ragionamento del filo che Viola usa ogni giorno senza saperlo. Un cavo coassiale, come quello che collega le antenne della stazione agli strumenti, è fatto di un filo centrale e di una calza metallica cilindrica che lo avvolge, separati da un isolante. Se il filo porta una carica $\lambda$ per metro e la calza una carica $-\lambda$, un cilindro gaussiano di raggio intermedio racchiude la carica del filo e dà il campo $\lambda/(2\pi\varepsilon_0 r)$; un cilindro di raggio maggiore della calza racchiude carica totale nulla, e fuori dal cavo il campo è nullo. Tutto il campo resta chiuso nell'isolante fra il filo e la calza. Per la stessa ragione, i campi esterni restano fuori dal cavo: la calza è una gabbia di Faraday allungata, e i segnali deboli delle antenne arrivano agli strumenti senza raccogliere i disturbi della stazione. La capacità di un tratto di cavo, che si ricava dallo stesso campo, vale qualche decina di picofarad per metro.

## La regola delle dimensioni {#dimensioni}

Viola mette in fila i tre risultati. Un punto, che ha zero dimensioni, dà un campo che cala come $1/r^2$; un filo, con una dimensione, come $1/r$; un piano, con due, un campo costante. In uno spazio a tre dimensioni il campo di una sorgente estesa in $n$ dimensioni cala come $1/r^{2-n}$: le linee che escono dalla sorgente si allargano nelle dimensioni che restano libere, due per un punto, una per un filo, nessuna per un piano. È la stessa geometria che fa calare come l'inverso del quadrato la luce di una lampadina e come l'inverso della distanza quella di un lungo tubo luminoso.

## Riassunto {#riassunto}

La legge di Gauss, con una superficie scelta secondo la simmetria, dà in poche righe il campo di distribuzioni estese. Per un filo con densità $\lambda$, un cilindro coassiale dà $E = \lambda/(2\pi\varepsilon_0 r)$. Per un piano con densità $\sigma$, un cilindro che lo attraversa dà $E = \sigma/(2\varepsilon_0)$, indipendente dalla distanza, e due piani opposti danno $\sigma/\varepsilon_0$ fra di loro e zero fuori. Per una sfera il campo esterno è quello di una carica puntiforme; dentro una sfera isolante uniforme cresce linearmente, dentro un conduttore o un guscio è nullo. Appena fuori da un conduttore il campo vale $\sigma/\varepsilon_0$ e cresce sulle punte. Il campo di una sorgente estesa in $n$ dimensioni cala come $1/r^{2-n}$.

## Domande di controllo {#controllo}

::: esercizio Il filo dell'antenna [base]
Un filo lungo porta una carica di 5,0 nC per metro. Quanto vale il campo a 10 cm dal filo?
>>> soluzione
$E = \lambda/(2\pi\varepsilon_0 r) = 5{,}0 \times 10^{-9}/(2\pi \times 8{,}854 \times 10^{-12} \times 0{,}10) \approx 900$ V/m.
:::

::: esercizio Il piano carico [medio]
Un foglio di plastica molto grande porta una densità di carica di 2,0 µC/m². Quanto vale il campo a 1 cm e a 10 cm dal foglio?
>>> soluzione
In entrambi i punti $E = \sigma/(2\varepsilon_0) = 2{,}0 \times 10^{-6}/(2 \times 8{,}854 \times 10^{-12}) \approx 1{,}1 \times 10^{5}$ V/m, finché il foglio appare infinito rispetto alla distanza.
:::

::: esercizio La sfera isolante [avanzato]
Una sfera isolante di 10 cm di raggio porta una carica uniforme di 4,0 nC. Quanto vale il campo a 5 cm e a 20 cm dal centro?
>>> soluzione
A 5 cm $E = Qr/(4\pi\varepsilon_0R^3) = 8{,}99 \times 10^{9} \times 4{,}0 \times 10^{-9} \times 0{,}05/10^{-3} \approx 1{,}8 \times 10^{3}$ V/m; a 20 cm $E = 8{,}99 \times 10^{9} \times 4{,}0 \times 10^{-9}/0{,}04 \approx 900$ V/m.
:::

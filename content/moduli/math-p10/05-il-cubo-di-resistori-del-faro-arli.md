---
id: m05
titolo: Il cubo di resistori del faro Arli
sottotitolo: Laboratorio con dodici resistori recuperati dalle schede del vecchio faro, montati sugli spigoli di un cubo, e con una passeggiata casuale giocata con un dado sugli stessi vertici; le resistenze fra vertici opposti e vicini, i potenziali misurati con un generatore, la probabilità di arrivo e il numero medio di passi confrontati con le frequenze osservate
tipo: laboratorio
livello: applica
minuti: 50
luogo: sito:faro
concetti: passeggiata casuale e probabilità di arrivo; tempo medio di arresto; potenziali fissati al bordo e resistenza efficace; grafo pesato e matrice laplaciana
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Potenziali fissati al bordo» e «La passeggiata che sceglie un vicino»; P. G. Doyle, J. L. Snell, Random Walks and Electric Networks, Mathematical Association of America, 1984; le misure e le frequenze della classe sono di fantasia
---
## Le schede del vecchio faro {#faro}

Il faro Arli guidava verso il sito della colonia {{colonia}} le navi della prima spedizione. Quando la colonia ha acceso un faro proprio, quello vecchio è stato lasciato a sé stesso, e oggi la torre è a terra, a circa 2,4 chilometri dalla base; un segnale radio impiega otto microsecondi a coprire quella distanza. Nelle sue scatole elettroniche, però, molti componenti sono ancora integri. Valdemaro Ugolini vi ha portato la classe di Rosalinda Sanfelice con un compito preciso: recuperare dodici resistori dello stesso valore nominale, 100 ohm, e usarli per costruire una rete di cui si conosce la risposta. La rete scelta è un cubo, con un resistore su ogni spigolo e i vertici saldati a otto morsetti.

Il laboratorio ha due parti. Nella prima si misurano resistenze e potenziali del cubo; nella seconda si gioca, sul disegno dello stesso cubo, una passeggiata casuale con un dado. Le due parti, che sembrano lontane, sono governate dalle stesse equazioni, e lo scopo è vederlo con i propri numeri.

## Prima misura: i resistori singoli {#resistori}

Ogni gruppo misura i dodici resistori con un multimetro. I valori trovati vanno da 98,6 a 101,2 ohm, con una media di 99,9 ohm: i componenti hanno una tolleranza dichiarata dell'uno per cento, e qualcuno l'ha superata di poco dopo trent'anni sotto la polvere. Corradino Scarpellini propone di scartare i due resistori più lontani dal valore nominale, ma Valdemaro preferisce tenerli e annotare i valori: serviranno a stimare quanto l'imperfezione dei componenti sposti il risultato finale.

## Seconda misura: vertici opposti {#opposti}

Si chiama $A$ un vertice del cubo e $B$ il vertice opposto. Prima di misurare, la classe calcola la resistenza attesa. Il ragionamento usa la simmetria. Con $A$ a 1 volt e $B$ a 0 volt, i tre vertici vicini ad $A$ sono scambiati fra loro da una rotazione del cubo intorno alla diagonale $AB$, quindi hanno lo stesso potenziale $x$; lo stesso vale per i tre vertici vicini a $B$, con potenziale $y$. Ogni vertice del primo gruppo ha un vicino in $A$ e due vicini nel secondo gruppo; ogni vertice del secondo gruppo ha due vicini nel primo gruppo e uno in $B$. La media dei vicini dà
$$x=\frac{1+2y}{3},\qquad y=\frac{2x+0}{3},$$
da cui $x=3/5$ e $y=2/5$, in volt. Dal vertice $A$ escono tre correnti uguali, ciascuna pari a $(1-3/5)/R$, con $R=100$ ohm; il totale è $6/(5R)$, e la resistenza fra vertici opposti vale
$$R^{\mathrm{eff}}_{AB}=\frac56R\approx83{,}3\ \Omega.$$
Il multimetro segna 83,1 ohm. Lo scarto è di due decimi di ohm, compatibile con la dispersione dei valori dei singoli resistori.

Con il generatore regolato a 1 volt fra $A$ e $B$, la classe misura poi i potenziali degli altri sei vertici. I tre vicini di $A$ danno 0,601, 0,597 e 0,604 volt; i tre vicini di $B$ danno 0,399, 0,402 e 0,396 volt. La previsione di 0,6 e 0,4 volt è confermata entro mezzo centesimo, e la piccola asimmetria rispecchia quella dei componenti.

## Terza misura: vertici vicini {#vicini}

Per due vertici collegati da uno spigolo la simmetria è meno ricca, e il calcolo diretto richiede qualche equazione in più. Valdemaro mostra una scorciatoia. In una rete di $n$ vertici, la somma, su tutti gli archi, della resistenza efficace fra i due estremi divisa per la resistenza dell'arco vale sempre $n-1$. Il cubo ha 8 vertici e 12 spigoli tutti equivalenti, quindi ogni spigolo contribuisce con lo stesso valore, e la resistenza fra vertici vicini vale
$$R^{\mathrm{eff}}=\frac{n-1}{12}R=\frac{7}{12}R\approx58{,}3\ \Omega.$$
Il multimetro segna 58,2 ohm. La classe misura anche la resistenza fra due vertici opposti di una faccia, per la quale il calcolo dà $\frac34R=75$ ohm, e trova 74,9 ohm. Corradino nota che la resistenza cresce con la distanza fra i vertici, da 58 a 75 a 83 ohm, ma molto più lentamente della distanza: i percorsi disponibili si moltiplicano.

## La passeggiata con il dado {#passeggiata}

La seconda parte si svolge su un foglio con il disegno del cubo. Una pedina parte da un vertice e, a ogni passo, si sposta su uno dei tre vertici vicini, scelto con un dado: le facce 1 e 2 indicano il primo vicino, 3 e 4 il secondo, 5 e 6 il terzo. Poiché tutti gli spigoli hanno la stessa conduttanza, ogni vicino ha probabilità un terzo, proprio come richiede la regola della passeggiata pesata, in cui la probabilità di passare da $i$ a $j$ è $c_{ij}/d_i$. La passeggiata si ferma quando la pedina raggiunge $A$ oppure $B$.

La prima domanda è la probabilità di arrivare in $A$ prima che in $B$, partendo da un vicino di $A$. Chiamiamo $h_1$ questa probabilità e $h_2$ quella che parte da un vicino di $B$. Condizionando sul primo passo, $h_1=\frac13\cdot1+\frac23h_2$ e $h_2=\frac23h_1+\frac13\cdot0$. Sono le stesse equazioni dei potenziali, e danno $h_1=3/5$, $h_2=2/5$. La probabilità di arrivo coincide numericamente con il potenziale misurato dal voltmetro, anche se è un numero puro e il potenziale si misura in volt.

La seconda domanda è il numero medio di passi prima dell'arresto. Se $t_1$ e $t_2$ sono i valori medi partendo da un vicino di $A$ e da un vicino di $B$, il primo passo costa uno e porta in un vertice da cui il numero medio di passi è quello di partenza di quel vertice: $t_1=1+\frac23t_2$ e $t_2=1+\frac23t_1$, perché i passi verso $A$ o verso $B$ chiudono la partita. Ne seguono $t_1=t_2=3$.

## Le frequenze della classe {#frequenze}

I quattro gruppi giocano in tutto 200 passeggiate partendo da un vicino di $A$. La pedina arriva in $A$ per prima in 117 casi, con una frequenza di 0,585, contro 0,6 previsti. Il numero di arrivi in $A$ su 200 prove indipendenti ha una deviazione standard di $\sqrt{200\cdot0{,}6\cdot0{,}4}\approx6{,}9$; lo scarto di tre arrivi rispetto ai 120 attesi è meno di mezza deviazione standard, e la classe conclude che le frequenze sono compatibili con la previsione. Il numero medio di passi osservato è 3,08, vicino a 3.

L'ultima prova riguarda la passeggiata che parte da $A$ e si ferma soltanto in $B$. Con le stesse idee si trova che il numero medio di passi è 10 partendo da $A$, 9 da un vicino di $A$ e 7 da un vicino di $B$. Valdemaro fa notare una relazione che va oltre la coincidenza. Il tempo medio per andare da $A$ a $B$ e tornare è 20, e il prodotto fra il doppio del numero di spigoli e la resistenza efficace fra $A$ e $B$, misurata in unità di $R$, vale $2\cdot12\cdot\frac56=20$. È un teorema generale sulle reti con conduttanze uguali, e collega il tempo della passeggiata alla resistenza elettrica. Su 40 passeggiate da $A$ a $B$ la classe trova una media di 10,4 passi.

## Che cosa resta del laboratorio {#bilancio}

Rosalinda chiede alla classe che cosa abbia dimostrato il laboratorio, e la discussione separa due affermazioni. La prima è matematica: le probabilità di arrivo della passeggiata soddisfano le stesse equazioni dei potenziali, e quindi hanno gli stessi valori. La seconda sarebbe fisica, e la prima da sola non basta a sostenerla. Gli elettroni nei resistori si muovono in modo molto diverso da una pedina su un foglio, e la coincidenza delle equazioni riguarda le grandezze medie, in regime stazionario. Un segnale chiaro della differenza viene dalle unità di misura. Se i resistori fossero tutti da 50 ohm, i potenziali e le probabilità di arrivo resterebbero gli stessi, mentre la resistenza efficace e le correnti cambierebbero. La passeggiata conserva i rapporti fra le conduttanze; il circuito ne conserva anche la scala.

## Per rielaborare le misure {#esercizi}

::: esercizio Il cubo con resistori da 220 ohm [base]
Se i dodici spigoli del cubo avessero resistori da 220 ohm, quali sarebbero le resistenze fra vertici opposti, fra vertici vicini e fra vertici opposti di una faccia? Cambierebbero le probabilità di arrivo della passeggiata?
>>> soluzione
Le resistenze sono proporzionali a $R$: $\frac56\cdot220\approx183$ ohm, $\frac7{12}\cdot220\approx128$ ohm e $\frac34\cdot220=165$ ohm. Le probabilità di arrivo dipendono soltanto dai rapporti fra le conduttanze, che restano tutti uguali: restano $3/5$ e $2/5$.
:::

::: esercizio La passeggiata che parte da A [medio]
Verifica che i tempi medi di arrivo in $B$ siano 10, 9 e 7 partendo rispettivamente da $A$, da un vicino di $A$ e da un vicino di $B$.
>>> soluzione
Con $T_0$, $T_1$, $T_2$ per le tre posizioni, il primo passo dà $T_0=1+T_1$, $T_1=1+\frac13T_0+\frac23T_2$, $T_2=1+\frac23T_1$. Sostituendo i valori: $1+9=10$; $1+\frac{10}3+\frac{14}3=1+8=9$; $1+6=7$. Le tre equazioni sono soddisfatte.
:::

::: esercizio Una classe più piccola [medio]
Un'altra classe gioca 50 passeggiate partendo da un vicino di $A$ e trova 24 arrivi in $A$. Il risultato è compatibile con la probabilità $3/5$?
>>> soluzione
Gli arrivi attesi sono 30, con deviazione standard $\sqrt{50\cdot0{,}6\cdot0{,}4}\approx3{,}5$. Lo scarto di 6 arrivi è circa 1,7 deviazioni standard: un valore insolito ma possibile, che in circa una prova su dieci si verifica per puro caso. Il risultato non contraddice la previsione, e conviene ripetere l'esperimento.
:::

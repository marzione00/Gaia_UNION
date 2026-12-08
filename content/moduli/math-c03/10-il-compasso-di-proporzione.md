---
id: m10
titolo: Il compasso di proporzione
sottotitolo: Fra le rovine del Pharus Tone un topografo usa la copia di uno strumento di Galileo, due aste incernierate con scale divise secondo le radici quadrate, per ingrandire una pianta, estrarre radici e trovare medie proporzionali senza fare un solo calcolo
tipo: strumento
livello: applica
minuti: 30
luogo: sito:faro
concetti: leggi di scala; radice quadrata e radice n-esima; potenze con esponente razionale; stima e confronto di radicali
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafi «Stima e confronto di radicali» e «Potenze con esponente razionale»; Galileo Galilei, Le operazioni del compasso geometrico et militare, Padova 1606; Museo Galileo, Firenze, scheda del compasso geometrico e militare
c-us: 1400/299792458*1e6
---
## Le rovine del faro {#faro}

Il Pharus Tone guidava le navi della prima spedizione verso il sito della colonia. È crollato vent'anni fa, quando {{colonia}} ha acceso il proprio faro e nessuno lo ha più riparato. Le onde radio percorrono i 1,4 chilometri fra il faro e la base in circa {{us|1}} microsecondi, e per anni quel ritardo è stato il primo numero che gli allievi della colonia calcolavano.

Tiziano Ravizza deve preparare la pianta delle rovine per l'archivio. Ha un rilievo laser, preciso al centimetro, ma porta con sé anche uno strumento di ottone fabbricato nell'officina della colonia, copia di un oggetto del Seicento: due aste lunghe una trentina di centimetri, unite da una cerniera, con scale incise lungo ciascuna asta. È il compasso geometrico e militare di Galileo Galilei, e Tiziano lo usa per mostrare a Nora Buscaglia che le radici si possono calcolare anche con un righello.

## La storia dello strumento {#storia}

Galileo mise a punto il compasso a Padova negli ultimi anni del Cinquecento, mentre insegnava matematica all'università. Dal 1599 un artigiano, Marc'Antonio Mazzoleni, abitava in casa sua e ne costruiva gli esemplari. Nel 1606 Galileo stampò il manuale, Le operazioni del compasso geometrico et militare, in sessanta copie, vendute privatamente insieme agli strumenti. Il compasso serviva a risolvere senza calcoli scritti i problemi pratici di chi progettava fortificazioni, puntava cannoni o divideva terreni.

## Il principio: triangoli simili {#principio}

Le due aste partono dalla cerniera e si possono aprire a piacere. Due punti che stanno alla stessa distanza dalla cerniera, uno su ogni asta, formano con la cerniera un triangolo isoscele; aprendo le aste di un certo angolo, tutti questi triangoli hanno lo stesso angolo al vertice e sono quindi simili. La distanza fra i due punti, misurata con un compasso a punte, è proporzionale alla loro distanza dalla cerniera. Se i punti segnati con il numero $n$ stanno a distanza $s(n)$ dalla cerniera, e se l'apertura è stata regolata in modo che fra i due punti $n$ ci sia una distanza $L$, fra i due punti $m$ la distanza vale
$$L\cdot\frac{s(m)}{s(n)}.$$
Tutto dipende da come sono incise le scale. Su una coppia di linee, che Galileo chiama aritmetiche, i punti sono equidistanti, $s(n)$ è proporzionale a $n$, e lo strumento esegue la regola del tre. Su un'altra coppia, le linee geometriche, il punto segnato con $n$ dista dalla cerniera una lunghezza proporzionale a $\sqrt n$, da 1 fino a 50. Su una terza coppia, le linee stereometriche, le distanze sono proporzionali alle radici cubiche.

## Prima operazione: ingrandire una pianta {#pianta}

La base del faro era un quadrato di cemento, e sulla vecchia pianta della spedizione è disegnata con un lato di 4 cm. Tiziano vuole un disegno nuovo nel quale la base occupi un'area tre volte maggiore, per poterci scrivere le annotazioni. Raddoppiare o triplicare il lato sarebbe sbagliato, perché l'area cresce con il quadrato delle lunghezze: il nuovo lato deve essere $4\sqrt3\approx6{,}93$ cm.

Con il compasso l'operazione richiede pochi secondi. Tiziano prende con il compasso a punte il lato di 4 cm e apre le aste finché le punte cadono sui due punti 10 delle linee geometriche. Poi, senza toccare l'apertura, misura la distanza fra i due punti 30, e la riporta sul foglio: è il lato del quadrato di area tripla, perché il rapporto fra le distanze vale $\sqrt{30}/\sqrt{10}=\sqrt3$. La scelta di 10 e 30 è arbitraria, conta soltanto il rapporto; si potevano usare 5 e 15, oppure 12 e 36. Allo stesso modo si dimezza un'area, passando dai punti 40 ai punti 20, o si trova il lato di un quadrato equivalente alla somma di due quadrati.

## Seconda operazione: estrarre una radice {#radice}

Nel manuale di Galileo un'operazione è dedicata all'estrazione della radice quadrata. Tiziano la ripete così. Sceglie un numero quadrato perfetto presente sulla scala, per esempio 16, e regola l'apertura in modo che fra i due punti 16 ci siano 4 unità di una scala lineare, per esempio 4 cm. Ora la distanza fra i punti $n$ vale
$$4\ \text{cm}\cdot\sqrt{\frac n{16}}=\sqrt n\ \text{cm}.$$
Fra i punti 40 Nora misura 6,3 cm, e $\sqrt{40}\approx6{,}32$. La precisione è quella del disegno, circa un millimetro, cioè due cifre significative o poco più. Per numeri maggiori di 50 si divide prima per un quadrato noto: $\sqrt{450}=\sqrt{9\cdot50}=3\sqrt{50}$, e si moltiplica la lettura per 3.

## Terza operazione: la media proporzionale {#media}

Un terreno rettangolare accanto alle rovine misura 9 m per 25 m, e Tiziano vuole sapere il lato del quadrato con la stessa area. Il lato è la media proporzionale fra i due lati, $\sqrt{9\cdot25}=15$ m. Con il compasso la si trova in due gesti. Si prende con le punte il segmento che rappresenta il lato di 9 m nella scala del disegno e si aprono le aste finché quel segmento cade fra i due punti 9 delle linee geometriche. La distanza fra i punti 25 vale allora $9\cdot\sqrt{25/9}=15$ unità del disegno, cioè proprio $\sqrt{9\cdot25}$: lo strumento ha moltiplicato i due numeri ed estratto la radice nello stesso momento. Galileo descrive nel manuale anche la costruzione di due medie proporzionali fra due segmenti, il problema che richiede le radici cubiche, usando le linee stereometriche.

## Che cosa insegna uno strumento antico {#bilancio}

Il rilievo laser di Tiziano dà le lunghezze con molte più cifre. Il compasso, però, rende visibile una legge che il laser nasconde: le lunghezze stanno fra loro come le radici delle aree, e incidere una scala secondo $\sqrt n$ significa costruire una piccola macchina che applica quella legge. Galileo chiamava il suo libro, nella dedica, quasi uno scherzo matematico, ma lo strumento ebbe successo proprio perché trasformava le radici, temute da molti, in un'operazione con le punte di un compasso.

Prima di lasciare il faro, Nora usa le linee geometriche per un controllo all'indietro: misura il lato del quadrato disegnato, lo riporta fra i punti 30 e legge fra i punti 10 il lato originale. Il ritorno al punto di partenza conferma che l'operazione è stata eseguita bene.

## Domande di controllo {#controllo}

::: esercizio Un'area cinque volte più grande [medio]
Con le linee geometriche vuoi disegnare un quadrato di area cinque volte quella di un quadrato di lato 3 cm. Fra quali punti puoi regolare l'apertura e fra quali leggere il risultato? Quanto deve risultare il nuovo lato?
>>> soluzione
Si può regolare l'apertura fra i punti 8 e leggere fra i punti 40, oppure fra 10 e 50: conta soltanto il rapporto 5. Il nuovo lato vale $3\sqrt5\approx6{,}7$ cm. Chi risponde 15 cm moltiplica il lato per 5 e ottiene un'area venticinque volte maggiore.
:::

::: esercizio La radice di 75 [medio]
Il compasso arriva fino a 50. Come puoi usarlo per stimare $\sqrt{75}$? Che valore ti aspetti?
>>> soluzione
Si scompone $75=25\cdot3$, quindi $\sqrt{75}=5\sqrt3$: si legge $\sqrt3$ sulla scala tarata come nel testo e si moltiplica per 5, ottenendo circa 8,66. Il trucco funziona con qualunque numero oltre la scala, purché si trovi un quadrato perfetto che lo divida.
:::

::: esercizio Lunghezze e volumi [medio]
Per ingrandire di otto volte il volume di un serbatoio, mantenendone la forma, quali linee del compasso servono? Di quanto crescono le lunghezze, e che cosa si otterrebbe usando per errore le linee geometriche?
>>> soluzione
Se la forma resta la stessa, il volume cresce come il cubo delle lunghezze. Per un volume otto volte maggiore le lunghezze devono crescere di $\sqrt[3]8=2$, quindi serve una scala incisa secondo le radici cubiche. Con le linee geometriche si otterrebbe un fattore $\sqrt8\approx2{,}83$, adatto a moltiplicare per otto un'area.
:::

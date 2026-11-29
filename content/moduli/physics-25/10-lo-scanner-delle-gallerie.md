---
id: m10
titolo: Lo scanner delle gallerie
sottotitolo: Strumento descritto nella miniera di Sepa, dove uno scanner laser misura le gallerie scavate nel permafrost contando il tempo che i suoi impulsi impiegano ad andare e tornare, per capire come un laser produce la sua luce con l'emissione stimolata e l'inversione di popolazione, perché il fascio è così stretto e monocromatico e perché lo strumento lavora a una lunghezza d'onda che l'occhio non vede
tipo: strumento
livello: applica
minuti: 35
luogo: sito:miniera
concetti: spettri atomici e livelli d'energia; energia e quantità di moto del fotone; bande nei solidi e tecnologie quantistiche
fonti: Libro della galassia, capitolo «Fotoni ed energia quantizzata», paragrafo «Tre dimensioni, momento angolare e atomi», sezione «Transizioni e regole di selezione», e paragrafo «Molecole, solidi, tecnologie e limite classico», sezione «Applicazioni della meccanica ondulatoria»
c-kt: 8.617e-5*T
c-ex: 1.17/(8.617e-5*T)
---
## Lo scanner {#scanner}

La miniera di Sepa estrae ghiaccio d'acqua e sali dal sottosuolo gelato a qualche chilometro da {{colonia}}. Le sue gallerie si deformano lentamente, perché il permafrost scorre sotto il proprio peso come un ghiacciaio, e ogni mese la squadra di Hye-jin Yoon le misura con uno scanner laser. Lo strumento è un cilindro montato su un treppiede: una testa rotante lancia impulsi di luce infrarossa in tutte le direzioni, centinaia di migliaia al secondo, e per ciascuno misura la distanza della parete che lo ha riflesso. In pochi minuti produce una nuvola di milioni di punti che riproduce la galleria con una precisione di qualche millimetro. Confrontando le nuvole di mesi diversi, Hye-jin vede di quanto si è abbassata la volta e dove le pareti si stanno chiudendo.

## Il tempo di volo {#volo}

Per ogni impulso lo scanner misura il tempo $\Delta t$ fra la partenza e il ritorno della luce riflessa. La luce percorre la distanza due volte, e quindi

$$d = \frac{c\,\Delta t}{2}.$$

Una parete a 15 metri rimanda l'impulso dopo cento nanosecondi. Un errore di un nanosecondo sul tempo corrisponde a quindici centimetri sulla distanza, e per arrivare al millimetro lo strumento deve misurare intervalli di pochi picosecondi. Ci riesce analizzando la forma dell'impulso di ritorno e facendo la media su molti impulsi, oppure, in altri modelli, confrontando la fase di un fascio modulato con quella del fascio di ritorno.

## Tre modi d'interagire con la luce {#interazioni}

Un atomo con due livelli d'energia, separati da $\Delta E$, può interagire con la luce in tre modi. Nell'assorbimento un fotone di energia $\Delta E$ porta l'atomo dal livello basso a quello alto. Nell'emissione spontanea l'atomo eccitato torna giù da solo, dopo un tempo casuale, ed emette un fotone in una direzione qualsiasi. Nell'emissione stimolata, prevista da Einstein nel 1917, un fotone di energia $\Delta E$ che passa vicino all'atomo eccitato lo induce a scendere e a emettere un secondo fotone identico al primo, con la stessa frequenza, la stessa direzione e la stessa fase.

L'emissione stimolata è il cuore del laser, il cui nome è la sigla inglese di amplificazione della luce mediante emissione stimolata di radiazione: un fotone ne produce due, due ne producono quattro, e la luce cresce come una valanga mantenendo un'unica frequenza e un'unica direzione.

## L'inversione di popolazione {#inversione}

La valanga parte soltanto se gli atomi nel livello alto sono più numerosi di quelli nel livello basso, perché altrimenti i fotoni vengono assorbiti più spesso di quanto stimolino emissioni. All'equilibrio termico accade il contrario. Il rapporto fra le popolazioni dei due livelli è dato dal fattore di Boltzmann,

$$\frac{N_2}{N_1} = e^{-\Delta E/kT}.$$

Alla temperatura media del pianeta $kT$ vale circa {{kt|4}} eV. Per la transizione da 1,17 eV dei laser al neodimio l'esponente è circa {{ex|0}}, e il rapporto è dell'ordine di $10^{-26}$: in pratica nessun atomo sta nel livello alto. Per ottenere più atomi in alto che in basso, la situazione chiamata inversione di popolazione, bisogna pompare energia nel materiale dall'esterno, con lampade, con altri laser o con una corrente elettrica.

## I quattro livelli {#livelli}

Con due soli livelli l'inversione è impossibile: la luce di pompaggio, quando le popolazioni si eguagliano, viene emessa per stimolazione quanto viene assorbita. I laser usano materiali con più livelli. Nel cristallo di granato drogato con neodimio, molto usato negli strumenti di misura, la luce di pompaggio a circa 808 nanometri porta gli ioni a un livello alto, da cui scendono rapidamente, senza emettere luce, a un livello intermedio che vive a lungo. La transizione laser porta da questo livello a un quarto livello, poco sopra lo stato fondamentale, che si svuota subito. Il livello d'arrivo è quindi quasi sempre vuoto, e basta una piccola popolazione nel livello intermedio per avere l'inversione. Il fotone emesso ha una lunghezza d'onda di 1064 nanometri, nell'infrarosso.

Lo scanner della miniera usa invece un diodo laser, una giunzione di semiconduttori in cui la corrente porta elettroni nella banda di conduzione e lacune nella banda di valenza della stessa regione sottile: l'inversione si realizza fra due bande invece che fra due livelli atomici.

## La cavità {#cavita}

Il materiale amplificatore sta fra due specchi, uno dei quali lascia uscire una piccola frazione della luce. I fotoni che viaggiano lungo l'asse rimbalzano avanti e indietro, attraversano il materiale molte volte e vengono amplificati a ogni passaggio; quelli che partono in altre direzioni escono dai lati e si perdono. Come le canne d'organo, la cavità permette soltanto le onde che vi stanno con un numero intero di mezze lunghezze d'onda, e questo restringe ancora la gamma di frequenze emesse.

## Le proprietà del fascio {#fascio}

Il risultato è un fascio di luce quasi monocromatica, con le onde in fase su lunghe distanze, e quasi parallelo. La sua apertura angolare è limitata dalla diffrazione a circa $\lambda/D$, dove $D$ è il diametro dell'uscita: un fascio da 1,5 micrometri che esce da una lente di due centimetri si allarga di circa 75 microradianti, cioè di meno di un centimetro ogni cento metri. Per questo un laser da pochi milliwatt concentra su un punto della parete più luce di quanta ne porti una lampada molto più potente.

## Gli occhi dei minatori {#occhi}

Lo scanner di Sepa lavora a circa 1550 nanometri, e la scelta riguarda la sicurezza. La luce visibile e il vicino infrarosso attraversano l'occhio e vengono messi a fuoco sulla retina, dove un fascio laser concentrato in un punto minuscolo può bruciare le cellule. A 1550 nanometri l'acqua della cornea e del cristallino assorbe la radiazione prima che raggiunga la retina, e i limiti di sicurezza permettono potenze molto più alte. I minatori possono lavorare intorno allo scanner acceso senza occhiali speciali, purché nessuno guardi la testa rotante con un binocolo.

## Riassunto {#riassunto}

Uno scanner laser misura la distanza di una parete dal tempo di andata e ritorno dei suoi impulsi, $d = c\Delta t/2$, e per arrivare al millimetro deve misurare tempi di pochi picosecondi. Il laser produce luce per emissione stimolata, in cui un fotone induce un atomo eccitato a emetterne un secondo identico. La valanga richiede un'inversione di popolazione, impossibile all'equilibrio termico, che si ottiene pompando energia in materiali con quattro livelli o nelle giunzioni dei diodi laser. La cavità fra due specchi seleziona direzione e frequenza. Il fascio è quasi monocromatico, coerente e poco divergente. A 1550 nanometri la luce viene assorbita prima della retina, e lo strumento è sicuro per gli occhi.

## Domande di controllo {#controllo}

::: esercizio La galleria lunga [base]
Dopo quanto tempo torna l'impulso riflesso dal fondo di una galleria lunga 600 m?
>>> soluzione
$\Delta t = 2d/c = 1200/(3 \times 10^{8}) = 4\ \mu$s.
:::

::: esercizio Il fotone del neodimio [base]
Verifica che un fotone da 1064 nm ha un'energia di circa 1,17 eV.
>>> soluzione
$E = 1240/1064 \approx 1{,}17$ eV.
:::

::: esercizio Il millimetro [medio]
Quale risoluzione temporale serve per distinguere due distanze che differiscono di un millimetro?
>>> soluzione
$\Delta t = 2\,\Delta d/c = 2 \times 10^{-3}/(3 \times 10^{8}) \approx 6{,}7$ ps.
:::

::: esercizio La macchia sulla parete [medio]
Quanto è larga, a 80 m, la macchia di un fascio che parte largo 2 cm e diverge di 75 microradianti?
>>> soluzione
L'allargamento è $80 \times 75 \times 10^{-6} = 6$ mm, e la macchia è larga circa 2,6 cm.
:::

::: esercizio Il laser a temperatura ambiente [avanzato]
Calcola il rapporto $N_2/N_1$ per la transizione da 1,17 eV a 300 K, e spiega perché anche un forno caldissimo non darebbe un'inversione.
>>> soluzione
$kT = 0{,}0259$ eV, l'esponente è circa 45 e il rapporto circa $10^{-20}$. Il fattore di Boltzmann resta minore di uno a qualsiasi temperatura, quindi all'equilibrio il livello alto è sempre meno popolato di quello basso.
:::

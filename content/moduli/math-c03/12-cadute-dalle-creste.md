---
id: m12
titolo: Cadute dalle creste
sottotitolo: Cinque sfere lasciate cadere dalle creste delle Barcane di Ulton producono una tabella di tempi e altezze; la radice quadrata dell'altezza la trasforma in una retta, e la pendenza della retta restituisce l'accelerazione di gravità del pianeta con la sua incertezza
tipo: dati
livello: applica
minuti: 35
luogo: raro:barcane
concetti: leggi di scala; radice quadrata e radice n-esima; approssimazione e cifre significative; stima e confronto di radicali
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafi «Dalla forma esatta a una misura» e «Stima e confronto di radicali»; i dati sono di fantasia, calcolati con la gravità del pianeta e arrotondati come farebbe un cronometro video
c-t84: sqrt(2*8.4/g)
---
## Le barcane {#barcane}

Le Barcane di Ulton sono cinque dune a mezzaluna, alte da 2,6 a 8,4 metri, con le corna rivolte verso sud: il vento dominante soffia da nord. Il fianco esposto al vento sale dolcemente; quello opposto, la faccia di scivolamento, è ripido, vicino all'angolo di riposo della sabbia, circa 33 gradi. Le dune piccole avanzano più in fretta delle grandi, perché per spostarsi di un metro una duna alta deve muovere più sabbia.

La classe di Elena Castagnola usa le dune come torri di caduta naturali. Dalla cresta di ciascuna, Nora Buscaglia lascia cadere una sfera d'acciaio lungo la verticale della faccia di scivolamento, e una telecamera ad alta frequenza, sistemata a distanza, registra l'istante del rilascio e quello dell'impatto. Il dislivello fra la cresta e il punto d'arrivo, misurato con il telemetro di Tiziano Ravizza, coincide con l'altezza della duna. Con un'aria rarefatta come quella del pianeta, l'attrito dell'aria su una sfera d'acciaio che cade per pochi metri è trascurabile.

## I dati {#dati}

La tabella riporta l'altezza $h$ di ogni duna, con un'incertezza di circa 5 cm, e il tempo di caduta $t$, letto sui fotogrammi con un'incertezza di circa 5 millesimi di secondo.

| duna | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $h$ (m) | 2,6 | 3,9 | 5,2 | 6,8 | 8,4 |
| $t$ (s) | 0,76 | 0,92 | 1,07 | 1,22 | 1,36 |

La prima domanda di Elena riguarda la forma della relazione. La duna più alta è circa 3,2 volte la più bassa, mentre il tempo di caduta cresce soltanto di un fattore 1,79. Se il tempo fosse proporzionale all'altezza, i due rapporti coinciderebbero. La radice quadrata di 3,23 vale invece 1,80, quasi esattamente il rapporto fra i tempi: i dati suggeriscono che $t$ sia proporzionale a $\sqrt h$.

## Raddrizzare la curva {#retta}

Su un grafico con $h$ in ascissa e $t$ in ordinata i cinque punti stanno su una curva che si piega verso il basso, come il grafico della radice quadrata. Riconoscere una curva a occhio è difficile; riconoscere una retta è facile. Nora calcola allora una nuova colonna, $\sqrt h$:

| $\sqrt h$ ($\sqrt{\text{m}}$) | 1,61 | 1,97 | 2,28 | 2,61 | 2,90 |
|---|---|---|---|---|---|
| $t$ (s) | 0,76 | 0,92 | 1,07 | 1,22 | 1,36 |

Con $\sqrt h$ in ascissa i punti si allineano su una retta che passa, prolungata, molto vicino all'origine. Il modello della caduta libera prevede proprio questo: da $h=\tfrac12gt^2$ si ricava
$$t=\sqrt{\frac{2h}{g}}=\sqrt{\frac2g}\cdot\sqrt h,$$
una proporzionalità diretta fra $t$ e $\sqrt h$, con coefficiente $k=\sqrt{2/g}$. La pendenza della retta contiene dunque l'accelerazione di gravità: $g=2/k^2$.

Il cambio di variabile è una tecnica generale. Quando si sospetta che una grandezza dipenda da una potenza di un'altra, si costruisce la colonna di quella potenza e si controlla se i punti diventano allineati. Un modo equivalente, in questo caso, è elevare al quadrato i tempi: $t^2$ è proporzionale a $h$, con coefficiente $2/g$.

## Dalla pendenza alla gravità {#gravita}

Per stimare la pendenza della retta per l'origine che meglio si adatta ai cinque punti, Nora usa il metodo dei minimi quadrati, che dà
$$k=\frac{\sum t_i\sqrt{h_i}}{\sum h_i}\approx\frac{12{,}61}{26{,}9}\approx0{,}4686\ \text{s}/\sqrt{\text{m}}.$$
Ne segue $g=2/k^2\approx9{,}11\ \text{m/s}^2$. Il valore accettato per il pianeta è {{g|2}} m/s². Calcolando $g=2h/t^2$ duna per duna si ottengono invece cinque valori diversi: 9,00, 9,22, 9,08, 9,14 e 9,08, con media 9,10.

L'ampiezza della dispersione si spiega con la propagazione delle incertezze. Nella formula $g=2h/t^2$ l'errore relativo sull'altezza passa così com'è, mentre quello sul tempo raddoppia, perché il tempo compare al quadrato. Per la duna più bassa, 5 cm su 2,6 m fanno quasi il 2%, e 5 millesimi su 0,76 secondi fanno lo 0,7%, che raddoppiato diventa l'1,3%: in totale, nel caso peggiore, più del 3%. Per la duna più alta gli stessi errori assoluti pesano molto meno, circa lo 0,6% sull'altezza e lo 0,7% sul tempo raddoppiato, e l'incertezza complessiva scende a circa l'1,3%. Le cadute più lunghe sono le più affidabili, e un'analisi accurata dovrebbe dare loro più peso.

È il rovescio della regola incontrata con l'orizzonte: estrarre una radice dimezza l'errore relativo, elevare al quadrato lo raddoppia. Chi progetta un esperimento sceglie, quando può, di misurare la grandezza che compare sotto la radice e di ricavare quella che compare al quadrato.

## Ripetere le misure {#ripetere}

Elena propone un miglioramento che usa ancora una radice. Se Nora ripete la caduta dalla stessa duna $n$ volte e fa la media dei tempi, l'errore casuale della media diminuisce come $1/\sqrt n$: con quattro ripetizioni si dimezza, con cento si riduce a un decimo. La legge vale per errori indipendenti e casuali, come le piccole incertezze nel riconoscere il fotogramma dell'impatto, e lascia inalterati gli errori sistematici, come una telecamera con la frequenza tarata male. Per ridurre l'incertezza su $g$ di un fattore dieci servirebbero dunque cento cadute per duna: la radice quadrata rende il miglioramento lento e costoso, e spiega perché gli sperimentatori cercano prima di eliminare le cause di errore e solo dopo di moltiplicare le misure.

## Un confronto con la Terra {#terra}

Sulla Terra, con $g\approx9{,}81$ m/s², la stessa sfera impiegherebbe un tempo minore di un fattore $\sqrt{9{,}12/9{,}81}\approx0{,}964$. Dalla duna più alta il tempo passerebbe da circa {{t84|2}} s a circa 1,31 s. Una differenza di cinque centesimi di secondo è al limite di un cronometro a mano e ben sopra la risoluzione della telecamera: la misura sulle dune basta a distinguere questo pianeta dalla Terra, mentre una misura con il cronometro a mano non basterebbe.

La sabbia aggiunge un'avvertenza. La faccia di scivolamento è inclinata di circa 33 gradi, e una sfera che toccasse il pendio durante la caduta perderebbe velocità. Per questo Nora rilascia le sfere da un'asta che sporge di un metro oltre la cresta, e controlla sui fotogrammi che la traiettoria sia libera fino all'impatto alla base.

## Che cosa dicono i dati {#bilancio}

I dati, da soli, mostrano una relazione curva. La radice quadrata la raddrizza, il modello fisico spiega perché, e la pendenza fornisce una stima di $g$ che differisce dal valore accettato di meno dello 0,2%. L'analisi degli errori indica quali misure meritano più fiducia, e suggerisce come migliorare l'esperimento: cadute più alte, oppure più ripetizioni dalla stessa duna.

## Domande di controllo {#controllo}

::: esercizio La forma della relazione [medio]
Se una sesta duna fosse alta 10,4 m, quattro volte la più bassa, quale tempo di caduta prevedresti? Rispondi senza usare il valore di $g$.
>>> soluzione
Poiché $t$ è proporzionale a $\sqrt h$, quadruplicare l'altezza raddoppia il tempo: circa $2\cdot0{,}76\approx1{,}52$ s. Chi risponde circa 3 s tratta il tempo come proporzionale all'altezza.
:::

::: esercizio La propagazione dell'errore [medio]
Se il tempo di caduta è misurato con un errore relativo dell'1% e l'altezza con un errore trascurabile, quale errore relativo ha la stima di $g$? E la stima del tempo, se si calcolasse $t$ da $h$ e $g$ noti con l'1% di errore su $h$?
>>> soluzione
Nella formula $g=2h/t^2$ l'errore relativo sul tempo raddoppia: circa il 2%. Nel calcolo inverso $t=\sqrt{2h/g}$ l'errore sull'altezza si dimezza: circa lo 0,5%. Le due situazioni sono simmetriche, e l'esponente decide se l'errore cresce o diminuisce.
:::

::: esercizio Un'altra rappresentazione [medio]
Spiega perché il grafico di $t^2$ in funzione di $h$ dovrebbe essere una retta per l'origine, e calcola la sua pendenza attesa con la gravità del pianeta.
>>> soluzione
Da $h=\tfrac12gt^2$ segue $t^2=(2/g)\,h$, una proporzionalità diretta fra $t^2$ e $h$. La pendenza attesa è $2/g\approx2/9{,}12\approx0{,}219\ \text{s}^2/\text{m}$. Con i dati della tabella i punti $(h,t^2)$ si allineano con una pendenza vicina a questo valore.
:::

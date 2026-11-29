---
id: m11
titolo: La molla che oscilla
sottotitolo: Un laboratorio rapido con una molla e quattro masse ritrovate in una cassa di attrezzi, per verificare la legge del periodo e scoprire la massa nascosta della molla stessa
tipo: laboratorio
livello: base
minuti: 35
luogo: minore:attrezzatura
concetti: oscillazioni di una massa su una molla; misura delle forze; condizione di equilibrio; resistenza quadratica
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafo [«Molle, equilibrio e piccole oscillazioni»](unit:physics-07#s-2-12); A. P. French, Vibrations and Waves (Norton, 1971), capitolo 3
c-x1: 0.1*g/40*100
c-x2: 0.2*g/40*100
c-x4: 0.4*g/40*100
c-x8: 0.8*g/40*100
c-kd: 4*pi^2/((0.7974-0.1096)/0.7)
c-me: (0.1096-(0.7974-0.1096)/0.7*0.1)/((0.7974-0.1096)/0.7)*1000
---
## La cassa di attrezzi {#cassa}

In una cassa di attrezzi lasciata dai tecnici della stazione meteorologica, Mei Zhou trova una molla d'acciaio con un gancio, quattro masse cilindriche da 100, 200, 400 e 800 grammi e un vecchio cronometro. La domanda del laboratorio è precisa: il periodo di oscillazione di una massa appesa a una molla segue davvero la legge $T = 2\pi\sqrt{m/k}$? E la costante della molla, misurata facendola oscillare, coincide con quella misurata appendendo le masse da ferme?

## La misura statica {#statica}

La prima misura si fa con le masse ferme. Mei appende la molla a un supporto, segna la posizione dell'estremità libera e appende le masse una alla volta. Ogni massa, in equilibrio, allunga la molla finché la forza elastica eguaglia il peso. Con un righello misura gli allungamenti.

| massa (g) | peso (N) | allungamento (cm) |
|---:|---:|---:|
| 100 | 0,903 | 2,26 |
| 200 | 1,81 | 4,52 |
| 400 | 3,61 | 9,03 |
| 800 | 7,23 | 18,06 |

Gli allungamenti sono proporzionali ai pesi: raddoppiando la massa, l'allungamento raddoppia. La costante della molla è il rapporto fra il peso e l'allungamento, e vale per tutte e quattro le masse circa 40 N/m. La molla segue la legge di Hooke, almeno fino a 800 grammi.

## La misura dinamica {#dinamica}

Poi Mei fa oscillare ogni massa. Tira la massa di un paio di centimetri sotto la posizione di equilibrio, la lascia, e cronometra dieci oscillazioni complete. Cronometrare dieci oscillazioni invece di una riduce l'errore relativo: il tempo di reazione al cronometro, circa due decimi di secondo, pesa dieci volte meno sul periodo. Per ogni massa ripete la misura tre volte e fa la media.

| massa (g) | dieci periodi (s) | periodo (s) | periodo previsto (s) |
|---:|---:|---:|---:|
| 100 | 3,31 | 0,331 | 0,314 |
| 200 | 4,55 | 0,455 | 0,444 |
| 400 | 6,37 | 0,637 | 0,628 |
| 800 | 8,93 | 0,893 | 0,889 |

Il periodo previsto è calcolato con la formula, la costante di 40 N/m e la massa appesa. I periodi misurati crescono con la massa come previsto, ma sono tutti un poco più lunghi, e la differenza relativa è più grande per le masse piccole: più del 5 per cento con 100 grammi, meno dell'1 per cento con 800.

## La massa nascosta {#nascosta}

Una differenza che diminuisce al crescere della massa appesa suggerisce una massa in più che la formula dimentica, la stessa per tutte le prove. Mei la cerca con un grafico. Se il periodo segue la legge $T = 2\pi\sqrt{(m + m_0)/k}$, con una massa aggiuntiva $m_0$, il quadrato del periodo è una funzione lineare della massa appesa:

$$ T^2 = \frac{4\pi^2}{k}\,m + \frac{4\pi^2}{k}\,m_0 . $$

Riportando $T^2$ in funzione di $m$, i quattro punti cadono quasi esattamente su una retta. La pendenza, ricavata dal primo e dall'ultimo punto, dà $k \approx {{kd|1}}$ N/m, in ottimo accordo con la misura statica. L'intercetta dà una massa aggiuntiva di circa {{me|0}} grammi.

La massa aggiuntiva è quella della molla stessa. La molla pesa 30 grammi, e mentre oscilla le sue spire si muovono anch'esse, quelle vicine al gancio poco e quelle vicine alla massa quasi quanto la massa. Un calcolo, che qui si dà senza dimostrazione, mostra che l'effetto equivale ad aggiungere alla massa appesa un terzo della massa della molla, cioè 10 grammi: il valore ricavato dal grafico è molto vicino.

## Lo smorzamento {#smorzamento}

Un'ultima osservazione riguarda l'aria. Su {{pianeta}}, con l'aria densa, l'ampiezza delle oscillazioni diminuisce in modo visibile: con la massa da 100 grammi, si dimezza in circa quindici oscillazioni. Mei incolla sotto la massa un disco di cartone di dieci centimetri di diametro, e l'ampiezza si dimezza in tre oscillazioni. Il periodo, misurato ancora su dieci oscillazioni, resta lo stesso entro l'incertezza: lo smorzamento consuma l'ampiezza e lascia quasi intatto il ritmo. Per le misure di periodo conviene comunque togliere il disco, perché dieci oscillazioni ben visibili sono più facili da contare.

## Contare bene le oscillazioni {#contare}

Mei ha imparato a sue spese che contare le oscillazioni richiede un metodo. Se si avvia il cronometro quando la massa passa per il punto più basso e si comincia a contare da uno, alla decima volta si sono contate soltanto nove oscillazioni complete: l'errore è del dieci per cento, più grande di tutti gli altri. Il metodo corretto conta zero all'avvio e ferma il cronometro al decimo passaggio nello stesso punto e nello stesso verso.

Anche la scelta del punto conta. Nel punto più basso la massa ha la velocità massima e passa davanti al riferimento in un istante preciso; agli estremi dell'oscillazione la massa rallenta e si ferma per un attimo, e l'istante del passaggio è più difficile da cogliere. Un riferimento sottile, un filo teso orizzontale dietro la massa nella posizione di equilibrio, rende la lettura più facile. Con questi accorgimenti, le tre misure di ciascuna serie differiscono fra loro di pochi centesimi di secondo su dieci periodi, molto meno del tempo di reazione stimato, perché gli errori di avvio e di arresto tendono a ripetersi uguali e in parte si compensano.

## Che cosa ne ricava Mei {#conclusione}

La legge del periodo regge, a patto di includere nella massa un terzo della massa della molla. La costante della molla misurata da ferma e quella misurata dalle oscillazioni coincidono, e questa coincidenza è una verifica del secondo principio applicato a una forza di richiamo proporzionale allo spostamento. Le due misure si controllano a vicenda: se fossero diverse, una delle due nasconderebbe un errore.

## Esercizi {#esercizi}

::: esercizio Il periodo da prevedere [base]
Con la stessa molla, quale periodo si aspetta Mei per una massa di 600 g, tenendo conto della massa della molla?
>>> soluzione
$T = 2\pi\sqrt{(0{,}600 + 0{,}010)/40} \approx 0{,}776$ s.
:::

::: esercizio Il cronometro e il periodo [medio]
Con un tempo di reazione di 0,2 s all'avvio e all'arresto del cronometro, quale incertezza relativa ha il periodo misurato su dieci oscillazioni con la massa da 100 g? E su una sola oscillazione?
>>> soluzione
L'incertezza sul tempo misurato è di circa 0,2 s. Su dieci oscillazioni, circa 3,3 s, l'incertezza relativa è del 6 per cento circa; su una sola oscillazione, circa 0,33 s, supera il 50 per cento, e la misura perde senso.
:::

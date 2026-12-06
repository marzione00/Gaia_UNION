---
id: m10
titolo: Le etichette della Miniera Casol
sottotitolo: Uno strumento costruito con i resti; la cifra di controllo modulo 11 che accompagna il codice dei campioni, perché rivela ogni cifra sbagliata e ogni scambio fra due cifre, il confronto con i controlli modulo 10 e gli errori che nessuna cifra di controllo può rivelare
tipo: strumento
livello: applica
minuti: 40
luogo: sito:miniera
concetti: operazioni modulo n; inversi modulari e divisori dello zero; congruenze e classi di resti; codici correttori di Reed–Solomon
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Calcolare senza conservare tutti gli interi», «Gli elementi che si possono invertire» e «Divisori dello zero e perdita della cancellazione»; schema di controllo modulo 11 con pesi da 10 a 1, lo stesso del vecchio codice ISBN a dieci cifre dei libri; i codici dei campioni sono di fantasia
---
## Un codice che si copia a mano {#codici}

Nella Miniera Casol cinque persone estraggono minerale e terre rare, e un rover porta il carico alla colonia {{colonia}}, a due chilometri e mezzo di distanza. Ogni sacco di campioni porta un codice di nove cifre, che indica il punto di prelievo, la profondità e il giorno, e i minatori lo trascrivono a mano sul registro con i guanti della tuta. Gaudenzio Spadavecchia racconta alla classe di Smeralda Ricciotti che gli errori di trascrizione sono frequenti, e che un codice sbagliato attribuisce un campione al punto sbagliato della miniera. Per questo ogni codice è seguito da una decima cifra, la cifra di controllo.

Lo strumento è semplice. Le nove cifre $d_1,\dots,d_9$ si moltiplicano per i pesi 10, 9, 8 e così via fino a 2, si sommano, e la cifra di controllo $d_{10}$ si sceglie in modo che la somma pesata di tutte e dieci, con peso 1 per l'ultima, sia divisibile per 11:
$$10d_1+9d_2+8d_3+\dots+2d_9+d_{10}\equiv0 \pmod{11}.$$
Poiché il resto può valere da 0 a 10, la cifra di controllo può essere anche 10, che si scrive con il simbolo X. È lo stesso schema usato per decenni nei codici ISBN a dieci cifre dei libri.

## Calcolare la cifra di controllo {#calcolo}

Dalila Giacomazzi prova con il codice del primo sacco della giornata, 307142586. La somma pesata delle nove cifre è
$$10\cdot3+9\cdot0+8\cdot7+7\cdot1+6\cdot4+5\cdot2+4\cdot5+3\cdot8+2\cdot6=183.$$
Diviso per 11, 183 lascia resto 7, perché $183=16\cdot11+7$. Per arrivare a un multiplo di 11 serve aggiungere 4, e il codice completo è 3071425864, con una somma pesata di $187=17\cdot11$. Dalila controlla per un'altra strada: riduce ogni prodotto modulo 11 prima di sommare, ottenendo $8+0+1+7+2+10+9+2+1=40\equiv7$, e trova lo stesso resto.

Il secondo sacco ha il codice 410273905. La somma pesata vale 166, che lascia resto 1, e la cifra di controllo deve essere 10. Il codice si scrive 410273905X. Gaudenzio conferma che i minatori, all'inizio, scambiavano la X per un errore di stampa.

## Una cifra sbagliata si vede sempre {#singolo}

Supponiamo che un minatore trascriva il primo codice con un 9 al posto del 4 nella quinta posizione, che ha peso 6. La somma pesata cresce di $6\cdot(9-4)=30$ e diventa 217, che lascia resto 8: il controllo segnala l'errore. Smeralda chiede se possa succedere che una cifra sbagliata passi inosservata. La somma cambia di $w\cdot\Delta$, dove $w$ è il peso della posizione e $\Delta$ la differenza fra la cifra scritta e quella giusta, compresa fra $-9$ e 9 e diversa da zero. L'errore passerebbe inosservato soltanto se $w\cdot\Delta\equiv0 \pmod{11}$. Ma 11 è primo, e né $w$ né $\Delta$ sono multipli di 11; il loro prodotto, quindi, lascia sempre un resto diverso da zero. Nel campo delle classi modulo 11 il prodotto di due elementi non nulli è non nullo.

## Anche gli scambi si vedono {#scambi}

L'altro errore frequente è lo scambio di due cifre vicine. Se il minatore scrive 3071428564, invertendo il 5 e l'8 nelle posizioni con pesi 4 e 3, la somma pesata cambia di $4\cdot8+3\cdot5-(4\cdot5+3\cdot8)=3$ e lascia resto 3. In generale lo scambio di due cifre $a$ e $b$ in posizioni con pesi $w$ e $w'$ cambia la somma di $(a-b)(w'-w)$. Per due posizioni vicine i pesi differiscono di 1, e il cambiamento vale $\pm(a-b)$, diverso da zero modulo 11 ogni volta che le due cifre sono diverse. Anche lo scambio di due cifre lontane si vede, perché la differenza fra due pesi diversi, compresa fra 1 e 9, è ancora invertibile modulo 11.

## Il confronto con il modulo 10 {#dieci}

Dalila propone di lavorare modulo 10, per evitare la X. Smeralda le chiede di provare con pesi alterni 1 e 2. Una cifra 0 scritta come 5 in una posizione di peso 2 cambia la somma di 10, e il controllo modulo 10 tace: 2 è un divisore dello zero modulo 10, perché $2\cdot5\equiv0$. I codici a barre dei prodotti usano modulo 10 con pesi alterni 1 e 3, che sono primi con 10: ogni cifra sbagliata si vede. Uno scambio fra due cifre vicine cambia però la somma di $2(a-b)$, che è multiplo di 10 quando le due cifre differiscono di 5, e lo scambio di 2 e 7 passa inosservato. Il modulo primo costa un simbolo in più, la X, e in cambio rivela tutte le cifre sbagliate e tutti gli scambi.

## Ciò che una cifra non può fare {#limiti}

La cifra di controllo rivela un errore e lascia ignoto dove sia. Un codice con resto 8 può nascere da una cifra sbagliata in molte posizioni diverse, e il minatore deve tornare a leggere il cartellino. Due errori insieme possono compensarsi: cambiando due cifre in modo che le variazioni della somma si annullino modulo 11, il codice sbagliato passa il controllo, e con dieci cifre i modi di farlo sono molti. Gaudenzio stima che fra i codici trascritti con due cifre sbagliate circa uno su undici superi il controllo, perché il resto di una somma alterata a caso cade su zero con probabilità di circa un undicesimo.

Per correggere gli errori, oltre che rivelarli, serve più ridondanza: più simboli di controllo, costruiti in modo che le parole valide differiscano in molte posizioni. È la strada dei codici di Reed–Solomon, che usano i valori di un polinomio in un campo finito. La cifra modulo 11 è il caso più semplice della stessa idea: un solo simbolo in più, che fa differire due codici validi in almeno due posizioni.

## Che cosa resta {#bilancio}

Una cifra di controllo modulo 11 con pesi da 10 a 1 rivela ogni errore su una sola cifra e ogni scambio fra due cifre, perché 11 è primo e i prodotti di classi non nulle restano non nulli. Modulo 10 alcuni pesi diventano divisori dello zero, e certi errori passano inosservati. Una sola cifra di controllo rivela gli errori senza localizzarli e lascia passare una parte degli errori doppi; correggere richiede più ridondanza.

## Domande di controllo {#controllo}

::: esercizio Un codice da completare [base]
Calcola la cifra di controllo del codice 120345678.
>>> soluzione
$10\cdot1+9\cdot2+8\cdot0+7\cdot3+6\cdot4+5\cdot5+4\cdot6+3\cdot7+2\cdot8=10+18+0+21+24+25+24+21+16=159$. Poiché $159=14\cdot11+5$, servono 6 unità per arrivare a 165: la cifra è 6, e il codice è 1203456786.
:::

::: esercizio Un codice sospetto [base]
Il registro riporta 3071452864. È un codice valido?
>>> soluzione
È il codice 3071425864 con il 2 e il 5 scambiati nelle posizioni di pesi 5 e 4. La somma cambia di $(2-5)(4-5)=3$ e diventa 190, che lascia resto 3: il codice è sbagliato.
:::

::: esercizio Due errori che si compensano [medio]
Nel codice 3071425864, di quanto bisogna aumentare la cifra di peso 2, se si aumenta di 1 quella di peso 9, perché il controllo resti soddisfatto? Scrivi il codice sbagliato che passa il controllo.
>>> soluzione
Il primo cambiamento aggiunge 9 alla somma; serve un cambiamento $2\Delta\equiv-9\equiv2 \pmod{11}$, cioè $\Delta=1$. La cifra di peso 2, che è 6, diventa 7, e quella di peso 9, che è 0, diventa 1: il codice 3171425874 ha somma $187+9+2=198=18\cdot11$ e passa il controllo.
:::

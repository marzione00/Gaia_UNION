---
id: m05
titolo: Il righello di luce
sottotitolo: Esperimento nel capannone buio delle serre abbandonate di Verse, dove uno studente proietta le frange di due fenditure a distanze diverse, misura la lunghezza d'onda di un laser rosso e di uno verde con un metro a nastro e un righello, valuta quale misura pesa di più sull'incertezza e poi usa la lunghezza d'onda nota per misurare la distanza fra due fenditure invisibili a occhio nudo
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre-abbandonate
concetti: esperimento di Young; differenza di cammino; coerenza; misure di lunghezza con la luce
fonti: Libro della galassia, capitolo «Interferenza e interferometri», paragrafi «L'esperimento di Young» e «Un'esperienza: le frange di due fenditure»; i valori misurati sono di fantasia
---
## Il capannone di Verse {#capannone}

Le serre di Verse furono abbandonate quando {{colonia}} spostò le coltivazioni sotto cupole più grandi, e il loro capannone degli attrezzi, pressurizzato e senza finestre, è oggi un laboratorio della scuola. Nicolò Arena vi monta un banco lungo più di quattro metri: a un'estremità due puntatori laser, uno rosso e uno verde, fissati a un supporto; davanti ai laser una diapositiva con coppie di fenditure; all'altra estremità uno schermo di carta millimetrata su un carrello che può scorrere. Prima di cominciare, Nicolò misura al microscopio della scuola la distanza fra le due fenditure della prima coppia: 0,250 millimetri, con un'incertezza di cinque millesimi di millimetro.

## Il procedimento {#procedimento}

Per ogni posizione dello schermo Nicolò misura la distanza $L$ fra la diapositiva e lo schermo con un metro a nastro, poi segna sulla carta millimetrata il centro di due frange chiare distanti dieci intervalli e misura la loro distanza con un righello. Misurare dieci intervalli invece di uno divide per dieci l'errore di lettura del righello. La distanza fra due frange successive è un decimo della misura, e la lunghezza d'onda si ricava da

$$\lambda = \frac{d\,\Delta y}{L}.$$

Le misure si fanno al buio, con gli occhi adattati, e dei laser Nicolò osserva soltanto la luce diffusa dalla carta, mai il fascio diretto.

## I dati del laser rosso {#rosso}

| $L$ (m) | Dieci intervalli (mm) | $\Delta y$ (mm) | $\lambda$ (nm) |
|---|---|---|---|
| 1,50 | 39,2 | 3,92 | 653 |
| 2,00 | 52,1 | 5,21 | 651 |
| 3,00 | 78,0 | 7,80 | 650 |
| 4,00 | 104,3 | 10,43 | 652 |

Le quattro misure danno una media di 651,5 nanometri, con una dispersione di poco più di un nanometro. La distanza fra le frange cresce in proporzione alla distanza dello schermo, come previsto: raddoppiando $L$ da due a quattro metri, $\Delta y$ raddoppia entro l'errore di lettura.

## Che cosa pesa sull'incertezza {#incertezza}

La dispersione delle quattro misure, un nanometro e poco più, inganna: tutte usano la stessa distanza fra le fenditure, e un errore su $d$ le sposta tutte nello stesso verso. Nicolò valuta il peso di ogni misura. La distanza dello schermo è nota a un millimetro su metri, l'uno per mille. La distanza di dieci intervalli è letta a mezzo millimetro su qualche centimetro, l'uno per cento o meno. La distanza fra le fenditure è nota a cinque millesimi su 250 millesimi di millimetro: il due per cento. È quest'ultima a dominare. La lunghezza d'onda del laser rosso è quindi $652 \pm 13$ nanometri, compatibile con i 650 nanometri dichiarati dal costruttore. Per migliorare la misura conviene misurare meglio le fenditure, più che ripetere le misure sullo schermo.

## La retta dei dati {#retta}

Calcolare la lunghezza d'onda punto per punto e farne la media è il procedimento più semplice. Ce n'è uno più istruttivo: disegnare le quattro distanze fra le frange in funzione della distanza dello schermo. Se la formula è giusta, i punti stanno su una retta che passa per l'origine, con pendenza $\lambda/d$. La retta che meglio si adatta ai quattro punti ha una pendenza di 2,603 millimetri di interfrangia per ogni metro di distanza, e taglia l'asse verticale a 0,006 millimetri, un valore compatibile con zero entro l'errore di lettura. Moltiplicando la pendenza per la distanza fra le fenditure si ottiene una lunghezza d'onda di circa 651 nanometri, in accordo con la media.

Il valore della retta sta in ciò che rivela. Se Nicolò avesse misurato tutte le distanze dal bordo del supporto invece che dalla diapositiva, sbagliando sempre di qualche centimetro nello stesso verso, ogni lunghezza d'onda calcolata da sola sarebbe stata un poco sbagliata, e la media avrebbe ereditato l'errore. La retta invece avrebbe tagliato l'asse in un punto lontano dall'origine, segnalando lo sbaglio, e la sua pendenza sarebbe rimasta giusta, perché un errore costante su $L$ sposta la retta senza inclinarla. L'intercetta di 0,006 millimetri corrisponde a un errore sulla distanza dello schermo di circa due millimetri: la distanza era misurata dal punto giusto.

## Il laser verde {#verde}

Con il laser verde e lo schermo a tre metri, dieci intervalli misurano 63,7 millimetri: $\Delta y = 6{,}37$ millimetri e $\lambda \approx 531$ nanometri, a fronte dei 532 dichiarati. Il rapporto fra le distanze delle frange dei due laser, $7{,}80/6{,}37 \approx 1{,}22$, è uguale al rapporto fra le lunghezze d'onda, qualunque sia la distanza fra le fenditure: per un confronto fra due colori l'errore su $d$ si cancella, e la misura relativa è precisa all'uno per cento.

## Le fenditure invisibili {#invisibili}

Sulla diapositiva c'è una seconda coppia di fenditure, così sottili e vicine che al microscopio della scuola non si distinguono bene. Nicolò rovescia il metodo: usa il laser verde, la cui lunghezza d'onda ora conosce, e misura le frange per ricavare la distanza fra le fenditure. Con lo schermo a tre metri, dieci intervalli misurano 31,8 millimetri, e

$$d = \frac{\lambda L}{\Delta y} = \frac{532 \times 10^{-9} \times 3{,}00}{3{,}18 \times 10^{-3}} \approx 0{,}50\ \text{mm}.$$

La luce è diventata un righello per misurare oggetti che il righello di plastica non vede. È lo stesso principio con cui, all'inizio del Novecento, i fisici misurarono la distanza fra gli atomi dei cristalli usando come fenditure i piani di atomi e come luce i raggi X.

## Riassunto {#riassunto}

Proiettando le frange di due fenditure distanti 0,250 mm a distanze da 1,5 a 4 m e misurando dieci intervalli per volta, Nicolò ricava per il laser rosso $\lambda = 652 \pm 13$ nm, con le misure proporzionali a $L$ come previsto. L'incertezza è dominata dalla distanza fra le fenditure, e la dispersione delle misure la sottostima. Il laser verde dà 531 nm, e il rapporto fra le frange dei due laser, che non dipende da $d$, è preciso all'uno per cento. Usando la lunghezza d'onda nota, le frange di una seconda coppia di fenditure ne rivelano la distanza, circa 0,50 mm.

## Domande di controllo {#controllo}

::: esercizio Una misura a 2,5 m [base]
Quale distanza fra le frange ti aspetti per il laser rosso con lo schermo a 2,50 m?
>>> soluzione
$\Delta y = \lambda L/d = 6{,}52 \times 10^{-7} \times 2{,}50/2{,}5 \times 10^{-4} \approx 6{,}5$ mm.
:::

::: esercizio L'incertezza relativa [medio]
Se la distanza fra le fenditure fosse nota a un millesimo di millimetro, quale sarebbe l'incertezza sulla lunghezza d'onda?
>>> soluzione
$0{,}001/0{,}250 = 0{,}4\%$, e con l'1% della lettura sullo schermo l'incertezza complessiva scenderebbe a circa l'1%, cioè circa 7 nm.
:::

::: esercizio Le fenditure più lontane [medio]
Con le fenditure distanti 0,50 mm e il laser rosso, a quale distanza va posto lo schermo per avere frange distanti 5 mm?
>>> soluzione
$L = d\Delta y/\lambda = 5 \times 10^{-4} \times 5 \times 10^{-3}/6{,}52 \times 10^{-7} \approx 3{,}8$ m.
:::

---
id: m02
titolo: Il pannello del forno
sottotitolo: Capitolo di campo nella miniera di silicati, dove il pannello che raffredda il forno del vetro raggiunge una temperatura fissata da un'equazione di quarto grado, per imparare a dimostrare esistenza e unicità in un problema fisico, scegliere il numero di passi della bisezione dalla precisione richiesta, registrare ogni decisione e diffidare dei segni calcolati con poche cifre
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:miniera
concetti: esistenza di una radice; unicità e monotonia stretta; metodo di bisezione; intervallo che contiene la radice; errore massimo del punto medio; criterio di arresto; numero di passi necessari; segno calcolato con valori arrotondati
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafo «Bisezione: un intervallo che certifica la risposta», ed esercizi svolti B.04 e B.05; per la costante di Stefan e Boltzmann, $5{,}67\cdot10^{-8}$ W/(m²·K⁴), il CODATA; i dati del pannello sono di fantasia
---
## Il forno del vetro {#forno}

Nella Miniera Dura nove persone estraggono silicati per il vetro e i semiconduttori, e un rover porta il carico alla colonia {{colonia}}, a 0,9 km. Una parte del minerale viene fusa sul posto, in un piccolo forno, e Adalgisa Bonomi, la responsabile, deve sostituire il pannello che ne smaltisce il calore. Il pannello riceve dal forno 600 W per ogni metro quadrato. Ne cede una parte irraggiando verso il cielo, e il resto per conduzione attraverso il telaio, che sta alla temperatura dell'ambiente, circa 241 K, cioè {{Tc|0}} gradi. Con un'aria così rada il raffreddamento per convezione è trascurabile. Adalgisa vuole sapere a quale temperatura il pannello si stabilizzerà, perché la vernice che lo protegge regge fino a 300 K.

Nerina Orlandini porta qui la classe. Iacopo Testoni chiede subito quanto precisa debba essere la risposta. Adalgisa risponde: mezzo grado, perché il pannello nuovo sarà montato vicino al limite della vernice soltanto se il calcolo lo permette con un margine sicuro.

## L'equazione dell'equilibrio {#equazione}

All'equilibrio il calore che entra è uguale a quello che esce. Un corpo alla temperatura assoluta $T$ irraggia, per ogni metro quadrato, una potenza $\varepsilon\sigma T^4$, dove $\sigma$ è la costante di Stefan e Boltzmann e $\varepsilon$, per questa vernice circa 0,9, misura quanto il corpo si avvicina a un irraggiatore ideale. Per conduzione cede $k\,(T-241)$, con $k$ pari a 5 W per metro quadrato e per kelvin. L'equazione è
$$0{,}9\cdot5{,}67\cdot10^{-8}\,T^4+5\,(T-241)=600.$$
Per lavorare con numeri comodi la classe pone $u=T/100$, cioè misura le temperature in centinaia di kelvin. L'equazione diventa
$$f(u)=5{,}103\,u^4+500\,u-1805=0.$$
È un'equazione di quarto grado, senza radici razionali comode e con una formula risolutiva troppo scomoda da usare.

## Esistenza e unicità {#esistenza}

Prima di calcolare, Iacopo stabilisce che la soluzione esiste ed è una sola, perché un procedimento numerico applicato a un'equazione senza soluzioni, o con più soluzioni, darebbe un numero senza significato. La funzione $f$ è un polinomio, quindi continua. Agli estremi dell'intervallo $[2;3]$, cioè fra 200 K e 300 K, vale $f(2)=81{,}6+1000-1805\approx-723$ e $f(3)\approx413{,}3+1500-1805\approx108$: segni opposti. Per il teorema degli zeri c'è almeno una radice fra 2 e 3.

Per l'unicità basta la monotonia. Per $0<u<v$,
$$f(v)-f(u)=5{,}103\,(v^4-u^4)+500\,(v-u),$$
ed entrambi gli addendi sono positivi, perché le potenze di numeri positivi crescono con la base. La funzione è strettamente crescente per $u>0$, e ha al più una radice positiva. Le temperature assolute sono positive, e la soluzione fisica è unica. Iacopo nota che la dimostrazione ha anche un significato fisico: più caldo è il pannello, più calore cede, sia irraggiando sia per conduzione, e c'è una sola temperatura in cui il calore ceduto pareggia quello ricevuto.

## Quanti passi, decisi prima {#passi}

Adalgisa vuole mezzo grado, cioè un errore su $u$ non superiore a 0,005. Partendo da un intervallo lungo 1, dopo $n$ passi di bisezione l'errore del punto medio è al più $\tfrac1{2^{n+1}}$. Serve $2^{n+1}\ge200$; poiché $2^7=128$ e $2^8=256$, deve essere $n+1\ge8$, cioè $n=7$. Il numero dei passi è stabilito prima di cominciare, e il calcolo si ferma lì, qualunque cosa mostrino le cifre. Sette valutazioni del polinomio, ciascuna con quattro moltiplicazioni grazie allo schema di Ruffini, sono un lavoro di pochi minuti.

## La bisezione, passo per passo {#bisezione}

Iacopo calcola, Nerina controlla che ogni decisione sia scritta accanto al numero che la giustifica.

| Passo | Punto medio $u$ | $f(u)$ | Intervallo conservato |
|---|---|---|---|
| 1 | 2,5 | $-355{,}7$ | $[2{,}5;\,3]$ |
| 2 | 2,75 | $-138{,}2$ | $[2{,}75;\,3]$ |
| 3 | 2,875 | $-18{,}86$ | $[2{,}875;\,3]$ |
| 4 | 2,9375 | 43,71 | $[2{,}875;\,2{,}9375]$ |
| 5 | 2,90625 | 12,17 | $[2{,}875;\,2{,}90625]$ |
| 6 | 2,890625 | $-3{,}407$ | $[2{,}890625;\,2{,}90625]$ |
| 7 | 2,8984375 | 4,367 | $[2{,}890625;\,2{,}8984375]$ |

A ogni passo il segno di $f$ nel punto medio decide quale metà conservare: se è negativo, come quello dell'estremo sinistro, la radice sta a destra; se è positivo, a sinistra. Dopo sette passi l'intervallo è lungo $\tfrac1{128}\approx0{,}0078$, e il punto medio, $u\approx2{,}8945$, dista dalla radice al più 0,0039. La temperatura del pannello è circa 289,5 K, con un errore garantito inferiore a 0,4 K: circa 16 gradi, ben sotto i 300 K della vernice.

Iacopo osserva che dopo il quarto passo la prima cifra decimale, l'8, è rimasta la stessa, e che dopo il sesto anche la seconda sembrava stabile. Nerina insiste: la stabilità delle cifre non è una garanzia. La garanzia è la lunghezza dell'intervallo, e una cifra che resta uguale per tre passi può cambiare al quarto, se la radice sta vicino al confine fra due valori.

## Quando il segno è incerto {#segno}

Vicino alla radice i valori di $f$ diventano piccoli, e il segno calcolato può essere sbagliato se si usano troppe poche cifre. Nerina lo mostra con il punto $u=2{,}894$, a pochi millesimi dalla radice. Con tutte le cifre, $u^4\approx70{,}1446$ e $f(2{,}894)\approx-0{,}05$: negativo, quindi la radice sta a destra di 2,894. Se Iacopo avesse arrotondato $u^4$ a tre cifre significative scrivendo 70,2, avrebbe ottenuto $f\approx+0{,}23$, positivo, e avrebbe conservato la metà sbagliata. Da quel momento ogni intervallo successivo avrebbe escluso la radice, e la bisezione avrebbe continuato a dimezzare, ordinatamente, un intervallo senza la soluzione.

La regola pratica è semplice: quando $|f(m)|$ è dello stesso ordine degli errori di arrotondamento del calcolo, il segno non è affidabile, e servono più cifre. In questo problema i coefficienti stessi, come 0,9 per la vernice, sono noti con due o tre cifre, e una precisione oltre il decimo di grado non avrebbe senso fisico.

## Il criterio di arresto {#arresto}

Iacopo chiede se non convenga fermarsi quando $|f(m)|$ è piccolo, invece di contare i passi. Nerina risponde che un valore piccolo della funzione, il residuo, tace sulla distanza dalla radice, perché tutto dipende da quanto la funzione è ripida. Qui $f$ cresce di circa 1000 per ogni unità di $u$ vicino alla radice, e un residuo di 1 corrisponde a uno scarto di circa un millesimo. Per una funzione molto più piatta lo stesso residuo potrebbe corrispondere a uno scarto enorme. Il criterio che conta è la lunghezza dell'intervallo, che riguarda direttamente la posizione della radice.

## Un controllo con l'equazione di partenza {#controllo-fisico}

Prima di consegnare il risultato, Nerina chiede di tornare all'equazione originale, con le temperature in kelvin. Con $T=289{,}45$ K il pannello irraggia $5{,}103\cdot10^{-8}\cdot289{,}45^4\approx358$ W per metro quadrato e cede per conduzione $5\cdot48{,}45\approx242$ W: in tutto circa 600 W, quanto riceve dal forno. Il controllo serve a scoprire un errore nel passaggio da $T$ a $u$, che la bisezione, lavorando sulla funzione già trasformata, lascerebbe passare inosservato. Iacopo nota anche come si divide il lavoro: circa sei decimi del calore se ne vanno per irraggiamento, quattro per conduzione.

## Se il telaio conduce di più {#telaio}

Adalgisa sta pensando di montare il pannello su un telaio di rame, che conduce il calore circa il doppio meglio. Con $k=10$ l'equazione in $u$ diventa $5{,}103\,u^4+1000\,u-3010=0$. Iacopo ripete i controlli: la funzione è ancora continua e strettamente crescente per $u>0$, e $f(2)\approx-928$, $f(3)\approx403$. La radice esiste, è unica, e sta di nuovo fra 2 e 3. Sette passi di bisezione la collocano vicino a $u\approx2{,}73$, cioè a circa 273 K, sedici gradi in meno. Il ragionamento sull'esistenza e sull'unicità prescinde dai numeri precisi e si regge sulla forma della funzione, somma di termini crescenti, e vale per ogni pannello dello stesso tipo.

## A forno spento {#spento}

Iacopo chiede che cosa succede al pannello quando il forno si ferma, di notte. Senza il calore del forno l'equazione diventa $5{,}103\,u^4+500\,u-1205=0$. Agli estremi di $[2;\,2{,}41]$ la funzione vale circa $-123$ e $+172$: la radice sta fra 200 K e la temperatura dell'ambiente. La bisezione la porta vicino a $u\approx2{,}18$, cioè circa 218 K, più di venti gradi sotto il telaio. Il risultato sorprende la classe, e Nerina lo spiega: il pannello continua a irraggiare verso il cielo, che è molto più freddo del suolo, e il telaio non riesce a rimpiazzare tutto il calore perduto. Adalgisa ne tiene conto: la vernice deve sopportare anche il freddo, e i cicli fra 218 K e 290 K, ripetuti ogni giorno di {{dayH|1}} ore, affaticano il materiale più della temperatura massima.

## Che cosa resta {#bilancio}

Prima di approssimare una soluzione si dimostra che esiste ed è unica: continuità e cambio di segno per l'esistenza, monotonia stretta per l'unicità. Il numero di passi della bisezione si sceglie prima dei calcoli, dalla precisione richiesta: dopo $n$ passi da un intervallo lungo $L$, l'errore del punto medio è al più $L/2^{n+1}$. Ogni decisione va registrata con il numero che la giustifica. La stabilità delle cifre e la piccolezza del residuo non garantiscono l'errore; la lunghezza dell'intervallo sì. Vicino alla radice i segni calcolati con poche cifre possono ingannare. Adalgisa monta il pannello, con un margine di oltre dieci gradi sulla vernice.

## Domande di controllo {#controllo}

::: esercizio Tre passi da un intervallo lungo due [medio]
Esegui tre passi di bisezione per $x^2-2=0$ partendo da $[0;2]$, e indica l'errore massimo del punto medio finale.
>>> soluzione
$f(1)=-1$: $[1;2]$. $f(1{,}5)=0{,}25$: $[1;1{,}5]$. $f(1{,}25)=-0{,}4375$: $[1{,}25;1{,}5]$. Punto medio 1,375, errore al più 0,125.
:::

::: esercizio Quanti passi per un centesimo [medio]
Quante suddivisioni servono, partendo da un intervallo lungo 2, per garantire un errore del punto medio non superiore a 0,01?
>>> soluzione
$2/2^{n+1}=1/2^n\le0{,}01$, cioè $2^n\ge100$: $n=7$, con errore garantito $1/128\approx0{,}0078$.
:::

::: esercizio Un pannello più esposto [medio]
Se il pannello ricevesse 900 W/m², l'equazione diventerebbe $5{,}103\,u^4+500\,u-2105=0$. Mostra che la radice sta fra 3 e 3,5 e dì se la vernice resterebbe sotto i 300 K.
>>> soluzione
$f(3)\approx413+1500-2105=-192$ e $f(3{,}5)\approx766+1750-2105=411$: la radice sta fra 3 e 3,5, cioè fra 300 K e 350 K. La vernice supererebbe il suo limite.
:::

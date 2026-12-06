---
id: m03
titolo: Il bilancio della foresta all'avamposto Verlo
sottotitolo: Capitolo di approfondimento sulla precisione dei calcoli, a partire dal bilancio di anidride carbonica di una foresta; la cancellazione fra numeri quasi uguali, il residuo e l'errore in avanti, il condizionamento di un problema, il metodo di Newton con la convergenza quadratica, un intervallo che certifica una radice e la stabilità all'indietro
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: cancellazione numerica; arrotondamento e precisione finita; residuo ed errore in avanti; condizionamento; radici multiple; metodo di Newton e convergenza quadratica; intervalli certificati; stabilità all'indietro
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «Un residuo piccolo può nascondere un errore grande», «Condizionamento: quanto cambia la soluzione se cambia il dato», «La cancellazione fra numeri quasi uguali», «La tangente come algoritmo e le sue ipotesi», «Newton per la radice quadrata: una prova completa» e «La scala dell'equazione e la stabilità del procedimento»; i flussi della foresta e il modello della respirazione sono di fantasia
---
## Due flussi grandi e una differenza piccola {#flussi}

L'avamposto Verlo sorge ai margini della foresta, a meno di un chilometro dalla colonia {{colonia}}. Sette ricercatori vi studiano la produzione della foresta e l'anidride carbonica che assorbe. Leonilde Capuozzo mostra alla classe di Benvenuta Lazzarotto le misure di una giornata limpida: la fotosintesi degli alberi sottrae all'aria circa 30 unità di carbonio per metro quadrato e per secondo, mentre la respirazione di piante, funghi e suolo ne restituisce circa 28. Il bilancio netto della foresta è la differenza, 2 unità, ed è proprio la quantità che interessa a chi vuole sapere se la foresta, nel suo complesso, toglie anidride carbonica all'aria.

Ciascuno dei due flussi è stimato con un errore dell'1 per cento, cioè 0,30 e 0,28 unità. Nel caso peggiore gli errori si sommano nella differenza, e il bilancio netto può sbagliare di 0,58 unità, quasi il 30 per cento del suo valore. Soravi, studente che viene dal {{villaggio}}, è sorpreso: due misure precise producono un risultato impreciso. Benvenuta spiega che la sottrazione è esatta, e il problema sta nei dati: se $u$ e $v$ portano errori $\eta$ e $\zeta$, la differenza porta l'errore $\eta-\zeta$, che va confrontato con $u-v$. Quando $u$ e $v$ sono quasi uguali, la loro differenza è piccola, e anche errori piccoli rispetto a $u$ e $v$ diventano grandi rispetto a essa.

## Sei cifre e una sottrazione {#cancellazione}

Romualdo Pezzimenti, il tecnico dei calcolatori della colonia, mostra lo stesso fenomeno dentro un calcolatore. Immagina un'aritmetica decimale che conservi sei cifre significative e chiede di calcolare $\sqrt{x+1}-\sqrt x$ per $x=10^8$. Le due radici valgono 10000 e circa 10000,00005; entrambe vengono arrotondate a 10000,0, e la differenza calcolata è zero. Il valore vero è circa $5\cdot10^{-5}$. L'arrotondamento ha eliminato la differenza prima ancora della sottrazione.

Moltiplicando e dividendo per la somma delle radici si ottiene una seconda forma esatta,
$$\sqrt{x+1}-\sqrt x=\frac1{\sqrt{x+1}+\sqrt x}.$$
Il denominatore somma due numeri positivi e vale circa 20000,0 anche con sei cifre; il quoziente dà 0,00005 con tutte le cifre corrette. La trasformazione lascia invariata la precisione dei dati e organizza le operazioni in modo che l'informazione utile non venga distrutta troppo presto. Leonilde osserva che per il bilancio della foresta un trucco simile manca, perché i due flussi vengono misurati separatamente; l'unico rimedio è misurare direttamente lo scambio netto, come fanno gli strumenti che registrano le correnti d'aria sopra le chiome.

## Residuo ed errore {#residuo}

Per prevedere quando la foresta passa da assorbire a emettere anidride carbonica, Leonilde usa un modello. La fotosintesi di una giornata limpida resta circa 30 unità, mentre la respirazione raddoppia ogni dieci gradi: $R(T)=10\cdot2^{(T-10)/10}$, con la temperatura $T$ in gradi. La temperatura di pareggio risolve
$$f(T)=10\cdot2^{(T-10)/10}-30=0.$$
Soravi propone di provare valori finché $f$ è quasi zero. Benvenuta distingue due quantità. Per un'approssimazione $\tilde x$ di una radice $\alpha$, il residuo $f(\tilde x)$ misura quanto l'equazione è lontana dall'essere soddisfatta; l'errore in avanti $\tilde x-\alpha$ misura la distanza dalla soluzione. Le due quantità stanno su assi diversi del grafico, e per confrontarle serve la pendenza.

L'equazione $10^{-8}(x-1)=0$ lo mostra in modo estremo. Il valore $\tilde x=2$ ha residuo $10^{-8}$, apparentemente trascurabile, ed errore 1. Moltiplicando l'equazione per $10^8$ il problema resta lo stesso e il residuo diventa 1. Un criterio di arresto che confronti il residuo con una soglia fissa dipende dalla scala in cui l'equazione è scritta. Il teorema del valor medio dà la relazione corretta: se $|f'|\ge m>0$ in un intervallo che contiene $\tilde x$ e $\alpha$,
$$|\tilde x-\alpha|\le\frac{|f(\tilde x)|}m.$$
Il residuo diventa una garanzia sull'errore soltanto insieme a un limite inferiore della pendenza. Vicino a una radice doppia questo limite manca: per $(x-1)^2$ l'errore è la radice quadrata del residuo, e un residuo di $10^{-12}$ garantisce soltanto un errore di $10^{-6}$.

## Il condizionamento {#condizionamento}

Il condizionamento descrive quanto cambia la soluzione di un problema quando cambiano i dati, indipendentemente dall'algoritmo. Per la radice quadrata di un numero positivo $a$, una piccola variazione $\delta$ produce una variazione della radice di circa $\delta/(2\sqrt a)$, che cresce senza limite quando $a$ si avvicina a zero. In termini relativi, invece, la variazione della radice è circa metà della variazione del dato, per ogni $a$: la radice è ben condizionata in senso relativo e sensibile agli errori assoluti vicino a zero. Specificare come si misura l'errore evita apparenti contraddizioni.

Le radici doppie sono sensibili in ogni senso. L'equazione $x^2-2x+1-\delta=0$ ha per $\delta=0$ la radice doppia 1; per $\delta>0$ ha le radici $1\pm\sqrt\delta$; per $\delta<0$ le radici escono dai numeri reali. Una perturbazione di $10^{-8}$ nel termine noto separa le radici di $2\cdot10^{-4}$, oppure le fa sparire. Nessun algoritmo può ricostruire radici precise se i dati non permettono neppure di stabilire il segno del discriminante. Leonilde riconosce un problema simile nel modello della foresta: nelle giornate in cui fotosintesi e respirazione quasi si pareggiano per un lungo tratto di temperature, il punto di pareggio diventa molto incerto. Nel modello della giornata limpida, invece, il problema è ben condizionato: la soluzione è $T=10+10\log_2(P/10)$, e un errore dell'1 per cento sulla fotosintesi $P=30$, cioè 0,3 unità, sposta la temperatura di pareggio di circa $10\cdot0{,}3/(30\ln2)\approx0{,}14$ gradi.

Anche i sistemi lineari possono essere sensibili. Le rette $x+y=2$ e $x+(1+\delta)y=2+\eta$, quasi parallele quando $\delta$ è piccolo, si incontrano in $y=\eta/\delta$: un errore $\eta$ nel termine noto viene moltiplicato per $1/\delta$. Per una matrice invertibile il rapporto fra il valore singolare massimo e il minimo, detto numero di condizionamento, limita l'amplificazione relativa degli errori del termine noto.

## La tangente come algoritmo {#newton}

Per risolvere l'equazione della foresta Benvenuta propone il metodo di Newton: si sostituisce il grafico con la tangente nel punto corrente e si prende l'intersezione della tangente con l'asse,
$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)},\qquad f'(x_n)\ne0.$$
Con $f'(T)=\ln2\cdot2^{(T-10)/10}$ e partendo da 20 gradi, gli iterati sono circa 27,213, poi 25,912, poi 25,84976, poi 25,849625. Le distanze dalla soluzione esatta, $10+10\log_23\approx25{,}849625$, valgono circa 1,36, poi 0,062, poi 0,00014, poi $6\cdot10^{-10}$: a ogni passo l'errore è all'incirca proporzionale al quadrato del precedente.

Benvenuta dimostra il fenomeno. Se $f$ ha derivata seconda continua attorno a una radice semplice $\alpha$ e in un intorno vale $|f'|\ge m>0$ e $|f''|\le M$, lo sviluppo di Taylor fra $x$ e $\alpha$ dà
$$|N(x)-\alpha|\le\frac M{2m}|x-\alpha|^2,$$
dove $N(x)$ è il passo di Newton. Nell'intorno abbastanza piccolo il numero di cifre corrette circa raddoppia a ogni passo. La stima è locale: il metodo può fallire partendo lontano. Per $x^3-2x+2$, da $x_0=0$ si ottiene $x_1=1$ e poi di nuovo $x_2=0$, in un ciclo che non si avvicina a nessuna radice, con tutte le divisioni lecite. Vicino a una radice multipla, come per $(x-2)^3$, la derivata si annulla nella radice, e l'errore si riduce soltanto di un fattore costante a ogni passo.

## Un intervallo che certifica {#certificato}

Soravi chiede come si sappia che le cifre sullo schermo sono corrette. Benvenuta usa la radice di 2, per la quale Newton applicato a $x^2-2$ dà $x_{n+1}=\frac12(x_n+2/x_n)$. Sottraendo $s=\sqrt2$ si ottiene l'identità esatta
$$x_{n+1}-s=\frac{(x_n-s)^2}{2x_n},$$
quindi dal primo passo in poi ogni iterato supera $s$, e allora $2/x_n$ sta sotto $s$. Partendo da 2 si hanno $\frac32$, $\frac{17}{12}$ e $\frac{577}{408}$, e l'ultimo passo racchiude la radice nell'intervallo
$$\frac{816}{577}\le\sqrt2\le\frac{577}{408},$$
di ampiezza $1/235416$. La garanzia viene da disuguaglianze esatte, senza conoscere la radice in anticipo. Romualdo aggiunge un avvertimento pratico: in un calcolo arrotondato bisogna arrotondare l'estremo inferiore verso il basso e il superiore verso l'alto, altrimenti l'intervallo scritto sullo schermo può diventare più stretto di quello vero e perdere il suo valore di certificato.

Lo stesso metodo vale per l'equazione della foresta e per ogni funzione continua e crescente: due valori in cui la funzione ha segni opposti racchiudono la radice. Per $x^3-x-1$, Newton suggerisce 1,32472; il calcolo esatto dà $f(1{,}3247)<0$ e $f(1{,}3248)>0$, e la radice sta fra i due.

## Stabile all'indietro {#indietro}

Benvenuta conclude con una distinzione che riguarda gli algoritmi. Un procedimento si dice stabile all'indietro quando il risultato calcolato è la soluzione esatta di un problema con dati poco diversi da quelli assegnati. Per la radice quadrata, un numero positivo $\tilde x$ è la radice esatta di $\tilde x^2$, e il residuo $\tilde x^2-a$ è proprio la perturbazione del dato. La stima
$$|\tilde x-\sqrt a|=\frac{|\tilde x^2-a|}{\tilde x+\sqrt a}\le\frac{|\tilde x^2-a|}{\tilde x}$$
unisce la lettura all'indietro e una garanzia in avanti. La stabilità dell'algoritmo lascia però intatta la sensibilità del problema: se il problema è mal condizionato, una piccola perturbazione dei dati produce comunque una grande variazione della soluzione. Leonilde riassume per la classe: prima si chiede quanto il problema amplifica gli errori, poi quanto l'algoritmo ne aggiunge, e infine si certifica il risultato con un argomento indipendente.

## Domande di controllo {#controllo}

::: esercizio Il bilancio con errori indipendenti [base]
Se gli errori sui due flussi, 0,30 e 0,28 unità, sono indipendenti e casuali con quelle deviazioni standard, quale deviazione standard ha il bilancio netto?
>>> soluzione
Le varianze si sommano: $\sqrt{0{,}30^2+0{,}28^2}\approx0{,}41$ unità, circa il 20 per cento del bilancio netto.
:::

::: esercizio Un residuo da interpretare [medio]
Per $f(x)=10^{-6}(x-3)$ e $\tilde x=3{,}2$, calcola il residuo e l'errore, e confrontali con quelli dell'equazione equivalente $10^6f(x)=0$.
>>> soluzione
Il residuo è $2\cdot10^{-7}$ e l'errore è $0{,}2$; poiché $|f'|=10^{-6}$, la stima del valor medio dà proprio $0{,}2$. Moltiplicando per $10^6$ il residuo diventa $0{,}2$, mentre radice ed errore restano uguali.
:::

::: esercizio Una piccola radice senza cancellazione [medio]
Per $b$ grande, la radice positiva di $x^2+bx-1=0$ è $(-b+\sqrt{b^2+4})/2$. Trova una forma che eviti la sottrazione fra numeri vicini.
>>> soluzione
Moltiplicando per il coniugato, $x_+=\dfrac2{b+\sqrt{b^2+4}}$. Il denominatore somma numeri positivi ed è vicino a $2b$, quindi $x_+\approx1/b$.
:::

::: esercizio Newton su una radice tripla [avanzato]
Applica Newton a $(x-2)^3$ partendo da $x_0=5$ e trova una formula per $x_n-2$.
>>> soluzione
Per $x\ne2$, $N(x)=x-\frac{(x-2)^3}{3(x-2)^2}=x-\frac{x-2}3$, quindi $x_{n+1}-2=\frac23(x_n-2)$ e $x_n-2=3\left(\frac23\right)^n$. La convergenza è lineare.
:::

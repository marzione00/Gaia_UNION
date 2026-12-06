---
id: m14
titolo: Sei limiti attorno ai camini di Osos
sottotitolo: Sei punti in cui i metodi del pianeta smettono di funzionare o promettono meno di quanto sembra: frazioni continue che non si ripetono, un grado giusto che non basta per costruire, una quintica senza formula, una fattorizzazione che si sdoppia, un sollevamento che chiede più della derivata e soluzioni locali che non diventano globali
tipo: limiti
livello: approfondisci
minuti: 40
luogo: raro:camini
concetti: frazioni continue e convergenti; grado di un'estensione e legge della torre; gruppo di Galois e risolubilità per radicali; fattorizzazione unica e teorema di Wilson; sollevamento di Hensel; interi p-adici e completezza
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafi «Il cubo doppio e un ostacolo di grado tre», «Il gruppo di Galois e i limiti delle formule», «Dalla divisione alla fattorizzazione», «Sollevare una radice da una cifra alla successiva» e «La correzione di Newton attraverso due distanze»; K. Conrad, «Selmer's example», note del corso di teoria dei numeri, University of Connecticut
---
## Pinnacoli con il cappello {#camini}

Fra le mesa a nord della colonia {{colonia}} si alzano otto pinnacoli di roccia tenera, alti fino a 19 metri, ciascuno coperto da un cappello di roccia più dura. Finché il cappello resiste, la colonna sotto resta in piedi; quando cade, la colonna si consuma in fretta e diventa un cono di detriti. Con una temperatura media di 7 gradi, l'acqua nelle fessure gela e disgela molte volte all'anno, e poiché gelando aumenta di volume di circa il nove per cento, allarga a poco a poco le fratture. Wanda Ricchiuti mostra alla classe di Ermelinda Saporiti un pinnacolo che ha perso il cappello da poco: la sua cima è già arrotondata.

Ermelinda propone di usare l'immagine per l'ultima lezione sul pianeta. Ogni metodo studiato regge finché regge la sua ipotesi, come una colonna sotto il suo cappello. Tolta l'ipotesi, il risultato a volte resta in piedi per altre ragioni e a volte crolla; in ogni caso perde la sua protezione. La classe elenca sei casi.

## Primo limite: frazioni che non si ripetono {#periodo}

La frazione continua di $\sqrt2$ ripete all'infinito lo stesso termine, $[1;2,2,2,\dots]$, e grazie a questa ripetizione i convergenti si generano con una regola fissa. Eulero dimostrò che ogni frazione continua periodica rappresenta un numero irrazionale che risolve un'equazione di secondo grado a coefficienti interi, e Lagrange dimostrò il viceversa. La periodicità caratterizza quindi gli irrazionali quadratici.

Per $\sqrt[3]2$ la frazione continua comincia con $[1;3,1,5,1,1,4,1,1,8,1,14,\dots]$, senza alcun periodo, perché il numero ha grado 3. Per $\pi$ comincia con $[3;7,15,1,292,\dots]$, e nessuna regola è nota. In questi casi i convergenti restano le migliori approssimazioni con denominatori piccoli, ma per calcolarli serve già un valore decimale preciso del numero. La regola veloce trovata per la radice di due non si estende alle radici cubiche.

## Secondo limite: un grado giusto che non basta {#grado}

Un numero costruibile con riga e compasso ha grado potenza di 2. Kesiro chiede se valga anche il contrario. Ermelinda scrive il polinomio $x^4-4x+2$. È irriducibile sui razionali, per il criterio di Eisenstein con il primo 2: tutti i coefficienti tranne il primo sono pari, e il termine noto non è divisibile per 4. Le sue radici hanno quindi grado 4, una potenza di 2. Eppure non sono costruibili. Il criterio esatto riguarda il campo di spezzamento: un numero è costruibile se e soltanto se il campo generato da tutti i suoi coniugati ha grado potenza di 2 sui razionali. Per $x^4-4x+2$ il gruppo di Galois è l'intero gruppo delle 24 permutazioni delle quattro radici, e il campo di spezzamento ha grado 24, che contiene il fattore 3.

La condizione sul grado è quindi necessaria e insufficiente. È lo stesso tipo di argomento che esclude la duplicazione del cubo, e serve a escludere; per costruire davvero, bisogna esibire la catena di radici quadrate.

## Terzo limite: una quintica senza formula {#quintica}

Il teorema di Abel e Ruffini dice che non esiste una formula per radicali valida per tutte le equazioni di quinto grado. Kesiro chiede un esempio concreto di equazione che nessuna formula risolve. Ermelinda scrive $x^5-x-1=0$. Il polinomio è irriducibile, e il suo gruppo di Galois è l'intero gruppo delle 120 permutazioni delle cinque radici. Questo gruppo non è risolubile, e quindi le radici non si scrivono a partire dai coefficienti con somme, prodotti, quozienti ed estrazioni di radici.

L'equazione ha comunque una radice reale, e il metodo di Newton la trova in pochi passi: partendo da 1, si ottengono circa 1,25, poi 1,1785, poi 1,1675, poi 1,16730. Il limite riguarda la forma della risposta: la radice esiste e si calcola con la precisione voluta, eppure nessuna scrittura per radicali la rappresenta.

## Quarto limite: una fattorizzazione che si sdoppia {#fattorizzazione}

Negli interi gaussiani la fattorizzazione è unica, grazie alla divisione con resto scelta per vicinanza. Kesiro prova a ripetere il ragionamento con i numeri $a+b\sqrt{-5}$, con $a$ e $b$ interi, la cui norma è $a^2+5b^2$. Ermelinda gli mostra due fattorizzazioni del numero 6:
$$6=2\cdot3=\big(1+\sqrt{-5}\big)\big(1-\sqrt{-5}\big).$$
Le norme dei quattro fattori sono 4, 9, 6 e 6. Un fattore proprio di uno di essi dovrebbe avere norma 2 o 3, ma $a^2+5b^2$ non assume mai questi valori. I quattro numeri sono quindi irriducibili, e $2$ non è associato né a $1+\sqrt{-5}$ né a $1-\sqrt{-5}$, perché le norme sono diverse. Il numero 6 ha due fattorizzazioni essenzialmente diverse.

La classe trova il punto in cui la prova si interrompe. Arrotondando le coordinate di un quoziente all'intero più vicino, l'errore al quadrato è al più $1/4+5\cdot1/4=3/2$, maggiore di 1: il resto può avere norma più grande del divisore, e la divisione con resto cade. Senza di essa cadono Bézout, il lemma di Euclide e l'unicità.

## Quinto limite: un sollevamento che chiede di più {#hensel}

Il sollevamento di Hensel richiede che la derivata nella radice iniziale non sia divisibile per $p$. Per le radici quadrate fra gli interi 2-adici la condizione non vale mai, perché la derivata di $x^2-a$ è $2x$, sempre pari. Eppure 17 ha una radice quadrata fra gli interi 2-adici, mentre 3 no. Il criterio semplice tace, e serve una versione più forte del lemma: se il valore assoluto $p$-adico di $f(r)$ è minore del quadrato del valore assoluto di $f'(r)$, una radice esiste. Per $x^2-17$ con $r=1$ si ha $|f(1)|_2=|-16|_2=1/16$ e $|f'(1)|_2^2=|2|_2^2=1/4$, e la condizione è soddisfatta. Per $x^2-3$, invece, ogni dispari ha quadrato congruo a 1 modulo 8, mentre 3 è congruo a 3, e la radice manca. La versione semplice del lemma, studiata all'avamposto, è comoda ma copre soltanto una parte dei casi.

## Sesto limite: locale e globale {#locale}

L'equazione $x^2=-1$ ha una radice fra gli interi 5-adici, costruita cifra per cifra, e nessuna radice razionale. Una soluzione in un campo $p$-adico non garantisce quindi una soluzione razionale. Viceversa, una soluzione razionale dà soluzioni in tutti i campi $p$-adici e nei reali. Il principio locale e globale chiede quando valga il ritorno. Per le equazioni quadratiche omogenee il ritorno vale, per il teorema di Hasse e Minkowski: se l'equazione ha soluzioni non nulle nei reali e in ogni campo $p$-adico, ne ha una razionale.

Per le cubiche il ritorno può mancare. Nel 1957 Ernst Selmer mostrò che l'equazione
$$3x^3+4y^3+5z^3=0$$
ha soluzioni non nulle nei reali e in ogni campo $p$-adico, e soltanto la soluzione nulla fra i razionali. Le soluzioni locali si costruiscono quasi tutte con il sollevamento di Hensel; l'assenza della soluzione razionale richiede invece la teoria dei numeri algebrici. Controllare tutte le congruenze non basta a trovare una soluzione razionale.

## Che cosa resta {#bilancio}

Ogni metodo del pianeta ha il suo cappello. La regola rapida dei convergenti vive della periodicità, che appartiene ai soli irrazionali quadratici. Il grado potenza di 2 esclude le costruzioni impossibili senza garantire quelle possibili. Il gruppo di Galois può vietare le formule e lascia intatto il calcolo numerico. La fattorizzazione unica dipende dalla divisione con resto. Il sollevamento di Hensel nella forma semplice chiede una derivata invertibile, e la sua versione forte copre più casi. Le soluzioni locali sono necessarie per una soluzione razionale, e in generale insufficienti.

## Domande di controllo {#controllo}

::: esercizio Il criterio di Eisenstein [base]
Verifica che $x^4-4x+2$ soddisfa il criterio di Eisenstein con il primo 2, e spiega che cosa se ne deduce sul grado delle sue radici.
>>> soluzione
I coefficienti dopo il primo sono 0, 0, $-4$ e 2, tutti pari, e il termine noto 2 non è divisibile per 4. Il polinomio è irriducibile, e ogni sua radice ha grado 4 sui razionali.
:::

::: esercizio Norme che mancano [medio]
Mostra che nessun numero $a+b\sqrt{-5}$ con $a$, $b$ interi ha norma 2 o 3.
>>> soluzione
Se $b\ne0$, la norma $a^2+5b^2$ è almeno 5. Se $b=0$, la norma è un quadrato, e né 2 né 3 sono quadrati.
:::

::: esercizio Una radice quadrata 2-adica [avanzato]
Stabilisci per quali dispari $a$ fra 1 e 15 la versione forte del lemma garantisce una radice quadrata 2-adica partendo da $r=1$.
>>> soluzione
Serve $|1-a|_2<|2|_2^2=1/4$, cioè $1-a$ divisibile per 8: $a=1$ e $a=9$. Gli altri sono privi di radice quadrata 2-adica, perché il quadrato di un dispari è sempre congruo a 1 modulo 8.
:::

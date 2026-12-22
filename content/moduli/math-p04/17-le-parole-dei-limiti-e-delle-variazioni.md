---
id: m17
titolo: Le parole dei limiti e delle variazioni
sottotitolo: Glossario ragionato dei termini del calcolo incontrati nei moduli del pianeta, dalla tolleranza al gradiente, con il significato di ogni termine, un esempio preso dai luoghi visitati e l'errore che si commette più spesso
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: convergenza e tolleranza; limite di una funzione; completezza dei reali; continuità e teorema dei valori intermedi; massimi e minimi su un intervallo chiuso; derivata come approssimazione lineare; regole di derivazione e regola della catena; teorema del valor medio e stime; derivata seconda e convessità; formula di Taylor e ordine dell'errore; esponenziale e legge di composizione; somme di Riemann e integrale; teorema fondamentale del calcolo; sostituzione e integrazione per parti; equazioni differenziali del primo ordine; equazioni separabili, esistenza e unicità; oscillazioni ed equazioni del secondo ordine; derivate parziali e gradiente
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi da «Una precisione assegnata prima dell'approssimazione» a «Più variabili e la lingua delle equazioni di campo»
---
Durante il percorso Ninfa Bellagamba ha annotato, accanto a ogni nuovo termine, che cosa succede quando una grandezza diventa molto piccola o molto grande, la domanda che faceva sempre. Gilberta Mazzocchi l'ha aiutata a ricavarne trenta voci per la scuola della colonia {{colonia}}. Ciascuna spiega il significato del termine, lo illustra con un esempio tratto dai luoghi del pianeta e, quando è il caso, segnala l'equivoco più diffuso.

## Come sono ordinate le voci {#ordine}

L'ordine è quello in cui i termini compaiono nei capitoli. Il primo gruppo raccoglie le parole dei limiti e dei numeri reali, il secondo quelle della continuità e della derivata, il terzo quelle delle stime e delle approssimazioni. Il quarto gruppo riguarda l'accumulazione e l'integrale, il quinto le equazioni differenziali e le funzioni di più variabili. Dentro ogni gruppo si comincia dalle nozioni di base e si arriva a quelle che le usano.

## Limiti e numeri reali {#limiti}

**Tolleranza.** Il numero positivo $\varepsilon$ che fissa quanto un'approssimazione può distare dal valore cercato. Si sceglie prima, e tutto il resto si adatta: per il regolatore dei processori, una tolleranza di 0,1 gradi richiedeva 15 cicli, una di 0,01 gradi 150.

**Successione convergente.** Una successione $(a_n)$ tende a $L$ se per ogni tolleranza esiste un indice dopo il quale tutti i termini distano da $L$ meno della tolleranza. L'indice dipende dalla tolleranza; chiedere un unico indice per tutte le tolleranze è l'errore più frequente.

**Limite di una funzione.** Il valore $L$ a cui si avvicina $f(x)$ quando $x$ si avvicina ad $a$, senza mai considerare $x=a$. Il rapporto $(x^2-1)/(x-1)$ non ha valore in 1, eppure il suo limite è 2. Una scrittura $0/0$ segnala un calcolo da fare, e il limite può esistere.

**Estremo superiore.** Il più piccolo dei numeri maggiori o uguali a tutti gli elementi di un insieme. Può restare fuori dall'insieme: per l'intervallo aperto da 0 a 1 è 1, e l'intervallo è privo di massimo.

**Completezza.** La proprietà dei reali per cui ogni insieme non vuoto e limitato superiormente ha un estremo superiore. Garantisce che le successioni crescenti e limitate convergano e che la bisezione trovi davvero un punto: fra i razionali, $\sqrt2$ manca.

**Proprietà archimedea.** Per ogni numero reale esiste un naturale più grande. È ciò che permette di trovare un indice oltre il quale $1/n$ è minore di qualunque tolleranza.

## Continuità e derivata {#derivata}

**Funzione continua.** Una funzione definita in $a$ il cui limite in $a$ è il valore $f(a)$. Il suo grafico, su un intervallo, si traccia senza staccare la matita; nei casi difficili, però, decide la definizione, e il disegno può ingannare.

**Teorema dei valori intermedi.** Una funzione continua su un intervallo assume ogni valore compreso fra due suoi valori. Ha permesso di trovare l'altezza del quarto di serbatoio sferico. Serve la continuità e serve che il dominio sia un intervallo di reali.

**Bisezione.** Il metodo che dimezza a ogni passo un intervallo ai cui estremi una funzione continua ha segni opposti. Dopo $n$ passi lo zero è noto entro la lunghezza iniziale divisa per $2^n$: dieci passi bastano per un millesimo.

**Teorema di Weierstrass.** Una funzione continua su un intervallo chiuso e limitato raggiunge un massimo e un minimo. Su un intervallo aperto il massimo o il minimo possono mancare, come per $x(2-x)$, il cui minimo sparisce togliendo gli estremi.

**Derivata.** Il limite dei rapporti incrementali, la velocità istantanea di variazione: per la piastra della stazione Lomar, $-0{,}3$ gradi al minuto all'inizio dell'eclissi. È la parte lineare della variazione, e la tangente è la migliore retta vicino al punto di contatto.

**Regola della catena.** La derivata di una funzione composta è il prodotto delle derivate: $(f\circ g)'=f'(g)\cdot g'$. Dimenticare il fattore interno, come nel quaderno dell'Excubitorium Elli, dava nell'istante controllato metà del valore giusto.

## Stime e approssimazioni {#stime}

**Teorema del valor medio.** Per una funzione continua su $[a,b]$ e derivabile all'interno, esiste un punto con derivata uguale alla pendenza della secante. Il teorema dice che il punto esiste, e lascia aperto dove si trovi.

**Stima con la derivata.** Se $|f'|\le K$ su un intervallo, i valori di $f$ in due punti differiscono al più di $K$ per la distanza dei punti. Con $K=0{,}3$ gradi al minuto, un salto di 2 gradi in un minuto rivelava un sensore guasto.

**Derivata seconda.** La derivata della derivata: misura come cambia la pendenza, e per una posizione è l'accelerazione. Un punto con derivata nulla e derivata seconda positiva è un minimo.

**Convessità.** La proprietà di un grafico curvato verso l'alto, con derivata seconda positiva. Un calo che rallenta ha un grafico convesso e resta un calo: la riserva d'acqua scendeva anche quando la curva sembrava girare verso l'alto.

**Formula di Taylor.** L'espressione di una funzione come tangente più un resto, che con una derivata seconda limitata da $M$ è al più $M(x-a)^2/2$. Precisa quanto si sbaglia sostituendo una curva con la sua tangente.

**Ordine dell'errore.** Il modo in cui un errore diminuisce al diminuire di un passo $h$: proporzionale a $h$ per i rettangoli e per il rapporto in avanti, a $h^2$ per i trapezi e per il rapporto centrato. Si scrive $O(h)$ oppure $O(h^2)$.

## Accumulazione {#integrale}

**Somma di Riemann.** La somma dei prodotti fra i valori di una funzione in punti scelti e le lunghezze dei sottointervalli corrispondenti. Le vasche delle Scalae Danor, in sezione, ne sono un'immagine.

**Integrale definito.** Il numero a cui tendono le somme di Riemann quando la partizione diventa sempre più fine, comunque si scelgano i punti. Tiene conto del segno: l'integrale della velocità è lo spostamento, e la distanza percorsa richiede il valore assoluto.

**Primitiva.** Una funzione la cui derivata è la funzione data. Due primitive sullo stesso intervallo differiscono per una costante; su un dominio fatto di due pezzi, la costante può essere diversa in ciascun pezzo.

**Teorema fondamentale del calcolo.** La funzione di accumulazione ha per derivata la funzione integrata, e l'integrale definito è la differenza dei valori di una primitiva agli estremi. Sommare variazioni locali restituisce la variazione totale.

**Sostituzione.** La tecnica di integrazione che nasce dalla regola della catena: $\int_0^1 2x\,e^{x^2}dx=e-1$. Ogni primitiva trovata si controlla derivandola.

**Integrazione per parti.** La tecnica che nasce dalla regola del prodotto: $\int_0^1 x\,e^x\,dx=\bigl[x\,e^x\bigr]_0^1-\int_0^1e^x\,dx=1$. Sposta la derivata da un fattore all'altro.

## Equazioni e più variabili {#equazioni}

**Equazione differenziale.** Una legge che lega una funzione incognita alle sue derivate, come $y'=-k(y-b)$ per il campione di basalto. Le soluzioni sono funzioni, e una legge da sola ne ammette in genere infinite.

**Condizione iniziale.** Il valore assegnato alla funzione, ed eventualmente alle sue derivate, in un istante, che sceglie una soluzione fra quelle ammesse. Un'equazione del secondo ordine ne richiede due, posizione e velocità.

**Equazione separabile.** Un'equazione del tipo $y'=a(t)\,b(y)$, che si risolve portando da una parte i termini in $y$ e dall'altra quelli in $t$. Prima di dividere per $b(y)$ si cercano le soluzioni costanti, che altrimenti andrebbero perse.

**Unicità della soluzione.** La proprietà per cui una sola soluzione passa per un dato iniziale. Vale quando la legge varia in modo abbastanza regolare; fallisce per $y'=2\sqrt{|y|}$ in zero, e per questo un serbatoio vuoto non dice da quando è vuoto.

**Equazione caratteristica.** L'equazione algebrica $ar^2+br+c=0$ che si ottiene cercando soluzioni $e^{rt}$ di $ay''+by'+cy=0$. Radici reali distinte, una radice doppia o radici complesse danno le tre famiglie di soluzioni del sismometro.

**Gradiente.** Il vettore delle derivate parziali di una funzione di più variabili, ciascuna calcolata tenendo ferme le altre. Indica la direzione di crescita più rapida; per fidarsi della sua approssimazione lineare servono derivate parziali continue.

## Per verificare le voci {#verifica}

::: esercizio Due voci a confronto [base]
Spiega con un esempio la differenza fra il teorema di Weierstrass e il teorema dei valori intermedi.
>>> soluzione
Per $x(2-x)$ su $[0,2]$, Weierstrass garantisce un massimo e un minimo, 1 e 0. Il teorema dei valori intermedi garantisce che ogni valore fra 0 e 1, per esempio 0,5, sia assunto in qualche punto dell'intervallo. Il primo parla degli estremi, il secondo di ciò che sta fra due valori.
:::

::: esercizio Quale voce chiarisce [base]
Un manifesto annuncia che la riserva d'acqua si sta riprendendo perché «il calo rallenta». Quali voci del glossario aiutano a valutare l'annuncio?
>>> soluzione
«Convessità», perché un calo che rallenta ha un grafico convesso e resta un calo, e «Derivata», perché la riserva scende finché la sua derivata è negativa. Anche «Teorema fondamentale del calcolo» aiuta: la quantità futura è quella attuale più l'integrale della velocità.
:::

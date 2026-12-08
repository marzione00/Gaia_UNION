---
id: m08
titolo: Il quaderno sotto la frana
sottotitolo: Nel quaderno di calcolo di un avamposto sepolto in parte da una frana, sei errori sugli zeri e sui segni: una cancellazione che dimentica il dominio, uno zero doppio trattato come un attraversamento, un coefficiente nullo saltato nella regola di Ruffini, la regola di Cartesio letta come una promessa, un candidato razionale dimenticato e una disequazione divisa per un fattore di segno ignoto
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: cancellazioni e punti esclusi; cambiamento di segno e parità della molteplicità; regola di Ruffini; regola dei segni di Cartesio; criterio delle radici razionali; disequazioni polinomiali
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafi «Molteplicità e cambiamento di segno», «Radici razionali e fattori quadratici» e «Cancellazioni e punti esclusi», ed esercizi svolti A.02, A.04, A.07, A.10 e A.11
---
## L'avamposto sepolto {#avamposto}

L'Excubitorium Lone fu abbandonato ventisette anni fa. Dopo una stagione di piogge intense una frana coprì la strada e i moduli più bassi, e la colonia {{colonia}} decise di non riaprirlo. Nei moduli alti, ancora accessibili, gli strumenti sono rimasti dove erano, sotto uno strato di polvere scesa dalle colline. Tiberio Sangalli, che studia l'erosione dei versanti, vi ha recuperato il quaderno di calcolo dei ricercatori, pieno dei modelli con cui tentavano di prevedere le frane. Lo porta alla scuola, perché Graziella Ingrassia gli ha chiesto materiale per una lezione sugli errori.

Il quaderno è scritto con cura, e contiene sei errori. La classe deve trovarli, spiegarli e indicare per ciascuno il controllo che li avrebbe rivelati.

## Primo errore: il punto escluso {#escluso}

Una pagina risolve $\dfrac{x^2-9}{x-3}=6$. Il ricercatore scompone $x^2-9=(x-3)(x+3)$, semplifica e ottiene $x+3=6$, cioè $x=3$, e lo scrive come soluzione. La frazione, però, è definita soltanto per $x\neq3$, dove il denominatore è diverso da zero: la semplificazione vale sul dominio, e il valore trovato ne è escluso. L'equazione non ha soluzioni. Il controllo è scrivere il dominio prima di semplificare, e sostituire la soluzione trovata nell'equazione originale: in $x=3$ la frazione diventa $0/0$, priva di valore.

## Secondo errore: lo zero doppio attraversato {#doppio}

Un'altra pagina risolve $(x-2)^2(x+1)>0$. Il ricercatore segna gli zeri $-1$ e 2, e alterna i segni a ogni zero: positivo a destra di 2, negativo fra $-1$ e 2, positivo a sinistra di $-1$. La soluzione che scrive è $(-\infty;-1)\cup(2;+\infty)$. L'alternanza vale soltanto per gli zeri di molteplicità dispari. Il fattore $(x-2)^2$ è positivo da entrambe le parti di 2, e il segno del prodotto, per $x\neq2$, è quello di $x+1$: positivo per $x>-1$. La soluzione corretta è $(-1;2)\cup(2;+\infty)$, cioè tutti gli $x>-1$ tranne 2, dove il prodotto vale zero e la disuguaglianza stretta non è soddisfatta. Il controllo è un valore di prova: $x=0$ dà $4\cdot1=4>0$, e smentisce il segno negativo fra $-1$ e 2.

## Terzo errore: il coefficiente nullo dimenticato {#ruffini}

Per dividere $x^3-7x+6$ per $x-1$, il ricercatore scrive nella tabella di Ruffini i coefficienti 1, $-7$, 6, dimenticando che manca il termine in $x^2$. Ottiene la riga 1, $-6$, 0, e conclude che il quoziente è $x-6$. Il quoziente di un polinomio di terzo grado diviso per uno di primo grado deve avere grado due: già questo segnala l'errore. Con i coefficienti completi, 1, 0, $-7$, 6, la riga diventa 1, 1, $-6$, 0, e il quoziente è $x^2+x-6=(x+3)(x-2)$. Il polinomio si scompone in $(x-1)(x-2)(x+3)$. Il controllo è contare i coefficienti: un polinomio di grado $n$ ne ha $n+1$, compresi quelli nulli.

## Quarto errore: Cartesio come promessa {#cartesio}

Per $x^2-2x+3$ il quaderno conta due variazioni di segno e scrive: «due radici positive». La regola di Cartesio dice che le radici positive sono due oppure zero, cioè il numero di variazioni o un numero inferiore di una quantità pari. Il discriminante, $4-12=-8$, è negativo: il polinomio non ha radici reali, e le radici positive sono zero. Il controllo è ricordare che la regola dà un limite superiore e la parità del numero, e che un calcolo diretto deve decidere fra le possibilità.

## Quinto errore: il candidato dimenticato {#candidato}

Per $2x^3+3x^2-1$ il ricercatore elenca i candidati razionali $\pm1$, trova lo zero $-1$ e scrive che le altre radici «sono irrazionali». Il criterio delle radici razionali chiede numeratori che dividono il termine noto e denominatori che dividono il coefficiente principale, qui 2: i candidati sono $\pm1$ e $\pm\tfrac12$. Con $x=\tfrac12$ si ottiene $\tfrac14+\tfrac34-1=0$. Ruffini con la radice $-1$ dà il quoziente $2x^2+x-1=(2x-1)(x+1)$, e il polinomio è $(x+1)^2(2x-1)$: $-1$ è uno zero doppio e $\tfrac12$ uno zero semplice, entrambi razionali. Il controllo è scrivere i candidati con entrambe le condizioni, e calcolare il discriminante del quoziente prima di dichiararlo irriducibile: qui vale $1+8=9$, un quadrato perfetto.

## Sesto errore: la divisione per un fattore di segno ignoto {#divisione}

L'ultima pagina risolve $(x-4)(x+1)>2(x-4)$. Il ricercatore divide entrambi i membri per $x-4$ e ottiene $x+1>2$, cioè $x>1$. Dividere una disequazione per una quantità ne conserva il verso soltanto se la quantità è positiva, e $x-4$ cambia segno in 4. La strada corretta porta tutto da una parte e raccoglie: $(x-4)(x+1)-2(x-4)>0$, cioè $(x-4)(x-1)>0$. Il prodotto è positivo fuori dalle radici: $x<1$ oppure $x>4$. Il risultato del quaderno includeva, per esempio, $x=2$, dove il primo membro vale $-6$ e il secondo $-4$, e la disuguaglianza è falsa. Il controllo è non dividere mai per un'espressione con la variabile senza studiarne il segno, e provare un valore della soluzione trovata.

## Una pagina corretta {#corretta}

Fra le pagine sbagliate ce n'è una esemplare, e Graziella la mostra alla classe come modello. Il ricercatore doveva stabilire per quali valori dell'indice di pioggia $p$ il suo indicatore di instabilità $\dfrac{(p-1)(p-6)}{p-4}$ fosse positivo o nullo. Scrive per prima cosa il dominio, $p\neq4$; poi elenca i punti critici in ordine, 1, 4 e 6; costruisce la tabella con i segni di $p-1$, $p-6$ e $p-4$ in ciascuno dei quattro intervalli; e moltiplica i segni. Ottiene negativo per $p<1$, positivo fra 1 e 4, negativo fra 4 e 6, positivo oltre 6. Aggiunge gli zeri del numeratore, 1 e 6, che appartengono al dominio, ed esclude 4. La soluzione, $[1;4)\cup[6;+\infty)$, è seguita da un controllo: con $p=2$ l'indicatore vale $\tfrac{1\cdot(-4)}{-2}=2$, positivo, come previsto. In margine il ricercatore annota che il valore 4 dell'indice corrisponde a un evento mai osservato, e che il modello lì perde senso. Ilde osserva che la pagina corretta segue gli stessi passi che, saltati, hanno prodotto gli errori delle altre.

## Da dove vengono gli errori {#origine}

Graziella raggruppa gli errori in tre famiglie. Il primo e il sesto dimenticano una condizione sulla variabile: il dominio della frazione, il segno del fattore per cui si divide. Il secondo e il quarto applicano una regola oltre le sue ipotesi: l'alternanza dei segni senza guardare la molteplicità, la regola di Cartesio come se desse il numero esatto. Il terzo e il quinto sono errori di elenco: un coefficiente nullo saltato, un denominatore dimenticato. Per tutti il controllo più efficace è lo stesso: un valore di prova sostituito nell'espressione originale.

Tiberio aggiunge un'osservazione sui modelli del quaderno. Anche le pagine giuste prevedevano le frane soltanto in parte: le piogge di quella stagione superarono ogni valore registrato prima, e i polinomi dei ricercatori, costruiti sui dati degli anni precedenti, tacevano su tutto ciò che stava oltre quei dati. Un calcolo corretto su un modello che non copre il caso reale resta un calcolo corretto, e una previsione sbagliata.

## Che cosa resta {#bilancio}

Una frazione si semplifica sul suo dominio, e le soluzioni vanno confrontate con i punti esclusi. Il segno si alterna soltanto agli zeri di molteplicità dispari. Nella regola di Ruffini si scrivono tutti i coefficienti, anche quelli nulli. La regola di Cartesio dà possibilità, mai certezze. I candidati razionali hanno numeratori dal termine noto e denominatori dal coefficiente principale. Una disequazione non si divide per un'espressione di segno ignoto. Tiberio riporta il quaderno all'archivio, con le correzioni della classe allegate.

## Domande di controllo {#controllo}

::: esercizio Un'equazione fratta [base]
Risolvi $\dfrac{x^2-1}{x+1}=-2$.
>>> soluzione
Dominio $x\neq-1$. Sul dominio la frazione vale $x-1$, e $x-1=-2$ dà $x=-1$, escluso. Nessuna soluzione.
:::

::: esercizio Ruffini completo [base]
Dividi $x^3-4x+3$ per $x-1$ con la regola di Ruffini.
>>> soluzione
Coefficienti 1, 0, $-4$, 3. Riga: 1, 1, $-3$, resto 0. Quoziente $x^2+x-3$.
:::

::: esercizio Una disequazione da non dividere [base]
Risolvi $x(x-3)\ge2x$.
>>> soluzione
$x(x-3)-2x\ge0$, cioè $x(x-5)\ge0$: soluzione $x\le0$ oppure $x\ge5$. Dividendo per $x$ si sarebbe perso l'intervallo dei negativi.
:::

::: esercizio Cartesio sotto controllo [base]
Applica la regola di Cartesio a $x^3+2x^2+x+5$. Quante radici positive ha?
>>> soluzione
Segni $+$, $+$, $+$, $+$: nessuna variazione, quindi nessuna radice positiva. Infatti per $x>0$ tutti i termini sono positivi.
:::

::: esercizio Il candidato frazionario [base]
Verifica che $\tfrac13$ è una radice di $3x^3-x^2+3x-1$ e scomponi il polinomio.
>>> soluzione
$3\cdot\tfrac1{27}-\tfrac19+1-1=0$. Raccogliendo: $x^2(3x-1)+(3x-1)=(3x-1)(x^2+1)$. L'unica radice reale è $\tfrac13$.
:::

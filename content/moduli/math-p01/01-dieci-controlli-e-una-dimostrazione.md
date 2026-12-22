---
id: m01
titolo: Dieci controlli e una dimostrazione
sottotitolo: Capitolo di base sul passaggio dai controlli alle dimostrazioni, dalle porte logiche dei bioreattori alla somma dei numeri dispari, per imparare l'algebra booleana, il sommatore binario, il controllo esaustivo, il principio di induzione e le definizioni ricorsive fino alle torri di Hanoi
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: algebra booleana; sommatore binario; controllo esaustivo su un dominio finito; principio di induzione; induzione forte; definizione ricorsiva; torri di Hanoi e ottimalità
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafi «Dalla logica a un circuito che somma» e «Una dimostrazione che accompagna il successore», con il sottoparagrafo «Una regola ricorsiva può contenere un'intera famiglia»
---
## La valvola dei bioreattori {#valvola}

Nella colonia {{colonia}} i bioreattori lavorano giorno e notte: colture di microrganismi che trasformano l'anidride carbonica e la luce in cibo e ossigeno. Ogni reattore ha una valvola che lascia entrare l'aria esterna, e Nazzareno Pagliarani, il tecnico che cura i circuiti di controllo, spiega alla classe la regola con cui la valvola si apre. Deve aprirsi quando la pressione interna è nei limiti e la temperatura della coltura è nei limiti, oppure quando un operatore preme il comando manuale.

Il circuito non conosce le parole «e» e «oppure». Conosce soltanto due stati, acceso e spento, che la matematica indica con 1 e 0. Una proposizione vera vale 1, una falsa vale 0. Cesira Bellincioni, l'insegnante, scrive alla lavagna come le tre operazioni della logica diventano operazioni fra numeri. La negazione di $a$ è $1-a$: scambia 0 e 1. La congiunzione di $a$ e $b$ è il prodotto $ab$, che vale 1 soltanto quando entrambi i fattori valgono 1. La disgiunzione inclusiva, il «oppure» che ammette anche il caso in cui entrambe le condizioni sono vere, è $a+b-ab$: se $a$ e $b$ valgono entrambi 1, la somma darebbe 2, e il termine $-ab$ la riporta a 1.

Taoni, la studentessa che viene dal {{villaggio}} e frequenta la scuola della colonia, prova le formule su numeri qualsiasi: con $a=0{,}5$ e $b=0{,}5$, la disgiunzione darebbe $0{,}75$. Cesira chiarisce che le formule valgono per ingressi uguali a 0 o a 1, e che fuori da quei due valori perdono il loro significato logico. La struttura formata da queste operazioni su $\{0;1\}$ si chiama algebra booleana, dal nome del matematico inglese George Boole, che a metà dell'Ottocento propose di trattare il ragionamento con regole di calcolo.

La regola della valvola, con $p$ per la pressione, $t$ per la temperatura e $m$ per il comando manuale, diventa $(p\wedge t)\vee m$, dove $\wedge$ indica la congiunzione e $\vee$ la disgiunzione. In numeri: $pt+m-ptm$.

## Otto casi, una dimostrazione {#esaustivo}

Nazzareno vuole semplificare il circuito di un altro reattore, dove la regola è scritta come $p\wedge(t\vee m)$. Gli conviene sostituirla con $(p\wedge t)\vee(p\wedge m)$, che usa porte già montate. Le due regole danno sempre la stessa risposta?

Taoni chiede quanti casi bisogna provare. Ogni ingresso vale 0 oppure 1, e gli ingressi sono tre: le combinazioni sono $2\cdot2\cdot2=8$. La classe compila la tabella, che i logici chiamano tavola di verità, e trova le stesse uscite in tutte e otto le righe. Cesira sottolinea un fatto che tornerà per tutto il percorso: qui il controllo di tutti i casi è una dimostrazione, perché i casi possibili sono esattamente otto e sono stati provati tutti. La legge che si è appena verificata si chiama proprietà distributiva della congiunzione rispetto alla disgiunzione, e la sua dimostrazione per controllo esaustivo è completa.

Lo stesso metodo diventa impraticabile quando i casi crescono. Con trenta ingressi le combinazioni sono $2^{30}$, più di un miliardo; con sessanta, più di un miliardo di miliardi. Un controllo esaustivo resta una dimostrazione in linea di principio, ma servono altri strumenti quando i casi sono troppi, e soprattutto quando sono infiniti.

## Sommare con le porte {#sommatore}

Nazzareno mostra poi come le porte logiche fanno aritmetica. Per sommare due cifre binarie $a$ e $b$ servono due uscite: la cifra delle unità $s$ e il riporto $c$, con $a+b=s+2c$. Il riporto vale 1 soltanto quando $a=b=1$, quindi $c=ab$. La cifra $s$ vale 1 quando uno solo dei due ingressi vale 1: questa operazione si chiama disgiunzione esclusiva e si indica con $a\oplus b$. Si costruisce con le porte già viste, come $(a\vee b)\wedge\neg(a\wedge b)$: «almeno uno, esclusi i due insieme».

Con $a=b=1$ il circuito dà $s=0$ e $c=1$, cioè la scrittura binaria 10, che è il numero due. Questo circuito si chiama semisommatore. Per sommare numeri di molte cifre serve anche il riporto che arriva dalla colonna precedente. Il sommatore completo somma prima $a$ e $b$, poi aggiunge il riporto $r$: la cifra è $(a\oplus b)\oplus r$, e il nuovo riporto è $(a\wedge b)\vee\big(r\wedge(a\oplus b)\big)$. I due casi che producono il riporto si escludono a vicenda, perché quando $a=b=1$ si ha $a\oplus b=0$. Mettendo in fila otto sommatori completi si sommano numeri di otto cifre binarie: ogni cifra della somma è una piccola funzione di tre ingressi, verificabile con una tavola di otto righe.

## Dieci controlli {#dieci}

Il giorno dopo Cesira porta in classe una scatola di sassolini e li dispone a quadrati: un sassolino, poi un quadrato di quattro, poi uno di nove. Per passare dal quadrato di lato $n$ a quello di lato $n+1$ si aggiungono una riga di $n$ sassolini, una colonna di $n$ e l'angolo nuovo, cioè $2n+1$ sassolini: un numero dispari. Il disegno suggerisce una regola: la somma dei primi $n$ numeri dispari è $n^2$.

Taoni la controlla: $1=1$, $1+3=4$, $1+3+5=9$, e così via fino a $n=10$, dove la somma dei primi dieci dispari dà 100. Dieci controlli riusciti. Basta? Cesira risponde con un esempio che la classe incontrerà di nuovo. Il polinomio $n^2+n+41$ dà un numero primo per $n=0,1,2,\dots,39$: quaranta controlli riusciti. Per $n=40$ dà $1681=41^2$, che è composto. Nessun numero di controlli, per quanto grande, garantisce il caso successivo: i naturali sono infiniti, mentre i controlli sono sempre in numero finito.

## Il principio di induzione {#induzione}

Per dimostrare la regola dei dispari per tutti gli $n$ serve un ragionamento che segua la costruzione dei naturali, nella quale ogni numero si ottiene dal precedente aggiungendo 1. Si chiama $P(n)$ l'affermazione
$$1+3+5+\dots+(2n-1)=n^2.$$
Per $n=1$ è vera. Poi si suppone che sia vera per un certo $n$, senza fissarne il valore, e si aggiunge a entrambi i membri il dispari successivo, $2n+1$:
$$1+3+\dots+(2n-1)+(2n+1)=n^2+2n+1=(n+1)^2.$$
Così si è dimostrato che $P(n)$ implica $P(n+1)$, per ogni $n\ge1$. Il principio di induzione permette di unire questo passo al caso iniziale e di concludere che $P(n)$ vale per tutti i naturali positivi. Il principio è una proprietà fondamentale dei naturali, e si assume quando li si costruisce.

Taoni nota che il passo induttivo è proprio il disegno dei sassolini, scritto per un quadrato qualsiasi invece che per il quadrato di lato 3. Cesira insiste su due punti. Nell'ipotesi induttiva si suppone vero un solo caso, quello di indice $n$, per dimostrare il successivo; la conclusione universale arriva soltanto alla fine. E servono entrambe le parti. L'affermazione falsa «$n>n+1$» soddisfa il passo, perché se un caso fosse vero lo sarebbe anche il successivo, ma nessun caso è vero e la catena non comincia. Viceversa, controllare il primo caso senza il passo lascia la catena interrotta dopo il primo anello.

## Induzione forte {#forte}

A volte per dimostrare un caso servono tutti i precedenti. Taoni vuole dimostrare che ogni intero $m\ge2$ è un prodotto di numeri primi. Se $m$ è primo, è un prodotto con un solo fattore. Se è composto, si scrive $m=ab$ con $a$ e $b$ fra 2 e $m-1$. Supponendo che tutti gli interi minori di $m$ siano prodotti di primi, lo sono anche $a$ e $b$, e moltiplicando le loro scomposizioni si ottiene quella di $m$. Il caso iniziale $m=2$ avvia la catena. Questo ragionamento si chiama induzione forte, e segue dal principio ordinario applicato all'affermazione «tutti i casi fino a $n$ sono veri». Cesira precisa che si è dimostrata l'esistenza della scomposizione; la sua unicità, a meno dell'ordine dei fattori, richiede un argomento sulla divisibilità che qui manca.

## Regole ricorsive e torri di Hanoi {#hanoi}

Una definizione ricorsiva dà uno o più valori iniziali e una regola per ricavare i successivi dai precedenti. Con $a_0=1$ e $a_{n+1}=2a_n$ si ottengono 1, 2, 4, 8, e l'induzione dimostra che $a_n=2^n$. La regola ricorsiva descrive un procedimento passo per passo; la formula esplicita dà un termine qualsiasi senza calcolare i precedenti.

Nazzareno ha in laboratorio un gioco con tre pioli e una pila di dischi di diametri diversi, dal più grande in basso al più piccolo in alto: le torri di Hanoi. Si sposta un disco alla volta, senza mai mettere un disco sopra uno più piccolo, e si vuole portare l'intera torre dal primo al terzo piolo. Il procedimento ricorsivo è questo: si portano i primi $n-1$ dischi sul piolo di mezzo, si sposta il disco più grande sul terzo, si riportano gli $n-1$ dischi sopra di esso. Se $T_n$ è il numero di mosse, allora $T_0=0$ e $T_n=2T_{n-1}+1$.

Taoni calcola 1, 3, 7, 15, 31 e riconosce la regola: aggiungendo 1 si ottengono le potenze di 2. Infatti, posto $U_n=T_n+1$, la relazione diventa $U_n=2U_{n-1}$ con $U_0=1$, e quindi $T_n=2^n-1$. Tre dischi richiedono sette mosse, dieci dischi 1023. Il modulo sulle stromatoliti dimostrerà anche che nessuna strategia può usare meno mosse.

## Che cosa resta {#bilancio}

Su un insieme finito di casi il controllo di tutti i casi è una dimostrazione, e le porte logiche lo rendono concreto: una tavola di verità di otto righe dimostra una legge della logica e descrive un sommatore. Sui naturali nessuna quantità di controlli è sufficiente. Il principio di induzione sostituisce i controlli infiniti con due dimostrazioni finite, il caso iniziale e il passo da un caso al successivo; l'induzione forte usa tutti i casi precedenti. Le definizioni ricorsive costruiscono una successione passo per passo, e l'induzione ne dimostra la formula esplicita.

## Domande di controllo {#controllo}

::: esercizio La regola della valvola [base]
Scrivi la tavola di verità di $(p\wedge t)\vee m$ e conta in quante delle otto combinazioni la valvola si apre.
>>> soluzione
La valvola si apre quando $m=1$ (quattro casi) oppure quando $p=t=1$ e $m=0$ (un caso): cinque combinazioni su otto.
:::

::: esercizio La somma dei primi numeri [base]
Dimostra per induzione che $1+2+\dots+n=\dfrac{n(n+1)}{2}$ per ogni $n\ge1$.
>>> soluzione
Per $n=1$: $1=1$. Se la formula vale per $n$, aggiungendo $n+1$ si ottiene $\dfrac{n(n+1)}{2}+n+1=\dfrac{(n+1)(n+2)}{2}$, la formula per $n+1$.
:::

::: esercizio Quattro dischi [base]
Quante mosse richiede il procedimento ricorsivo con quattro dischi? E con venti?
>>> soluzione
$T_4=2^4-1=15$ e $T_{20}=2^{20}-1=1\,048\,575$.
:::

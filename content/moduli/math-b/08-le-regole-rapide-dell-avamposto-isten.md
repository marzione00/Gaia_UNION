---
id: m08
titolo: Le regole rapide dell'avamposto Isten
sottotitolo: Sulla parete di un avamposto abbandonato, un foglio plastificato con sei regole rapide per le equazioni, tutte sbagliate in qualche caso; segni uguali agli estremi, un cambio di segno preso per unicità, una funzione discontinua, un residuo piccolo scambiato per un errore piccolo, un segno calcolato con troppo poche cifre e una soluzione controllata nell'equazione sbagliata
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: esistenza di una radice; unicità e monotonia stretta; continuità come ipotesi; residuo; errore sulla radice; segno calcolato con valori arrotondati; controllo nelle equazioni di partenza
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafi «Esistenza e unicità sono risultati distinti», «Bisezione: un intervallo che certifica la risposta» e «Dalla soluzione esatta all'errore controllato», ed esercizi svolti B.01, B.03 e B.06; il foglio e le sue regole sono di fantasia
---
## Il foglio sulla parete {#foglio}

All'Excubitorium Isten il personale ha lavorato fino a ventitré anni fa, quando un brillamento della stella ha colpito il suolo con particelle cariche e la colonia {{colonia}} ha richiamato tutti. Il pianeta è privo di un campo magnetico capace di deviarle. Baldassarre Spadoni torna nell'avamposto a recuperare due spettrometri, e Nerina Orlandini lo accompagna con alcuni studenti. Nel modulo principale, accanto alla console, c'è un foglio plastificato intitolato «Regole rapide per le equazioni», scritto da qualcuno del personale. Contiene sei regole. Nerina chiede agli studenti di trovare, per ciascuna, un caso in cui sbaglia.

## Prima regola: segni uguali, nessuna radice {#uguali}

La regola dice: «Se $f(a)$ e $f(b)$ hanno lo stesso segno, in $[a;b]$ non ci sono radici». Iacopo Testoni prende $f(x)=x^2-3x+2{,}1$ su $[0;3]$. Agli estremi $f(0)=2{,}1$ e $f(3)=2{,}1$, entrambi positivi, eppure le radici sono due, circa 1,113 e 1,887. Anche una tabella con passo 1 le nasconde: $f(1)=0{,}1$ e $f(2)=0{,}1$. Con passo 0,5 compare $f(1{,}5)=-0{,}15$, e i cambi di segno diventano due.

Il teorema degli zeri parla in una sola direzione. Un cambio di segno garantisce una radice, e la sua assenza lascia aperte tutte le possibilità: nessuna radice, due, quattro, o una radice in cui la funzione tocca lo zero senza attraversarlo, come $(x-1)^2$ in $x=1$.

## Seconda regola: un cambio di segno, una radice {#una}

La regola dice: «Se $f(a)$ e $f(b)$ hanno segno opposto, in $[a;b]$ c'è una radice». La parola «una» è ambigua, e lo studente che l'ha letta come «una sola» sbaglia. Per $f(x)=(x-1)(x-2)(x-3)$ su $[0;4]$ si ha $f(0)=-6$ e $f(4)=6$, e le radici sono tre. Il teorema degli zeri garantisce almeno una radice. Per escluderne altre serve un'informazione diversa, per esempio la monotonia stretta della funzione sull'intervallo, dimostrata con un argomento a parte.

## Terza regola: cambia segno, quindi passa per zero {#continuita}

La regola dice: «Una funzione che cambia segno fra due punti si annulla in mezzo». Manca l'ipotesi di continuità. Iacopo prende $f(x)=(x+1)/(x-2)$ su $[0;3]$: $f(0)=-0{,}5$ e $f(3)=4$. L'unico zero della funzione è $-1$, fuori dall'intervallo, e in $x=2$ la funzione non è definita. Applicando la bisezione si ottiene $f(1{,}5)=-5$, poi $f(2{,}25)=13$, poi $f(1{,}875)=-23$: gli intervalli si stringono attorno a 2 e i valori di $f$ crescono invece di diminuire. È il segnale che la procedura sta inseguendo un punto in cui la funzione salta, e nessuno zero.

Nerina aggiunge che la stessa cosa succede quando un'equazione ha un denominatore che si annulla dentro l'intervallo. Prima di cercare i cambi di segno conviene scrivere il dominio e spezzare l'intervallo nei punti esclusi.

## Quarta regola: residuo piccolo, risposta buona {#residuo}

La regola dice: «Se $|f(x)|$ è minore di un milionesimo, $x$ è la radice con sei cifre esatte». Per $f(x)=(x-1)^3$ il numero $x=1{,}01$ dà $f(x)=0{,}000001$, un milionesimo, eppure dista 0,01 dalla radice. La funzione è piatta vicino alla radice e valori molto piccoli corrispondono a distanze grandi. Al contrario, per $f(x)=1000\,(x-1)$, il numero $x=1{,}0001$ dà un residuo di 0,1, grande, e dista dalla radice appena un decimillesimo.

Il residuo misura quanto l'equazione è soddisfatta; l'errore misura quanto $x$ è lontano dalla radice. Per passare dall'uno all'altro serve sapere quanto ripida è la funzione vicino alla radice. L'intervallo della bisezione dà invece una garanzia sulla posizione, che è quasi sempre quella che interessa.

## Quinta regola: il segno si vede a occhio {#arrotondamento}

La regola dice: «Per decidere il segno di $f(m)$ bastano tre cifre decimali». Per $f(x)=x^3-x-1$ e $m=1{,}3247$ il cubo vale $2{,}3246234\dots$ e il valore esatto di $f(m)$ è circa $-0{,}0000766$, negativo. Chi arrotonda il cubo a 2,325 ottiene $2{,}325-1{,}3247-1=0{,}0003$, positivo, e conserva la metà sbagliata. Vicino alla radice $f(m)$ è piccolo per definizione, e l'arrotondamento può superarlo. Le cifre necessarie dipendono da quanto $f(m)$ è vicino a zero, e un segno incerto va ricalcolato con più cifre.

## Sesta regola: controllare nell'ultima equazione {#controllo-finale}

La regola dice: «Trovata la soluzione, basta sostituirla nell'ultima equazione scritta». Iacopo risolve $\sqrt{x+3}=x-3$ elevando al quadrato: $x+3=x^2-6x+9$, cioè $x^2-7x+6=0$, con soluzioni 1 e 6. Entrambe soddisfano l'ultima equazione. Nell'equazione di partenza, $x=6$ dà $\sqrt9=3$ e $6-3=3$, mentre $x=1$ dà $\sqrt4=2$ e $1-3=-2$: è una soluzione estranea, comparsa con l'elevamento al quadrato. Una bisezione applicata a $x^2-7x+6$ su $[0;3]$ troverebbe con grande precisione proprio 1, il numero sbagliato.

Il controllo va fatto nelle equazioni di partenza, tutte, e con i valori approssimati il controllo è un confronto fra due numeri vicini, con la stessa attenzione agli arrotondamenti della quinta regola.

## Perché le regole sembravano giuste {#origine}

Nerina chiede agli studenti di non deridere l'autore del foglio, perché ciascuna regola è vera in un caso frequente. La prima vale per le funzioni monotone, che con segni uguali agli estremi davvero non si annullano. La seconda vale quando la funzione è strettamente crescente o decrescente. La terza vale per i polinomi e per tutte le funzioni continue. La quarta vale quando la funzione vicino alla radice ha una pendenza vicina a 1, perché allora residuo ed errore hanno la stessa grandezza. La quinta vale lontano dalla radice, dove $f(m)$ è grande. La sesta vale quando ogni passaggio trasforma l'equazione in una equivalente, come sommare lo stesso numero ai due membri o moltiplicarli per un numero diverso da zero.

Chi ha scritto il foglio, conclude Nerina, aveva visto ogni regola funzionare molte volte. Le regole sbagliano dove un'ipotesi taciuta viene a mancare: la monotonia, la continuità, una pendenza ragionevole, cifre sufficienti, passaggi reversibili. Il foglio corretto le scrive tutte.

## Il foglio alla prova {#prova}

Per collaudare il foglio corretto Nerina propone un'equazione nuova: $x^3-3x+1=0$ su $[0;2]$. Agli estremi $f(0)=1$ e $f(2)=3$, entrambi positivi: la vecchia prima regola avrebbe chiuso la questione. Il foglio corretto chiede una tabella. Con passo 0,5 gli studenti trovano $f(0{,}5)=-0{,}375$, $f(1)=-1$, $f(1{,}5)=-0{,}125$: i cambi di segno sono due, in $(0;0{,}5)$ e in $(1{,}5;2)$. Il valore in 1,5 è piccolo, e Iacopo lo ricalcola con tutte le cifre prima di fidarsi del segno, come chiede la quinta regola corretta.

Due radici in $[0;2]$, dunque, circa 0,347 e 1,532. Un polinomio di terzo grado ne ha al più tre, e il terzo cambio di segno si trova fuori dall'intervallo, fra $-2$ e $-1$, dove $f(-2)=-1$ e $f(-1)=3$. Per l'unicità in ciascun tratto servirebbe una prova di monotonia; qui basta il conteggio, perché tre cambi di segno per un polinomio di terzo grado esauriscono le radici possibili.

## Il foglio corretto {#corretto}

Gli studenti riscrivono il foglio. Un cambio di segno di una funzione continua garantisce almeno una radice; segni uguali agli estremi lasciano aperta ogni possibilità. L'unicità richiede un argomento a parte, come la monotonia stretta. La continuità va verificata, e i punti esclusi spezzano l'intervallo. Un residuo piccolo è diverso da un errore piccolo. I segni vicini alla radice vanno calcolati con cifre sufficienti. Le soluzioni si controllano nelle equazioni di partenza. Baldassarre stacca il foglio vecchio e lo porta alla colonia insieme agli spettrometri.

## Domande di controllo {#controllo}

::: esercizio Segni uguali e due radici [base]
Trova una funzione con $f(0)>0$ e $f(4)>0$ che abbia due radici in $[0;4]$.
>>> soluzione
Per esempio $f(x)=(x-1)(x-3)$: $f(0)=3$, $f(4)=3$, radici 1 e 3.
:::

::: esercizio Il salto nascosto [base]
La funzione $f(x)=1/(x-1)$ cambia segno fra 0 e 2. Ha uno zero in quell'intervallo? Quale ipotesi manca?
>>> soluzione
Nessuno zero: $1/(x-1)$ non si annulla mai. Manca la continuità, perché la funzione non è definita in $x=1$.
:::

::: esercizio La soluzione estranea [base]
Risolvi $\sqrt{x}=x-2$ elevando al quadrato e controlla le soluzioni nell'equazione di partenza.
>>> soluzione
$x=x^2-4x+4$, cioè $x^2-5x+4=0$, con soluzioni 1 e 4. Per $x=4$: $2=2$, vale. Per $x=1$: $1$ contro $-1$, soluzione estranea.
:::

::: esercizio Tre cambi di segno [base]
Tabula $x^3-3x+1$ negli interi da $-2$ a $2$ e indica gli intervalli che contengono le tre radici.
>>> soluzione
Valori: $f(-2)=-1$, $f(-1)=3$, $f(0)=1$, $f(1)=-1$, $f(2)=3$. Cambi di segno in $(-2;-1)$, $(0;1)$ e $(1;2)$: tre radici, tutte quelle possibili per un polinomio di terzo grado.
:::

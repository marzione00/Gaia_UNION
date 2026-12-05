---
id: m02
titolo: La condotta per il villaggio
sottotitolo: Capitolo di campo sul tracciato di una condotta d'acqua fra la colonia e il villaggio, per imparare l'equazione della retta nelle sue forme, il coefficiente angolare, il parallelismo e la perpendicolarità, la retta per due punti, l'allineamento di tre punti e la distanza di un punto da una retta
tipo: capitolo
livello: applica
minuti: 45
luogo: villaggio
concetti: equazione della retta; coefficiente angolare e intercetta; rette parallele e perpendicolari; retta per due punti; distanza di un punto da una retta
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafo «La retta e la scelta della forma», con i sottoparagrafi «Confrontare le direzioni», «Scegliere la forma dai dati» e «Distanza di un punto da una retta»
---
## Un accordo per l'acqua {#accordo}

La colonia {{colonia}} e il {{villaggio}} hanno firmato un accordo: una condotta porterà acqua dalla stazione di pompaggio della colonia alla cisterna del villaggio, e la manutenzione sarà condivisa. Il villaggio ha incaricato Noralu di seguire i lavori; la colonia ha mandato il cartografo Ercole Canossa. Fulvio Gherardesca, lo studente che Ercole ha preso come aiutante per l'estate, porta la tavoletta con la mappa e il telemetro.

Sulla mappa di Ercole, con le coordinate in metri, la stazione di pompaggio sta in $P(100,50)$ e la cisterna del villaggio in $C(700,850)$. La condotta seguirà il tratto rettilineo fra i due punti, il più corto. Ercole spiega perché il tratto rettilineo conviene: fra tutti i percorsi che collegano due punti, il segmento è il più corto, e ogni deviazione allunga la condotta e aumenta i tubi da posare. Le deviazioni servono soltanto per evitare ostacoli, e lungo questo tracciato la steppa è piana, senza rocce né corsi d'acqua da attraversare.

Noralu chiede due cose: dove passerà esattamente la condotta, e quanto lontano resterà dal granaio del villaggio, che sta in $G(400,700)$ e non deve essere disturbato dagli scavi.

## La pendenza di una retta {#pendenza}

Due punti distinti determinano una retta. Per andare da $P$ a $C$ ci si sposta di $700-100=600$ metri verso est e di $850-50=800$ metri verso nord. Il rapporto fra lo spostamento verticale e quello orizzontale,
$$m=\frac{\Delta y}{\Delta x}=\frac{800}{600}=\frac43,$$
si chiama coefficiente angolare, o pendenza. Il suo valore resta lo stesso qualunque coppia di punti della retta si scelga, perché presi due punti qualsiasi i triangoli rettangoli costruiti sugli spostamenti sono simili, e i rapporti fra i cateti sono uguali. Una pendenza positiva indica una retta che sale verso destra, una negativa una retta che scende, una nulla una retta orizzontale.

## Le forme dell'equazione {#forme}

Un punto $(x,y)$ sta sulla retta se lo spostamento da $P$ ha la stessa pendenza: $(y-50)/(x-100)=4/3$. Moltiplicando, per evitare il denominatore, si ottiene la forma «punto e pendenza»,
$$y-50=\frac43\,(x-100).$$
Isolando $y$ si ottiene la forma esplicita $y=\tfrac43x-\tfrac{250}3$, nella quale $\tfrac43$ è il coefficiente angolare e $-\tfrac{250}3$ l'intercetta, cioè l'ordinata del punto in cui la retta taglia l'asse $y$. Moltiplicando per 3 e portando tutto a sinistra si ottiene la forma generale
$$4x-3y-250=0.$$
Fulvio controlla con i due punti: $400-150-250=0$ e $2800-2550-250=0$.

La forma generale $Ax+By+C=0$, con $A$ e $B$ non entrambi nulli, descrive tutte le rette del piano. La forma esplicita no: una retta verticale, come la recinzione $x=300$ che delimita i campi della colonia, ha uno spostamento orizzontale nullo, e il rapporto avrebbe denominatore zero. Le rette verticali hanno l'equazione $x=k$ e nessun coefficiente angolare.

Ludmilla Ghislieri, che ha raggiunto il gruppo con il resto della classe, raccomanda di scegliere la forma secondo i dati: con un punto e la pendenza conviene la prima, con due punti conviene la forma
$$(y-y_1)(x_2-x_1)=(y_2-y_1)(x-x_1),$$
che vale anche per le rette verticali, e con le due intercette sugli assi conviene la forma $x/a+y/b=1$.

## Dove la retta taglia gli assi {#intercette}

Ercole chiede a Fulvio di trovare dove la retta della condotta, prolungata, incontra gli assi della mappa. Ponendo $y=0$ nella forma generale si ottiene $4x=250$, cioè $x=62{,}5$; ponendo $x=0$ si ottiene $-3y=250$, cioè $y\approx-83{,}3$. Le intercette sono 62,5 sull'asse $x$ e $-83{,}3$ sull'asse $y$, e l'equazione si può scrivere nella forma segmentaria
$$\frac{x}{62{,}5}+\frac{y}{-83{,}3}=1.$$
I due punti stanno fuori dalla condotta, che comincia in $P$ e finisce in $C$, e servono come controllo del disegno: la retta deve salire verso destra, perché la pendenza è positiva, passare a destra dell'origine sull'asse orizzontale e sotto l'origine sull'asse verticale. Pendenza e intercette danno tre controlli indipendenti dello stesso disegno.

## Tre punti allineati {#allineati}

Lungo il tracciato c'è una vecchia valvola, in $V(400,450)$, lasciata da un progetto abbandonato. Noralu chiede se la nuova condotta possa riusarla. La valvola è utile soltanto se sta sulla retta. Fulvio sostituisce le coordinate nell'equazione generale: $4\cdot400-3\cdot450-250=1600-1350-250=0$. Il punto è allineato con $P$ e $C$, e la valvola si può riusare. Un altro pozzetto, in $(500,600)$, dà $2000-1800-250=-50$: non sta sulla retta, e la condotta gli passa a fianco.

## Parallele e perpendicolari {#direzioni}

Accanto alla condotta servirà una pista per i mezzi della manutenzione, parallela a essa. Fra le rette che hanno una pendenza, due sono parallele quando la pendenza è la stessa, e la pista avrà quindi equazione $y=\tfrac43x+q$ con un'intercetta $q$ diversa, cioè, in forma generale, $4x-3y+c=0$ con $c$ diverso da $-250$. In forma generale il parallelismo si controlla con la condizione $A_1B_2-A_2B_1=0$: le due rette hanno la stessa direzione.

Due rette non verticali sono perpendicolari quando il prodotto delle loro pendenze vale $-1$. Una diramazione perpendicolare alla condotta avrà pendenza $-\tfrac34$, perché $\tfrac43\cdot\left(-\tfrac34\right)=-1$. In forma generale la perpendicolarità si controlla con $A_1A_2+B_1B_2=0$. La coppia formata da una retta verticale e una orizzontale va considerata a parte, perché una delle due non ha pendenza.

## La quota lungo la condotta {#quota}

Il tracciato rettilineo è soltanto metà del progetto: la condotta deve anche scendere, se possibile, per sfruttare la gravità. La stazione di pompaggio sta a 40 metri sopra il livello della riva, la cisterna del villaggio a 25. Ercole descrive i punti della condotta con un parametro $t$ che va da 0 a 1: il punto $P+t\,(C-P)$ ha coordinate $(100+600t,\;50+800t)$, e la quota, se il terreno scende in modo uniforme, vale $40-15t$ metri. Il punto della valvola, $V(400,450)$, corrisponde a $t=\tfrac12$, e la sua quota prevista è 32,5 metri. Noralu conferma che il terreno vicino alla valvola è proprio a metà fra le due quote. La condotta scende di 15 metri in 1000 metri di tracciato, una pendenza dell'1,5%, sufficiente perché l'acqua scorra da sola senza pompe intermedie.

## La distanza dal granaio {#distanza}

Per rispondere alla seconda domanda di Noralu bisogna calcolare la distanza del granaio dalla retta della condotta, cioè la lunghezza del segmento perpendicolare che va dal granaio alla retta. La dispensa del corso dà la formula: per un punto $(x_0,y_0)$ e una retta $Ax+By+C=0$,
$$d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}.$$
Per il granaio $G(400,700)$ e la retta $4x-3y-250=0$,
$$d=\frac{|1600-2100-250|}{\sqrt{16+9}}=\frac{750}{5}=150\ \text{metri}.$$
Il valore assoluto rende la distanza indipendente dal lato della retta in cui sta il punto; il denominatore non è mai zero, perché $A$ e $B$ non sono entrambi nulli.

Fulvio vuole anche il punto della condotta più vicino al granaio, il piede della perpendicolare. La retta per $G$ con pendenza $-\tfrac34$ ha equazione $3x+4y=4000$. Il sistema con la retta della condotta, $4x-3y=250$, si risolve per riduzione: moltiplicando la prima per 3, la seconda per 4 e sommando, $25x=13\,000$, cioè $x=520$, e poi $y=610$. Il piede è $H(520,610)$, e la distanza $GH=\sqrt{120^2+90^2}=150$ metri conferma la formula.

Il regolamento concordato fra il villaggio e la colonia chiede che gli scavi restino ad almeno 100 metri dal granaio, per non sollevare polvere sulle scorte e per non indebolire il terreno sotto i pali che lo reggono. La condotta lo rispetta, con un margine di 50 metri, e Noralu può riferire al villaggio, nella riunione della sera, che il tracciato va bene.

Ludmilla propone un terzo controllo, che usa il parametro della condotta. Il quadrato della distanza fra il granaio e il punto della condotta di parametro $t$ vale
$$(600t-300)^2+(800t-650)^2=1\,000\,000\,t^2-1\,400\,000\,t+512\,500.$$
È un trinomio di secondo grado in $t$, con il minimo nel vertice, cioè per $t=1\,400\,000/(2\cdot1\,000\,000)=0{,}7$. In quel punto il trinomio vale $490\,000-980\,000+512\,500=22\,500$, e la sua radice è 150. Il punto di parametro 0,7 è $(520,610)$, proprio il piede $H$. Tre metodi diversi, la formula, il sistema e il vertice di una parabola, danno lo stesso risultato.

## La pista di servizio {#pista}

La pista per i mezzi della manutenzione deve correre parallela alla condotta, a 20 metri di distanza. Le rette parallele alla condotta hanno equazione $4x-3y+c=0$, e la distanza fra due rette parallele si calcola prendendo un punto qualsiasi della prima e misurando la sua distanza dalla seconda. Il punto $P(100,50)$ sta sulla condotta; la sua distanza dalla pista è $|400-150+c|/5=|250+c|/5$. Imponendo che valga 20, si ottiene $|250+c|=100$, cioè $c=-150$ oppure $c=-350$: due piste possibili, una per lato.

Noralu chiede quale delle due resti più lontana dal granaio. Fulvio calcola le due distanze del punto $G(400,700)$: dalla retta $4x-3y-150=0$, $|1600-2100-150|/5=130$ metri; dalla retta $4x-3y-350=0$, $|1600-2100-350|/5=170$ metri. La seconda pista sta dalla parte opposta al granaio, e Noralu la preferisce. Ercole la disegna sulla mappa, a sud-est della condotta, con una linea tratteggiata.

## Che cosa resta {#bilancio}

Una retta è determinata da due punti, e il rapporto fra gli spostamenti è la sua pendenza. L'equazione si può scrivere in più forme: punto e pendenza, esplicita, generale, per due punti, segmentaria; la forma generale le comprende tutte, anche le rette verticali, e la scelta della forma dipende dai dati. Un punto appartiene alla retta se le sue coordinate soddisfano l'equazione. Le rette parallele hanno la stessa pendenza, le perpendicolari pendenze con prodotto $-1$. La distanza di un punto da una retta si calcola con una formula, o trovando il piede della perpendicolare. Il tracciato della condotta, disegnato da Ercole e approvato da Noralu, passa per la vecchia valvola e lascia il granaio a 150 metri.

## Domande di controllo {#controllo}

::: esercizio Una retta per due punti [medio]
Trova l'equazione della retta per $(0,1)$ e $(2,5)$, e controlla i due punti.
>>> soluzione
La pendenza è $(5-1)/(2-0)=2$, e l'intercetta è 1: $y=2x+1$. Per $x=0$ si ottiene 1, per $x=2$ si ottiene 5. In forma generale: $2x-y+1=0$.
:::

::: esercizio Parallela e perpendicolare [medio]
Scrivi le rette per $(3,1)$ parallela e perpendicolare a $y=2x-4$.
>>> soluzione
La parallela ha pendenza 2: $y-1=2(x-3)$, cioè $y=2x-5$. La perpendicolare ha pendenza $-\tfrac12$: $y-1=-\tfrac12(x-3)$, cioè $y=-\tfrac12x+\tfrac52$. Controllo: $2\cdot\left(-\tfrac12\right)=-1$.
:::

::: esercizio Una distanza [medio]
Calcola la distanza del punto $(3,2)$ dalla retta $2x+y-5=0$.
>>> soluzione
$d=|6+2-5|/\sqrt{4+1}=3/\sqrt5\approx1{,}34$. Il numeratore è diverso da zero, quindi il punto non appartiene alla retta.
:::

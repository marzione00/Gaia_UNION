---
id: m15
titolo: Tre punti bastano
sottotitolo: Ponte fra l'algebra dei polinomi, l'informatica, la crittografia e il disegno industriale, costruito accanto a un masso in bilico su un piedistallo eroso dalla sabbia, per vedere come il principio per cui pochi punti determinano un polinomio protegge i dati, divide i segreti e disegna le curve
tipo: ponte
livello: applica
minuti: 30
luogo: raro:masso
concetti: polinomi e grado; identità e verifica per sviluppo; operazioni fra monomi e polinomi
fonti: Matematica di base, dispensa del corso, capitolo «Algebra»; I. S. Reed e G. Solomon, Polynomial Codes over Certain Finite Fields, Journal of the Society for Industrial and Applied Mathematics 8, 1960; A. Shamir, How to Share a Secret, Communications of the ACM 22, 1979; P. Bézier, Numerical Control: Mathematics and Applications, Wiley, 1972
c-wk: 306*g
---
## Un masso e un principio {#masso}

Il Masso di Peler pesa circa 306 tonnellate, cioè circa {{wk|0}} kN su questo pianeta, e sta in bilico su un piedistallo che il vento carico di sabbia ha consumato più in basso, dove i granelli rimbalzano più spesso. Lucilla Arcangeli e Ludovica Braghieri vi si fermano durante un'escursione, e Lucilla ne disegna il profilo sul quaderno. Per tracciare la curva del piedistallo le bastano pochi punti misurati e un'idea dei capitoli precedenti: un polinomio di grado al più $n$ è determinato da $n+1$ suoi valori. Due punti determinano una retta, tre punti con ascisse diverse una parabola, quattro un polinomio di terzo grado.

Ludovica osserva che questo principio, dimostrato con il teorema di Ruffini, lavora ogni giorno lontano dai quaderni di scuola: nei lettori di dischi, nelle casseforti digitali e nei programmi di disegno. Il ponte di questo modulo attraversa tre di questi territori.

## Correggere gli errori {#codici}

Un dato trasmesso o registrato si rovina: un graffio su un disco, un disturbo radio, una macchia su un codice stampato. Nel 1960 Irving Reed e Gustave Solomon, al Lincoln Laboratory del Massachusetts Institute of Technology, proposero un metodo per proteggere i dati usando i polinomi.

L'idea, semplificata, è questa. Un messaggio di $k$ numeri si usa come insieme di coefficienti di un polinomio di grado $k-1$. Invece di trasmettere i coefficienti, si trasmettono i valori del polinomio in un numero di punti maggiore di $k$, per esempio $k+4$. Per ricostruire il polinomio bastano $k$ valori qualsiasi, perché $k$ punti determinano un polinomio di grado $k-1$. Se alcuni valori arrivano danneggiati, quelli in più permettono di accorgersene e di correggerli: i valori corretti stanno tutti sullo stesso polinomio, e quelli sbagliati no. Con quattro valori in più, il metodo corregge fino a due valori sbagliati, anche senza sapere quali siano.

Nella realtà i calcoli si fanno con un'aritmetica speciale, su insiemi finiti di numeri in cui somme e prodotti «girano» come le ore di un orologio, così che i valori non crescano senza limite. Ma il principio è quello dei capitoli sull'algebra. I codici di Reed e Solomon sono stati usati nei compact disc, nei codici QR e in molte trasmissioni dalle sonde spaziali: un codice QR resta leggibile anche con una parte coperta proprio grazie a loro.

## Un errore smascherato {#esempio}

Ludovica mostra un esempio piccolo di correzione degli errori. Il messaggio sono due numeri, 3 e 2, usati come coefficienti del polinomio di primo grado $P(x)=3+2x$. Invece di trasmettere 3 e 2, si trasmettono i valori del polinomio in cinque punti: $P(0)=3$, $P(1)=5$, $P(2)=7$, $P(3)=9$, $P(4)=11$. Durante la trasmissione un disturbo cambia il quarto valore, e arrivano 3, 5, 7, 10, 11.

Chi riceve sa che i valori devono stare su una retta, perché il polinomio è di primo grado. Prende due punti qualsiasi, per esempio i primi due, e trova la retta $3+2x$; controlla gli altri tre e scopre che soltanto il quarto non ci sta. Se avesse scelto proprio il punto sbagliato come uno dei due di partenza, la retta trovata avrebbe contraddetto almeno due degli altri punti, e un nuovo tentativo avrebbe rivelato quale punto escludere. Con tre valori in più del necessario, un errore si localizza e si corregge. I codici reali usano polinomi di grado più alto e un'aritmetica diversa, ma il ragionamento è questo: l'informazione in più non ripete il messaggio, lo rende verificabile.

## Dividere un segreto {#segreti}

Nel 1979 il crittografo israeliano Adi Shamir pubblicò un metodo per dividere un segreto fra più persone, in modo che serva un numero minimo di esse per ricostruirlo. Supponiamo che il codice di apertura del magazzino delle sementi di {{colonia}} debba essere affidato a cinque responsabili, e che ne servano tre qualsiasi per aprire.

Si sceglie un polinomio di secondo grado $P(x)=s+ax+bx^2$, dove il termine noto $s$ è il codice segreto e $a$, $b$ sono numeri scelti a caso e poi dimenticati. A ciascun responsabile si consegna un punto del grafico: a uno $P(1)$, a un altro $P(2)$, e così via fino a $P(5)$. Tre responsabili insieme hanno tre punti, che determinano la parabola, e quindi il termine noto $s=P(0)$. Due responsabili insieme hanno soltanto due punti, e per due punti passano infinite parabole, con termini noti qualsiasi: non sanno nulla del codice.

Ludovica fa un esempio con numeri piccoli. Il codice è 7, e il polinomio scelto è $P(x)=7+3x+2x^2$. I cinque responsabili ricevono $P(1)=12$, $P(2)=21$, $P(3)=34$, $P(4)=51$, $P(5)=72$. Chi possiede i valori in 1, 2 e 3 cerca $c+ax+bx^2$ con $c+a+b=12$, $c+2a+4b=21$, $c+3a+9b=34$. Sottraendo le equazioni a due a due si ottiene $a+3b=9$ e $a+5b=13$, quindi $b=2$, $a=3$ e $c=7$: il codice. Nella realtà, anche qui, si usa l'aritmetica dell'orologio, per impedire che i valori lascino trapelare informazioni sulle loro dimensioni.

## Disegnare le curve {#bezier}

Negli anni Sessanta due ingegneri dell'industria automobilistica francese, Paul de Casteljau alla Citroën e Pierre Bézier alla Renault, cercavano un modo per descrivere con numeri le curve delle carrozzerie, così che le macchine a controllo numerico potessero fresarle. Svilupparono indipendentemente le curve che oggi portano il nome di Bézier: curve polinomiali definite da alcuni punti di controllo, che attraggono la curva senza che essa debba necessariamente attraversarli. Una curva di Bézier con tre punti di controllo è un arco di parabola, una con quattro è una curva di terzo grado.

Le curve di Bézier sono ovunque: i contorni dei caratteri con cui è scritto questo testo, i tracciati dei programmi di grafica, le traiettorie dei robot industriali. I loro coefficienti contengono i numeri del triangolo di Tartaglia, perché una curva di Bézier di terzo grado combina i quattro punti di controllo con i pesi $(1-t)^3$, $3t(1-t)^2$, $3t^2(1-t)$ e $t^3$, cioè con i termini dello sviluppo di $\big((1-t)+t\big)^3$. La somma dei pesi vale sempre 1, perché $(1-t)+t=1$, e questo garantisce che la curva resti dentro la figura formata dai punti di controllo.

## Il piedistallo e la sabbia {#piedistallo}

Prima di ripartire, Lucilla chiede a Ludovica perché il piedistallo sia più stretto in basso. La risposta viene dalla geologia. Il vento solleva i granelli di sabbia soltanto per brevi salti, che li riportano a terra dopo pochi decimetri o pochi metri; la maggior parte dei granelli viaggia vicino al suolo, entro un metro o due. È lì che la roccia viene smerigliata più in fretta, mentre la parte alta del masso, raggiunta soltanto dai granelli più leggeri, si consuma poco. Col tempo si forma un fungo di pietra, con il cappello largo e il gambo sottile, finché il gambo non cede.

Il profilo che Lucilla ha disegnato sul quaderno passa per cinque punti misurati, dal suolo fino alla base del masso. Per il principio di identità, cinque punti determinano un polinomio di grado al più quattro, e Lucilla lo potrebbe calcolare. Ludovica la mette in guardia con la lezione dell'avamposto allagato: un polinomio di quarto grado passerebbe esattamente per i cinque punti, ma fra un punto e l'altro potrebbe disegnare rigonfiamenti che il piedistallo non ha. Per descrivere una forma come questa, dice, è più prudente unire i punti con tratti di curva di grado basso, come fanno le curve di Bézier, che usare un solo polinomio di grado alto. Il principio che protegge i codici e i segreti diventa, nel disegno di una forma, un invito alla cautela.

## Che cosa resta {#bilancio}

Il principio per cui $n+1$ punti determinano un polinomio di grado al più $n$ lavora in tre direzioni. I codici di Reed e Solomon trasmettono più punti del necessario e usano quelli in più per correggere gli errori. Lo schema di Shamir distribuisce punti di un polinomio segreto, in modo che soltanto un gruppo abbastanza numeroso possa ricostruirne il termine noto. Le curve di Bézier usano i coefficienti del triangolo di Tartaglia per disegnare forme lisce controllate da pochi punti. Lucilla chiude il quaderno con il profilo del piedistallo, tracciato per cinque punti, e si chiede quanto sarebbe cambiato con un sesto.

## Domande di controllo {#controllo}

::: esercizio Il segreto con due persone [medio]
Nello schema di Ludovica, due responsabili con $P(1)=12$ e $P(2)=21$ provano a indovinare il codice. Mostra che i polinomi $7+3x+2x^2$ e $3+9x+0x^2$ passano entrambi per i loro due punti. Che cosa ne concludi?
>>> soluzione
Il primo dà $12$ e $21$, come previsto. Il secondo dà $3+9=12$ e $3+18=21$: anch'esso passa per i due punti, con termine noto 3. Due punti sono compatibili con infinite parabole, e quindi con qualsiasi codice: due responsabili insieme non ottengono alcuna informazione. Serve il terzo punto.
:::

::: esercizio I pesi di Bézier [medio]
Verifica che $(1-t)^2+2t(1-t)+t^2=1$ per ogni $t$, e spiega da quale prodotto notevole deriva.
>>> soluzione
Sviluppando: $1-2t+t^2+2t-2t^2+t^2=1$. È lo sviluppo di $\big((1-t)+t\big)^2$, cioè del quadrato di un binomio con $a=1-t$ e $b=t$, la cui somma vale 1: il quadrato di 1 è 1. Sono i pesi di una curva di Bézier con tre punti di controllo.
:::

::: esercizio Quanti punti per il segreto [medio]
Se il codice del magazzino deve poter essere ricostruito da quattro responsabili qualsiasi su sette, di che grado deve essere il polinomio dello schema di Shamir? Quanti punti si distribuiscono?
>>> soluzione
Quattro punti determinano un polinomio di grado al più 3, quindi si sceglie un polinomio di terzo grado con il codice come termine noto, e si distribuiscono sette punti, uno per responsabile. Tre responsabili soltanto hanno tre punti, compatibili con infiniti polinomi di terzo grado e quindi con qualsiasi codice.
:::

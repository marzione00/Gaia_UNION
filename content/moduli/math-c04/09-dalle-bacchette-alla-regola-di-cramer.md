---
id: m09
titolo: Dalle bacchette alla regola di Cramer
sottotitolo: Al campo della prima spedizione, il problema dei tre tipi di grano dei Nove capitoli dell'arte matematica apre la storia dei sistemi lineari, dalle colonne di bacchette da calcolo ai determinanti di Seki e Leibniz, alla regola pubblicata da Cramer e all'eliminazione usata da Gauss per un asteroide
tipo: scoperta
livello: base
minuti: 25
luogo: sito:spedizione
concetti: sistemi lineari e posizione delle rette; sostituzione, confronto e riduzione; metodo di Cramer; dal testo all'equazione
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Proporzioni e sistemi» e «Confronto tra riduzione, sostituzione e Cramer»; Jiuzhang suanshu, capitolo 8, con il commento di Liu Hui (263); Gabriel Cramer, Introduction à l'analyse des lignes courbes algébriques, Ginevra 1750; Colin Maclaurin, A Treatise of Algebra, Londra 1748
c-anni: 39
---
## I campioni della spedizione {#campioni}

La prima spedizione arrivò {{anni|0}} anni fa per preparare la fondazione di {{colonia}}. Undici persone vissero qui alcuni mesi per scegliere il sito, misurando il suolo, l'acqua e la radiazione. Del campo sopravvivono soltanto gli scafi dei moduli abitativi, deformati e sepolti a metà nella polvere. Nell'archivio della colonia sono conservati i quaderni di laboratorio, e Ortensia Balestrieri ne mostra una pagina alla classe: per conoscere la composizione di un campione di suolo i geologi misuravano tre grandezze diverse, ciascuna influenzata da tre componenti, e ottenevano un sistema di tre equazioni in tre incognite.

Livia Righini chiede chi abbia inventato i sistemi. Ortensia risponde che la domanda ha una risposta lunga duemila anni, e comincia da un libro cinese.

## I tre tipi di grano {#grano}

I Nove capitoli dell'arte matematica, in cinese Jiuzhang suanshu, sono una raccolta di problemi con le loro soluzioni, compilata in Cina fra il II secolo prima della nostra era e il I secolo dopo, da materiali più antichi. Il matematico Liu Hui ne scrisse un commento nel 263, spiegando e giustificando i procedimenti. L'ottavo capitolo si intitola fangcheng, un termine che indica una disposizione rettangolare di numeri, ed è dedicato a quelli che oggi si chiamano sistemi lineari.

Il primo problema del capitolo dice, in sostanza: tre fasci di grano di qualità superiore, due di qualità media e uno di qualità inferiore danno 39 misure di grano; due fasci superiori, tre medi e uno inferiore ne danno 34; un fascio superiore, due medi e tre inferiori ne danno 26. Quanto rende un fascio di ciascuna qualità? In linguaggio moderno,
$$\begin{cases}3x+2y+z=39\\2x+3y+z=34\\x+2y+3z=26.\end{cases}$$
I calcolatori cinesi disponevano i coefficienti con bacchette di bambù su una tavola, ogni equazione in una colonna, e poi sottraevano multipli di una colonna dalle altre per far comparire degli zeri, fino a ottenere una colonna con una sola incognita. È, passo per passo, il metodo di riduzione, esteso a tre equazioni. La risposta del libro è $9\tfrac14$ misure per il grano superiore, $4\tfrac14$ per il medio e $2\tfrac34$ per l'inferiore.

Il procedimento produceva a volte numeri negativi nelle colonne intermedie, e i Nove capitoli, nello stesso capitolo, danno le regole per sommarli e sottrarli, distinguendo le bacchette rosse da quelle nere. È uno dei più antichi trattamenti noti dei numeri negativi, nato da una necessità di calcolo.

## Le colonne fino in fondo {#colonne}

Livia vuole seguire il procedimento delle bacchette fino alla fine, e Ortensia la guida. Si parte dalla terza equazione, quella con il coefficiente 1 davanti a $x$, e la si usa per eliminare $x$ dalle altre due. Sottraendo dalla prima il triplo della terza si ottiene $4y+8z=39$; sottraendo dalla seconda il doppio della terza si ottiene $-y-5z=-18$, cioè $y+5z=18$. Il sistema si è ridotto a due equazioni in due incognite.

Ora si elimina $y$. Dalla seconda delle nuove equazioni, $y=18-5z$; sostituendo nella prima, $72-20z+8z=39$, cioè $12z=33$ e $z=2{,}75$. Tornando indietro, $y=18-13{,}75=4{,}25$, e dalla terza equazione di partenza $x=26-2\cdot4{,}25-3\cdot2{,}75=9{,}25$. Sono proprio i valori del libro.

Il procedimento ha una struttura a scala: ogni passaggio toglie un'incognita e un'equazione, finché ne resta una sola; poi si risale, sostituendo all'indietro. I calcolatori cinesi lo eseguivano spostando bacchette, i calcolatori elettronici lo eseguono spostando numeri in memoria, e la sequenza delle operazioni è la stessa.

## Dal Giappone a Ginevra {#determinanti}

Per secoli i sistemi si risolsero con l'eliminazione, senza formule generali. Nel XVII secolo due matematici, lontanissimi l'uno dall'altro, scoprirono che la soluzione si poteva esprimere con certe combinazioni di prodotti dei coefficienti. In Giappone, Seki Takakazu descrisse nel 1683 un metodo che contiene i determinanti. In Europa, Gottfried Wilhelm Leibniz ne scrisse nel 1693 in una lettera al marchese de l'Hôpital, usando indici numerici per i coefficienti, un'idea di notazione molto moderna.

Nel 1748 uscì il Treatise of Algebra dello scozzese Colin Maclaurin, morto due anni prima, con la regola per sistemi di due e tre equazioni. Nel 1750 il matematico ginevrino Gabriel Cramer, in un libro sulle curve algebriche, la enunciò per un numero qualsiasi di incognite: ogni incognita è un quoziente, con lo stesso denominatore per tutte e un numeratore ottenuto sostituendo una colonna di coefficienti con i termini noti. Cramer ne aveva bisogno per trovare la curva che passa per punti assegnati, un problema che porta a un sistema lineare. La regola prese il suo nome, anche se Maclaurin l'aveva pubblicata prima.

## L'eliminazione di Gauss {#gauss}

La regola di Cramer è elegante, ma per molte incognite richiede un numero enorme di moltiplicazioni. All'inizio dell'Ottocento Carl Friedrich Gauss, per calcolare l'orbita dell'asteroide Pallade dalle osservazioni di diversi anni, dovette risolvere sistemi con sei incognite, e lo fece con un procedimento ordinato di eliminazione, lo stesso nella sostanza dei Nove capitoli. Il metodo oggi porta il suo nome, eliminazione di Gauss, ed è quello che i calcolatori usano per risolvere sistemi con migliaia di incognite. I geologi della prima spedizione, con i loro sistemi di tre equazioni, usavano probabilmente proprio quello.

## Che cosa resta {#bilancio}

La storia dei sistemi mostra un percorso frequente in matematica: un procedimento pratico, nato per problemi di raccolti e di misure, viene spiegato, poi generalizzato in una formula, e infine riscoperto come il modo più efficiente di calcolare. Le colonne di bacchette e le tabelle dei calcolatori moderni eseguono la stessa idea: combinare equazioni per eliminare incognite. Nel quaderno dei geologi, accanto al sistema dei campioni, qualcuno aveva disegnato una tabella di numeri disposti in colonne, come su una tavola cinese.

## Domande di controllo {#controllo}

::: esercizio La verifica del grano [base]
Verifica che $x=9{,}25$, $y=4{,}25$ e $z=2{,}75$ risolvono il sistema dei tre tipi di grano.
>>> soluzione
Prima equazione: $27{,}75+8{,}5+2{,}75=39$. Seconda: $18{,}5+12{,}75+2{,}75=34$. Terza: $9{,}25+8{,}5+8{,}25=26$. Tutte e tre sono soddisfatte.
:::

::: esercizio Il primo passo delle bacchette [base]
Sottrai dalla prima equazione del grano la terza moltiplicata per 3. Quale incognita sparisce, e quale equazione ottieni?
>>> soluzione
La terza moltiplicata per 3 è $3x+6y+9z=78$. Sottraendola dalla prima si ottiene $-4y-8z=-39$, cioè $4y+8z=39$: l'incognita $x$ è scomparsa. È lo stesso tipo di passo che i calcolatori cinesi eseguivano sulle colonne di bacchette.
:::

::: esercizio Un problema antico [base]
Due fasci di grano superiore e un fascio inferiore danno 21 misure; un fascio superiore e due inferiori ne danno 15. Scrivi e risolvi il sistema.
>>> soluzione
Il sistema è $2x+y=21$, $x+2y=15$. Moltiplicando la seconda per 2 e sottraendo la prima si ottiene $3y=9$, quindi $y=3$ e $x=9$. Verifica: $18+3=21$ e $9+6=15$.
:::

---
id: m02
titolo: Gli atomi delle serre di Tose
sottotitolo: Capitolo applicativo sul bilanciamento delle reazioni come problema di algebra lineare, a partire dalla fotosintesi, da un bruciatore a biogas e dalla nitrificazione nelle vasche delle serre; la matrice di composizione, il vettore stechiometrico nel suo nucleo, l'avanzamento e il reagente limitante, la riga della carica, la matrice delle reazioni con le quantità conservate e i flussi stazionari
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:serre
concetti: matrice di composizione e bilanciamento; vettore stechiometrico e nucleo; avanzamento di reazione e reagente limitante; bilancio della carica; quantità conservate e nucleo sinistro; flussi stazionari e nucleo destro
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Atomi, reazioni e quantità conservate», «Le colonne sono specie, le righe sono elementi» e «Le colonne diventano reazioni»; le quantità usate nelle serre sono di fantasia
---
## Le serre di Tose e i loro conti {#serre}

Le serre di Tose producono una parte del cibo della colonia {{colonia}}. Vi lavorano otto coltivatori, e la luce della stella, che a questa distanza è circa sei decimi di quella che la Terra riceve dal Sole, viene integrata da lampade rosse e blu. Guendalina Carandini, la chimica delle serre e dei bioreattori, tiene un registro delle sostanze che entrano ed escono: l'anidride carbonica assorbita dalle piante, l'ossigeno che producono, il biogas bruciato di notte per scaldare i letti di coltura, i sali di azoto disciolti nelle vasche. Ogni voce del registro dipende da un'equazione chimica, e ogni equazione deve essere bilanciata prima di diventare un numero affidabile. Rosalinda Sanfelice ha portato la classe nelle serre proprio per vedere come il bilanciamento si traduca in un problema di algebra lineare.

Prima di cominciare, Guendalina precisa che cosa intende per bilanciamento. In una trasformazione chimica ordinaria gli atomi di ciascun elemento passano da una specie all'altra, senza comparire né scomparire; se nella reazione ci sono ioni, anche la carica totale resta la stessa. Sono le sole condizioni che useremo. Il bilanciamento stabilisce una compatibilità necessaria fra le formule scritte; lascia del tutto aperte la velocità della reazione, il suo verso spontaneo e il calore che scambia. Una reazione bilanciata può essere impossibile in pratica, o lentissima; una reazione sbilanciata, invece, è sicuramente scritta male.

## Contare gli atomi nelle specie {#composizione}

La reazione su cui tutto il resto si appoggia è la fotosintesi, che scriveremo nella forma semplificata in cui le piante producono glucosio:
$$\alpha\,\mathrm{CO_2}+\beta\,\mathrm{H_2O}\longrightarrow\gamma\,\mathrm{C_6H_{12}O_6}+\delta\,\mathrm{O_2}.$$
Le specie sono già decise: il modello esclude, per questa equazione, ogni altro prodotto. Si costruisce una matrice di composizione $E$ con una riga per elemento e una colonna per specie, nell'ordine in cui sono scritte; la casella contiene il numero di atomi di quell'elemento in una molecola di quella specie:
$$E=\begin{pmatrix}1&0&6&0\\0&2&12&0\\2&1&6&2\end{pmatrix}\begin{matrix}\mathrm C\\\mathrm H\\\mathrm O\end{matrix}.$$
Corradino Scarpellini legge le colonne come se fossero reazioni, e Guendalina lo corregge subito: le colonne descrivono le quattro specie, ciascuna con il suo contenuto di atomi. La prima colonna dice che una molecola di anidride carbonica contiene un atomo di carbonio, nessuno di idrogeno e due di ossigeno. Le reazioni entrano in gioco soltanto con il passo successivo.

## Il vettore stechiometrico nel nucleo {#nucleo}

Una reazione si rappresenta con un vettore stechiometrico $\nu$, che ha una componente per specie: negativa per le specie consumate, positiva per quelle prodotte. Qui $\nu=(-\alpha,-\beta,\gamma,\delta)^T$. Il prodotto $E\nu$ conta, elemento per elemento, gli atomi prodotti meno quelli consumati; la conservazione degli atomi si scrive dunque
$$E\nu=0.$$
I vettori stechiometrici bilanciati sono esattamente gli elementi del nucleo della matrice di composizione. Le tre equazioni sono $\alpha=6\gamma$ per il carbonio, $2\beta=12\gamma$ per l'idrogeno e $2\alpha+\beta=6\gamma+2\delta$ per l'ossigeno. Le prime due danno $\alpha=6\gamma$ e $\beta=6\gamma$; sostituendo nella terza, $12\gamma+6\gamma=6\gamma+2\delta$, quindi $\delta=6\gamma$. Il nucleo ha dimensione uno, e scegliendo i coefficienti interi positivi più piccoli si ottiene
$$6\,\mathrm{CO_2}+6\,\mathrm{H_2O}\longrightarrow\mathrm{C_6H_{12}O_6}+6\,\mathrm{O_2}.$$
Moltiplicare tutti i coefficienti per lo stesso numero positivo lascia invariati i rapporti, e quindi la reazione; il multiplo intero minimo è una convenzione di scrittura. Moltiplicarli per un numero negativo, invece, scambierebbe reagenti e prodotti e descriverebbe la respirazione, che consuma glucosio e ossigeno. Il nucleo contiene entrambi i versi; il segno lo sceglie il chimico, in base al processo che vuole descrivere.

Il conteggio controlla anche un errore molto comune. Per far tornare gli atomi si potrebbe essere tentati di cambiare i pedici delle formule, scrivendo per esempio $\mathrm{O_3}$ al posto di $\mathrm{O_2}$. Nel linguaggio della matrice, questo significa cambiare una colonna di $E$, cioè sostituire una specie con un'altra. I coefficienti moltiplicano molecole intere; le formule restano quelle delle specie dichiarate.

## Quando il nucleo ha due dimensioni {#bruciatore}

Nelle notti di quasi sedici ore i letti di coltura vengono scaldati da un bruciatore che usa il metano prodotto dai bioreattori della colonia, con ossigeno raccolto dalle stesse serre. Se la combustione è completa, il metano diventa anidride carbonica e acqua; se l'ossigeno scarseggia, si forma anche monossido di carbonio, un gas tossico. Guendalina vuole sapere che cosa permetta il solo bilancio degli atomi quando i prodotti possibili sono tre. Le specie, nell'ordine, sono $\mathrm{CH_4}$, $\mathrm{O_2}$, $\mathrm{CO_2}$, $\mathrm{CO}$, $\mathrm{H_2O}$, e la matrice di composizione ha tre righe e cinque colonne:
$$E=\begin{pmatrix}1&0&1&1&0\\4&0&0&0&2\\0&2&2&1&1\end{pmatrix}.$$
Il suo rango è tre, quindi il nucleo ha dimensione $5-3=2$. Con $\nu=(-a,-b,c,e,d)^T$, il carbonio dà $a=c+e$, l'idrogeno $d=2a$, l'ossigeno $2b=2c+e+d$. Restano libere due quantità, per esempio $c$ ed $e$. Scegliendo $c=1$, $e=0$ si ottiene la combustione completa, $\mathrm{CH_4}+2\,\mathrm{O_2}\to\mathrm{CO_2}+2\,\mathrm{H_2O}$; scegliendo $c=0$, $e=2$ si ottiene la combustione incompleta, $2\,\mathrm{CH_4}+3\,\mathrm{O_2}\to2\,\mathrm{CO}+4\,\mathrm{H_2O}$. Ogni altro vettore bilanciato con queste specie è una combinazione dei due.

La conclusione è importante per la sicurezza. Il bilancio degli atomi permette entrambe le combustioni e tutte le loro miscele: decidere quanta parte del metano diventi monossido di carbonio spetta alle condizioni del bruciatore, alla quantità di ossigeno, alla temperatura e alla miscelazione dei gas. La stechiometria delimita le possibilità; la fisica e la chimica della fiamma scelgono fra esse.

## Dalle molecole alle moli {#avanzamento}

Per passare alle quantità che si pesano si misurano le sostanze in moli. Una reazione che procede di un avanzamento $\xi$, misurato anch'esso in moli, modifica il vettore delle quantità secondo
$$n=n_0+\nu\,\xi,$$
dove $n_0$ è il vettore delle quantità iniziali. I coefficienti di $\nu$ sono numeri puri, mentre $n$ e $\xi$ si misurano in moli. I valori ammessi di $\xi$ sono soltanto quelli per cui ogni componente di $n$ resta maggiore o uguale a zero.

Supponiamo che il bruciatore riceva 4 mol di metano e 7 mol di ossigeno, e che la combustione sia completa. Le quantità dopo un avanzamento $\xi\ge0$ sono $4-\xi$ per il metano e $7-2\xi$ per l'ossigeno, in moli. La prima condizione richiede $\xi\le4$ mol, la seconda $\xi\le3{,}5$ mol. L'ossigeno è il reagente limitante: al massimo si formano 3,5 mol di anidride carbonica e 7 mol di acqua, e restano 0,5 mol di metano incombusto. Raggiungere davvero quel limite è un'ipotesi in più, che riguarda l'efficienza del bruciatore; il sistema lineare fissa soltanto il massimo compatibile con gli atomi disponibili.

Con due reazioni, la formula diventa $n=n_0+\nu_1\xi_1+\nu_2\xi_2$. Se il metano bruciasse per intero con le stesse 7 mol di ossigeno, gli avanzamenti dovrebbero soddisfare $\xi_1+2\xi_2=4$ per il metano e $2\xi_1+3\xi_2=7$ per l'ossigeno, con $\xi_1$ e $\xi_2$ avanzamenti della combustione completa e di quella incompleta. Ne seguono $\xi_2=1$ mol e $\xi_1=2$ mol: si formerebbero 2 mol di anidride carbonica, 2 mol di monossido di carbonio e 8 mol di acqua. È un esito permesso dagli atomi e pericoloso per chi lavora nelle serre; per questo il bruciatore è regolato con un eccesso di ossigeno e un sensore di monossido di carbonio.

## La carica come riga in più {#carica}

Nelle vasche delle serre l'azoto arriva alle piante anche come ione ammonio, che alcuni batteri trasformano in ione nitrato consumando ossigeno. Le specie sono $\mathrm{NH_4^+}$, $\mathrm{O_2}$, $\mathrm{NO_3^-}$, $\mathrm H^+$ e $\mathrm{H_2O}$. Con le sole righe dell'azoto, dell'idrogeno e dell'ossigeno, la matrice ha rango tre e il nucleo ha dimensione due: ci sono troppe soluzioni. Una di esse è $2\,\mathrm{NH_4^+}+3\,\mathrm O_2\to2\,\mathrm{NO_3^-}+8\,\mathrm H^+$, che bilancia gli atomi ma trasforma due cariche positive in sei cariche positive nette.

Il rimedio è aggiungere a $E$ una riga con il numero di carica di ogni specie: $(1,0,-1,1,0)$. A differenza dei conteggi degli atomi, queste entrate possono essere negative. La matrice estesa ha rango quattro, il nucleo ha dimensione uno, e il vettore bilanciato è $\nu=(-1,-2,1,2,1)^T$:
$$\mathrm{NH_4^+}+2\,\mathrm{O_2}\longrightarrow\mathrm{NO_3^-}+2\,\mathrm H^++\mathrm{H_2O}.$$
Il controllo è rapido: un atomo di azoto per parte; quattro atomi di idrogeno a sinistra e $2+2$ a destra; quattro atomi di ossigeno a sinistra e $3+1$ a destra; carica $+1$ a sinistra e $-1+2=+1$ a destra. L'equazione ha una conseguenza pratica che Guendalina conosce bene: per ogni mole di ammonio trasformata compaiono due moli di ioni idrogeno, e l'acqua delle vasche diventa più acida. Il registro delle serre riporta infatti le aggiunte periodiche di una base per riportare il pH al valore adatto alle radici.

## Le colonne diventano reazioni {#reazioni}

Quando più reazioni coinvolgono le stesse specie, i loro vettori stechiometrici si raccolgono come colonne di una nuova matrice $S$, la matrice stechiometrica: ha una riga per specie e una colonna per reazione. Le due matrici hanno ruoli diversi, e Rosalinda chiede alla classe di non confonderle. In $E$ le righe sono elementi e le colonne specie; in $S$ le righe sono specie e le colonne reazioni. Il prodotto $ES$ è possibile perché le colonne di $E$ e le righe di $S$ elencano le stesse specie nello stesso ordine; se ogni reazione è bilanciata, $ES=0$.

Nella serra chiusa le reazioni principali sono due: la fotosintesi, durante le ore di luce, e la respirazione delle piante e dei microrganismi del suolo, sempre. Con le specie $\mathrm{CO_2}$, $\mathrm{H_2O}$, $\mathrm{C_6H_{12}O_6}$, $\mathrm{O_2}$:
$$S=\begin{pmatrix}-6&6\\-6&6\\1&-1\\6&-6\end{pmatrix}.$$
La seconda colonna è l'opposta della prima. Con avanzamenti $\xi_1$ e $\xi_2$ il bilancio è $n=n_0+S\xi$, e conta soltanto la differenza $\xi_1-\xi_2$: se in un giorno la fotosintesi e la respirazione procedono della stessa quantità, la composizione dell'aria torna quella del mattino.

## Quantità conservate e flussi stazionari {#conservate}

Un vettore $\ell$ con $S^T\ell=0$ ha una proprietà preziosa: $\ell^Tn=\ell^Tn_0+\ell^TS\xi=\ell^Tn_0$. La combinazione $\ell^Tn$ resta costante qualunque cosa facciano le reazioni ammesse. Questi vettori formano il nucleo sinistro di $S$, lo spazio delle quantità conservate. Poiché $ES=0$, ogni riga di $E$ vi appartiene: il numero totale di atomi di carbonio, di idrogeno e di ossigeno resta costante. Nel nostro esempio $S$ ha rango uno, quindi il nucleo sinistro ha dimensione $4-1=3$, e le tre righe di $E$, che sono indipendenti, lo generano tutto. In una serra chiusa le sole quantità conservate sono gli atomi.

Non sempre è così. Se nel bruciatore si ammette soltanto la combustione completa, la matrice $S$ ha una sola colonna, $(-1,-2,1,0,2)^T$, e il nucleo sinistro ha dimensione quattro. Alle tre righe degli elementi si aggiunge una quarta quantità conservata, la quantità di monossido di carbonio, che quella reazione lascia intatta. Una rete che ammette soltanto certe trasformazioni può conservare più di quanto imponga la chimica degli atomi, e il nucleo sinistro lo rivela.

Anche la massa si ritrova in questo spazio. Se $a$ è il vettore delle masse molari degli elementi, le masse molari delle specie sono $m=E^Ta$, e quindi $m^TS=a^TES=0$: la massa totale $m^Tn$ resta costante, mentre il numero totale di molecole può cambiare. Nella fotosintesi, a sinistra ci sono dodici molecole e a destra sette, con la stessa massa.

Il nucleo destro di $S$, infine, contiene oggetti di natura diversa: vettori nello spazio delle reazioni. Se $v_1$ e $v_2$ sono le velocità delle due reazioni, in moli al secondo, la composizione cambia secondo $\dot n=Sv$, e una situazione stazionaria richiede $Sv=0$. Qui il nucleo destro è generato da $(1,1)^T$: basta $v_1=v_2$, con fotosintesi e respirazione che procedono alla stessa velocità, senza che nessuna delle due si fermi. Un vettore del nucleo destro descrive flussi che si compensano, e lascia aperta la questione se quei flussi siano compatibili con la luce disponibile, con la temperatura o con la quantità di piante. Il nucleo descrive le possibilità, e il modello della crescita sceglie fra esse.

## Domande di controllo {#controllo}

::: esercizio L'urea nelle vasche [base]
L'urea, $\mathrm{CO(NH_2)_2}$, reagisce con l'acqua formando ammoniaca e anidride carbonica. Costruisci la matrice di composizione per le specie $\mathrm{CO(NH_2)_2}$, $\mathrm{H_2O}$, $\mathrm{NH_3}$, $\mathrm{CO_2}$ e trova il vettore stechiometrico intero minimo.
>>> soluzione
Con le righe C, H, O, N le colonne sono $(1,4,1,2)$, $(0,2,1,0)$, $(0,3,0,1)$, $(1,0,2,0)$. Il carbonio dà $a=d$, l'azoto $c=2a$, l'idrogeno $b=a$, e l'ossigeno è verificato: $\mathrm{CO(NH_2)_2}+\mathrm{H_2O}\to2\,\mathrm{NH_3}+\mathrm{CO_2}$.
:::

::: esercizio La dimensione del nucleo [base]
Una matrice di composizione ha 3 righe indipendenti e 6 colonne. Quante reazioni indipendenti si possono scrivere con quelle specie? Che cosa cambia se si aggiunge una riga della carica indipendente dalle altre?
>>> soluzione
Il nucleo ha dimensione $6-3=3$: si possono scrivere tre reazioni indipendenti, e ogni altra reazione bilanciata è una loro combinazione. Con una riga della carica indipendente il rango sale a quattro e il nucleo scende a dimensione due.
:::

::: esercizio Il bruciatore con poco ossigeno [medio]
Il bruciatore riceve 3 mol di metano e 5 mol di ossigeno. Trova il massimo avanzamento della combustione completa e le quantità finali. Poi supponi che il metano bruci tutto, con entrambe le combustioni: quante moli di monossido di carbonio si formano?
>>> soluzione
Con la sola combustione completa, $3-\xi\ge0$ e $5-2\xi\ge0$ danno $\xi\le2{,}5$ mol: restano 0,5 mol di metano e si formano 2,5 mol di anidride carbonica e 5 mol di acqua. Con entrambe, $\xi_1+2\xi_2=3$ e $2\xi_1+3\xi_2=5$ danno $\xi_2=1$ mol e $\xi_1=1$ mol: si formano 1 mol di anidride carbonica, 2 mol di monossido di carbonio e 6 mol di acqua.
:::

::: esercizio Una quantità conservata per chi misura i gas [medio]
Per le specie $\mathrm{CO_2}$, $\mathrm{H_2O}$, $\mathrm{C_6H_{12}O_6}$, $\mathrm{O_2}$ e per la sola fotosintesi, trova un vettore del nucleo sinistro di $S$ che non sia una riga di $E$ e interpreta la quantità conservata.
>>> soluzione
La condizione è $-6\ell_1-6\ell_2+\ell_3+6\ell_4=0$, soddisfatta per esempio da $\ell=(1,0,0,1)$: la somma delle moli di anidride carbonica e di ossigeno resta costante. È la combinazione delle righe di $E$ con coefficienti $0$, $-1/4$, $1/2$, quindi una conseguenza della conservazione degli atomi.
:::

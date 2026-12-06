---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, da una laplaciana di quattro vertici a una variante di sasso, carta e forbici, passando per potenziali e resistenze efficaci, passeggiate casuali, reazioni bilanciate con la riga della carica, quantità conservate e strategie miste
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: grafo pesato e matrice laplaciana; potenziali fissati al bordo e resistenza efficace; passeggiata casuale e probabilità di arrivo; tempo medio di arresto; energia di Dirichlet e potenza dissipata; matrice di composizione e bilanciamento; vettore stechiometrico e nucleo; avanzamento di reazione e reagente limitante; bilancio della carica; quantità conservate e nucleo sinistro; flussi stazionari e nucleo destro; strategia mista e garanzia; teorema minimax e valore del gioco; indifferenza sul supporto e dominanza
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», problemi AV-P10.01, AV-P10.02, AV-P10.04, AV-P10.06 e AV-P10.08; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Alcuni problemi riprendono situazioni della colonia {{colonia}} e dei siti vicini: cavi fra quadri e cassette, reazioni nelle serre e nel forno della miniera, partite giocate accanto al monolite. Gli altri sono astratti. Le conduttanze sono in siemens, i potenziali in volt, le quantità di sostanza in moli; dove non è indicato altrimenti, i due capi di una rete sono a 1 V e a 0 V.

## Come verificare un risultato {#verifica}

Un potenziale interno deve stare fra i valori del bordo, e in ogni nodo interno le correnti entranti devono eguagliare le uscenti; la potenza fornita dal generatore deve coincidere con la somma, sugli archi, delle conduttanze per i quadrati delle differenze. Una reazione bilanciata si controlla contando, elemento per elemento, gli atomi a sinistra e a destra, e sommando le cariche. Un avanzamento non deve mai rendere negativa una quantità. Una coppia di strategie miste si controlla con i certificati: la prima deve rendere almeno il valore contro ogni colonna, la seconda concedere al massimo il valore contro ogni riga.

I problemi del primo livello chiedono un solo passaggio, una matrice da scrivere o un'equazione da risolvere. Quelli del secondo livello ne combinano due, come un sistema di nodi seguito da una resistenza efficace. Quelli del terzo chiedono di confrontare due situazioni o di scegliere fra più soluzioni ammesse, e di commentare il risultato. Rosalinda Sanfelice consiglia di affrontare ogni problema scrivendo prima le ipotesi del modello, poi le equazioni.

## Livello base {#base}

::: esercizio La laplaciana di un quadrato [base]
Quattro vertici formano un quadrato, con archi di conduttanza 1 fra vertici consecutivi. Scrivi la matrice laplaciana e verifica che il vettore costante appartenga al suo nucleo.
>>> soluzione
Nell'ordine dei vertici lungo il quadrato, le righe sono $(2,-1,0,-1)$, $(-1,2,-1,0)$, $(0,-1,2,-1)$, $(-1,0,-1,2)$. Ogni riga ha somma zero, quindi il prodotto con $(1,1,1,1)$ è il vettore nullo.
:::

::: esercizio Due cavi e una pedina [base]
Una catena $A$, $X$, $B$ ha conduttanze 2 fra $A$ e $X$ e 6 fra $X$ e $B$. Calcola $V_X$, la corrente, la resistenza efficace e la probabilità che una passeggiata partita da $X$ arrivi in $A$.
>>> soluzione
Da $2(V_X-1)+6V_X=0$ segue $V_X=1/4$ V; la corrente è $3/2$ A e la resistenza $2/3$ di ohm, cioè $\frac12+\frac16$. La passeggiata arriva in $A$ con probabilità $2/8=1/4$, al primo passo.
:::

::: esercizio La combustione del propano [base]
Bilancia $\alpha\,\mathrm{C_3H_8}+\beta\,\mathrm O_2\to\gamma\,\mathrm{CO_2}+\delta\,\mathrm{H_2O}$ con la matrice di composizione.
>>> soluzione
Da $3\alpha=\gamma$, $8\alpha=2\delta$, $2\beta=2\gamma+\delta$ con $\alpha=1$ si ha $\mathrm{C_3H_8}+5\,\mathrm O_2\to3\,\mathrm{CO_2}+4\,\mathrm{H_2O}$.
:::

::: esercizio L'ammoniaca con poco idrogeno [base]
Per $\mathrm N_2+3\,\mathrm H_2\to2\,\mathrm{NH_3}$, con 3 mol di azoto e 6 mol di idrogeno, trova il reagente limitante e la quantità massima di ammoniaca.
>>> soluzione
Le condizioni $3-\xi\ge0$ e $6-3\xi\ge0$ danno $\xi\le2$ mol: l'idrogeno è limitante, si formano al massimo 4 mol di ammoniaca e resta 1 mol di azoto.
:::

::: esercizio Garanzie con scelte fisse [base]
Per la matrice con righe $(1,4)$ e $(3,2)$ trova la migliore garanzia del primo giocatore e il miglior limite del secondo con scelte fisse.
>>> soluzione
Il massimo dei minimi di riga è 2, con la seconda riga; il minimo dei massimi di colonna è 3, con la prima colonna.
:::

## Livello medio {#medio}

::: esercizio Le miscele della stessa matrice [medio]
Per la matrice del problema precedente trova le strategie miste ottime e il valore.
>>> soluzione
Da $3-2p=2+2p$ si ha $p=1/4$; da $4-3q=2+q$ si ha $q=1/2$. Entrambi i certificati danno il valore $5/2$.
:::

::: esercizio Una rete con un collegamento trasversale [medio]
Quattro vertici $A$, $X$, $Y$, $B$ hanno archi con conduttanze 1 fra $A$ e $X$, 1 fra $A$ e $Y$, 2 fra $X$ e $Y$, 1 fra $X$ e $B$, 3 fra $Y$ e $B$. Trova i potenziali interni e la resistenza efficace.
>>> soluzione
Da $4V_X-2V_Y=1$ e $-2V_X+6V_Y=1$ seguono $V_X=2/5$ V e $V_Y=3/10$ V. Da $A$ escono $0{,}6+0{,}7=1{,}3$ A, quindi la resistenza è $10/13$ di ohm; da $X$ a $Y$ passano 0,2 A.
:::

::: esercizio Ferro e stagno [medio]
Bilancia $a\,\mathrm{Fe^{3+}}+b\,\mathrm{Sn^{2+}}\to c\,\mathrm{Fe^{2+}}+d\,\mathrm{Sn^{4+}}$ usando le righe del ferro, dello stagno e della carica. Spiega che cosa accadrebbe senza la riga della carica.
>>> soluzione
Da $a=c$, $b=d$ e $3a+2b=2c+4d$ segue $a=2b$: $2\,\mathrm{Fe^{3+}}+\mathrm{Sn^{2+}}\to2\,\mathrm{Fe^{2+}}+\mathrm{Sn^{4+}}$. Senza la carica sarebbe ammessa anche la scrittura con coefficienti tutti uguali a 1, che porta la carica da 5 a 6.
:::

::: esercizio Un ciclo di tre isomeri [medio]
Tre forme $A$, $B$, $C$ di una stessa molecola si trasformano secondo $A\to B$, $B\to C$, $C\to A$. Scrivi la matrice stechiometrica e trova i suoi nuclei sinistro e destro.
>>> soluzione
Le colonne $(-1,1,0)$, $(0,-1,1)$, $(1,0,-1)$ danno rango due. Entrambi i nuclei sono generati da $(1,1,1)$: a sinistra la quantità totale conservata, a destra il ciclo delle tre reazioni alla stessa velocità.
:::

::: esercizio Una passeggiata su quattro vertici in fila [medio]
I vertici $0$, $1$, $2$, $3$ sono in fila, con archi uguali fra vertici consecutivi; la passeggiata si ferma in 0 o in 3. Partendo da 1, trova la probabilità di fermarsi in 0 e il numero medio di passi.
>>> soluzione
Le probabilità soddisfano $h_1=\frac12(1+h_2)$ e $h_2=\frac12h_1$, quindi $h_1=2/3$ e $h_2=1/3$. I tempi soddisfano $t_1=1+\frac12t_2$ e $t_2=1+\frac12t_1$, quindi $t_1=t_2=2$.
:::

## Livello avanzato {#avanzato}

::: esercizio Togliere il collegamento trasversale [avanzato]
Nella rete del problema sui quattro vertici con il collegamento trasversale elimina l'arco fra $X$ e $Y$. Calcola i nuovi potenziali e la resistenza efficace, e confronta le variazioni delle probabilità di arrivo.
>>> soluzione
Ora $V_X=1/2$ V e $V_Y=1/4$ V; da $A$ escono 1,25 A, e la resistenza sale a $4/5$ di ohm, $2/65$ in più. Le probabilità di arrivo si muovono in versi opposti: da $X$ salgono da 0,4 a 0,5, da $Y$ scendono da 0,3 a 0,25, perché i due vertici hanno perso il collegamento reciproco.
:::

::: esercizio Una mossa dominata da una miscela [avanzato]
Per la matrice con righe $(4,0)$, $(0,4)$, $(1{,}5;\,1{,}5)$ mostra che nessuna delle altre due righe, presa da sola, domina la terza, e che tuttavia una strategia ottima le assegna peso zero. Trova il valore.
>>> soluzione
La terza riga batte la seconda nella prima colonna e la prima nella seconda. La miscela a metà delle prime due rende però $(2,2)$, di più in entrambe le colonne, e la terza riga riceve peso zero. Con $p=(1/2,1/2,0)$ e $q=(1/2,1/2)$ il valore è 2.
:::

::: esercizio Il carbonio che brucia in due modi [avanzato]
Con le specie $\mathrm C$, $\mathrm O_2$, $\mathrm{CO}$, $\mathrm{CO_2}$, mostra che il nucleo della matrice di composizione ha dimensione due. Se 3 mol di carbonio bruciano completamente con 2 mol di ossigeno, quanto monossido e quanto biossido di carbonio si formano?
>>> soluzione
Le righe $(1,0,1,1)$ e $(0,2,1,2)$ hanno rango due, e il nucleo, di dimensione due, è generato da $\mathrm C+\mathrm O_2\to\mathrm{CO_2}$ e $2\,\mathrm C+\mathrm O_2\to2\,\mathrm{CO}$. Da $\xi_1+2\xi_2=3$ e $\xi_1+\xi_2=2$ seguono $\xi_1=\xi_2=1$: 1 mol di biossido e 2 mol di monossido.
:::

::: esercizio La potenza come minimo [avanzato]
Per la rete del problema sui quattro vertici con il collegamento trasversale, calcola la potenza dissipata con i potenziali veri e con i potenziali di prova $V_X=V_Y=1/2$ V. Commenta il risultato.
>>> soluzione
Con i potenziali veri la somma è $0{,}36+0{,}49+0{,}02+0{,}16+0{,}27=1{,}30$ W, pari a 1 V per 1,3 A; con quelli di prova è $0{,}25+0{,}25+0+0{,}25+0{,}75=1{,}5$ W, di più, come garantisce il principio di minimo.
:::

::: esercizio Un premio per la carta [avanzato]
Nel gioco di sasso, carta e forbici chi vince con la carta guadagna 2, mentre le altre vittorie valgono 1. Trova la miscela ottima e spiega quale mossa ne approfitta.
>>> soluzione
Le righe sono $(0,-2,1)$, $(2,0,-1)$, $(-1,1,0)$; la matrice è antisimmetrica e il valore è zero. Da $2x_C=x_F$, $x_F=2x_S$, $x_S=x_C$ segue $x=(1/4,1/4,1/2)$: ne approfittano le forbici, che battono la carta.
:::

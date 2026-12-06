---
id: m07
titolo: Tre teoremi accanto al masso di Corton
sottotitolo: Tre dimostrazioni complete, con l'enunciato separato dalla prova; l'esistenza e l'unicità dei potenziali con valori fissati al bordo, il principio per cui la soluzione rende minima la potenza dissipata con la sua conseguenza sulla resistenza efficace, i certificati che stabiliscono il valore di un gioco e l'indifferenza sul supporto
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:masso
concetti: funzioni armoniche e principio del massimo; potenziali fissati al bordo e resistenza efficace; energia di Dirichlet e potenza dissipata; dualità della programmazione lineare; indifferenza sul supporto e dominanza; teorema minimax e valore del gioco
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Potenziali fissati al bordo», «Il potenziale come minimo di una somma di quadrati» e «Il simplesso e i due problemi lineari»
---
## Un equilibrio che si può dimostrare {#masso}

Il masso di Corton pesa circa 525 tonnellate e sta in bilico su un piedistallo che il vento carico di sabbia ha consumato più in basso, dove i granelli rimbalzano più spesso. Resta fermo finché la verticale del suo baricentro cade dentro l'appoggio; con una gravità di {{gRel|2}} volte quella terrestre il suo peso è di circa 4050 kilonewton, ma la condizione di equilibrio non dipende dal valore della gravità. Rosalinda Sanfelice ha scelto questo luogo per l'ultima lezione sulle prove, perché il masso illustra bene la differenza fra osservare un equilibrio e dimostrarlo. La classe della colonia {{colonia}} ha visto nei moduli precedenti tre risultati controllati su esempi numerici. Qui li dimostra in generale, separando ogni volta l'enunciato dalla prova.

In tutto il modulo una rete è un grafo finito e connesso con conduttanze $c_{ij}=c_{ji}>0$ sugli archi; i vertici sono divisi in un insieme di bordo $B$, che contiene almeno un vertice, e in un insieme di vertici interni $I$. La matrice laplaciana è $L$, con $(Lu)_i=\sum_jc_{ij}(u_i-u_j)$.

## Prima prova: un solo potenziale per ogni bordo {#unicita}

**Enunciato.** Siano assegnati valori reali $b_k$ nei vertici di bordo. Allora esiste uno e un solo vettore $u$ con $u_k=b_k$ per ogni $k\in B$ e $(Lu)_i=0$ per ogni $i\in I$. Inoltre ogni componente di $u$ è compresa fra il più piccolo e il più grande dei valori $b_k$.

**Dimostrazione.** Si comincia dal principio del massimo. Sia $w$ un vettore con $(Lw)_i=0$ per ogni vertice interno, e sia $M$ il suo valore massimo. Se il massimo è raggiunto in un vertice interno $i$, l'equazione $w_i=\sum_j(c_{ij}/d_i)w_j$ esprime $w_i$ come media dei vicini con pesi positivi e somma uno; poiché nessun vicino supera $M$, la media vale $M$ soltanto se tutti i vicini valgono $M$. Ogni vicino interno ha a sua volta tutti i vicini uguali a $M$, e così via lungo i cammini. Il grafo è connesso e contiene almeno un vertice di bordo, quindi un cammino da $i$ raggiunge il bordo, e il valore $M$ è assunto in un vertice di bordo. In ogni caso il massimo di $w$ è raggiunto sul bordo; con lo stesso ragionamento applicato a $-w$, anche il minimo.

L'unicità segue subito. Se $u$ e $u'$ sono due soluzioni con gli stessi valori al bordo, la differenza $w=u-u'$ soddisfa $(Lw)_i=0$ nei vertici interni e vale zero sul bordo. Il suo massimo e il suo minimo, raggiunti sul bordo, sono zero, quindi $w=0$.

Per l'esistenza si scrivono le equazioni interne separando le incognite dai dati: $L_{II}u_I=-L_{IB}b$, dove $L_{II}$ è il blocco della laplaciana con righe e colonne interne. Basta mostrare che $L_{II}$ è invertibile. Se $L_{II}z=0$ per un vettore interno $z$, il vettore $w$ che vale $z$ nei vertici interni e zero sul bordo soddisfa $(Lw)_i=(L_{II}z)_i=0$ nei vertici interni, perché i termini di bordo sono moltiplicati per zero. Per l'unicità appena dimostrata, $w=0$, quindi $z=0$: il nucleo di $L_{II}$ è banale e la matrice è invertibile. La soluzione esiste. L'ultima affermazione è il principio del massimo applicato alla soluzione stessa. $\square$

Corradino Scarpellini chiede dove sia entrata la condizione che il bordo non sia vuoto. Rosalinda indica il passaggio del cammino: senza un vertice di bordo raggiungibile, il massimo potrebbe restare all'interno, e infatti ogni costante risolverebbe le equazioni. Se il grafo avesse una parte separata da tutto il bordo, su quella parte si potrebbe aggiungere una costante qualunque, e l'unicità cadrebbe.

## Seconda prova: la potenza minima {#minimo}

**Enunciato.** Sia $u$ la soluzione della prima prova e sia $E(x)=\frac12\sum_{\{i,j\}}c_{ij}(x_i-x_j)^2$ per ogni vettore $x$. Allora, fra tutti i vettori $x$ con $x_k=b_k$ sul bordo, $u$ è l'unico che rende minima $E$. Di conseguenza, se in una rete con due vertici di bordo $A$ e $B$ si aumenta la conduttanza di un arco o si aggiunge un arco, la resistenza efficace fra $A$ e $B$ non aumenta.

**Dimostrazione.** Ogni vettore ammesso si scrive $x=u+z$ con $z_k=0$ sul bordo. Poiché $E(x)=\frac12x^TLx$ e $L$ è simmetrica,
$$E(u+z)=E(u)+z^TLu+\tfrac12z^TLz.$$
Il termine misto è $\sum_iz_i(Lu)_i$. Nei vertici interni $(Lu)_i=0$, sul bordo $z_i=0$, quindi ogni addendo è nullo. L'ultimo termine è $E(z)$, una somma di quadrati con pesi positivi, che è maggiore o uguale a zero e si annulla soltanto se $z$ è costante lungo ogni arco; poiché il grafo è connesso e $z$ vale zero sul bordo, questo accade solo per $z=0$. Quindi $E(x)\ge E(u)$, con l'uguaglianza soltanto per $x=u$.

Per la conseguenza, si fissano $b_A=1$ e $b_B=0$. La corrente che entra in $A$ è $(Lu)_A$, e la potenza fornita dal generatore è $1\cdot(Lu)_A=u^TLu=2E(u)$, perché $(Lu)_i=0$ nei vertici interni e $u_B=0$. D'altra parte la corrente con un volt applicato è il reciproco della resistenza efficace. Dunque
$$\frac1{R^{\mathrm{eff}}_{AB}}=2E(u)=\min_x\sum_{\{i,j\}}c_{ij}(x_i-x_j)^2,$$
con il minimo preso sui vettori con $x_A=1$ e $x_B=0$. Se una conduttanza aumenta, o se un arco nuovo compare con conduttanza positiva, la somma cresce o resta uguale per ogni $x$ fissato, e quindi anche il suo minimo cresce o resta uguale. Il reciproco della resistenza efficace non diminuisce, e la resistenza non aumenta. $\square$

Valdemaro Ugolini, che ha seguito la prova, riconosce il risultato del cavo fra gli anelli della colonia: aggiungendolo, la resistenza era scesa da 0,75 a circa 0,71 ohm. Ora sa che nessun cavo aggiunto avrebbe potuto farla salire. Corradino osserva che la dimostrazione ha evitato di risolvere il sistema. È bastato confrontare due minimi, e il minimo su un insieme di funzioni più costose è più grande.

## Terza prova: i certificati di un gioco {#certificati}

**Enunciato.** Sia $G$ una matrice $m\times n$ di guadagni del primo giocatore. Supponiamo che esistano due distribuzioni di probabilità $p^*$ e $q^*$ e un numero $v$ tali che $(G^Tp^*)_j\ge v$ per ogni colonna $j$ e $(Gq^*)_i\le v$ per ogni riga $i$. Allora $v$ è il valore del gioco, $p^*$ e $q^*$ sono strategie ottime, e ogni riga $i$ con $p^*_i>0$ soddisfa $(Gq^*)_i=v$.

**Dimostrazione.** Per ogni distribuzione $q$ del secondo giocatore, il guadagno atteso del primo con $p^*$ è $p^{*T}Gq=\sum_jq_j(G^Tp^*)_j\ge v\sum_jq_j=v$. Il primo giocatore si garantisce dunque almeno $v$. Per ogni distribuzione $p$ del primo, analogamente, $p^TGq^*=\sum_ip_i(Gq^*)_i\le v$: il secondo concede al massimo $v$. Nessuna strategia del primo può garantire più di $v$, perché contro $q^*$ ottiene al massimo $v$; nessuna strategia del secondo può concedere meno di $v$, perché contro $p^*$ concede almeno $v$. Quindi $\max_p\min_qp^TGq=\min_q\max_pp^TGq=v$, e le due strategie sono ottime.

Per l'ultima affermazione si calcola il guadagno atteso della coppia ottima in due modi. Dalle due disuguaglianze precedenti, $v\le p^{*T}Gq^*\le v$, quindi $p^{*T}Gq^*=v$. Si scrive allora
$$0=v-p^{*T}Gq^*=\sum_ip^*_i\bigl(v-(Gq^*)_i\bigr).$$
Ogni addendo è il prodotto di un numero non negativo, $p^*_i$, per un numero non negativo, $v-(Gq^*)_i$. Una somma di termini non negativi è zero soltanto se ogni termine è zero, e dove $p^*_i>0$ deve essere $(Gq^*)_i=v$. $\square$

Rosalinda fa notare che questa prova evita il teorema minimax. Lo verifica nel caso particolare in cui i certificati sono già noti. Il teorema garantisce che due certificati con lo stesso $v$ esistano sempre; la prova mostra come riconoscerli. Corradino applica l'ultima affermazione ai rigori del monolite: contro il portiere che si tuffa a caso con probabilità uguali, i due tiri usati rendono entrambi 70, mentre il tiro centrale, mai usato, rende 47,5. La relazione chiarisce anche un limite, perché le mosse fuori dal supporto possono rendere strettamente meno del valore.

## Per esercitarsi con le prove {#esercizi}

::: esercizio Una rete con due parti [medio]
Un grafo ha due componenti connesse; il bordo contiene vertici soltanto della prima. Mostra che le equazioni interne non determinano i valori nella seconda componente, e indica quale passaggio della prima prova viene meno.
>>> soluzione
Nella seconda componente ogni costante soddisfa tutte le equazioni interne, perché ogni differenza lungo un arco è nulla, e nessun valore di bordo la fissa. Viene meno il passaggio in cui il cammino da un vertice interno raggiunge il bordo: nella seconda componente il massimo può restare all'interno, e il blocco $L_{II}$ ha nel nucleo il vettore che vale 1 sulla seconda componente e 0 altrove.
:::

::: esercizio Togliere un cavo [medio]
Usa la seconda prova per mostrare che togliere un arco da una rete che resta connessa lascia invariata o aumenta la resistenza efficace fra due vertici.
>>> soluzione
Togliere un arco equivale a portarne la conduttanza a zero. Per ogni vettore $x$ con $x_A=1$ e $x_B=0$ la somma dei quadrati pesati diminuisce o resta uguale, quindi anche il minimo diminuisce o resta uguale. Il reciproco della resistenza efficace non aumenta, e la resistenza non diminuisce.
:::

::: esercizio Un certificato da verificare [avanzato]
Per la matrice con righe $(3,-1)$ e $(-2,4)$ verifica che $p^*=(3/5,2/5)$, $q^*=(1/2,1/2)$ e $v=1$ soddisfano le ipotesi della terza prova.
>>> soluzione
Si ha $G^Tp^*=(3\cdot\frac35-2\cdot\frac25,\ -\frac35+4\cdot\frac25)=(1,1)$, quindi ogni colonna rende almeno 1. Inoltre $Gq^*=(\frac{3-1}2,\frac{-2+4}2)=(1,1)$, quindi ogni riga rende al massimo 1. Le ipotesi sono soddisfatte con $v=1$; il valore del gioco è 1, e poiché entrambe le righe hanno peso positivo, entrambe rendono esattamente 1 contro $q^*$.
:::

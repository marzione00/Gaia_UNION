---
unit: sistemi-lineari-2
titolo: Riduzione a gradini, rango e parametri liberi
sottotitolo: Matrici a gradini, teorema di Rouché-Capelli, struttura delle soluzioni
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Equazioni indipendenti di un sistema
Un sistema ha quattro incognite e tre equazioni:

$$\begin{cases}x_1+2x_2+x_3+x_4=4\\2x_1+4x_2+3x_3+x_4=9\\x_1+2x_2+2x_3=5\end{cases}$$

Ha soluzioni? E se ne ha infinite, quanti numeri si possono scegliere a piacere?
:::

Con quattro incognite manca un disegno da guardare. Osservando i numeri, la seconda equazione meno la prima dà $x_1+2x_2+2x_3=5$, che è la terza. Le equazioni scritte sono tre, le informazioni indipendenti soltanto due. In un sistema di cinquanta equazioni una coincidenza simile sfuggirebbe a chiunque, e serve un modo sicuro per scoprirla.

## L'idea in parole {#idea}

::: idea Una scala che conta da sola
Con le mosse sulle righe ogni sistema si porta in una forma in cui ogni equazione comincia più a destra della precedente. In quella forma le equazioni superflue diventano righe di zeri e si vedono. Il numero di gradini dice quante informazioni c'erano davvero; le incognite senza gradino sono quelle che si possono scegliere.
:::

Si può pensare a un gruppo di testimoni. Dopo averli ascoltati tutti, si riordinano le deposizioni in modo che ciascuna aggiunga qualcosa a quelle già lette. Chi ripete ciò che altri hanno detto finisce in fondo, con un foglio vuoto. Chi si contraddice finisce in fondo con un foglio che dice «zero uguale uno».

L'analogia ha due limiti.

- Un testimone ripete una frase intera. Una riga può essere superflua perché è la somma di altre tre, ciascuna moltiplicata per un numero diverso, e a occhio sembra nuova.
- Fra testimoni si può indicare chi mente. In un sistema impossibile la contraddizione appartiene all'insieme: spesso basta togliere una riga qualunque fra quelle coinvolte per farla sparire.

## L'esperimento guidato {#esperimento}

::: previsione Variabile libera e pivot mancante
Il sistema del problema, portato a gradini, ha una riga di zeri. Quante incognite resteranno libere?
( ) Nessuna, perché le equazioni di partenza sono tre.
( ) Una, la differenza fra quattro incognite e tre equazioni.
(x) Due, la differenza fra quattro incognite e due gradini.
( ) Quattro, perché le soluzioni sono infinite.
>>> esito
Contano i gradini. Le righe diverse da zero sono due, e ciascuna permette di ricavare un'incognita dalle altre. Delle quattro incognite due si ricavano e due si scelgono. Il conto con le equazioni di partenza darebbe una sola libertà, e sarebbe sbagliato proprio perché una di esse era una ripetizione.
:::

::: laboratorio gauss
{"matrice":[[1,2,1,1,4],[2,4,3,1,9],[1,2,2,0,5]]}
---
Premi «Prossima mossa» finché la matrice è ridotta. Conta i gradini e guarda le colonne in cui mancano: sono la seconda e la quarta.
:::

Nella forma finale le due righe rimaste dicono $x_1+2x_2+2x_4=3$ e $x_3-x_4=1$. Ogni valore di $x_2$ e di $x_4$ determina gli altri due numeri. Provando a cambiare l'ultimo termine noto da $5$ a $6$, la riga di zeri diventerebbe $0=1$: la stessa ripetizione, con una bugia nel termine noto, rende tutto impossibile.

## Il formalismo {#formalismo}

::: definizione Matrice completa e operazioni elementari
La **matrice completa** di $A\vect{x}=\vect{b}$ è $(A\mid\vect{b})$, la matrice dei coefficienti con in più la colonna dei termini noti. Le **operazioni elementari** sulle righe sono tre: scambiare due righe, $R_i\leftrightarrow R_j$; moltiplicare una riga per un numero $k\neq 0$; aggiungere a una riga un multiplo di un'altra, $R_i\leftarrow R_i+kR_j$ con $j\neq i$.
:::

Ciascuna si annulla con un'operazione dello stesso tipo, e per questo le soluzioni restano le stesse.

::: definizione Matrice a gradini, pivot, rango
Una matrice è **a gradini** se le righe nulle stanno in fondo e il primo elemento non nullo di ogni riga si trova più a destra di quello della riga precedente. Quei primi elementi si chiamano **pivot**. La matrice è in forma **ridotta** se ogni pivot vale $1$ ed è l'unico elemento non nullo della sua colonna. Il **rango** di $A$, scritto $\operatorname{rg}A$, è il numero di pivot di una sua forma a gradini.
:::

Forme a gradini di una stessa matrice possono avere numeri diversi, secondo le mosse scelte. Il numero di pivot e le colonne in cui cadono sono invece sempre gli stessi, e la forma ridotta è una sola.

::: lettura La matrice completa dopo le mosse
{"w":420,"h":204,"items":[{"t":"poly","pts":[[56,50],[56,96],[180,96],[180,142],[390,142]],"c":"accent","w":2.4},{"t":"line","p":[330,40,330,186],"c":"muted"},{"t":"rect","vuoto":true,"p":[125,46,46,136],"c":"force2","r":8,"dash":true,"parte":"l"},{"t":"rect","vuoto":true,"p":[249,46,46,136],"c":"force2","r":8,"dash":true,"parte":"l"},{"t":"circle","vuoto":true,"p":[86,72,17],"c":"force","parte":"p"},{"t":"text","p":[86,78],"s":"1","size":19,"c":"force","parte":"p"},{"t":"text","p":[148,78],"s":"2","size":19,"c":"force2","parte":"l"},{"t":"text","p":[210,78],"s":"0","size":19,"c":"ax"},{"t":"text","p":[272,78],"s":"2","size":19,"c":"force2","parte":"l"},{"t":"text","p":[360,78],"s":"3","size":19,"c":"force3","parte":"b"},{"t":"text","p":[86,124],"s":"0","size":19,"c":"ax"},{"t":"text","p":[148,124],"s":"0","size":19,"c":"force2","parte":"l"},{"t":"circle","vuoto":true,"p":[210,118,17],"c":"force","parte":"p"},{"t":"text","p":[210,124],"s":"1","size":19,"c":"force","parte":"p"},{"t":"text","p":[272,124],"s":"−1","size":19,"c":"force2","parte":"l"},{"t":"text","p":[360,124],"s":"1","size":19,"c":"force3","parte":"b"},{"t":"text","p":[86,170],"s":"0","size":19,"c":"muted","parte":"z"},{"t":"text","p":[148,170],"s":"0","size":19,"c":"muted","parte":"z"},{"t":"text","p":[210,170],"s":"0","size":19,"c":"muted","parte":"z"},{"t":"text","p":[272,170],"s":"0","size":19,"c":"muted","parte":"z"},{"t":"text","p":[360,170],"s":"0","size":19,"c":"muted","parte":"z"},{"t":"text","p":[86,32],"s":"x₁","size":16,"i":true,"c":"force","parte":"p"},{"t":"text","p":[148,32],"s":"x₂","size":16,"i":true,"c":"force2","parte":"l"},{"t":"text","p":[210,32],"s":"x₃","size":16,"i":true,"c":"force","parte":"p"},{"t":"text","p":[272,32],"s":"x₄","size":16,"i":true,"c":"force2","parte":"l"}]}
---
$$\parte{p}{x_1}+2\,\parte{l}{x_2}+2\,\parte{l}{x_4}=\parte{b}{3},\qquad \parte{p}{x_3}-\parte{l}{x_4}=\parte{b}{1}$$

[p] $x_1,\;x_3$ : le incognite dei pivot: ciascuna si ricava dalla propria riga
[l] $x_2,\;x_4$ : le incognite libere, nelle colonne senza pivot: si scelgono a piacere
[b] $3,\;1$ : i termini noti dopo le mosse
[z] $0=0$ : la riga che era una ripetizione delle altre
:::

::: legge Teorema di Rouché-Capelli
Il sistema $A\vect{x}=\vect{b}$ in $n$ incognite ha soluzioni se e solo se $\operatorname{rg}A=\operatorname{rg}(A\mid\vect{b})$. In quel caso le soluzioni dipendono da $n-\operatorname{rg}A$ parametri liberi.
:::

| Confronto dei ranghi | Che cosa si vede nei gradini | Soluzioni |
|---|---|---|
| $\operatorname{rg}(A\mid\vect{b})=\operatorname{rg}A+1$ | un pivot nella colonna dei termini noti | nessuna |
| ranghi uguali a $n$ | un pivot per ogni incognita | una |
| ranghi uguali e minori di $n$ | qualche colonna senza pivot | infinite |

Poiché ogni riga porta al massimo un pivot, e così ogni colonna, il rango è minore o uguale sia al numero di righe sia al numero di colonne. Se ne ricava un fatto utile prima ancora di calcolare: un sistema compatibile con meno equazioni che incognite ha sempre infinite soluzioni, perché i pivot non bastano a coprire tutte le colonne. Con più equazioni che incognite succede spesso il contrario. Le righe in eccesso devono ridursi a zero, e basta un termine noto fuori posto perché una di loro diventi impossibile.

Resta da descrivere l'insieme delle soluzioni quando sono infinite. Il sistema $A\vect{x}=\vect{0}$, con gli stessi coefficienti e termini noti nulli, si chiama **omogeneo associato**. Ha sempre almeno la soluzione nulla, e tutte le altre raccontano le libertà del sistema.

::: legge Struttura delle soluzioni
Se $\vect{p}$ è una soluzione di $A\vect{x}=\vect{b}$, le soluzioni sono tutti e soli i vettori $\vect{p}+\vect{h}$, con $\vect{h}$ soluzione di $A\vect{x}=\vect{0}$.
:::

Nel problema iniziale, scegliendo $x_2=x_4=0$ si trova $\vect{p}=(3,0,1,0)$. Le libertà corrispondono ai vettori $(-2,1,0,0)$ e $(-2,0,1,1)$, ottenuti mettendo a $1$ un'incognita libera per volta nel sistema omogeneo. Quindi

$$\vect{x}=\begin{pmatrix}3\\0\\1\\0\end{pmatrix}+s\begin{pmatrix}-2\\1\\0\\0\end{pmatrix}+t\begin{pmatrix}-2\\0\\1\\1\end{pmatrix}.$$

Letta così, la formula separa due informazioni. Il vettore $\vect{p}$ dice dove si trova l'insieme delle soluzioni, e dipende dai termini noti. I vettori che moltiplicano $s$ e $t$ dicono in quali direzioni ci si può muovere restando dentro, e dipendono soltanto dai coefficienti. Con un parametro l'insieme è una retta, con due un piano, con zero un punto. Quando i termini noti cambiano, l'insieme delle soluzioni si sposta parallelamente a se stesso, oppure sparisce del tutto.

## Le dimostrazioni {#dimostrazione}

**Rouché-Capelli.** Le operazioni elementari conservano le soluzioni, quindi si può supporre $(A\mid\vect{b})$ già in forma ridotta. Un pivot nella colonna dei termini noti significa una riga $0=1$, e il sistema è impossibile. I pivot di $(A\mid\vect{b})$ sono quelli di $A$ con in più, eventualmente, quello nella colonna di $\vect{b}$: i due ranghi sono diversi esattamente quando questo pivot c'è.

Se invece manca, ogni riga non nulla ha il pivot in una colonna di $A$ e afferma che l'incognita del pivot, sommata a una combinazione di incognite libere, è uguale a un numero. Dati valori qualsiasi alle $n-\operatorname{rg}A$ incognite libere, ogni riga fornisce il valore della propria incognita, in un modo solo. $\square$

**Struttura delle soluzioni.** Se $A\vect{p}=\vect{b}$ e $A\vect{h}=\vect{0}$, allora $A(\vect{p}+\vect{h})=\vect{b}+\vect{0}=\vect{b}$. Viceversa, se $\vect{q}$ è una soluzione qualsiasi, la differenza $\vect{h}=\vect{q}-\vect{p}$ soddisfa $A\vect{h}=\vect{b}-\vect{b}=\vect{0}$, e $\vect{q}=\vect{p}+\vect{h}$. $\square$

::: approfondimento Unicità del rango
Due forme a gradini della stessa $A$ descrivono lo stesso sistema omogeneo, quindi hanno le stesse soluzioni di $A\vect{x}=\vect{0}$. Una colonna è priva di pivot quando la sua incognita può essere diversa da zero mentre sono nulle tutte quelle alla sua destra. Questa condizione parla delle soluzioni e ignora le mosse: le colonne libere sono perciò le stesse in tutte e due le forme, e con loro il numero dei pivot.
:::

## Esempi svolti {#esempi}

::: esempio Riduzione a gradini di un sistema
**Prima colonna.** Con $R_2\leftarrow R_2-2R_1$ e $R_3\leftarrow R_3-R_1$ si ha

$$\left(\begin{array}{rrrr|r}1&2&1&1&4\\0&0&1&-1&1\\0&0&1&-1&1\end{array}\right).$$

**Terza colonna.** La seconda colonna, sotto la prima riga, è già nulla: il gradino successivo cade nella terza. Con $R_3\leftarrow R_3-R_2$ l'ultima riga si annulla.

**Forma ridotta.** Con $R_1\leftarrow R_1-R_2$ si toglie il numero sopra il pivot:

$$\left(\begin{array}{rrrr|r}1&2&0&2&3\\0&0&1&-1&1\\0&0&0&0&0\end{array}\right).$$

**La lettura.** I ranghi di $A$ e della matrice completa sono entrambi $2$. Le incognite sono $4$, quindi i parametri liberi sono $2$.
:::

::: esempio Rango al variare di un parametro
Studiare al variare di $k$ il sistema di matrice completa $\left(\begin{array}{rrr|r}1&1&1&1\\1&k&1&1\\1&1&k&2\end{array}\right)$.

**Le mosse.** Sottraendo la prima riga dalle altre due:

$$\left(\begin{array}{rrr|r}1&1&1&1\\0&k-1&0&0\\0&0&k-1&1\end{array}\right).$$

**Se $k\neq 1$** i pivot sono tre, uno per incognita. La soluzione è unica: $z=\dfrac{1}{k-1}$, $y=0$, $x=1-\dfrac{1}{k-1}=\dfrac{k-2}{k-1}$.

**Se $k=1$** la terza riga dice $0=1$. Il rango di $A$ è $1$, quello della matrice completa è $2$, e il sistema è impossibile. Dividere per $k-1$ senza discutere il caso $k=1$ avrebbe nascosto questa possibilità.
:::

## Gli errori tipici {#errori}

::: errore Operazioni simultanee su righe diverse
Fare insieme $R_1\leftarrow R_1-R_2$ e $R_2\leftarrow R_2-R_1$ leggendo in entrambe i valori vecchi è scorretto: le due righe nuove sono una l'opposta dell'altra, e un'informazione è andata persa. Le mosse si eseguono una dopo l'altra, e ciascuna usa le righe come sono in quel momento.
:::

::: errore Rango letto sulla matrice non ridotta
Una matrice con tre righe tutte diverse può avere rango $2$, come nel problema iniziale. Il rango si conta sui gradini, dopo le mosse.
:::

::: errore Operazioni miste su righe e colonne
Le mosse sulle righe conservano le soluzioni. Aggiungere a una colonna un multiplo di un'altra cambia il significato delle incognite, e la soluzione letta alla fine appartiene a un altro problema. Per risolvere un sistema si lavora soltanto sulle righe.
:::

## Esercizi {#esercizi}

::: esercizio Numero di parametri liberi [base]
Un sistema compatibile ha $7$ incognite, $5$ equazioni e rango $4$. Quanti parametri liberi ha? Quante equazioni erano superflue?
>>> soluzione
**I parametri.** Sono $n-\operatorname{rg}A=7-4=3$.
---
**Le equazioni.** Le righe non nulle a gradini sono $4$, quindi una delle $5$ era una combinazione delle altre.
:::

::: esercizio Soluzioni dalla forma ridotta [base]
La forma ridotta di un sistema è $\left(\begin{array}{rrr|r}1&0&-2&5\\0&1&3&-1\\0&0&0&0\end{array}\right)$. Scrivi tutte le soluzioni.
>>> soluzione
**Le incognite libere.** La terza colonna è priva di pivot: $z=t$.
---
**Le altre.** $x=5+2t$ e $y=-1-3t$.
---
**In forma di vettori.** $(x,y,z)=(5,-1,0)+t\,(2,-3,1)$: una retta nello spazio.
:::

::: esercizio Sistema di tre equazioni in tre incognite [medio]
Risolvi $x+y+z=6$, $x+2y+3z=14$, $2x+y-z=1$.
>>> soluzione
**Prima colonna.** $R_2\leftarrow R_2-R_1$ e $R_3\leftarrow R_3-2R_1$ danno $y+2z=8$ e $-y-3z=-11$.
---
**Seconda colonna.** Sommando le due: $-z=-3$, quindi $z=3$. I pivot sono tre e la soluzione è unica.
---
**All'indietro.** $y=8-6=2$ e $x=6-2-3=1$. Controllo nella terza: $2+2-3=1$.
:::

::: esercizio Condizione di compatibilità [medio]
Quale relazione devono soddisfare $a$, $b$ e $c$ perché il sistema $x+y=a$, $y+z=b$, $x+2y+z=c$ abbia soluzioni?
>>> soluzione
**Le mosse.** $R_3\leftarrow R_3-R_1$ dà $y+z=c-a$. Poi $R_3\leftarrow R_3-R_2$ dà $0=c-a-b$.
---
**La condizione.** Il sistema è compatibile esattamente quando $c=a+b$.
---
**Il senso.** Il primo membro della terza equazione è la somma dei primi due. I termini noti devono rispettare la stessa relazione.
:::

::: esercizio Sistema con soluzioni assegnate [avanzato]
Trova un sistema lineare in tre incognite le cui soluzioni siano esattamente i punti $(1,0,2)+t\,(1,1,-1)$.
>>> soluzione
**Eliminare il parametro.** Da $y=t$ si ha $x=1+y$ e $z=2-y$.
---
**Le equazioni.** $x-y=1$ e $y+z=2$.
---
**Il controllo dei gradini.** I pivot sono due e le incognite tre: resta un parametro, come richiesto. Le soluzioni sono proprio una retta.
---
**La risposta è libera.** Ogni sistema ottenuto da questo con operazioni elementari, per esempio $x+z=3$ e $y+z=2$, va altrettanto bene.
:::

## Hai capito? {#domande}

::: domanda Sistema omogeneo sottodeterminato
Un sistema omogeneo ha $3$ equazioni e $5$ incognite. Che cosa è sicuramente vero?
( ) Ha soltanto la soluzione nulla. | I pivot sono al massimo $3$, quindi almeno due incognite restano libere e danno soluzioni diverse da zero.
(x) Ha infinite soluzioni. | La soluzione nulla c'è sempre, e con al massimo $3$ pivot restano almeno $5-3=2$ parametri liberi.
( ) Può essere impossibile. | Un sistema omogeneo ha sempre la soluzione nulla: con termini noti nulli una riga $0=1$ non può comparire.
:::

::: domanda Pivot nella colonna dei termini noti
Nella forma a gradini della matrice completa un pivot sta nella colonna dei termini noti. Che cosa significa?
(x) Il sistema è impossibile. | Quella riga ha coefficienti tutti nulli e un termine noto diverso da zero: dice $0=c$ con $c\neq 0$.
( ) L'ultima incognita è libera. | La colonna dei termini noti è fuori dal gruppo delle incognite, e un pivot indica comunque il contrario della libertà.
( ) Le soluzioni sono infinite. | Le soluzioni infinite si riconoscono dalle colonne di $A$ senza pivot, purché il sistema sia compatibile.
:::

::: domanda Media e differenza di due soluzioni
$\vect{p}$ e $\vect{q}$ risolvono $A\vect{x}=\vect{b}$, con $\vect{b}\neq\vect{0}$. Quale vettore risolve lo stesso sistema?
( ) $\vect{p}+\vect{q}$ | Si ottiene $A(\vect{p}+\vect{q})=2\vect{b}$, diverso da $\vect{b}$.
( ) $\vect{p}-\vect{q}$ | Si ottiene $\vect{0}$: la differenza risolve il sistema omogeneo associato.
(x) $\tfrac12\vect{p}+\tfrac12\vect{q}$ | $A$ dà $\tfrac12\vect{b}+\tfrac12\vect{b}=\vect{b}$. È il punto a metà strada fra le due soluzioni.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Le tre operazioni elementari sulle righe conservano le soluzioni.
- Nella forma a gradini si contano i pivot: il loro numero è il rango.
- Il sistema ha soluzioni quando il rango dei coefficienti e quello della matrice completa coincidono.
- I parametri liberi sono le incognite meno il rango.
- Ogni soluzione è una soluzione particolare più una soluzione del sistema omogeneo.
:::

**Prima di questa lezione**: [Equazioni lineari e insieme delle soluzioni](unit:sistemi-lineari-1).

**Dopo questa lezione**: [Algoritmo di eliminazione di Gauss](unit:sistemi-lineari-3), con l'algoritmo completo e il suo costo; [Spazi vettoriali, basi, dimensione](unit:spazi-basi-e-dimensione-2), dove il numero di parametri liberi diventa una dimensione.

**Per approfondire**: S. Lang, *Algebra lineare*, i capitoli sui sistemi e sul rango; G. Strang, *Introduction to Linear Algebra*, sulle colonne libere e sulla soluzione completa.

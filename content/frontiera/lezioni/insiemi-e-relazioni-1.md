---
unit: insiemi-e-relazioni-1
titolo: Insiemi e operazioni
sottotitolo: Il vocabolario con cui è scritta tutta la matematica
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Confronto fra due elenchi
Un'associazione ha due file: $40\,000$ indirizzi di chi riceve la rivista, $25\,000$ di chi ha pagato la quota. Entrambi contengono ripetizioni e sono in ordine casuale. Chi riceve la rivista senza aver pagato?
:::

Confrontando ogni indirizzo del primo file con tutti quelli del secondo si fanno un miliardo di confronti. Eppure la domanda è semplice, e la complicazione viene da due informazioni inutili: in che ordine sono scritti i nomi, e quante volte compaiono. Conta soltanto **chi c'è**. Un insieme è proprio questo, un elenco da cui ordine e ripetizioni sono stati tolti. Restano l'appartenenza e poche operazioni, che un calcolatore esegue in un attimo.

## L'idea in parole {#idea}

::: idea Conta solo chi è dentro
Un insieme è determinato dai suoi elementi: due insiemi con gli stessi elementi sono lo stesso insieme. Ogni operazione fra insiemi traduce una parola della logica. Unire è dire «o», intersecare è dire «e», togliere è dire «non».
:::

Un insieme somiglia alla lista degli invitati tenuta da chi sta alla porta. A ogni persona risponde sì o no. Se un nome è scritto due volte la persona entra una volta sola, e l'ordine della lista è indifferente.

L'analogia ha due limiti.

- Una lista è finita e scritta per intero. L'insieme dei numeri pari è infinito, e si dà con una regola che risponde sì o no.
- Un invitato è una persona. Gli elementi di un insieme possono essere altri insiemi, e una scatola che contiene una scatola vuota è diversa da una scatola vuota.

## L'esperimento guidato {#esperimento}

::: previsione Numero di sottoinsiemi
Una pizzeria offre $10$ ingredienti, e ciascuno si può mettere o no. Quante pizze diverse si possono ordinare, compresa quella senza nulla?
( ) $20$
( ) $100$
(x) $1024$
( ) $3\,628\,800$
>>> esito
Per ogni ingrediente ci sono due scelte, indipendenti dalle altre: $2\cdot 2\cdots 2=2^{10}=1024$. Una pizza è un **sottoinsieme** degli ingredienti. Con $20$ ingredienti le pizze superano il milione: ogni elemento in più raddoppia i sottoinsiemi.
:::

::: laboratorio verita
{"vista":"confronto","scelte":[{"nome":"A∩(B∪C), (A∩B)∪(A∩C)","formule":["a & (b | c)","(a & b) | (a & c)"]},{"nome":"(A∪B)ᶜ, Aᶜ∩Bᶜ","formule":["!(a | b)","!a & !b"]},{"nome":"A∖B, B∖A","formule":["a & !b","b & !a"]},{"nome":"(A∖B)∪(B∖A), (A∪B)∖(A∩B)","formule":["(a & !b) | (b & !a)","(a | b) & !(a & b)"]}]}
---
La lettera $a$ vuol dire «l'elemento sta in $A$». Ogni riga della tabella è un tipo di elemento, cioè una zona del disegno con i cerchi che trovi più avanti. Quali coppie di insiemi coincidono sempre? Per quella che differisce, dove vivono gli elementi che fanno la differenza?
:::

Due insiemi sono uguali quando ogni elemento sta in entrambi o in nessuno, e questo si controlla zona per zona. Le otto combinazioni di $a,b,c$ sono le otto zone di tre cerchi che si intersecano. Un'uguaglianza fra insiemi e un'equivalenza fra formule sono la stessa cosa, vista da due parti.

## Il formalismo {#formalismo}

Si scrive $x\in A$ per «$x$ è un elemento di $A$», $x\notin A$ per il contrario. Un insieme si dà elencando gli elementi, $\{1,2,3\}$, oppure con una proprietà: $\{n\in\mathbb N : n>5\}$.

::: definizione Uguaglianza, inclusione, insieme vuoto
$A=B$ se hanno gli stessi elementi. $A\subseteq B$, «$A$ è **sottoinsieme** di $B$», se ogni elemento di $A$ sta in $B$. L'insieme **vuoto** $\varnothing$ è privo di elementi, ed è sottoinsieme di ogni insieme.
:::

| Operazione | Scrittura | $x$ vi appartiene se |
|---|---|---|
| unione | $A\cup B$ | $x\in A$ o $x\in B$ |
| intersezione | $A\cap B$ | $x\in A$ e $x\in B$ |
| differenza | $A\setminus B$ | $x\in A$ e $x\notin B$ |
| complementare in $U$ | $A^c$ | $x\in U$ e $x\notin A$ |

Il problema iniziale si scrive in tre simboli: rivista $\setminus$ quota.

::: lettura Tre cerchi, otto zone
{"w":420,"h":252,"items":[{"t":"poly","pts":[[248.0,100.0],[247.7,93.2],[246.8,86.5],[245.3,79.8],[243.3,73.3],[240.7,67.0],[237.5,61.0],[233.9,55.3],[229.8,49.9],[225.2,44.8],[220.1,40.2],[214.7,36.1],[209.0,32.5],[203.0,29.3],[196.7,26.7],[190.2,24.7],[183.5,23.2],[176.8,22.3],[170.0,22.0],[163.2,22.3],[156.5,23.2],[149.8,24.7],[143.3,26.7],[137.0,29.3],[131.0,32.5],[125.3,36.1],[119.9,40.2],[114.8,44.8],[110.2,49.9],[106.1,55.3],[102.5,61.0],[99.3,67.0],[96.7,73.3],[94.7,79.8],[93.2,86.5],[92.3,93.2],[92.0,100.0],[92.3,106.8],[93.2,113.5],[94.7,120.2],[96.7,126.7],[99.3,133.0],[102.5,139.0],[106.1,144.7],[110.2,150.1],[114.8,155.2],[119.9,159.8],[125.3,163.9],[131.0,167.5],[137.0,170.7],[143.3,173.3],[149.8,175.3],[156.5,176.8],[163.2,177.7],[170.0,178.0],[176.8,177.7],[183.5,176.8],[190.2,175.3],[196.7,173.3],[203.0,170.7],[209.0,167.5],[214.7,163.9],[220.1,159.8],[225.2,155.2],[229.8,150.1],[233.9,144.7],[237.5,139.0],[240.7,133.0],[243.3,126.7],[245.3,120.2],[246.8,113.5],[247.7,106.8],[248.0,100.0]],"close":true,"c":"force","w":3,"parte":"a"},{"t":"poly","pts":[[328.0,100.0],[327.7,93.2],[326.8,86.5],[325.3,79.8],[323.3,73.3],[320.7,67.0],[317.5,61.0],[313.9,55.3],[309.8,49.9],[305.2,44.8],[300.1,40.2],[294.7,36.1],[289.0,32.5],[283.0,29.3],[276.7,26.7],[270.2,24.7],[263.5,23.2],[256.8,22.3],[250.0,22.0],[243.2,22.3],[236.5,23.2],[229.8,24.7],[223.3,26.7],[217.0,29.3],[211.0,32.5],[205.3,36.1],[199.9,40.2],[194.8,44.8],[190.2,49.9],[186.1,55.3],[182.5,61.0],[179.3,67.0],[176.7,73.3],[174.7,79.8],[173.2,86.5],[172.3,93.2],[172.0,100.0],[172.3,106.8],[173.2,113.5],[174.7,120.2],[176.7,126.7],[179.3,133.0],[182.5,139.0],[186.1,144.7],[190.2,150.1],[194.8,155.2],[199.9,159.8],[205.3,163.9],[211.0,167.5],[217.0,170.7],[223.3,173.3],[229.8,175.3],[236.5,176.8],[243.2,177.7],[250.0,178.0],[256.8,177.7],[263.5,176.8],[270.2,175.3],[276.7,173.3],[283.0,170.7],[289.0,167.5],[294.7,163.9],[300.1,159.8],[305.2,155.2],[309.8,150.1],[313.9,144.7],[317.5,139.0],[320.7,133.0],[323.3,126.7],[325.3,120.2],[326.8,113.5],[327.7,106.8],[328.0,100.0]],"close":true,"c":"force2","w":3,"parte":"b"},{"t":"poly","pts":[[288.0,166.0],[287.7,159.2],[286.8,152.5],[285.3,145.8],[283.3,139.3],[280.7,133.0],[277.5,127.0],[273.9,121.3],[269.8,115.9],[265.2,110.8],[260.1,106.2],[254.7,102.1],[249.0,98.5],[243.0,95.3],[236.7,92.7],[230.2,90.7],[223.5,89.2],[216.8,88.3],[210.0,88.0],[203.2,88.3],[196.5,89.2],[189.8,90.7],[183.3,92.7],[177.0,95.3],[171.0,98.5],[165.3,102.1],[159.9,106.2],[154.8,110.8],[150.2,115.9],[146.1,121.3],[142.5,127.0],[139.3,133.0],[136.7,139.3],[134.7,145.8],[133.2,152.5],[132.3,159.2],[132.0,166.0],[132.3,172.8],[133.2,179.5],[134.7,186.2],[136.7,192.7],[139.3,199.0],[142.5,205.0],[146.1,210.7],[150.2,216.1],[154.8,221.2],[159.9,225.8],[165.3,229.9],[171.0,233.5],[177.0,236.7],[183.3,239.3],[189.8,241.3],[196.5,242.8],[203.2,243.7],[210.0,244.0],[216.8,243.7],[223.5,242.8],[230.2,241.3],[236.7,239.3],[243.0,236.7],[249.0,233.5],[254.7,229.9],[260.1,225.8],[265.2,221.2],[269.8,216.1],[273.9,210.7],[277.5,205.0],[280.7,199.0],[283.3,192.7],[285.3,186.2],[286.8,179.5],[287.7,172.8],[288.0,166.0]],"close":true,"c":"force3","w":3,"parte":"c"},{"t":"text","p":[84,40],"s":"A","c":"force","size":22,"i":true,"parte":"a"},{"t":"text","p":[336,40],"s":"B","c":"force2","size":22,"i":true,"parte":"b"},{"t":"text","p":[116,228],"s":"C","c":"force3","size":22,"i":true,"parte":"c"},{"t":"text","p":[128,90],"s":"100","c":"muted","size":17},{"t":"text","p":[292,90],"s":"010","c":"muted","size":17},{"t":"text","p":[210,218],"s":"001","c":"muted","size":17},{"t":"text","p":[210,76],"s":"110","c":"ax","size":17},{"t":"text","p":[158,152],"s":"101","c":"ax","size":17},{"t":"text","p":[262,152],"s":"011","c":"muted","size":17},{"t":"text","p":[210,128],"s":"111","c":"ax","size":17},{"t":"text","p":[356,232],"s":"000","c":"muted","size":17}]}
---
$$\parte{a}{A}\cap\big(\parte{b}{B}\cup\parte{c}{C}\big)=(A\cap B)\cup(A\cap C)$$

[a] $A$ : il cerchio in alto a sinistra; ogni zona porta tre cifre, e la prima vale $1$ dentro $A$
[b] $B$ : il cerchio in alto a destra: seconda cifra
[c] $C$ : il cerchio in basso: terza cifra. L'uguaglianza dice che i due membri coprono le zone $110$, $101$ e $111$
:::

::: legge Algebra degli insiemi
Unione e intersezione si comportano come $\lor$ e $\land$: sono commutative e associative, ciascuna si distribuisce sull'altra, e valgono le leggi di De Morgan, $(A\cup B)^c=A^c\cap B^c$ e $(A\cap B)^c=A^c\cup B^c$.
:::

Da insiemi dati se ne costruiscono di più grandi in due modi. L'**insieme delle parti** $\mathcal P(A)$ raccoglie tutti i sottoinsiemi di $A$: per $A=\{1,2\}$ è $\{\varnothing,\{1\},\{2\},\{1,2\}\}$. Il **prodotto cartesiano** $A\times B$ raccoglie tutte le coppie ordinate $(a,b)$ con $a\in A$ e $b\in B$. In una coppia l'ordine conta: $(1,2)\neq(2,1)$, mentre $\{1,2\}=\{2,1\}$. Il piano cartesiano è $\mathbb R\times\mathbb R$, e da qui viene il nome.

::: legge Cardinalità degli insiemi finiti
Se $A$ ha $m$ elementi e $B$ ne ha $n$, allora $|A\times B|=m\cdot n$ e $|\mathcal P(A)|=2^m$. Se $A$ e $B$ sono **disgiunti**, cioè $A\cap B=\varnothing$, vale $|A\cup B|=m+n$.
:::

I simboli $\in$ e $\subseteq$ si confondono spesso, e conviene fermarsi. $\in$ lega un elemento al suo insieme, $\subseteq$ due insiemi. Per $A=\{1,2\}$ è vero che $1\in A$ e $\{1\}\subseteq A$; sono frasi sbagliate $1\subseteq A$ e $\{1\}\in A$. Per $B=\{1,\{1\}\}$, invece, sono vere tutte e due: $\{1\}\in B$ perché $\{1\}$ è uno dei due elementi, e $\{1\}\subseteq B$ perché $1$ è l'altro.

::: approfondimento Costruzione insiemistica dei naturali
Si può fare matematica con insiemi soltanto? Sì, e i numeri naturali sono il primo passo. John von Neumann propose di chiamare $0$ l'insieme vuoto, e ogni numero l'insieme di quelli che lo precedono: $1=\{0\}=\{\varnothing\}$, $2=\{0,1\}$, $3=\{0,1,2\}$. Il numero $n$ ha così esattamente $n$ elementi, e $m<n$ significa $m\in n$. Anche la coppia ordinata si ottiene da insiemi: $(a,b)=\{\{a\},\{a,b\}\}$, un trucco di Kuratowski, permette di riconoscere chi viene prima. Poi arrivano gli interi, le frazioni, i reali, le funzioni. Nessuno pensa a $7$ come a un insieme di insiemi mentre fa la spesa. La costruzione serve ad altro: mostra che, se la teoria degli insiemi è priva di contraddizioni, lo è anche tutto ciò che ci si costruisce sopra.
:::

## Le dimostrazioni {#dimostrazione}

**Una legge di De Morgan.** Sia $x\in U$. $x\in(A\cup B)^c$ significa $\lnot(x\in A\lor x\in B)$, che per la logica equivale a $x\notin A\land x\notin B$, cioè $x\in A^c\cap B^c$. Ogni passaggio vale nei due versi, quindi gli elementi sono gli stessi. $\square$

**I sottoinsiemi sono $2^m$.** Si mettono in fila gli elementi di $A$. A ogni sottoinsieme corrisponde una parola di $m$ cifre binarie: $1$ dove l'elemento c'è, $0$ dove manca. Parole diverse danno sottoinsiemi diversi, e ogni parola ne dà uno. Le parole sono $2^m$. $\square$

**Il vuoto è unico.** Se $\varnothing$ e $\varnothing'$ sono entrambi privi di elementi, hanno gli stessi elementi, nessuno. Quindi sono uguali. $\square$

## Esempi svolti {#esempi}

::: esempio Operazioni su due elenchi di indirizzi
Rivista: $R=\{\text{ada},\text{bo},\text{cy},\text{dan}\}$. Quota: $Q=\{\text{bo},\text{dan},\text{eva}\}$.

**Chi riceve senza pagare.** $R\setminus Q=\{\text{ada},\text{cy}\}$.

**Chi paga senza ricevere.** $Q\setminus R=\{\text{eva}\}$: un errore dell'associazione, da correggere.

**Il controllo.** $|R\setminus Q|+|Q\setminus R|+|R\cap Q|=2+1+2=5=|R\cup Q|$: le tre zone sono disgiunte e insieme fanno l'unione.
:::

::: esempio Intersezione di due condizioni
Risolvere $x^2>4$ e $x<5$ fra i numeri reali.

**Due insiemi.** $A=(-\infty,-2)\cup(2,+\infty)$, $B=(-\infty,5)$.

**«E» vuol dire intersezione.** $A\cap B=(-\infty,-2)\cup(2,5)$, distribuendo.

**Con «o».** L'insieme sarebbe $A\cup B=\mathbb R$: ogni numero soddisfa almeno una delle due.
:::

::: esempio Profili di permessi
Un file si può leggere, scrivere, eseguire. Quanti profili di permessi esistono, e come si scrivono?

**I sottoinsiemi.** Di $\{r,w,x\}$ ce ne sono $2^3=8$.

**Le parole binarie.** $r$ vale $4$, $w$ vale $2$, $x$ vale $1$. Il profilo $\{r,x\}$ è $101$, cioè $5$.

**Nel sistema.** Il comando `chmod 750` assegna $\{r,w,x\}$ al proprietario, $\{r,x\}$ al gruppo e $\varnothing$ agli altri. L'intersezione di due profili è l'operazione «e» fra le cifre.
:::

In Python gli insiemi sono un tipo di dato, con le operazioni già pronte. Il programma confronta i due file, controlla una legge su tutti i sottoinsiemi, ed elenca le parti di un insieme.

```python Insiemi in pratica
from itertools import combinations

rivista = ["ada", "bo", "cy", "bo", "dan", "ada"]
quota = ["eva", "dan", "bo", "dan"]
R, Q = set(rivista), set(quota)
print(sorted(R - Q), sorted(Q - R), sorted(R & Q), len(R | Q))

def parti(A):
    return [set(c) for k in range(len(A) + 1) for c in combinations(sorted(A), k)]

U = {1, 2, 3, 4}
P = parti(U)
print(len(P), all(U - (A | B) == (U - A) & (U - B) for A in P for B in P))
print([sum(x) for x in parti({1, 2, 4})])
>>> uscita
['ada', 'cy'] ['eva'] ['bo', 'dan'] 5
16 True
[0, 1, 2, 4, 3, 5, 6, 7]
```

La seconda riga ha controllato $16\cdot 16=256$ coppie di insiemi. La terza mostra le otto somme possibili con $1,2,4$: sono i numeri da $0$ a $7$, ciascuno una volta sola, ed è il motivo per cui la scrittura binaria funziona.

## Gli errori tipici {#errori}

::: errore Appartenenza confusa con inclusione
$\varnothing\subseteq\{1,2\}$ è vera, $\varnothing\in\{1,2\}$ è falsa: gli elementi sono $1$ e $2$. In $\mathcal P(\{1,2\})$, invece, $\varnothing$ è un elemento.
:::

::: errore Doppio conteggio dell'intersezione
Se $30$ studenti seguono il corso di Python e $25$ quello di Java, gli iscritti ad almeno uno dei due sono $55$ soltanto se nessuno li segue entrambi. La formula corretta toglie i doppi, e la stazione sulla combinatoria la estende a molti insiemi.
:::

::: errore Insieme ambiente trascurato
«Il complementare dei pari» sono i dispari se si parla di interi, e una folla di altri numeri se si parla di reali. $A^c$ ha senso dopo aver dichiarato $U$.
:::

## Esercizi {#esercizi}

::: esercizio Operazioni fra insiemi di interi [base]
Con $U=\{1,\dots,10\}$, $A=\{2,4,6,8,10\}$, $B=\{3,6,9\}$, scrivi $A\cap B$, $A\cup B$, $A\setminus B$ e $(A\cup B)^c$.
>>> soluzione
**Le prime due.** $\{6\}$ e $\{2,3,4,6,8,9,10\}$.
---
**Le altre.** $\{2,4,8,10\}$ e $\{1,5,7\}$, i numeri primi con $6$.
:::

::: esercizio Appartenenza e inclusione in un insieme di insiemi [base]
Per $S=\{\varnothing,1,\{1,2\}\}$ di' se sono vere: $\varnothing\in S$; $\varnothing\subseteq S$; $\{1\}\in S$; $\{1\}\subseteq S$; $2\in S$.
>>> soluzione
**Vere.** $\varnothing\in S$, perché è elencato; $\varnothing\subseteq S$, sempre; $\{1\}\subseteq S$, perché $1\in S$.
---
**False.** $\{1\}\in S$: gli elementi sono $\varnothing$, $1$ e $\{1,2\}$. $2\in S$: il $2$ sta dentro un elemento, un livello più sotto.
:::

::: esercizio Differenza rispetto a un'unione [medio]
Dimostra che $A\setminus(B\cup C)=(A\setminus B)\cap(A\setminus C)$. Poi trova la formula per $A\setminus(B\cap C)$.
>>> soluzione
**Si traduce.** $x\in A\land\lnot(x\in B\lor x\in C)$.
---
**De Morgan.** $x\in A\land x\notin B\land x\notin C$, che si può leggere $(x\in A\land x\notin B)\land(x\in A\land x\notin C)$. $\square$
---
**L'altra.** Allo stesso modo $A\setminus(B\cap C)=(A\setminus B)\cup(A\setminus C)$: sottraendo, le operazioni si scambiano.
:::

::: esercizio Cardinalità di prodotti e insiemi delle parti [medio]
$A$ ha $3$ elementi e $B$ ne ha $4$. Quanti elementi hanno $A\times B$, $\mathcal P(A\times B)$, $\mathcal P(A)\times\mathcal P(B)$? Quanti sottoinsiemi di $B$ contengono un elemento fissato $b$?
>>> soluzione
**I conteggi.** $12$; $2^{12}=4096$; $8\cdot 16=128$.
---
**Con $b$ fissato.** Restano da decidere gli altri tre: $2^3=8$, la metà di $16$. Ogni sottoinsieme senza $b$ ha il suo gemello con $b$.
:::

::: esercizio Differenza simmetrica [avanzato]
Poni $A\,\triangle\,B=(A\setminus B)\cup(B\setminus A)$. Dimostra che $A\,\triangle\,B=\varnothing$ se e solo se $A=B$, e risolvi $A\,\triangle\,X=B$ nell'incognita $X$.
>>> soluzione
**In logica.** $x\in A\,\triangle\,B$ equivale a $(x\in A)\oplus(x\in B)$: vero quando i due valori sono diversi.
---
**Il vuoto.** È vuota se e solo se per ogni $x$ i due valori coincidono, cioè $A=B$. $\square$
---
**L'equazione.** $\oplus$ è associativa e $A\,\triangle\,A=\varnothing$. Applicando $A\,\triangle$ ai due membri: $X=A\,\triangle\,B$, soluzione unica.
---
**Che cosa si è scoperto.** I sottoinsiemi di $U$ con $\triangle$ formano una struttura in cui ogni equazione di questo tipo si risolve: è un gruppo, e se ne riparlerà.
:::

## Hai capito? {#domande}

::: domanda Uguaglianza estensionale
Quale insieme è uguale a $\{1,2,3\}$?
(x) $\{3,1,2,1\}$ | Ordine e ripetizioni sono irrilevanti.
( ) $\{\{1\},\{2\},\{3\}\}$ | I suoi elementi sono tre insiemi, ciascuno con un numero.
( ) $\{1,2,3,\varnothing\}$ | Ha un elemento in più, l'insieme vuoto.
:::

::: domanda Traduzione di una richiesta in operazioni
Quale insieme raccoglie «i libri di fisica che non sono né in prestito né in restauro»?
( ) $F\setminus(P\cap R)$ | Toglierebbe soltanto quelli in prestito **e** in restauro insieme.
(x) $F\setminus(P\cup R)$ | «Né l'uno né l'altro» è fuori dall'unione.
( ) $(F\setminus P)\cup(F\setminus R)$ | Contiene i libri in prestito e sani, che sono fuori posto.
:::

::: domanda Raddoppio dei sottoinsiemi
Aggiungendo un elemento a un insieme finito, il numero dei suoi sottoinsiemi:
( ) Aumenta di uno. | Il nuovo elemento si può unire a ognuno dei vecchi sottoinsiemi.
( ) Si eleva al quadrato. | Accadrebbe raddoppiando il numero degli elementi.
(x) Raddoppia. | Ogni vecchio sottoinsieme ne genera due, con e senza il nuovo elemento.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un insieme è determinato da chi gli appartiene: niente ordine, niente ripetizioni.
- $\cup$, $\cap$, complementare sono «o», «e», «non», con le stesse leggi.
- $\in$ lega un elemento a un insieme, $\subseteq$ due insiemi.
- $|A\times B|=m\cdot n$ e $|\mathcal P(A)|=2^m$.
:::

**Prima di questa lezione**: [Connettivi e quantificatori](unit:logica-2).

**Dopo questa lezione**: [Relazioni, funzioni, classi](unit:insiemi-e-relazioni-2), [Principi del conteggio](unit:combinatoria-1).

**Per approfondire**: P. Halmos, *Teoria elementare degli insiemi*; G. Lolli, *Guida alla teoria degli insiemi*.

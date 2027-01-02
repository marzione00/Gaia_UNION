---
unit: ricorsione-2
titolo: Ricorsione e induzione
sottotitolo: Dimostrare che una funzione è corretta e contarne i passi
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Torre di Hanoi
Tre pioli e una pila di dischi forati, dal più grande in basso al più piccolo in alto. Bisogna spostare la pila su un altro piolo muovendo un disco alla volta, senza mai appoggiare un disco su uno più piccolo.

Con tre dischi servono sette mosse. Quante ne servono con dieci? Con sessantaquattro? E come si può essere certi che un metodo funzioni con qualunque numero di dischi, visto che le prove possibili sono sempre un numero finito?
:::

Il gioco fu inventato dal matematico Édouard Lucas nel 1883, con una leggenda: in un tempio dei monaci spostano sessantaquattro dischi d'oro, e quando avranno finito il mondo finirà. La lezione permetterà di stabilire quanto tempo ci resta.

Eseguire il programma su molti casi aumenta la fiducia e lascia aperta la domanda. Per rispondere servono due strumenti: un ragionamento che copra tutti i valori di $n$ in una volta sola, e un'equazione che conti le mosse senza eseguirle.

## L'idea in parole {#idea}

::: idea Due facce dello stesso ragionamento
Un programma ricorsivo scende: per risolvere un caso si appoggia a casi più piccoli, fino a uno risolto direttamente. Una dimostrazione per induzione sale: parte dal caso risolto direttamente e mostra che ogni caso regge sul precedente. Il programma e la dimostrazione percorrono la stessa scala in versi opposti. Per questo chi scrive bene una funzione ricorsiva ha già in mano la prova che funziona.
:::

Per la torre il ragionamento è breve. Il disco più grande si può muovere soltanto quando è libero, e il piolo d'arrivo deve essere vuoto: tutti gli altri dischi stanno sul terzo piolo. Dunque si spostano gli $n-1$ dischi superiori sul piolo di appoggio, si muove il più grande, si riportano gli $n-1$ dischi sopra di lui. Le due operazioni sugli $n-1$ dischi sono lo stesso problema con un disco in meno.

Un'immagine usata spesso per l'induzione è una fila di tessere del domino. La prima cade, e ogni tessera che cade fa cadere la seguente: allora cadono tutte.

L'analogia ha due limiti.

- Le tessere cadono una dopo l'altra, nel tempo. Una dimostrazione vale per tutti i numeri insieme, senza che nessuno debba aspettare il turno.
- Ogni tessera è spinta soltanto da quella vicina. In molte dimostrazioni un caso si appoggia a più casi precedenti, anche lontani: è l'induzione forte, che serve quando una funzione dimezza il problema.

## L'esperimento guidato {#esperimento}

::: previsione Crescita del numero di mosse
Con tre dischi il metodo richiede sette mosse. Quante ne richiede con quattro?
( ) Otto: un disco in più, una mossa in più.
( ) Quattordici: il doppio.
(x) Quindici.
( ) Ventuno: sette per ogni disco dopo il primo.
>>> esito
Con quattro dischi si spostano i tre superiori, sette mosse, poi il più grande, una mossa, poi di nuovo i tre superiori, altre sette: $7+1+7=15$. Ogni disco in più raddoppia il lavoro e aggiunge uno.
:::

::: laboratorio ricorsione
{"algoritmo":"hanoi","valori":{"n":3},"scelte":["hanoi"]}
---
Segui le mosse nella riga in basso e controlla la previsione cambiando $n$. Nell'albero ogni nodo con almeno un disco corrisponde a una mossa: contali per $n=1$, $2$ e $3$.
:::

L'albero ha una forma regolare. Ogni chiamata ne apre due, quindi a ogni livello i nodi raddoppiano. Per $n=3$ le mosse sono $1+2+4=7$: una per il disco più grande, due per quello medio, quattro per il più piccolo.

C'è un'altra grandezza da osservare, l'altezza dell'albero. Con $n=3$ la pila contiene al massimo quattro chiamate, una per ogni valore da $3$ a $0$. Il numero di chiamate raddoppia a ogni disco, la profondità cresce di uno. La prima misura il tempo, la seconda la memoria.

## Il formalismo {#formalismo}

::: definizione Principio di induzione
Sia $P(n)$ un'affermazione che riguarda un intero $n\ge 0$. Se $P(0)$ è vera, e se per ogni $n\ge 0$ la verità di $P(n)$ implica quella di $P(n+1)$, allora $P(n)$ è vera per ogni $n\ge 0$.

Nell'**induzione forte** il passo può usare tutti i casi precedenti: da $P(0),\dots,P(n)$ si ricava $P(n+1)$.
:::

Per dimostrare che una funzione ricorsiva è corretta si prende come $P(n)$ la frase «sull'argomento $n$ la funzione termina e restituisce il risultato giusto». I casi base della funzione forniscono la base; il passo ricorsivo fornisce il passo, usando come ipotesi la correttezza sulle chiamate più piccole.

Per contare i passi si scrive un'**equazione di ricorrenza**, che esprime il costo di un problema attraverso quello dei problemi più piccoli.

::: lettura La ricorrenza della torre
{"w":470,"h":206,"items":[{"t":"line","p":[200,49,104,89],"c":"accent","w":2.6,"parte":"a"},{"t":"line","p":[200,49,296,89],"c":"accent","w":2.6,"parte":"a"},{"t":"line","p":[104,119,56,159],"c":"force2","parte":"t"},{"t":"line","p":[104,119,152,159],"c":"force2","parte":"t"},{"t":"line","p":[296,119,248,159],"c":"muted"},{"t":"line","p":[296,119,344,159],"c":"muted"},{"t":"rect","vuoto":true,"p":[162,19,76,30],"c":"force","r":8,"parte":"c"},{"t":"text","p":[200,39],"s":"disco 3","size":14,"c":"force","parte":"c"},{"t":"rect","vuoto":true,"p":[66,89,76,30],"c":"force2","r":8,"parte":"t"},{"t":"text","p":[104,109],"s":"disco 2","size":14,"c":"force2","parte":"t"},{"t":"rect","vuoto":true,"p":[258,89,76,30],"c":"body","r":8},{"t":"text","p":[296,109],"s":"disco 2","size":14,"c":"ax"},{"t":"rect","vuoto":true,"p":[18,159,76,30],"c":"force2","r":8,"parte":"t"},{"t":"text","p":[56,179],"s":"disco 1","size":14,"c":"force2","parte":"t"},{"t":"rect","vuoto":true,"p":[114,159,76,30],"c":"force2","r":8,"parte":"t"},{"t":"text","p":[152,179],"s":"disco 1","size":14,"c":"force2","parte":"t"},{"t":"rect","vuoto":true,"p":[210,159,76,30],"c":"body","r":8},{"t":"text","p":[248,179],"s":"disco 1","size":14,"c":"ax"},{"t":"rect","vuoto":true,"p":[306,159,76,30],"c":"body","r":8},{"t":"text","p":[344,179],"s":"disco 1","size":14,"c":"ax"},{"t":"text","p":[418,39],"s":"1 mossa","size":14,"c":"muted"},{"t":"text","p":[418,109],"s":"2 mosse","size":14,"c":"muted"},{"t":"text","p":[418,179],"s":"4 mosse","size":14,"c":"muted"}]}
---
$$T(n)=\parte{a}{2}\,\parte{t}{T(n-1)}+\parte{c}{1}$$

La figura mostra le mosse per $n=3$, livello per livello.
[a] $2$ : quante volte il problema più piccolo viene risolto; è il numero di rami che escono da ogni nodo
[t] $T(n-1)$ : il costo di ciascun problema più piccolo; nella figura, il sottoalbero di sinistra
[c] $1$ : il lavoro di questa chiamata, qui la mossa del disco più grande
:::

La ricorrenza si risolve **srotolandola**. Sostituendo più volte,

$$T(n)=2T(n-1)+1=4T(n-2)+2+1=8T(n-3)+4+2+1=\dots$$

Dopo $n$ sostituzioni resta $T(0)=0$, e $T(n)=1+2+4+\dots+2^{n-1}=2^n-1$.

Le ricorrenze più comuni hanno soluzioni che conviene riconoscere. Nella tabella $c$ è una costante e si indica soltanto l'andamento per $n$ grande.

| Ricorrenza | Andamento | Esempio |
|---|---|---|
| $T(n)=T(n-1)+c$ | $n$ | fattoriale |
| $T(n)=T(n-1)+c\,n$ | $n^2$ | ordinamento per selezione |
| $T(n)=T(n/2)+c$ | $\log n$ | ricerca binaria |
| $T(n)=2T(n/2)+c\,n$ | $n\log n$ | ordinamento per fusione |
| $T(n)=2T(n-1)+c$ | $2^n$ | torre di Hanoi |

Due particolari cambiano tutto. Sottrarre uno e dimezzare portano a costi lontanissimi. Aprire una chiamata o due, quando il problema si riduce soltanto di uno, separa il costo proporzionale a $n$ da quello esponenziale.

## La dimostrazione {#dimostrazione}

::: legge Numero minimo di mosse
Il metodo ricorsivo sposta $n$ dischi in $2^n-1$ mosse, e nessun altro metodo ne usa di meno.
:::

**Il metodo usa $2^n-1$ mosse.** Induzione su $n$. Per $n=0$ non serve alcuna mossa, e $2^0-1=0$. Supponiamo la formula vera per $n-1$. Il metodo compie $2^{n-1}-1$ mosse, poi una, poi ancora $2^{n-1}-1$. In totale $2(2^{n-1}-1)+1=2^n-1$.

**Il metodo rispetta le regole.** Le mosse sugli $n-1$ dischi superiori sono lecite per ipotesi induttiva, e la presenza del disco più grande sotto di loro è innocua, perché ogni altro disco può stargli sopra. Quando il più grande si muove, il piolo d'arrivo è vuoto.

**Nessuno può fare di meglio.** Sia $m(n)$ il numero minimo di mosse con $n$ dischi. Qualunque strategia deve muovere il disco più grande almeno una volta. Prima della sua prima mossa gli altri $n-1$ dischi devono trovarsi tutti su uno stesso piolo, diverso da quello di partenza e da quello su cui il disco andrà: per portarli lì servono almeno $m(n-1)$ mosse. Dopo l'ultima mossa del disco più grande gli altri $n-1$ stanno tutti su un piolo diverso da quello finale, e per portarli sopra di lui servono almeno altre $m(n-1)$ mosse. Quindi $m(n)\ge 2m(n-1)+1$. Con $m(0)=0$, per induzione $m(n)\ge 2^n-1$. $\square$

La seconda parte è un tipo di risultato raro e prezioso: riguarda tutti i metodi possibili, compresi quelli che nessuno ha ancora immaginato.

## Esempi svolti {#esempi}

::: esempio Algoritmo di Euclide ricorsivo
L'algoritmo di Euclide calcola il massimo comun divisore con una regola sola: $\mathrm{MCD}(a,b)=\mathrm{MCD}(b,\;a\bmod b)$, dove $a\bmod b$ è il resto della divisione, e $\mathrm{MCD}(a,0)=a$. Dimostrare che è corretto e applicarlo a $252$ e $105$.

**La regola conserva i divisori comuni.** Sia $a=qb+r$. Un numero che divide $b$ e $r$ divide anche $qb+r=a$. Un numero che divide $a$ e $b$ divide anche $a-qb=r$. Le coppie $(a,b)$ e $(b,r)$ hanno quindi gli stessi divisori comuni, e lo stesso massimo.

**La funzione termina.** Il resto è sempre minore del divisore: $r<b$. Il secondo argomento scende a ogni chiamata, resta maggiore o uguale a zero e quindi raggiunge $0$.

**Il caso base è giusto.** Ogni numero divide $0$, quindi i divisori comuni di $a$ e $0$ sono i divisori di $a$, e il più grande è $a$.

**Il calcolo.** $252=2\cdot 105+42$; $105=2\cdot 42+21$; $42=2\cdot 21+0$. Il risultato è $21$.

```cpp L'algoritmo di Euclide in C++
#include <iostream>
using namespace std;

int mcd(int a, int b) {
    if (b == 0)
        return a;
    return mcd(b, a % b);
}

int main() {
    cout << mcd(252, 105) << endl;
}
>>> uscita
21
```
:::

::: esempio Numero di confronti nella ricerca binaria
Per cercare un nome in un elenco ordinato si guarda a metà: se il nome viene prima si continua nella prima metà, se viene dopo nella seconda. Quanti confronti servono al massimo con $n$ nomi?

**La ricorrenza.** Un confronto lascia al più metà dell'elenco: $T(n)=T(n/2)+1$, con $T(1)=1$. Consideriamo per semplicità $n=2^k$.

**Lo srotolamento.** $T(2^k)=T(2^{k-1})+1=T(2^{k-2})+2=\dots=T(1)+k=k+1$.

**La formula.** Poiché $k=\log_2 n$, si ha $T(n)=\log_2 n+1$.

**I numeri.** Con un milione di nomi, poco meno di $2^{20}=1\,048\,576$, bastano una ventina di confronti. Raddoppiando l'elenco se ne aggiunge uno.
:::

::: esempio Stima di un tempo esponenziale
I monaci della leggenda spostano un disco al secondo, senza errori e senza pause. Quanto impiegano con $64$ dischi?

**Le mosse.** $2^{64}-1=18\,446\,744\,073\,709\,551\,615$, circa $1{,}84\cdot 10^{19}$.

**Gli anni.** Un anno dura circa $3{,}156\cdot 10^7$ secondi. Il rapporto è circa $5{,}85\cdot 10^{11}$: quasi $585$ miliardi di anni.

**Il confronto.** L'universo ha circa $13{,}8$ miliardi di anni. Il gioco richiederebbe più di quaranta volte tanto. La crescita esponenziale rende irraggiungibile un problema che con dieci dischi si risolve in diciassette minuti.
:::

## Gli errori tipici {#errori}

::: errore Passo induttivo privo di caso base
Consideriamo l'affermazione falsa «$n=n+1$ per ogni $n$». Il passo induttivo riesce: se $n=n+1$, aggiungendo uno da entrambe le parti si ottiene $n+1=n+2$. Manca la base, perché $0=1$ è falso. Senza la base il passo dice soltanto che, *se* il primo caso fosse vero, lo sarebbero anche gli altri.
:::

::: errore Numero di chiamate confuso con profondità
Per la torre di Hanoi con $20$ dischi le mosse sono più di un milione, e la pila contiene al massimo $21$ chiamate. Un programma può essere lentissimo e usare pochissima memoria. Le due grandezze si calcolano separatamente: la prima somma i costi dei rami, la seconda guarda soltanto il ramo più lungo.
:::

::: errore Costo esponenziale dedotto da due chiamate
Dipende da quanto il problema si riduce. Con due chiamate su $n-1$ il costo raddoppia a ogni livello e i livelli sono $n$: si arriva a $2^n$. Con due chiamate su $n/2$ i livelli sono soltanto $\log_2 n$, e il numero totale di chiamate resta dell'ordine di $n$.
:::

## Esercizi {#esercizi}

::: esercizio Ricorrenza dei numeri triangolari [base]
Calcola $T(5)$ se $T(n)=T(n-1)+n$ e $T(0)=0$. Trova una formula per $T(n)$.
>>> soluzione
**I primi valori.** $T(1)=1$, $T(2)=3$, $T(3)=6$, $T(4)=10$, $T(5)=15$.
---
**Lo srotolamento.** $T(n)=n+(n-1)+\dots+2+1+T(0)$.
---
**La formula.** È la somma dei numeri da $1$ a $n$: $T(n)=\dfrac{n(n+1)}{2}$. Per $n=5$ si ha $\frac{5\cdot 6}{2}=15$.
:::

::: esercizio Somma di potenze per induzione [base]
Dimostra per induzione che $1+2+4+\dots+2^n=2^{n+1}-1$ per ogni $n\ge 0$.
>>> soluzione
**La base.** Per $n=0$ la somma è $1$ e la formula dà $2-1=1$.
---
**L'ipotesi.** Supponiamo $1+2+\dots+2^n=2^{n+1}-1$.
---
**Il passo.** Aggiungiamo $2^{n+1}$ a entrambi i membri: la somma fino a $2^{n+1}$ vale $2^{n+1}-1+2^{n+1}=2\cdot 2^{n+1}-1=2^{n+2}-1$. È la formula con $n+1$ al posto di $n$.
:::

::: esercizio Numero di chiamate per Fibonacci [medio]
Sia $C(n)$ il numero di chiamate aperte per calcolare il numero di Fibonacci di posto $n$, con $C(0)=C(1)=1$. Scrivi la ricorrenza, calcola $C(6)$ e verifica che $C(n)=2F(n+1)-1$.
>>> soluzione
**La ricorrenza.** Una chiamata per sé, più quelle dei due rami: $C(n)=1+C(n-1)+C(n-2)$.
---
**I valori.** $C(2)=3$, $C(3)=5$, $C(4)=9$, $C(5)=15$, $C(6)=25$.
---
**La formula nei casi base.** Con $F(1)=F(2)=1$ si ha $2F(1)-1=1=C(0)$ e $2F(2)-1=1=C(1)$.
---
**Il passo.** Se la formula vale per $n-1$ e $n-2$, allora $C(n)=1+2F(n)-1+2F(n-1)-1=2\big(F(n)+F(n-1)\big)-1=2F(n+1)-1$. È un'induzione forte, perché usa due casi precedenti. Per $n=6$: $2F(7)-1=2\cdot 13-1=25$.
:::

::: esercizio Correttezza della potenza veloce [medio]
Una funzione calcola $b^e$ così: se $e=0$ restituisce $1$; altrimenti calcola $m=b^{\lfloor e/2\rfloor}$ con una chiamata ricorsiva e restituisce $m\cdot m$ se $e$ è pari, $b\cdot m\cdot m$ se è dispari. Dimostra che è corretta e stima il numero di chiamate.
>>> soluzione
**La base.** $b^0=1$.
---
**Il passo.** Per $e\ge 1$ si ha $\lfloor e/2\rfloor<e$, quindi per induzione forte la chiamata restituisce $m=b^{\lfloor e/2\rfloor}$. Se $e=2k$ allora $m\cdot m=b^k b^k=b^{2k}=b^e$. Se $e=2k+1$ allora $b\cdot m\cdot m=b^{2k+1}=b^e$.
---
**Il costo.** L'esponente si dimezza a ogni chiamata: $T(e)=T(\lfloor e/2\rfloor)+1$. Le chiamate sono $\lfloor\log_2 e\rfloor+2$, contando quella con esponente $0$.
---
**Un esempio.** Per $e=1000$ sono $9+2=11$ chiamate, contro le mille moltiplicazioni del procedimento diretto.
:::

::: esercizio Complessità dell'algoritmo di Euclide [avanzato]
Dimostra che, se $a\ge b>0$, il resto $r=a\bmod b$ soddisfa $r<a/2$. Deduci quante chiamate servono al massimo per numeri di circa $300$ cifre.
>>> soluzione
**Primo caso, $b\le a/2$.** Il resto è minore del divisore: $r<b\le a/2$.
---
**Secondo caso, $b>a/2$.** Il quoziente è $1$, perché $2b>a$. Quindi $r=a-b<a-a/2=a/2$.
---
**Due chiamate dimezzano.** Dopo una chiamata la coppia $(a,b)$ diventa $(b,r)$; dopo due, il primo argomento è $r<a/2$. Ogni due chiamate il primo argomento si riduce a meno della metà, quindi le chiamate sono al massimo circa $2\log_2 a$.
---
**I numeri.** Con $300$ cifre $a<10^{300}$, e $\log_2 10^{300}=300\log_2 10\approx 997$. Bastano al massimo circa $2000$ chiamate. La crittografia si regge anche su questo: il massimo comun divisore di numeri enormi si calcola in un istante, mentre scomporli in fattori resta difficile.
:::

## Hai capito? {#domande}

::: domanda Significato dell'ipotesi induttiva
Nel passo di una dimostrazione per induzione si suppone vera l'affermazione per $n$. Perché il ragionamento evita di girare in tondo?
( ) Perché l'affermazione è già stata verificata al calcolatore su molti valori. | Le verifiche al calcolatore restano fuori dalla dimostrazione, che copre infiniti casi.
(x) Perché si suppone vero un caso e se ne dimostra uno diverso, quello successivo. | Il passo stabilisce un legame fra casi vicini. È la base, dimostrata a parte, a rendere vero il primo.
( ) Perché per $n$ grande la differenza fra $n$ e $n+1$ è trascurabile. | Il passo vale per ogni $n$ in modo esatto, senza approssimazioni.
:::

::: domanda Ricorrenza di una funzione
Una funzione su un elenco di $n$ elementi esegue un ciclo su tutti gli elementi e poi chiama sé stessa due volte, su ciascuna delle due metà. Quale ricorrenza la descrive?
( ) $T(n)=2T(n-1)+c\,n$ | Le chiamate riguardano metà dell'elenco: l'argomento è $n/2$.
( ) $T(n)=T(n/2)+c\,n$ | Le chiamate sono due, e il loro costo si somma.
(x) $T(n)=2T(n/2)+c\,n$ | Due problemi grandi la metà, più un lavoro proporzionale a $n$. La soluzione cresce come $n\log n$.
:::

::: domanda Limite inferiore per la torre di Hanoi
Un nuovo metodo risolve la torre di $n$ dischi in $2^n-2$ mosse, secondo il suo autore. Che cosa si può concludere?
( ) Che è leggermente migliore di quello ricorsivo. | La dimostrazione stabilisce che ogni metodo usa almeno $2^n-1$ mosse.
(x) Che contiene un errore, anche senza leggerlo. | Il numero minimo di mosse è $2^n-1$ per qualunque metodo. Uno che ne usa di meno viola le regole oppure lascia la torre incompleta.
( ) Che bisogna provarlo su molti valori di $n$ prima di decidere. | Una dimostrazione vale per tutti i metodi e per tutti i valori: la prova è superflua.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La correttezza di una funzione ricorsiva si dimostra per induzione, con la stessa struttura del programma.
- Il costo si descrive con una ricorrenza: quante chiamate, quanto più piccole, quanto lavoro a parte.
- Srotolare la ricorrenza ne rivela la soluzione, che poi si conferma per induzione.
- Il numero di chiamate misura il tempo, la profondità misura la memoria della pila.
- Dimezzare il problema porta a costi logaritmici; ridurlo di uno con due chiamate porta a costi esponenziali.
:::

**Prima di questa lezione**: [Definizione ricorsiva di una funzione](unit:ricorsione-1).

**Dopo questa lezione**: [Progettazione ricorsiva degli algoritmi](unit:ricorsione-3), dove il conto dei passi guida le scelte.

**Altrove nell'ammasso**: la ricorrenza di Fibonacci si risolve anche con gli autovalori, in [Sistemi dinamici e matrici stocastiche](unit:autovalori-4).

**Per approfondire**: R. Graham, D. Knuth e O. Patashnik, *Concrete Mathematics*, primo capitolo, dedicato proprio alla torre di Hanoi; T. Cormen e altri, *Introduction to Algorithms*, il capitolo sulle ricorrenze.

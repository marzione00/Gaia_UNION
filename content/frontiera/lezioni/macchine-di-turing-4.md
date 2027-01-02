---
unit: macchine-di-turing-4
titolo: Automi cellulari e castoro operoso
sottotitolo: Cinque stati che lavorano per quarantasette milioni di passi, e otto regole che sanno calcolare tutto
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Comportamento massimo di tabelle piccole
Una tabella con due stati ha quattro righe. Partendo da un nastro vuoto, o la macchina si ferma presto, o gira per sempre: che cos'altro potrebbe fare? Nel $1962$ Tibor Radó propose una gara: fra tutte le macchine con $n$ stati che **si fermano**, qual è quella che lavora più a lungo? Con due stati la risposta è $6$ passi. Con tre, $21$. Con quattro, $107$. Con cinque ci sono voluti sessantadue anni per conoscerla. Che cosa rende così difficile una domanda su tabelle di dieci righe?
:::

Questa lezione cerca il calcolo in posti inattesi: macchine minuscole, file di caselle, giochi. E scopre che la complessità costa pochissimo.

## L'idea in parole {#idea}

::: idea Il castoro operoso
Un castoro costruisce la diga con pochi gesti ripetuti: porta un ramo, torna indietro, ne sposta un altro. Chi guarda i gesti, uno per uno, li trova banali. La diga che ne esce può essere enorme e intricata. Una macchina con pochi stati è un castoro: ogni passo è elementare, e l'insieme dei passi può essere tanto lungo e contorto che l'unico modo di sapere come finisce è **guardarlo fino in fondo**.
:::

L'analogia ha due limiti.

- Un castoro smette quando la diga regge. Per la macchina «smettere» è una riga della tabella, e nessuno sforzo ulteriore la fa arrivare prima.
- Le dighe si somigliano. Fra due tabelle che differiscono per un simbolo, una può fermarsi subito e l'altra lavorare più a lungo dell'età dell'universo.

## L'esperimento guidato {#esperimento}

::: previsione Crescita dei valori del castoro operoso
I record sono $6$, $21$, $107$ passi per due, tre e quattro stati. Quanti ne farà il campione a **cinque** stati?
( ) Circa $500$.
( ) Circa $5000$.
( ) Circa un milione.
(x) Più di quaranta milioni.
>>> esito
Sono $47\,176\,870$. La macchina fu trovata nel $1989$ da Heiner Marxen e Jürgen Buntrock. Per dimostrare che è la migliore bisognava esaminare tutte le altre, e per ciascuna mostrare che si ferma prima oppure che non si ferma mai. Ci è riuscito nel $2024$ un gruppo di appassionati sparsi per il mondo, con una dimostrazione controllata da un programma.
:::

::: laboratorio turing
{"macchina":"castoro3","storia":true,"scelte":["castoro2","castoro3","castoro4"]}
---
Ogni riga del disegno è il nastro a un certo passo, dall'alto in basso; in arancione la testina. Confronta le storie dei tre campioni: quale schema riconosci nel terzo? Poi cambia una sola regola nel testo: la nuova macchina si ferma ancora?
:::

Un secondo posto inatteso: una fila di caselle, accese o spente, che cambiano **tutte insieme** guardando soltanto le vicine.

::: laboratorio limiti
{"vista":"cellule","scelte":[{"nome":"regola 110","regola":110,"partenza":"una"},{"nome":"regola 90","regola":90,"partenza":"una"},{"nome":"regola 30","regola":30,"partenza":"una"},{"nome":"regola 184, a caso","regola":184,"partenza":"caso"}]}
---
Otto risposte bastano a scrivere la regola: una per ogni terna. Quale delle quattro regole produce un disegno che si ripete ingrandito? Quale sembra disordine puro? Che cosa fanno le caselle accese nella $184$?
:::

La $90$ disegna il [triangolo di Tartaglia](unit:combinatoria-1) con i soli numeri dispari. La $30$ è così disordinata che è stata usata per generare numeri casuali. Nella $184$ le caselle accese avanzano come automobili in coda.

## Il formalismo {#formalismo}

::: definizione Castoro operoso
$BB(n)$ è il massimo numero di passi fatti, a partire dal nastro vuoto, da una macchina con $n$ stati (più l'arresto) e due simboli **che si ferma**.
:::

Il massimo esiste: le macchine con $n$ stati sono in numero [finito](unit:macchine-di-turing-1). Per $n=5$ sono $24^{10}\approx6\cdot10^{13}$.

| $n$ | $BB(n)$ | dimostrato nel |
|---|---|---|
| $1$ | $1$ | $1962$ |
| $2$ | $6$ | $1962$ |
| $3$ | $21$ | $1965$ |
| $4$ | $107$ | $1983$ |
| $5$ | $47\,176\,870$ | $2024$ |

Per $n=6$ si conosce una macchina che supera una torre di quindici $10$, uno esponente dell'altro. Il valore esatto potrebbe restare sconosciuto per sempre.

::: definizione Automa cellulare elementare
Una fila infinita di caselle con valori $0$ e $1$. A ogni passo tutte cambiano insieme: il nuovo valore dipende dalla casella e dalle due vicine, secondo otto risposte $r_{111},r_{110},\dots,r_{000}$. Lette come un numero binario danno il **numero della regola**, da $0$ a $255$.
:::

::: lettura Leggere una regola
{"w":470,"h":110,"items":[{"t":"poly","pts":[[14,20],[29,20],[29,35],[14,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[21.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[30,20],[45,20],[45,35],[30,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[37.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[46,20],[61,20],[61,35],[46,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[53.5,27.5,4],"c":"force2"},{"t":"arrow","p":[37.5,40,37.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[30,60],[45,60],[45,75],[30,75]],"close":true,"c":"force4","w":2,"parte":"a"},{"t":"text","p":[37.5,98],"s":"0","c":"force4","size":17,"parte":"a"},{"t":"poly","pts":[[71,20],[86,20],[86,35],[71,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[78.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[87,20],[102,20],[102,35],[87,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[94.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[103,20],[118,20],[118,35],[103,35]],"close":true,"c":"muted","w":1.6},{"t":"arrow","p":[94.5,40,94.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[87,60],[102,60],[102,75],[87,75]],"close":true,"c":"force3","w":2,"parte":"b"},{"t":"circle","p":[94.5,67.5,4],"c":"force3","parte":"b"},{"t":"text","p":[94.5,98],"s":"1","c":"force3","size":17,"parte":"b"},{"t":"poly","pts":[[128,20],[143,20],[143,35],[128,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[135.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[144,20],[159,20],[159,35],[144,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[160,20],[175,20],[175,35],[160,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[167.5,27.5,4],"c":"force2"},{"t":"arrow","p":[151.5,40,151.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[144,60],[159,60],[159,75],[144,75]],"close":true,"c":"force3","w":2,"parte":"b"},{"t":"circle","p":[151.5,67.5,4],"c":"force3","parte":"b"},{"t":"text","p":[151.5,98],"s":"1","c":"force3","size":17,"parte":"b"},{"t":"poly","pts":[[185,20],[200,20],[200,35],[185,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[192.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[201,20],[216,20],[216,35],[201,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[217,20],[232,20],[232,35],[217,35]],"close":true,"c":"muted","w":1.6},{"t":"arrow","p":[208.5,40,208.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[201,60],[216,60],[216,75],[201,75]],"close":true,"c":"force4","w":2,"parte":"a"},{"t":"text","p":[208.5,98],"s":"0","c":"force4","size":17,"parte":"a"},{"t":"poly","pts":[[242,20],[257,20],[257,35],[242,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[258,20],[273,20],[273,35],[258,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[265.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[274,20],[289,20],[289,35],[274,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[281.5,27.5,4],"c":"force2"},{"t":"arrow","p":[265.5,40,265.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[258,60],[273,60],[273,75],[258,75]],"close":true,"c":"force3","w":2,"parte":"b"},{"t":"circle","p":[265.5,67.5,4],"c":"force3","parte":"b"},{"t":"text","p":[265.5,98],"s":"1","c":"force3","size":17,"parte":"b"},{"t":"poly","pts":[[299,20],[314,20],[314,35],[299,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[315,20],[330,20],[330,35],[315,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[322.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[331,20],[346,20],[346,35],[331,35]],"close":true,"c":"muted","w":1.6},{"t":"arrow","p":[322.5,40,322.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[315,60],[330,60],[330,75],[315,75]],"close":true,"c":"force3","w":2,"parte":"b"},{"t":"circle","p":[322.5,67.5,4],"c":"force3","parte":"b"},{"t":"text","p":[322.5,98],"s":"1","c":"force3","size":17,"parte":"b"},{"t":"poly","pts":[[356,20],[371,20],[371,35],[356,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[372,20],[387,20],[387,35],[372,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[388,20],[403,20],[403,35],[388,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[395.5,27.5,4],"c":"force2"},{"t":"arrow","p":[379.5,40,379.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[372,60],[387,60],[387,75],[372,75]],"close":true,"c":"force3","w":2,"parte":"b"},{"t":"circle","p":[379.5,67.5,4],"c":"force3","parte":"b"},{"t":"text","p":[379.5,98],"s":"1","c":"force3","size":17,"parte":"b"},{"t":"poly","pts":[[413,20],[428,20],[428,35],[413,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[429,20],[444,20],[444,35],[429,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[445,20],[460,20],[460,35],[445,35]],"close":true,"c":"muted","w":1.6},{"t":"arrow","p":[436.5,40,436.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[429,60],[444,60],[444,75],[429,75]],"close":true,"c":"force4","w":2,"parte":"a"},{"t":"text","p":[436.5,98],"s":"0","c":"force4","size":17,"parte":"a"}]}
---
$$110=\parte{a}{0}\,\parte{b}{1}\,\parte{b}{1}\,\parte{a}{0}\,\parte{b}{1}\,\parte{b}{1}\,\parte{b}{1}\,\parte{a}{0}\;_{\text{in base due}}$$

[a] $0$ : tre casi in cui la casella si spegne: $111$, $100$, $000$
[b] $1$ : cinque casi in cui è accesa al passo dopo: $110$, $101$, $011$, $010$, $001$
:::

::: legge Universalità della regola $110$
La regola $110$ è **universale**: scegliendo bene la riga di partenza può imitare qualunque macchina di Turing.
:::

Lo dimostrò Matthew Cook alla fine degli anni Novanta. Un sistema universale si chiama **completo secondo Turing**. Lo sono i linguaggi di programmazione, le formule di un foglio elettronico, il gioco della vita di Conway, certi mazzi di un famoso gioco di carte, e perfino l'istruzione `mov` di un [processore](unit:istruzioni-e-assembly-1), da sola.

::: approfondimento Dimostrazione collaborativa di BB(5)
Il problema dei cinque stati fu chiuso da una comunità nata su Internet nel $2022$, il Busy Beaver Challenge. Ne facevano parte studenti, programmatori, persone note soltanto con un soprannome, sparse in più continenti. Divisero le macchine in famiglie, scrissero programmi capaci di dimostrare che una macchina non si ferma, li controllarono a vicenda. Una sola resistette per mesi: la chiamarono Skelet $1$, e prima di ripetersi compie un numero di passi con decine di cifre. Nella primavera del $2024$ un membro che si firmava mxdys tradusse tutto in un linguaggio in cui ogni passaggio è verificato dal computer. È un esempio di ricerca fatta in un modo nuovo.
:::

## Le dimostrazioni {#dimostrazione}

::: legge Crescita del castoro operoso
Nessuna macchina calcola $BB(n)$. Anzi: per ogni funzione calcolabile $f$ si ha $BB(n)>f(n)$ da un certo $n$ in poi.
:::

**Dimostrazione.** Sia $f$ calcolabile; possiamo supporla crescente, sostituendola con $f(0)+f(1)+\dots+f(n)+n$. Una macchina $F$ con $k$ stati trasforma $n$ trattini in $f(n)$ trattini. Una macchina $D$ con $d$ stati raddoppia i trattini. Con $m$ stati si scrivono $m$ trattini sul nastro vuoto.

Montiamole in fila: scrivi $m$ trattini, raddoppia, applica $F$. È una macchina con $m+d+k$ stati che si ferma e lascia $f(2m)$ trattini: per scriverli le servono almeno $f(2m)$ passi. Quindi $BB(m+d+k)\ge f(2m)$. Quando $m>d+k$ si ha $2m>m+d+k$, e $f$ cresce: con $n=m+d+k$ risulta

$$BB(n)\ge f(2m)>f(m+d+k)=f(n).$$

Se $BB$ fosse calcolabile, prenderemmo $f=BB$ e otterremmo $BB(n)>BB(n)$ per $n$ grande: impossibile. $\square$

La ragione sta sempre nel terzo esito. Per conoscere $BB(n)$ bisognerebbe sapere, per ogni macchina ancora al lavoro, se prima o poi si fermerà. È il [problema dell'arresto](unit:indecidibilita-e-riduzioni-1).

## Esempi svolti {#esempi}

::: esempio Passo della regola $110$
Riga di partenza $\dots0\,0\,1\,0\,1\,1\,0\dots$, con zeri ai lati. Calcolare la riga seguente per le sette caselle mostrate.

**Le terne.** $000,001,010,101,011,110,100$.

**Le risposte.** $0,1,1,1,1,1,0$: la nuova riga è $0\,1\,1\,1\,1\,1\,0$.

**Attenzione.** Tutte le caselle guardano la riga **vecchia**. Aggiornandole una alla volta sullo stesso foglio si ottiene un altro sistema.
:::

Quarantasette milioni di passi sono pochi per un programma in C++. Il nastro è un array abbastanza lungo, e la testina parte dal centro.

```cpp Il campione a cinque stati
#include <iostream>
#include <string>
#include <vector>

// una regola: simbolo scritto, mossa, nuovo stato (5 vuol dire fermo)
struct Regola { int scrive, mossa, stato; };

void esegui(const std::string& nome, const std::vector<Regola>& T, int fermo) {
    std::vector<char> nastro(100000, 0);
    int testa = 50000, q = 0;
    long long passi = 0;
    while (q != fermo) {
        const Regola& r = T[2 * q + nastro[testa]];
        nastro[testa] = r.scrive;
        testa += r.mossa;
        q = r.stato;
        ++passi;
    }
    int uni = 0;
    for (char c : nastro) uni += c;
    std::cout << nome << ": " << passi << " passi, " << uni << " trattini\n";
}

int main() {
    esegui("quattro stati", {{1, 1, 1}, {1, -1, 1}, {1, -1, 0}, {0, -1, 2}, {1, 1, 4}, {1, -1, 3}, {1, 1, 3}, {0, 1, 0}}, 4);
    esegui("cinque stati", {{1, 1, 1}, {1, -1, 2}, {1, 1, 2}, {1, 1, 1}, {1, 1, 3}, {0, -1, 4}, {1, -1, 0}, {1, -1, 3}, {1, 1, 5}, {0, -1, 0}}, 5);
}
>>> uscita
quattro stati: 107 passi, 13 trattini
cinque stati: 47176870 passi, 4098 trattini
```

Dieci righe di tabella, e un nastro finale lungo più di dodicimila caselle. Con sei stati nessun calcolatore arriverebbe mai alla fine.

## Gli errori tipici {#errori}

::: errore Semplicità delle regole e dei comportamenti
La regola $110$ sta in otto risposte e sa calcolare tutto. Guardando le regole è difficile dire come andrà a finire, e spesso bisogna eseguirle.
:::

::: errore Universalità confusa con praticità
Un sistema completo secondo Turing può, in teoria, fare qualunque calcolo. Programmare con la regola $110$ sarebbe un tormento, e lentissimo. La completezza parla di possibilità.
:::

::: errore Esistenza confusa con calcolabilità
Esiste ed è un numero preciso: il massimo di un insieme finito. Manca un **metodo** che dia $BB(n)$ per ogni $n$. Per un $n$ fissato la risposta è un numero, e potrebbe esserci una dimostrazione oppure no.
:::

## Esercizi {#esercizi}

::: esercizio Castoro operoso a due stati [base]
Esegui a mano: $A\sqcup:1\rightarrow B$, $A1:1\leftarrow B$, $B\sqcup:1\leftarrow A$, $B1:1\rightarrow H$, dal nastro vuoto. Quanti trattini lascia?
>>> soluzione
**I passi.** Chiamo $0$ la casella di partenza. $1$) scrive in $0$, va in $1$, $B$. $2$) scrive in $1$, va in $0$, $A$. $3$) legge $1$, va in $-1$, $B$. $4$) scrive in $-1$, va in $-2$, $A$. $5$) scrive in $-2$, va in $-1$, $B$. $6$) legge $1$, si ferma.
---
**Il risultato.** Quattro trattini, da $-2$ a $1$, in sei passi.
:::

::: esercizio Tabella della regola $90$ [base]
Scrivi le otto risposte della regola $90$, e verifica che il nuovo valore è $1$ quando le due vicine sono diverse. La casella stessa conta?
>>> soluzione
**In binario.** $90=64+16+8+2=01011010$.
---
**Le risposte.** $111\to0$, $110\to1$, $101\to0$, $100\to1$, $011\to1$, $010\to0$, $001\to1$, $000\to0$.
---
**La lettura.** Sono $1$ le terne con primo e terzo simbolo diversi, qualunque sia quello di mezzo: la somma delle vicine modulo $2$.
:::

::: esercizio Modello di traffico con la regola $184$ [medio]
Nella regola $184$ un $1$ avanza a destra se davanti ha uno $0$, altrimenti resta fermo. Ricava le otto risposte e controlla che danno $184$. Il numero di $1$ cambia nel tempo?
>>> soluzione
**Casella accesa.** Resta accesa se davanti è occupato: $111\to1$, $011\to1$. Si spegne se davanti è libero: $110\to0$, $010\to0$.
---
**Casella spenta.** Si accende se dietro c'è un'auto: $101\to1$, $100\to1$. Altrimenti $001\to0$, $000\to0$.
---
**Il numero.** Nell'ordine da $111$ a $000$: $10111000=128+32+16+8=184$. Le auto si spostano e basta: il loro numero resta lo stesso, purché nessuna esca dai bordi.
:::

::: esercizio Castoro operoso e problema dell'arresto [medio]
Supponi di conoscere il valore di $BB(n)$. Descrivi un procedimento che decide se una macchina con $n$ stati, partendo dal nastro vuoto, si ferma. Che cosa si potrebbe scoprire conoscendo $BB(27)$, sapendo che una macchina con $27$ stati cerca un controesempio alla congettura di Goldbach?
>>> soluzione
**Il procedimento.** Si esegue la macchina per $BB(n)$ passi. Se si è fermata, bene. Se lavora ancora, ha superato il massimo di quelle che si fermano: non si fermerà mai.
---
**Goldbach.** La macchina si ferma se e solo se esiste un numero pari maggiore di $2$ che non è somma di due primi. Un conto finito, lungo $BB(27)$ passi, deciderebbe una congettura del $1742$. Il numero è però così grande che il conto resta un'idea.
:::

::: esercizio Regola $90$ e triangolo di Sierpiński [avanzato]
Partendo da una sola casella accesa con la regola $90$, dimostra che dopo $t=2^k$ passi ne restano accese esattamente due, a distanza $2^k$ dal centro. Suggerimento: rappresenta la riga con un polinomio in $x$ e $x^{-1}$, con coefficienti modulo $2$.
>>> soluzione
**La riga come polinomio.** La casella $i$ accesa corrisponde al termine $x^i$. Il nuovo valore è la somma delle vicine: un passo è la moltiplicazione per $x+x^{-1}$, modulo $2$.
---
**Dopo t passi.** La riga è $(x+x^{-1})^t$.
---
**I quadrati modulo due.** $(p+q)^2=p^2+2pq+q^2\equiv p^2+q^2$. Ripetendo $k$ volte: $(x+x^{-1})^{2^k}\equiv x^{2^k}+x^{-2^k}$. Due termini, due caselle accese. $\square$
:::

## Hai capito? {#domande}

::: domanda Buona definizione del castoro operoso
Come facciamo a sapere che $BB(100)$ è un numero ben definito?
( ) Perché tutte le macchine prima o poi si fermano. | Molte lavorano per sempre, e restano fuori dalla gara.
( ) Perché qualcuno lo ha calcolato. | Oltre $n=5$ nessun valore è noto.
(x) Perché le macchine con cento stati sono in numero finito, e alcune si fermano. | Un insieme finito e non vuoto di numeri ha un massimo.
:::

::: domanda Significato di universalità
La regola $110$ è universale. Che cosa significa?
( ) Che produce tutti i disegni possibili da una sola casella. | Da una casella nasce un disegno solo.
(x) Che con una riga di partenza adatta può imitare qualunque macchina di Turing. | Programma e dati si scrivono nella riga iniziale.
( ) Che compare in molti fenomeni naturali. | L'aggettivo riguarda il calcolo.
:::

::: domanda Crescita non calcolabile
Perché $BB$ supera, da un certo punto in poi, ogni funzione calcolabile?
(x) Perché una macchina che calcola la funzione, con pochi stati in più, entra in gara e fa almeno quei passi. | È il montaggio usato nella dimostrazione.
( ) Perché le macchine con molti stati sono più veloci. | Si contano i passi, la velocità è estranea.
( ) Perché cresce in modo esponenziale. | $2^n$ è calcolabile, e il castoro la supera di molto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $BB(n)$ è il massimo dei passi fra le macchine a $n$ stati che si fermano: $1,6,21,107,47\,176\,870$.
- Nessun programma lo calcola, perché cresce più di ogni funzione calcolabile.
- Un sistema semplicissimo, come la regola $110$, può essere universale.
- Regole piccole possono nascondere comportamenti che si conoscono soltanto eseguendole.
:::

**Prima di questa lezione**: [Macchina universale e tesi di Church-Turing](unit:macchine-di-turing-3), [Ordine di crescita](unit:costo-degli-algoritmi-1).

**Dopo questa lezione**: [Il problema dell'arresto](unit:indecidibilita-e-riduzioni-1).

**Per approfondire**: S. Aaronson, *The Busy Beaver Frontier*, 2020; S. Wolfram, *A New Kind of Science*, 2002; M. Cook, *Universality in Elementary Cellular Automata*, 2004.

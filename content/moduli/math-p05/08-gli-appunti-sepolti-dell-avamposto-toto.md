---
id: m08
titolo: Gli appunti sepolti dell'avamposto Toto
sottotitolo: Sei errori trovati nei quaderni di un avamposto abbandonato dopo una frana: una frazione scambiata per la radice, un inverso cercato dove non esiste, un cubo raddoppiato a occhio, uno scambio di radici che rompe una relazione, una divisibilità dedotta dalle norme e un sollevamento tentato senza la condizione sulla derivata
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: frazioni continue e convergenti; campi quadratici e norma; impossibilità della duplicazione del cubo; automorfismi di un campo; interi gaussiani e unità; sollevamento di Hensel
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafi «Una frazione che contiene la propria coda», «Abitare un campo quadratico», «Il cubo doppio e un ostacolo di grado tre», «Quattro radici e soltanto quattro simmetrie», «Norma, divisibilità e quattro unità» e «Sollevare una radice da una cifra alla successiva»; i quaderni dell'avamposto sono di fantasia
---
## Una strada coperta dalla frana {#avamposto}

L'avamposto Toto fu abbandonato ventisei anni fa, dopo una stagione di piogge eccezionali: una frana coprì la strada che lo collegava alla colonia {{colonia}} e seppellì i moduli più bassi. Gli strumenti sono rimasti al loro posto, coperti dalla polvere della brughiera. Ermelinda Saporiti ottiene il permesso di portarvi la classe, e in un armadietto rimasto asciutto Kesiro trova i quaderni di uno dei ricercatori di allora, che nelle sere libere si esercitava sui nuovi sistemi numerici. Accanto a molti calcoli corretti ci sono sei errori, e Ermelinda propone di analizzarli uno per uno: ciascuno è un errore che chiunque può commettere.

## Primo errore: una frazione dichiarata uguale alla radice {#frazione}

Il primo quaderno contiene la frase: «$99/70=\sqrt2$, verificato con la calcolatrice: entrambi danno 1,414». La calcolatrice mostrava tre decimali. Con più cifre, $99/70=1{,}4142857\ldots$ e $\sqrt2=1{,}4142135\ldots$: i due numeri differiscono alla quinta cifra decimale. Due numeri che coincidono a una precisione fissata possono essere diversi, e in questo caso lo sono di sicuro, perché nessuna frazione ha quadrato 2. Il calcolo giusto è quello dell'errore: $99^2-2\cdot70^2=1$, quindi $99/70$ supera $\sqrt2$ di $1/(70^2(99/70+\sqrt2))$, circa $7{,}2\cdot10^{-5}$. Ermelinda fa notare che la frase corretta, «$99/70$ approssima $\sqrt2$ per eccesso con un errore minore di $1/4900$», dice di più di quella sbagliata.

## Secondo errore: un inverso cercato fra gli interi {#inverso}

Nella pagina seguente il ricercatore scrive: «$3+\sqrt2$ è invertibile in $\mathbb Q(\sqrt2)$, quindi è un'unità di $\mathbb Z[\sqrt2]$». La prima metà è vera, perché ogni elemento non nullo di un campo è invertibile, e l'inverso è $(3-\sqrt2)/7$. La seconda metà confonde due ambienti. Un'unità di $\mathbb Z[\sqrt2]$ deve avere l'inverso con coefficienti interi, e questo accade esattamente quando la norma vale $\pm1$. Qui la norma è $9-2=7$, e l'inverso ha coefficienti $3/7$ e $-1/7$. Kesiro propone un controllo rapido da tenere a mente: prima di dichiarare un'unità, si calcola la norma. Con $1+\sqrt2$, di norma $-1$, il controllo riesce, e l'inverso $\sqrt2-1$ ha davvero coefficienti interi; con $3+\sqrt2$ fallisce subito, senza bisogno di scrivere l'inverso. Ermelinda aggiunge che lo stesso equivoco si presenta fra i razionali e gli interi: 3 è invertibile fra i razionali, con inverso $1/3$, e fra gli interi ha come unici divisori di 1 i numeri $1$ e $-1$.

## Terzo errore: un cubo raddoppiato a occhio {#cubo}

Un foglio ripiegato contiene una costruzione con riga e compasso molto curata, intitolata «Duplicazione del cubo». Il ricercatore costruisce un segmento lungo $1{,}26$ volte lo spigolo dato, misura il risultato con un righello e conclude che il problema è risolto. Il segmento costruito è razionale, quindi costruibile, ma il suo cubo vale $1{,}26^3=2{,}000376$, diverso da 2. Ermelinda chiarisce che cosa afferma il teorema: lo spigolo esatto $\sqrt[3]2$ ha grado 3 sui razionali, e una lunghezza costruibile ha grado potenza di 2. Una costruzione approssimata, per quanto buona, risolve un altro problema. La frase corretta sarebbe: «ho costruito uno spigolo il cui cubo differisce da 2 meno di quattro decimillesimi». Ermelinda osserva che in officina un errore di due centesimi di punto percentuale sul volume sarebbe trascurabile; il problema classico chiede però un'uguaglianza esatta, ed è a quella richiesta che il teorema risponde.

## Quarto errore: uno scambio che rompe una relazione {#scambio}

Nel secondo quaderno il ricercatore elenca le «simmetrie» del campo $\mathbb Q(\sqrt2,\sqrt3)$ e include lo scambio di $\sqrt2$ con $\sqrt3$, con la motivazione che entrambi sono radici quadrate. Kesiro applica lo scambio all'uguaglianza $\sqrt2\cdot\sqrt2=2$ e ottiene $\sqrt3\cdot\sqrt3=2$, cioè $3=2$. Uno scambio ammesso deve conservare tutte le relazioni a coefficienti razionali, e quindi mandare ogni radice di $x^2-2$ in una radice dello stesso polinomio. Le simmetrie del campo sono quattro: si sceglie il segno di $\sqrt2$ e il segno di $\sqrt3$, e basta. Ermelinda osserva che l'errore nasce dal guardare i simboli invece delle equazioni: due numeri «dello stesso tipo» possono soddisfare equazioni diverse.

## Quinto errore: norme divisibili, numeri no {#norme}

Una tabella del terzo quaderno elenca divisibilità fra interi gaussiani. Una riga dice: «$2-i$ divide $2+i$, perché le norme sono uguali, 5 e 5». La divisibilità delle norme è necessaria: se $\beta$ divide $\alpha$, la norma di $\beta$ divide quella di $\alpha$. Il contrario è falso. Il quoziente
$$\frac{2+i}{2-i}=\frac{(2+i)^2}{5}=\frac{3+4i}{5}$$
ha coordinate frazionarie, quindi $2-i$ non divide $2+i$. I due numeri hanno la stessa norma senza essere associati. Moltiplicando $2-i$ per le quattro unità si ottengono $2-i$, $-2+i$, $1+2i$ e $-1-2i$, e nessuno è $2+i$. Proprio questa differenza permette di scrivere 65 come somma di due quadrati in due modi diversi. Kesiro cerca un esempio in cui il quoziente riesce: $1+i$ ha norma 2, che divide la norma 4 di 2, e infatti $2/(1+i)=1-i$ ha coordinate intere. Il controllo delle norme dice quando una divisione è possibile; soltanto il calcolo del quoziente dice se riesce.

## Sesto errore: un sollevamento senza derivata {#sollevamento}

L'ultimo quaderno contiene un tentativo di costruire una radice di $x^2=2$ fra gli interi 2-adici. Il ricercatore nota che $0^2\equiv2\pmod2$ e scrive: «per il lemma di Hensel la radice si solleva». Poi cerca invano il resto modulo 4. Infatti $0^2=0$ e $2^2=4\equiv0$, mentre servirebbe 2. Il sollevamento di Hensel richiede che la derivata del polinomio nella radice iniziale non sia divisibile per $p$. Per $f(x)=x^2-2$ la derivata è $2x$, che in $x=0$ vale 0, e la condizione manca. Senza la condizione la conclusione può cadere, e qui cade. Un caso opposto conferma il peso della condizione. Per $x^2-1$ modulo 2 il resto 1 ammette due prosecuzioni modulo 4, 1 e 3, e l'unicità promessa dal lemma va perduta.

## Da dove vengono gli errori {#origine}

La classe raggruppa i sei errori. Il primo e il terzo scambiano un'approssimazione per un'uguaglianza, in un caso fra numeri e nell'altro fra lunghezze. Il secondo e il quinto scambiano un ambiente per un altro: il campo per l'anello dei suoi interi, la divisibilità delle norme per quella dei numeri. Il quarto e il sesto applicano un procedimento senza controllarne le ipotesi: uno scambio senza verificare le relazioni, un sollevamento senza verificare la derivata. Ermelinda propone tre domande da porsi davanti a ogni nuovo sistema numerico: si sta affermando un'uguaglianza o una stima? In quale ambiente vive ogni oggetto? Le ipotesi del teorema che si usa sono verificate? Kesiro aggiunge una quarta domanda, quella che il ricercatore dell'avamposto avrebbe potuto porsi a ogni pagina: il risultato supera un controllo indipendente?

## Domande di controllo {#controllo}

::: esercizio Una stima al posto di un'uguaglianza [base]
Riscrivi in forma corretta la frase «$17/12=\sqrt2$», indicando il verso e una stima dell'errore.
>>> soluzione
$17^2-2\cdot12^2=1$, quindi $17/12$ supera $\sqrt2$, con un errore minore di $1/144$, circa $0{,}0069$. Il valore effettivo è circa $0{,}0025$.
:::

::: esercizio Unità o no [base]
Stabilisci quali fra $3+2\sqrt2$, $2+\sqrt2$ e $5+3\sqrt2$ sono unità di $\mathbb Z[\sqrt2]$.
>>> soluzione
Le norme sono $9-8=1$, $4-2=2$ e $25-18=7$. Soltanto $3+2\sqrt2$ è un'unità, con inverso $3-2\sqrt2$.
:::

::: esercizio Una radice che si solleva [medio]
Si ha $3^2=9\equiv2\pmod7$. Verifica la condizione di Hensel per $x^2-2$ e trova il resto modulo 49 che prolunga 3.
>>> soluzione
La derivata $2x$ vale 6 in $x=3$, e 6 è primo con 7. Con $r_2=3+7c$ serve $9+42c\equiv2\pmod{49}$, cioè $6c\equiv-1\equiv6\pmod7$, quindi $c=1$ e $r_2=10$. Infatti $100=2\cdot49+2$.
:::

::: esercizio Associati o no [medio]
I numeri $1+2i$ e $2+i$ hanno la stessa norma. Sono associati?
>>> soluzione
No. Il quoziente $(1+2i)/(2+i)=(1+2i)(2-i)/5=(4+3i)/5$ ha coordinate frazionarie. Il numero $1+2i$ è invece associato a $2-i$, perché $i(2-i)=1+2i$.
:::

---
id: m03
titolo: Ogni canale e qualche canale
sottotitolo: Capitolo di campo sulle ragnatele di canali scuri che il ghiaccio di anidride carbonica scava ogni primavera, per imparare a usare e a negare i quantificatori, a costruire un controesempio e a distinguere una verifica da una dimostrazione, diretta o per assurdo
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: raro:ragni
concetti: quantificatori; negazione con quantificatori; controesempio; dimostrazione diretta; dimostrazione per assurdo
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico», paragrafi «Una conclusione deve seguire dalle ipotesi» e «Quantificatori, negazioni e controesempi»; per i numeri di Fermat, L. Euler, Observationes de theoremate quodam Fermatiano aliisque ad numeros primos spectantibus, Commentarii academiae scientiarum Petropolitanae 6, 1738, presentato nel 1732
---
## Le ragnatele di Fenton {#ragni}

A poche ore di cammino da {{colonia}} il suolo è segnato da quattro ragnatele di canali scuri, larghe fino a venti metri, che si diramano a raggiera da un punto centrale. Tobia Venturelli, glaciologo dell'avamposto di ricerca, le studia da tre primavere. Il meccanismo è noto anche su Marte, vicino al polo sud: d'inverno sul suolo si deposita una lastra trasparente di ghiaccio di anidride carbonica; in primavera la luce della stella la attraversa e scalda il terreno sotto, il ghiaccio sublima dalla base, il gas in pressione rompe la lastra ed esce in getti che portano in superficie polvere scura.

Tobia ha portato con sé Dario Pescarolo, che deve preparare una relazione per la scuola. Il primo foglio della relazione contiene quattro frasi: «Ogni ragnatela della zona ha un punto centrale», «Esiste una ragnatela larga più di venticinque metri», «Tutti i canali portano polvere scura», «In ogni primavera si forma almeno un canale nuovo». Tobia gli chiede, prima di tutto, di dire che cosa servirebbe per decidere se ciascuna frase è vera.

## Per ogni ed esiste {#quantificatori}

Le quattro frasi parlano di molti oggetti insieme, e lo fanno con due parole speciali. Il quantificatore universale, «per ogni», si scrive $\forall$: la frase $\forall x\in A,\ P(x)$ afferma che ogni elemento dell'insieme $A$ ha la proprietà $P$. Il quantificatore esistenziale, «esiste», si scrive $\exists$: la frase $\exists x\in A,\ P(x)$ afferma che almeno un elemento di $A$ ha la proprietà $P$. L'insieme $A$ si chiama dominio, e fa parte della frase. «Ogni ragnatela della zona ha un punto centrale» si controlla visitando quattro ragnatele; «ogni ragnatela del pianeta ha un punto centrale» è una frase diversa, su un dominio che nessuno ha esplorato per intero.

I due quantificatori chiedono prove di natura opposta. Una frase con «esiste» si conferma con un solo esempio, che si chiama testimone; per smentirla occorre mostrare che nessun elemento del dominio ha la proprietà. Una frase con «per ogni» si smentisce con un solo elemento privo della proprietà, che si chiama controesempio; per confermarla occorre un argomento che valga per tutti gli elementi. La seconda frase di Dario è falsa: le misure di Tobia danno una larghezza massima di venti metri, e tutte e quattro le ragnatele restano sotto i venticinque.

## Negare una frase con i quantificatori {#negazione}

Negare «tutti i canali portano polvere scura» non significa affermare che nessun canale ne porta. Per rendere falsa la frase basta un canale pulito, e quindi la negazione è «esiste almeno un canale privo di polvere scura». In simboli
$$\neg\,\big(\forall x\in A,\ P(x)\big)\iff\exists x\in A,\ \neg P(x),$$
$$\neg\,\big(\exists x\in A,\ P(x)\big)\iff\forall x\in A,\ \neg P(x).$$
La negazione scambia i quantificatori e nega la proprietà. Le due regole sono parenti delle leggi di De Morgan sui connettivi: la negazione di «$P$ e $Q$» è «non $P$ oppure non $Q$», quella di «$P$ oppure $Q$» è «non $P$ e non $Q$». Un «per ogni» su un dominio finito è una lunga congiunzione, un «esiste» una lunga disgiunzione, e le regole sui quantificatori estendono De Morgan a domini qualsiasi.

Le stesse regole valgono per le condizioni scritte con le disuguaglianze. La condizione $-50<T<-30$ abbrevia due richieste simultanee, $T>-50$ e $T<-30$. La sua negazione comprende i valori per i quali fallisce almeno una delle due, cioè $T\le-50$ oppure $T\ge-30$. Gli estremi passano alla negazione: né −50 né −30 soddisfano la condizione di partenza, che li esclude.

## L'ordine dei quantificatori {#ordine}

Molte frasi contengono più quantificatori, e il loro ordine cambia il significato. «Per ogni ragnatela esiste un punto da cui si diramano i suoi canali» afferma che ciascuna ragnatela ha il suo centro. «Esiste un punto da cui si diramano i canali di ogni ragnatela» afferma che un unico punto fa da centro a tutte e quattro, e sulla mappa di Tobia è falsa. In simboli, con $R$ l'insieme delle ragnatele e $S$ quello dei punti del suolo, la prima frase è $\forall r\in R\ \exists s\in S$ e la seconda $\exists s\in S\ \forall r\in R$: nella prima il punto può cambiare da una ragnatela all'altra, nella seconda è scelto una volta per tutte.

Con i numeri l'esempio più semplice è questo. «Per ogni naturale $n$ esiste un naturale $m$ con $m>n$» è vera, perché basta prendere $m=n+1$. «Esiste un naturale $m$ tale che, per ogni naturale $n$, $m>n$» è falsa, perché nessun naturale supera tutti gli altri, sé stesso compreso. La negazione di una frase con più quantificatori si costruisce applicando la regola uno strato alla volta:
$$\neg\big(\forall n\ \exists m:\ m>n\big)\iff\exists n\ \forall m:\ m\le n.$$
Questi enunciati annidati sono il linguaggio delle definizioni di limite e di continuità che si incontrano più avanti nel percorso, e conviene imparare a negarli fin d'ora.

## Il dominio fa parte della frase {#dominio}

Lo stesso enunciato può essere vero in un dominio e falso in un altro. «Ogni numero ha un reciproco» è falsa fra i reali, perché lo zero non ne ha, ed è vera fra i reali diversi da zero. «Per ogni $x$ esiste $y$ con $y^2=x$» è vera se $x$ varia fra i reali non negativi ed è falsa fra tutti i reali, perché nessun quadrato reale vale −1. «Esiste un numero fra 2 e 3» è falsa fra i naturali e vera fra i razionali, dove 2,5 fa da testimone. Per questo una frase con quantificatori senza il dominio esplicito è incompleta, e spesso il disaccordo fra due persone che discutono un enunciato nasce da domini diversi, sottintesi da ciascuna.

Anche nella relazione di Dario il dominio decide. «Tutti i canali portano polvere scura» può riferirsi ai canali osservati in questa primavera, che si possono controllare uno per uno, oppure a tutti i canali che si formeranno, e allora diventa una previsione. Tobia gli consiglia di scrivere sempre il dominio nella prima riga di ogni frase: «fra i canali censiti il 12 del mese» trasforma un'affermazione vaga in una proposizione che il gruppo può decidere con un sopralluogo.

## Il controesempio {#controesempio}

Un controesempio a un'implicazione universale, «per ogni $x$, se $P(x)$ allora $Q(x)$», è un elemento per cui l'ipotesi è vera e la conclusione falsa. Per smentire «se $x<3$ allora $x^2<9$» si sceglie $x=-4$: l'ipotesi vale, perché $-4<3$, e la conclusione fallisce, perché $16>9$. Il valore $x=4$ sarebbe inutile, perché rende falsa l'ipotesi, e un'implicazione con l'ipotesi falsa è vera.

La storia offre un controesempio celebre. Nel 1640 Pierre de Fermat scrisse che i numeri della forma $F_n=2^{2^n}+1$ gli sembravano tutti primi. I primi cinque lo sono: 3, 5, 17, 257 e 65 537. Nel 1732 Leonhard Euler mostrò che il successivo,
$$F_5=2^{32}+1=4\,294\,967\,297,$$
è divisibile per 641: $F_5=641\cdot6\,700\,417$. Cinque casi favorevoli non bastavano, e un sesto caso ha smentito la congettura. Oggi non si conosce alcun numero di Fermat primo oltre $F_4$.

## Dimostrare per tutti i casi {#dimostrazione}

Se gli esempi non bastano a provare un «per ogni», serve un ragionamento che copra ogni elemento del dominio. La dimostrazione diretta parte dalle ipotesi e arriva alla tesi con passaggi giustificati. Per provare che il prodotto di due interi dispari è dispari si scrivono i due numeri come $2k+1$ e $2h+1$, con $k$ e $h$ interi qualsiasi:
$$(2k+1)(2h+1)=4kh+2k+2h+1=2(2kh+k+h)+1.$$
Il risultato è un multiplo di 2 più 1, cioè un dispari. Le lettere permettono di eseguire il calcolo per tutte le coppie di dispari in una volta, negativi compresi.

La dimostrazione per contronominale prova $P\Rightarrow Q$ dimostrando l'equivalente $\neg Q\Rightarrow\neg P$. Per provare che «se $n^2$ è pari, allora $n$ è pari» conviene dimostrare che «se $n$ è dispari, allora $n^2$ è dispari», che è il caso $h=k$ del calcolo precedente.

La dimostrazione per assurdo suppone vera la negazione della tesi e ne ricava una contraddizione. Si vuole provare che non esiste un razionale positivo più piccolo di tutti gli altri. Si supponga per assurdo che esista, e lo si chiami $r$. Allora $r/2$ è ancora un razionale, è positivo ed è minore di $r$, contro l'ipotesi che $r$ fosse il più piccolo. La supposizione porta a una contraddizione, e quindi è falsa. Il modulo dedicato alle dimostrazioni applica lo stesso schema all'irrazionalità di $\sqrt2$ e all'infinità dei numeri primi.

## Che cosa resta {#bilancio}

Dario riscrive il foglio. La prima frase è vera, verificata su tutte e quattro le ragnatele del dominio dichiarato. La seconda è falsa, e la sua negazione, «ogni ragnatela è larga al più venticinque metri», è confermata dalle misure. La terza richiede un controllo canale per canale, e un solo canale pulito la smentirebbe. La quarta riguarda tutte le primavere future, e nessuna serie di osservazioni potrà dimostrarla: può soltanto restare non smentita. Tobia osserva che la stessa asimmetria fra conferma e smentita accompagna ogni legge empirica della glaciologia. La relazione consegnata alla scuola occupa una sola pagina, e ogni frase porta scritto accanto il proprio dominio.

## Domande di controllo {#controllo}

::: esercizio Negare correttamente [base]
Scrivi la negazione di «ogni geyser della valle erutta almeno una volta al giorno» e di «esiste un sensore che non si è mai guastato».
>>> soluzione
«Esiste un geyser della valle che in qualche giorno non erutta», e «ogni sensore si è guastato almeno una volta». Scrivere «nessun geyser erutta ogni giorno» nella prima sarebbe sbagliato, perché è una frase più forte della negazione.
:::

::: esercizio L'ordine conta [medio]
Su $x$ e $y$ reali, decidi se sono vere: (a) $\forall x\ \exists y:\ x+y=0$; (b) $\exists y\ \forall x:\ x+y=0$.
>>> soluzione
(a) È vera: per ogni $x$ basta scegliere $y=-x$. (b) È falsa: un $y$ fissato annulla soltanto $x=-y$, e per esempio $x=-y+1$ dà somma 1. La negazione di (b) è $\forall y\ \exists x:\ x+y\neq0$.
:::

::: esercizio Un controesempio utile [medio]
Trova un controesempio a «per ogni reale $x$, se $x^2>x$ allora $x>1$», e spiega perché $x=\tfrac12$ è inutile.
>>> soluzione
$x=-1$: l'ipotesi vale, $1>-1$, e la conclusione fallisce. Con $x=\tfrac12$ si ha $x^2=\tfrac14<\tfrac12$: l'ipotesi è falsa, e un caso con l'ipotesi falsa rende vera l'implicazione.
:::

---
unit: combinatoria-2
titolo: Disposizioni, combinazioni, coefficienti
sottotitolo: Quattro modi di scegliere, quattro formule, e i numeri che compaiono nelle potenze di un binomio
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ordine e ripetizione in una scelta
Una gelateria ha $10$ gusti. Si vuole un gelato con $3$ palline. Quanti gelati diversi esistono?
:::

La domanda ha quattro risposte. Su un cono le palline stanno una sull'altra, e l'ordine conta; in coppetta no. Si può chiedere due volte lo stesso gusto, oppure no. Le quattro combinazioni danno $1000$, $720$, $220$ e $120$. Prima di cercare una formula bisogna sapere quale delle quattro situazioni si ha davanti, e quasi tutti gli errori di questo capitolo nascono lì.

## L'idea in parole {#idea}

::: idea Due domande prima della formula
Scegliendo $k$ cose fra $n$, si chiede: **l'ordine conta?** E poi: **si può ripetere?** Le risposte individuano una casella di una tabella con due righe e due colonne. Tre caselle si riempiono con le regole del prodotto e del quoziente. La quarta, senza ordine e con ripetizione, vuole un'idea nuova.
:::

Un podio, una delegazione e un vassoio di paste si scelgono tutti «tre da un elenco». Sul podio i posti sono diversi. In delegazione le persone hanno lo stesso ruolo. Sul vassoio possono finire tre paste uguali.

L'analogia ha due limiti.

- Il testo di un problema raramente dice «l'ordine conta». Va dedotto, chiedendosi se scambiando due elementi si ottiene un oggetto diverso.
- Un problema può mescolare i casi: un presidente e due consiglieri sono un ruolo distinto e due uguali. Si costruisce a tappe, e ogni tappa ha la sua casella.

## L'esperimento guidato {#esperimento}

::: previsione Massimo del coefficiente binomiale
Fra $20$ persone si sceglie un gruppo. Di quale grandezza ci sono più gruppi possibili?
( ) $19$, perché è il più numeroso.
(x) $10$
( ) $2$
( ) Sono tutti uguali.
>>> esito
I gruppi di $10$ sono $184\,756$, quelli di $19$ soltanto $20$: scegliere chi viene equivale a scegliere chi resta, e il solo escluso si sceglie in venti modi. I numeri crescono fino a metà e poi si ripetono al contrario.
:::

::: laboratorio contare
{"vista":"tartaglia","n":5,"k":2,"scelte":[{"nome":"n = 5","n":5,"k":2},{"nome":"resto per 2","n":16,"k":4,"modulo":2},{"nome":"resto per 3","n":18,"k":9,"modulo":3}]}
---
Nella riga $5$ leggi $1,5,10,10,5,1$. Sviluppa $(a+b)^5$ a mano, oppure prova con $(a+b)^2$ e $(a+b)^3$: dove ritrovi questi numeri? Poi colora il triangolo secondo il resto nella divisione per $2$, per $3$, per $5$, e confronta i disegni con quelli per $4$ e per $6$.
:::

I coefficienti di $(a+b)^5$ sono proprio la riga $5$. Colorando secondo i resti compaiono triangoli dentro i triangoli, più puliti quando il divisore è primo: in quel caso tutte le caselle interne della riga $p$ sono spente, e il disegno ricomincia da capo più in basso.

## Il formalismo {#formalismo}

Il **fattoriale** $n!=n(n-1)\cdots2\cdot1$ conta gli ordinamenti di $n$ oggetti diversi. Per convenzione $0!=1$: un elenco vuoto si ordina in un modo solo.

::: definizione Coefficiente binomiale
$\dbinom nk=\dfrac{n!}{k!\,(n-k)!}$, che si legge «$n$ su $k$», è il numero di sottoinsiemi di $k$ elementi di un insieme con $n$ elementi. Vale $0$ se $k>n$.
:::

::: legge Disposizioni e combinazioni
- **Ordine sì, ripetizione sì** (disposizioni con ripetizione): $n^k$.
- **Ordine sì, ripetizione no** (disposizioni semplici): $n(n-1)\cdots(n-k+1)=\dfrac{n!}{(n-k)!}$.
- **Ordine no, ripetizione no** (combinazioni): $\dbinom nk$.
- **Ordine no, ripetizione sì** (combinazioni con ripetizione): $\dbinom{n+k-1}k$.
:::

L'ultima formula nasce da un disegno. Una coppetta con $3$ palline fra $10$ gusti si descrive dicendo quante palline ha ogni gusto. Si disegnano le palline come cerchi e si separano i gusti con delle sbarre.

::: lettura Palline e sbarre
{"w":420,"h":180,"items":[{"t":"poly","pts":[[29,40],[69,40],[69,96],[29,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"circle","p":[49,68,14],"c":"force","parte":"p"},{"t":"text","p":[49,28],"s":"1","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[75,40],[115,40],[115,96],[75,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"circle","p":[95,68,14],"c":"force","parte":"p"},{"t":"text","p":[95,28],"s":"2","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[121,40],[161,40],[161,96],[121,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"line","p":[141,46,141,90],"c":"ax","w":5,"parte":"s"},{"t":"text","p":[141,28],"s":"3","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[167,40],[207,40],[207,96],[167,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"circle","p":[187,68,14],"c":"force2","parte":"p"},{"t":"text","p":[187,28],"s":"4","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[213,40],[253,40],[253,96],[213,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"line","p":[233,46,233,90],"c":"ax","w":5,"parte":"s"},{"t":"text","p":[233,28],"s":"5","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[259,40],[299,40],[299,96],[259,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"line","p":[279,46,279,90],"c":"ax","w":5,"parte":"s"},{"t":"text","p":[279,28],"s":"6","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[305,40],[345,40],[345,96],[305,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"circle","p":[325,68,14],"c":"force4","parte":"p"},{"t":"text","p":[325,28],"s":"7","c":"muted","size":13,"parte":"r"},{"t":"poly","pts":[[351,40],[391,40],[391,96],[351,96]],"close":true,"c":"muted","w":1.2,"parte":"r"},{"t":"circle","p":[371,68,14],"c":"force4","parte":"p"},{"t":"text","p":[371,28],"s":"8","c":"muted","size":13,"parte":"r"},{"t":"text","p":[60,138],"s":"limone","c":"force","size":16,"parte":"p"},{"t":"text","p":[60,164],"s":"2","c":"force","size":20,"parte":"p"},{"t":"text","p":[160,138],"s":"menta","c":"force2","size":16,"parte":"p"},{"t":"text","p":[160,164],"s":"1","c":"force2","size":20,"parte":"p"},{"t":"text","p":[260,138],"s":"caffè","c":"force3","size":16,"parte":"p"},{"t":"text","p":[260,164],"s":"0","c":"force3","size":20,"parte":"p"},{"t":"text","p":[360,138],"s":"fragola","c":"force4","size":16,"parte":"p"},{"t":"text","p":[360,164],"s":"2","c":"force4","size":20,"parte":"p"}]}
---
$$\binom{\parte{s}{n-1}+\parte{p}{k}}{\parte{p}{k}}=\binom{3+5}{5}=56$$

[p] $k=5$ : le palline da distribuire, tutte uguali
[s] $n-1=3$ : le sbarre che separano $4$ gusti
[r] $8$ : i posti in fila: scegliere dove stanno le palline decide tutto
:::

I coefficienti prendono il nome da una formula di algebra. Sviluppando $(a+b)^n$ si sceglie da ognuno degli $n$ fattori una $a$ oppure una $b$. Il termine $a^{n-k}b^k$ esce tante volte quanti sono i modi di decidere da quali $k$ fattori prendere la $b$.

::: legge Teorema del binomio e regola di Tartaglia
$(a+b)^n=\displaystyle\sum_{k=0}^n\binom nk a^{n-k}b^k$. Inoltre $\dbinom nk=\dbinom n{n-k}$ e $\dbinom nk=\dbinom{n-1}{k-1}+\dbinom{n-1}k$.
:::

Quando i gruppi da formare sono più di due si usa il **coefficiente multinomiale**. Dividere $n$ oggetti in gruppi con nome, di grandezze $k_1,\dots,k_m$, si può fare in $\dfrac{n!}{k_1!\cdots k_m!}$ modi. È la formula degli anagrammi: i gruppi sono i posti occupati da ciascuna lettera.

Per calcolare $\binom nk$ a mano conviene scrivere $k$ fattori sopra e $k$ sotto, partendo da $n$ e da $k$, e semplificare prima di moltiplicare: $\binom{12}4=\tfrac{12\cdot11\cdot10\cdot9}{4\cdot3\cdot2\cdot1}=495$. Se $k$ è più di metà di $n$ si usa la simmetria.

::: approfondimento Storia del triangolo aritmetico
In Italia il triangolo porta il nome di Niccolò Fontana, detto Tartaglia, che lo pubblicò nel Cinquecento. In Francia e nei paesi di lingua inglese è di Blaise Pascal, che nel Seicento ne fece un trattato e lo usò per i problemi di gioco. In Iran è di Omar Khayyam, matematico e poeta dell'undicesimo secolo; in Cina di Yang Hui, che nel Duecento lo attribuiva a un autore ancora precedente, Jia Xian. In India la regola per costruirlo compare in commenti medievali a un antico testo sulla metrica dei versi. Lo stesso oggetto è stato trovato più volte perché più domande vi conducono: estrarre radici, contare i ritmi di una poesia, sviluppare una potenza, dividere la posta di una partita interrotta. È un buon indizio dell'importanza di un'idea matematica.
:::

## Le dimostrazioni {#dimostrazione}

**La formula di $\binom nk$.** Le file di $k$ elementi diversi sono $\tfrac{n!}{(n-k)!}$. Ogni sottoinsieme di $k$ elementi dà $k!$ file, tutte diverse. Per la regola del quoziente i sottoinsiemi sono $\tfrac{n!}{(n-k)!\,k!}$. $\square$

**La regola di Tartaglia.** Si fissa un elemento $x$. I sottoinsiemi di $k$ elementi che lo contengono sono $\binom{n-1}{k-1}$, quelli che lo evitano $\binom{n-1}k$. I due gruppi sono disgiunti e coprono tutto. $\square$

**Le combinazioni con ripetizione.** Una scelta corrisponde a una fila di $k$ palline e $n-1$ sbarre: le palline prima della prima sbarra sono del primo gusto, e così via. La corrispondenza è biunivoca, e le file si contano scegliendo i $k$ posti delle palline fra $n+k-1$. $\square$

## Esempi svolti {#esempi}

::: esempio Quattro conteggi per tre palline
$n=10$ gusti, $k=3$ palline.

**Cono, gusti anche ripetuti.** $10^3=1000$.

**Cono, gusti diversi.** $10\cdot9\cdot8=720$.

**Coppetta, gusti diversi.** $\binom{10}3=120$.

**Coppetta, gusti anche ripetuti.** $\binom{12}3=220$. Il controllo: tre gusti diversi $120$, uno doppio e uno singolo $10\cdot9=90$, tre uguali $10$. La somma fa $220$.
:::

::: esempio Composizione di una commissione
Da $8$ docenti e $12$ studenti si forma una commissione con $2$ docenti e $3$ studenti, uno dei quali fa da portavoce.

**I docenti.** Senza ordine: $\binom82=28$.

**Gli studenti.** $\binom{12}3=220$, poi si sceglie il portavoce fra i tre: $660$. Oppure prima il portavoce, $12$, poi due fra gli altri undici, $\binom{11}2=55$: ancora $660$.

**Il totale.** $28\cdot660=18\,480$. Due strade con lo stesso risultato sono il miglior controllo.
:::

::: esempio Soluzioni intere di un'equazione
Quante terne di numeri naturali soddisfano $x+y+z=10$? E se ciascuno deve essere almeno $1$?

**Palline e sbarre.** Dieci unità, due sbarre: $\binom{12}2=66$.

**Con il vincolo.** Si dà subito $1$ a ciascuno e si distribuiscono le $7$ unità rimaste: $\binom92=36$.

**Dove serve.** È il numero di modi di dividere $10$ gigabyte fra tre servizi, o $10$ voti fra tre liste.
:::

Il programma riempie la tabella per enumerazione, poi costruisce il triangolo con le sole somme.

```python Quattro caselle e un triangolo
from itertools import combinations, combinations_with_replacement, permutations, product
from math import comb, perm

n, k = 10, 3
gusti = range(n)
print("ordine sì, ripetizione sì:", len(list(product(gusti, repeat=k))), n**k)
print("ordine sì, ripetizione no:", len(list(permutations(gusti, k))), perm(n, k))
print("ordine no, ripetizione no:", len(list(combinations(gusti, k))), comb(n, k))
print("ordine no, ripetizione sì:",
      len(list(combinations_with_replacement(gusti, k))), comb(n + k - 1, k))

riga = [1]
for _ in range(7):
    print(*riga)
    riga = [1] + [a + b for a, b in zip(riga, riga[1:])] + [1]
>>> uscita
ordine sì, ripetizione sì: 1000 1000
ordine sì, ripetizione no: 720 720
ordine no, ripetizione no: 120 120
ordine no, ripetizione sì: 220 220
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
1 5 10 10 5 1
1 6 15 20 15 6 1
```

Le funzioni di `itertools` hanno un nome per ciascuna casella, e `math.comb` calcola i coefficienti senza passare per fattoriali enormi. I due conti, l'elenco e la formula, coincidono in tutte e quattro.

## Gli errori tipici {#errori}

::: errore Formula scelta senza analizzare il problema
«Tre premi a $20$ concorrenti» può voler dire tre premi uguali, tre premi diversi, premi cumulabili. Le risposte vanno da $1140$ a $8000$. Prima si scrive un esempio di esito, poi si scambiano due elementi e si guarda se è cambiato.
:::

::: errore Fattoriale usato con ripetizioni
Per la coppetta con ripetizioni verrebbe $\tfrac{1000}6$. Le classi sono diseguali: tre gusti diversi si riordinano in $6$ modi, tre uguali in uno. Servono palline e sbarre.
:::

::: errore Termini misti omessi in una potenza
$(a+b)^2=a^2+b^2$ perde $2ab$. Con $a=b=1$ si vede subito: $4$ da una parte, $2$ dall'altra.
:::

## Esercizi {#esercizi}

::: esercizio Classificazione dei problemi di scelta [base]
Per ognuno di' se l'ordine conta e se si può ripetere, poi calcola: il podio di una gara fra $12$; un ambo fra $90$ numeri; una combinazione di $4$ cifre per una valigia; $5$ paste da un vassoio di $4$ tipi.
>>> soluzione
**Podio.** Ordine sì, ripetizione no: $12\cdot11\cdot10=1320$.
---
**Ambo.** No, no: $\binom{90}2=4005$.
---
**Valigia.** Sì, sì: $10^4$. Si chiama combinazione e in matematica è una disposizione.
---
**Paste.** Ordine no, ripetizione sì: $\binom{4+5-1}5=56$.
:::

::: esercizio Coefficienti di una potenza di binomio [base]
Scrivi $(x+2)^4$ e trova il coefficiente di $x^3$ in $(1+2x)^7$.
>>> soluzione
**La prima.** Riga $1,4,6,4,1$: $x^4+8x^3+24x^2+32x+16$.
---
**La seconda.** $\binom73\cdot2^3=35\cdot8=280$.
:::

::: esercizio Percorsi con una tappa obbligata [medio]
Si va da $(0,0)$ a $(7,5)$ con passi di uno verso destra o verso l'alto. Quanti percorsi? Quanti passano per $(4,2)$? Quanti lo evitano?
>>> soluzione
**Tutti.** $\binom{12}5=792$.
---
**Con la tappa.** Fino a $(4,2)$: $\binom62=15$. Da lì servono $3$ passi e $3$: $\binom63=20$. In tutto $300$.
---
**Evitandola.** $792-300=492$.
:::

::: esercizio Ripartizione di libri su tre scaffali [medio]
$9$ libri diversi vanno su tre scaffali, $4$ sul primo, $3$ sul secondo, $2$ sul terzo. Quanti modi, se conta soltanto quale libro sta su quale scaffale? E se conta anche l'ordine sullo scaffale?
>>> soluzione
**Soltanto lo scaffale.** $\dfrac{9!}{4!\,3!\,2!}=\dfrac{362\,880}{288}=1260$.
---
**Anche l'ordine.** Si torna a $9!=362\,880$: basta mettere i libri in fila e tagliare dopo il quarto e il settimo.
:::

::: esercizio Scelte senza elementi adiacenti [avanzato]
In quanti modi si scelgono $k$ sedie da una fila di $n$ in modo che due scelte non siano mai vicine? Applica il risultato a $n=10$, $k=3$, e somma su tutti i $k$ per $n=5$.
>>> soluzione
**Si parte dalle vuote.** Le sedie vuote sono $n-k$, in fila. Lasciano $n-k+1$ spazi, estremi compresi.
---
**Si inseriscono le scelte.** Al più una per spazio: $\dbinom{n-k+1}k$.
---
**L'applicazione.** $\binom83=56$ modi.
---
**La somma.** Per $n=5$: $\binom60+\binom51+\binom42+\binom33=1+5+6+1=13$, un numero di Fibonacci. Sono infatti le parole binarie di $5$ cifre senza due $1$ vicini.
:::

## Hai capito? {#domande}

::: domanda Significato di $\binom{15}4$
$\binom{15}4$ è il numero di:
( ) Classifiche dei primi quattro fra $15$. | In una classifica l'ordine conta: $15\cdot14\cdot13\cdot12$.
(x) Gruppi di quattro persone fra $15$. | Nessun ruolo e nessuna ripetizione.
( ) Codici di $4$ lettere con un alfabeto di $15$. | Le lettere possono ripetersi: $15^4$.
:::

::: domanda Simmetria dei coefficienti binomiali
Perché $\binom{100}{98}=\binom{100}2$?
(x) Scegliere $98$ elementi equivale a scegliere i $2$ esclusi. | Fra le due scelte c'è una corrispondenza biunivoca.
( ) È una coincidenza dei numeri grandi. | Vale per ogni $n$ e $k$.
( ) Perché $98!$ è quasi uguale a $100!$. | $100!$ è $9900$ volte più grande.
:::

::: domanda Distribuzione di oggetti identici
Sei caramelle uguali si distribuiscono fra tre bambini, qualcuno può restare senza. I modi sono:
( ) $3^6=729$ | Andrebbe bene con sei caramelle tutte diverse.
( ) $\binom63=20$ | Sceglie tre caramelle fra sei: è un'altra domanda.
(x) $\binom82=28$ | Sei palline e due sbarre, otto posti in fila.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Prima le due domande: l'ordine conta? si può ripetere?
- $n^k$; $\tfrac{n!}{(n-k)!}$; $\binom nk$; $\binom{n+k-1}k$.
- $\binom nk$ conta sottoinsiemi, percorsi, e i termini di $(a+b)^n$.
- Ogni casella del triangolo è la somma delle due che la sovrastano.
:::

**Prima di questa lezione**: [Principi del conteggio](unit:combinatoria-1).

**Dopo questa lezione**: [Inclusione ed esclusione](unit:combinatoria-3), [Varianza e principali leggi discrete](unit:variabili-discrete-2).

**Per approfondire**: R. Graham, D. Knuth e O. Patashnik, *Matematica discreta*, il capitolo 5; A. W. F. Edwards, *Pascal's Arithmetical Triangle*.

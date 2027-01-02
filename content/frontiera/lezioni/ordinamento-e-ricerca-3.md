---
unit: ordinamento-e-ricerca-3
titolo: Ordinamento rapido e ordinamento per conteggio
sottotitolo: Dividere con una scelta a caso, trovare la mediana senza ordinare, ordinare senza confrontare
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Mediana di un insieme molto grande
Un istituto di statistica ha i redditi di trenta milioni di persone e vuole la **mediana**: il valore che ne lascia metà sotto e metà sopra. Ordinare tutto costa più di settecento milioni di confronti, e dell'ordine completo interessa un elemento solo. Si può trovare quello di mezzo senza mettere in fila gli altri?
:::

Sì, con meno di centocinquanta milioni. L'idea è la stessa dell'ordinamento più usato al mondo: scegliere un elemento, dividere gli altri fra minori e maggiori, e accorgersi di sapere già **dove** sta quello scelto.

## L'idea in parole {#idea}

::: idea In fila per altezza
Per disporre una classe in ordine di altezza, chiama uno studente a caso e fai andare a sinistra chi è più basso, a destra chi è più alto. Lui è **già al suo posto**, per sempre. Restano due gruppi più piccoli, che fanno la stessa cosa ciascuno per conto proprio. Nessuno a sinistra dovrà mai confrontarsi con qualcuno a destra.
:::

Lo studente chiamato si dice **perno**. Se cade sempre verso il centro i gruppi si dimezzano e si finisce presto. Se capita sempre il più basso, ogni volta se ne sistema uno solo e il lavoro torna quadratico.

L'analogia ha due limiti.

- Gli studenti si muovono tutti insieme. Il programma ne guarda uno alla volta, con $n-1$ confronti per ogni divisione.
- A colpo d'occhio si sceglierebbe uno di altezza media. Trovare l'elemento di mezzo è proprio il problema: ci si affida al **caso**, e funziona.

## L'esperimento guidato {#esperimento}

::: previsione Caso peggiore del primo elemento come perno
Si sceglie sempre come perno il **primo** elemento. Su quale fila di mille numeri il metodo è più lento?
( ) Su una fila mescolata a caso.
(x) Su una fila già in ordine.
( ) Su una fila con il massimo in testa.
( ) È indifferente.
>>> esito
In una fila ordinata il primo è il minimo: a sinistra nessuno, a destra tutti gli altri. Si fanno $999+998+\dots+1=499\,500$ confronti, contro gli undicimila circa di una fila a caso. Il disastro capita proprio sui dati più comuni. Scegliendo il perno a caso, nessuna fila è più sfortunata delle altre.
:::

::: laboratorio ordina
{"vista":"passi","algoritmo":"rapido","scelte":[{"nome":"una fila a caso","dati":[5,2,7,4,6,1,3],"perno":"primo"},{"nome":"in ordine, perno il primo","dati":[1,2,3,4,5,6,7],"perno":"primo"},{"nome":"in ordine, perno a metà","dati":[1,2,3,4,5,6,7],"perno":"mezzo"}]}
---
Quali elementi restano fermi dopo ogni divisione? Confronta i confronti totali nel secondo e nel terzo caso.
:::

Con il primo come perno sono $6+5+4+3+2+1=21$, tutte le coppie. Con quello di mezzo $6+2+2=10$: il perno $4$ separa due terzine, che non si incontreranno più.

## Il formalismo {#formalismo}

::: definizione Partizione e ordinamento rapido
La **partizione** di un tratto di fila attorno a un perno $x$ sposta a sinistra gli elementi minori di $x$ e a destra gli altri, con una passata e $m-1$ confronti se il tratto è lungo $m$. L'**ordinamento rapido** sceglie un perno, divide, e ripete sui due tratti, finché hanno al più un elemento.
:::

::: lettura Quanto costa in media
{"w":364,"h":236,"items":[{"t":"text","p":[20,26],"s":"prima","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[20,36],[66,36],[66,82],[20,82]],"close":true,"c":"force","w":1.8,"parte":"q"},{"t":"text","p":[43.0,65.3],"s":"5","c":"force","size":18,"parte":"q"},{"t":"poly","pts":[[66,36],[112,36],[112,82],[66,82]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[89.0,65.3],"s":"2","c":"ax","size":18},{"t":"poly","pts":[[112,36],[158,36],[158,82],[112,82]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[135.0,65.3],"s":"7","c":"ax","size":18},{"t":"poly","pts":[[158,36],[204,36],[204,82],[158,82]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[181.0,65.3],"s":"4","c":"ax","size":18},{"t":"poly","pts":[[204,36],[250,36],[250,82],[204,82]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[227.0,65.3],"s":"6","c":"ax","size":18},{"t":"poly","pts":[[250,36],[296,36],[296,82],[250,82]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[273.0,65.3],"s":"1","c":"ax","size":18},{"t":"poly","pts":[[296,36],[342,36],[342,82],[296,82]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[319.0,65.3],"s":"3","c":"ax","size":18},{"t":"text","p":[43,104],"s":"il perno","c":"force","size":14,"parte":"q"},{"t":"arrow","p":[204,92,204,134],"c":"muted","w":2.2},{"t":"text","p":[216,118],"s":"6 confronti","c":"force4","size":14,"a":"start","parte":"c"},{"t":"text","p":[20,142],"s":"dopo","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[20,152],[66,152],[66,198],[20,198]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[43.0,181.3],"s":"2","c":"force2","size":18},{"t":"poly","pts":[[66,152],[112,152],[112,198],[66,198]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[89.0,181.3],"s":"4","c":"force2","size":18},{"t":"poly","pts":[[112,152],[158,152],[158,198],[112,198]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[135.0,181.3],"s":"1","c":"force2","size":18},{"t":"poly","pts":[[158,152],[204,152],[204,198],[158,198]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[181.0,181.3],"s":"3","c":"force2","size":18},{"t":"poly","pts":[[204,152],[250,152],[250,198],[204,198]],"close":true,"c":"force","w":1.8,"parte":"q"},{"t":"text","p":[227.0,181.3],"s":"5","c":"force","size":18,"parte":"q"},{"t":"poly","pts":[[250,152],[296,152],[296,198],[250,198]],"close":true,"c":"force3","w":1.8},{"t":"text","p":[273.0,181.3],"s":"7","c":"force3","size":18},{"t":"poly","pts":[[296,152],[342,152],[342,198],[296,198]],"close":true,"c":"force3","w":1.8},{"t":"text","p":[319.0,181.3],"s":"6","c":"force3","size":18},{"t":"text","p":[112,222],"s":"minori","c":"force2","size":14},{"t":"text","p":[228,222],"s":"a posto","c":"force","size":14,"parte":"q"},{"t":"text","p":[304,222],"s":"maggiori","c":"force3","size":14}]}
---
$$\parte{c}{C_n}=\sum_{i<j}\parte{q}{\frac2{j-i+1}}=2(n+1)\parte{h}{H_n}-4n\approx1{,}39\,n\log_2n$$

[q] $\tfrac2{j-i+1}$ : la probabilità che l'$i$-esimo e il $j$-esimo in grandezza vengano mai confrontati
[h] $H_n$ : la somma $1+\tfrac12+\dots+\tfrac1n$, circa $\ln n+0{,}577$
[c] $C_n$ : i confronti medi, se il perno è scelto a caso, su **qualunque** fila di valori diversi
:::

Sono il $39\%$ in più del minimo teorico, e in pratica questo metodo è spesso il più veloce: lavora sul posto, legge la memoria in fila, e ogni passo è brevissimo.

**Trovare il $k$-esimo.** Dopo una partizione si sa a che posto è il perno. Se è il $k$-esimo, è finito. Altrimenti l'elemento cercato è in **uno** dei due tratti, e l'altro si abbandona. Il lavoro diventa $n+\tfrac n2+\tfrac n4+\dots$ nel caso buono, e in media resta sotto $4n$.

::: definizione Ordinamento per conteggio e per cifre
Se le chiavi sono interi da $0$ a $b-1$, si conta quante volte compare ciascuna, si sommano i conti per sapere dove comincia ogni gruppo, e si copia ogni elemento al suo posto: $n+b$ passi, nessun confronto. Con chiavi di $d$ cifre in base $b$ si ripete per ogni cifra, **dalla meno significativa**, usando un metodo stabile: $d(n+b)$ passi.
:::

::: laboratorio ordina
{"vista":"gara","quanti":256,"scelte":[{"nome":"a caso","disposizione":"caso","perno":"caso"},{"nome":"in ordine, perno il primo","disposizione":"ordinata","perno":"primo"},{"nome":"in ordine, perno a caso","disposizione":"ordinata","perno":"caso"},{"nome":"molti valori uguali","disposizione":"ripetuta","perno":"caso"}]}
---
Quale metodo cambia di più da una disposizione all'altra? Quale è insensibile a tutto? Perché l'ordinamento per conteggio ha zero confronti?
:::

::: approfondimento Tony Hoare e l'ordinamento rapido
Nel $1959$ Tony Hoare, venticinquenne, era a Mosca per studiare la traduzione automatica dal russo. Il dizionario stava su un nastro magnetico, in ordine alfabetico: prima di cercare le parole di una frase conveniva metterle in ordine, per leggere il nastro una volta sola. Pensò all'inserimento, lo trovò lento, e inventò la divisione attorno a un perno. Tornato in Inghilterra gli chiesero di programmare un altro metodo, già noto. Disse di conoscerne uno più veloce, e il suo capo scommise sei pence che si sbagliava. Hoare vinse. Mancava però un modo chiaro di scriverlo, finché un corso sul nuovo linguaggio Algol gli fece scoprire che una procedura può chiamare sé stessa: pubblicò l'algoritmo in poche righe nel $1961$. È lo stesso Hoare delle triple sui programmi corretti.
:::

## Le dimostrazioni {#dimostrazione}

**La probabilità di un confronto.** Siano $z_1<z_2<\dots<z_n$ gli elementi in ordine. Considera $z_i,z_{i+1},\dots,z_j$. Finché il perno è fuori da questo gruppo, il gruppo resta tutto dalla stessa parte. Il primo perno scelto **dentro** il gruppo decide: se è $z_i$ o $z_j$, i due vengono confrontati; se è uno in mezzo finiscono in tratti diversi e non si incontrano più. I candidati sono $j-i+1$, ugualmente probabili, e quelli favorevoli due. $\square$

**La somma.** Le coppie a distanza $\delta=j-i$ sono $n-\delta$, quindi

$$C_n=\sum_{\delta=1}^{n-1}(n-\delta)\frac2{\delta+1}=2(n+1)\sum_{\delta=1}^{n-1}\frac1{\delta+1}-2(n-1)=2(n+1)(H_n-1)-2(n-1),$$

dove si è scritto $n-\delta=(n+1)-(\delta+1)$. Riordinando, $C_n=2(n+1)H_n-4n$. $\square$

**Le cifre, dalla meno importante.** Invariante: dopo $t$ passate la fila è in ordine rispetto alle ultime $t$ cifre. La passata seguente ordina per la cifra $t+1$; a parità di quella, la stabilità conserva l'ordine precedente, che è quello delle ultime $t$. $\square$

## Esempi svolti {#esempi}

::: esempio Selezione della mediana di nove numeri
Trova il quinto in grandezza fra $7,2,9,4,1,8,3,6,5$ prendendo sempre il primo come perno.

**Perno $7$.** Minori: $2,4,1,3,6,5$, sei. Il $7$ è settimo: si cerca il quinto fra i minori. Otto confronti.

**Perno $2$.** Minore: $1$. Il $2$ è secondo: si cerca il terzo fra $4,3,6,5$. Cinque confronti.

**Perno $4$.** Minore: $3$; è secondo. Resta il primo fra $6,5$. Tre confronti, poi uno: $5$. In tutto $17$, e $1,3$ sono rimasti dov'erano, senza ordine.
:::

::: esempio Ordinamento di codici postali
Un milione di lettere con codici di cinque cifre. Quanti passi per cifre? Quanti confronti con un metodo a confronti?

**Una cifra alla volta.** $b=10$, $d=5$: cinque passate da un milione, circa $5\cdot10^6$ passi.

**Tutto insieme.** $b=10^5$, $d=1$: $1{,}1\cdot10^6$ passi e centomila contatori.

**A confronti.** Almeno $\log_2(10^6!)\approx18{,}5\cdot10^6$. Il limite è rispettato: chi conta usa il **valore** della chiave come indirizzo, una mossa che i confronti ignorano.
:::

Il programma misura i confronti dell'ordinamento rapido e della ricerca della mediana, li mette accanto alle formule, e ordina per cifre duecentomila numeri.

```python Il caso aiuta
import random

def spezza(v, x):
    return [a for a in v if a < x], [a for a in v if a > x]

def rapido(v, scegli):
    """I confronti per ordinare valori diversi."""
    conto, pila = 0, [v]
    while pila:
        v = pila.pop()
        if len(v) > 1:
            conto += len(v) - 1
            pila += spezza(v, scegli(v))
    return conto

def k_esimo(v, k):
    conto = 0
    while True:
        x = random.choice(v)
        a, b = spezza(v, x)
        conto += len(v) - 1
        if k == len(a):
            return x, conto
        v, k = (a, k) if k < len(a) else (b, k - len(a) - 1)

random.seed(1961)
n = 3000
fila, caso = list(range(n)), random.sample(range(n), n)
primo = lambda v: v[0]
formula = 2 * (n + 1) * sum(1 / k for k in range(1, n + 1)) - 4 * n
print("a caso:", rapido(caso, primo), " in ordine:", rapido(fila, primo))
prove = [rapido(fila, random.choice) for _ in range(100)]
print("in ordine, perno a caso:", sum(prove) // 100, " formula:", round(formula))
prove = [k_esimo(caso, n // 2) for _ in range(300)]
print("mediana:", prove[0][0], " confronti su n:", round(sum(c for _, c in prove) / 300 / n, 2))

v = [random.randrange(10**6) for _ in range(200_000)]
w = v[:]
for cifra in range(3):
    secchi = [[] for _ in range(100)]
    for x in w:
        secchi[x // 100**cifra % 100].append(x)
    w = [x for s in secchi for x in s]
print("per cifre:", w == sorted(v))
>>> uscita
a caso: 39838  in ordine: 4498500
in ordine, perno a caso: 39343  formula: 39520
mediana: 1500  confronti su n: 3.39
per cifre: True
```

Con il primo come perno una fila ordinata costa cento volte una fila a caso. Con un perno casuale la differenza sparisce, e la mediana richiede poco più di tre confronti per elemento.

## Gli errori tipici {#errori}

::: errore Partizione con valori uguali
Se tutti gli elementi sono uguali e la partizione li manda tutti da una parte, il costo è quadratico. Si divide in **tre**: minori, uguali, maggiori. Gli uguali sono già a posto.
:::

::: errore Ordine delle cifre invertito
Partendo dalla prima cifra e continuando con passate su tutta la fila, la seconda passata disfa il lavoro della prima. Si parte dalla meno importante, con un metodo stabile.
:::

::: errore Conteggio su un intervallo troppo ampio
Il conteggio ha un termine $b$. Per ordinare dieci numeri fra $0$ e un miliardo servirebbero un miliardo di contatori. Conviene quando $b$ è al più dell'ordine di $n$.
:::

## Esercizi {#esercizi}

::: esercizio Traccia di una partizione [base]
Dividi $6,2,8,5,9,1$ attorno a $6$. Quanti confronti? A che posto finisce il $6$? Quali coppie non saranno mai più confrontate?
>>> soluzione
**I gruppi.** Minori $2,5,1$; maggiori $8,9$. Cinque confronti. Il $6$ è al quarto posto.
---
**Le coppie.** Ogni minore con ogni maggiore: $3\cdot2=6$ coppie, più tutte quelle con il $6$, già confrontate.
:::

::: esercizio Ordinamento per conteggio passo per passo [base]
Ordina $2,0,2,1,0,2,1$ per conteggio. Scrivi i conti, il posto in cui comincia ogni gruppo, e il risultato.
>>> soluzione
**I conti.** Due zeri, due uno, tre due.
---
**Gli inizi.** $0$, $2$, $4$: ogni inizio è la somma dei conti precedenti. Risultato $0,0,1,1,2,2,2$, con $7+3$ passi.
:::

::: esercizio Ordinamento per cifre in tre passate [medio]
Ordina per cifre $329,457,657,839,436,720,355$, partendo dalle unità. Scrivi la fila dopo ogni passata. In quale punto la stabilità è decisiva?
>>> soluzione
**Unità.** $720,355,436,457,657,329,839$.
---
**Decine.** $720,329,436,839,355,457,657$.
---
**Centinaia.** $329,355,436,457,657,720,839$. $329$ e $355$ hanno la stessa cifra delle centinaia: restano nell'ordine delle decine perché l'ultima passata è stabile.
:::

::: esercizio Partizioni sbilanciate in rapporto costante [medio]
Se ogni partizione divide sempre nel rapporto $\tfrac1{10}$ e $\tfrac9{10}$, quanti piani ha l'albero delle divisioni, circa, per $n=10^6$? Quanti confronti in tutto, al più? Che cosa dice sulla necessità di scegliere bene il perno?
>>> soluzione
**I piani.** Il ramo più lungo ha $n(\tfrac9{10})^p=1$: $p=\tfrac{\ln10^6}{\ln(10/9)}\approx131$.
---
**I confronti.** Ogni piano ne costa al più $n$: meno di $131\cdot10^6$, circa $6{,}6\,n\log_2n$.
---
**Che cosa dice.** Anche divisioni molto squilibrate danno un numero di piani proporzionale al logaritmo. Per rovinare tutto servono perni pessimi **quasi sempre**, e il caso lo rende improbabile.
:::

::: esercizio Tempo atteso della selezione casuale [avanzato]
Chiama **buono** un perno che lascia in ogni tratto al più $\tfrac34$ degli elementi. Con che probabilità un perno a caso è buono? Dimostra che la ricerca del $k$-esimo fa in media al più $8n$ confronti.
>>> soluzione
**La probabilità.** È buono chi sta nella metà centrale in grandezza: circa $\tfrac12$, e mai meno, contando bene gli estremi.
---
**Le fasi.** La fase $j$ dura finché gli elementi rimasti sono fra $(\tfrac34)^{j+1}n$ e $(\tfrac34)^jn$. Un perno buono la chiude. In attesa di un evento di probabilità almeno $\tfrac12$ si fanno in media al più $2$ tentativi.
---
**La somma.** Ogni tentativo della fase $j$ costa meno di $(\tfrac34)^jn$ confronti. In media $\sum_j2(\tfrac34)^jn=2n\cdot\tfrac1{1-3/4}=8n$. Un conto più fine dà $3{,}39\,n$ per la mediana, e il programma lo conferma. $\square$
:::

## Hai capito? {#domande}

::: domanda Garanzia fornita da una partizione
Dopo la prima partizione, che cosa è certo?
(x) Il perno è al suo posto definitivo. | A sinistra ci sono esattamente gli elementi minori.
( ) I due tratti sono ordinati. | Al loro interno l'ordine è qualunque.
( ) I due tratti hanno la stessa lunghezza. | Dipende dal perno scelto.
:::

::: domanda Vantaggio della scelta casuale del perno
Scegliendo il perno a caso, che cosa si ottiene?
(x) Il costo medio è lo stesso per ogni fila di partenza. | La sfortuna dipende dai lanci, e i dati non possono provocarla.
( ) I confronti scendono sotto $\log_2n!$. | Quel limite vale anche per la media.
( ) Il caso peggiore diventa impossibile. | Resta possibile, con probabilità trascurabile.
:::

::: domanda Dati adatti all'ordinamento per conteggio
Quale elenco conviene ordinare per conteggio?
(x) Le età di dieci milioni di persone. | Poco più di cento valori possibili.
( ) Cento numeri di telefono. | I valori possibili sono miliardi.
( ) Mille misure con molte cifre decimali. | Le chiavi vanno prima ridotte a pochi interi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una partizione mette il perno al suo posto e separa due problemi indipendenti.
- Con un perno a caso l'ordinamento rapido fa in media $1{,}39\,n\log_2n$ confronti, su ogni fila.
- Per il $k$-esimo si segue un tratto solo, e il tempo medio è lineare.
- Con chiavi piccole si conta, senza confronti.
:::

**Prima di questa lezione**: [Limite inferiore dei confronti](unit:ordinamento-e-ricerca-2), [Varianza e principali leggi discrete](unit:variabili-discrete-2). Lo stesso conto compare negli alberi a caso di [Alberi di ricerca bilanciati](unit:strutture-dati-3).

**Dopo questa lezione**: [Motori di ricerca e indice inverso](unit:ordinamento-e-ricerca-4).

**Per approfondire**: C. A. R. Hoare, *Quicksort*, 1962; R. Sedgewick e K. Wayne, *Algorithms*, le sezioni sull'ordinamento rapido e sulle cifre.

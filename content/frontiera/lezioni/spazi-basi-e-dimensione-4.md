---
unit: spazi-basi-e-dimensione-4
titolo: Polinomi, segnali e codici
sottotitolo: La stessa idea di base per curve, suoni e messaggi che si correggono da soli
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Correzione degli errori di trasmissione
Una sonda lontana invia una fotografia come una lunga fila di $0$ e di $1$. Lungo la strada qualche cifra si rovescia. La sonda non può ripetere, eppure a terra l'immagine arriva perfetta. Lo stesso accade a un disco con un graffio e a un codice a quadretti con un angolo strappato. Come si può correggere un errore senza conoscere l'originale?
:::

Il trucco consiste nell'usare soltanto una piccola parte delle parole possibili. Le parole ammesse formano un sottospazio, scelto in modo che siano lontane fra loro. Una parola rovinata cade fuori dal sottospazio, e di solito vicino a un solo elemento: quello è l'originale. La nozione di base decide quante informazioni si trasmettono e con quanta ridondanza.

## L'idea in parole {#idea}

::: idea Scegliere la base che semplifica la domanda
Le coordinate cambiano con la base, e ogni base rende facile una domanda diversa. Per un polinomio, i coefficienti rispondono bene alle derivate, i valori in alcuni punti rispondono bene alle misure. Per un suono, l'elenco dei campioni dice com'è l'onda istante per istante, l'elenco delle frequenze dice quali note contiene. L'oggetto resta lo stesso.
:::

Un indirizzo funziona allo stesso modo: via e numero civico servono al postino, latitudine e longitudine al pilota. Nessuno dei due è più vero dell'altro, e chi sa tradurre usa ogni volta il più adatto.

L'analogia ha due limiti.

- Fra indirizzo e coordinate geografiche serve una mappa da consultare. Fra due basi la traduzione è un prodotto di matrici, uguale per tutti i vettori.
- Gli indirizzi non si sommano. Le coordinate sì: la somma di due suoni ha per coordinate la somma delle coordinate.

## L'esperimento guidato {#esperimento}

::: previsione Capacità delle cifre di controllo
Un messaggio di quattro cifre binarie viene allungato a sette, aggiungendo tre cifre di controllo. Quante parole di sette cifre sono ammesse, su $128$ possibili?
( ) $7$, una per posizione.
(x) $16$, una per ogni messaggio.
( ) $64$, la metà.
( ) $125$, perché tre cifre sono occupate.
>>> esito
Le quattro cifre del messaggio si scelgono liberamente, in $2^4=16$ modi, e le altre tre ne seguono. Le parole ammesse formano uno spazio di dimensione $4$ dentro uno di dimensione $7$. Le $112$ parole restanti sono altrettanti segnali di allarme.
:::

::: laboratorio gauss
{"matrice":[[1,0,0,2],[1,1,1,3],[1,2,4,8]],"termini":true}
---
Una curva $y=a+bx+cx^2$ deve valere $2$, $3$, $8$ per $x=0,1,2$. Ogni riga è una misura. Riduci e leggi i tre coefficienti: stai passando dalla base dei valori a quella delle potenze.
:::

Risulta $a=2$, $b=-1$, $c=2$, cioè $y=2-x+2x^2$: infatti $2-1+2=3$ e $2-2+8=8$. Tre valori hanno individuato la parabola quanto tre coefficienti. Aggiungendo una quarta misura la parabola si può **controllare**: se per $x=3$ si legge $17$ tutto torna, perché $2-3+18=17$; se si legge $15$, una delle quattro misure è sbagliata. La ridondanza che scopre gli errori nasce da qui: più valori di quanti la dimensione richieda.

## Il formalismo {#formalismo}

**Polinomi e valori.** Dati $n+1$ punti $x_0,\dots,x_n$ diversi fra loro, i **polinomi di Lagrange** sono

$$\ell_i(x)=\prod_{j\neq i}\frac{x-x_j}{x_i-x_j},\qquad \ell_i(x_i)=1,\quad \ell_i(x_j)=0\ \text{per}\ j\neq i.$$

::: legge Base di Lagrange
I polinomi $\ell_0,\dots,\ell_n$ sono una base di $\mathcal P_n$, e le coordinate di un polinomio $p$ rispetto a essa sono i suoi valori: $p(x)=p(x_0)\ell_0(x)+\dots+p(x_n)\ell_n(x)$.
:::

Per ogni gruppo di $n+1$ punti con ascisse diverse esiste quindi un solo polinomio di grado al massimo $n$ che li attraversa.

**Parole di bit.** Con i soli numeri $0$ e $1$ e la regola $1+1=0$, le parole di $n$ bit formano uno spazio vettoriale $\mathbb{F}_2^n$ di dimensione $n$. La somma confronta due parole posizione per posizione, e dà $1$ dove differiscono.

::: definizione Codice lineare
Un **codice lineare** è un sottospazio $C$ di $\mathbb{F}_2^n$. La sua dimensione $k$ è il numero di bit di informazione. La **distanza** del codice è il minimo numero di posizioni in cui differiscono due parole diverse di $C$. Una **matrice di controllo** $H$ è una matrice con $C=\operatorname{Ker}H$.
:::

Nel **codice di Hamming** $(7,4)$ la colonna $j$ di $H$ è il numero $j$ scritto in base due.

::: lettura La sindrome indica il colpevole
{"w":440,"h":212,"items":[{"t":"text","p":[20,40],"s":"posizione","size":13,"c":"muted","a":"start"},{"t":"text","p":[20,79],"s":"ricevuta","size":14,"c":"force2","a":"start","parte":"r"},{"t":"text","p":[20,134],"s":"colonne di H","size":13,"c":"muted","a":"start"},{"t":"text","p":[128,40],"s":"1","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[111,56,34,34],"r":8,"c":"muted","parte":"r"},{"t":"text","p":[128,80],"s":"0","size":20,"c":"muted","parte":"r"},{"t":"text","p":[128,118],"s":"0","size":17,"c":"muted"},{"t":"text","p":[128,140],"s":"0","size":17,"c":"muted"},{"t":"text","p":[128,162],"s":"1","size":17,"c":"muted"},{"t":"text","p":[174,40],"s":"2","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[157,56,34,34],"r":8,"c":"force2","parte":"r"},{"t":"text","p":[174,80],"s":"1","size":20,"c":"force2","parte":"r"},{"t":"text","p":[174,118],"s":"0","size":17,"c":"ax"},{"t":"text","p":[174,140],"s":"1","size":17,"c":"ax"},{"t":"text","p":[174,162],"s":"0","size":17,"c":"ax"},{"t":"line","p":[160,168,188,168],"c":"accent","w":2.4,"parte":"s"},{"t":"text","p":[220,40],"s":"3","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[203,56,34,34],"r":8,"c":"force2","parte":"r"},{"t":"text","p":[220,80],"s":"1","size":20,"c":"force2","parte":"r"},{"t":"text","p":[220,118],"s":"0","size":17,"c":"ax"},{"t":"text","p":[220,140],"s":"1","size":17,"c":"ax"},{"t":"text","p":[220,162],"s":"1","size":17,"c":"ax"},{"t":"line","p":[206,168,234,168],"c":"accent","w":2.4,"parte":"s"},{"t":"text","p":[266,40],"s":"4","size":14,"c":"force3","parte":"c"},{"t":"rect","vuoto":true,"p":[249,56,34,34],"r":8,"c":"muted","parte":"r"},{"t":"text","p":[266,80],"s":"0","size":20,"c":"muted","parte":"r"},{"t":"text","p":[266,118],"s":"1","size":17,"c":"force3","parte":"c"},{"t":"text","p":[266,140],"s":"0","size":17,"c":"force3","parte":"c"},{"t":"text","p":[266,162],"s":"0","size":17,"c":"force3","parte":"c"},{"t":"text","p":[312,40],"s":"5","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[295,56,34,34],"r":8,"c":"force","parte":"r"},{"t":"text","p":[312,80],"s":"1","size":20,"c":"force","parte":"r"},{"t":"text","p":[312,118],"s":"1","size":17,"c":"ax"},{"t":"text","p":[312,140],"s":"0","size":17,"c":"ax"},{"t":"text","p":[312,162],"s":"1","size":17,"c":"ax"},{"t":"line","p":[298,168,326,168],"c":"accent","w":2.4,"parte":"s"},{"t":"text","p":[358,40],"s":"6","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[341,56,34,34],"r":8,"c":"force2","parte":"r"},{"t":"text","p":[358,80],"s":"1","size":20,"c":"force2","parte":"r"},{"t":"text","p":[358,118],"s":"1","size":17,"c":"ax"},{"t":"text","p":[358,140],"s":"1","size":17,"c":"ax"},{"t":"text","p":[358,162],"s":"0","size":17,"c":"ax"},{"t":"line","p":[344,168,372,168],"c":"accent","w":2.4,"parte":"s"},{"t":"text","p":[404,40],"s":"7","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[387,56,34,34],"r":8,"c":"force2","parte":"r"},{"t":"text","p":[404,80],"s":"1","size":20,"c":"force2","parte":"r"},{"t":"text","p":[404,118],"s":"1","size":17,"c":"ax"},{"t":"text","p":[404,140],"s":"1","size":17,"c":"ax"},{"t":"text","p":[404,162],"s":"1","size":17,"c":"ax"},{"t":"line","p":[390,168,418,168],"c":"accent","w":2.4,"parte":"s"},{"t":"text","p":[232,196],"s":"somma delle colonne sottolineate:  1 0 1  = 5","size":16,"c":"accent","parte":"s"}]}
---
$$H=\begin{pmatrix}0&0&0&\parte{c}{1}&1&1&1\\0&1&1&\parte{c}{0}&0&1&1\\1&0&1&\parte{c}{0}&1&0&1\end{pmatrix},\qquad \parte{s}{\vect{s}}=H\,\parte{r}{\vect{r}}$$

[r] $\vect{r}$ : la parola ricevuta: sette bit, forse uno sbagliato
[s] $\vect{s}$ : la **sindrome**: tre bit, tutti nulli se la parola è ammessa
[c] $4=100_2$ : la quarta colonna: se si rovescia il quarto bit, la sindrome è $100$, cioè $4$
:::

::: legge Distanza e capacità di correzione
Un codice con distanza $d$ riconosce fino a $d-1$ errori e ne corregge fino a $\lfloor (d-1)/2\rfloor$. Il codice di Hamming $(7,4)$ ha distanza $3$: corregge un errore qualsiasi.
:::

| Spazio | Base comoda per… | Altra base comoda per… |
|---|---|---|
| $\mathcal P_n$ | derivare: $1,x,\dots,x^n$ | misurare: $\ell_0,\dots,\ell_n$ |
| segnali di $n$ campioni | vedere l'onda: un campione alla volta | sentire le note: onde di frequenza diversa |
| $\mathbb{F}_2^n$ | leggere i bit: $\vect{e}_1,\dots,\vect{e}_n$ | codificare: una base di $C$, completata |

::: approfondimento Condivisione di un segreto
La base dei valori permette un gioco utile. Un segreto numerico $s$ diventa il termine noto di un polinomio di grado $2$ con gli altri coefficienti scelti a caso, e a cinque persone si consegna un valore ciascuna: $p(1),p(2),\dots,p(5)$. Tre persone qualsiasi hanno abbastanza coordinate per ricostruire $p$, e quindi $s=p(0)$. Due sole restano nell'incertezza completa: per ogni ipotesi su $s$ esiste una parabola che attraversa i loro due punti. È lo schema di Shamir, del 1979, e in pratica lo si usa con i resti di una divisione, perché ogni valore sia davvero equiprobabile.
:::

## Le dimostrazioni {#dimostrazione}

**I polinomi di Lagrange sono una base.** Sono $n+1$, quanti la dimensione di $\mathcal P_n$: basta l'indipendenza. Se $c_0\ell_0(x)+\dots+c_n\ell_n(x)=0$ per ogni $x$, si sostituisce $x=x_i$: tutti i termini si annullano tranne l'$i$-esimo, e resta $c_i=0$. Se ora $p=c_0\ell_0+\dots+c_n\ell_n$, la stessa sostituzione dà $p(x_i)=c_i$. $\square$

**La distanza del codice di Hamming è $3$.** La somma di due parole di $C$ sta in $C$, e ha un $1$ dove le due differiscono. La distanza è quindi il minimo numero di $1$ in una parola non nulla di $C$. Una parola con un solo $1$ in posizione $j$ avrebbe $H\vect{r}$ uguale alla colonna $j$, che è diversa da zero. Una con due $1$, in posizioni $i$ e $j$, darebbe la somma delle colonne $i$ e $j$, diversa da zero perché le colonne sono tutte differenti. Con tre $1$ è possibile: le colonne $1$, $2$, $3$ sono $001$, $010$, $011$, e la loro somma è nulla. $\square$

**La correzione di un errore.** Se si trasmette $\vect{c}\in C$ e si rovescia il bit $j$, si riceve $\vect{r}=\vect{c}+\vect{e}_j$. Allora $H\vect{r}=H\vect{c}+H\vect{e}_j=H\vect{e}_j$, la colonna $j$: letta in base due, è proprio il numero $j$. $\square$

## Esempi svolti {#esempi}

::: esempio Interpolazione di Lagrange
Scrivere il polinomio che vale $2$, $3$, $8$ in $x=0,1,2$ senza risolvere sistemi.

**La base.** $\ell_0=\tfrac{(x-1)(x-2)}{2}$, $\ell_1=-x(x-2)$, $\ell_2=\tfrac{x(x-1)}{2}$.

**La combinazione.** $2\ell_0+3\ell_1+8\ell_2=(x^2-3x+2)-(3x^2-6x)+(4x^2-4x)=2x^2-x+2$.

**La lettura.** È la stessa parabola trovata nel laboratorio. Lì si risolveva un sistema, qui i valori sono già le coordinate, e il lavoro sta nel costruire la base.
:::

::: esempio Decodifica con la sindrome
Si riceve $\vect{r}=0110111$. C'è un errore? Dove?

**La sindrome.** Gli $1$ stanno nelle posizioni $2,3,5,6,7$. Si sommano le colonne corrispondenti: $010+011+101+110+111$. Per la prima cifra $0+0+1+1+1=1$; per la seconda $1+1+0+1+1=0$; per la terza $0+1+1+0+1=1$.

**Il colpevole.** $\vect{s}=101$, cioè $5$. Si rovescia il quinto bit: $0110011$.

**Il controllo.** Ora gli $1$ stanno in $2,3,6,7$: $010+011+110+111=000$. La parola è ammessa.
:::

::: esempio Scomposizione di un segnale di quattro campioni
Quattro campioni di un segnale: $(5,1,5,1)$. Le onde $\vect{w}_0=(1,1,1,1)$ e $\vect{w}_2=(1,-1,1,-1)$ sono la nota costante e la più rapida possibile. Come si scrive il segnale?

**Le coordinate.** $a+b=5$ e $a-b=1$: $a=3$, $b=2$. Quindi $(5,1,5,1)=3\vect{w}_0+2\vect{w}_2$.

**Il guadagno.** Quattro numeri sono diventati due, e il loro significato è chiaro: un livello medio di $3$ e un'oscillazione di ampiezza $2$. I formati che comprimono musica e immagini cercano basi in cui la maggior parte delle coordinate sia quasi nulla.
:::

```python Un codice che si corregge da solo
from itertools import product

def sindrome(r):
    s = 0
    for posizione, bit in enumerate(r, 1):
        if bit:
            s ^= posizione          # somma bit per bit delle colonne di H
    return s

codice = [w for w in product((0, 1), repeat=7) if sindrome(w) == 0]
distanza = min(sum(a != b for a, b in zip(u, v)) for u in codice for v in codice if u != v)
print(len(codice), distanza)

corrette = 0
for w in codice:
    for j in range(7):                      # si rovescia un bit alla volta
        r = list(w)
        r[j] ^= 1
        r[sindrome(r) - 1] ^= 1
        corrette += tuple(r) == w
print(corrette, "su", 7 * len(codice))
>>> uscita
16 3
112 su 112
```

## Gli errori tipici {#errori}

::: errore Estrapolazione di un polinomio interpolante
Un polinomio passa sempre per $n+1$ punti, e fra un punto e l'altro può oscillare moltissimo, soprattutto quando il grado è alto. Attraversare i dati è un'altra cosa rispetto a descrivere il fenomeno che li ha prodotti.
:::

::: errore Errori oltre la capacità del codice
Con due bit rovesciati la sindrome del codice di Hamming indica un terzo bit, innocente, e la correzione peggiora la parola. Per questo si aggiunge spesso un bit di parità, che distingue un errore da due.
:::

::: errore Aritmetica ordinaria applicata ai bit
In $\mathbb{F}_2$ si ha $1+1=0$, quindi ogni parola è l'opposto di se stessa, e sottrarre equivale a sommare. Due vettori diversi e non nulli sono sempre indipendenti, perché gli unici multipli di $\vect{v}$ sono $\vect{0}$ e $\vect{v}$.
:::

## Esercizi {#esercizi}

::: esercizio Retta con i polinomi di Lagrange [base]
Scrivi con i polinomi di Lagrange la retta per $(1,4)$ e $(3,10)$.
>>> soluzione
**La base.** $\ell_0=\tfrac{x-3}{1-3}=\tfrac{3-x}{2}$ e $\ell_1=\tfrac{x-1}{2}$.
---
**La combinazione.** $4\ell_0+10\ell_1=6-2x+5x-5=3x+1$.
:::

::: esercizio Correzione di una parola ricevuta [base]
Con il codice di Hamming $(7,4)$ si riceve $1010101$. È ammessa? E $1010100$?
>>> soluzione
**La prima.** Gli $1$ stanno in $1,3,5,7$: $001+011+101+111=000$. È ammessa.
---
**La seconda.** Posizioni $1,3,5$: $001+011+101=111$, cioè $7$. L'errore è nell'ultimo bit, e correggendolo si torna alla prima parola.
:::

::: esercizio Scomposizione di un segnale di tre campioni [medio]
Scrivi $(4,1,1)$ nella base $(1,1,1)$, $(1,-1,0)$, $(1,1,-2)$.
>>> soluzione
**Il sistema.** $a+b+c=4$, $a-b+c=1$, $a-2c=1$.
---
**Le incognite.** Dalle prime due $2b=3$, quindi $b=\tfrac32$ e $a+c=\tfrac52$. Con la terza $3c=\tfrac32$, cioè $c=\tfrac12$ e $a=2$.
---
**La lettura.** $a=2$ è la media dei tre campioni; gli altri due coefficienti descrivono le differenze.
:::

::: esercizio Codifica nel codice di Hamming [medio]
Nel codice di Hamming le posizioni $3,5,6,7$ portano il messaggio e le posizioni $1,2,4$ il controllo. Codifica $1011$.
>>> soluzione
**I bit del messaggio.** Posizione $3$: $1$; posizione $5$: $0$; posizione $6$: $1$; posizione $7$: $1$.
---
**La somma delle colonne.** $011+110+111=010$.
---
**I bit di controllo.** Servono colonne che la riportino a zero: $010$ è la colonna $2$. Quindi il bit $2$ vale $1$, i bit $1$ e $4$ valgono $0$.
---
**La parola.** $0110011$, la stessa dell'esempio.
:::

::: esercizio Perfezione del codice di Hamming [avanzato]
Mostra che ogni parola di sette bit è ammessa oppure dista esattamente uno da una sola parola ammessa.
>>> soluzione
**Le sfere.** A ogni parola ammessa associamo se stessa e le sette parole che ne differiscono in un bit: otto in tutto.
---
**Sono separate.** Se una parola stesse in due sfere, i due centri disterebbero al massimo $2$, contro la distanza $3$.
---
**Riempiono tutto.** $16\cdot 8=128=2^7$: le sfere coprono ogni parola, senza sovrapporsi. Un codice così si chiama **perfetto**.
:::

## Hai capito? {#domande}

::: domanda Coordinate e verifica di un modello lineare
Si misura in quattro punti una grandezza che dovrebbe essere descritta da una retta. Quante delle misure sono superflue, se tutte sono esatte?
( ) Nessuna, perché ogni misura aggiunge informazione. | Due valori individuano già la retta; gli altri si possono prevedere.
( ) Tre. | Con un solo valore la pendenza resta sconosciuta.
(x) Due, e servono a controllare. | $\mathcal P_1$ ha dimensione $2$. Le misure in più scoprono un errore.
:::

::: domanda Interpretazione di una sindrome nulla
La sindrome di una parola ricevuta è $000$. Che cosa si può concludere?
( ) Che durante il viaggio nessun bit è cambiato. | Tre errori nelle posizioni $1,2,3$ hanno sindrome nulla e passano inosservati.
(x) Che la parola appartiene al codice. | La sindrome controlla l'appartenenza al sottospazio, e con pochi errori la conclusione «è quella giusta» è molto probabile.
( ) Che la parola è $0000000$. | Tutte le $16$ parole ammesse hanno sindrome nulla.
:::

::: domanda Scelta della base per un segnale
Un segnale è la somma di due note pure. In quale base ha meno coordinate diverse da zero?
( ) Nella base dei campioni. | Un'onda è diversa da zero in quasi tutti gli istanti, quindi quasi tutte le coordinate lo sono.
(x) Nella base delle onde di frequenza diversa. | Bastano le coordinate delle due note.
( ) In tutte allo stesso modo, perché la dimensione è la stessa. | La dimensione è uguale per tutte le basi, il numero di coordinate nulle no.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per $n+1$ punti con ascisse diverse passa un solo polinomio di grado al massimo $n$, e i valori sono le sue coordinate.
- Cambiare base significa cambiare domanda: potenze o valori, campioni o frequenze.
- Un codice lineare è un sottospazio; le dimensioni in più sono la ridondanza.
- La sindrome $H\vect{r}$ è nulla sulle parole ammesse, e nel codice di Hamming indica il bit sbagliato.
- Più valori del necessario permettono di scoprire gli errori.
:::

**Prima di questa lezione**: [Costruzione e cambiamento di base](unit:spazi-basi-e-dimensione-3).

**Dopo questa lezione**: [Applicazioni lineari e matrici](unit:applicazioni-lineari-1); [Codice di Steane e stabilizzatori](unit:correzione-degli-errori-3), dove lo stesso codice protegge un qubit.

**Per approfondire**: R. W. Hamming, «Error Detecting and Error Correcting Codes», *Bell System Technical Journal*, 1950; D. MacKay, *Information Theory, Inference, and Learning Algorithms*, il primo capitolo.

---
unit: spazi-basi-e-dimensione-3
titolo: Costruzione e cambiamento di base
sottotitolo: Colonne, righe, soluzioni e matrici di passaggio
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Informazione indipendente di dodici sensori
In una serra dodici sensori registrano ogni ora temperature e umidità. Dopo qualche giorno si sospetta che alcuni siano superflui, perché i loro valori si ricavano da quelli degli altri. Quanti sensori portano informazione nuova? Quali si possono togliere? E come si ricostruiscono i valori di quelli tolti?
:::

Le misure formano una tabella: una colonna per sensore, una riga per ora. Le tre domande chiedono il numero di colonne indipendenti, quali siano, e con quali coefficienti si ottengono le altre. Una sola riduzione a gradini risponde a tutto, a patto di sapere dove guardare: nella matrice ridotta o in quella di partenza, nelle righe o nelle colonne.

## L'idea in parole {#idea}

::: idea Le mosse cambiano le colonne e conservano le loro relazioni
Riducendo una matrice i numeri nelle colonne cambiano, e con essi lo spazio che le colonne generano. Resta uguale una cosa più sottile: se la quinta colonna era la prima più il doppio della terza, lo è ancora dopo ogni mossa. La forma ridotta mostra queste relazioni in chiaro, e basta riportarle sulla matrice di partenza.
:::

È come tradurre un discorso. Le parole cambiano tutte, mentre le frasi che ripetevano un concetto già detto continuano a ripeterlo. Chi cerca le ripetizioni può leggere la traduzione più semplice, e poi cancellare le frasi corrispondenti nell'originale.

L'analogia ha due limiti.

- Una traduzione può perdere sfumature. Le operazioni elementari sono reversibili e conservano le relazioni esattamente.
- In un discorso è chi legge a decidere che cosa ripete che cosa. Qui lo decide l'ordine delle colonne: cambiandolo, cambiano le colonne scelte, e il loro numero resta lo stesso.

## L'esperimento guidato {#esperimento}

::: previsione Base dello spazio delle colonne
Una matrice $A$ ha forma ridotta $\begin{pmatrix}1&2&0&3\\0&0&1&-1\\0&0&0&0\end{pmatrix}$. Quale gruppo è una base dello spazio generato dalle colonne di $A$?
( ) $(1,0,0)$ e $(0,1,0)$, le colonne con i pivot nella forma ridotta.
(x) La prima e la terza colonna di $A$.
( ) Le prime due colonne di $A$.
( ) Tutte e quattro le colonne di $A$.
>>> esito
I pivot stanno nella prima e nella terza colonna, quindi quelle due colonne di $A$ formano la base. Le colonne della forma ridotta hanno l'ultima componente nulla, mentre quelle di $A$ in generale no: generano un altro spazio. Dalla forma ridotta si leggono le relazioni: la seconda colonna è il doppio della prima, la quarta è tre volte la prima meno la terza.
:::

::: laboratorio gauss
{"matrice":[[1,2,1,2],[2,4,3,3],[1,2,2,1]],"termini":false}
---
È la matrice $A$ della previsione. Arriva alla forma ridotta, annota le colonne con i pivot, e verifica sulla matrice di partenza che la quarta colonna sia $3$ volte la prima meno la terza.
:::

Il controllo riesce: $3(1,2,1)-(1,3,2)=(2,3,1)$. Il laboratorio risponde così anche alla domanda della serra. Con quattro sensori al posto di dodici, i due con il pivot vanno tenuti, gli altri due si ricostruiscono: il secondo raddoppiando il primo, il quarto con la formula appena trovata. Se si scambia l'ordine delle colonne i sensori scelti possono cambiare, e sono sempre due.

## Il formalismo {#formalismo}

A una matrice $A$ con $m$ righe e $n$ colonne sono legati tre sottospazi.

::: definizione Spazio colonna, spazio riga, nucleo
Lo **spazio colonna** $\operatorname{Col}A$ è generato dalle colonne e sta in $\mathbb{R}^m$. Lo **spazio riga** $\operatorname{Rig}A$ è generato dalle righe e sta in $\mathbb{R}^n$. Il **nucleo** $\operatorname{Ker}A$ è l'insieme delle soluzioni di $A\vect{x}=\vect{0}$ e sta in $\mathbb{R}^n$.
:::

Sia $E$ la forma ridotta di $A$, con $r$ pivot. Una base di ciascuno si legge così.

| Sottospazio | Una base | Dimensione |
|---|---|---|
| $\operatorname{Col}A$ | le colonne di $A$ (quelle di partenza) nelle posizioni dei pivot | $r$ |
| $\operatorname{Rig}A$ | le righe di $E$ diverse da zero | $r$ |
| $\operatorname{Ker}A$ | una soluzione per ogni incognita libera, posta a $1$ con le altre libere a $0$ | $n-r$ |

::: legge Uguaglianza del rango per righe e per colonne
Per ogni matrice $\dim\operatorname{Col}A=\dim\operatorname{Rig}A=\operatorname{rg}A$, quindi $\operatorname{rg}A=\operatorname{rg}A^{\mathsf T}$.
:::

Il risultato sorprende: in una tabella con un milione di righe e dieci colonne, le righe indipendenti sono al massimo dieci.

Per la serra il risultato ha un significato pratico. Il numero di sensori utili è limitato dal numero di grandezze che cambiano davvero in modo indipendente: se la temperatura e l'umidità dipendono soltanto dal sole, dal vento e dall'irrigazione, il rango si ferma a tre, qualunque sia il numero di sensori installati e di ore registrate.

Una volta trovata una base, può servirne un'altra. Sia $\mathcal B=(\vect{b}_1,\dots,\vect{b}_n)$ una base di $\mathbb{R}^n$ e $P$ la matrice che ha i $\vect{b}_i$ come colonne. Se $\vect{y}$ è la lista delle coordinate di $\vect{x}$ rispetto a $\mathcal B$, allora $\vect{x}=y_1\vect{b}_1+\dots+y_n\vect{b}_n=P\vect{y}$.

::: lettura Il cambiamento di base
{"w":460,"h":184,"items":[{"t":"rect","vuoto":true,"p":[18,54,156,76],"c":"force2","r":10,"parte":"y"},{"t":"text","p":[96,88],"s":"y","size":26,"i":true,"c":"force2","parte":"y"},{"t":"text","p":[96,114],"s":"nuove coordinate","size":13,"c":"muted"},{"t":"rect","vuoto":true,"p":[286,54,156,76],"c":"accent","r":10,"parte":"x"},{"t":"text","p":[364,88],"s":"x","size":26,"i":true,"c":"accent","parte":"x"},{"t":"text","p":[364,114],"s":"coordinate consuete","size":13,"c":"muted"},{"t":"arrow","p":[180,74,280,74],"c":"force","w":3,"parte":"P"},{"t":"text","p":[230,62],"s":"P","size":21,"i":true,"c":"force","parte":"P"},{"t":"arrow","p":[280,112,180,112],"c":"force3","w":3,"parte":"i"},{"t":"text","p":[230,140],"s":"P⁻¹","size":20,"i":true,"c":"force3","parte":"i"},{"t":"text","p":[230,28],"s":"P ha i nuovi vettori in colonna","size":14,"c":"force","parte":"P"},{"t":"text","p":[230,168],"s":"si risolve un sistema","size":14,"c":"force3","parte":"i"}]}
---
$$\parte{x}{\vect{x}}=\parte{P}{P}\,\parte{y}{\vect{y}},\qquad \parte{y}{\vect{y}}=\parte{i}{P^{-1}}\,\parte{x}{\vect{x}}$$

[x] $\vect{x}$ : le coordinate consuete, rispetto a $\vect{e}_1,\dots,\vect{e}_n$
[y] $\vect{y}$ : le coordinate nella nuova base
[P] $P$ : la matrice con i nuovi vettori in colonna: dalle nuove coordinate alle consuete
[i] $P^{-1}$ : la strada inversa: dalle consuete alle nuove
:::

Il verso è il punto in cui ci si confonde più spesso. La matrice $P$ contiene i vettori nuovi, e trasforma però le coordinate nuove in quelle consuete. Per scrivere un vettore noto nella base nuova serve $P^{-1}$, cioè un sistema da risolvere.

::: approfondimento Cambiamento diretto fra due basi
Se $P$ ha in colonna una base $\mathcal B$ e $Q$ una base $\mathcal C$, lo stesso vettore si scrive $\vect{x}=P\vect{y}=Q\vect{z}$. Quindi $\vect{z}=Q^{-1}P\,\vect{y}$: la matrice $Q^{-1}P$ traduce le coordinate da $\mathcal B$ a $\mathcal C$ passando per quelle consuete. Un programma di grafica compie questa traduzione per ogni oggetto e per ogni fotogramma: dalle coordinate dell'oggetto a quelle della scena, e da queste a quelle della telecamera.
:::

## Le dimostrazioni {#dimostrazione}

**Le relazioni fra le colonne si conservano.** Una relazione $x_1\vect{a}_1+\dots+x_n\vect{a}_n=\vect{0}$ fra le colonne di $A$ è una soluzione di $A\vect{x}=\vect{0}$. Le operazioni elementari conservano le soluzioni, quindi $A\vect{x}=\vect{0}$ ed $E\vect{x}=\vect{0}$ hanno le stesse: le colonne di $A$ e quelle di $E$ soddisfano esattamente le stesse relazioni.

In $E$ le colonne con i pivot sono $\vect{e}_1,\dots,\vect{e}_r$, indipendenti, e ogni altra colonna ne è combinazione, perché ha componenti nulle dalla riga $r+1$ in poi. Le stesse affermazioni valgono allora per le colonne corrispondenti di $A$, che formano una base di $\operatorname{Col}A$. $\square$

**Lo spazio riga resta lo stesso.** Ogni operazione elementare sostituisce le righe con loro combinazioni, quindi lo spazio riga può soltanto restringersi. Poiché ogni operazione si annulla con un'altra operazione elementare, può anche soltanto allargarsi: resta uguale. Le righe di $E$ diverse da zero generano perciò $\operatorname{Rig}A$. Sono indipendenti: in una loro combinazione nulla, la componente nella colonna del pivot $i$ è proprio il coefficiente della riga $i$, che deve quindi essere zero. La dimensione è $r$, come per le colonne. $\square$

## Esempi svolti {#esempi}

::: esempio Basi dei tre sottospazi di una matrice
Trovare una base dei tre sottospazi per $A=\begin{pmatrix}1&2&1&2\\2&4&3&3\\1&2&2&1\end{pmatrix}$.

**La forma ridotta.** $E=\begin{pmatrix}1&2&0&3\\0&0&1&-1\\0&0&0&0\end{pmatrix}$, con pivot nelle colonne $1$ e $3$.

**Colonne e righe.** Base di $\operatorname{Col}A$: $(1,2,1)$ e $(1,3,2)$, prese da $A$. Base di $\operatorname{Rig}A$: $(1,2,0,3)$ e $(0,0,1,-1)$, prese da $E$.

**Il nucleo.** Le incognite libere sono $x_2$ e $x_4$. Con $x_2=1,x_4=0$ si ha $(-2,1,0,0)$; con $x_2=0,x_4=1$ si ha $(-3,0,1,1)$.

**Il conto.** $2+2=4$: rango e dimensione del nucleo ricompongono il numero delle colonne.
:::

::: esempio Coordinate in un sistema ruotato
Una fotografia aerea è ruotata rispetto alla mappa. Le direzioni della foto, lette sulla mappa, sono $\vect{b}_1=(3,1)$ e $\vect{b}_2=(-1,3)$. Un pozzo sta sulla mappa in $(7,9)$: dove cercarlo nella foto?

**La matrice.** $P=\begin{pmatrix}3&-1\\1&3\end{pmatrix}$, con determinante $10$ e $P^{-1}=\tfrac1{10}\begin{pmatrix}3&1\\-1&3\end{pmatrix}$.

**Le coordinate.** $\vect{y}=P^{-1}(7,9)=\tfrac1{10}(21+9,\;-7+27)=(3,2)$.

**Il controllo.** $3(3,1)+2(-1,3)=(7,9)$.
:::

::: esempio Completamento a una base
Trovare una base di $\mathbb{R}^3$ che contenga $(1,2,3)$ e $(2,4,7)$.

**Il metodo.** Si affiancano ai due vettori quelli della base consueta e si riduce: $\begin{pmatrix}1&2&1&0&0\\2&4&0&1&0\\3&7&0&0&1\end{pmatrix}$.

**I pivot.** $R_2\leftarrow R_2-2R_1$ dà $(0,0,-2,1,0)$; $R_3\leftarrow R_3-3R_1$ dà $(0,1,-3,0,1)$. Dopo lo scambio i pivot stanno nelle colonne $1$, $2$, $3$.

**La base.** $(1,2,3)$, $(2,4,7)$, $(1,0,0)$. I vettori dati stanno per primi, e così il procedimento li conserva.
:::

::: esempio Equazioni cartesiane di un piano
Il piano generato da $(1,2,1)$ e $(1,3,2)$ si può descrivere con un'equazione? Quando un vettore $(x,y,z)$ gli appartiene?

**La domanda come sistema.** Si affianca un termine noto generico: $\left(\begin{array}{rr|r}1&1&x\\2&3&y\\1&2&z\end{array}\right)$.

**La riduzione.** $R_2\leftarrow R_2-2R_1$ e $R_3\leftarrow R_3-R_1$ danno $(0,1\mid y-2x)$ e $(0,1\mid z-x)$. Sottraendo, l'ultima riga è $(0,0\mid z-x-y+2x)$.

**L'equazione.** Il sistema ha soluzione quando $x-y+z=0$: è l'equazione del piano. Si controlla sui generatori: $1-2+1=0$ e $1-3+2=0$. Un sottospazio ha quindi due descrizioni equivalenti: dall'interno, con i generatori, comoda per produrre elementi; dall'esterno, con le equazioni, comoda per riconoscerli.
:::

```python Sensori indispensabili e sensori ricostruibili
from fractions import Fraction

def ridotta(A):
    A, pivot, r = [[Fraction(x) for x in riga] for riga in A], [], 0
    for c in range(len(A[0])):
        p = next((i for i in range(r, len(A)) if A[i][c]), None)
        if p is None:
            continue
        A[r], A[p] = A[p], A[r]
        A[r] = [x / A[r][c] for x in A[r]]
        for i in range(len(A)):
            if i != r:
                A[i] = [x - A[i][c] * y for x, y in zip(A[i], A[r])]
        pivot.append(c)
        r += 1
        if r == len(A):
            break
    return A, pivot

misure = [[20, 5, 45, 10, 35],      # una riga per ora, una colonna per sensore
          [22, 6, 50, 10, 38],
          [25, 6, 56, 13, 44],
          [21, 7, 49, 7, 35]]
E, pivot = ridotta(misure)
print("indispensabili:", [p + 1 for p in pivot])
for c in range(len(misure[0])):
    if c not in pivot:
        print(c + 1, "=", " + ".join(f"({E[k][c]})·s{p + 1}" for k, p in enumerate(pivot)))
>>> uscita
indispensabili: [1, 2]
3 = (2)·s1 + (1)·s2
4 = (1)·s1 + (-2)·s2
5 = (2)·s1 + (-1)·s2
```

## Gli errori tipici {#errori}

::: errore Colonne della matrice ridotta
Per lo spazio colonna servono le colonne di $A$. Per lo spazio riga vanno bene le righe di $E$. Le operazioni sulle righe conservano lo spazio riga e cambiano lo spazio colonna.
:::

::: errore Matrice di passaggio nel verso sbagliato
Per controllare il verso basta un vettore della base: $\vect{b}_1$ deve avere nuove coordinate $(1,0,\dots,0)$. Infatti $P(1,0,\dots,0)=\vect{b}_1$, quindi $P$ va dalle nuove alle consuete.
:::

::: errore Zeri esatti con dati misurati
Le letture vere contengono errori, e una colonna quasi dipendente risulta indipendente per pochi millesimi. Con dati reali si chiede quante colonne contano davvero, e lo strumento adatto è la decomposizione ai valori singolari.
:::

## Esercizi {#esercizi}

::: esercizio Base di un nucleo [base]
Trova una base del nucleo di $\begin{pmatrix}1&3&-2\\2&6&-4\end{pmatrix}$.
>>> soluzione
**La riduzione.** La seconda riga è il doppio della prima: resta $x+3y-2z=0$.
---
**Le incognite libere.** $y$ e $z$. Con $(1,0)$ si ha $(-3,1,0)$, con $(0,1)$ si ha $(2,0,1)$.
---
**La base.** $(-3,1,0)$ e $(2,0,1)$: il nucleo è un piano.
:::

::: esercizio Coordinate in una base non canonica [base]
Trova le coordinate di $(5,1)$ nella base $\vect{b}_1=(1,1)$, $\vect{b}_2=(1,-1)$.
>>> soluzione
**Il sistema.** $y_1+y_2=5$ e $y_1-y_2=1$.
---
**La soluzione.** $y_1=3$, $y_2=2$. Infatti $3(1,1)+2(1,-1)=(5,1)$.
:::

::: esercizio Uguaglianza di due spazi generati [medio]
I vettori $(1,1,2),(1,2,3)$ e i vettori $(2,3,5),(0,1,1)$ generano lo stesso piano?
>>> soluzione
**L'idea.** Due gruppi generano lo stesso spazio quando, messi in riga, hanno la stessa forma ridotta.
---
**Il primo.** $\begin{pmatrix}1&1&2\\1&2&3\end{pmatrix}\to\begin{pmatrix}1&0&1\\0&1&1\end{pmatrix}$.
---
**Il secondo.** $\begin{pmatrix}2&3&5\\0&1&1\end{pmatrix}\to\begin{pmatrix}2&0&2\\0&1&1\end{pmatrix}\to\begin{pmatrix}1&0&1\\0&1&1\end{pmatrix}$.
---
**La risposta.** Sì: è il piano $z=x+y$.
:::

::: esercizio Passaggio fra due basi non canoniche [medio]
Nella base $\mathcal B=\{(1,1),(1,-1)\}$ un vettore ha coordinate $(2,3)$. Trova le sue coordinate nella base $\mathcal C=\{(1,0),(1,1)\}$.
>>> soluzione
**Alle coordinate consuete.** $2(1,1)+3(1,-1)=(5,-1)$.
---
**Alla nuova base.** $z_1+z_2=5$ e $z_2=-1$, quindi $z_1=6$.
---
**Il controllo.** $6(1,0)-(1,1)=(5,-1)$. Le coordinate cercate sono $(6,-1)$.
:::

::: esercizio Disuguaglianze sul rango di un prodotto [avanzato]
Dimostra che $\operatorname{rg}(BA)\le\operatorname{rg}A$ e $\operatorname{rg}(BA)\le\operatorname{rg}B$. Spiega che cosa significa per una catena di trasmissione.
>>> soluzione
**Con $B$.** Ogni colonna di $BA$ è $B$ applicata a una colonna di $A$, quindi è una combinazione delle colonne di $B$. Allora $\operatorname{Col}(BA)$ sta dentro $\operatorname{Col}B$, e la dimensione è minore o uguale.
---
**Con $A$.** Le righe di $BA$ sono combinazioni delle righe di $A$, quindi $\operatorname{Rig}(BA)$ sta dentro $\operatorname{Rig}A$.
---
**Il senso.** In una catena di elaborazioni lineari il passaggio più stretto fissa il massimo di informazione che arriva in fondo. Ciò che si perde a metà strada è perso anche alla fine.
:::

## Hai capito? {#domande}

::: domanda Dimensioni dei sottospazi dal rango
Una matrice $5\times 8$ ha rango $3$. Che dimensioni hanno nucleo e spazio colonna?
( ) Nucleo $2$, spazio colonna $3$. | Il conto $5-3$ usa le righe; le incognite libere sono le colonne senza pivot.
(x) Nucleo $5$, spazio colonna $3$. | $8-3=5$ incognite libere, e tre colonne con il pivot.
( ) Nucleo $5$, spazio colonna $5$. | Lo spazio colonna sta in $\mathbb{R}^5$, e la sua dimensione è il rango, $3$.
:::

::: domanda Invarianti della riduzione a gradini
Dopo una riduzione a gradini, quale oggetto può essere diverso da quello di partenza?
( ) Il nucleo. | Le operazioni conservano le soluzioni di $A\vect{x}=\vect{0}$.
( ) Lo spazio riga. | Le nuove righe sono combinazioni delle vecchie, e viceversa.
(x) Lo spazio colonna. | Con $A=\begin{pmatrix}1\\1\end{pmatrix}$ si passa dalla retta di $(1,1)$ a quella di $(1,0)$.
:::

::: domanda Significato delle colonne di $P$
La matrice $P$ porta dalle coordinate nella base $\mathcal B$ a quelle consuete. Che cosa contiene la sua seconda colonna?
(x) Il vettore $\vect{b}_2$, scritto nelle coordinate consuete. | $P(0,1,0,\dots,0)=\vect{b}_2$.
( ) Il vettore $\vect{e}_2$, scritto nella base $\mathcal B$. | Questa è la seconda colonna di $P^{-1}$.
( ) Le seconde componenti di tutti i vettori della base. | Quelle stanno nella seconda riga.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una riduzione a gradini dà una base di colonne, righe e nucleo.
- Per le colonne si torna alla matrice di partenza; per le righe si usa quella ridotta.
- Righe e colonne hanno la stessa dimensione, il rango.
- $P$ ha i nuovi vettori in colonna e porta dalle nuove coordinate a quelle consuete.
- Per ottenere le nuove coordinate si risolve $P\vect{y}=\vect{x}$.
:::

**Prima di questa lezione**: [Spazi vettoriali, basi, dimensione](unit:spazi-basi-e-dimensione-2) e [Algoritmo di eliminazione di Gauss](unit:sistemi-lineari-3).

**Dopo questa lezione**: [Polinomi, segnali e codici](unit:spazi-basi-e-dimensione-4).

**Per approfondire**: G. Strang, *Introduction to Linear Algebra*, il capitolo sui quattro sottospazi fondamentali; C. Meyer, *Matrix Analysis and Applied Linear Algebra*.

---
unit: matrici-e-determinanti-4
titolo: Aree, orientamento e cifrario di Hill
sottotitolo: Il determinante al lavoro nella geometria, nella grafica e nella crittografia
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Area di un poligono dalle coordinate
Un campo ha la forma di un poligono irregolare. Un rilevatore satellitare registra le coordinate dei vertici mentre qualcuno ne percorre il bordo. Come si ricava l'area dai soli vertici, senza dividere il campo in triangoli sul posto?
:::

La risposta è una somma di piccoli determinanti, uno per ogni lato. La stessa idea serve a un motore grafico per sapere quale faccia di un oggetto guarda verso l'osservatore, e a un robot per capire se deve girare a destra o a sinistra. In una versione con i resti della divisione il determinante decide anche se un messaggio cifrato si può decifrare.

## L'idea in parole {#idea}

::: idea Aree che si aggiungono e si tolgono
Ogni lato del poligono forma con l'origine un triangolo. Camminando lungo il bordo in senso antiorario, i triangoli percorsi in un verso contano con il segno più, quelli percorsi nel verso opposto con il segno meno. Le parti esterne vengono aggiunte una volta e tolte un'altra, e alla fine resta soltanto l'interno.
:::

È il modo in cui lavora un planimetro, lo strumento con cui gli ingegneri misuravano le aree sulle mappe: una punta percorre il contorno, una rotella avanza e arretra, e lo spostamento netto dà l'area.

L'analogia ha due limiti.

- Il planimetro segue curve qualsiasi. La somma di determinanti vale per poligoni, e una curva va prima sostituita da molti segmenti corti.
- Se il bordo si incrocia, come in un otto, le due parti hanno segni opposti e si compensano: il risultato smette di essere l'area che si vede.

## L'esperimento guidato {#esperimento}

::: previsione Orientamento di un triangolo
Un triangolo ha vertici $A(0,0)$, $B(4,1)$, $C(1,3)$. Il determinante con colonne $B-A$ e $C-A$ vale $11$. Quanto vale quello con colonne $C-A$ e $B-A$, e che cosa dice sul triangolo?
( ) $11$: il triangolo è lo stesso.
(x) $-11$: il triangolo è lo stesso, percorso nel verso opposto.
( ) $\tfrac{1}{11}$: scambiare le colonne dà l'inversa.
( ) $0$: i due contributi si cancellano.
>>> esito
Scambiare due colonne cambia il segno del determinante. Il valore assoluto misura l'area del parallelogramma, doppia di quella del triangolo, che è quindi $\tfrac{11}{2}$. Il segno dice da che parte si gira: positivo in senso antiorario, negativo in senso orario.
:::

::: laboratorio trasformazioni
{"vista":"griglia","matrice":[[4,1],[1,3]],"esempi":false}
---
Le colonne sono i lati $B-A$ e $C-A$. Leggi il determinante, poi scambia le due colonne con i pulsanti e guarda la F: si vede allo specchio, e il segno si inverte.
:::

Prova anche a far scivolare la punta della seconda colonna lungo una direzione parallela alla prima, per esempio passando da $(1,3)$ a $(5,4)$. L'area resta $11$: la base è la stessa e l'altezza anche. È la proprietà usata per calcolare i determinanti con le mosse, vista qui in una figura. Quando invece la seconda colonna attraversa la retta della prima, il segno passa per lo zero, e tre punti allineati danno area nulla. Un controllo sull'allineamento di tre punti è quindi un determinante da confrontare con zero.

## Il formalismo {#formalismo}

::: legge Area di un triangolo e di un poligono
Il triangolo di vertici $P_1,P_2,P_3$ ha area con segno $\tfrac12\det(P_2-P_1,\;P_3-P_1)$. Il poligono semplice di vertici $P_1,\dots,P_n$, con $P_{n+1}=P_1$, ha area con segno

$$S=\frac12\sum_{i=1}^{n}\left(x_iy_{i+1}-x_{i+1}y_i\right),$$

positiva se il bordo è percorso in senso antiorario.
:::

**Semplice** significa che il bordo si chiude senza attraversarsi. La formula è nota come **formula dei lacci**, per il modo incrociato in cui si moltiplicano le coordinate scritte in colonna.

::: lettura I lacci sulle coordinate
{"w":360,"h":200,"items":[{"t":"line","p":[130,40,230,74],"w":2.4,"c":"accent","parte":"p"},{"t":"line","p":[230,40,130,74],"w":2.4,"c":"force3","parte":"m","dash":true},{"t":"line","p":[130,86,230,120],"w":2.4,"c":"accent","parte":"p"},{"t":"line","p":[230,86,130,120],"w":2.4,"c":"force3","parte":"m","dash":true},{"t":"line","p":[130,132,230,166],"w":2.4,"c":"accent","parte":"p"},{"t":"line","p":[230,132,130,166],"w":2.4,"c":"force3","parte":"m","dash":true},{"t":"text","p":[110,40],"s":"x₁","size":20,"i":true,"c":"ax"},{"t":"text","p":[250,40],"s":"y₁","size":20,"i":true,"c":"ax"},{"t":"text","p":[110,86],"s":"x₂","size":20,"i":true,"c":"ax"},{"t":"text","p":[250,86],"s":"y₂","size":20,"i":true,"c":"ax"},{"t":"text","p":[110,132],"s":"x₃","size":20,"i":true,"c":"ax"},{"t":"text","p":[250,132],"s":"y₃","size":20,"i":true,"c":"ax"},{"t":"text","p":[110,178],"s":"x₁","size":20,"i":true,"c":"muted"},{"t":"text","p":[250,178],"s":"y₁","size":20,"i":true,"c":"muted"},{"t":"text","p":[34,58],"s":"+","size":22,"c":"accent","parte":"p"},{"t":"text","p":[326,58],"s":"−","size":22,"c":"force3","parte":"m"}]}
---
$$S=\tfrac12\bigl(\parte{p}{x_1y_2+x_2y_3+x_3y_1}-\parte{m}{(x_2y_1+x_3y_2+x_1y_3)}\bigr)$$

[p] $x_iy_{i+1}$ : i prodotti in discesa verso destra, da sommare
[m] $x_{i+1}y_i$ : i prodotti in discesa verso sinistra, da sottrarre
:::

In tre dimensioni il ruolo dell'area passa al volume. Tre vettori $\vect{u},\vect{v},\vect{w}$ formano un parallelepipedo di volume $|\det(\vect{u},\vect{v},\vect{w})|$, e il tetraedro con gli stessi tre spigoli ha un sesto di quel volume. Il segno distingue le terne orientate come le prime tre dita della mano destra da quelle orientate come la sinistra.

| Domanda | Determinante | Risposta |
|---|---|---|
| Il percorso $P\to Q\to R$ gira a sinistra? | $\det(Q-P,\;R-P)$ | sì se positivo, a destra se negativo |
| Tre punti sono allineati? | lo stesso | sì se vale $0$ |
| Quattro punti sono complanari? | $\det(Q-P,\;R-P,\;S-P)$ | sì se vale $0$ |
| Una trasformazione ribalta le figure? | $\det A$ | sì se negativo |

Anche i messaggi si trasformano con le matrici. Nel **cifrario di Hill**, proposto nel 1929, le lettere diventano numeri da $0$ a $25$, il testo si divide in coppie, e ogni coppia si moltiplica per una matrice segreta $K$. I risultati si riportano fra $0$ e $25$ prendendo il resto della divisione per $26$.

::: legge Invertibilità modulo $26$
La matrice $K$ a elementi interi ha un'inversa modulo $26$ esattamente quando $\det K$ e $26$ sono primi fra loro, cioè quando $\det K$ è dispari e non è multiplo di $13$. In quel caso $K^{-1}\equiv d\begin{pmatrix}k_{22}&-k_{12}\\-k_{21}&k_{11}\end{pmatrix}$, dove $d$ è l'inverso di $\det K$ modulo $26$.
:::

La formula è la stessa dell'inversa $2\times 2$; cambia il significato di «dividere per il determinante», che qui vuol dire moltiplicare per il numero $d$ con $d\cdot\det K\equiv 1$.

::: approfondimento Predicato di orientamento in geometria computazionale
La domanda «si gira a sinistra o a destra?» è il mattone della geometria al calcolatore. Con essa si decide se due segmenti si incrociano, se un punto sta dentro un poligono, quali punti di una nuvola formano il contorno esterno. Ogni risposta costa due moltiplicazioni e qualche sottrazione, senza angoli né radici. Il punto delicato è lo zero: con numeri arrotondati, tre punti quasi allineati possono dare un segno sbagliato, e un programma che si fida ciecamente finisce per costruire un contorno impossibile. Le librerie serie ricalcolano con numeri esatti quando il determinante è troppo piccolo per essere creduto.
:::

## Le dimostrazioni {#dimostrazione}

**La formula dei lacci per il triangolo.** Con $P_1=(x_1,y_1)$ e simili, il determinante con colonne $P_2-P_1$ e $P_3-P_1$ è $(x_2-x_1)(y_3-y_1)-(x_3-x_1)(y_2-y_1)$. Sviluppando, i due termini $x_1y_1$ si cancellano, e resta $x_1y_2-x_2y_1+x_2y_3-x_3y_2+x_3y_1-x_1y_3$, che è la somma dei tre lacci. La metà è l'area con segno. $\square$

**Dal triangolo al poligono.** Indichiamo con $\ell(P,Q)=x_Py_Q-x_Qy_P$ il laccio di un lato; vale $\ell(Q,P)=-\ell(P,Q)$. Ogni poligono semplice si può dividere, con una diagonale interna, in due poligoni con meno vertici. Se la formula vale per i due pezzi, percorsi entrambi in senso antiorario, la si ottiene per l'intero sommando: la diagonale compare due volte, percorsa nei due versi, e i suoi contributi $\ell(P,Q)$ ed $\ell(Q,P)$ si annullano. Si comincia dai triangoli, e l'induzione sul numero dei vertici conclude. $\square$

**La condizione per decifrare.** Se esiste $L$ intera con $LK\equiv I$ modulo $26$, passando ai determinanti $\det L\det K\equiv 1$: quindi $\det K$ ha un inverso modulo $26$, e un numero lo ha soltanto quando è primo con $26$. Viceversa, se $d\det K\equiv 1$, moltiplicando la matrice $d\begin{pmatrix}k_{22}&-k_{12}\\-k_{21}&k_{11}\end{pmatrix}$ per $K$ si trova $d\det K\,I\equiv I$. $\square$

## Esempi svolti {#esempi}

::: esempio Formula dell'area di Gauss
Un campo ha vertici, in decametri e in senso antiorario, $(1,1)$, $(7,2)$, $(8,6)$, $(4,8)$, $(2,5)$. Quanto è grande?

**I lacci.** $1\cdot 2-7\cdot 1=-5$; $7\cdot 6-8\cdot 2=26$; $8\cdot 8-4\cdot 6=40$; $4\cdot 5-2\cdot 8=4$; $2\cdot 1-1\cdot 5=-3$.

**La somma.** $-5+26+40+4-3=62$, quindi $S=31$ decametri quadrati, cioè $3100$ metri quadrati.

**La lettura.** Due lacci sono negativi: corrispondono ai lati che, visti dall'origine, si percorrono in senso orario. Tolgono la zona fra l'origine e il campo, che gli altri tre avevano contato di troppo.
:::

::: esempio Cifratura e decifratura di una coppia
Con la chiave $K=\begin{pmatrix}3&3\\2&5\end{pmatrix}$ si cifra «NO», cioè $(13,14)$ con $\text{A}=0$.

**Cifrare.** $K(13,14)=(39+42,\;26+70)=(81,96)$. I resti modulo $26$ sono $(3,18)$: si trasmette «DS».

**La chiave inversa.** $\det K=9$, primo con $26$. Il suo inverso è $d=3$, perché $27=26+1$. Quindi $K^{-1}\equiv 3\begin{pmatrix}5&-3\\-2&3\end{pmatrix}=\begin{pmatrix}15&-9\\-6&9\end{pmatrix}\equiv\begin{pmatrix}15&17\\20&9\end{pmatrix}$.

**Decifrare.** $K^{-1}(3,18)=(45+306,\;60+162)=(351,222)$, con resti $(13,14)$: di nuovo «NO».
:::

::: esempio Eliminazione delle facce nascoste
Un motore grafico registra i vertici di ogni triangolo in senso antiorario, visti da fuori. Sullo schermo un triangolo appare con vertici $(2,1)$, $(3,5)$, $(6,2)$ in quest'ordine. Va disegnato?

**Il determinante.** I lati sono $(1,4)$ e $(4,1)$: $1\cdot 1-4\cdot 4=-15$.

**La decisione.** Il segno è negativo: sullo schermo il percorso è orario, quindi si sta guardando il triangolo da dietro. Appartiene al lato nascosto dell'oggetto e si può saltare. In un solido chiuso questo controllo risparmia circa metà del lavoro.
:::

```python Area di un poligono e cifrario di Hill
def area(P):
    lacci = (a[0] * b[1] - b[0] * a[1] for a, b in zip(P, P[1:] + P[:1]))
    return sum(lacci) / 2

campo = [(1, 1), (7, 2), (8, 6), (4, 8), (2, 5)]
print(area(campo), area(campo[::-1]))

def hill(testo, K):
    v = [ord(c) - 65 for c in testo]
    uscita = []
    for x, y in zip(v[::2], v[1::2]):
        uscita += [(r[0] * x + r[1] * y) % 26 for r in K]
    return "".join(chr(n + 65) for n in uscita)

def inversa(K):
    (a, b), (c, d) = K
    e = pow(a * d - b * c, -1, 26)          # errore se il determinante non è primo con 26
    return [[e * d % 26, -e * b % 26], [-e * c % 26, e * a % 26]]

K = [[3, 3], [2, 5]]
c = hill("NOTTESERENAX", K)
print(c, hill(c, inversa(K)))
>>> uscita
31.0 -31.0
DSKDOULPZVRL NOTTESERENAX
```

## Gli errori tipici {#errori}

::: errore Ordine errato dei vertici
La formula dei lacci segue il bordo. Scambiando due vertici consecutivi del campo si ottiene un percorso che si incrocia, e il numero che esce non è l'area di alcuna figura riconoscibile.
:::

::: errore Omissione del fattore numerico
Il determinante misura parallelogrammi e parallelepipedi. Un triangolo è la metà del suo parallelogramma, un tetraedro un sesto del suo parallelepipedo.
:::

::: errore Sicurezza attribuita al cifrario di Hill
Chi conosce qualche coppia di testo in chiaro insieme alla sua versione cifrata ricava $K$ risolvendo un sistema lineare. La linearità, che rende comodo il calcolo, qui è il punto debole: i cifrari moderni inseriscono apposta passaggi che lineari non sono.
:::

## Esercizi {#esercizi}

::: esercizio Area e orientamento di un triangolo [base]
Trova l'area del triangolo di vertici $(1,2)$, $(5,3)$, $(3,7)$ e il verso in cui è percorso.
>>> soluzione
**I lati.** Dal primo vertice: $(4,1)$ e $(2,5)$.
---
**Il determinante.** $4\cdot 5-2\cdot 1=18$.
---
**Il risultato.** Area $9$, percorso antiorario.
:::

::: esercizio Condizione di allineamento [base]
Per quale $k$ i punti $(1,1)$, $(4,3)$, $(10,k)$ sono allineati?
>>> soluzione
**Il determinante.** Con colonne $(3,2)$ e $(9,k-1)$: $3(k-1)-18$.
---
**La condizione.** Si annulla quando $k-1=6$, cioè $k=7$. Infatti da un punto all'altro si sale di $2$ ogni $3$.
:::

::: esercizio Volume di un tetraedro dal determinante [medio]
Calcola il volume del tetraedro di vertici $(0,0,0)$, $(2,1,0)$, $(0,3,1)$, $(1,0,4)$.
>>> soluzione
**La matrice.** Gli spigoli dall'origine, in riga: $(2,1,0)$, $(0,3,1)$, $(1,0,4)$.
---
**Il determinante.** Lungo la prima riga: $2(12-0)-1(0-1)+0=25$.
---
**Il volume.** Un sesto: $\tfrac{25}{6}\approx 4{,}17$.
:::

::: esercizio Invertibilità della chiave modulo $26$ [medio]
Quali di queste matrici possono servire da chiave per il cifrario di Hill con $26$ lettere: $\begin{pmatrix}2&1\\3&4\end{pmatrix}$, $\begin{pmatrix}1&2\\3&1\end{pmatrix}$, $\begin{pmatrix}5&2\\1&3\end{pmatrix}$, $\begin{pmatrix}4&2\\3&5\end{pmatrix}$?
>>> soluzione
**I determinanti.** $5$, $-5$, $13$, $14$.
---
**Il controllo.** $5$ e $-5$ sono primi con $26$. $13$ divide $26$, e $14$ è pari.
---
**La conclusione.** Le prime due vanno bene. Con le altre due testi diversi darebbero la stessa cifra, benché come matrici di numeri reali siano entrambe invertibili.
:::

::: esercizio Attacco con testo in chiaro noto [avanzato]
Un messaggio cifrato con Hill manda $(1,0)$ in $(7,2)$ e $(3,1)$ in $(0,11)$, modulo $26$. Trova la chiave e controlla che si possa decifrare.
>>> soluzione
**La prima colonna.** $K(1,0)$ è la prima colonna: $(7,2)$.
---
**La seconda.** $K(0,1)=K(3,1)-3K(1,0)=(0,11)-(21,6)=(-21,5)\equiv(5,5)$.
---
**La chiave.** $K=\begin{pmatrix}7&5\\2&5\end{pmatrix}$, con determinante $35-10=25\equiv-1$.
---
**Il controllo.** $-1$ è primo con $26$ ed è l'inverso di se stesso: la chiave è valida. Due coppie note sono bastate per scoprirla tutta.
:::

## Hai capito? {#domande}

::: domanda Significato di un'area negativa
La formula dei lacci applicata a un poligono semplice dà $-12$. Che cosa significa?
( ) Uno dei vertici è stato letto male. | Il segno dipende dal verso in cui sono elencati i vertici, e un poligono letto bene può darlo negativo.
(x) L'area è $12$ e i vertici sono in senso orario. | Leggendoli al contrario ogni laccio cambia segno e si ottiene $+12$.
( ) L'origine è fuori dal poligono. | La posizione dell'origine è indifferente: i contributi esterni si cancellano comunque.
:::

::: domanda Trasformazione delle aree
Una figura di area $6$ viene trasformata con una matrice di determinante $-\tfrac12$. Che cosa si ottiene?
( ) Una figura di area $5{,}5$. | Il determinante moltiplica le aree, quindi la differenza non c'entra.
( ) Una figura di area $12$, ribaltata. | Dimezzare e raddoppiare sono azioni opposte: qui il fattore è $\tfrac12$.
(x) Una figura di area $3$, ribaltata. | L'area si moltiplica per $\left|-\tfrac12\right|$, e il segno meno indica lo specchio.
:::

::: domanda Invertibilità sui reali e modulo $26$
Una matrice intera ha determinante $2$. Quale affermazione è corretta?
(x) Ha un'inversa con numeri reali e nessuna modulo $26$. | $2$ è diverso da zero, e però ha un divisore in comune con $26$.
( ) Ha un'inversa in entrambi i casi. | Modulo $26$ i multipli di $2$ sono tutti pari, e nessuno è congruo a $1$.
( ) È priva di inversa in entrambi i casi. | Con i numeri reali basta un determinante diverso da zero.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il valore assoluto del determinante misura aree e volumi, il segno l'orientamento.
- L'area di un poligono si ottiene sommando i lacci lungo il bordo e dividendo per due.
- Un determinante nullo riconosce punti allineati e punti complanari.
- Con i resti modulo $26$ l'inversa esiste quando il determinante è primo con $26$.
- Un cifrario lineare si rompe risolvendo un sistema lineare.
:::

**Prima di questa lezione**: [Calcolo di determinanti e inverse](unit:matrici-e-determinanti-3).

**Dopo questa lezione**: [Combinazioni lineari e indipendenza](unit:spazi-basi-e-dimensione-1), sulle direzioni che bastano per raggiungere ogni punto.

**Per approfondire**: L. S. Hill, «Cryptography in an Algebraic Alphabet», *The American Mathematical Monthly*, 1929; J. O'Rourke, *Computational Geometry in C*, il primo capitolo.

---
unit: reti-convoluzionali-1
titolo: Convoluzione discreta
sottotitolo: Nove pesi soltanto, applicati in ogni punto di un'immagine
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Rilevazione dei contorni
In una fotografia riconosci subito il contorno di una tazza. Per il calcolatore la fotografia è una tabella di toni, uno per quadretto. Quali conti, fatti sui toni, dicono dove finisce la tazza e comincia il tavolo?
:::

Un bordo è un posto in cui il tono **cambia** in poco spazio. Per accorgersene basta confrontare un quadretto con i suoi vicini, e ripetere lo stesso confronto dappertutto.

## L'idea in parole {#idea}

::: idea La mascherina
Ritaglia una mascherina di tre quadretti per tre e scrivi un numero in ogni foro. Appoggiala in un angolo dell'immagine, moltiplica ogni tono per il numero del suo foro, somma tutto e annota il risultato. Spostala di un quadretto e ripeti. Alla fine le annotazioni formano un'immagine nuova: è chiara dove la mascherina ha trovato ciò che cercava.
:::

La mascherina si chiama **filtro**, i suoi numeri sono i pesi, l'immagine nuova è una **mappa**.

L'analogia ha due limiti.

- Una mascherina vera lascia passare o blocca. Un filtro ha pesi negativi, e può dire «qui c'è il contrario di ciò che cerco».
- Qui i numeri li scegliamo noi. In una rete si imparano dai dati, insieme a tutto il resto.

## L'esperimento guidato {#esperimento}

::: previsione Risposta di un filtro a un quadrato
Al centro del foglio c'è un quadrato tutto bianco su fondo nero. Il filtro ha una colonna di pesi negativi a sinistra, zeri al centro, una colonna di pesi positivi a destra. Dove la mappa è diversa da zero?
( ) Su tutto il quadrato.
( ) Lungo i quattro lati.
(x) Lungo i lati sinistro e destro, con segni opposti.
( ) Soltanto lungo il lato destro, dove i pesi sono positivi.
>>> esito
Dentro il quadrato le due colonne vedono lo stesso bianco e si annullano. Al lato sinistro la colonna positiva vede bianco e quella negativa vede nero: la somma arriva a $4$. Al lato destro succede il contrario, e si ha $-4$. Lungo i lati orizzontali, lontano dagli angoli, sinistra e destra sono uguali: zero.
:::

::: laboratorio filtri
{"vista":"scorri","scelte":[{"nome":"quadrato","immagine":"quadrato","filtro":"verticali","posto":0},{"nome":"croce","immagine":"croce","filtro":"contorno","posto":0},{"nome":"cifra scritta a mano","immagine":"cifra","filtro":"orizzontali","posto":0},{"nome":"bordo obliquo","immagine":"obliqua","filtro":"verticali","posto":0}]}
---
Premi il tasto di avvio e guarda la finestra scorrere. Poi cambia filtro sulla stessa immagine: quale risponde al bordo obliquo?
:::

Sul bordo obliquo rispondono sia il filtro dei bordi verticali sia quello dei bordi orizzontali, con forza $3$ invece di $4$: una direzione intermedia si legge nel confronto fra i due.

## Il formalismo {#formalismo}

::: lettura Il filtro scorre
{"w":424,"h":206,"items":[{"t":"rect","p":[18,34,140,140],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[79,55,18,18],"c":"force","r":1},{"t":"rect","p":[99,55,18,18],"c":"force","r":1},{"t":"rect","p":[119,55,18,18],"c":"force","r":1},{"t":"rect","p":[139,55,18,18],"c":"force","r":1},{"t":"rect","p":[79,75,18,18],"c":"force","r":1},{"t":"rect","p":[99,75,18,18],"c":"force","r":1},{"t":"rect","p":[119,75,18,18],"c":"force","r":1},{"t":"rect","p":[139,75,18,18],"c":"force","r":1},{"t":"rect","p":[79,95,18,18],"c":"force","r":1},{"t":"rect","p":[99,95,18,18],"c":"force","r":1},{"t":"rect","p":[119,95,18,18],"c":"force","r":1},{"t":"rect","p":[139,95,18,18],"c":"force","r":1},{"t":"rect","p":[79,115,18,18],"c":"force","r":1},{"t":"rect","p":[99,115,18,18],"c":"force","r":1},{"t":"rect","p":[119,115,18,18],"c":"force","r":1},{"t":"rect","p":[139,115,18,18],"c":"force","r":1},{"t":"rect","p":[79,135,18,18],"c":"force","r":1},{"t":"rect","p":[99,135,18,18],"c":"force","r":1},{"t":"rect","p":[119,135,18,18],"c":"force","r":1},{"t":"rect","p":[139,135,18,18],"c":"force","r":1},{"t":"line","p":[38,74,98,74],"c":"accent","w":3,"parte":"f"},{"t":"line","p":[98,74,98,134],"c":"accent","w":3,"parte":"f"},{"t":"line","p":[98,134,38,134],"c":"accent","w":3,"parte":"f"},{"t":"line","p":[38,134,38,74],"c":"accent","w":3,"parte":"f"},{"t":"text","p":[88,24],"s":"immagine","size":14.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[188,58,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[201.5,77],"s":"−1","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[216,58,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[229.5,77],"s":"0","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[244,58,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[257.5,77],"s":"1","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[188,86,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[201.5,105],"s":"−2","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[216,86,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[229.5,105],"s":"0","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[244,86,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[257.5,105],"s":"2","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[188,114,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[201.5,133],"s":"−1","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[216,114,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[229.5,133],"s":"0","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[244,114,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[257.5,133],"s":"1","size":14.5,"c":"force3","parte":"w"},{"t":"text","p":[230,48],"s":"filtro","size":14.5,"c":"force3","parte":"w"},{"t":"arrow","p":[160,104,184,104],"c":"ax","w":2.2},{"t":"arrow","p":[276,104,300,104],"c":"ax","w":2.2},{"t":"rect","p":[306,54,100,100],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[327,55,18,18],"c":"force","r":1},{"t":"rect","p":[347,55,18,18],"c":"force","r":1},{"t":"rect","p":[327,75,18,18],"c":"force","r":1},{"t":"rect","p":[347,75,18,18],"c":"force","r":1},{"t":"rect","p":[327,95,18,18],"c":"force","r":1},{"t":"rect","p":[347,95,18,18],"c":"force","r":1},{"t":"rect","p":[327,115,18,18],"c":"force","r":1},{"t":"rect","p":[347,115,18,18],"c":"force","r":1},{"t":"rect","p":[327,135,18,18],"c":"force","r":1},{"t":"rect","p":[347,135,18,18],"c":"force","r":1},{"t":"line","p":[326,94,346,94],"c":"accent","w":3,"parte":"m"},{"t":"line","p":[346,94,346,114],"c":"accent","w":3,"parte":"m"},{"t":"line","p":[346,114,326,114],"c":"accent","w":3,"parte":"m"},{"t":"line","p":[326,114,326,94],"c":"accent","w":3,"parte":"m"},{"t":"text","p":[356,44],"s":"mappa","size":14.5,"c":"accent","parte":"m"},{"t":"text","p":[88,196],"s":"7 × 7","size":14,"c":"muted"},{"t":"text","p":[230,196],"s":"3 × 3","size":14,"c":"muted"},{"t":"text","p":[356,196],"s":"5 × 5","size":14,"c":"muted"}]}
---
Un filtro di lato $k$ si appoggia con l'angolo in $(r,c)$. I pesi $F$ moltiplicano i toni $I$ che stanno sotto, e la somma va nella mappa.

$$\parte{m}{M_{r,c}}=b+\sum_{i=0}^{k-1}\sum_{j=0}^{k-1}\parte{w}{F_{i,j}}\;\parte{f}{I_{r+i,\,c+j}}$$

[f] finestra : i toni coperti dal filtro; quando si sposta di uno, la finestra scorre di un quadretto
[w] pesi : sempre gli stessi, in ogni posto dell'immagine
[m] mappa : un valore per ogni posto possibile, più una soglia $b$ comune a tutti
:::

Come in ogni neurone, dopo la somma arriva l'attivazione. Con la rampa restano soltanto le risposte positive.

**Le misure della mappa.** Su un lato lungo $n$ un filtro di lato $k$ ha $n-k+1$ posti. Si può aggiungere una **cornice** di $p$ zeri per parte, e avanzare con un **passo** $s$ maggiore di uno:

$$\text{lato della mappa}=\Big\lfloor\frac{n+2p-k}{s}\Big\rfloor+1.$$

Con $k$ dispari, $p=\tfrac{k-1}2$ e $s=1$ la mappa ha le stesse misure dell'immagine.

**Più canali.** Un'immagine a colori ha tre fogli sovrapposti: rosso, verde, blu. Un filtro allora ha $3$ strati di pesi, uno per foglio, e somma su tutti: $k\cdot k\cdot3$ pesi e una mappa sola. Uno strato della rete usa molti filtri insieme e produce altrettante mappe, che diventano i canali dello strato seguente.

::: legge Equivarianza per traslazioni
Lontano dai margini, se l'immagine si sposta di qualche quadretto la mappa si sposta degli stessi quadretti e i suoi valori restano uguali.
:::

Questa proprietà si chiama **equivarianza** per traslazioni: ciò che un filtro impara a riconoscere in un angolo, lo riconosce ovunque.

**Filtri famosi.** Nove pesi uguali a $\tfrac19$ fanno la media dei vicini e sfumano l'immagine. Il filtro con $8$ al centro e $-1$ attorno risponde a ogni variazione, in qualunque direzione. Quello dell'esperimento prende il nome di Irwin Sobel. In tutti e due i cercatori di bordi la somma dei pesi è zero: su un tono uniforme tacciono.

::: approfondimento Convoluzione e correlazione incrociata
In matematica la convoluzione di due funzioni scorre una delle due **rovesciata**: $(f*g)(t)=\sum_sf(s)\,g(t-s)$. È la somma che dà la distribuzione di due dadi, o il suono di una voce in una stanza con l'eco. Le reti saltano il rovesciamento, che sarebbe inutile: i pesi si imparano, e un filtro rovesciato è un altro filtro. A rigore il loro conto si chiama correlazione incrociata. Il nome più bello è rimasto.
:::

## Le dimostrazioni {#dimostrazione}

**Le misure.** Con la cornice il lato è $n+2p$. Il bordo sinistro del filtro può stare in $0,s,2s,\dots$ finché il bordo destro resta dentro, cioè finché $qs+k\le n+2p$. I valori ammessi di $q$ vanno da $0$ a $\lfloor\tfrac{n+2p-k}s\rfloor$, e sono uno in più di questo numero. $\square$

**L'equivarianza.** Sia $I'_{r,c}=I_{r-u,c-v}$ l'immagine spostata. Allora

$$M'_{r,c}=b+\sum_{i,j}F_{i,j}\,I_{r-u+i,\,c-v+j}=M_{r-u,\,c-v}.\qquad\square$$

**Un filtro che si divide.** Il filtro dei bordi verticali è il prodotto di una colonna per una riga:

$$\begin{pmatrix}-1&0&1\\-2&0&2\\-1&0&1\end{pmatrix}=\begin{pmatrix}1\\2\\1\end{pmatrix}\begin{pmatrix}-1&0&1\end{pmatrix}.$$

Quindi equivale a due passaggi: prima la differenza fra destra e sinistra, poi una media lungo la verticale, che smorza il disturbo. Per un filtro $k\times k$ di questo tipo le moltiplicazioni per posto scendono da $k^2$ a $2k$. $\square$

**La media spegne il disturbo.** Se ogni tono ha un errore indipendente di varianza $\sigma^2$, la media di nove ha varianza $9\cdot\tfrac{\sigma^2}{81}=\tfrac{\sigma^2}9$: l'errore tipico si divide per tre. In cambio i bordi si sfumano. $\square$

## Esempi svolti {#esempi}

::: esempio Calcolo in una singola posizione
La finestra copre i toni $(0,1,1)$, $(0,1,1)$, $(0,0,1)$, riga per riga. Quanto risponde il filtro dei bordi verticali?

**I prodotti.** Conta la colonna destra: $1\cdot1+2\cdot1+1\cdot1=4$. La colonna sinistra dà zero e quella centrale ha pesi nulli.

**La lettura.** È la risposta massima possibile con toni fra $0$ e $1$. Il quadretto diverso al centro in basso è invisibile a questo filtro.
:::

::: esempio Dimensioni della mappa di uscita
Un'immagine ha lato $28$. Quanto è larga la mappa con $k=5$ senza cornice? Con $k=5$ e $p=2$? Con $k=3$, $p=1$ e $s=2$? Con $k=28$?

**I conti.** $28-5+1=24$; $28+4-5+1=28$; $\lfloor\tfrac{28+2-3}2\rfloor+1=13+1=14$; $28-28+1=1$.

**La lettura.** L'ultimo caso è un neurone qualunque: guarda tutta l'immagine una volta sola. Uno strato denso è un filtro grande quanto il foglio.
:::

::: esempio Pesi di uno strato con tre canali
Il primo strato di una rete legge immagini $64\times64$ a tre canali con $32$ filtri $5\times5$ e cornice $2$. Quanti pesi ha? Quante moltiplicazioni fa?

**I pesi.** Ogni filtro ne ha $5\cdot5\cdot3+1=76$; in tutto $32\cdot76=2432$.

**Le moltiplicazioni.** La mappa resta $64\times64$: $75\cdot32\cdot4096\approx 9{,}8$ milioni.

**La lettura.** Pochi pesi da imparare e molti conti da fare: è il segno di uno strato che riusa gli stessi numeri ovunque.
:::

```python Bordi in una lettera
lettera = [
    ".........",
    ".........",
    "..####...",
    "..#......",
    "..###....",
    "..#......",
    "..#......",
    ".........",
    ".........",
]
I = [[int(c == "#") for c in riga] for riga in lettera]
verticali = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]]
orizzontali = [list(colonna) for colonna in zip(*verticali)]

def scorri(I, F):
    k = len(F)
    return [[sum(F[i][j] * I[r + i][c + j] for i in range(k) for j in range(k))
             for c in range(len(I[0]) - k + 1)] for r in range(len(I) - k + 1)]

for nome, F in (("verticali", verticali), ("orizzontali", orizzontali)):
    print(nome)
    for riga in scorri(I, F):
        print("".join(f"{v:3}" for v in riga))
>>> uscita
verticali
  1  1  0  0 -1 -1  0
  3  2 -1  0 -2 -2  0
  4  2 -2 -1 -2 -1  0
  4  2 -2 -2 -2  0  0
  4  1 -3 -1 -1  0  0
  3  0 -3  0  0  0  0
  1  0 -1  0  0  0  0
orizzontali
  1  3  4  4  3  1  0
  1  2  1  0  0  0  0
  0  0  0 -1 -2 -1  0
  0  0  0  0  0  0  0
  0 -1 -3 -3 -1  0  0
 -1 -2 -1  0  0  0  0
 -1 -2 -1  0  0  0  0
```

L'asta della lettera F accende la prima colonna della mappa dei bordi verticali. Il braccio alto accende la prima riga dell'altra: positivo dove il bianco comincia, negativo due righe sotto, dove finisce.

## Gli errori tipici {#errori}

::: errore Lato delle mappe e numero delle mappe
Il lato della mappa dipende da filtro, cornice e passo. Quante mappe escono dipende da quanti filtri si sono messi. Il numero dei pesi dipende da filtri e canali, e il lato dell'immagine non c'entra.
:::

::: errore Canali di ingresso trascurati
Un filtro «$3\times3$» sul secondo strato, dopo uno strato di $64$ mappe, ha $3\cdot3\cdot64$ pesi. La profondità del filtro è sempre quella di ciò che riceve.
:::

::: errore Effetti di bordo del riempimento
La cornice di zeri inventa un fondo nero attorno all'immagine. Vicino ai margini il filtro vede un bordo che nella scena manca, e la mappa mente per una striscia larga quanto la cornice.
:::

## Esercizi {#esercizi}

::: esercizio Mappa di un'immagine rettangolare [base]
Un'immagine è $100\times60$. Trova le misure della mappa con un filtro $7\times7$ senza cornice, e con lo stesso filtro, cornice $3$ e passo $2$.
>>> soluzione
**Senza cornice.** $94\times54$.
---
**Con cornice e passo.** $\lfloor\tfrac{100+6-7}2\rfloor+1=49+1=50$ e $\lfloor\tfrac{60+6-7}2\rfloor+1=29+1=30$: $50\times30$.
:::

::: esercizio Filtro per punti isolati [base]
Scrivi un filtro $3\times3$ che dia la risposta massima su un punto bianco isolato e zero su ogni tono uniforme. Quanto risponde al centro di una riga bianca orizzontale larga un quadretto?
>>> soluzione
**Il filtro.** $8$ al centro e $-1$ negli altri otto fori: la somma è zero.
---
**Sulla riga.** Il centro e i due vicini laterali sono bianchi: $8-1-1=6$. Sul punto isolato risponde $8$.
:::

::: esercizio Composizione di due filtri [medio]
Applichi il filtro $(1,1)$, largo due, e poi di nuovo $(1,1)$ a una riga di toni. Quale filtro unico fa lo stesso lavoro? E tre volte? Che cosa succede ripetendo molte volte?
>>> soluzione
**Due volte.** $(x_c+x_{c+1})+(x_{c+1}+x_{c+2})$: il filtro è $(1,2,1)$.
---
**Tre volte.** $(1,3,3,1)$: le righe del triangolo di Tartaglia.
---
**Molte volte.** I coefficienti binomiali, divisi per la loro somma, si avvicinano a una campana: sfumare tante volte equivale a sfumare con una gaussiana.
:::

::: esercizio Convoluzione come matrice di Toeplitz [medio]
Su una riga di cinque toni il filtro $(a,b,c)$ senza cornice dà tre uscite. Scrivi la matrice $3\times5$ che fa lo stesso conto. Quanti pesi diversi contiene, e quanti ne avrebbe uno strato denso?
>>> soluzione
**La matrice.** Le righe sono $(a,b,c,0,0)$, $(0,a,b,c,0)$, $(0,0,a,b,c)$.
---
**I pesi.** Tre diversi. Uno strato denso ne avrebbe $15$, tutti liberi.
---
**La lettura.** Un filtro è uno strato denso con due regole in più: molti pesi sono fissati a zero, e gli altri sono obbligati a essere uguali.
:::

::: esercizio Direzione del gradiente di luminosità [avanzato]
Un tono cresce lentamente: $I(x,y)=\alpha x+\beta y$, con $x$ verso destra e $y$ verso il basso. Quanto rispondono i filtri dei bordi verticali e orizzontali? Come ricavi dai due numeri la direzione e la rapidità della crescita?
>>> soluzione
**Il primo filtro.** Su ogni riga la differenza fra destra e sinistra è $2\alpha$; con i pesi $1,2,1$ si ottiene $8\alpha$, e la parte in $y$ si annulla.
---
**Il secondo**, per simmetria, dà $8\beta$.
---
**La direzione.** Il vettore dei due risultati è $8(\alpha,\beta)$, cioè otto volte il gradiente: l'angolo è quello di massima crescita e la lunghezza, divisa per otto, è la rapidità. Il bordo corre perpendicolare a quella direzione.
:::

## Hai capito? {#domande}

::: domanda Risposta nulla su una regione uniforme
Un filtro dà zero in tutti i punti di una parete dipinta di grigio uniforme. Che cosa si può concludere?
(x) La somma dei suoi pesi è zero. | Su un tono costante la risposta è il tono per la somma dei pesi.
( ) Tutti i suoi pesi sono nulli. | Basta che si compensino, come nei cercatori di bordi.
( ) La parete è troppo grande per il filtro. | Il filtro guarda solo la sua finestra, qualunque sia la parete.
:::

::: domanda Parametri e dimensioni dell'immagine
Lo stesso strato di filtri viene usato su immagini di lato doppio. Che cosa cambia?
( ) Il numero dei pesi, che diventa quattro volte più grande. | Accadrebbe con uno strato denso.
( ) Nulla. | Le mappe raddoppiano il lato, e i conti diventano circa quattro volte tanti.
(x) Il numero dei conti e le misure delle mappe. | I pesi restano gli stessi: scorrono su più posti.
:::

::: domanda Funzione dei pesi negativi
Perché un cercatore di bordi ha bisogno di pesi negativi?
( ) Per rendere più scura l'immagine. | Conta la differenza fra due zone, il tono medio della mappa è una conseguenza.
(x) Per confrontare: sommare da un lato e togliere dall'altro. | Con pesi tutti positivi risponderebbe anche a una zona chiara e uniforme.
( ) Per ridurre il disturbo. | Per quello serve una media, con pesi tutti positivi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un filtro moltiplica e somma i toni di una piccola finestra, e ripete lo stesso conto in ogni posto.
- La mappa che ne esce è chiara dove l'immagine somiglia al disegno dei pesi.
- Lato della mappa: $\lfloor\tfrac{n+2p-k}s\rfloor+1$.
- Se l'immagine si sposta, la mappa si sposta con lei.
:::

**Prima di questa lezione**: [Neurone artificiale e approssimazione universale](unit:gradiente-e-retropropagazione-1).

**Dopo questa lezione**: [Condivisione dei pesi](unit:reti-convoluzionali-2).

**Per approfondire**: V. Dumoulin, F. Visin, «A guide to convolution arithmetic for deep learning», 2016; R. Gonzalez, R. Woods, *Digital Image Processing*; I. Goodfellow, Y. Bengio, A. Courville, *Deep Learning*, capitolo 9.

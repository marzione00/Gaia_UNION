---
unit: applicazioni-lineari-4
titolo: Coordinate omogenee, immagini, robotica
sottotitolo: Traslazioni scritte come matrici, catene di trasformazioni, filtri
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Traslazioni in forma matriciale
Un videogioco muove migliaia di oggetti sessanta volte al secondo. Ogni oggetto ruota, si ingrandisce, si sposta. Rotazioni e ingrandimenti sono prodotti per una matrice, e si fondono in una matrice sola. Lo spostamento sfugge, perché muove l'origine. Esiste un modo per trattare anche le traslazioni come matrici?
:::

La soluzione consiste nell'aggiungere una dimensione. Il piano viene pensato come un foglio posato a quota $1$ nello spazio: uno scorrimento dello spazio, che è lineare, trascina il foglio parallelamente a se stesso, e chi abita sul foglio vede una traslazione. Con questo accorgimento ogni movimento diventa un prodotto, e una catena di cento movimenti si riduce a una matrice.

## L'idea in parole {#idea}

::: idea Un numero in più per portarsi dietro lo spostamento
Il punto $(x,y)$ si scrive $(x,y,1)$. Il terzo numero serve da gancio: moltiplicandolo per $a$ e per $b$ si possono sommare quantità fisse alle prime due coordinate. Le trasformazioni lineari lo ignorano, le traslazioni lo usano, e tutte hanno la stessa forma.
:::

Una bolletta funziona così: quantità per prezzo, più una quota fissa. Se si finge che ogni cliente compri sempre una unità di un prodotto chiamato «quota», anche la quota fissa diventa quantità per prezzo, e la regola è una sola.

L'analogia ha due limiti.

- Nella bolletta l'unità aggiunta è una finzione contabile. Nella geometria la terza coordinata acquista un senso proprio quando può valere altro da $1$: con essa si descrive la prospettiva.
- Le voci di una bolletta si possono scambiare. I movimenti no: ruotare e poi spostare è diverso da spostare e poi ruotare.

## L'esperimento guidato {#esperimento}

::: previsione Ordine di rotazione e traslazione
Un oggetto sta nell'origine. Primo programma: lo si ruota di $90°$ in senso antiorario e poi lo si sposta di $(3,0)$. Secondo programma: lo si sposta di $(3,0)$ e poi lo si ruota di $90°$ attorno all'origine. Dove si trova alla fine?
( ) In $(3,0)$ in entrambi i casi.
(x) In $(3,0)$ con il primo, in $(0,3)$ con il secondo.
( ) In $(0,3)$ con il primo, in $(3,0)$ con il secondo.
( ) In $(3,3)$ in entrambi i casi.
>>> esito
Con il primo programma l'oggetto gira su se stesso nell'origine e poi si sposta. Con il secondo la rotazione trascina anche lo spostamento già fatto: $(3,0)$ diventa $(0,3)$. L'orientamento finale è lo stesso, la posizione no.
:::

::: laboratorio trasformazioni
{"vista":"composizione","matrice":[[0,-1],[1,0]],"seconda":[[1,1],[0,1]]}
---
Qui la terza coordinata è nascosta, e si vede l'effetto dell'ordine sulle matrici $2\times 2$. Prova una rotazione seguita da uno scorrimento e poi l'inverso, e confronta le due F.
:::

Il legame fra lo scorrimento e la traslazione è l'idea della lezione. Nel laboratorio lo scorrimento $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ sposta ogni punto di una quantità uguale alla sua altezza. Ora si guardi soltanto la riga dei punti di altezza $1$: tutti si spostano di $1$, della stessa quantità. Per gli abitanti di quella riga lo scorrimento del piano è una traslazione. Con una dimensione in più, il piano a quota $1$ dentro lo spazio subisce la stessa sorte.

## Il formalismo {#formalismo}

::: definizione Coordinate omogenee
Il punto $(x,y)$ del piano ha **coordinate omogenee** $(x,y,1)$. Una **trasformazione affine** $\vect{x}\mapsto L\vect{x}+\vect{t}$, con $L$ matrice $2\times 2$ e $\vect{t}$ vettore, si scrive come prodotto per una matrice $3\times 3$.
:::

::: lettura Una matrice con due mestieri
{"w":470,"h":236,"items":[{"t":"line","p":[70,190,208,190],"c":"muted","w":1.8},{"t":"line","p":[208,190,274,142],"c":"muted","w":1.8},{"t":"line","p":[274,142,136,142],"c":"muted","w":1.8},{"t":"line","p":[136,142,70,190],"c":"muted","w":1.8},{"t":"line","p":[70,98,208,98],"c":"force2","w":1.8,"parte":"t"},{"t":"line","p":[208,98,274,50],"c":"force2","w":1.8,"parte":"t"},{"t":"line","p":[274,50,136,50],"c":"force2","w":1.8,"parte":"t"},{"t":"line","p":[136,50,70,98],"c":"force2","w":1.8,"parte":"t"},{"t":"line","p":[171.2,98.0,309.2,98.0],"c":"force","w":1.8,"parte":"t","dash":true},{"t":"line","p":[309.2,98.0,375.2,50.0],"c":"force","w":1.8,"parte":"t","dash":true},{"t":"line","p":[375.2,50.0,237.2,50.0],"c":"force","w":1.8,"parte":"t","dash":true},{"t":"line","p":[237.2,50.0,171.2,98.0],"c":"force","w":1.8,"parte":"t","dash":true},{"t":"line","p":[70,190,70,98],"c":"muted","w":1.4,"dash":true},{"t":"arrow","p":[156.0,75.6,257.2,75.6],"c":"force","w":3,"parte":"t"},{"t":"circle","p":[156.0,75.6,5.5],"c":"force2","parte":"u"},{"t":"circle","p":[257.2,75.6,5.5],"c":"force","parte":"u"},{"t":"line","p":[156.0,167.6,156.0,75.6],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[70,190,70,190],"c":"muted"},{"t":"text","p":[36,103],"s":"quota 1","size":13,"c":"force2","parte":"u"},{"t":"text","p":[36,195],"s":"quota 0","size":13,"c":"muted"},{"t":"text","p":[206.6,65.6],"s":"t","size":19,"i":true,"c":"force","parte":"t"},{"t":"text","p":[250,222],"s":"la base resta ferma, il piano a quota 1 scorre","size":14,"c":"muted"}]}
---
$$\begin{pmatrix}\parte{L}{l_{11}}&\parte{L}{l_{12}}&\parte{t}{t_1}\\\parte{L}{l_{21}}&\parte{L}{l_{22}}&\parte{t}{t_2}\\0&0&\parte{u}{1}\end{pmatrix}\begin{pmatrix}x\\y\\\parte{u}{1}\end{pmatrix}=\begin{pmatrix}l_{11}x+l_{12}y+t_1\\l_{21}x+l_{22}y+t_2\\1\end{pmatrix}$$

[L] $L$ : la parte lineare: ruota, ingrandisce, inclina
[t] $\vect{t}$ : lo spostamento, nell'ultima colonna
[u] $1$ : il gancio: moltiplica $\vect{t}$ e resta $1$ dopo ogni passaggio
:::

::: legge Composizione e inversione di trasformazioni affini
Se $M_1$ ha parti $L_1,\vect{t}_1$ e $M_2$ ha parti $L_2,\vect{t}_2$, il prodotto $M_2M_1$ ha parti $L_2L_1$ e $L_2\vect{t}_1+\vect{t}_2$. Se $L$ è invertibile, l'inversa di $M$ ha parti $L^{-1}$ e $-L^{-1}\vect{t}$.
:::

La formula del prodotto contiene la spiegazione dell'esperimento: lo spostamento già compiuto, $\vect{t}_1$, viene trasformato da $L_2$. Nello spazio si usa la stessa costruzione con matrici $4\times 4$.

| Compito | Ricetta, da leggere da destra |
|---|---|
| ruotare attorno al punto $\vect{c}$ | $T_{\vect{c}}\,R\,T_{-\vect{c}}$ |
| ingrandire tenendo fermo $\vect{c}$ | $T_{\vect{c}}\,S\,T_{-\vect{c}}$ |
| braccio con due giunti | $R_{\alpha}\,T_{(a,0)}\,R_{\beta}\,T_{(b,0)}$ |

Nella tabella $T_{\vect{c}}$ è la traslazione di $\vect{c}$, $R$ una rotazione, $S$ un ingrandimento attorno all'origine. La prima riga è ancora «tradurre, agire, ritradurre»: si porta il centro nell'origine, si ruota, si riporta il centro al suo posto.

**Filtri.** Le applicazioni lineari non riguardano soltanto la geometria. Una fila di $n$ campioni di un segnale, o una riga di pixel, è un vettore di $\mathbb{R}^n$. Sostituire ogni valore con la media dei suoi vicini è lineare, e così la differenza fra un valore e il successivo. Il primo filtro sfuma, il secondo mette in evidenza i bordi, e applicarne due di seguito significa moltiplicare le loro matrici.

::: approfondimento Trasformazioni prospettiche
Quando l'ultima riga della matrice è diversa da $(0,0,1)$, la terza coordinata del risultato può essere un numero $w$ diverso da $1$. Si stabilisce allora che $(x,y,w)$ rappresenti il punto $\left(\tfrac xw,\tfrac yw\right)$. Dividere per $w$ fa apparire più piccoli gli oggetti lontani, e due binari paralleli possono incontrarsi in un punto dell'orizzonte. Le schede grafiche eseguono questa divisione per ogni vertice: la trasformazione completa resta un prodotto di matrici, e l'unico passaggio curvo arriva per ultimo.
:::

## Le dimostrazioni {#dimostrazione}

**La formula della composizione.** Applicando prima $M_1$: $\vect{x}\mapsto L_1\vect{x}+\vect{t}_1$. Poi $M_2$: $L_2(L_1\vect{x}+\vect{t}_1)+\vect{t}_2=L_2L_1\vect{x}+(L_2\vect{t}_1+\vect{t}_2)$, per la linearità di $L_2$. È una trasformazione affine con le parti annunciate, e il prodotto delle matrici $3\times 3$ dà gli stessi blocchi. $\square$

**L'inversa.** Cerchiamo $L',\vect{t}'$ per cui la composizione con $M$ sia l'identità: $L'L=I$ e $L'\vect{t}+\vect{t}'=\vect{0}$. Dalla prima $L'=L^{-1}$, dalla seconda $\vect{t}'=-L^{-1}\vect{t}$. $\square$

**Ogni rotazione con spostamento ha un punto fisso.** Sia $L$ una rotazione di un angolo $\theta$ diverso dai multipli di $360°$. Il punto fisso risolve $L\vect{x}+\vect{t}=\vect{x}$, cioè $(I-L)\vect{x}=\vect{t}$. Il determinante di $I-L$ è $(1-\cos\theta)^2+\sin^2\theta=2-2\cos\theta$, diverso da zero. Esiste quindi un solo punto fisso, e il movimento è una rotazione attorno a esso. $\square$

## Esempi svolti {#esempi}

::: esempio Rotazione attorno a un punto generico
Scrivere la rotazione di $90°$ in senso antiorario attorno a $\vect{c}=(4,1)$ e applicarla a $(6,1)$.

**La parte lineare.** $L=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.

**Lo spostamento.** $\vect{t}=\vect{c}-L\vect{c}=(4,1)-(-1,4)=(5,-3)$.

**Il punto.** $L(6,1)+\vect{t}=(-1,6)+(5,-3)=(4,3)$. Era due unità a destra del centro, ora sta due unità sopra. E $\vect{c}$ va in $(-1,4)+(5,-3)=(4,1)$: resta fermo.
:::

::: esempio Cinematica di un braccio a due giunti
Un braccio ha segmenti lunghi $3$ e $2$. Il primo giunto ruota di $\alpha=90°$, il secondo di $\beta=-90°$ rispetto al primo segmento. Dove sta la mano?

**Da destra.** Nel sistema della mano il punto è l'origine. $T_{(2,0)}$ la porta in $(2,0)$, $R_{\beta}$ in $(0,-2)$, $T_{(3,0)}$ in $(3,-2)$, $R_{\alpha}$ in $(2,3)$.

**Il controllo.** Il primo segmento sale fino a $(0,3)$, il secondo è girato indietro di $90°$ e torna orizzontale: la mano sta in $(0,3)+(2,0)=(2,3)$.

**Il vantaggio.** Per un braccio con sette giunti si moltiplicano sette coppie di matrici, sempre con la stessa regola.
:::

::: esempio Rivelazione di un contorno
Una riga di pixel vale $(2,2,2,9,9)$. Il filtro restituisce la differenza fra ogni pixel e il precedente, a partire dal secondo.

**La matrice.** $\begin{pmatrix}-1&1&0&0&0\\0&-1&1&0&0\\0&0&-1&1&0\\0&0&0&-1&1\end{pmatrix}$, e il risultato è $(0,0,7,0)$.

**La lettura.** Il filtro tace dove il colore è uniforme e segnala il salto fra il terzo e il quarto pixel. Il suo nucleo è formato dalle righe di colore costante: per ricostruire l'immagine dai bordi serve conoscere almeno un pixel.
:::

```python Movimenti in fila e un braccio che si piega
from math import cos, sin, radians

def per(A, B):
    return [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in A]

def R(gradi):
    t = radians(gradi)
    return [[cos(t), -sin(t), 0], [sin(t), cos(t), 0], [0, 0, 1]]

def T(x, y):
    return [[1, 0, x], [0, 1, y], [0, 0, 1]]

def catena(*M):
    tutto = M[0]
    for m in M[1:]:
        tutto = per(tutto, m)
    return tutto

def applica(M, p):
    x, y, _ = (r[0] * p[0] + r[1] * p[1] + r[2] for r in M)
    return round(x, 3) + 0.0, round(y, 3) + 0.0

print(applica(catena(T(4, 1), R(90), T(-4, -1)), (6, 1)))     # attorno a (4, 1)
print(applica(catena(T(3, 0), R(90)), (0, 0)), applica(catena(R(90), T(3, 0)), (0, 0)))
for beta in (-90, 0, 60, 180):
    mano = catena(R(90), T(3, 0), R(beta), T(2, 0))
    print(beta, applica(mano, (0, 0)))
>>> uscita
(4.0, 3.0)
(3.0, 0.0) (0.0, 3.0)
-90 (2.0, 3.0)
0 (0.0, 5.0)
60 (-1.732, 4.0)
180 (0.0, 1.0)
```

::: esempio Costo di una catena di trasformazioni
Un modello ha $50\,000$ vertici e subisce una catena di dieci movimenti nello spazio. Conviene applicarli uno alla volta oppure fonderli prima?

**Uno alla volta.** Un prodotto di una matrice $4\times 4$ per un vettore chiede $16$ moltiplicazioni: in tutto $50\,000\cdot 10\cdot 16=8\,000\,000$.

**Prima la fusione.** Nove prodotti fra matrici costano $9\cdot 64=576$ moltiplicazioni, poi ogni vertice ne chiede $16$: in tutto $800\,576$, dieci volte meno.

**La ragione.** È l'associatività: $(M_{10}\cdots M_1)\vect{x}$ e $M_{10}(\cdots(M_1\vect{x}))$ danno lo stesso punto. Una proprietà astratta del prodotto si traduce qui in fotogrammi al secondo.
:::

## Gli errori tipici {#errori}

::: errore Ordine delle trasformazioni in una catena
«Ruota, poi sposta» si scrive $TR$, con la rotazione a destra, accanto al vettore. Scrivere $RT$ sposta l'oggetto per primo e poi fa girare anche lo spostamento.
:::

::: errore Punti e direzioni trattati allo stesso modo
Una velocità o una direzione resta uguale quando si trasla il sistema. Per i vettori liberi si usa la terza coordinata $0$, e lo spostamento li lascia intatti: $(x,y,0)$ diventa $(L(x,y),0)$.
:::

::: errore Accumulo degli arrotondamenti
Moltiplicando ogni volta la matrice precedente per una piccola rotazione, dopo migliaia di fotogrammi l'oggetto risulta deformato. Conviene conservare l'angolo totale e ricostruire la matrice, oppure correggerla di tanto in tanto.
:::

## Esercizi {#esercizi}

::: esercizio Omotetia in coordinate omogenee [base]
Scrivi la matrice $3\times 3$ che raddoppia le lunghezze attorno all'origine e poi sposta di $(-1,5)$. Dove va $(3,2)$?
>>> soluzione
**La matrice.** $\begin{pmatrix}2&0&-1\\0&2&5\\0&0&1\end{pmatrix}$.
---
**Il punto.** $(6-1,\;4+5)=(5,9)$.
:::

::: esercizio Inversa di un movimento rigido [base]
Un oggetto è stato ruotato di $90°$ in senso antiorario e poi spostato di $(2,-1)$. Scrivi il movimento inverso.
>>> soluzione
**La parte lineare.** $L^{-1}=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, la rotazione di $-90°$.
---
**Lo spostamento.** $-L^{-1}(2,-1)=-(-1,-2)=(1,2)$.
---
**Il controllo.** L'origine era finita in $(2,-1)$; ora $L^{-1}(2,-1)+(1,2)=(-1,-2)+(1,2)=(0,0)$.
:::

::: esercizio Ingrandimento attorno a un punto [medio]
Un programma di disegno triplica le dimensioni di una finestra tenendo fermo il vertice $(2,5)$. Scrivi la matrice e trova dove va $(4,6)$.
>>> soluzione
**Lo spostamento.** $\vect{t}=\vect{c}-3\vect{c}=-2\,(2,5)=(-4,-10)$.
---
**La matrice.** $\begin{pmatrix}3&0&-4\\0&3&-10\\0&0&1\end{pmatrix}$.
---
**Il punto.** $(12-4,\;18-10)=(8,8)$. La distanza dal vertice fermo, $(2,1)$, è diventata $(6,3)$.
:::

::: esercizio Centro di una rotazione composta [medio]
Il movimento $\vect{x}\mapsto\begin{pmatrix}0&-1\\1&0\end{pmatrix}\vect{x}+(2,4)$ è una rotazione attorno a un punto. Quale?
>>> soluzione
**La condizione.** $x=-y+2$ e $y=x+4$.
---
**La soluzione.** Sostituendo, $x=-x-4+2$, quindi $x=-1$ e $y=3$.
---
**Il controllo.** $(-1,3)$ va in $(-3,-1)+(2,4)=(-1,3)$.
:::

::: esercizio Composizione di due riflessioni assiali [avanzato]
Si riflette prima rispetto alla retta con angolo $\alpha$ e poi rispetto a quella con angolo $\beta$, entrambe per l'origine. Che movimento si ottiene?
>>> soluzione
**Le matrici.** La riflessione con angolo $\theta$ è $\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$.
---
**Il prodotto.** L'elemento in alto a sinistra è $\cos2\beta\cos2\alpha+\sin2\beta\sin2\alpha=\cos(2\beta-2\alpha)$, quello sotto è $\sin2\beta\cos2\alpha-\cos2\beta\sin2\alpha=\sin(2\beta-2\alpha)$.
---
**La conclusione.** È la rotazione di $2(\beta-\alpha)$, il doppio dell'angolo fra i due specchi. Il determinante lo conferma: $(-1)(-1)=1$.
---
**Il senso.** È il principio del caleidoscopio: due specchi a $60°$ producono copie ruotate di $120°$.
:::

## Hai capito? {#domande}

::: domanda Funzione della terza coordinata
Perché al punto $(x,y)$ si aggiunge un terzo numero uguale a $1$?
( ) Per indicare che il punto sta nello spazio. | Il punto resta nel piano; la terza coordinata è uno strumento di calcolo.
(x) Perché così l'ultima colonna della matrice può aggiungere quantità fisse. | Il prodotto dà $t_1\cdot 1$ e $t_2\cdot 1$, cioè lo spostamento.
( ) Per rendere quadrata la matrice delle rotazioni. | Le rotazioni del piano hanno già matrice quadrata, $2\times 2$.
:::

::: domanda Interpretazione di un prodotto di tre matrici
Che cosa fa $T_{(5,0)}\,R\,T_{(-5,0)}$, con $R$ rotazione attorno all'origine?
( ) Niente, perché le due traslazioni si cancellano. | Si cancellerebbero se fossero vicine; in mezzo c'è una rotazione, con cui in generale non si scambiano.
(x) Ruota attorno al punto $(5,0)$. | $(5,0)$ va nell'origine, resta fermo sotto $R$ e torna al suo posto.
( ) Ruota attorno al punto $(-5,0)$. | Il punto $(-5,0)$ va in $(-10,0)$, viene ruotato e finisce altrove.
:::

::: domanda Traslazione e linearità
La traslazione del piano di $(3,0)$, senza coordinate omogenee, è un'applicazione lineare?
(x) No, perché sposta l'origine. | $T(\vect{0})=(3,0)$, mentre un'applicazione lineare tiene ferma l'origine.
( ) Sì, perché manda rette in rette. | È una condizione necessaria, comune a tutte le trasformazioni affini.
( ) Sì, perché conserva le distanze. | Conservare le distanze e rispettare le somme sono proprietà diverse.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con una coordinata in più anche le traslazioni diventano prodotti per una matrice.
- Una catena di movimenti si fonde in una sola matrice, scritta da destra a sinistra.
- Per agire attorno a un punto lo si porta nell'origine, si agisce, lo si riporta indietro.
- Ruotare e spostare in ordine diverso porta in posti diversi.
- Anche sfumare un'immagine o cercarne i bordi sono applicazioni lineari.
:::

**Prima di questa lezione**: [Matrice associata e cambiamento di base](unit:applicazioni-lineari-3).

**Dopo questa lezione**: [Proiezione ortogonale](unit:ortogonalita-e-minimi-quadrati-1), dove entrano in gioco angoli e distanze.

**Per approfondire**: J. Hughes e altri, *Computer Graphics: Principles and Practice*, i capitoli sulle trasformazioni; J. Craig, *Introduction to Robotics*, sulla cinematica dei bracci.

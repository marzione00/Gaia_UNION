---
unit: decomposizione-ai-valori-singolari-4
titolo: Compressione, raccomandazione, condizionamento
sottotitolo: Immagini, gusti nascosti e sistemi che ingigantiscono gli errori
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Applicazioni comuni della decomposizione
Una fotografia in bianco e nero di mille righe per ottocento colonne contiene ottocentomila numeri: quanti ne servono davvero? Un servizio di film conosce pochi voti per ogni utente: come indovina quelli mancanti? Un programma risolve un sistema lineare e restituisce un numero con sedici cifre: quante sono vere?
:::

Le tre domande riguardano la stessa lista, quella dei valori singolari. Se decrescono in fretta, pochi strati bastano: la fotografia si comprime, i gusti si riassumono in pochi fattori. Se il rapporto fra il primo e l'ultimo è enorme, un errore minuscolo sui dati può diventare grande nel risultato, e le ultime cifre sono rumore. La velocità con cui la lista scende è un vantaggio per chi comprime e un pericolo per chi inverte.

## L'idea in parole {#idea}

::: idea Andata facile, ritorno difficile
Una matrice che schiaccia molto una direzione è comoda in un verso solo. All'andata quella direzione quasi sparisce, e trascurarla costa poco. Al ritorno occorre ingrandirla di altrettanto, e insieme a essa si ingrandisce ogni piccolo errore. Lo stesso valore singolare, piccolissimo, è un dettaglio trascurabile per chi comprime e il centro del problema per chi inverte.
:::

Chi osserva una statua da lontano la descrive bene in due parole. Chi volesse ricostruirne le rughe da quella stessa distanza sbaglierebbe di molto, perché un tremolio dell'aria sposta tutto ciò che è così piccolo.

L'analogia ha due limiti.

- Con una statua ci si può avvicinare. Con una matrice data l'informazione schiacciata è quella che è, e per migliorarla servono misure diverse.
- La distanza confonde tutti i dettagli allo stesso modo. Una matrice confonde soltanto certe direzioni, e la decomposizione dice quali.

## L'esperimento guidato {#esperimento}

::: previsione Sensibilità di un sistema mal condizionato
Il sistema $3x+2{,}5y=5{,}5$, $2{,}5x+2y=4{,}5$ ha soluzione $(1,1)$. Il primo termine noto viene misurato di nuovo e risulta $5{,}51$. Di quanto cambia la soluzione?
( ) Di circa un centesimo.
( ) Di circa due millesimi, la stessa variazione relativa del dato.
(x) Di circa un decimo.
( ) Il sistema diventa impossibile.
>>> esito
L'inversa è $\begin{pmatrix}-8&10\\10&-12\end{pmatrix}$, quindi la variazione è $0{,}01\cdot(-8,\;10)=(-0{,}08;\;0{,}10)$: la nuova soluzione è $(0{,}92;\;1{,}10)$. Un dato cambiato di due parti su mille ha spostato le incognite di otto e dieci parti su cento.
:::

::: laboratorio trasformazioni
{"vista":"assi","matrice":[[3,2.5],[2.5,2]],"angolo":25}
---
L'ellisse è quasi un segmento. Trova la coppia con immagini perpendicolari, aiutandoti con il pulsante «Vai alla coppia giusta» perché basta un grado di errore a perderla, e leggi i due valori singolari: il loro rapporto misura quanto il ritorno sia pericoloso.
:::

I valori sono circa $5{,}05$ e $0{,}05$, con rapporto $102$. Le due rette del sistema hanno pendenze $-1{,}2$ e $-1{,}25$, quasi uguali: si incrociano in un punto, e basta spostarne una di poco perché l'incrocio scivoli lontano. Il determinante vale $-0{,}25$, un numero dall'aspetto innocuo che nasconde il pericolo. Il rapporto fra i valori singolari lo rivela.

## Il formalismo {#formalismo}

**Comprimere.** Conservare $k$ strati di una matrice $m\times n$ richiede $k(m+n+1)$ numeri al posto di $mn$. La quota di informazione conservata, in somma di quadrati, è $\tfrac{\sigma_1^2+\dots+\sigma_k^2}{\sum\sigma_i^2}$.

**Consigliare.** Una tabella di voti, con gli utenti in riga e i film in colonna, è quasi di rango basso, perché i gusti dipendono da poche tendenze. Si scrive $A\approx FG^{\mathsf T}$, con $F$ di dimensione $m\times k$ e $G$ di dimensione $n\times k$: la riga $i$ di $F$ dice quanto l'utente $i$ ama ciascuna tendenza, la riga $j$ di $G$ quanto il film $j$ la contiene. Queste tendenze si chiamano **fattori latenti**, perché nessuno le ha indicate: emergono dai dati. Il voto mancante si stima con il prodotto scalare fra le due righe.

**Diffidare.** Per misurare il pericolo dell'inversione serve un numero solo.

::: definizione Numero di condizionamento
Il **numero di condizionamento** di una matrice invertibile è $\kappa(A)=\dfrac{\sigma_1}{\sigma_n}=\lVert A\rVert\,\lVert A^{-1}\rVert$. Vale sempre $\kappa\ge 1$, con uguaglianza per i multipli delle matrici ortogonali.
:::

::: legge Amplificazione dell'errore relativo
Se $A\vect{x}=\vect{b}$ e $A(\vect{x}+\vect{\delta})=\vect{b}+\vect{\beta}$, allora $\dfrac{\lVert\vect{\delta}\rVert}{\lVert\vect{x}\rVert}\le\kappa(A)\,\dfrac{\lVert\vect{\beta}\rVert}{\lVert\vect{b}\rVert}$.
:::

::: lettura Un cerchio di errori diventa un ago
{"w":460,"h":220,"items":[{"t":"poly","pts":[[122.0,110.0],[121.7,106.1],[121.0,102.2],[119.7,98.5],[118.0,95.0],[115.8,91.7],[113.2,88.8],[110.3,86.2],[107.0,84.0],[103.5,82.3],[99.8,81.0],[95.9,80.3],[92.0,80.0],[88.1,80.3],[84.2,81.0],[80.5,82.3],[77.0,84.0],[73.7,86.2],[70.8,88.8],[68.2,91.7],[66.0,95.0],[64.3,98.5],[63.0,102.2],[62.3,106.1],[62.0,110.0],[62.3,113.9],[63.0,117.8],[64.3,121.5],[66.0,125.0],[68.2,128.3],[70.8,131.2],[73.7,133.8],[77.0,136.0],[80.5,137.7],[84.2,139.0],[88.1,139.7],[92.0,140.0],[95.9,139.7],[99.8,139.0],[103.5,137.7],[107.0,136.0],[110.3,133.8],[113.2,131.2],[115.8,128.3],[118.0,125.0],[119.7,121.5],[121.0,117.8],[121.7,113.9]],"close":true,"c":"force2","w":2.4,"parte":"b"},{"t":"circle","p":[92,110,4.5],"c":"force2","parte":"b"},{"t":"poly","pts":[[418.0,174.0],[418.0,173.3],[417.5,172.1],[416.3,170.4],[414.5,168.3],[412.1,165.7],[409.1,162.7],[405.6,159.3],[401.5,155.5],[397.0,151.4],[392.0,146.9],[386.5,142.2],[380.7,137.2],[374.5,132.1],[368.1,126.7],[361.4,121.2],[354.5,115.7],[347.4,110.1],[340.3,104.5],[333.2,98.9],[326.0,93.4],[319.0,88.1],[312.0,82.9],[305.3,77.9],[298.8,73.2],[292.5,68.8],[286.6,64.6],[281.1,60.8],[276.0,57.4],[271.3,54.4],[267.2,51.8],[263.5,49.6],[260.5,47.9],[258.0,46.7],[256.0,46.0],[254.7,45.7],[254.0,46.0],[254.0,46.7],[254.5,47.9],[255.7,49.6],[257.5,51.7],[259.9,54.3],[262.9,57.3],[266.4,60.7],[270.5,64.5],[275.0,68.6],[280.0,73.1],[285.5,77.8],[291.3,82.8],[297.5,87.9],[303.9,93.3],[310.6,98.8],[317.5,104.3],[324.6,109.9],[331.7,115.5],[338.8,121.1],[346.0,126.6],[353.0,131.9],[360.0,137.1],[366.7,142.1],[373.2,146.8],[379.5,151.2],[385.4,155.4],[390.9,159.2],[396.0,162.6],[400.7,165.6],[404.8,168.2],[408.5,170.4],[411.5,172.1],[414.0,173.3],[416.0,174.0],[417.3,174.3]],"close":true,"c":"accent","w":2.4,"parte":"d"},{"t":"circle","p":[336,110,4.5],"c":"accent","parte":"d"},{"t":"arrow","p":[146,110,226,110],"c":"ax","w":2.8},{"t":"text","p":[184,98],"s":"A⁻¹","size":18,"i":true,"c":"ax"},{"t":"text","p":[92,166],"s":"errore su b","size":14,"c":"force2","parte":"b"},{"t":"text","p":[262,204],"s":"errore su x","size":14,"c":"accent","parte":"d"},{"t":"text","p":[417.3,134.9],"s":"÷ σₙ","size":17,"i":true,"c":"force3","parte":"p"},{"t":"text","p":[370.0,88.0],"s":"÷ σ₁","size":17,"i":true,"c":"force","parte":"g"},{"t":"text","p":[92,30],"s":"dati","size":14,"c":"muted"},{"t":"text","p":[336,30],"s":"soluzioni","size":14,"c":"muted"}]}
---
$$\parte{d}{\text{errore relativo su }\vect{x}}\;\le\;\frac{\parte{g}{\sigma_1}}{\parte{p}{\sigma_n}}\cdot\parte{b}{\text{errore relativo su }\vect{b}}$$

[b] errore su $\vect{b}$ : un cerchietto di valori possibili attorno al dato
[g] $\sigma_1$ : la direzione in cui il ritorno riduce l'errore
[p] $\sigma_n$ : la direzione in cui il ritorno lo ingrandisce di più
[d] errore su $\vect{x}$ : un'ellisse lunga e sottile di soluzioni possibili
:::

Una regola pratica: risolvendo un sistema con $\kappa\approx 10^p$ si perdono circa $p$ cifre decimali. Un numero ordinario di un calcolatore ne ha sedici, e con $\kappa=10^{12}$ ne restano quattro.

| $\kappa(A)$ | Giudizio | Che cosa fare |
|---|---|---|
| vicino a $1$ | ottimo | procedere |
| $10^2$–$10^4$ | accettabile | guardare la precisione dei dati |
| $10^8$ e oltre | cattivo | usare QR o la decomposizione, evitare $A^{\mathsf T}A$ |
| $10^{16}$ | indistinguibile da una matrice senza inversa | cambiare domanda |

Quando l'inversione è pericolosa si rinuncia a una parte del risultato. **Troncare** significa ignorare gli strati con $\sigma_i$ sotto una soglia. **Regolarizzare** significa sostituire $\tfrac1{\sigma_i}$ con $\tfrac{\sigma_i}{\sigma_i^2+\alpha}$: per $\sigma_i$ grande non cambia quasi nulla, per $\sigma_i$ piccolo il fattore si spegne con dolcezza.

::: approfondimento Ricostruzione di un'immagine mossa
Una foto mossa è l'immagine nitida moltiplicata per una matrice, che sostituisce ogni punto con una media dei vicini. Conoscendo il movimento la matrice è nota, e sembrerebbe bastare l'inversa. Il risultato di quell'inversa è un mare di puntini senza forma. La sfocatura cancella quasi del tutto i dettagli fini, cioè ha valori singolari piccolissimi in quelle direzioni, e il ritorno li ingrandisce insieme al rumore del sensore. Con la regolarizzazione si ottiene un'immagine più nitida della foto e meno dell'originale. Il telescopio Hubble, lanciato con uno specchio difettoso nel 1990, fu usato per tre anni con tecniche di questa famiglia, in attesa della riparazione.
:::

## Le dimostrazioni {#dimostrazione}

**Il limite sull'errore.** Per linearità $A\vect{\delta}=\vect{\beta}$, quindi $\vect{\delta}=A^{-1}\vect{\beta}$. I valori singolari di $A^{-1}$ sono gli inversi di quelli di $A$, e il più grande è $\tfrac1{\sigma_n}$: $\lVert\vect{\delta}\rVert\le\tfrac1{\sigma_n}\lVert\vect{\beta}\rVert$. D'altra parte $\lVert\vect{b}\rVert=\lVert A\vect{x}\rVert\le\sigma_1\lVert\vect{x}\rVert$, cioè $\tfrac1{\lVert\vect{x}\rVert}\le\tfrac{\sigma_1}{\lVert\vect{b}\rVert}$. Moltiplicando le due disuguaglianze si ottiene la tesi. $\square$

**Il caso peggiore si raggiunge.** Se $\vect{b}$ ha la direzione di $\vect{u}_1$ e l'errore $\vect{\beta}$ quella di $\vect{u}_n$, allora $\lVert\vect{x}\rVert=\tfrac{\lVert\vect{b}\rVert}{\sigma_1}$ e $\lVert\vect{\delta}\rVert=\tfrac{\lVert\vect{\beta}\rVert}{\sigma_n}$: le due disuguaglianze diventano uguaglianze. $\square$

**Perché evitare le equazioni normali.** Gli autovalori di $A^{\mathsf T}A$ sono i $\sigma_i^2$, quindi $\kappa(A^{\mathsf T}A)=\kappa(A)^2$. Un problema che costava sei cifre ne costa dodici. $\square$

## Esempi svolti {#esempi}

::: esempio Compressione di un'immagine
Per una foto di $1000\times 800$ pixel si conservano $50$ strati. Quanto si risparmia?

**Il conto.** $50\cdot(1000+800+1)=90\,050$ numeri al posto di $800\,000$: circa l'$11\%$.

**Il pareggio.** Il metodo conviene finché $k<\tfrac{mn}{m+n+1}\approx 444$.

**Quando funziona.** Grandi zone uniformi e linee orizzontali o verticali richiedono pochi strati. Una diagonale netta ne richiede moltissimi, perché ogni riga è diversa dalle altre. I formati comuni per le immagini usano altre basi, pensate per l'occhio e più economiche.
:::

::: esempio Previsione di un voto
Due tendenze, avventura e romanticismo. Tre film le contengono così: $(1;\,0)$, $(0{,}8;\,0{,}2)$, $(0;\,1)$. Un'utente ha dato $2$ al primo film e $4$ al terzo. Che voto darebbe al secondo?

**I gusti.** Il primo e il terzo film sono «puri», quindi il suo vettore di gusti è $(2,4)$.

**La stima.** $0{,}8\cdot2+0{,}2\cdot4=2{,}4$.

**La realtà.** Nessuno conosce in anticipo le tendenze, e la tabella ha più caselle vuote che piene. Si cercano $F$ e $G$ che riproducano bene i voti noti, e in quel caso la decomposizione va sostituita con un procedimento che ignori i vuoti. L'idea del rango basso resta il motore di tutto. Resta anche il rischio: un sistema che propone soltanto ciò che somiglia al passato restringe a poco a poco il panorama.
:::

::: esempio Troncamento di una direzione instabile
Per il sistema dell'esperimento, con dato $5{,}51$, confrontare la soluzione esatta e quella con uno strato solo.

**L'esatta.** $(0{,}92;\;1{,}10)$, molto sensibile al dato.

**Con uno strato.** $\vect{v}_1\approx(0{,}773;\;0{,}634)$, $\sigma_1\approx 5{,}05$. Poiché la matrice è simmetrica con autovalore positivo dominante, $\vect{u}_1=\vect{v}_1$, e $\vect{u}_1\cdot\vect{b}\approx 7{,}11$. La soluzione è $\tfrac{7{,}11}{5{,}05}\vect{v}_1\approx(1{,}09;\;0{,}89)$.

**Il bilancio.** Lo scarto nelle equazioni è di circa un centesimo, quanto l'incertezza del dato. La soluzione troncata cambia di un millesimo passando da $5{,}5$ a $5{,}51$, quella esatta di un decimo. Si è scambiata una piccola imprecisione sicura con una grande e imprevedibile.
:::

```python Una figura ricostruita strato dopo strato
from math import sqrt

figura = ["................", "....########....", "..##........##..", ".#...##..##...#.",
          ".#............#.", ".#..#......#..#.", ".#...######...#.", "..##........##..",
          "....########....", "................"]
A = [[1.0 if c == "#" else 0.0 for c in r] for r in figura]

def strato(A):
    v = [1 / (j + 1.7) for j in range(len(A[0]))]
    for _ in range(400):
        u = [sum(a * b for a, b in zip(r, v)) for r in A]
        v = [sum(r[j] * p for r, p in zip(A, u)) for j in range(len(v))]
        l = sqrt(sum(x * x for x in v)) or 1.0
        v = [x / l for x in v]
    u = [sum(a * b for a, b in zip(r, v)) for r in A]          # contiene già sigma
    return u, v

resto, S, totale = A, [[0.0] * 16 for _ in range(10)], sum(x for r in A for x in r)
for k in range(1, 6):
    u, v = strato(resto)
    S = [[s + p * q for s, q in zip(r, v)] for r, p in zip(S, u)]
    resto = [[a - p * q for a, q in zip(r, v)] for r, p in zip(resto, u)]
    quota = 100 * (1 - sum(x * x for r in resto for x in r) / totale)
    if k in (1, 3, 5):
        print(f"k = {k}   {quota:.1f}%")
        print("\n".join("".join("#" if x > .5 else "." for x in r) for r in S))
>>> uscita
k = 1   58.5%
................
.#..########..#.
................
.....######.....
................
................
.#..########..#.
................
.#..########..#.
................
k = 3   90.6%
................
....########....
..##........##..
.#...##..##...#.
.#............#.
.#............#.
.#..########..#.
..##........##..
....########....
................
k = 5   100.0%
................
....########....
..##........##..
.#...##..##...#.
.#............#.
.#..#......#..#.
.#...######...#.
..##........##..
....########....
................
```

Il primo strato coglie soltanto le due direzioni prevalenti, il terzo mostra già un volto, il quinto è esatto: la figura è simmetrica e ha rango $5$. Conservarlo costa $5\cdot27=135$ numeri contro $160$, un risparmio modesto, perché il disegno è piccolo. Il guadagno cresce con le dimensioni.

## Gli errori tipici {#errori}

::: errore Condizionamento giudicato dal determinante
$0{,}1\,I$ in dimensione $20$ ha determinante $10^{-20}$ e condizionamento $1$: si inverte senza alcun rischio. La matrice dell'esperimento ha determinante $-0{,}25$ e condizionamento $102$.
:::

::: errore Verifica per sostituzione
Con una matrice mal condizionata una soluzione molto sbagliata può soddisfare le equazioni quasi perfettamente. Nell'esempio due soluzioni che differiscono di circa due decimi danno termini noti uguali a meno di un centesimo circa.
:::

::: errore Condizionamento attribuito all'algoritmo
Il condizionamento appartiene al problema. Un algoritmo perfetto, con dati imprecisi, darebbe la stessa incertezza. Per migliorare occorrono altre misure, scelte in modo che le righe della matrice puntino in direzioni ben diverse.
:::

## Esercizi {#esercizi}

::: esercizio Numero di condizionamento di matrici semplici [base]
Calcola $\kappa$ per $\begin{pmatrix}100&0\\0&0{,}5\end{pmatrix}$ e per una rotazione.
>>> soluzione
**La diagonale.** $\tfrac{100}{0{,}5}=200$.
---
**La rotazione.** Tutti i valori singolari sono $1$, quindi $\kappa=1$. Le rotazioni conservano gli errori senza ingrandirli, e per questo gli algoritmi affidabili le usano volentieri.
:::

::: esercizio Numero di strati conveniente [base]
Un'immagine è $600\times 400$. Quanti strati si possono conservare usando al massimo un quinto dei numeri di partenza?
>>> soluzione
**Il limite.** $\tfrac{240\,000}5=48\,000$ numeri.
---
**Gli strati.** Ciascuno ne chiede $1001$: $\tfrac{48\,000}{1001}\approx 47{,}95$, quindi $47$.
:::

::: esercizio Perdita di cifre significative [medio]
I dati di un sistema hanno sei cifre affidabili e $\kappa\approx 3\cdot10^4$. Quante cifre della soluzione sono credibili? E se si passa dalle equazioni normali in un calcolo con sei cifre?
>>> soluzione
**La perdita.** $\log_{10}(3\cdot10^4)\approx 4{,}5$: restano una o due cifre.
---
**Con le equazioni normali.** $\kappa^2\approx 9\cdot10^8$: si perdono nove cifre su sei, cioè il risultato è privo di valore.
:::

::: esercizio Regolarizzazione di Tikhonov [medio]
Con $\sigma_1=10$, $\sigma_2=0{,}01$ e $\alpha=0{,}01$ confronta $\tfrac1{\sigma_i}$ e $\tfrac{\sigma_i}{\sigma_i^2+\alpha}$.
>>> soluzione
**Il primo.** $0{,}1$ contro $\tfrac{10}{100{,}01}\approx 0{,}09999$: nessuna differenza pratica.
---
**Il secondo.** $100$ contro $\tfrac{0{,}01}{0{,}0101}\approx 0{,}99$: l'ingrandimento degli errori si riduce di cento volte.
---
**Il passaggio.** La transizione avviene attorno a $\sigma=\sqrt\alpha=0{,}1$, che fa quindi da soglia morbida.
:::

::: esercizio Scelta ottimale di due misure [avanzato]
Si possono misurare due combinazioni $\cos\theta_i\,x+\sin\theta_i\,y$ con $\theta_1=0$ e $\theta_2=\theta$ a scelta. Per quale $\theta$ il condizionamento è migliore, e quanto vale in generale?
>>> soluzione
**La matrice.** $A=\begin{pmatrix}1&0\\\cos\theta&\sin\theta\end{pmatrix}$, $AA^{\mathsf T}=\begin{pmatrix}1&\cos\theta\\\cos\theta&1\end{pmatrix}$.
---
**I valori.** Autovalori $1\pm|\cos\theta|$, quindi $\kappa=\sqrt{\tfrac{1+|\cos\theta|}{1-|\cos\theta|}}$.
---
**Il migliore.** $\theta=90°$ dà $\kappa=1$. Per $\theta=10°$, $\cos\theta\approx 0{,}985$ e $\kappa\approx 11{,}4$.
---
**Il senso.** Chi localizza un punto con due antenne vuole vederlo da direzioni perpendicolari. Il navigatore satellitare sceglie per la stessa ragione satelliti sparsi nel cielo.
:::

## Hai capito? {#domande}

::: domanda Decadimento dei valori singolari e compressione
I valori singolari di una matrice $100\times 100$ sono $1,\,\tfrac12,\,\tfrac14,\,\tfrac18,\dots$, ognuno la metà del precedente. Che cosa si può dire?
( ) È facile da comprimere e da invertire. | L'inversione richiede di dividere per $2^{-99}$: con sedici cifre è senza speranza.
(x) È facile da comprimere e pessima da invertire. | Pochi strati bastano, e $\kappa=2^{99}$.
( ) È difficile da comprimere e facile da invertire. | Sarebbe il caso di valori tutti simili.
:::

::: domanda Invarianza del condizionamento per scala
Si moltiplicano tutte le equazioni di un sistema per $1000$. Che cosa succede a $\kappa$?
(x) Resta uguale. | Tutti i valori singolari crescono dello stesso fattore, e il rapporto si conserva.
( ) Cresce di mille volte. | Cresce $\sigma_1$, e anche $\sigma_n$.
( ) Diminuisce, perché i numeri sono più grandi. | La grandezza dei numeri è indifferente: conta il loro rapporto.
:::

::: domanda Interpretazione dei fattori latenti
In un sistema di raccomandazione il terzo fattore latente ha valori alti per film molto diversi fra loro. Che cosa si conclude?
( ) Che il calcolo è sbagliato. | Il fattore riduce l'errore sui voti, e può farlo senza avere un nome.
(x) Che un fattore può mescolare più tendenze. | Il metodo cerca direzioni ortogonali e utili a ricostruire i dati; l'interpretazione è un'aggiunta nostra.
( ) Che quei film piacciono a tutti. | Un gradimento comune starebbe nel primo strato.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Valori singolari che scendono in fretta: compressione facile, inversione pericolosa.
- $k$ strati costano $k(m+n+1)$ numeri.
- I fattori latenti sono direzioni utili a ricostruire i dati, ricavate dai dati stessi.
- $\kappa=\sigma_1/\sigma_n$ dice quanto può crescere l'errore relativo, e $\log_{10}\kappa$ quante cifre si perdono.
- Troncare e regolarizzare rinunciano a ciò che i dati non sanno dire.
:::

**Prima di questa lezione**: [Calcolo della decomposizione e pseudoinversa](unit:decomposizione-ai-valori-singolari-3).

**Dopo questa lezione**: [Numeri complessi e prodotto tensoriale](unit:spazi-complessi-e-prodotto-tensoriale-1).

**Per approfondire**: Y. Koren, R. Bell e C. Volinsky, «Matrix Factorization Techniques for Recommender Systems», *Computer*, 2009; P. C. Hansen, *Discrete Inverse Problems*.

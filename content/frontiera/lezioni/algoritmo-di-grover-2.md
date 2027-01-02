---
unit: algoritmo-di-grover-2
titolo: Interpretazione geometrica
sottotitolo: Tutta la ricerca sta in un piano, e ogni passo è lo stesso angolo
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Numero ottimale di iterazioni
La ricerca di Grover su $64$ casi va fermata dopo $6$ passi: a quel punto la soluzione esce il $99{,}7\%$ delle volte. Dopo $12$ passi esce meno di una volta su mille. Come si calcola il numero giusto, senza simulare lo stato intero, che per $60$ qubit non entrerebbe in nessun calcolatore?
:::

Basta accorgersi che lo stato non esplora mai lo spazio enorme in cui vive. Tutte le soluzioni hanno sempre la stessa ampiezza, e così tutti gli altri casi: due numeri descrivono ogni istante della ricerca. Due numeri i cui quadrati, pesati, danno $1$ sono un punto su una circonferenza, e ogni passo sposta quel punto dello stesso angolo.

## L'idea in parole {#idea}

::: idea Due specchi
Fra due specchi verticali che formano un angolo di $10°$, metti una candela. L'immagine nel primo specchio, riflessa poi nel secondo, risulta girata di $20°$: il doppio dell'angolo fra gli specchi, da qualunque punto si parta. Ripetendo la coppia di riflessioni si gira ancora di $20°$, sempre nello stesso verso.
:::

I due tempi di un passo di ricerca sono due riflessioni. La scatola riflette rispetto alla direzione «nessuna soluzione», il ribaltamento attorno alla media riflette rispetto allo stato uniforme. Insieme sono una rotazione.

L'analogia ha due limiti.

- Le immagini negli specchi si vedono tutte insieme. Lo stato è uno solo, e di volta in volta sta in una posizione.
- Gli specchi stanno nello spazio ordinario. Qui il piano è immerso in uno spazio con $2^n$ dimensioni, e lo stato ne occupa due.

## L'esperimento guidato {#esperimento}

Nel laboratorio la freccia è lo stato. L'asse orizzontale raccoglie i casi sbagliati, quello verticale le soluzioni. A destra la probabilità di riuscire, passo dopo passo.

::: previsione Effetto del numero di soluzioni
Con $64$ casi e una soluzione servono $6$ passi. Se le soluzioni diventano quattro, quanti passi servono per arrivare al massimo?
( ) Sei: la soluzione da trovare è sempre una.
(x) Tre.
( ) Uno e mezzo, quindi due.
( ) Ventiquattro.
>>> esito
L'angolo di partenza raddoppia, perché dipende dalla radice della quota di soluzioni, e la freccia arriva in cima in metà dei passi: tre, con probabilità del $96\%$. Ricorda il numero $\sqrt{N/M}$: quadruplicare $M$ dimezza il lavoro.
:::

::: laboratorio ricerca
{"vista":"piano","qubit":6,"buoni":1,"passi":2}
---
Porta la freccia il più vicino possibile alla verticale, poi continua: dopo quanti passi torna quasi orizzontale? Aumenta le soluzioni fino a $16$ su $64$: che cosa ha di speciale quel caso? E con $32$?
:::

La freccia si ferma soltanto a multipli dispari dell'angolo di partenza. Può quindi saltare la verticale senza toccarla, e la probabilità massima è di solito vicina a $1$ senza raggiungerlo.

## Il formalismo {#formalismo}

Fra $N$ casi ce ne sono $M$ buoni. Raccogliamo le due famiglie in due stati:

$$\ket B=\frac1{\sqrt M}\sum_{f(x)=1}\ket x,\qquad\ket C=\frac1{\sqrt{N-M}}\sum_{f(x)=0}\ket x.$$

Sono perpendicolari, e lo stato uniforme è una loro combinazione, $\ket u=\sin\theta\,\ket B+\cos\theta\,\ket C$, con

$$\sin\theta=\sqrt{\frac MN}.$$

**La scatola** cambia segno a $\ket B$ e lascia $\ket C$: è la riflessione rispetto all'asse orizzontale, e porta un angolo $\alpha$ in $-\alpha$. **Il ribaltamento** $2\ket u\bra u-I$ è la riflessione rispetto a $\ket u$, che sta all'angolo $\theta$: porta $\beta$ in $2\theta-\beta$. Uno dopo l'altro: $\alpha\to-\alpha\to2\theta+\alpha$.

::: lettura La freccia dopo k passi
{"w":360,"h":232,"items":[{"t":"line","p":[50,214,260,214],"c":"muted","w":1.4},{"t":"line","p":[60,224,60,20],"c":"muted","w":1.4},{"t":"poly","pts":[[236.0,214.0],[235.8,204.8],[235.0,195.6],[233.8,186.5],[232.2,177.4],[230.0,168.4],[227.4,159.6],[224.3,150.9],[220.8,142.4],[216.8,134.1],[212.4,126.0],[207.6,118.1],[202.4,110.5],[196.8,103.2],[190.8,96.2],[184.5,89.5],[177.8,83.2],[170.8,77.2],[163.5,71.6],[155.9,66.4],[148.0,61.6],[139.9,57.2],[131.6,53.2],[123.1,49.7],[114.4,46.6],[105.6,44.0],[96.6,41.8],[87.5,40.2],[78.4,39.0],[69.2,38.2],[60.0,38.0]],"c":"muted","w":1.2},{"t":"arrow","p":[60,214,232.2,177.4],"c":"force2","w":3,"parte":"t"},{"t":"arrow","p":[60,214,202.4,110.5],"c":"force","w":3,"parte":"g"},{"t":"arrow","p":[60,214,148.0,61.6],"c":"force","w":3,"parte":"g"},{"t":"poly","pts":[[133.9,214.0],[133.9,213.0],[133.9,212.1],[133.9,211.1],[133.8,210.1],[133.8,209.2],[133.7,208.2],[133.6,207.2],[133.5,206.3],[133.4,205.3],[133.3,204.4],[133.2,203.4],[133.0,202.4],[132.9,201.5],[132.7,200.5],[132.5,199.6],[132.3,198.6]],"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[152.8,209.2],"s":"θ","size":15,"c":"force2","i":true,"parte":"t"},{"t":"poly","pts":[[156.4,193.5],[155.8,191.0],[155.2,188.5],[154.5,186.0],[153.7,183.5],[152.9,181.1],[152.0,178.7],[151.1,176.3],[150.0,173.9],[149.0,171.6],[147.8,169.3],[146.6,167.0],[145.4,164.7],[144.0,162.5],[142.7,160.3],[141.2,158.2],[139.7,156.1]],"c":"force","w":1.8,"parte":"g"},{"t":"text","p":[167.7,171.0],"s":"2θ","size":15,"c":"force","i":true,"parte":"g"},{"t":"poly","pts":[[159.7,141.6],[157.7,139.0],[155.7,136.5],[153.7,134.0],[151.6,131.6],[149.4,129.2],[147.1,126.9],[144.8,124.6],[142.4,122.4],[140.0,120.3],[137.5,118.3],[135.0,116.3],[132.4,114.3],[129.8,112.5],[127.1,110.7],[124.4,109.0],[121.6,107.3]],"c":"force","w":1.8,"parte":"g"},{"t":"text","p":[155.4,113.1],"s":"2θ","size":15,"c":"force","i":true,"parte":"g"},{"t":"text","p":[244.8,180.6],"s":"partenza","size":14,"c":"ax","a":"start"},{"t":"text","p":[213.5,110.4],"s":"un passo","size":14,"c":"ax","a":"start"},{"t":"text","p":[156.4,59.0],"s":"due passi","size":14,"c":"ax","a":"start"},{"t":"text","p":[60,18],"s":"soluzioni","size":14.5,"c":"accent","parte":"b"},{"t":"text","p":[266,219],"s":"il resto","size":14.5,"c":"muted","a":"start"}]}
---
$$\ket{\psi_k}=\parte{b}{\sin\bigl((2k+1)\theta\bigr)\ket B}+\cos\bigl((2k+1)\theta\bigr)\ket C$$

[t] $\theta$ : l'angolo di partenza: piccolo, se le soluzioni sono poche
[g] $2\theta$ : quanto gira ogni passo, sempre uguale
[b] $\sin\bigl((2k+1)\theta\bigr)$ : l'ampiezza sulle soluzioni: il suo quadrato è la probabilità di riuscire
:::

::: legge Probabilità e numero di passi
Dopo $k$ passi la lettura è una soluzione con probabilità $P_k=\sin^2\bigl((2k+1)\theta\bigr)$, dove $\sin^2\theta=\tfrac MN$. Il massimo si raggiunge per il $k$ intero più vicino a $\tfrac\pi{4\theta}-\tfrac12$. Se $M$ è molto più piccolo di $N$, sono circa $\tfrac\pi4\sqrt{\tfrac NM}$ passi.
:::

La soluzione letta è una delle $M$, scelta a caso. Per averle tutte bisogna ripetere, oppure escludere dalla scatola quelle già trovate.

**Tre casi particolari.** Con $\tfrac MN=\tfrac14$ l'angolo è $30°$, e un passo porta esattamente a $90°$: la risposta è certa. Con $\tfrac MN=\tfrac12$ l'angolo è $45°$ e ogni passo salta di $90°$: la probabilità resta $\tfrac12$. Oltre la metà conviene tirare a sorte, oppure aggiungere un qubit che raddoppia $N$ con casi tutti sbagliati.

**Quanto deve essere precisa la macchina.** Con un milione di casi e una soluzione ogni passo gira di poco più di un decimo di grado. Se le porte sbagliano ogni volta di un millesimo di grado, dopo $785$ passi la freccia è fuori posto di meno di un grado, e la probabilità ne risente appena. Un qubit che perde la sua fase fa molto peggio: porta lo stato fuori dal piano, e nessun passo successivo ve lo riporta.

::: approfondimento Ricerca con probabilità unitaria
Se si conosce $M$, l'ultimo passo si può accorciare. Al posto dei due segni meno si usano due fasi $e^{i\varphi}$ scelte in modo che la rotazione finale copra esattamente l'angolo che manca. La certezza costa al più una domanda in più. Per una singola soluzione il guadagno è minimo: già con mille casi la probabilità di sbagliare è sotto uno su mille, e i guasti della macchina pesano molto di più.
:::

## Le dimostrazioni {#dimostrazione}

**Il piano è chiuso.** La scatola porta $\ket B$ in $-\ket B$ e $\ket C$ in $\ket C$. Il ribaltamento porta uno stato $\ket\psi$ in $2\braket u\psi\ket u-\ket\psi$, che è una combinazione di $\ket u$ e $\ket\psi$. Il piano di $\ket B$ e $\ket C$ contiene $\ket u$, quindi nessuno dei due tempi ne porta fuori. $\square$

**L'angolo.** Scriviamo $\ket\psi=\sin\alpha\,\ket B+\cos\alpha\,\ket C$. Dopo la scatola l'angolo è $-\alpha$. Il ribaltamento lascia fermo $\ket u$ e cambia segno alla direzione perpendicolare: è la riflessione rispetto alla retta all'angolo $\theta$, che porta $\beta$ in $2\theta-\beta$. Con $\beta=-\alpha$ si ottiene $\alpha+2\theta$. Si parte da $\theta$, quindi dopo $k$ passi l'angolo è $(2k+1)\theta$. $\square$

**La garanzia.** Fra gli angoli $(2k+1)\theta$, distanti $2\theta$ uno dall'altro, ce n'è uno che dista da $90°$ al più $\theta$. In quel punto l'ampiezza su $\ket C$ vale al più $\sin\theta$, e la probabilità di sbagliare al più $\sin^2\theta=\tfrac MN$. Con una sola soluzione si ritrova $1-\tfrac1N$. $\square$

## Esempi svolti {#esempi}

::: esempio Ricerca fra sessantaquattro casi
$N=64$, $M=1$. Trova l'angolo, il numero di passi e la probabilità.

**L'angolo.** $\sin\theta=\tfrac18$: $\theta\approx7{,}18°$.

**I passi.** $\tfrac{90°}{2\theta}-\tfrac12\approx6{,}27-0{,}5=5{,}77$: si arrotonda a $6$.

**La probabilità.** $13\cdot7{,}18°\approx93{,}4°$, e $\sin^293{,}4°\approx0{,}997$. Con $12$ passi l'angolo è circa $179{,}5°$: la freccia è di nuovo orizzontale.
:::

::: esempio Stima errata del numero di soluzioni
Prepari la ricerca per una soluzione su $1024$ casi, e in realtà sono quattro. Che cosa succede?

**I passi previsti.** $\tfrac\pi4\cdot32\approx25$.

**L'angolo vero.** $\sin\theta=\tfrac{2}{32}=\tfrac1{16}$: $\theta\approx3{,}583°$.

**Il risultato.** $51\cdot3{,}583°\approx182{,}7°$, e $\sin^2182{,}7°\approx0{,}002$. La macchina ha lavorato bene e la freccia è passata oltre, fino a terra. Con dodici passi si aveva quasi la certezza.
:::

::: esempio Ritrovamento di tutte le soluzioni
Fra $4096$ casi ci sono $3$ soluzioni, e le vuoi tutte. Quante domande, escludendo di volta in volta quelle trovate?

**La prima.** $\tfrac\pi4\sqrt{4096/3}\approx29$ passi.

**La seconda e la terza.** $\tfrac\pi4\sqrt{4096/2}\approx36$ e $\tfrac\pi4\sqrt{4096}\approx50$.

**La lettura.** In tutto circa $115$ domande, contro le $4096$ di una ricerca ordinaria completa. L'ultima è la più cara.
:::

```python La formula contro lo stato intero
from math import asin, pi, sin, sqrt

def stato(N, M, k):
    """Segue tutte le ampiezze, passo per passo."""
    a = [1 / sqrt(N)] * N
    for _ in range(k):
        a = [-x if i < M else x for i, x in enumerate(a)]      # le prime M sono le soluzioni
        m = sum(a) / N
        a = [2 * m - x for x in a]
    return sum(x * x for x in a[:M])

print("     N   M  passi  formula  stato intero")
for N, M in ((64, 1), (64, 4), (64, 16), (1024, 1), (4096, 3), (65536, 1)):
    angolo = asin(sqrt(M / N))
    k = round(pi / (4 * angolo) - 0.5)
    p = sin((2 * k + 1) * angolo) ** 2
    print(f"{N:6} {M:3} {k:6}  {p:.5f}  {stato(N, M, k):.5f}")

angolo = asin(2 / 32)
print(f"25 passi con 4 soluzioni invece di 1: {sin(51 * angolo) ** 2:.4f}")
>>> uscita
     N   M  passi  formula  stato intero
    64   1      6  0.99659  0.99659
    64   4      3  0.96132  0.96132
    64  16      1  1.00000  1.00000
  1024   1     25  0.99946  0.99946
  4096   3     29  0.99932  0.99932
 65536   1    201  0.99999  0.99999
25 passi con 4 soluzioni invece di 1: 0.0023
```

La formula e lo stato intero coincidono. L'ultima riga è l'esempio del numero di soluzioni sbagliato.

## Gli errori tipici {#errori}

::: errore Angolo di partenza e angolo di rotazione
Ogni passo gira di $2\theta$, e si parte da $\theta$. Chi divide $90°$ per $\theta$ trova il doppio dei passi, e la freccia torna a terra.
:::

::: errore Arrotondamento per eccesso
Conta la distanza da $90°$. Con $N=8$ il valore calcolato è $1{,}67$ e due passi vanno bene; con $N=5$ è $1{,}19$, e un passo dà il $97\%$ contro il $54\%$ di due.
:::

::: errore Difficoltà attribuita a più soluzioni
La accorciano, purché si sappia quante sono. Il guaio nasce quando il numero è diverso da quello previsto, come nel secondo esempio.
:::

## Esercizi {#esercizi}

::: esercizio Soluzioni per una sola iterazione esatta [base]
Con $N=256$ quante soluzioni devono esserci perché un solo passo dia la certezza? E quale quota di soluzioni la dà con due passi?
>>> soluzione
**Un passo.** $3\theta=90°$, quindi $\sin^230°=\tfrac14$: $64$ soluzioni.
---
**Due passi.** $5\theta=90°$: $\sin^218°\approx0{,}0955$, circa il $9{,}5\%$. Su $256$ casi nessun numero intero lo realizza esattamente; con $24$ ci si va molto vicino.
:::

::: esercizio Iterazioni per un milione di casi [base]
Calcola i passi giusti per $N=10^6$ con $M=1$, $M=4$, $M=100$.
>>> soluzione
**La formula.** $\tfrac\pi4\sqrt{N/M}$, con radici $1000$, $500$, $100$.
---
**I valori.** Circa $785$, $392$ e $78$, sottraendo il mezzo passo di partenza.
:::

::: esercizio Ricerca interrotta a metà e ripetuta [medio]
Per $N$ grande e una soluzione, confronta due piani: una ricerca completa di $\tfrac\pi4\sqrt N$ passi, oppure ricerche più corte che arrivano a $45°$, ripetute finché una riesce. Quale fa meno domande in media?
>>> soluzione
**Le corte.** A $45°$ si arriva con metà dei passi, $\tfrac\pi8\sqrt N$, e la probabilità è $\tfrac12$: in media due ricerche, cioè $\tfrac\pi4\sqrt N$. È lo stesso costo.
---
**Meglio ancora.** Fermandosi all'angolo $\varphi$ il costo medio è $\tfrac{\varphi/2}{\sin^2\varphi}\sqrt N$, minimo per $\tan\varphi=2\varphi$, cioè $\varphi\approx66{,}8°$. Vale circa $0{,}69\sqrt N$: il $12\%$ in meno di $0{,}785\sqrt N$.
:::

::: esercizio Prevalenza di soluzioni [medio]
Il $90\%$ dei casi va bene. Che cosa succede con un passo di Grover? E se si aggiunge un qubit, chiamando buone soltanto le soluzioni con quel qubit a $1$?
>>> soluzione
**Un passo.** $\sin^2\theta=0{,}9$ dà $\theta\approx71{,}6°$, e $3\theta\approx214{,}7°$: probabilità $\sin^2214{,}7°\approx0{,}32$. Si peggiora molto rispetto a zero passi.
---
**Con un qubit in più.** La quota diventa $0{,}45$, l'angolo $42{,}1°$, e $3\theta\approx126{,}4°$: probabilità $0{,}65$. Il metodo diventa utilizzabile, e tirare a sorte resta migliore.
:::

::: esercizio Matrice dell'iterazione di Grover [avanzato]
Scrivi la matrice di $G$ nella base $\ket B,\ket C$ e verifica che è una rotazione di $2\theta$. Quali sono i suoi autovalori?
>>> soluzione
**Le due riflessioni.** La scatola è $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$. Con $s=\sin\theta$ e $c=\cos\theta$ il ribaltamento è $\begin{pmatrix}2s^2-1&2sc\\2sc&2c^2-1\end{pmatrix}=\begin{pmatrix}-\cos2\theta&\sin2\theta\\\sin2\theta&\cos2\theta\end{pmatrix}$.
---
**Il prodotto.** $G=\begin{pmatrix}\cos2\theta&\sin2\theta\\-\sin2\theta&\cos2\theta\end{pmatrix}$, che è una rotazione.
---
**Gli autovalori.** $e^{\pm2i\theta}$. Chi riesce a misurare quell'angolo conosce $\theta$, e quindi **quante** sono le soluzioni, senza trovarne nessuna. È un'applicazione della [stima di fase](unit:stima-di-fase-4). $\square$
:::

## Hai capito? {#domande}

::: domanda Riduzione a uno spazio bidimensionale
Perché bastano due numeri per descrivere lo stato di $n$ qubit durante la ricerca?
(x) Perché i casi della stessa famiglia hanno sempre ampiezze uguali. | Scatola e ribaltamento li trattano allo stesso modo.
( ) Perché ci sono soltanto due qubit che cambiano. | Cambiano le ampiezze di tutte le configurazioni.
( ) Perché gli altri numeri sono troppo piccoli per contare. | Sono piccoli, e tutti insieme portano quasi tutta la probabilità all'inizio.
:::

::: domanda Condizione per una risposta certa
In quale caso un solo passo trova una soluzione con certezza?
( ) Quando metà dei casi sono soluzioni. | La probabilità resta $\tfrac12$.
(x) Quando un quarto dei casi sono soluzioni. | Si parte da $30°$ e si arriva a $90°$.
( ) Quando c'è una sola soluzione. | Con una soluzione su mille un passo serve a poco.
:::

::: domanda Sensibilità a un'iterazione in eccesso
Per $N=10^6$ il numero giusto è $785$. Che cosa accade fermandosi a $786$?
( ) La probabilità torna a un milionesimo. | Per quello servono circa altri $785$ passi.
( ) La probabilità si dimezza. | Si dimezza dopo circa $390$ passi in più.
(x) Quasi nulla: l'angolo in più è circa un decimo di grado. | Vicino al massimo il seno cambia pochissimo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Lo stato resta in un piano, con gli assi «soluzioni» e «il resto».
- Si parte dall'angolo $\theta$, con $\sin^2\theta=\tfrac MN$, e ogni passo aggiunge $2\theta$.
- $P_k=\sin^2\bigl((2k+1)\theta\bigr)$, con il massimo dopo circa $\tfrac\pi4\sqrt{N/M}$ passi.
- Con un quarto di soluzioni un passo basta; con metà la ricerca è inutile.
:::

**Prima di questa lezione**: [Ricerca non strutturata](unit:algoritmo-di-grover-1); [Porte come rotazioni della sfera](unit:porte-a-un-qubit-2).

**Dopo questa lezione**: [Costruzione dell'oracolo](unit:algoritmo-di-grover-3).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezioni 4.2 e 4.4; M. Boyer, G. Brassard, P. Høyer, A. Tapp, «Tight bounds on quantum searching», 1998.

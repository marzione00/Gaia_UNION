---
unit: metodi-variazionali-vqe-e-qaoa-4
titolo: Mitigazione del rumore e limiti
sottotitolo: Ricavare il valore ideale da misure rumorose, il prezzo in esecuzioni e ciò che resta fuori portata
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Stima di un valore ideale da misure rumorose
Un circuito di sessanta porte dovrebbe dare $\langle Z\rangle=0{,}80$. Ogni porta sbaglia una volta su duecento, e la macchina risponde $0{,}59$. Ripetere un milione di volte dà $0{,}5922$ con quattro cifre sicure, tutte sbagliate allo stesso modo. Per la [correzione degli errori](unit:correzione-degli-errori-4) servirebbero centinaia di qubit per ognuno di quelli usati. Si può arrivare a $0{,}80$ con i soli dati rumorosi?
:::

Si può, a certe condizioni e pagando in esecuzioni. L'insieme di queste tecniche si chiama **mitigazione degli errori**. Funziona sulle medie, lascia sbagliate le singole letture, e il suo prezzo cresce in modo esponenziale con il numero dei guasti attesi.

## L'idea in parole {#idea}

::: idea Fotografie in una nebbia crescente
Un faro va fotografato in una giornata di nebbia. Togliere la nebbia è impossibile; aggiungerne altra, con una macchina del fumo, è facile. Si scatta con la nebbia naturale, con il doppio e con il triplo, e ogni volta si misura la luminosità del faro. I tre valori stanno su una curva che scende. Prolungandola **all'indietro**, fino a nebbia zero, si ottiene una stima della luminosità in una giornata limpida che nessuno ha mai visto.
:::

La nebbia è il rumore delle porte, la luminosità un valore medio, la macchina del fumo un modo per ripetere porte che si annullano fra loro.

L'analogia ha due limiti.

- La nebbia aggiunta è uguale a quella naturale. Il rumore amplificato può essere di tipo diverso da quello di partenza, e allora la curva conduce altrove.
- Se la nebbia è così fitta da nascondere il faro, tre fotografie nere sono inutili: prolungare una curva richiede che un segnale sia rimasto.

## L'esperimento guidato {#esperimento}

Il laboratorio misura lo stesso valore medio con il rumore naturale, doppio e triplo, e prolunga la curva scelta fino a zero. Accanto indica l'errore sistematico e l'incertezza della stima.

::: previsione Retta o parabola
Con misure ideali la retta dà $0{,}719$ e la parabola $0{,}786$, più vicina al vero $0{,}80$. Con $1000$ esecuzioni per punto, quale delle due sbaglia di meno, in media?
( ) La parabola: segue meglio la curva.
(x) La retta.
( ) Sono pari.
>>> esito
La retta. La parabola combina i tre punti con i pesi $3$, $-3$, $1$, che triplicano le oscillazioni: la sua incertezza è $0{,}118$, contro $0{,}041$ della retta. Sommando errore sistematico e incertezza, la retta sbaglia tipicamente di $0{,}09$, la parabola di $0{,}12$. Oltre le duemila esecuzioni per punto il giudizio si rovescia.
:::

::: laboratorio variazioni
{"vista":"rumore","vero":0.8,"guasto":0.005,"porte":60,"colpi":1000,"modo":"retta","seme":1,"scelte":[{"nome":"sessanta porte","porte":60,"colpi":1000},{"nome":"un milione di esecuzioni","porte":60,"colpi":1000000},{"nome":"duecento porte","porte":200,"colpi":1000}]}
---
Premi più volte «Altre misure» con la retta, poi con la parabola: quale stima salta di più? Porta le esecuzioni a un milione e ripeti. Poi aumenta le porte fino a $200$: che cosa accade ai tre punti?
:::

L'esponenziale va meglio di entrambe, perché qui il rumore smorza davvero in modo esponenziale. In un esperimento la forma della curva è un'ipotesi, e va dichiarata insieme al risultato.

## Il formalismo {#formalismo}

::: definizione Mitigazione degli errori
La **mitigazione degli errori** è l'insieme dei metodi che stimano il valore medio ideale di una grandezza combinando i risultati di molti circuiti rumorosi, senza qubit aggiuntivi e senza correggere le singole esecuzioni.
:::

| metodo | che cosa occorre sapere | che cosa si paga |
|---|---|---|
| inversione della lettura | gli errori della lettura | poche esecuzioni in più |
| selezione per simmetria | una quantità conservata | le esecuzioni scartate |
| estrapolazione a rumore zero | come aumentare il rumore | incertezza più grande |
| cancellazione probabilistica | il rumore di ogni porta | un fattore esponenziale |

**La lettura.** Se uno $0$ viene letto $1$ con probabilità $a$, e un $1$ viene letto $0$ con probabilità $b$, il valore misurato è $\langle Z\rangle_{\text{mis}}=(1-a-b)\langle Z\rangle+(b-a)$. Le due probabilità si misurano preparando $\ket0$ e $\ket1$, e la formula si inverte.

**Come si aumenta il rumore.** Una porta $G$ si sostituisce con $G\,G^\dagger G$: in teoria è la stessa porta, in pratica sbaglia tre volte tanto. Ripiegando soltanto una parte delle porte si ottengono fattori intermedi. Altri gruppi allungano gli impulsi, o aggiungono porte casuali secondo il rumore misurato.

::: legge Pesi dell'estrapolazione
Con $k$ fattori di rumore distinti $x_1,\dots,x_k$ e valori $y_i$, il polinomio di grado $k-1$ per tutti i punti vale in zero

$$\sum_iw_iy_i,\qquad w_i=\prod_{j\neq i}\frac{x_j}{x_j-x_i}.$$

Se ogni $y_i$ ha varianza $\sigma^2$, la stima ha varianza $\sigma^2\sum_iw_i^2$.
:::

::: lettura Prolungamento fino a rumore zero
{"w":436,"h":212,"items":[{"t":"line","p":[41.6,178,419.0,178],"c":"muted","w":1.4},{"t":"line","p":[62,178,62,16.0],"c":"muted","w":1.4},{"t":"line","p":[62,43.0,408.8,43.0],"c":"muted","w":1.6,"dash":"5 5"},{"t":"poly","pts":[[164.0,80.0],[167.7,81.1],[171.5,82.2],[175.2,83.4],[179.0,84.5],[182.7,85.6],[186.4,86.6],[190.2,87.7],[193.9,88.8],[197.7,89.8],[201.4,90.8],[205.1,91.8],[208.9,92.8],[212.6,93.8],[216.4,94.8],[220.1,95.8],[223.8,96.7],[227.6,97.7],[231.3,98.6],[235.1,99.6],[238.8,100.5],[242.5,101.4],[246.3,102.3],[250.0,103.2],[253.8,104.0],[257.5,104.9],[261.2,105.7],[265.0,106.6],[268.7,107.4],[272.5,108.2],[276.2,109.1],[279.9,109.9],[283.7,110.7],[287.4,111.4],[291.2,112.2],[294.9,113.0],[298.6,113.7],[302.4,114.5],[306.1,115.2],[309.9,116.0],[313.6,116.7],[317.3,117.4],[321.1,118.1],[324.8,118.8],[328.6,119.5],[332.3,120.2],[336.0,120.9],[339.8,121.5],[343.5,122.2],[347.3,122.8],[351.0,123.5],[354.7,124.1],[358.5,124.7],[362.2,125.4],[366.0,126.0],[369.7,126.6],[373.4,127.2],[377.2,127.8],[380.9,128.4],[384.7,128.9],[388.4,129.5]],"c":"force","w":3,"parte":"m"},{"t":"poly","pts":[[62.0,43.0],[63.7,43.7],[65.4,44.4],[67.1,45.1],[68.8,45.8],[70.5,46.6],[72.2,47.3],[73.9,47.9],[75.6,48.6],[77.3,49.3],[79.0,50.0],[80.7,50.7],[82.4,51.4],[84.1,52.0],[85.8,52.7],[87.5,53.4],[89.2,54.0],[90.9,54.7],[92.6,55.4],[94.3,56.0],[96.0,56.7],[97.7,57.3],[99.4,57.9],[101.1,58.6],[102.8,59.2],[104.5,59.9],[106.2,60.5],[107.9,61.1],[109.6,61.7],[111.3,62.3],[113.0,63.0],[114.7,63.6],[116.4,64.2],[118.1,64.8],[119.8,65.4],[121.5,66.0],[123.2,66.6],[124.9,67.2],[126.6,67.8],[128.3,68.4],[130.0,68.9],[131.7,69.5],[133.4,70.1],[135.1,70.7],[136.8,71.2],[138.5,71.8],[140.2,72.4],[141.9,72.9],[143.6,73.5],[145.3,74.0],[147.0,74.6],[148.7,75.1],[150.4,75.7],[152.1,76.2],[153.8,76.8],[155.5,77.3],[157.2,77.9],[158.9,78.4],[160.6,78.9],[162.3,79.4],[164.0,80.0]],"c":"force2","w":3,"dash":"6 5","parte":"z"},{"t":"circle","p":[164,80.0,6],"c":"force","parte":"m"},{"t":"text","p":[164,200],"s":"1×","size":15,"c":"muted"},{"t":"circle","p":[266,106.8,6],"c":"force","parte":"m"},{"t":"text","p":[266,200],"s":"2×","size":15,"c":"muted"},{"t":"circle","p":[368,126.3,6],"c":"force","parte":"m"},{"t":"text","p":[368,200],"s":"3×","size":15,"c":"muted"},{"t":"circle","p":[62,43.0,7],"c":"force2","parte":"z"},{"t":"text","p":[62,200],"s":"0","size":15,"c":"muted"},{"t":"text","p":[330,88],"s":"misurati","size":15,"c":"force","parte":"m"},{"t":"text","p":[76,24],"s":"prolungato","size":15,"c":"force2","a":"start","parte":"z"},{"t":"text","p":[404,34],"s":"valore vero","size":14.5,"c":"muted","a":"end"}]}
---
$$\parte{z}{y(0)}\approx3\,\parte{m}{y(1)}-3\,\parte{m}{y(2)}+\parte{m}{y(3)}$$

[m] $y(1),y(2),y(3)$ : i valori misurati con il rumore naturale, doppio e triplo
[z] $y(0)$ : il valore a rumore zero, che nessuna macchina ha misurato: dipende dalla curva scelta
:::

::: legge Costo della cancellazione probabilistica
Se ogni porta è seguita da un rovesciamento con probabilità $p$, il valore ideale si ottiene inserendo rovesciamenti a caso e cambiando segno a una parte dei risultati. Con $m$ porte le esecuzioni necessarie aumentano del fattore

$$\Bigl(\frac1{1-2p}\Bigr)^{2m}\approx e^{4pm}.$$
:::

**Il limite.** Il numero che conta è $\lambda=pm$, i guasti attesi in un'esecuzione. Con $\lambda=0{,}3$ il fattore è $3{,}3$, con $\lambda=1$ è $55$, con $\lambda=5$ mezzo miliardo. Un teorema del $2024$ ha chiuso la porta alle speranze generali: per i circuiti peggiori i metodi di mitigazione in uso richiedono un numero di esecuzioni che cresce più di ogni potenza della grandezza. La mitigazione sposta il confine di qualche guasto; per superarlo occorre la correzione.

**Bilancio dei metodi variazionali.** Quattro ostacoli si sommano: le letture per la precisione, gli altopiani, il rumore, e metodi ordinari molto maturi. Alla fine del $2026$ manca un caso, in chimica o in ottimizzazione, in cui un metodo variazionale abbia superato i migliori metodi ordinari su un problema utile. Restano due ruoli concreti: banco di prova per le macchine attuali, e preparazione dello stato iniziale per la [stima di fase](unit:stima-di-fase-4) su quelle future.

::: approfondimento Campionamento e diagonalizzazione
Una strada recente rovescia i compiti. La macchina quantistica serve soltanto a **suggerire** le configurazioni degli elettroni che contano; un calcolatore ordinario costruisce la matrice su quelle e ne trova il livello più basso. Il risultato è ancora un limite dall'alto, per il principio variazionale, e il rumore può al più suggerire configurazioni inutili. Nel $2025$ un gruppo di IBM e del centro RIKEN ha studiato così aggregati di ferro e zolfo con circuiti fino a $77$ qubit e migliaia di nodi del calcolatore Fugaku. Uno degli autori ha precisato che il lavoro lascia aperto il confronto con i migliori metodi ordinari.
:::

## Le dimostrazioni {#dimostrazione}

**I pesi.** Il polinomio per i $k$ punti è $y(x)=\sum_iy_i\prod_{j\neq i}\tfrac{x-x_j}{x_i-x_j}$: in $x_i$ tutti i termini si annullano tranne l'$i$-esimo, che vale $y_i$. In $x=0$ il prodotto diventa $\prod_{j\ne i}\tfrac{-x_j}{x_i-x_j}=\prod_{j\ne i}\tfrac{x_j}{x_j-x_i}$. I valori sono indipendenti, e la varianza di una somma pesata è la somma delle varianze per i quadrati dei pesi. $\square$

**La lettura.** Con $\text{Pr}(0)=\tfrac{1+z}2$, dove $z=\langle Z\rangle$, la probabilità di leggere $0$ è $(1-a)\tfrac{1+z}2+b\,\tfrac{1-z}2$, quella di leggere $1$ è $a\,\tfrac{1+z}2+(1-b)\tfrac{1-z}2$. La differenza è $(1-2a)\tfrac{1+z}2-(1-2b)\tfrac{1-z}2=(1-a-b)z+(b-a)$. $\square$

**La cancellazione.** Il rumore è $\Lambda(\rho)=(1-p)\rho+p\,X\rho X$. Si cerca una combinazione $\alpha\rho+\delta X\rho X$ che lo inverta: applicandola si ottiene $[\alpha(1-p)+\delta p]\rho+[\alpha p+\delta(1-p)]X\rho X$. Imponendo $1$ e $0$: $\alpha=\tfrac{1-p}{1-2p}$, $\delta=-\tfrac p{1-2p}$. Il coefficiente negativo impedisce di eseguirla come un'operazione fisica. Si procede per estrazione: con probabilità $p$ si inserisce una $X$ e si cambia segno al risultato, e alla fine si moltiplica tutto per $|\alpha|+|\delta|=\tfrac1{1-2p}$. Con $m$ porte i fattori si moltiplicano, e la varianza cresce con il loro quadrato. $\square$

## Esempi svolti {#esempi}

::: esempio Confronto fra tre curve di estrapolazione
I valori misurati sono $0{,}592$, $0{,}438$, $0{,}325$ con rumore naturale, doppio e triplo. Calcola la stima a rumore zero con la retta ai minimi quadrati, con la parabola e con l'esponenziale. Il vero è $0{,}80$.

**La retta.** I pesi sono $\tfrac43,\tfrac13,-\tfrac23$: $0{,}789+0{,}146-0{,}217=0{,}719$.

**La parabola.** $3\cdot0{,}592-3\cdot0{,}438+0{,}325=0{,}787$.

**L'esponenziale.** Il rapporto fra valori vicini è $0{,}74$ in tutti e due i casi. Un passo indietro: $\tfrac{0{,}592}{0{,}74}=0{,}80$.
:::

::: esempio Correzione della lettura
Preparando $\ket0$ si legge $1$ nell'$1\%$ dei casi, preparando $\ket1$ si legge $0$ nel $3\%$. Un circuito dà $\langle Z\rangle_{\text{mis}}=0{,}62$. Quanto vale quello ideale, e di quanto cresce l'incertezza?

**L'inversione.** $\tfrac{0{,}62-0{,}02}{0{,}96}=0{,}625$.

**L'incertezza.** Si divide per $0{,}96$: cresce del $4\%$. È la mitigazione più economica, e si usa quasi sempre.
:::

::: esempio Selezione per numero di elettroni
Una molecola con due elettroni è scritta su quattro qubit, uno per posto. L'$88\%$ delle letture ha due $1$. Che cosa si fa delle altre? Quali errori sfuggono?

**La selezione.** Le letture con uno o tre elettroni sono certamente sbagliate: si scartano, e servono $\tfrac1{0{,}88}\approx1{,}14$ volte le esecuzioni.

**Ciò che sfugge.** Due rovesciamenti opposti lasciano il numero uguale, e gli errori di fase sono invisibili a questo controllo.
:::

```qiskit Estrapolazione su un circuito rumoroso
import numpy as np
from itertools import product
from qiskit import QuantumCircuit
from qiskit.quantum_info import DensityMatrix, Kraus, Pauli, SparsePauliOp

def passi(n, quanti, pieghe):
    qc = QuantumCircuit(n)
    for _ in range(quanti):
        for q in range(n - 1):
            for _ in range(pieghe):         # 1, 3, 5: un numero dispari di CNOT uguali vale uno
                qc.cx(q + 1, q)
            qc.rz(-0.4, q)
            for _ in range(pieghe):
                qc.cx(q + 1, q)
        qc.rx(-0.4, range(n))
    return qc

def esegui(qc, p):
    guasto = Kraus([np.sqrt(1 - p if a + b == "II" else p / 15) * Pauli(a + b).to_matrix()
                    for a, b in product("IXYZ", repeat=2)])
    rho = DensityMatrix.from_label("0" * qc.num_qubits)
    for g in qc.data:
        posti = [qc.find_bit(q).index for q in g.qubits]
        rho = rho.evolve(g.operation, posti)
        if g.operation.name == "cx" and p > 0:
            rho = rho.evolve(guasto, posti)
    return rho.expectation_value(SparsePauliOp("IZII")).real

volte = np.array([1, 3, 5])
ideale = esegui(passi(4, 5, 1), 0)
print("errore  CNOT  misurato  retta   parabola  esponenziale  ideale")
for p in (0.002, 0.01, 0.03):
    y = np.array([esegui(passi(4, 5, k), p) for k in volte])
    retta, parabola = (np.polyval(np.polyfit(volte, y, g), 0) for g in (1, 2))
    esp = np.exp(np.polyval(np.polyfit(volte, np.log(y), 1), 0))
    print(f"{p:5.3f}    30   {y[0]:.4f}   {retta:.4f}  {parabola:.4f}    {esp:.4f}       {ideale:.4f}")
>>> uscita
errore  CNOT  misurato  retta   parabola  esponenziale  ideale
0.002    30   0.2797   0.2922  0.2943    0.2944       0.2944
0.010    30   0.2275   0.2578  0.2870    0.2937       0.2944
0.030    30   0.1350   0.1533  0.2193    0.2882       0.2944
```

Con porte buone tutte le curve funzionano. Quando il rumore cresce la stima si allontana comunque dal valore ideale, e la curva scelta pesa più dei dati.

## Gli errori tipici {#errori}

::: errore Estrapolazione senza indicare la curva
«Il valore a rumore zero è $0{,}79$» è un'affermazione incompleta. Lo stesso esperimento dà $0{,}72$ con una retta. Vanno dichiarati i fattori di rumore, la curva e l'incertezza.
:::

::: errore Mitigazione confusa con correzione
La correzione riporta lo **stato** sulla strada giusta durante il calcolo. La mitigazione aggiusta una **media** alla fine, e con un algoritmo che dà la risposta in una lettura sola, come quello di Shor, serve a poco.
:::

::: errore Valori fuori dall'intervallo
Una stima mitigata può dare $\langle Z\rangle=1{,}07$. Tagliarla a $1$ di nascosto introduce un errore sistematico: si riporta il numero con la sua incertezza.
:::

## Esercizi {#esercizi}

::: esercizio Estrapolazione con due punti [base]
Con rumore naturale si misura $0{,}90$, con rumore doppio $0{,}82$. Qual è la stima a rumore zero con una retta? Di quanto cresce la varianza?
>>> soluzione
**La stima.** $w_1=\tfrac2{2-1}=2$, $w_2=\tfrac1{1-2}=-1$: $2\cdot0{,}90-0{,}82=0{,}98$.
---
**La varianza.** $2^2+1^2=5$ volte. L'incertezza cresce di $\sqrt5\approx2{,}2$.
:::

::: esercizio Taratura della lettura [base]
Preparando $\ket0$ si legge $1$ nel $2\%$ dei casi, preparando $\ket1$ si legge $0$ nel $5\%$. Si misura $\langle Z\rangle_{\text{mis}}=0{,}30$. Ricava il valore corretto.
>>> soluzione
**I parametri.** $1-a-b=0{,}93$ e $b-a=0{,}03$.
---
**L'inversione.** $\tfrac{0{,}30-0{,}03}{0{,}93}\approx0{,}290$: la correzione può anche abbassare il valore.
:::

::: esercizio Costo per duecento e duemila porte [medio]
Con $p=0{,}002$, calcola il fattore della cancellazione probabilistica per $200$ e per $2000$ porte. Un esperimento da un minuto quanto durerebbe?
>>> soluzione
**Duecento porte.** $\left(\tfrac1{0{,}996}\right)^{400}\approx e^{1{,}60}\approx5$: cinque minuti.
---
**Duemila.** $\left(\tfrac1{0{,}996}\right)^{4000}\approx e^{16{,}0}\approx9$ milioni: diciassette anni.
:::

::: esercizio Fattori di rumore intermedi [medio]
Ripiegare una porta la fa contare tre volte. Quale frazione delle porte va ripiegata per avere un rumore $1{,}5$ volte quello naturale? E quali pesi hanno i fattori $1$, $1{,}5$, $2$ nell'estrapolazione con la parabola?
>>> soluzione
**La frazione.** $1+2f=1{,}5$ dà $f=\tfrac14$.
---
**I pesi.** $w_1=\tfrac{1{,}5}{0{,}5}\cdot\tfrac21=6$, $w_2=\tfrac1{-0{,}5}\cdot\tfrac2{0{,}5}=-8$, $w_3=\tfrac1{-1}\cdot\tfrac{1{,}5}{-0{,}5}=3$. La somma è $1$.
---
**Il prezzo.** $36+64+9=109$, contro $19$ con i fattori $1,2,3$. Punti troppo vicini rendono la stima fragile.
:::

::: esercizio Proprietà dei pesi [avanzato]
Mostra che i pesi soddisfano $\sum_iw_i=1$ e $\sum_iw_ix_i^r=0$ per $r=1,\dots,k-1$. Che cosa implica per un valore smorzato come $y(x)=y_0(1-ax+bx^2-\cdots)$?
>>> soluzione
**Le identità.** La formula è esatta per ogni polinomio di grado al più $k-1$, perché quello per $k$ punti è unico. Applicata a $y(x)=1$ dà $\sum_iw_i=1$; applicata a $y(x)=x^r$ dà $\sum_iw_ix_i^r=0^r=0$.
---
**La conseguenza.** I termini fino al grado $k-1$ spariscono, e resta un errore dell'ordine di $\lambda^k$, con $\lambda$ guasti attesi. Se $\lambda$ è piccolo ogni punto in più lo riduce molto; se $\lambda>1$ può peggiorarlo. $\square$
:::

## Hai capito? {#domande}

::: domanda Mitigazione e correzione
Quale affermazione distingue la mitigazione dalla correzione degli errori?
( ) La mitigazione funziona per circuiti di qualunque lunghezza. | Il suo costo cresce in modo esponenziale con i guasti attesi.
( ) La mitigazione usa più qubit fisici per ogni qubit del calcolo. | È la correzione a farlo.
(x) La mitigazione aggiusta le medie e paga in esecuzioni. | Le singole letture restano rumorose.
:::

::: domanda Effetto di molte esecuzioni
Si estrapola con una retta e si moltiplicano per cento le esecuzioni. Che cosa migliora?
( ) Tutto: con dati a volontà la retta arriva al valore vero. | La curva vera è diversa da una retta, e lo scarto resta.
(x) L'incertezza cala di dieci volte, l'errore sistematico resta. | Per ridurlo occorre una curva migliore o meno rumore.
( ) Nulla: il rumore delle porte è sempre lo stesso. | Le oscillazioni statistiche calano.
:::

::: domanda Scelta della tecnica
Un circuito ha in media sette guasti per esecuzione. Quale tecnica porta a un risultato affidabile?
( ) La sola inversione della lettura. | Corregge l'ultimo passo, e lascia i sette guasti.
(x) Codici di correzione degli errori, o un circuito più corto. | Con $\lambda=7$ il fattore è $e^{28}$: nessun numero ragionevole di esecuzioni basta.
( ) L'estrapolazione con una curva di grado alto. | I pesi crescono, e il segnale è ormai sepolto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La mitigazione stima un valore medio ideale da molti circuiti rumorosi, senza qubit in più.
- L'estrapolazione aumenta il rumore e prolunga la curva a zero; i pesi grandi ingrandiscono l'incertezza.
- Il costo cresce come $e^{4\lambda}$, con $\lambda$ guasti attesi per esecuzione.
- I metodi variazionali attendono ancora un caso utile in cui superino i migliori metodi ordinari.
:::

**Prima di questa lezione**: [Principio variazionale e VQE](unit:metodi-variazionali-vqe-e-qaoa-1); [Canali quantistici](unit:matrici-densita-e-canali-3); [Metriche di prestazione](unit:piattaforme-fisiche-4).

**Dopo questa lezione**: [Codifica dei dati](unit:apprendimento-automatico-quantistico-1).

**Per approfondire**: K. Temme, S. Bravyi, J. M. Gambetta, «Error mitigation for short-depth quantum circuits», *Physical Review Letters*, 2017; Y. Kim e altri, «Evidence for the utility of quantum computing before fault tolerance», *Nature*, 2023; Z. Cai e altri, «Quantum error mitigation», *Reviews of Modern Physics*, 2023; Y. Quek e altri, «Exponentially tighter bounds on limitations of quantum error mitigation», *Nature Physics*, 2024; J. Robledo-Moreno e altri, «Chemistry beyond the scale of exact diagonalization on a quantum-centric supercomputer», *Science Advances*, 2025.

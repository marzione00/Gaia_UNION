---
unit: algoritmo-di-grover-1
titolo: Ricerca non strutturata
sottotitolo: Un segno meno e un ribaltamento, ripetuti, fanno emergere la soluzione
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ricerca in un elenco non ordinato
Hai un numero di telefono e un elenco ordinato per cognome, con un milione di voci. Vuoi sapere di chi è il numero. L'ordine è di un altro tipo, e ogni riga può essere quella giusta quanto le altre. Quante righe devi guardare?
:::

In media mezzo milione, e nel caso peggiore quasi tutte. Senza indizi ogni tentativo esclude una riga e basta. Nel 1996 Lov Grover trovò un procedimento quantistico che con un milione di casi fa circa $785$ domande, e con mille miliardi di casi circa $785\,000$: il numero di domande cresce come la **radice quadrata** del numero di casi.

Il guadagno è più modesto di quello [di Simon](unit:deutsch-jozsa-e-bernstein-vazirani-4), e in compenso non chiede nessuna struttura. Vale ogni volta che si sa **riconoscere** una soluzione e si ignora come trovarla.

## L'idea in parole {#idea}

::: idea La spinta sull'altalena
Un bambino è su un'altalena quasi ferma. Una spinta sola, per quanto precisa, si vede appena. Dando una piccola spinta a ogni oscillazione, sempre nel momento giusto, il movimento cresce fino a diventare ampio. Se continui oltre il punto giusto con lo stesso ritmo, le spinte cominciano a frenare.
:::

Nella ricerca quantistica ogni passo sposta un po' di ampiezza verso la soluzione. All'inizio la soluzione ha la stessa ampiezza di tutti gli altri casi, piccolissima. Dopo il numero giusto di passi quasi tutta l'ampiezza è lì, e una lettura la trova.

L'analogia ha due limiti.

- Chi spinge l'altalena vede dove si trova. Qui nessuno guarda durante il percorso: una lettura a metà strada interrompe tutto.
- L'altalena si ferma da sola per attrito. L'ampiezza, dopo il massimo, scende e poi risale, senza fine.

## L'esperimento guidato {#esperimento}

Il laboratorio mostra le ampiezze di sedici casi, una colonna per caso. Un passo ha due tempi: la scatola cambia segno alla soluzione, poi tutte le colonne si ribaltano attorno alla loro media, la linea tratteggiata. Il secondo tempo si chiama **inversione rispetto alla media**.

::: previsione Eccesso di iterazioni
Con sedici casi e una soluzione, dopo tre passi si legge la soluzione con probabilità $96\%$. Che cosa accade facendone altri tre?
( ) La probabilità sale ancora un po'.
( ) Resta uguale: il massimo è raggiunto.
(x) Crolla a circa il $2\%$.
( ) Torna esattamente a $\tfrac1{16}$.
>>> esito
Dopo sei passi la probabilità è circa $2{,}0\%$, meno che tirando a sorte. Il ribaltamento continua a fare la stessa cosa, e quando la soluzione è già alta ogni nuovo passo la abbassa. Bisogna sapere in anticipo quando fermarsi.
:::

::: laboratorio ricerca
{"vista":"ampiezze","qubit":4,"buoni":[6],"giri":6,"passo":0}
---
Avanza di mezzo passo alla volta. Quando la media scende, e perché? Dopo quale passo la media diventa quasi zero? Poi tocca altre colonne per aggiungere soluzioni: con quattro su sedici, quanti passi servono?
:::

Il cambio di segno da solo lascia le probabilità come erano. Il ribaltamento da solo, sullo stato uniforme, lo lascia identico. È l'alternanza dei due che sposta ampiezza.

## Il formalismo {#formalismo}

I casi sono $N=2^n$, uno per ogni stringa di $n$ bit. La scatola riconosce le soluzioni: $f(x)=1$ se $x$ va bene, $0$ altrimenti. Con l'uscita in $\ket-$ il riconoscimento [diventa un segno](unit:deutsch-jozsa-e-bernstein-vazirani-1):

$$O\ket x=(-1)^{f(x)}\ket x.$$

Il secondo ingrediente è il **ribaltamento attorno alla media**. Se le ampiezze sono $a_x$ e la loro media è $m$, ogni ampiezza va in $2m-a_x$: chi stava sopra la media di una certa quantità finisce sotto della stessa quantità.

::: lettura Un passo di ricerca
{"w":470,"h":206,"items":[{"t":"line","p":[18,128,146,128],"c":"muted","w":1.4},{"t":"rect","p":[20.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[36.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[52.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[68.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[84.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[100.5,94.1,11,33.9],"c":"force","r":1.5,"parte":"b"},{"t":"rect","p":[116.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[132.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[82,194],"s":"partenza","size":14,"c":"muted"},{"t":"line","p":[170,128,298,128],"c":"muted","w":1.4},{"t":"rect","p":[172.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[188.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[204.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[220.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[236.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[252.5,128,11,33.9],"c":"force","r":1.5,"parte":"b"},{"t":"rect","p":[268.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[284.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"line","p":[168,102.54415587728428,300,102.54415587728428],"c":"accent","w":1.8,"dash":true,"parte":"m"},{"t":"text","p":[234,194],"s":"il segno","size":14,"c":"muted"},{"t":"line","p":[322,128,450,128],"c":"muted","w":1.4},{"t":"rect","p":[324.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[340.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[356.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[372.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[388.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[404.5,43.1,11,84.9],"c":"force","r":1.5,"parte":"b"},{"t":"rect","p":[420.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[436.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"line","p":[320,102.54415587728428,452,102.54415587728428],"c":"accent","w":1.8,"dash":true,"parte":"m"},{"t":"text","p":[386,194],"s":"il ribaltamento","size":14,"c":"muted"}]}
---
$$\begin{aligned}\parte{b}{a_s}&\;\to\;-a_s\;\to\;2\parte{m}{m}+a_s\\\parte{r}{a_x}&\;\to\;\phantom{-}a_x\;\to\;2\parte{m}{m}-a_x\end{aligned}$$

[b] $a_s$ : la soluzione: cambia segno, e il ribaltamento la fa salire di $2m$
[r] $a_x$ : ogni altro caso: scende un poco
[m] $m$ : la media dopo il cambio di segno, appena più bassa di prima
:::

Finché la soluzione è piccola la media vale circa $\tfrac1{\sqrt N}$, e ogni passo aggiunge circa $\tfrac2{\sqrt N}$ alla sua ampiezza. Per portarla vicino a $1$ servono dunque un numero di passi dell'ordine di $\sqrt N$. Il conto esatto è nella [prossima lezione](unit:algoritmo-di-grover-2).

::: legge Algoritmo di Grover
Una sola soluzione fra $N$ casi. Si parte da $H^{\otimes n}\ket{0\cdots0}$ e si ripetono circa $\tfrac\pi4\sqrt N$ passi, ciascuno formato dalla scatola e dal ribaltamento. La lettura dà la soluzione con probabilità almeno $1-\tfrac1N$.
:::

**Il ribaltamento è un circuito.** Sembra richiedere una somma su tutti i casi. Bastano invece $2n$ porte $H$ e un segno: le $H$ portano lo stato uniforme in $\ket{0\cdots0}$, un segno meno su tutte le altre configurazioni fa il ribaltamento, le $H$ riportano indietro.

$$R=H^{\otimes n}\bigl(2\ket{0\cdots0}\bra{0\cdots0}-I\bigr)H^{\otimes n}.$$

Il segno su tutto spento si costruisce con $X$ su ogni filo, una $Z$ con $n-1$ controlli, e ancora $X$ su ogni filo. Produce il segno opposto, cioè meno su $\ket{0\cdots0}$ soltanto, e la differenza è una fase comune.

::: approfondimento Limiti dell'esempio della base di dati
L'esempio dell'elenco si trova ovunque, e inganna. La scatola deve rispondere anche quando $x$ è una sovrapposizione di tutte le righe, quindi l'elenco intero deve stare in una memoria leggibile da porte quantistiche. Caricarlo richiede un milione di operazioni, e a quel punto tanto vale cercare durante il caricamento. L'algoritmo serve quando $f(x)$ si **calcola**: «questa chiave decifra il messaggio?», «questo orario rispetta tutti i vincoli?». Lì i casi esistono soltanto come numeri, e nessun elenco va caricato.
:::

## Le dimostrazioni {#dimostrazione}

**Il ribaltamento e la media.** Sia $\ket u=\tfrac1{\sqrt N}\sum_x\ket x$ lo stato uniforme. Poiché $H^{\otimes n}\ket{0\cdots0}=\ket u$, il circuito vale $R=2\ket u\bra u-I$. Per uno stato $\ket\psi=\sum_xa_x\ket x$ il prodotto interno è $\braket u\psi=\tfrac1{\sqrt N}\sum_xa_x=\sqrt N\,m$. Quindi

$$R\ket\psi=2\sqrt N\,m\ket u-\ket\psi=\sum_x\bigl(2m-a_x\bigr)\ket x.\qquad\square$$

**È una trasformazione permessa.** $R$ è uguale alla propria aggiunta, e $R^2=4\ket u\braket uu\bra u-4\ket u\bra u+I=I$: è unitaria, e disfa sé stessa. $\square$

**Quanto sale la soluzione.** Dopo il cambio di segno la media è $m=\tfrac1N\bigl((N-1)a_x-a_s\bigr)$, dove $a_x$ è l'ampiezza comune degli altri. Finché $a_s\le\tfrac12$ si ha $a_x\ge\sqrt{\tfrac{3}{4(N-1)}}$, e quindi per $N$ grande $2m\gtrsim\tfrac{1{,}7}{\sqrt N}$: ogni passo fa salire la soluzione di almeno questa quantità, e in meno di $\tfrac{\sqrt N}3$ passi la probabilità supera $\tfrac14$. $\square$

## Esempi svolti {#esempi}

::: esempio Ricerca fra quattro casi
Con $N=4$ e una soluzione, segui le ampiezze per un passo.

**La partenza.** Tutte $\tfrac12$.

**La scatola.** Tre valgono $\tfrac12$, la soluzione $-\tfrac12$. La media è $\tfrac{3/2-1/2}4=\tfrac14$.

**Il ribaltamento.** Gli altri vanno in $2\cdot\tfrac14-\tfrac12=0$, la soluzione in $\tfrac12+\tfrac12=1$.

**La lettura.** Una domanda sola, e la risposta è certa. Con carte coperte ne servono in media $2{,}25$.
:::

::: esempio Ricerca fra otto casi
Con $N=8$, quale probabilità si ha dopo uno, due e tre passi?

**Primo passo.** Ampiezza iniziale $a=\tfrac1{\sqrt8}$, media dopo il segno $\tfrac{7a-a}8=\tfrac34a$. La soluzione va in $\tfrac32a+a=\tfrac52a$, gli altri in $\tfrac32a-a=\tfrac12a$. Probabilità $\tfrac{25}4\cdot\tfrac18=\tfrac{25}{32}\approx78\%$.

**Secondo passo.** Media $\tfrac{7/2-5/2}8a=\tfrac18a$. La soluzione va in $\tfrac14a+\tfrac52a=\tfrac{11}4a$: probabilità $\tfrac{121}{128}\approx94{,}5\%$.

**Terzo passo.** Gli altri valgono $\tfrac14a-\tfrac12a=-\tfrac14a$, e la media dopo il segno è $\tfrac{-7/4-11/4}8a=-\tfrac9{16}a$. La soluzione va in $\tfrac{11}4a-\tfrac98a=\tfrac{13}8a$: probabilità $\tfrac{169}{512}\approx33\%$. Conveniva fermarsi a due.
:::

::: esempio Ricerca di un codice di sei cifre
Un programma controlla se un codice di sei cifre è valido, e uno solo lo è. Quante esecuzioni del controllo servono, nei due modi?

**Ordinario.** Un milione di codici: in media $500\,000$ prove.

**Quantistico.** I codici occupano $20$ qubit, con $N=2^{20}=1\,048\,576$ configurazioni: $\tfrac\pi4\sqrt N=\tfrac\pi4\cdot1024\approx804$ passi.

**La lettura.** Seicento volte meno domande. Ogni passo contiene però il controllo scritto con porte reversibili, e il ribaltamento: quanto resti del guadagno dipende dalla velocità delle due macchine, come si vedrà nella [quarta lezione](unit:algoritmo-di-grover-4).
:::

```qiskit La ricerca su tre qubit, porta per porta
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

def segna(qc, quale):
    """Cambia segno a una sola configurazione di tre bit."""
    spenti = [q for q in range(3) if not quale >> q & 1]
    if spenti:
        qc.x(spenti)
    qc.ccz(0, 1, 2)
    if spenti:
        qc.x(spenti)

def ricerca(soluzione, passi):
    qc = QuantumCircuit(3)
    qc.h(range(3))
    for _ in range(passi):
        segna(qc, soluzione)     # la scatola
        qc.h(range(3))
        segna(qc, 0)             # il ribaltamento, a meno di un segno comune
        qc.h(range(3))
    return qc

for k in range(6):
    p = Statevector(ricerca(5, k)).probabilities()
    print(f"{k} passi: P(101) = {p[5]:.4f}   P(un altro caso) = {p[0]:.4f}")
>>> uscita
0 passi: P(101) = 0.1250   P(un altro caso) = 0.1250
1 passi: P(101) = 0.7812   P(un altro caso) = 0.0312
2 passi: P(101) = 0.9453   P(un altro caso) = 0.0078
3 passi: P(101) = 0.3301   P(un altro caso) = 0.0957
4 passi: P(101) = 0.0122   P(un altro caso) = 0.1411
5 passi: P(101) = 0.5480   P(un altro caso) = 0.0646
```

Le probabilità dei primi passi sono quelle dell'esempio, $\tfrac{25}{32}$, $\tfrac{121}{128}$ e $\tfrac{169}{512}$. Dopo quattro passi la soluzione è quasi sparita, e al quinto ricomincia a salire.

## Gli errori tipici {#errori}

::: errore Iterazioni aggiunte per prudenza
Una ricerca ordinaria migliora con ogni tentativo. Qui la probabilità sale e poi scende: il numero di passi va calcolato prima di partire.
:::

::: errore Misura dopo ogni iterazione
La lettura distrugge lo stato, e si riparte da capo. Leggendo dopo ogni singolo passo si ha ogni volta circa $\tfrac9N$ di probabilità: servono di nuovo un numero di domande proporzionale a $N$.
:::

::: errore Oracolo ritenuto depositario della soluzione
La scatola sa **riconoscere**. Chi scrive il programma che controlla un sudoku ignora la soluzione, e il programma la riconosce quando la vede.
:::

## Esercizi {#esercizi}

::: esercizio Inversione rispetto alla media [base]
Le ampiezze sono $\tfrac12,\tfrac12,-\tfrac12,-\tfrac12$. Che cosa diventano dopo il ribaltamento attorno alla media? E ribaltando ancora?
>>> soluzione
**La media.** È zero: ogni ampiezza va nella sua opposta, $-\tfrac12,-\tfrac12,\tfrac12,\tfrac12$.
---
**Di nuovo.** La media è ancora zero, e si torna alla partenza. Con metà dei casi buoni la ricerca è inutile, perché la probabilità resta $\tfrac12$ a ogni passo.
:::

::: esercizio Numero di iterazioni e dimensione [base]
Stima i passi $\tfrac\pi4\sqrt N$ per $n=10$, $n=30$ e $n=40$ qubit. Di quanto crescono aggiungendo due qubit?
>>> soluzione
**I valori.** $\sqrt{2^{10}}=32$: circa $25$. $\sqrt{2^{30}}=32\,768$: circa $25\,700$. $\sqrt{2^{40}}=1\,048\,576$: circa $824\,000$.
---
**Due qubit in più.** I casi si moltiplicano per quattro, i passi per due.
:::

::: esercizio Iterazione con quattro soluzioni [medio]
Con $N=16$ e quattro soluzioni, calcola le ampiezze dopo un passo. Che cosa hanno in comune questo caso e quello con $N=4$?
>>> soluzione
**Dopo il segno.** Dodici ampiezze $\tfrac14$ e quattro $-\tfrac14$: media $\tfrac{3-1}{16}=\tfrac18$.
---
**Dopo il ribaltamento.** Gli altri vanno in $\tfrac14-\tfrac14=0$, le soluzioni in $\tfrac14+\tfrac14=\tfrac12$. La probabilità totale è $4\cdot\tfrac14=1$.
---
**In comune.** La quota di soluzioni, un quarto. I passi dipendono da quella, qualunque sia il numero di casi.
:::

::: esercizio Strategie con misure intermedie [medio]
Confronta, per $N=10^6$ e una soluzione, due strategie: ripetere «un passo e una lettura» finché si trova, oppure fare $785$ passi e una lettura. Quante domande in media? Dopo un passo la probabilità è circa $\tfrac9N$.
>>> soluzione
**Un passo alla volta.** In media $\tfrac N9\approx111\,000$ ripetizioni di una domanda. È nove volte meglio di tirare a sorte, che ne chiede in media un milione.
---
**Tutti insieme.** $785$ domande, e la probabilità di fallire è circa uno su un milione. Le ampiezze si sommano soltanto finché nessuno guarda.
:::

::: esercizio Inversa dell'iterazione di Grover [avanzato]
Sia $G=RO$ un passo di ricerca. Trova il circuito che lo disfa. Poi spiega perché $G$ non è mai l'inverso di sé stesso, se la quota di soluzioni è diversa da $0$, da $\tfrac12$ e da $1$.
>>> soluzione
**L'inverso.** $R$ e $O$ disfano sé stessi: $(RO)^{-1}=OR$, cioè prima il ribaltamento e poi la scatola.
---
**La condizione.** $G^2=I$ significa $RO=OR$. Applichiamo i due membri a $\ket u$, che $R$ lascia fermo: $R(O\ket u)=O\ket u$, quindi anche $O\ket u$ è fermo per $R$.
---
**La conclusione.** Gli stati fermi di $R$ sono i multipli di $\ket u$. $O\ket u=\pm\ket u$ accade soltanto con zero o con tutte soluzioni. Resta il caso in cui $RO=-OR$ su questi stati, che dà $G^2=-I$ ed è quello di metà soluzioni. $\square$
:::

## Hai capito? {#domande}

::: domanda Amplificazione tramite la media
Dopo la scatola la soluzione ha ampiezza negativa. Perché il ribaltamento la fa salire?
(x) Perché è sotto la media, e finisce sopra di altrettanto. | Va in $2m+a_s$, più di prima.
( ) Perché il ribaltamento riconosce la soluzione. | Tratta tutti i casi nello stesso modo.
( ) Perché il ribaltamento toglie tutti i segni. | Un'ampiezza sopra il doppio della media diventa negativa.
:::

::: domanda Scala del costo con il numero di bit
Un problema passa da $20$ a $22$ bit, con una sola soluzione. Come cambiano le domande?
( ) Restano quasi uguali per la macchina quantistica. | Crescono come la radice di $N$.
( ) Raddoppiano per entrambe le macchine. | Quelle ordinarie si moltiplicano per quattro.
(x) Quattro volte tante per l'ordinaria, due volte per la quantistica. | $N$ si moltiplica per quattro, $\sqrt N$ per due.
:::

::: domanda Problemi adatti alla ricerca quantistica
Per quale compito la ricerca di Grover è adatta?
( ) Trovare una parola in un libro di carta. | Il libro andrebbe prima copiato in una memoria quantistica.
( ) Trovare un cognome in un elenco ordinato. | Dimezzando l'elenco bastano una ventina di passi ordinari su un milione di voci.
(x) Trovare una combinazione che un programma sa controllare. | I casi si calcolano, e nessun elenco va caricato.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La scatola riconosce le soluzioni e le segna con un meno.
- Il ribaltamento porta $a_x$ in $2m-a_x$, e si fa con $H$, un segno, $H$.
- Ogni passo aggiunge circa $\tfrac2{\sqrt N}$: ne servono circa $\tfrac\pi4\sqrt N$.
- Oltre il massimo la probabilità scende: ci si ferma al passo calcolato.
:::

**Prima di questa lezione**: [Algoritmo di Deutsch](unit:deutsch-jozsa-e-bernstein-vazirani-1); [Calcolo reversibile e qubit di servizio](unit:porte-a-piu-qubit-3).

**Dopo questa lezione**: [Interpretazione geometrica](unit:algoritmo-di-grover-2).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezioni 4.1 e 4.2; L. K. Grover, «Quantum mechanics helps in searching for a needle in a haystack», 1997.

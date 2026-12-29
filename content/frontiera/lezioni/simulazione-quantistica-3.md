---
unit: simulazione-quantistica-3
titolo: Circuiti per l'evoluzione temporale
sottotitolo: Raccogliere un accordo su un qubit solo, girarlo, e rimettere tutto a posto
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Evoluzione di più qubit accoppiati
Nella [formula di Trotter](unit:simulazione-quantistica-2) un passo contiene pezzi come $e^{i\,0{,}1\,Z_1Z_0}$: una fase che dipende dall'accordo fra due qubit. Una macchina possiede giri su un qubit e CNOT. Nessuna delle sue porte legge un accordo. E se la stringa coinvolge otto qubit, serve una porta a otto qubit?
:::

No. Bastano i CNOT per portare l'accordo su un qubit solo, un giro ordinario su quello, e gli stessi CNOT per disfare. Con otto qubit sono quattordici CNOT e un giro.

## L'idea in parole {#idea}

::: idea Il passaparola al voto
In classe si vuole sapere se i voti contrari sono pari o dispari, senza rivelare i singoli. Il primo sussurra al vicino «pari» o «dispari» secondo il proprio voto; il vicino aggiunge il suo e passa avanti. L'ultimo annuncia il risultato alla maestra, che accende una luce verde o rossa. Poi ciascuno dimentica ciò che ha sentito.
:::

Il passaparola è la scala di CNOT, la luce è il giro $R_z(\theta)$, e il dimenticare è la scala percorsa all'indietro.

L'analogia ha due limiti.

- In classe dimenticare è una cortesia. Qui è obbligatorio: un [qubit che ricorda la parità](unit:porte-a-piu-qubit-3) resta intrecciato con gli altri e rovina le interferenze che seguono.
- La maestra sente un risultato solo. Il giro agisce su tutti i risultati della sovrapposizione insieme, dando a ognuno la sua fase, e nessuno viene a sapere quale sia.

## L'esperimento guidato {#esperimento}

Nel laboratorio si sceglie una lettera per ognuno dei quattro qubit, e compare il circuito che esegue $e^{-i\theta P/2}$. Sotto ci sono le probabilità partendo da $\ket{0000}$.

::: previsione Stringa con un'identità interna
La stringa è $XIZY$: il qubit $2$ non partecipa. Quanti CNOT servono?
( ) Tre, uno per lettera.
(x) Quattro.
( ) Sei, perché i qubit sono quattro.
( ) Nessuno: bastano tre giri.
>>> esito
Le lettere vere sono tre. La scala ha due gradini, si percorre due volte, e fa quattro CNOT. Il qubit con la $I$ resta fuori, se la macchina sa collegare il qubit $3$ al qubit $1$ direttamente; altrimenti servono anche gli scambi.
:::

::: laboratorio catene
{"vista":"circuito","parola":"IXZZ","giro":0.25,"scelte":[{"nome":"IXZZ","parola":"IXZZ"},{"nome":"ZIIZ","parola":"ZIIZ"},{"nome":"XXXX","parola":"XXXX"},{"nome":"IIYX","parola":"IIYX"}]}
---
Costruisci $ZZZZ$ e poi $XXXX$: che cosa cambia nel circuito, e che cosa nelle probabilità? Con $XXXX$ porta l'angolo a mezzo giro. Quali configurazioni compaiono, e perché soltanto due?
:::

Con le sole $Z$ le probabilità restano ferme, e ogni configurazione riceve una fase. Con $X$ e $Y$ i qubit si rovesciano **tutti insieme**: da $\ket{0000}$ si arriva soltanto a $\ket{0000}$ e $\ket{1111}$, mai a metà strada.

## Il formalismo {#formalismo}

Una stringa $P$ vale $+1$ o $-1$, quindi $P^2=I$, e la serie dell'esponenziale si spezza in due: $e^{-i\theta P/2}=\cos\tfrac\theta2\,I-i\sin\tfrac\theta2\,P$. È un giro di angolo $\theta$ con la stringa al posto dell'asse.

::: lettura Scala di CNOT per la parità
{"w":436,"h":198,"items":[{"t":"line","p":[34,40,420,40],"c":"muted","w":1.8},{"t":"text","p":[20,45],"s":"2","size":15,"c":"muted"},{"t":"line","p":[34,92,420,92],"c":"muted","w":1.8},{"t":"text","p":[20,97],"s":"1","size":15,"c":"muted"},{"t":"line","p":[34,144,420,144],"c":"muted","w":1.8},{"t":"text","p":[20,149],"s":"0","size":15,"c":"muted"},{"t":"line","p":[84,40,84,103],"c":"force","w":2.2,"parte":"u"},{"t":"circle","p":[84,40,5],"c":"force","parte":"u"},{"t":"poly","pts":[[95.0,92.0],[94.8,94.1],[94.2,96.2],[93.1,98.1],[91.8,99.8],[90.1,101.1],[88.2,102.2],[86.1,102.8],[84.0,103.0],[81.9,102.8],[79.8,102.2],[77.9,101.1],[76.2,99.8],[74.9,98.1],[73.8,96.2],[73.2,94.1],[73.0,92.0],[73.2,89.9],[73.8,87.8],[74.9,85.9],[76.2,84.2],[77.9,82.9],[79.8,81.8],[81.9,81.2],[84.0,81.0],[86.1,81.2],[88.2,81.8],[90.1,82.9],[91.8,84.2],[93.1,85.9],[94.2,87.8],[94.8,89.9],[95.0,92.0]],"c":"force","w":2.2,"parte":"u"},{"t":"line","p":[73,92,95,92],"c":"force","w":2.2,"parte":"u"},{"t":"line","p":[136,92,136,155],"c":"force","w":2.2,"parte":"u"},{"t":"circle","p":[136,92,5],"c":"force","parte":"u"},{"t":"poly","pts":[[147.0,144.0],[146.8,146.1],[146.2,148.2],[145.1,150.1],[143.8,151.8],[142.1,153.1],[140.2,154.2],[138.1,154.8],[136.0,155.0],[133.9,154.8],[131.8,154.2],[129.9,153.1],[128.2,151.8],[126.9,150.1],[125.8,148.2],[125.2,146.1],[125.0,144.0],[125.2,141.9],[125.8,139.8],[126.9,137.9],[128.2,136.2],[129.9,134.9],[131.8,133.8],[133.9,133.2],[136.0,133.0],[138.1,133.2],[140.2,133.8],[142.1,134.9],[143.8,136.2],[145.1,137.9],[146.2,139.8],[146.8,141.9],[147.0,144.0]],"c":"force","w":2.2,"parte":"u"},{"t":"line","p":[125,144,147,144],"c":"force","w":2.2,"parte":"u"},{"t":"line","p":[308,92,308,155],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[308,92,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[319.0,144.0],[318.8,146.1],[318.2,148.2],[317.1,150.1],[315.8,151.8],[314.1,153.1],[312.2,154.2],[310.1,154.8],[308.0,155.0],[305.9,154.8],[303.8,154.2],[301.9,153.1],[300.2,151.8],[298.9,150.1],[297.8,148.2],[297.2,146.1],[297.0,144.0],[297.2,141.9],[297.8,139.8],[298.9,137.9],[300.2,136.2],[301.9,134.9],[303.8,133.8],[305.9,133.2],[308.0,133.0],[310.1,133.2],[312.2,133.8],[314.1,134.9],[315.8,136.2],[317.1,137.9],[318.2,139.8],[318.8,141.9],[319.0,144.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[297,144,319,144],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[360,40,360,103],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[360,40,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[371.0,92.0],[370.8,94.1],[370.2,96.2],[369.1,98.1],[367.8,99.8],[366.1,101.1],[364.2,102.2],[362.1,102.8],[360.0,103.0],[357.9,102.8],[355.8,102.2],[353.9,101.1],[352.2,99.8],[350.9,98.1],[349.8,96.2],[349.2,94.1],[349.0,92.0],[349.2,89.9],[349.8,87.8],[350.9,85.9],[352.2,84.2],[353.9,82.9],[355.8,81.8],[357.9,81.2],[360.0,81.0],[362.1,81.2],[364.2,81.8],[366.1,82.9],[367.8,84.2],[369.1,85.9],[370.2,87.8],[370.8,89.9],[371.0,92.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[349,92,371,92],"c":"accent","w":2.2,"parte":"d"},{"t":"rect","p":[189.0,128,66,32],"c":"force2","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[222,150],"s":"Rz(θ)","size":17,"c":"ax","i":true,"parte":"r"},{"t":"text","p":[110,186],"s":"raccoglie la parità","size":14.5,"c":"force","parte":"u"},{"t":"text","p":[334,186],"s":"la disfa","size":14.5,"c":"accent","parte":"d"}]}
---
$$e^{-i\theta\,ZZZ/2}=\parte{d}{V^\dagger}\;\parte{r}{R_z(\theta)_0}\;\parte{u}{V}$$

[u] $V$ : i CNOT in discesa: alla fine il qubit $0$ contiene la parità di tutti e tre
[r] $R_z(\theta)_0$ : un giro solo, che dà $e^{-i\theta/2}$ se la parità è pari ed $e^{i\theta/2}$ se è dispari
[d] $V^\dagger$ : gli stessi CNOT al contrario: la parità si cancella, la fase resta
:::

**Le altre lettere.** Una $X$ è una $Z$ guardata di lato: $HZH=X$. Si mette una $H$ prima della scala e una dopo. Per la $Y$ servono $S^\dagger$ e $H$ prima, $H$ e $S$ dopo.

::: legge Costo di una stringa di Pauli
Se la stringa $P$ ha $w$ lettere diverse da $I$, il circuito di $e^{-i\theta P/2}$ usa $2(w-1)$ CNOT, un solo giro $R_z(\theta)$ e al più $4w$ porte fisse a un qubit, qualunque sia $\theta$.
:::

::: metodo Circuito di un passo di Trotter
1. Si scrive $H$ come somma di stringhe e si raccolgono in gruppi le stringhe che si scambiano.
2. Ogni stringa $a_kP_k$ diventa un giro di angolo $\theta_k=2a_k\delta$, con la sua scala.
3. Dentro un gruppo si eseguono **nello stesso momento** le stringhe che non hanno qubit in comune.
4. Si cancellano i CNOT vicini e uguali, e si adatta il circuito ai [collegamenti](unit:universalita-e-compilazione-3) della macchina.
:::

**La catena di Ising.** I legami si dividono in due turni: prima quelli fra $1$ e $0$, fra $3$ e $2$ e così via, poi gli altri. Ogni turno dura due strati di CNOT con un giro in mezzo. Un passo ha quindi quattro strati di CNOT **per qualunque lunghezza**: con cento spin le porte sono di più, e la durata è la stessa.

Molte macchine possiedono anche il legame come porta unica, $R_{zz}(\theta)=e^{-i\theta ZZ/2}$. Le trappole di ioni lo fanno con una porta sola invece di due, e l'errore cala con l'angolo: un passo corto, con giri piccoli, costa poco.

::: approfondimento Trasformazione di Jordan-Wigner
Gli elettroni di una molecola o di un metallo si scrivono su qubit con una traduzione del $1928$, dovuta a Pascual Jordan e Eugene Wigner: un qubit per ogni posto, $1$ se è occupato. Scambiare due elettroni cambia il segno dello stato, e per tenerne conto un salto dal posto $p$ al posto $q$ diventa $X\,Z\cdots Z\,X$ e $Y\,Z\cdots Z\,Y$, con una $Z$ su ogni posto in mezzo. Le stringhe si allungano con la distanza. Per una molecola con $100$ orbitali sono milioni, e gran parte della ricerca consiste nel ridurle, raccoglierle, o cambiare traduzione.
:::

## Le dimostrazioni {#dimostrazione}

**La scala raccoglie la parità.** Un CNOT dal qubit $a$ al qubit $b$ manda $\ket{x_a,x_b}$ in $\ket{x_a,x_a\oplus x_b}$. Scendendo da $w-1$ a $0$, ogni qubit riceve la somma di quelli sopra: alla fine il qubit $0$ contiene $x_{w-1}\oplus\cdots\oplus x_0$. Il giro moltiplica allora la configurazione per $e^{-i\theta/2}$ se la parità è $0$ e per $e^{i\theta/2}$ se è $1$, cioè per $e^{-i\theta z/2}$, dove $z$ è il valore di $Z\cdots Z$. La scala al contrario riporta le configurazioni com'erano, ognuna con la sua fase. Poiché vale per ogni configurazione, vale per ogni sovrapposizione. $\square$

**Cambiare lettera.** Se $U$ è unitaria e $UZU^\dagger=P$, allora $Ue^{-i\theta Z/2}U^\dagger=e^{-i\theta P/2}$: basta applicare $U$ e $U^\dagger$ ai due pezzi di $\cos\tfrac\theta2I-i\sin\tfrac\theta2Z$. Con $U=H$ si ha $HZH=X$. Con $U=SH$ si ha $S(HZH)S^\dagger=SXS^\dagger=Y$; la prima porta da eseguire è $U^\dagger=HS^\dagger$, cioè $S^\dagger$ e poi $H$. $\square$

**Il conto.** $w$ qubit si collegano con $w-1$ CNOT, percorsi due volte. Ogni $X$ aggiunge due porte, ogni $Y$ quattro. $\square$

## Esempi svolti {#esempi}

::: esempio Circuito di un legame di Ising
Nella catena con $J=1$ e un passo $\delta=0{,}1$, scrivi il circuito del legame fra i qubit $1$ e $0$.

**L'angolo.** Il pezzo è $e^{-i(-J)\delta Z_1Z_0}=e^{i\,0{,}1\,Z_1Z_0}$. Confrontato con $e^{-i\theta ZZ/2}$ dà $\theta=-2J\delta=-0{,}2$.

**Il circuito.** CNOT da $1$ a $0$, $R_z(-0{,}2)$ sul qubit $0$, CNOT da $1$ a $0$.

**Controllo.** Su $\ket{00}$ la parità è pari: fase $e^{i\,0{,}1}$. Su $\ket{01}$ è dispari: $e^{-i\,0{,}1}$. È ciò che fa $e^{i\,0{,}1\,ZZ}$.
:::

::: esempio Porte e profondità per una catena
Venti spin, cinquanta passi del secondo ordine. Quanti CNOT, e quanti strati?

**I CNOT.** $19$ legami, due CNOT ciascuno, cinquanta volte: $1900$.

**Gli strati.** Quattro per passo: $200$. Con porte da $70$ nanosecondi durano $14$ microsecondi, meno dei tempi di coerenza di un buon transmon.

**L'errore.** Con un guasto ogni mille porte la probabilità che nessun CNOT sbagli è $0{,}999^{1900}\approx15\%$. Il limite, qui, sono i guasti e non il tempo.
:::

::: esempio Stato intrecciato generato da XXX
Applica $e^{-i\theta\,XXX/2}$ a $\ket{000}$. Per quale $\theta$ si ottiene uno stato con le due configurazioni alla pari?

**La formula.** $\cos\tfrac\theta2\ket{000}-i\sin\tfrac\theta2\ket{111}$, perché $XXX$ rovescia tutti e tre.

**L'angolo.** $\tfrac\theta2=45°$, cioè $\theta=90°$. Nasce uno stato intrecciato a tre, con quattro CNOT.
:::

```python Verifica della scala con l'esponenziale
from qiskit import QuantumCircuit
from qiskit.circuit.library import PauliEvolutionGate
from qiskit.quantum_info import Operator, Pauli

def scala(lettere, theta):
    n = len(lettere)
    qc = QuantumCircuit(n)
    # la prima lettera è il qubit con il numero più grande
    attivi = [(n - 1 - k, p) for k, p in enumerate(lettere) if p != "I"]
    for q, p in attivi:
        if p == "Y":
            qc.sdg(q)
        if p in "XY":
            qc.h(q)
    qubit = [q for q, _ in attivi]
    coppie = list(zip(qubit, qubit[1:]))
    for a, b in coppie:
        qc.cx(a, b)
    qc.rz(theta, qubit[-1])
    for a, b in reversed(coppie):
        qc.cx(a, b)
    for q, p in attivi:
        if p in "XY":
            qc.h(q)
        if p == "Y":
            qc.s(q)
    return qc

for p in ("ZZ", "XX", "IXZZ", "XIZY", "YYYYY"):
    qc = scala(p, 0.7)
    esatta = QuantumCircuit(len(p))
    esatta.append(PauliEvolutionGate(Pauli(p), 0.35), range(len(p)))   # exp(-i 0.35 P)
    uguali = Operator(qc) == Operator(esatta)
    print(f"{p:6} CNOT {qc.count_ops().get('cx', 0)}   profondità {qc.depth():2}   uguali {uguali}")
>>> uscita
ZZ     CNOT 2   profondità  3   uguali True
XX     CNOT 2   profondità  5   uguali True
IXZZ   CNOT 4   profondità  7   uguali True
XIZY   CNOT 4   profondità  7   uguali True
YYYYY  CNOT 8   profondità 13   uguali True
```

La funzione di Qiskit riceve il tempo, la nostra scala l'angolo $\theta$: il fattore due sta tutto lì, ed è la fonte più comune di simulazioni che corrono al doppio della velocità.

## Gli errori tipici {#errori}

::: errore Omissione della scala inversa
Senza la scala al contrario il qubit $0$ conserva la parità. Il giro è giusto, e tutto ciò che viene dopo è sbagliato.
:::

::: errore Rotazioni separate al posto di una congiunta
$e^{-i\theta ZZ/2}$ è diverso da un $R_z$ su ciascun qubit: due giri separati non creano mai intreccio, il legame sì.
:::

::: errore Fattore due e segno dell'angolo
Il termine $aP$ per un tempo $\delta$ è $e^{-ia\delta P}$, quindi $\theta=2a\delta$. Con $a=-J$ l'angolo è negativo.
:::

## Esercizi {#esercizi}

::: esercizio Conteggio dei CNOT per tre stringhe [base]
Quanti CNOT servono in tutto per $e^{-i\alpha\,ZIIZ/2}$, $e^{-i\beta\,IYYI/2}$ e $e^{-i\gamma\,XXXX/2}$? Quali due si possono eseguire nello stesso momento?
>>> soluzione
**I CNOT.** Due lettere, due lettere, quattro lettere: $2+2+6=10$.
---
**Insieme.** $ZIIZ$ usa i qubit $3$ e $0$, $IYYI$ i qubit $2$ e $1$: non hanno qubit in comune.
:::

::: esercizio Circuito della stringa YX [base]
Scrivi in ordine le porte di $e^{-i\theta\,YX/2}$.
>>> soluzione
**Prima.** $S^\dagger$ e $H$ sul qubit $1$, che ha la $Y$; $H$ sul qubit $0$.
---
**In mezzo.** CNOT da $1$ a $0$, $R_z(\theta)$ sul qubit $0$, CNOT da $1$ a $0$.
---
**Dopo.** $H$ e $S$ sul qubit $1$; $H$ sul qubit $0$.
:::

::: esercizio Reticolo quadrato di sedici spin [medio]
Sedici spin formano una griglia $4\times4$, con un legame per ogni coppia di vicini. Quanti CNOT ha un passo, e in quanti strati si possono eseguire?
>>> soluzione
**I legami.** Tre per ogni riga e tre per ogni colonna: $4\cdot3+4\cdot3=24$. I CNOT sono $48$.
---
**Gli strati.** Uno spin interno ha quattro legami, che vanno in momenti diversi. Bastano quattro turni: orizzontali dispari, orizzontali pari, verticali dispari, verticali pari. Ogni turno ha due strati di CNOT: otto.
:::

::: esercizio Raccolta della parità ad albero [medio]
Per una stringa con otto lettere la scala mette sette CNOT uno dopo l'altro. Disponili invece ad albero, a coppie. Quanti strati servono all'andata? Il numero dei CNOT cambia?
>>> soluzione
**L'albero.** Al primo strato quattro coppie riducono otto parità a quattro, al secondo due, al terzo una: tre strati invece di sette.
---
**I CNOT.** $4+2+1=7$, gli stessi. Si guadagna tempo, a patto che la macchina colleghi quei qubit.
:::

::: esercizio Scala condivisa fra due stringhe [avanzato]
Vuoi eseguire $e^{-i\alpha\,ZZI/2}$ e subito dopo $e^{-i\beta\,ZZZ/2}$. Separate costano sei CNOT. Mostra come farlo con quattro.
>>> soluzione
**La parità a metà strada.** Scendendo, dopo il primo CNOT (da $2$ a $1$) il qubit $1$ contiene $x_2\oplus x_1$: è già la parità di $ZZI$.
---
**Il circuito.** CNOT $2\to1$, $R_z(\alpha)$ sul qubit $1$, CNOT $1\to0$, $R_z(\beta)$ sul qubit $0$, CNOT $1\to0$, CNOT $2\to1$.
---
**Perché vale.** Si mettono in fila i due circuiti separati. Il CNOT $2\to1$ che chiude il primo e quello che apre il secondo sono vicini e uguali: si cancellano. $\square$
:::

## Hai capito? {#domande}

::: domanda Funzione della scala inversa
Perché dopo il giro si ripetono i CNOT al contrario?
( ) Per raddoppiare l'angolo. | L'angolo lo decide il giro, una volta sola.
( ) Per correggere gli errori dei primi CNOT. | Li aggiunge: ogni porta in più può sbagliare.
(x) Per cancellare la parità e lasciare soltanto la fase. | Altrimenti un qubit resta intrecciato con la risposta.
:::

::: domanda Durata di un passo per catene lunghe
La catena passa da dieci a cento spin, con lo stesso numero di passi. Che cosa succede alla durata del circuito?
( ) Cresce di dieci volte. | Cresce così il numero delle porte.
(x) Resta la stessa. | I legami senza qubit in comune si eseguono insieme, in due turni.
( ) Raddoppia a ogni spin. | A raddoppiare sono le ampiezze di chi simula con carta e matita.
:::

::: domanda Effetto di una rotazione XX
Si applica $e^{-i\theta\,XX/2}$ a $\ket{00}$. Quali configurazioni può dare una misura?
( ) Soltanto $00$: cambia la fase. | Così farebbe $ZZ$.
(x) Soltanto $00$ e $11$. | $XX$ rovescia i due qubit insieme.
( ) Tutte e quattro. | Succederebbe con due giri separati.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $e^{-i\theta P/2}=\cos\tfrac\theta2I-i\sin\tfrac\theta2P$: un giro con una stringa al posto dell'asse.
- Una scala di CNOT porta la parità su un qubit, un $R_z$ la trasforma in fase, la scala al contrario la cancella.
- $w$ lettere costano $2(w-1)$ CNOT; $X$ e $Y$ si riducono a $Z$ con porte a un qubit.
- Le stringhe senza qubit in comune si eseguono insieme: la durata di un passo non dipende dalla lunghezza della catena.
:::

**Prima di questa lezione**: [Formula di Trotter](unit:simulazione-quantistica-2); [Decomposizione delle porte controllate](unit:universalita-e-compilazione-2); [Calcolo reversibile e qubit di servizio](unit:porte-a-piu-qubit-3).

**Dopo questa lezione**: [Simulatori analogici e digitali](unit:simulazione-quantistica-4).

**Per approfondire**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sezione 4.7.3; P. Jordan, E. Wigner, «Über das Paulische Äquivalenzverbot», *Zeitschrift für Physik*, 1928; J. D. Whitfield, J. Biamonte, A. Aspuru-Guzik, «Simulation of electronic structure Hamiltonians using quantum computers», *Molecular Physics*, 2011.

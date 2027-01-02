---
unit: programmazione-in-qiskit-e-q-1
titolo: Costruzione di circuiti in Qiskit
sottotitolo: Comporre, contare e rovesciare circuiti con un programma
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Stato GHZ su cento qubit
Vuoi mettere cento qubit nello stato $\tfrac1{\sqrt2}(\ket{0\cdots0}+\ket{1\cdots1})$. Il circuito ha una $H$ e novantanove CNOT. Disegnarlo a mano è noioso, e domani ne servirà uno da duecento. Come si scrive una volta per tutte?
:::

Si scrive un programma ordinario che **costruisce** il circuito. Con [cicli e funzioni](unit:fondamenti-di-programmazione-1) bastano quattro righe, qualunque sia il numero dei qubit. Il linguaggio più usato per farlo è Python, con la libreria Qiskit.

## L'idea in parole {#idea}

::: idea Lo spartito e il concerto
Un compositore scrive uno spartito, e può usare tutti i trucchi che vuole: copiare una battuta venti volte, trasporla, leggerla all'indietro. Mentre scrive non suona nulla. Il concerto viene dopo, e gli orchestrali eseguono le note scritte, una dopo l'altra. Un programma in Qiskit è il compositore. Il circuito è lo spartito.
:::

Nella riga `qc.h(0)` nessun qubit si muove. Si aggiunge una voce a un elenco. I qubit entrano in scena quando il circuito finito viene consegnato a un simulatore o a una macchina.

L'analogia ha due limiti.

- Un'orchestra suona uno spartito una volta e il pubblico è contento. Un circuito si esegue migliaia di volte, e il risultato è una tabella di conteggi.
- Lo spartito non cambia durante il concerto. Alcuni circuiti decidono le ultime porte leggendo una misura fatta a metà, e se ne parla nella [prossima lezione](unit:programmazione-in-qiskit-e-q-2).

## L'esperimento guidato {#esperimento}

Nel laboratorio il programma si può modificare. A sinistra appare il circuito che costruisce, a destra ciò che si legge eseguendolo mille volte.

::: previsione Estensione del numero di qubit
Il programma ha `QuantumCircuit(3)`, una $H$ sul qubit $2$ e un ciclo di CNOT che scende dal $2$ allo $0$. Se si toglie la riga con la $H$, che cosa si legge?
(x) Sempre $000$.
( ) $000$ e $111$, metà e metà.
( ) Tutte le configurazioni in parti uguali.
( ) Un errore, perché i CNOT vogliono una sovrapposizione.
>>> esito
Con il controllo a $0$ i CNOT non fanno nulla. Il programma resta corretto, costruisce un circuito diverso, e il risultato è certo.
:::

::: laboratorio esecuzioni
{"vista":"scrivi","scelte":[{"nome":"un ciclo su tre qubit","codice":["qc = QuantumCircuit(3)","qc.h(2)","for k in (2, 1):","    qc.cx(k, k - 1)","qc.measure_all()"]},{"nome":"una funzione che raddoppia","codice":["def raddoppia(n):","    qc = QuantumCircuit(n)","    qc.h(0)","    fatti = 1","    while fatti < n:","        for k in range(min(fatti, n - fatti)):","            qc.cx(k, fatti + k)","        fatti = 2 * fatti","    return qc","","qc = raddoppia(5)","qc.measure_all()"]},{"nome":"uno sbaglio da trovare","codice":["qc = QuantumCircuit(3)","qc.h(2)","for k in range(3):","    qc.cx(k, k - 1)","qc.measure_all()"]}]}
---
Cambia il numero dei qubit nel primo programma e adatta il ciclo. Poi confronta «una funzione che raddoppia»: con lo stesso numero di qubit, porte e profondità come cambiano? Infine «uno sbaglio da trovare»: il programma gira senza proteste e dà $000$ e $110$. Perché?
:::

Lo sbaglio sta nel ciclo che parte da $0$: la prima porta diventa `cx(0, -1)`, e in Python l'indice $-1$ indica l'ultimo elemento. Il programma è valido, il circuito è un altro.

## Il formalismo {#formalismo}

Un circuito, per un programma, è un **elenco di istruzioni**, e ogni istruzione dice quale porta e su quali qubit. Su un elenco si può lavorare.

| Comando | Che cosa fa |
|---|---|
| `qc = QuantumCircuit(3)` | un circuito con tre qubit a $0$ |
| `qc.h(2)`, `qc.t(0)`, `qc.sx(1)` | aggiunge una porta a un qubit |
| `qc.cx(2, 0)`, `qc.ccx(2, 1, 0)` | controlli prima, bersaglio per ultimo |
| `qc.ry(pi/3, 0)`, `qc.cp(pi/4, 1, 0)` | l'angolo, in radianti, davanti a tutto |
| `qc.h(range(3))` | la stessa porta su un elenco di qubit |
| `a.compose(b)` | prima $a$, poi $b$ |
| `qc.inverse()` | il circuito che disfa |
| `qc.count_ops()`, `qc.depth()` | quante porte di ogni tipo, quante colonne |
| `qc.measure_all()` | misura tutti i qubit alla fine |

::: lettura Due tempi diversi
{"w":500,"h":192,"items":[{"t":"rect","p":[10,26,150,108],"c":"body","r":6},{"t":"rect","p":[10,26,150,108],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[22,56],"s":"qc.h(2)","size":14.5,"c":"force","a":"start","parte":"h"},{"t":"text","p":[22,84],"s":"for k in (2, 1):","size":14.5,"c":"accent","a":"start","parte":"c"},{"t":"text","p":[40,112],"s":"qc.cx(k, k-1)","size":14.5,"c":"accent","a":"start","parte":"c"},{"t":"line","p":[222,44,344,44],"c":"muted","w":1.8},{"t":"text","p":[208,49],"s":"2","size":14.5,"c":"muted"},{"t":"line","p":[222,84,344,84],"c":"muted","w":1.8},{"t":"text","p":[208,89],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[222,124,344,124],"c":"muted","w":1.8},{"t":"text","p":[208,129],"s":"0","size":14.5,"c":"muted"},{"t":"rect","p":[229.0,28,34,32],"c":"body","r":5},{"t":"rect","p":[229.0,28,34,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[246,50],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[288,44,288,95],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[288,44,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[299.0,84.0],[298.8,86.1],[298.2,88.2],[297.1,90.1],[295.8,91.8],[294.1,93.1],[292.2,94.2],[290.1,94.8],[288.0,95.0],[285.9,94.8],[283.8,94.2],[281.9,93.1],[280.2,91.8],[278.9,90.1],[277.8,88.2],[277.2,86.1],[277.0,84.0],[277.2,81.9],[277.8,79.8],[278.9,77.9],[280.2,76.2],[281.9,74.9],[283.8,73.8],[285.9,73.2],[288.0,73.0],[290.1,73.2],[292.2,73.8],[294.1,74.9],[295.8,76.2],[297.1,77.9],[298.2,79.8],[298.8,81.9],[299.0,84.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[277,84,299,84],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[322,84,322,135],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[322,84,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[333.0,124.0],[332.8,126.1],[332.2,128.2],[331.1,130.1],[329.8,131.8],[328.1,133.1],[326.2,134.2],[324.1,134.8],[322.0,135.0],[319.9,134.8],[317.8,134.2],[315.9,133.1],[314.2,131.8],[312.9,130.1],[311.8,128.2],[311.2,126.1],[311.0,124.0],[311.2,121.9],[311.8,119.8],[312.9,117.9],[314.2,116.2],[315.9,114.9],[317.8,113.8],[319.9,113.2],[322.0,113.0],[324.1,113.2],[326.2,113.8],[328.1,114.9],[329.8,116.2],[331.1,117.9],[332.2,119.8],[332.8,121.9],[333.0,124.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[311,124,333,124],"c":"accent","w":2.2,"parte":"c"},{"t":"rect","p":[394,52,20,76],"c":"force2","r":3,"parte":"e"},{"t":"text","p":[404,146],"s":"000","size":13.5,"c":"muted"},{"t":"text","p":[438,146],"s":"…","size":13.5,"c":"muted"},{"t":"rect","p":[462,52,20,76],"c":"force2","r":3,"parte":"e"},{"t":"text","p":[472,146],"s":"111","size":13.5,"c":"muted"},{"t":"line","p":[388,128,490,128],"c":"muted","w":1.4},{"t":"arrow","p":[166,80,200,80],"c":"muted","w":2.4},{"t":"arrow","p":[352,80,382,80],"c":"muted","w":2.4},{"t":"text","p":[85,178],"s":"il programma","size":14.5,"c":"ax"},{"t":"text","p":[283,178],"s":"il circuito","size":14.5,"c":"ax"},{"t":"text","p":[438,178],"s":"i conteggi","size":14.5,"c":"force2","parte":"e"}]}
---
$$\parte{h}{H_2}\,,\ \parte{c}{\mathrm{CNOT}_{21}}\,,\ \parte{c}{\mathrm{CNOT}_{10}}\ \longrightarrow\ \parte{e}{000,\ 111}$$

[h] `qc.h(2)` : una riga, una porta
[c] ciclo : due righe di programma, tante porte quanti sono i giri
[e] conteggi : appaiono soltanto quando il circuito viene eseguito
:::

**Il tempo della costruzione.** Python gira, i cicli si srotolano, le `if` decidono quali porte aggiungere. Sono scelte classiche, fatte su numeri che il programma conosce.

**Il tempo dell'esecuzione.** Python ha finito. La macchina percorre l'elenco e restituisce bit. Una variabile Python non può contenere «il valore del qubit $2$», perché quando la riga viene letta quel valore non esiste.

**Un circuito al contrario.** Per disfare si percorre l'elenco dall'ultima porta alla prima, sostituendo ogni porta con la sua inversa:

$$(U_k\cdots U_2U_1)^{-1}=U_1^{-1}U_2^{-1}\cdots U_k^{-1}.$$

È il modo più semplice per collaudare un circuito: eseguirlo, disfarlo e controllare di essere tornati a $\ket{0\cdots0}$.

::: approfondimento Simulazione esatta e simulazione di una macchina
`Statevector(qc)` calcola tutte le ampiezze, e serve per capire. Ogni ampiezza occupa $16$ byte: trenta qubit chiedono $17$ gigabyte, quaranta diciassettemila. Una macchina vera fa il contrario: accetta centinaia di qubit e restituisce soltanto conteggi. Un programma ben scritto separa la costruzione dall'esecuzione, e lo stesso circuito si può consegnare all'uno o all'altra.
:::

## Le dimostrazioni {#dimostrazione}

**La catena mette tutti d'accordo.** Per induzione sul numero $m$ di qubit già raggiunti. Dopo la $H$, con $m=1$, lo stato è $\tfrac1{\sqrt2}(\ket0+\ket1)\ket{0\cdots0}$. Se i primi $m$ qubit sono in $\tfrac1{\sqrt2}(\ket{0\cdots0}+\ket{1\cdots1})$ e il successivo è a $0$, il CNOT dall'ultimo raggiunto al nuovo lascia il primo termine com'è e nel secondo rovescia il nuovo. I qubit d'accordo diventano $m+1$. $\square$

**Meno di così non si può, con i raddoppi.** Un CNOT raggiunge un solo qubit nuovo, quindi ne servono almeno $n-1$. In una colonna ogni qubit già raggiunto può comandarne uno nuovo: i raggiunti al più raddoppiano. Dopo $d$ colonne sono al più $2^d$, e per arrivare a $n$ servono almeno $\log_2n$ colonne. La funzione del laboratorio usa esattamente $\lceil\log_2n\rceil$ colonne di CNOT. $\square$

## Esempi svolti {#esempi}

::: esempio Numero di porte in un ciclo annidato
Quante porte costruisce questo programma, in funzione di $n$?

```qiskit Due cicli, uno nell'altro
from math import pi
from qiskit import QuantumCircuit

for n in (3, 10, 100):
    qc = QuantumCircuit(n)
    for q in range(n):
        for k in range(q):
            qc.cp(pi / 2 ** (q - k), k, q)
        qc.h(q)
    print(n, "qubit:", qc.size(), "porte")
>>> uscita
3 qubit: 6 porte
10 qubit: 55 porte
100 qubit: 5050 porte
```

**Il ciclo interno.** Per ogni $q$ fa $q$ giri: in tutto $0+1+\cdots+(n-1)=\tfrac{n(n-1)}2$.

**Le H.** Una per qubit: $n$.

**Il totale.** $\tfrac{n(n+1)}2$: con $n=10$ sono $55$, con $n=100$ sono $5050$.

**La lettura.** Due cicli annidati, crescita quadratica, come negli [algoritmi classici](unit:costo-degli-algoritmi-1). Questo circuito tornerà: è l'ossatura della trasformata di Fourier quantistica.
:::

::: esempio Funzione generatrice di circuiti
Scrivi una funzione che restituisca un circuito con $n$ qubit di dati e uno di risposta, il numero $n$, che riceve la somma modulo $2$ dei dati.

**Il corpo.** `qc = QuantumCircuit(n + 1)`, poi il ciclo `for q in range(n): qc.cx(q, n)`, infine `return qc`.

**La verifica.** Con $n=3$ e i dati $110$: due CNOT agiscono, e la risposta torna a $0$. Con $111$ ne agiscono tre, e vale $1$.

**La lettura.** Restituire il circuito, invece di eseguirlo dentro la funzione, permette di comporlo con altri, invertirlo e contarne le porte.
:::

::: esempio Calcolo, uso e calcolo inverso
Un circuito `andata` scrive un risultato sui qubit di servizio, un circuito `copia` lo usa. Poi bisogna [ripulire](unit:porte-a-piu-qubit-3).

**La riga.** `qc = andata.compose(copia).compose(andata.inverse())`.

**Il conto.** Se `andata` ha $g$ porte e `copia` ne ha $c$, in tutto sono $2g+c$.

**La lettura.** La parte più facile da sbagliare a mano, l'ordine rovesciato con le porte invertite, la scrive il programma.
:::

```qiskit Una catena lunga quanto si vuole
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

def catena(n):
    qc = QuantumCircuit(n)
    qc.h(n - 1)
    for q in range(n - 1, 0, -1):
        qc.cx(q, q - 1)
    return qc

print(catena(3).draw(reverse_bits=True))
for n in (3, 10, 100):
    qc = catena(n)
    print(n, "qubit:", qc.size(), "porte, profondità", qc.depth())

stato = Statevector(catena(3))
stato.seed(7)
print("mille letture:", {str(k): int(v) for k, v in stato.sample_counts(1000).items()})

giro = catena(3).compose(catena(3).inverse())
ritorno = Statevector(giro).probabilities()
print("andata e ritorno, probabilità di 000:", round(float(ritorno[0]), 6))
>>> uscita
     ┌───┐          
q_2: ┤ H ├──■───────
     └───┘┌─┴─┐     
q_1: ─────┤ X ├──■──
          └───┘┌─┴─┐
q_0: ──────────┤ X ├
               └───┘
3 qubit: 3 porte, profondità 3
10 qubit: 10 porte, profondità 10
100 qubit: 100 porte, profondità 100
mille letture: {'000': 502, '111': 498}
andata e ritorno, probabilità di 000: 1.0
```

Il disegno mette in alto il qubit $2$, come in tutte le figure di questa galassia. Senza `reverse_bits=True` Qiskit disegna in alto il qubit $0$.

## Gli errori tipici {#errori}

::: errore Misura usata durante la costruzione
In una riga come `if qc.measure(0, 0) == 1:` il comando `measure` aggiunge una voce all'elenco, senza leggere nessun bit. La decisione va scritta dentro il circuito, con le istruzioni della prossima lezione.
:::

::: errore Inversione di controllo e bersaglio
In `cx(a, b)` il primo è il controllo. Invertirli dà spesso un circuito che funziona sulle configurazioni provate e fallisce sulle altre.
:::

::: errore Correttezza dedotta dall'esecuzione
Un indice sbagliato di uno produce quasi sempre un circuito valido. Prima di passare a cento qubit si provano due e tre, si guarda il disegno e si controllano le ampiezze.
:::

## Esercizi {#esercizi}

::: esercizio Porte prodotte da un ciclo [base]
Scrivi l'elenco delle porte prodotte da `for k in range(3): qc.cx(k, k + 1)` su quattro qubit, e di' che cosa accade a $\ket{0001}$, con il qubit $0$ a destra.
>>> soluzione
**Le porte.** `cx(0, 1)`, `cx(1, 2)`, `cx(2, 3)`.
---
**Il percorso.** $0001\to0011\to0111\to1111$: il valore $1$ si propaga lungo la catena.
:::

::: esercizio Circuito inverso in Qiskit [base]
Un circuito è costruito con `qc.h(1)`, `qc.t(1)`, `qc.cx(1, 0)`, `qc.s(0)`. Scrivi a mano le righe di `qc.inverse()`.
>>> soluzione
**L'ordine.** Si parte dall'ultima.
---
**Le righe.** `qc.sdg(0)`, `qc.cx(1, 0)`, `qc.tdg(1)`, `qc.h(1)`. $H$ e CNOT sono inverse di se stesse.
:::

::: esercizio Numero di porte e profondità [medio]
La funzione che raddoppia viene chiamata con $n=20$. Quante porte costruisce? Quante colonne occupa? E la catena?
>>> soluzione
**Le porte.** Una $H$ e $19$ CNOT in entrambi i casi: $20$.
---
**Il raddoppio.** I raggiunti sono $1,2,4,8,16,20$: cinque colonne di CNOT, più quella della $H$. In tutto $6$.
---
**La catena.** $19$ colonne più una: $20$.
:::

::: esercizio Individuazione di un errore di indice [medio]
Il ciclo `for k in range(n): qc.swap(k, n - 1 - k)` dovrebbe scambiare i qubit in posizione simmetrica, il primo con l'ultimo e così via. Con $n=4$ il circuito lascia tutto com'era. Perché? Correggilo.
>>> soluzione
**I giri.** $k=0$ scambia $0$ e $3$; $k=1$ scambia $1$ e $2$; $k=2$ scambia di nuovo $2$ e $1$; $k=3$ di nuovo $3$ e $0$.
---
**La causa.** Ogni coppia viene scambiata due volte. Con $n$ dispari c'è anche uno scambio del qubit centrale con se stesso, che Qiskit rifiuta.
---
**La correzione.** `for k in range(n // 2):`.
:::

::: esercizio Incremento di un numero binario [avanzato]
Vuoi sommare $1$ al numero scritto su $n$ qubit, con il qubit $0$ meno significativo. Il qubit $k$ si rovescia quando tutti quelli sotto di lui valgono $1$. Scrivi il ciclo con `qc.mcx(controlli, bersaglio)`, che è una $X$ con un elenco di controlli. In quale ordine vanno i qubit?
>>> soluzione
**La regola.** Ogni qubit deve guardare i valori vecchi di quelli sotto. Si comincia quindi dal più alto, finché gli altri sono ancora intatti.
---
**Il ciclo.** `for k in range(n - 1, 0, -1): qc.mcx(list(range(k)), k)`, e alla fine `qc.x(0)`.
---
**La prova.** Da $011$: il qubit $2$ vede $11$ e si rovescia, $111$; il qubit $1$ vede $1$ e si rovescia, $101$; il qubit $0$ si rovescia, $100$. $3+1=4$.
---
**Il contrario.** `qc.inverse()` sottrae $1$, gratis.
:::

## Hai capito? {#domande}

::: domanda Costruzione ed esecuzione
Un programma costruisce un circuito con un ciclo di mille giri e poi lo esegue una volta. Quante volte viene eseguito il ciclo dalla macchina quantistica?
( ) Mille. | La macchina esegue porte, e il ciclo non c'è più.
( ) Una. | Anche una volta sola sarebbe troppo: il ciclo appartiene al programma.
(x) Nessuna: riceve l'elenco già srotolato. | Il ciclo si è svolto in Python, durante la costruzione.
:::

::: domanda Condizione classica e porta controllata
Uno studente vuole che, se il qubit $1$ vale $1$, venga aggiunta una $X$ sul qubit $0$, senza misurare nulla. Che cosa gli consigli?
( ) Costruire due circuiti e scegliere quello giusto. | Per scegliere bisognerebbe conoscere il valore prima di cominciare.
(x) `qc.cx(1, 0)`. | La decisione appartiene al circuito, e un controllo la prende anche in sovrapposizione.
( ) `if qc.data[1] == 1: qc.x(0)`. | Quella riga guarda l'elenco delle istruzioni, che ignora i valori.
:::

::: domanda Limiti del collaudo per inversione
Il circuito `qc.compose(qc.inverse())` riporta sempre a $0\cdots0$. Che cosa dimostra?
(x) Soltanto che macchina e strumenti funzionano su quel circuito. | Per sapere se è quello giusto servono casi con risposta nota.
( ) Che `qc` fa ciò che volevi. | Anche un circuito sbagliato si disfa perfettamente.
( ) Che `qc` non crea entanglement. | Il ritorno riesce con qualunque entanglement in mezzo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un programma in Qiskit costruisce un elenco di porte; i qubit entrano in scena dopo.
- Cicli e funzioni scrivono circuiti di qualunque misura, e si contano come nei programmi ordinari.
- Un circuito si compone, si inverte, si misura in porte e in colonne.
- Una decisione che dipende da un qubit si scrive con un controllo dentro il circuito.
- Prima si collaudano i casi piccoli, con la risposta nota.
:::

**Prima di questa lezione**: [Rinculo di fase](unit:porte-a-piu-qubit-2); per cicli e funzioni, [Stato, assegnamento, strutture di controllo](unit:fondamenti-di-programmazione-1).

**Dopo questa lezione**: [Qubit, bit, istruzioni](unit:programmazione-in-qiskit-e-q-2).

**Per esercitarsi**: i circuiti fino a dodici qubit si possono riscrivere in OpenQASM 3 ed eseguire, un’operazione alla volta, nel laboratorio di [Ars Computandi Quantica](https://marzione00.github.io/Ars_Computandi_Quantica/lab.html?modulo=3).

**Per approfondire**: A. Javadi-Abhari e altri, «Quantum computing with Qiskit», 2024; la documentazione di Qiskit, *Construct circuits*.

---
unit: programmazione-in-qiskit-e-q-2
titolo: Qubit, bit, istruzioni
sottotitolo: Lo stesso circuito in Qiskit, Q# e OpenQASM, l'ordine delle cifre e le decisioni prese a metà
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Convenzioni opposte sull'ordine dei qubit
Due colleghi scrivono lo stesso circuito su tre qubit: una $X$ sul qubit $0$, e poi si misura tutto. Uno usa Qiskit e legge `001`. L'altra usa Q# e legge `[One, Zero, Zero]`. Uno dei due ha sbagliato?
:::

Hanno ragione tutti e due. I linguaggi descrivono lo stesso circuito e mettono in fila i risultati in due modi opposti. Chi passa da uno all'altro incontra poche differenze di questo tipo, e conviene conoscerle prima.

## L'idea in parole {#idea}

::: idea Tre aprile o quattro marzo?
«3/4» è il tre aprile per un italiano e il quattro marzo per un americano. Il giorno è uno solo, e la confusione nasce dalla scrittura. Nessuna delle due abitudini è migliore: basta sapere quale si sta leggendo. Con le stringhe di bit è lo stesso.
:::

Qiskit scrive i risultati come un numero, con la cifra meno importante a destra: il qubit $0$ è l'**ultimo** carattere. Q# restituisce un elenco, e il primo elemento è il qubit $0$.

L'analogia ha due limiti.

- Una data sbagliata si nota quando il mese è $13$. Una stringa di bit rovesciata è sempre plausibile, e l'errore resta nascosto.
- I linguaggi differiscono anche nella sostanza: in Q# il programma può leggere una misura e proseguire di conseguenza, e la frontiera fra costruire ed eseguire quasi scompare.

## L'esperimento guidato {#esperimento}

Nel laboratorio un circuito è scritto in tre linguaggi. La porta scelta si accende nel disegno e nella riga che la produce.

::: previsione Ordine degli argomenti di un CNOT
Per un CNOT comandato dal qubit $1$ sul qubit $0$, quale linguaggio scrive per primo il bersaglio?
( ) Qiskit.
( ) Q#.
( ) OpenQASM.
(x) Nessuno dei tre.
>>> esito
In tutti e tre il controllo viene prima e il bersaglio per ultimo: `qc.cx(1, 0)`, `CNOT(q[1], q[0]);`, `cx q[1], q[0];`. Su questo c'è accordo, e su molto altro.
:::

::: laboratorio esecuzioni
{"vista":"lingue","scelte":[{"nome":"una coppia con due ritocchi","qubit":2,"porte":"H 1; CNOT 1 0; Sdg 0; CP(pi/4) 1 0"},{"nome":"tre qubit e porte inverse","qubit":3,"porte":"H 2; CNOT 2 1; T 1; CNOT 2 0; CNOT 0 1; Tdg 1; H 2"},{"nome":"controlli su giri e scambi","qubit":3,"porte":"RY(pi/2) 2; CRY(pi/2) 2 1; CSWAP 2 1 0; CCX 2 1 0"}]}
---
Percorri le porte e cambia linguaggio restando sulla stessa. Come scrive ciascuno l'inversa di $S$? E un giro con un controllo? Trova la riga in cui Q# usa due parole invece di un nome nuovo.
:::

Qiskit ha un nome per ogni variante: `sdg`, `cp`, `cry`. Q# ha due parole, `Adjoint` e `Controlled`, che si mettono davanti a qualunque operazione, anche a una scritta da te.

## Il formalismo {#formalismo}

| Azione | Qiskit | Q# |
|---|---|---|
| tre qubit a $0$ | `QuantumCircuit(3)` | `use q = Qubit[3];` |
| $H$ | `qc.h(0)` | `H(q[0]);` |
| CNOT | `qc.cx(1, 0)` | `CNOT(q[1], q[0]);` |
| $T^\dagger$ | `qc.tdg(0)` | `Adjoint T(q[0]);` |
| $S$ controllata | `qc.cs(1, 0)` | `Controlled S([q[1]], q[0]);` |
| misura | `qc.measure(0, 0)` | `let b = MResetZ(q[0]);` |

**OpenQASM** è il terzo. È un testo semplice, una porta per riga, e serve ai programmi per scambiarsi circuiti: Qiskit lo scrive e lo legge, e molte macchine lo accettano.

::: lettura La stessa lettura, due file di cifre
{"w":426,"h":166,"items":[{"t":"line","p":[46,40,112,40],"c":"muted","w":1.8},{"t":"text","p":[28,45],"s":"q0","size":16,"c":"force","i":true,"parte":"a"},{"t":"rect","p":[95,24,34,32],"c":"body","r":5},{"t":"rect","p":[95,24,34,32],"c":"force","r":5,"vuoto":true,"parte":"a"},{"t":"poly","pts":[[122.0,46.0],[121.7,43.4],[120.7,41.0],[119.1,38.9],[117.0,37.3],[114.6,36.3],[112.0,36.0],[109.4,36.3],[107.0,37.3],[104.9,38.9],[103.3,41.0],[102.3,43.4],[102.0,46.0]],"c":"force","w":1.8,"parte":"a"},{"t":"line","p":[112,46,120,32],"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[146,46],"s":"1","size":18,"c":"force","parte":"a"},{"t":"line","p":[46,84,112,84],"c":"muted","w":1.8},{"t":"text","p":[28,89],"s":"q1","size":16,"c":"accent","i":true,"parte":"b"},{"t":"rect","p":[95,68,34,32],"c":"body","r":5},{"t":"rect","p":[95,68,34,32],"c":"accent","r":5,"vuoto":true,"parte":"b"},{"t":"poly","pts":[[122.0,90.0],[121.7,87.4],[120.7,85.0],[119.1,82.9],[117.0,81.3],[114.6,80.3],[112.0,80.0],[109.4,80.3],[107.0,81.3],[104.9,82.9],[103.3,85.0],[102.3,87.4],[102.0,90.0]],"c":"accent","w":1.8,"parte":"b"},{"t":"line","p":[112,90,120,76],"c":"accent","w":1.8,"parte":"b"},{"t":"text","p":[146,90],"s":"1","size":18,"c":"accent","parte":"b"},{"t":"line","p":[46,128,112,128],"c":"muted","w":1.8},{"t":"text","p":[28,133],"s":"q2","size":16,"c":"force2","i":true,"parte":"c"},{"t":"rect","p":[95,112,34,32],"c":"body","r":5},{"t":"rect","p":[95,112,34,32],"c":"force2","r":5,"vuoto":true,"parte":"c"},{"t":"poly","pts":[[122.0,134.0],[121.7,131.4],[120.7,129.0],[119.1,126.9],[117.0,125.3],[114.6,124.3],[112.0,124.0],[109.4,124.3],[107.0,125.3],[104.9,126.9],[103.3,129.0],[102.3,131.4],[102.0,134.0]],"c":"force2","w":1.8,"parte":"c"},{"t":"line","p":[112,134,120,120],"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[146,134],"s":"0","size":18,"c":"force2","parte":"c"},{"t":"text","p":[222,68],"s":"Qiskit","size":16,"c":"ax","a":"start"},{"t":"rect","p":[287,44,34,36],"c":"force2","r":5,"vuoto":true,"parte":"c"},{"t":"text","p":[304,69],"s":"0","size":19,"c":"force2","parte":"c"},{"t":"text","p":[304,37],"s":"q2","size":13.5,"c":"force2","i":true,"parte":"c"},{"t":"rect","p":[331,44,34,36],"c":"accent","r":5,"vuoto":true,"parte":"b"},{"t":"text","p":[348,69],"s":"1","size":19,"c":"accent","parte":"b"},{"t":"text","p":[348,37],"s":"q1","size":13.5,"c":"accent","i":true,"parte":"b"},{"t":"rect","p":[375,44,34,36],"c":"force","r":5,"vuoto":true,"parte":"a"},{"t":"text","p":[392,69],"s":"1","size":19,"c":"force","parte":"a"},{"t":"text","p":[392,37],"s":"q0","size":13.5,"c":"force","i":true,"parte":"a"},{"t":"text","p":[222,140],"s":"Q#","size":16,"c":"ax","a":"start"},{"t":"rect","p":[287,116,34,36],"c":"force","r":5,"vuoto":true,"parte":"a"},{"t":"text","p":[304,141],"s":"1","size":19,"c":"force","parte":"a"},{"t":"text","p":[304,109],"s":"q0","size":13.5,"c":"force","i":true,"parte":"a"},{"t":"rect","p":[331,116,34,36],"c":"accent","r":5,"vuoto":true,"parte":"b"},{"t":"text","p":[348,141],"s":"1","size":19,"c":"accent","parte":"b"},{"t":"text","p":[348,109],"s":"q1","size":13.5,"c":"accent","i":true,"parte":"b"},{"t":"rect","p":[375,116,34,36],"c":"force2","r":5,"vuoto":true,"parte":"c"},{"t":"text","p":[392,141],"s":"0","size":19,"c":"force2","parte":"c"},{"t":"text","p":[392,109],"s":"q2","size":13.5,"c":"force2","i":true,"parte":"c"},{"t":"arrow","p":[162,78,210,66],"c":"muted","w":2},{"t":"arrow","p":[162,96,210,126],"c":"muted","w":2}]}
---
$$\text{numero}=\parte{a}{q_0}+2\,\parte{b}{q_1}+4\,\parte{c}{q_2}$$

[a] $q_0$ : la cifra delle unità, a destra in Qiskit e per prima in Q#
[b] $q_1$ : la cifra che vale $2$, in mezzo in entrambi i casi
[c] $q_2$ : la cifra che vale $4$, a sinistra in Qiskit
:::

**Tre tipi da tenere distinti.** Un `Qubit` si può passare a un'operazione, e basta: leggerlo o copiarne lo stato è impossibile. Un `Result` è l'esito di una misura, `Zero` oppure `One`. Un `Int` o un `Double` è un numero ordinario. In Qiskit i primi due vivono in due registri, quello dei qubit e quello dei bit classici, e `measure(q, c)` dice da quale qubit a quale bit.

**Decidere a metà.** A volte una porta dipende da una misura appena fatta.

| Linguaggio | «se il bit vale $1$, applica $X$» |
|---|---|
| Qiskit | `with qc.if_test((0, 1)): qc.x(2)` |
| Q# | `if b == One { X(q[2]); }` |
| OpenQASM | `if (c[0]) x q[2];` |

La riga di Qiskit aggiunge al circuito un blocco con una condizione, che la macchina valuterà da sola. In Q# è un `if` qualunque, perché il programma intero descrive ciò che accade durante l'esecuzione.

::: legge Principio della misura differita
Misurare un qubit e poi applicare $U$ a un altro se l'esito è $1$ dà le stesse probabilità finali di una $U$ controllata dal primo qubit, seguita dalla sua misura.
:::

La legge lascia scegliere. Con il controllo quantistico si risparmia l'attesa della misura; con la decisione classica si risparmia una porta doppia, e i due qubit possono stare a chilometri di distanza.

::: approfondimento Rilascio dei qubit ausiliari
In Q# i qubit presi con `use` durano fino alla fine del blocco, e vanno restituiti a $\ket0$: altrimenti il programma si ferma con un errore. È la regola del [calcolare e disfare](unit:porte-a-piu-qubit-3) trasformata in un controllo del linguaggio. La costruzione `within { … } apply { … }` scrive da sola la parte che disfa.
:::

## Le dimostrazioni {#dimostrazione}

**La misura rimandata.** Lo stato prima della misura è $a\ket0\ket{\psi_0}+b\ket1\ket{\psi_1}$, con il primo qubit da misurare e gli altri accanto.

**Prima misurare, poi decidere.** Con probabilità $|a|^2$ si legge $0$ e resta $\ket{\psi_0}$; con probabilità $|b|^2$ si legge $1$, si applica $U$ e resta $U\ket{\psi_1}$.

**Prima controllare, poi misurare.** La $U$ controllata produce $a\ket0\ket{\psi_0}+b\ket1U\ket{\psi_1}$. Misurando adesso si legge $0$ con probabilità $|a|^2$ e resta $\ket{\psi_0}$, oppure $1$ con probabilità $|b|^2$ e resta $U\ket{\psi_1}$. Esiti, probabilità e stati finali coincidono. $\square$

**L'ordine delle cifre.** Un numero $x$ da $0$ a $2^n-1$ si scrive in un solo modo come $\sum_k q_k2^k$ con $q_k\in\{0,1\}$. La stringa di Qiskit è $q_{n-1}\cdots q_1q_0$, cioè $x$ scritto in base due. L'elenco di Q# è $q_0,q_1,\dots,q_{n-1}$: la stessa stringa letta da destra. $\square$

## Esempi svolti {#esempi}

::: esempio Interpretazione di una stringa di conteggio
Un circuito su quattro qubit, eseguito mille volte in Qiskit, dà `{'0110': 740, '1001': 260}`. Con quale frequenza il qubit $1$ vale $1$? E il qubit $3$?

**Le posizioni.** In $0110$ si legge $q_3q_2q_1q_0$: $q_3=0$, $q_2=1$, $q_1=1$, $q_0=0$.

**Il qubit 1.** Vale $1$ nella prima stringa e $0$ nella seconda: $74\%$.

**Il qubit 3.** Il contrario: $26\%$.

**La lettura.** Chi leggesse da sinistra risponderebbe $74\%$ e $26\%$ per i qubit $1$ e $0$, e per caso il primo numero sarebbe giusto. Un collaudo con una stringa asimmetrica, come $0001$, toglie ogni dubbio.
:::

::: esempio Controllo classico e controllo quantistico
Una correzione dipende da una misura. Misurare e decidere dura $1{,}5$ microsecondi, e intanto l'altro qubit perde lo stato con un tempo caratteristico di $100$ microsecondi. Una porta controllata sbaglia con probabilità $0{,}5\%$. Che cosa conviene?

**L'attesa.** $1-e^{-1{,}5/100}\approx1{,}5\%$.

**La porta.** $0{,}5\%$: tre volte meno.

**La lettura.** Con questi numeri conviene il controllo quantistico, se i due qubit sono vicini. Se per avvicinarli servono due scambi, cioè sei porte doppie, il conto si rovescia.
:::

::: esempio Generazione di un numero uniforme
Tre qubit con una $H$ ciascuno danno un numero da $0$ a $7$. Vuoi un numero da $1$ a $6$, tutti con la stessa probabilità.

**L'idea.** Se esce $0$ o $7$ si ricomincia. In Q# è un ciclo `repeat { … } until (1 <= x and x <= 6);`.

**I tentativi.** Ognuno riesce con probabilità $\tfrac68=\tfrac34$: in media ne servono $\tfrac43$.

**La lettura.** Il numero di porte eseguite cambia da una volta all'altra. Un circuito fisso non può descriverlo, un programma sì.
:::

```qiskit Un circuito e il suo testo per le altre macchine
from qiskit import QuantumCircuit, qasm3
from qiskit.quantum_info import Statevector

qc = QuantumCircuit(3)
qc.x(0)
print("stringa di Qiskit:", *map(str, Statevector(qc).probabilities_dict()))

qc.h(1)
qc.cs(1, 2)
qc.measure_all()
print(qasm3.dumps(qc))
>>> uscita
stringa di Qiskit: 001
OPENQASM 3.0;
include "stdgates.inc";
gate cs _gate_q_0, _gate_q_1 {
  t _gate_q_0;
  cx _gate_q_0, _gate_q_1;
  tdg _gate_q_1;
  cx _gate_q_0, _gate_q_1;
  t _gate_q_1;
}
bit[3] meas;
qubit[3] q;
x q[0];
h q[1];
cs q[1], q[2];
barrier q[0], q[1], q[2];
meas[0] = measure q[0];
meas[1] = measure q[1];
meas[2] = measure q[2];
```

```qsharp Trasportare uno stato, con due decisioni
import Std.Measurement.*;

operation Trasporta(dato : Qubit, arrivo : Qubit) : Unit {
    use mezzo = Qubit();
    H(mezzo);
    CNOT(mezzo, arrivo);    // una coppia intrecciata
    CNOT(dato, mezzo);
    H(dato);
    if MResetZ(mezzo) == One { X(arrivo); }   // prima decisione
    if MResetZ(dato) == One { Z(arrivo); }    // seconda decisione
}

operation Prova(angolo : Double) : Bool {
    use (dato, arrivo) = (Qubit(), Qubit());
    Ry(angolo, dato);
    Trasporta(dato, arrivo);
    Adjoint Ry(angolo, arrivo);    // se è arrivato, torna a zero
    return MResetZ(arrivo) == Zero;
}

operation Main() : Unit {
    mutable giuste = 0;
    for _ in 1..200 {
        if Prova(1.2) { set giuste += 1; }
    }
    Message($"stati arrivati intatti: {giuste} su 200");
    use q = Qubit[3];
    X(q[0]);
    Message($"elenco di Q#: {MResetEachZ(q)}");
}
>>> uscita
stati arrivati intatti: 200 su 200
elenco di Q#: [One, Zero, Zero]
```

Il testo in OpenQASM spiega anche che cosa sia la porta `cs`, con due CNOT e tre porte fra $T$ e $T^\dagger$: è la costruzione vista in [Decomposizione delle porte controllate](unit:universalita-e-compilazione-2). Nel secondo programma lo stato di `dato` passa a un qubit lontano, senza alcun contatto fra i due, e al resto pensano due bit classici.

## Gli errori tipici {#errori}

::: errore Inversione dei qubit al posto della lettura
Se una stringa sembra al contrario, si corregge la lettura. Chi aggiunge scambi al circuito per «raddrizzarla» paga tre CNOT per coppia, e introduce errori veri.
:::

::: errore Assegnazione scambiata per copia
`let copia = q[0];` crea un secondo nome per lo stesso qubit. Lo stato resta uno solo, e una porta applicata a `copia` si vede da `q[0]`. Uno stato sconosciuto non si duplica in nessun linguaggio.
:::

::: errore Uso di istruzioni obsolete
Questi linguaggi cambiano in fretta: comandi molto diffusi nelle guide, come `execute` in Qiskit, sono stati tolti. I programmi di questa pagina sono stati eseguiti con Qiskit $2.6$ e con il pacchetto `qdk` $1.35$. Con altre versioni si guarda prima la documentazione.
:::

## Esercizi {#esercizi}

::: esercizio Stato e stringhe in due convenzioni [base]
Su quattro qubit si applica $X$ ai qubit $0$ e $2$. Che stringa dà Qiskit? Che elenco dà Q#? Quale numero rappresentano?
>>> soluzione
**Qiskit.** $q_3q_2q_1q_0=0101$.
---
**Q#.** `[One, Zero, One, Zero]`.
---
**Il numero.** $1+4=5$, in entrambi i casi.
:::

::: esercizio Traduzione da Q# a Qiskit [base]
Traduci: `H(q[0]); Controlled S([q[0]], q[1]); Adjoint T(q[1]); CNOT(q[1], q[0]);`
>>> soluzione
**Le righe.** `qc.h(0)`, `qc.cs(0, 1)`, `qc.tdg(1)`, `qc.cx(1, 0)`.
---
**L'osservazione.** In `Controlled S` i controlli stanno fra parentesi quadre: sono un elenco, e possono essere più di uno.
:::

::: esercizio Corrispondenza incrociata fra qubit e bit [medio]
In Qiskit scrivi `qc.x(0)` e poi `qc.measure([0, 1], [1, 0])` su un circuito con due qubit e due bit. Quale stringa leggi? E con `qc.measure([0, 1], [0, 1])`?
>>> soluzione
**I bit incrociati.** Il qubit $0$, che vale $1$, finisce nel bit $1$; il qubit $1$ nel bit $0$. La stringa è $c_1c_0=10$.
---
**I bit diritti.** $c_1c_0=01$. La stringa elenca i **bit classici**, e segue i qubit solo se la misura li collega in ordine.
:::

::: esercizio Numero medio di tentativi [medio]
Vuoi un numero uniforme da $0$ a $4$ con tre qubit, ripetendo finché l'esito è buono. Quanti tentativi servono in media? Con quale probabilità ne servono più di tre?
>>> soluzione
**La media.** Un tentativo riesce con probabilità $\tfrac58$: in media $\tfrac85=1{,}6$.
---
**Più di tre.** I primi tre falliscono tutti: $\bigl(\tfrac38\bigr)^3\approx5{,}3\%$.
:::

::: esercizio Misure differite nel teletrasporto [avanzato]
Nel programma che trasporta uno stato, sostituisci le due decisioni con porte controllate e metti tutte le misure alla fine. Quali porte servono? Quale scopo del protocollo va perduto?
>>> soluzione
**Le porte.** Al posto della prima decisione `CNOT(mezzo, arrivo)`, al posto della seconda `CZ(dato, arrivo)`.
---
**Le probabilità.** Per la legge della misura rimandata sono le stesse, e lo stato arriva intatto.
---
**Lo scopo.** Le due porte agiscono su qubit che devono stare vicini. Il protocollo originale serve proprio quando sono lontani: viaggiano soltanto due bit classici, e due bit classici si spediscono per telefono.
:::

## Hai capito? {#domande}

::: domanda Ambiguità di una stringa pubblicata
Un articolo riporta l'esito `100` per tre qubit, senza dire quale sia il primo. Che cosa fai?
( ) È indifferente, perché i qubit sono uguali. | Il circuito li tratta in modo diverso.
( ) Leggo da sinistra, come si legge un testo. | È una delle due abitudini, e potrebbe essere l'altra.
(x) Cerco un caso con risposta nota per capire quale ordine usano. | Una $X$ su un solo qubit basta a deciderlo.
:::

::: domanda Condizioni di costruzione e di esecuzione
In un programma Qiskit la riga `if n > 3: qc.h(0)` e il blocco `with qc.if_test((0, 1)): qc.h(0)` sembrano simili. Che cosa li distingue?
( ) Nulla: sono due modi di scrivere la stessa cosa. | La prima guarda un numero di Python, il secondo un bit misurato.
(x) La prima decide mentre si costruisce, il secondo a ogni esecuzione. | Con la prima il circuito ha o non ha la porta, una volta per tutte.
( ) Il secondo è solo più lento. | La differenza riguarda quando si decide.
:::

::: domanda Inversa automatica di un'operazione
Hai scritto in Q# un'operazione `Prepara` di venti righe, fatta soltanto di porte, e dichiarata invertibile. Come ottieni quella che disfa?
( ) Misuro tutto e ricomincio. | Una misura cancella lo stato, e disfare è un'altra cosa.
( ) Riscrivo le venti righe al contrario, con le porte inverse. | Funziona, ed è lavoro che il linguaggio fa da solo.
(x) Scrivo `Adjoint Prepara`. | Il compilatore rovescia l'ordine e inverte ogni porta.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Qiskit costruisce circuiti da Python, Q# descrive un intero programma, OpenQASM è il testo di scambio.
- In Qiskit il qubit $0$ è l'ultima cifra della stringa, in Q# il primo elemento dell'elenco.
- Un qubit si passa e si misura; copiarlo o leggerlo di nascosto è impossibile.
- Una decisione può dipendere da una misura fatta a metà, oppure diventare un controllo.
- `Adjoint` e `Controlled` trasformano un'operazione nella sua inversa e nella sua versione controllata.
:::

**Prima di questa lezione**: [Costruzione di circuiti in Qiskit](unit:programmazione-in-qiskit-e-q-1); [La regola di Born](unit:misura-e-regola-di-born-2).

**Dopo questa lezione**: [Numero di esecuzioni e incertezza](unit:programmazione-in-qiskit-e-q-3).

**Per approfondire**: la documentazione di Q#, *The Q# language guide*; A. Cross e altri, «OpenQASM 3: a broader and deeper quantum assembly language», 2022.

---
unit: apprendimento-automatico-quantistico-3
titolo: Ricarica dei dati e serie di Fourier
sottotitolo: Quali funzioni sa rappresentare un circuito con parametri: le frequenze vengono dalla codifica, i pesi dall'addestramento
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Funzioni rappresentabili da un circuito
Un circuito riceve un numero $x$, contiene alcuni angoli da regolare e restituisce la media di $Z$. Si vuole che riproduca una curva assegnata, come farebbe una rete di neuroni. Si aggiungono angoli, si allunga l'addestramento, e l'errore si ferma sempre allo stesso valore. Che cosa manca al circuito, se i parametri abbondano?
:::

Mancano le frequenze. Un circuito in cui il dato entra **una** volta produce una sola onda, qualunque sia il resto. Se il dato entra $L$ volte, la risposta è una [serie di Fourier](unit:serie-di-potenze-e-di-fourier-3) troncata alla frequenza $L$. Il risultato, del $2021$, ha trasformato una domanda vaga sulla «potenza» di questi modelli in una domanda precisa sulle onde.

## L'idea in parole {#idea}

::: idea Organo con poche canne
Un organo ha tre canne, e ciascuna suona una nota sola. L'organista può decidere il volume di ogni canna, e in anni di studio impara a farlo benissimo. Se il brano chiede una nota più acuta della terza canna, nessuno studio la farà uscire: occorre aggiungere una canna. Il costruttore decide **quali note** esistono, l'organista **quanto** suonano.
:::

Le canne sono le frequenze, fissate dalle porte che caricano il dato. I volumi sono i coefficienti, regolati dagli angoli con l'addestramento.

L'analogia ha due limiti.

- L'organista regola ogni canna per conto suo. In un circuito gli stessi angoli agiscono su tutti i coefficienti insieme, e alcune combinazioni restano fuori portata.
- Il suono si ascolta direttamente. Il valore del circuito è una media, e una curva precisa costa molte esecuzioni per ogni punto.

## L'esperimento guidato {#esperimento}

Nel laboratorio un qubit riceve il dato $x$ una o più volte, con due giri regolabili fra una volta e l'altra, e viene addestrato a imitare una curva. Sotto, le colonne confrontano il peso di ogni frequenza nella curva voluta e in quella del circuito.

::: previsione Addestramento prolungato
La curva voluta contiene le frequenze $1$ e $2$. Il circuito riceve il dato una volta sola, e dopo $300$ giri di addestramento l'errore tipico è $0{,}283$. Quanto vale dopo $3000$?
( ) Circa $0{,}03$, dieci volte meno.
( ) Circa $0{,}09$.
(x) $0{,}283$.
( ) Aumenta: il circuito si addestra troppo.
>>> esito
Resta $0{,}283$. La frequenza $2$ ha ampiezza $0{,}4$, il circuito non può produrla, e un'onda ignorata di ampiezza $0{,}4$ lascia un errore quadratico medio di radice $\tfrac{0{,}4}{\sqrt2}\approx0{,}283$. Con una ricarica in più l'errore scende a zero.
:::

::: laboratorio codifiche
{"vista":"serie","bersaglio":"doppia","strati":1,"giri":300,"scelte":[{"nome":"frequenze 1 e 2","bersaglio":"doppia"},{"nome":"gradino","bersaglio":"gradino"},{"nome":"frequenze 1 e 3","bersaglio":"tripla"}]}
---
Aggiungi una ricarica e guarda le colonne. Poi scegli il gradino: di quante ricariche avrebbe bisogno per un errore sotto $0{,}05$? Torna indietro nei giri di addestramento e osserva quali frequenze si formano per prime.
:::

Il gradino contiene tutte le frequenze dispari, sempre più deboli: ogni ricarica dispari ne aggiunge una, e il guadagno rallenta. È il comportamento già visto con le [serie di Fourier di funzioni con salti](unit:serie-di-potenze-e-di-fourier-3).

## Il formalismo {#formalismo}

::: definizione Circuito con ricarica dei dati
Un **circuito con ricarica dei dati** alterna $L$ volte una porta $S(x)=e^{-ixG}$, che carica il dato, e una porta $W(\theta_l)$, che contiene i parametri. Il modello è la media di una grandezza $M$:

$$f_\theta(x)=\bra{0}U^\dagger(x)\,M\,U(x)\ket{0},\qquad U(x)=W(\theta_L)\,S(x)\cdots W(\theta_1)\,S(x)\,W(\theta_0).$$
:::

::: legge Spettro di un circuito con ricarica
Se $S(x)=R_x(x)$ su un qubit e il dato entra $L$ volte, per qualunque scelta dei parametri

$$f_\theta(x)=a_0+\sum_{k=1}^{L}\bigl(a_k\cos kx+b_k\sin kx\bigr).$$

Le frequenze dipendono soltanto dalle porte che caricano il dato, i coefficienti da tutto il resto.
:::

::: lettura Ricariche alternate a giri regolabili
{"w":436,"h":232,"items":[{"t":"line","p":[20,48,424,48],"c":"muted","w":1.8},{"t":"rect","p":[32.0,32,36,32],"c":"accent","r":6,"vuoto":true,"parte":"w"},{"t":"text","p":[50,54],"s":"W","size":17,"c":"ax","i":true,"parte":"w"},{"t":"rect","p":[77.0,32,46,32],"c":"force","r":6,"vuoto":true,"parte":"s"},{"t":"text","p":[100,54],"s":"S(x)","size":15,"c":"ax","i":true,"parte":"s"},{"t":"rect","p":[132.0,32,36,32],"c":"accent","r":6,"vuoto":true,"parte":"w"},{"t":"text","p":[150,54],"s":"W","size":17,"c":"ax","i":true,"parte":"w"},{"t":"rect","p":[177.0,32,46,32],"c":"force","r":6,"vuoto":true,"parte":"s"},{"t":"text","p":[200,54],"s":"S(x)","size":15,"c":"ax","i":true,"parte":"s"},{"t":"rect","p":[232.0,32,36,32],"c":"accent","r":6,"vuoto":true,"parte":"w"},{"t":"text","p":[250,54],"s":"W","size":17,"c":"ax","i":true,"parte":"w"},{"t":"rect","p":[277.0,32,46,32],"c":"force","r":6,"vuoto":true,"parte":"s"},{"t":"text","p":[300,54],"s":"S(x)","size":15,"c":"ax","i":true,"parte":"s"},{"t":"rect","p":[332.0,32,36,32],"c":"accent","r":6,"vuoto":true,"parte":"w"},{"t":"text","p":[350,54],"s":"W","size":17,"c":"ax","i":true,"parte":"w"},{"t":"line","p":[140,112,412,112],"c":"muted","w":1.2},{"t":"text","p":[24,117],"s":"una ricarica","size":14,"c":"muted","a":"start"},{"t":"circle","p":[160,112,6],"c":"force","parte":"s"},{"t":"circle","p":[234,112,6],"c":"force","parte":"s"},{"t":"line","p":[140,144,412,144],"c":"muted","w":1.2},{"t":"text","p":[24,149],"s":"due ricariche","size":14,"c":"muted","a":"start"},{"t":"circle","p":[160,144,6],"c":"force","parte":"s"},{"t":"circle","p":[234,144,6],"c":"force","parte":"s"},{"t":"circle","p":[308,144,6],"c":"force","parte":"s"},{"t":"line","p":[140,176,412,176],"c":"muted","w":1.2},{"t":"text","p":[24,181],"s":"tre ricariche","size":14,"c":"muted","a":"start"},{"t":"circle","p":[160,176,6],"c":"force","parte":"s"},{"t":"circle","p":[234,176,6],"c":"force","parte":"s"},{"t":"circle","p":[308,176,6],"c":"force","parte":"s"},{"t":"circle","p":[382,176,6],"c":"force","parte":"s"},{"t":"text","p":[160,202],"s":"0","size":14.5,"c":"muted"},{"t":"text","p":[234,202],"s":"1","size":14.5,"c":"muted"},{"t":"text","p":[308,202],"s":"2","size":14.5,"c":"muted"},{"t":"text","p":[382,202],"s":"3","size":14.5,"c":"muted"},{"t":"text","p":[412,222],"s":"frequenze","size":14,"c":"muted","a":"end"}]}
---
$$f_\theta(x)=a_0+\sum_{\parte{s}{k=1}}^{\parte{s}{L}}\bigl(\parte{w}{a_k}\cos\parte{s}{k}x+\parte{w}{b_k}\sin\parte{s}{k}x\bigr)$$

[s] $k=1,\dots,L$ : una frequenza nuova per ogni ricarica: decide quali onde esistono
[w] $a_k,\ b_k$ : i coefficienti, che l'addestramento modifica attraverso i giri $W$
:::

**Quanto è completa la famiglia.** Con giri qualunque fra una ricarica e l'altra, un solo qubit realizza **ogni** serie reale di grado $L$ che resti fra $-1$ e $1$. È un teorema dell'elaborazione quantistica dei segnali, e chiude la questione per una variabile: il circuito equivale a scegliere $2L+1$ coefficienti.

::: legge Errore minimo per frequenze mancanti
Sia $g(x)=a_0+\sum_kA_k\cos(kx+\delta_k)$ la funzione voluta. Un circuito con $L$ ricariche ha uno scarto quadratico medio almeno pari a

$$\sqrt{\tfrac12\sum_{k>L}A_k^2}.$$
:::

**Aumentare le frequenze senza aggiungere strati.** Se le ricariche usano scale diverse, $S_l(x)=R_x(w_lx)$, le frequenze possibili sono le somme $\sum_ls_lw_l$ con $s_l\in\{-1,0,1\}$. Con $w_l=1,3,9,\dots$ si arriva a $\tfrac{3^L-1}2$: quattro ricariche danno quaranta frequenze. I parametri però restano pochi, e la maggior parte delle combinazioni di coefficienti diventa irraggiungibile.

**Quante ricariche.** È la stessa scelta del grado in una [regressione polinomiale](unit:impostazione-e-validazione-2). Poche frequenze lasciano un errore sistematico. Troppe permettono oscillazioni fra un dato e l'altro. Con $m$ punti equidistanti si distinguono soltanto le frequenze sotto $\tfrac m2$, per il [teorema del campionamento](unit:serie-di-potenze-e-di-fourier-4).

::: approfondimento Surrogati ordinari di un modello quantistico
Una volta addestrato, un circuito con $L$ ricariche è una serie con $2L+1$ coefficienti. Bastano $2L+1$ misure per ricavarli, e da quel momento ogni previsione si calcola con seni e coseni, senza macchina quantistica. Nel $2023$ Franz Schreiber, Jens Eisert e Johannes Jakob Meyer hanno chiamato questa copia un **surrogato**, e hanno mostrato che si ottiene in modo efficiente per molti modelli in uso. Con molte variabili le frequenze diventano $(2L+1)^d$ e il conto si complica: lì sorteggiare alcune frequenze spesso basta. Il messaggio è di metodo: prima di parlare di vantaggio conviene chiedersi se la funzione imparata abbia una forma semplice.
:::

## Le dimostrazioni {#dimostrazione}

**Lo spettro.** $R_x(x)=H\,R_z(x)\,H$, e le due $H$ si assorbono nei giri $W$. $R_z(x)$ è diagonale, con elementi $e^{-ix/2}$ ed $e^{ix/2}$. Un elemento di $U(x)$ è una somma sui cammini, cioè sulle scelte di una riga per ogni strato: ogni cammino porta il prodotto di $L$ di quei fattori, cioè $e^{ixq/2}$ con $q\in\{-L,-L+2,\dots,L\}$, per un numero che dipende soltanto da $W$. Nella media compaiono i prodotti di un elemento di $U$ e del coniugato di un altro, quindi esponenziali $e^{ix(q-q')/2}$. La differenza $\tfrac{q-q'}2$ è un intero fra $-L$ e $L$. Il risultato è reale, e gli esponenziali si raccolgono in seni e coseni. $\square$

**L'errore minimo.** La differenza $g-f_\theta$ ha, per $k>L$, gli stessi termini di $g$, perché $f_\theta$ ne è priva. Per l'[identità di Parseval](unit:serie-di-potenze-e-di-fourier-4) la media del quadrato è la somma dei contributi di ogni frequenza, tutti non negativi, e quello di un'onda di ampiezza $A_k$ è $\tfrac{A_k^2}2$. Bastano quelli con $k>L$. $\square$

**Le scale $1,3,9$.** Con scale $w_l$ i fattori diventano $e^{\pm ixw_l/2}$, e la differenza fra due cammini è $\sum_ls_lw_l$ con $s_l\in\{-1,0,1\}$. Con le potenze di $3$ ogni intero fra $0$ e $\tfrac{3^L-1}2$ si scrive così in un solo modo: è la scrittura in base tre con le cifre $-1,0,1$. $\square$

## Esempi svolti {#esempi}

::: esempio Modello con una ricarica
Calcola $\langle Z\rangle$ per $R_y(b)\,R_x(x)\,R_y(a)\ket0$.

**La freccia.** Parte da $(0,0,1)$. Dopo $R_y(a)$ è $(\sin a,0,\cos a)$. Il giro attorno a $x$ la porta in $(\sin a,-\cos a\sin x,\cos a\cos x)$.

**L'ultimo giro.** La terza componente diventa $\cos a\cos b\cos x-\sin a\sin b$: una costante e un'onda di frequenza $1$, con coefficienti che dipendono da $a$ e $b$.
:::

::: esempio Ricariche necessarie per una curva
Una curva ha ampiezze $0{,}3$ alla frequenza $1$ e $0{,}5$ alla frequenza $3$. Qual è l'errore minimo con una, due e tre ricariche?

**Una e due.** Manca la frequenza $3$: $\tfrac{0{,}5}{\sqrt2}\approx0{,}354$ in tutti e due i casi.

**Tre.** Tutte le frequenze sono disponibili: l'errore può scendere a zero. Se l'addestramento si ferma prima, la causa è la ricerca dei parametri, e conviene ripartire da un altro punto.
:::

::: esempio Frequenze con scale diverse
Due ricariche usano le scale $1$ e $3$. Quali frequenze compaiono? Quante ne danno due ricariche con scala $1$?

**Scale diverse.** $s_1+3s_2$ con $s_l\in\{-1,0,1\}$ dà $0,1,2,3,4$ e i loro opposti.

**Scale uguali.** $0,1,2$. Il confronto è fra nove coefficienti e cinque, con lo stesso numero di porte e di angoli.
:::

```qiskit Spettro di circuiti con parametri a caso
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import SparsePauliOp, Statevector

rng = np.random.default_rng(1)
punti = 2 * np.pi * np.arange(16) / 16

def modello(angoli, x, scale):
    qc = QuantumCircuit(1)
    qc.ry(angoli[0], 0)
    qc.rz(angoli[1], 0)
    for l, w in enumerate(scale, 1):
        qc.rx(w * x, 0)
        qc.ry(angoli[2 * l], 0)
        qc.rz(angoli[2 * l + 1], 0)
    return Statevector(qc).expectation_value(SparsePauliOp("Z")).real

print("scale        ampiezza massima alla frequenza" + "  ".join(f"{k:5}" for k in range(1, 7)))
for scale in ((1,), (1, 1), (1, 1, 1), (1, 3)):
    forza = np.zeros(9)
    for _ in range(50):
        a = rng.uniform(-np.pi, np.pi, 2 * len(scale) + 2)
        y = [modello(a, x, scale) for x in punti]
        forza = np.maximum(forza, 2 * abs(np.fft.rfft(y)) / 16)
    print(f"{str(scale):44}" + "  ".join(f"{v:5.2f}" for v in forza[1:7]))
>>> uscita
scale        ampiezza massima alla frequenza    1      2      3      4      5      6
(1,)                                         1.00   0.00   0.00   0.00   0.00   0.00
(1, 1)                                       0.99   0.86   0.00   0.00   0.00   0.00
(1, 1, 1)                                    0.86   0.85   0.53   0.00   0.00   0.00
(1, 3)                                       0.98   0.80   0.89   0.73   0.00   0.00
```

Cinquanta scelte di parametri per riga, e le frequenze oltre il limite restano esattamente a zero. Con scale $1$ e $3$ la quarta appare già con due ricariche.

## Gli errori tipici {#errori}

::: errore Aggiunta di angoli al posto di ricariche
Moltiplicare i giri fra due ricariche dà più parametri e le stesse frequenze: sullo stesso qubit molti giri di fila equivalgono a uno solo.
:::

::: errore Dati fuori dal periodo
Una serie di Fourier è periodica. Con dati fra $0$ e $10$ e scala $1$ la curva imparata si ripete dopo $6{,}28$, che lo si voglia o no. I dati vanno riportati in un intervallo più corto del periodo.
:::

::: errore Eccesso di frequenze
Con dieci dati e scale $1,3,9,27$ il circuito passa per tutti i punti e oscilla fra l'uno e l'altro. La [validazione](unit:impostazione-e-validazione-3) sceglie il numero delle ricariche.
:::

## Esercizi {#esercizi}

::: esercizio Frequenze e coefficienti [base]
Un circuito su un qubit riceve $x$ tre volte con scala $1$. Quali frequenze può produrre? Quanti coefficienti reali ha la sua serie?
>>> soluzione
**Le frequenze.** $0,1,2,3$.
---
**I coefficienti.** Uno per la costante e due per ogni frequenza: sette.
:::

::: esercizio Progetto della codifica [base]
Si vuole imparare $g(x)=0{,}3+0{,}5\cos4x$. Quante ricariche servono con scala $1$? E con scala $4$?
>>> soluzione
**Scala uno.** Quattro, per arrivare alla frequenza $4$.
---
**Scala quattro.** Una: $\cos a\cos b\cos4x-\sin a\sin b$ con $\cos a\cos b=0{,}5$ e $\sin a\sin b=-0{,}3$. Sommando e sottraendo, $\cos(a-b)=0{,}2$ e $\cos(a+b)=0{,}8$: gli angoli esistono.
:::

::: esercizio Limite per un'onda quadra [medio]
Un'onda quadra fra $-1$ e $1$ ha ampiezze $\tfrac4{\pi k}$ sulle frequenze dispari. Qual è l'errore minimo con $L=1$ e con $L=3$? La media del suo quadrato è $1$.
>>> soluzione
**Una ricarica.** La frequenza $1$ porta $\tfrac12\bigl(\tfrac4\pi\bigr)^2=0{,}811$. Resta $1-0{,}811=0{,}189$, con radice $0{,}435$.
---
**Tre ricariche.** Si aggiunge $\tfrac{0{,}811}9=0{,}090$. Resta $0{,}099$, con radice $0{,}315$. Il vincolo $|f|\le1$ rende l'errore reale un poco più grande.
:::

::: esercizio Punti necessari per l'addestramento [medio]
Un circuito ha $L=5$ ricariche. Quanti punti equidistanti sul periodo servono almeno per fissare la funzione? Con otto punti, quale frequenza si confonde con la $5$?
>>> soluzione
**I punti.** I coefficienti sono undici: servono almeno undici punti.
---
**La confusione.** Nei punti $x_j=\tfrac{2\pi j}8$ si ha $\cos5x_j=\cos(2\pi j-3x_j)=\cos3x_j$: la $5$ appare identica alla $3$.
:::

::: esercizio Ricarica in parallelo [avanzato]
Il dato entra una volta sola, su $n$ qubit insieme: $S(x)=\bigotimes_qR_x(x)$, fra due circuiti qualunque $W_0$ e $W_1$. Mostra che le frequenze arrivano a $n$. Che cosa accade se $W_0$ e $W_1$ sono privi di porte a due qubit e si misura $Z$ su un qubit?
>>> soluzione
**Lo spettro.** A meno di $H$ assorbite nei circuiti, $S(x)$ è diagonale con elementi $e^{-ix(n-2w)/2}$, dove $w$ conta gli uno della configurazione. Le differenze fra due esponenti sono $x(w-w')$, con $w-w'$ fra $-n$ e $n$.
---
**Senza intreccio.** Lo stato è un prodotto e la media di $Z$ su un qubit dipende da quel qubit soltanto: una ricarica, frequenza $1$. Le frequenze più alte nascono dall'intreccio, o da una grandezza che guarda più qubit insieme. $\square$
:::

## Hai capito? {#domande}

::: domanda Errore residuo dopo l'addestramento
Un circuito con due ricariche si ferma a un errore di $0{,}21$, qualunque sia il punto di partenza e la durata dell'addestramento. Quale modifica ha senso provare?
( ) Ridurre il passo dell'addestramento. | Aiuta se la discesa oscilla; qui il minimo è già raggiunto.
( ) Aggiungere dieci giri regolabili dopo l'ultima ricarica. | Equivalgono a uno: le frequenze restano due.
(x) Aggiungere una ricarica, o cambiare la scala di una. | Così entrano frequenze nuove.
:::

::: domanda Avversario ordinario di un modello a una variabile
Un circuito con sei ricariche, addestrato su mille dati con una sola misura $x$, predice bene. Quale metodo ordinario è l'avversario naturale?
( ) Nessuno: le funzioni di un circuito quantistico sono di altra natura. | Sono serie di Fourier troncate.
(x) I minimi quadrati con seni e coseni fino alla frequenza sei. | È la stessa famiglia di funzioni, con soluzione immediata.
( ) La scelta della risposta più frequente. | È un termine di paragone troppo debole.
:::

::: domanda Ruolo dei parametri
In un circuito con ricarica, che cosa cambia modificando soltanto gli angoli $\theta$?
( ) L'elenco delle frequenze disponibili. | Lo fissano le porte che caricano il dato.
( ) Il periodo della funzione. | Dipende dalla scala della codifica.
(x) Il peso di ogni frequenza. | Sono i coefficienti $a_k$ e $b_k$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un circuito che riceve il dato $L$ volte calcola una serie di Fourier di grado $L$.
- Le frequenze vengono dalla codifica, i coefficienti dall'addestramento.
- Le frequenze mancanti lasciano un errore che nessun addestramento toglie.
- Con poche variabili il modello ha una copia ordinaria, fatta di seni e coseni.
:::

**Prima di questa lezione**: [Codifica dei dati](unit:apprendimento-automatico-quantistico-1); [Ansatz e regola dello spostamento](unit:metodi-variazionali-vqe-e-qaoa-2); [Serie di Fourier](unit:serie-di-potenze-e-di-fourier-3).

**Dopo questa lezione**: [Concentrazione e vantaggio quantistico](unit:apprendimento-automatico-quantistico-4).

**Per approfondire**: A. Pérez-Salinas e altri, «Data re-uploading for a universal quantum classifier», *Quantum*, 2020; M. Schuld, R. Sweke, J. J. Meyer, «Effect of data encoding on the expressive power of variational quantum-machine-learning models», *Physical Review A*, 2021; F. J. Schreiber, J. Eisert, J. J. Meyer, «Classical surrogates for quantum learning models», *Physical Review Letters*, 2023; D. Motlagh, N. Wiebe, «Generalized quantum signal processing», *PRX Quantum*, 2024.

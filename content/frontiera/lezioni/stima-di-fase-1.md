---
unit: stima-di-fase-1
titolo: Prova di Hadamard
sottotitolo: Una fase invisibile diventa una probabilità, se la si confronta con chi è rimasto fermo
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Misura della fase di un autostato
Un laboratorio ha costruito una porta $U$. Applicata a un certo stato $\ket u$ lo restituisce identico, a parte una fase: $U\ket u=e^{2\pi i\varphi}\ket u$. Le misure prima e dopo la porta danno gli stessi risultati, sempre. Come si scopre quanto vale $\varphi$?
:::

La domanda sembra oziosa, e molte cose importanti sono fasi di questo tipo. L'energia di una molecola è la velocità con cui gira la fase del suo stato. Un orologio atomico conta i giri di una fase. Il periodo che serve a scomporre un numero in fattori è nascosto nelle fasi di una moltiplicazione.

Una fase da sola è invisibile. Diventa visibile nel confronto fra uno stato che ha attraversato la porta e uno che l'ha evitata.

## L'idea in parole {#idea}

::: idea Due orologi gemelli
Due orologi identici sono sincronizzati. Uno resta a casa, l'altro fa un viaggio e torna. Guardando soltanto il secondo vedi un'ora, e ignori se abbia anticipato o ritardato. Mettendoli uno accanto all'altro la differenza salta agli occhi.
:::

Un qubit di controllo in $\ket+$ fa la parte dei due orologi: nel ramo $\ket0$ la porta non agisce, nel ramo $\ket1$ agisce. Una $H$ alla fine li mette uno accanto all'altro.

L'analogia ha due limiti.

- Il confronto fra due orologi si legge con uno sguardo. Qui la differenza diventa una **probabilità**, e per conoscerla servono molte ripetizioni.
- Un orologio avanti di un quarto d'ora si distingue da uno indietro di un quarto d'ora. La probabilità, da sola, li confonde.

## L'esperimento guidato {#esperimento}

Nel laboratorio la porta ha una fase $\varphi$, misurata in giri. A sinistra la lancetta del controllo, a destra la probabilità di leggere $0$ per ogni fase possibile. La linea tratteggiata mostra tutte le fasi che danno la stessa probabilità.

::: previsione Amplificazione della fase con le potenze
La fase vale $0{,}2$. Invece di applicare la porta una volta, la applichi quattro volte fra le due $H$. Che cosa si guadagna, e che cosa si perde?
( ) La probabilità diventa quattro volte più grande.
(x) Una piccola differenza di fase si vede meglio, e più fasi diverse danno la stessa probabilità.
( ) Nulla, perché ogni porta aggiunge lo stesso errore.
( ) Si ottiene la fase con quattro letture soltanto.
>>> esito
La curva si comprime di quattro volte: è più ripida, e una differenza piccola sposta di più la probabilità. Le fasi compatibili con una stessa probabilità passano da due a otto. La precisione si compra con un'ambiguità.
:::

::: laboratorio fase
{"vista":"prova","fase":0.2,"potenza":0,"quarto":false,"colpi":100,"seme":3}
---
Con la porta usata una volta, quale altra fase dà la stessa probabilità di $0{,}2$? Attiva la casella: adesso le due fasi si distinguono? Poi disattivala e porta le ripetizioni a $16$: quante fasi restano possibili?
:::

Le due letture, con e senza il quarto di giro, sono le due coordinate della lancetta: una dice quanto sta a destra, l'altra quanto sta in alto. Insieme fissano l'angolo.

## Il formalismo {#formalismo}

Uno stato $\ket u$ con $U\ket u=e^{2\pi i\varphi}\ket u$ si chiama **stato proprio** di $U$, e il numero $\varphi$, fra $0$ e $1$, è la sua fase misurata in giri. Per il [rinculo della fase](unit:porte-a-piu-qubit-2), se $U$ è controllata la fase passa al controllo:

$$\ket+\ket u\;\to\;\frac{\ket0+e^{2\pi i\varphi}\ket1}{\sqrt2}\,\ket u.$$

Il bersaglio resta $\ket u$, pronto per essere usato di nuovo.

::: lettura La fase fra due H
{"w":452,"h":162,"items":[{"t":"line","p":[40,44,250,44],"c":"muted","w":1.8},{"t":"line","p":[40,108,262,108],"c":"muted","w":1.8},{"t":"text","p":[22,50],"s":"|0⟩","size":17,"c":"ax"},{"t":"text","p":[22,114],"s":"|u⟩","size":17,"c":"ax"},{"t":"rect","p":[57.0,28,34,32],"c":"body","r":5},{"t":"rect","p":[57.0,28,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[74,50],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[185.0,28,34,32],"c":"body","r":5},{"t":"rect","p":[185.0,28,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[202,50],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[138,44,138,108],"c":"accent","w":2.2,"parte":"u"},{"t":"circle","p":[138,44,5],"c":"accent","parte":"u"},{"t":"rect","p":[121.0,92,34,32],"c":"body","r":5},{"t":"rect","p":[121.0,92,34,32],"c":"accent","r":5,"vuoto":true,"parte":"u"},{"t":"text","p":[138,114],"s":"U","size":16,"c":"ax","i":true,"parte":"u"},{"t":"rect","p":[233,28,34,32],"c":"body","r":5},{"t":"rect","p":[233,28,34,32],"c":"force","r":5,"vuoto":true,"parte":"p"},{"t":"poly","pts":[[260.0,50.0],[259.7,47.4],[258.7,45.0],[257.1,42.9],[255.0,41.3],[252.6,40.3],[250.0,40.0],[247.4,40.3],[245.0,41.3],[242.9,42.9],[241.3,45.0],[240.3,47.4],[240.0,50.0]],"c":"force","w":1.8,"parte":"p"},{"t":"line","p":[250,50,258,36],"c":"force","w":1.8,"parte":"p"},{"t":"text","p":[276,114],"s":"|u⟩","size":17,"c":"ax"},{"t":"line","p":[322,128,442.6,128],"c":"muted","w":1.4},{"t":"line","p":[322,128,322,28.6],"c":"muted","w":1.4},{"t":"poly","pts":[[322.0,36.0],[323.9,36.3],[325.9,37.0],[327.8,38.3],[329.7,40.0],[331.7,42.2],[333.6,44.8],[335.5,47.8],[337.5,51.2],[339.4,55.0],[341.3,59.0],[343.3,63.3],[345.2,67.8],[347.1,72.4],[349.1,77.2],[351.0,82.0],[352.9,86.8],[354.9,91.6],[356.8,96.2],[358.7,100.7],[360.7,105.0],[362.6,109.0],[364.5,112.8],[366.5,116.2],[368.4,119.2],[370.3,121.8],[372.3,124.0],[374.2,125.7],[376.1,127.0],[378.1,127.7],[380.0,128.0],[381.9,127.7],[383.9,127.0],[385.8,125.7],[387.7,124.0],[389.7,121.8],[391.6,119.2],[393.5,116.2],[395.5,112.8],[397.4,109.0],[399.3,105.0],[401.3,100.7],[403.2,96.2],[405.1,91.6],[407.1,86.8],[409.0,82.0],[410.9,77.2],[412.9,72.4],[414.8,67.8],[416.7,63.3],[418.7,59.0],[420.6,55.0],[422.5,51.2],[424.5,47.8],[426.4,44.8],[428.3,42.2],[430.3,40.0],[432.2,38.3],[434.1,37.0],[436.1,36.3],[438.0,36.0]],"c":"force","w":3,"parte":"p"},{"t":"text","p":[380.0,16],"s":"P(0)","size":15,"c":"force","i":true,"parte":"p"},{"t":"line","p":[322,124,322,132],"c":"muted","w":1.4},{"t":"text","p":[322,148],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[380.0,124,380.0,132],"c":"muted","w":1.4},{"t":"text","p":[380.0,148],"s":"1/2","size":13.5,"c":"muted"},{"t":"line","p":[438,124,438,132],"c":"muted","w":1.4},{"t":"text","p":[438,148],"s":"1","size":13.5,"c":"muted"},{"t":"text","p":[410.2,150],"s":"φ","size":16,"c":"ax","i":true}]}
---
$$\parte{h}{H}\,\cdot\,\parte{u}{\text{controllata-}U}\,\cdot\,\parte{h}{H}:\qquad\parte{p}{P(0)=\frac{1+\cos2\pi\varphi}2}$$

[h] $H$ : la prima divide i due rami, la seconda li confronta
[u] controllata-$U$ : agisce soltanto nel ramo $\ket1$, e lascia lì la fase
[p] $P(0)$ : $1$ se la porta è ferma, $0$ se la fase è mezzo giro
:::

::: legge Prova di Hadamard
Per uno stato qualunque $\ket\psi$, il controllo fra due $H$ dà $0$ con probabilità $\tfrac12\bigl(1+\operatorname{Re}\langle\psi|U|\psi\rangle\bigr)$. Se prima dell'ultima $H$ si aggiunge una $S^\dagger$, la probabilità è $\tfrac12\bigl(1+\operatorname{Im}\langle\psi|U|\psi\rangle\bigr)$. Per uno stato proprio sono $\tfrac12(1+\cos2\pi\varphi)$ e $\tfrac12(1+\sin2\pi\varphi)$.
:::

**Quanto è precisa.** Con $n$ esecuzioni la quota di zeri oscilla attorno a $P(0)$, e l'errore tipico sulla fase vale

$$\Delta\varphi\approx\frac1{2\pi\sqrt n},$$

lo stesso per ogni $\varphi$. Una cifra decimale in più costa cento volte più esecuzioni.

**Ripetere la porta.** Applicando $U$ per $m$ volte dentro la stessa esecuzione, il controllo riceve la fase $m\varphi$, e l'errore scende a $\tfrac1{2\pi m\sqrt n}$. A parità di porte usate, è molto meglio allungare il circuito che ripeterlo: in un caso l'errore scende come $\tfrac1m$, nell'altro come $\tfrac1{\sqrt n}$. Il prezzo è che si legge soltanto la parte di $m\varphi$ dopo la virgola, e i giri interi vanno perduti.

La soluzione è combinare: potenze piccole per sapere dove si è, potenze grandi per vedere i dettagli. È la [prossima lezione](unit:stima-di-fase-2).

::: approfondimento Orologi atomici
Un orologio al cesio funziona così. Un impulso mette ogni atomo in una sovrapposizione di due livelli, come una $H$. L'atomo viaggia libero per circa mezzo secondo, e la fase fra i livelli gira oltre nove miliardi di volte al secondo. Un secondo impulso confronta quella fase con l'oscillatore del laboratorio, e la frazione di atomi trovati in un livello dice se l'oscillatore va corretto. Più lungo è il volo, più ripida è la curva: è la potenza $U^m$. Il metodo si deve a Norman Ramsey, e la definizione del secondo si appoggia a questa misura.
:::

## Le dimostrazioni {#dimostrazione}

**Prova di Hadamard.** Dopo la prima $H$ e la porta controllata lo stato è $\tfrac1{\sqrt2}\bigl(\ket0\ket\psi+\ket1U\ket\psi\bigr)$. L'ultima $H$ mette in $\ket0$ la parte $\tfrac12\bigl(\ket\psi+U\ket\psi\bigr)$. Il quadrato della sua lunghezza è

$$\tfrac14\bigl(1+1+\langle\psi|U|\psi\rangle+\langle\psi|U^\dagger|\psi\rangle\bigr)=\tfrac12\bigl(1+\operatorname{Re}\langle\psi|U|\psi\rangle\bigr),$$

perché i due ultimi termini sono coniugati. Con $S^\dagger$ prima dell'ultima $H$ il ramo $\ket1$ riceve un fattore $-i$, e la parte reale di $-iz$ è la parte immaginaria di $z$. $\square$

**La precisione.** La quota di zeri su $n$ prove ha scarto $\sqrt{\tfrac{P(1-P)}n}$. Con $P=\tfrac12(1+\cos2\pi\varphi)$ si ha $P(1-P)=\tfrac14\sin^22\pi\varphi$, e la pendenza della curva è $\bigl|\tfrac{dP}{d\varphi}\bigr|=\pi|\sin2\pi\varphi|$. Dividendo lo scarto per la pendenza il seno si semplifica: $\tfrac{|\sin|}{2\sqrt n}\cdot\tfrac1{\pi|\sin|}=\tfrac1{2\pi\sqrt n}$. Dove la curva è piatta la probabilità è vicina a $0$ o a $1$, e oscilla meno: i due effetti si compensano. $\square$

## Esempi svolti {#esempi}

::: esempio Probabilità per la porta $T$
La porta è $T$ e lo stato proprio è $\ket1$. Quali probabilità dà la prova, con e senza il quarto di giro?

**La fase.** $T\ket1=e^{i\pi/4}\ket1$: $\varphi=\tfrac18$.

**Le probabilità.** $\cos45°=\sin45°\approx0{,}707$: entrambe valgono $0{,}854$.

**La lettura.** La prima, da sola, è compatibile con $\tfrac18$ e con $\tfrac78$. La seconda con $\tfrac18$ e con $\tfrac38$. Insieme resta $\tfrac18$.
:::

::: esempio Costo di una precisione di un millesimo
Vuoi conoscere $\varphi$ con un errore tipico di un millesimo di giro. Quante esecuzioni servono con una porta sola? E con sedici porte in fila?

**Una porta.** $\tfrac1{2\pi\sqrt n}=0{,}001$ dà $n=\bigl(\tfrac{1000}{2\pi}\bigr)^2\approx25\,300$.

**Sedici.** L'errore si divide per $16$, le esecuzioni per $256$: circa $99$, cioè $1584$ porte in tutto.

**La lettura.** Sedici volte meno porte. Restano però sedici intervalli possibili, e bisogna sapere già in quale ci si trova.
:::

::: esempio Bersaglio in sovrapposizione di autostati
La porta è $Z$ e il bersaglio è $\cos\tfrac\theta2\ket0+\sin\tfrac\theta2\ket1$. Che cosa misura la prova di Hadamard?

**Il valore medio.** $\langle\psi|Z|\psi\rangle=\cos^2\tfrac\theta2-\sin^2\tfrac\theta2=\cos\theta$.

**La probabilità.** $P(0)=\tfrac12(1+\cos\theta)$: la stessa che si ha misurando direttamente il bersaglio.

**La lettura.** Qui la prova non aggiunge nulla. Diventa preziosa quando $U$ è un circuito intero, per il quale nessuno conosce una base di misura adatta.
:::

```qiskit Dalle letture all'angolo
from math import atan2, pi
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

FASE = 0.2
caso = np.random.default_rng(4)

def prova(volte, quarto):
    """Il qubit 1 controlla, il qubit 0 è nello stato proprio |1> della porta P."""
    qc = QuantumCircuit(2)
    qc.x(0)
    qc.h(1)
    for _ in range(volte):
        qc.cp(2 * pi * FASE, 1, 0)
    if quarto:
        qc.sdg(1)
    qc.h(1)
    return Statevector(qc).probabilities([1])[0]

print(f"P(0) = {prova(1, False):.4f} e, con il quarto di giro, {prova(1, True):.4f}")
for n in (100, 10_000, 1_000_000):
    c = 2 * caso.binomial(n, prova(1, False)) / n - 1        # stima del coseno
    s = 2 * caso.binomial(n, prova(1, True)) / n - 1         # stima del seno
    print(f"n = {n:8}: fase {atan2(s, c) / (2 * pi) % 1:.5f}   errore tipico {1 / (2 * pi * n**0.5):.5f}")
p = [prova(m, False) for m in (1, 2, 4, 8)]
print("con 1, 2, 4, 8 porte:", " ".join(f"{v:.4f}" for v in p))
>>> uscita
P(0) = 0.6545 e, con il quarto di giro, 0.9755
n =      100: fase 0.22843   errore tipico 0.01592
n =    10000: fase 0.19854   errore tipico 0.00159
n =  1000000: fase 0.19980   errore tipico 0.00016
con 1, 2, 4, 8 porte: 0.6545 0.0955 0.6545 0.0955
```

Ogni volta che le esecuzioni si moltiplicano per cento, si guadagna una cifra. L'ultima riga mostra le probabilità con la porta ripetuta: sono coseni di angoli diversi, tutti della stessa fase.

## Gli errori tipici {#errori}

::: errore Fase cercata sul bersaglio
Il bersaglio esce identico in ogni caso. La fase è passata sul controllo, ed è quello che va letto.
:::

::: errore Ambiguità di segno della fase
$\varphi$ e $1-\varphi$ hanno lo stesso coseno. Serve la seconda prova, con $S^\dagger$, per sapere in quale verso gira la lancetta.
:::

::: errore Fase globale sotto controllo
Sotto controllo $U$ ed $e^{i\alpha}U$ sono porte diverse, e la prova legge fasi diverse. Prima di fidarsi del risultato bisogna sapere quale delle due il circuito esegue davvero.
:::

## Esercizi {#esercizi}

::: esercizio Fasi compatibili con una probabilità [base]
La prova dà $P(0)=0{,}75$. Quali fasi sono possibili? Con il quarto di giro si trova $P(0)\approx0{,}067$: quale resta?
>>> soluzione
**Il coseno.** $\cos2\pi\varphi=0{,}5$: $2\pi\varphi=60°$ oppure $300°$, cioè $\varphi=\tfrac16$ oppure $\tfrac56$.
---
**Il seno.** $\sin2\pi\varphi=2\cdot0{,}067-1\approx-0{,}866$: la lancetta è in basso, $\varphi=\tfrac56$.
:::

::: esercizio Fasi di tre porte note [base]
Trova la fase dello stato proprio $\ket1$ per $Z$, $S$ e $T^\dagger$, e la probabilità di leggere $0$ nella prova semplice.
>>> soluzione
**Le fasi.** $\tfrac12$, $\tfrac14$, $-\tfrac18$ cioè $\tfrac78$.
---
**Le probabilità.** $0$, $\tfrac12$, $0{,}854$. $T$ e $T^\dagger$ danno lo stesso numero.
:::

::: esercizio Porte necessarie per una cifra in più [medio]
Vuoi passare da un errore di $0{,}01$ a uno di $0{,}001$ giri. Partendo da $n$ esecuzioni con una porta ciascuna, confronta due modi: aumentare $n$, oppure usare $U^{10}$. Quante porte in più, in proporzione?
>>> soluzione
**Più esecuzioni.** L'errore scende come $\tfrac1{\sqrt n}$: servono $100n$ esecuzioni, cento volte le porte.
---
**Più porte per esecuzione.** Con $U^{10}$ bastano le stesse $n$ esecuzioni: dieci volte le porte.
---
**La condizione.** Il circuito è dieci volte più lungo, e la macchina deve restare coerente per tutto quel tempo.
:::

::: esercizio Effetto della perdita di coerenza [medio]
Durante la prova il controllo viene disturbato, e con probabilità $q$ la sua fase diventa casuale. Quanto vale $P(0)$? Con $q=0{,}2$ e $\varphi=0$, quale fase dedurrebbe chi ignora il guasto?
>>> soluzione
**La media.** Con fase casuale $P(0)=\tfrac12$. In tutto $P(0)=(1-q)\tfrac{1+\cos2\pi\varphi}2+\tfrac q2=\tfrac12\bigl(1+(1-q)\cos2\pi\varphi\bigr)$.
---
**L'inganno.** Con i numeri dati $P(0)=0{,}9$, cioè $\cos2\pi\varphi=0{,}8$ e $\varphi\approx0{,}10$: un decimo di giro inventato dal rumore.
---
**Il rimedio.** Usando seno e coseno insieme, il rumore accorcia la lancetta e lascia giusta la direzione.
:::

::: esercizio Stima della traccia di un circuito [avanzato]
Il bersaglio è un registro di $n$ qubit in una configurazione scelta a caso, diversa a ogni esecuzione. Dimostra che la prova di Hadamard dà in media $\tfrac12\bigl(1+\operatorname{Re}\tfrac{\operatorname{tr}U}{2^n}\bigr)$, dove $\operatorname{tr}U$ è la somma dei numeri sulla diagonale.
>>> soluzione
**Una configurazione.** Con bersaglio $\ket x$ la probabilità è $\tfrac12\bigl(1+\operatorname{Re}U_{xx}\bigr)$, perché $\langle x|U|x\rangle$ è il numero sulla diagonale nel posto $x$.
---
**La media.** Le configurazioni sono $2^n$ e ugualmente probabili: la media degli $U_{xx}$ è $\tfrac{\operatorname{tr}U}{2^n}$.
---
**L'uso.** Un solo qubit pulito e $n$ qubit del tutto casuali stimano una quantità per la quale nessun metodo ordinario veloce è noto. È un modello di calcolo studiato con il nome di «un qubit pulito». $\square$
:::

## Hai capito? {#domande}

::: domanda Necessità della porta controllata
Applicando $U$ direttamente a $\ket u$, senza controllo, la fase resta nascosta. Che cosa cambia con il controllo?
( ) La porta controllata gira di un angolo doppio. | L'angolo è lo stesso, e compare altrove.
( ) Il controllo misura il bersaglio senza disturbarlo. | Nessuno misura il bersaglio.
(x) La porta agisce in un ramo soltanto, e la fase diventa una differenza fra i due rami. | Una differenza di fase si può trasformare in probabilità.
:::

::: domanda Determinazione del segno del seno
A che cosa serve ripetere la prova con una $S^\dagger$ prima dell'ultima $H$?
(x) A distinguere $\varphi$ da $1-\varphi$. | La seconda prova legge il seno, che cambia segno.
( ) A ridurre l'errore statistico. | Quello scende aumentando le esecuzioni.
( ) A correggere la fase della porta. | La porta resta la stessa.
:::

::: domanda Ambiguità introdotta dalle potenze
Con $U^8$ la prova dice che $8\varphi$ ha parte frazionaria $0{,}4$. Quanto vale $\varphi$?
( ) $3{,}2$. | Una fase sta fra $0$ e $1$ giro.
( ) $0{,}05$. | È una delle possibilità.
(x) Uno fra otto valori, da $0{,}05$ a $0{,}925$, a distanza $\tfrac18$. | I giri interi di $8\varphi$ sono andati perduti.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Se $U\ket u=e^{2\pi i\varphi}\ket u$, la porta controllata lascia $\ket u$ com'è e gira il controllo di $\varphi$ giri.
- Fra due $H$ si legge il coseno, con una $S^\dagger$ in più il seno.
- Con $n$ esecuzioni l'errore è $\tfrac1{2\pi\sqrt n}$; con $U^m$ si divide per $m$.
- Le potenze alte vedono i dettagli e dimenticano i giri interi.
:::

**Prima di questa lezione**: [Rinculo di fase](unit:porte-a-piu-qubit-2); [Autovettori e autovalori](unit:autovalori-1).

**Dopo questa lezione**: [Algoritmo di stima di fase](unit:stima-di-fase-2).

**Per approfondire**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sezione 5.2; N. F. Ramsey, «A molecular beam resonance method with separated oscillating fields», 1950; E. Knill, R. Laflamme, «Power of one bit of quantum information», 1998.

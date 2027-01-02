---
unit: programmazione-in-qiskit-e-q-4
titolo: Esperimento di Bell con guasti e incertezze
sottotitolo: Il gioco delle due domande su una macchina con i suoi guasti: progetto, conti, conclusioni
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Certificazione di una coppia intrecciata
Un'azienda ti offre l'uso di una macchina e assicura che i suoi qubit si intrecciano davvero. Tu puoi soltanto spedirle circuiti e ricevere conteggi. Quali circuiti mandi, quante volte li fai eseguire, e quale risultato ti convincerebbe?
:::

Una domanda precisa esiste già: [il gioco delle due domande](unit:sistemi-composti-ed-entanglement-4). Nessun accordo preso in anticipo supera $S=2$, una coppia intrecciata arriva a $2\sqrt2\approx2{,}83$. In questa lezione lo si gioca per intero, con guasti, incertezze e un verdetto. È il modello di ogni esperimento su una macchina quantistica.

## L'idea in parole {#idea}

::: idea Un processo in tribunale
In un processo si decide prima quali prove basterebbero, poi si raccolgono, e alla fine si chiede se un'altra spiegazione regge ancora. L'accusa deve mettere in conto testimoni distratti e misure imprecise. Un esperimento segue lo stesso ordine: la soglia si fissa **prima** di guardare i dati, e il verdetto riguarda le spiegazioni alternative.
:::

La soglia è $2$. La spiegazione alternativa è un accordo: ogni qubit ha già in tasca le risposte.

L'analogia ha due limiti.

- Un processo si fa una volta. L'esperimento si può rifare domani, da altri, su un'altra macchina.
- Un tribunale assolve se restano dubbi. Un esperimento che non supera la soglia lascia la domanda aperta, senza assolvere nessuno.

## L'esperimento guidato {#esperimento}

Nel laboratorio la macchina ha due difetti: alcune coppie si guastano e rispondono a caso, e ogni lettura sbaglia con una certa probabilità. In basso la somma misurata, con la sua barra d'errore.

::: previsione Qualità delle coppie e numero di esecuzioni
Con metà delle coppie guaste e diecimila esecuzioni per circuito, la somma supererà $2$?
( ) Sì, perché le esecuzioni sono tantissime.
( ) Sì, ma la barra d'errore sarà larga.
( ) Dipende dalla fortuna.
(x) No: la barra sarà stretta, attorno a un valore sotto $2$.
>>> esito
Le coppie guaste moltiplicano la somma per la quota di quelle buone: $\tfrac12\cdot2{,}83\approx1{,}41$. Le esecuzioni stringono la barra, e il centro resta dov'è.
:::

::: laboratorio esecuzioni
{"vista":"esperimento","intatte":0.95,"lettura":0.02,"colpi":200}
---
Con le letture perfette, abbassa la quota di coppie intatte: dove la somma scende sotto $2$? Poi torna al $95\%$ e aumenta l'errore di lettura. Infine cerca il numero più piccolo di esecuzioni con cui la barra resta quasi sempre sopra $2$, ripetendo più volte.
:::

Il confine per le coppie è circa il $71\%$. Sotto quella quota nessuna quantità di dati può convincere, con questo gioco.

## Il formalismo {#formalismo}

**Il circuito.** $H$ e CNOT creano la coppia. Per interrogare un qubit lungo la direzione $a$ lo si gira di $-a$ attorno a $y$, e poi si legge. Le quattro scelte $a\in\{0°,90°\}$, $b\in\{45°,-45°\}$ danno quattro circuiti.

::: lettura Dal circuito alla barra d'errore
{"w":412,"h":226,"items":[{"t":"line","p":[44,42,318,42],"c":"muted","w":1.8},{"t":"text","p":[30,47],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[44,98,318,98],"c":"muted","w":1.8},{"t":"text","p":[30,103],"s":"0","size":14.5,"c":"muted"},{"t":"rect","p":[57.0,26,34,32],"c":"body","r":5},{"t":"rect","p":[57.0,26,34,32],"c":"accent","r":5,"vuoto":true,"parte":"c"},{"t":"text","p":[74,48],"s":"H","size":16,"c":"ax","i":true,"parte":"c"},{"t":"line","p":[118,42,118,109],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[118,42,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[129.0,98.0],[128.8,100.1],[128.2,102.2],[127.1,104.1],[125.8,105.8],[124.1,107.1],[122.2,108.2],[120.1,108.8],[118.0,109.0],[115.9,108.8],[113.8,108.2],[111.9,107.1],[110.2,105.8],[108.9,104.1],[107.8,102.2],[107.2,100.1],[107.0,98.0],[107.2,95.9],[107.8,93.8],[108.9,91.9],[110.2,90.2],[111.9,88.9],[113.8,87.8],[115.9,87.2],[118.0,87.0],[120.1,87.2],[122.2,87.8],[124.1,88.9],[125.8,90.2],[127.1,91.9],[128.2,93.8],[128.8,95.9],[129.0,98.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[107,98,129,98],"c":"accent","w":2.2,"parte":"c"},{"t":"rect","p":[150.0,26,72,32],"c":"body","r":5},{"t":"rect","p":[150.0,26,72,32],"c":"force","r":5,"vuoto":true,"parte":"a"},{"t":"text","p":[186,48],"s":"Ry(−a)","size":15,"c":"ax","i":true,"parte":"a"},{"t":"rect","p":[150.0,82,72,32],"c":"body","r":5},{"t":"rect","p":[150.0,82,72,32],"c":"force","r":5,"vuoto":true,"parte":"a"},{"t":"text","p":[186,104],"s":"Ry(−b)","size":15,"c":"ax","i":true,"parte":"a"},{"t":"rect","p":[253,26,34,32],"c":"body","r":5},{"t":"rect","p":[253,26,34,32],"c":"force2","r":5,"vuoto":true,"parte":"m"},{"t":"poly","pts":[[280.0,48.0],[279.7,45.4],[278.7,43.0],[277.1,40.9],[275.0,39.3],[272.6,38.3],[270.0,38.0],[267.4,38.3],[265.0,39.3],[262.9,40.9],[261.3,43.0],[260.3,45.4],[260.0,48.0]],"c":"force2","w":1.8,"parte":"m"},{"t":"line","p":[270,48,278,34],"c":"force2","w":1.8,"parte":"m"},{"t":"rect","p":[253,82,34,32],"c":"body","r":5},{"t":"rect","p":[253,82,34,32],"c":"force2","r":5,"vuoto":true,"parte":"m"},{"t":"poly","pts":[[280.0,104.0],[279.7,101.4],[278.7,99.0],[277.1,96.9],[275.0,95.3],[272.6,94.3],[270.0,94.0],[267.4,94.3],[265.0,95.3],[262.9,96.9],[261.3,99.0],[260.3,101.4],[260.0,104.0]],"c":"force2","w":1.8,"parte":"m"},{"t":"line","p":[270,104,278,90],"c":"force2","w":1.8,"parte":"m"},{"t":"line","p":[40,182,399.6,182],"c":"muted","w":1.6},{"t":"line","p":[272,168,272,196],"c":"force","w":2.4},{"t":"line","p":[368.0975464705581,168,368.0975464705581,196],"c":"force2","w":2.4},{"t":"text","p":[272,214],"s":"2","size":15,"c":"force"},{"t":"text","p":[368.0975464705581,214],"s":"2√2","size":15,"c":"force2"},{"t":"text","p":[40,206],"s":"0","size":14,"c":"muted"},{"t":"line","p":[296.36,182,335.79999999999995,182],"c":"accent","w":6,"parte":"s"},{"t":"circle","p":[316.08,182,6.5],"c":"accent","parte":"s"},{"t":"text","p":[316.08,164],"s":"S ± 2σ","size":15,"c":"accent","i":true,"parte":"s"}]}
---
$$\parte{s}{S}=E(0°,45°)+E(0°,-45°)+E(90°,45°)-E(90°,-45°)$$

[c] $H$, CNOT : la coppia intrecciata, uguale in tutti e quattro i circuiti
[a] $R_y(-a)$, $R_y(-b)$ : la domanda, scelta per ogni circuito
[m] lettura : concordi vale $+1$, discordi vale $-1$; $E$ è la media
[s] $S\pm2\sigma$ : il verdetto è chiaro se tutta la barra sta sopra $2$
:::

::: legge Valore atteso in presenza di guasti
Se una quota $w$ delle coppie è intatta, le altre rispondono a caso e ogni lettura sbaglia con probabilità $r$, allora

$$E(a,b)=w\,(1-2r)^2\cos(a-b)\,,\qquad S=2\sqrt2\;w\,(1-2r)^2 .$$
:::

Con $w=0{,}95$ e $r=0{,}02$ si ha $S\approx2{,}48$. Per superare $2$ serve $w(1-2r)^2>\tfrac1{\sqrt2}\approx0{,}707$.

**L'incertezza.** Ogni media ha varianza $\tfrac{1-E^2}N$, e le quattro si sommano:

$$\sigma_S=\sqrt{\textstyle\sum_k\frac{1-E_k^2}N}\ \approx\ \frac{1{,}57}{\sqrt N}\quad\text{per }S\approx2{,}48 .$$

**Il piano, nell'ordine.**

1. Una domanda con due risposte possibili, e la soglia che le separa.
2. I circuiti, provati su un simulatore senza guasti.
3. I difetti della macchina, misurati con circuiti dalla risposta nota.
4. Il numero di esecuzioni, calcolato prima.
5. I dati, tutti, con le loro barre.
6. La conclusione, e ciò che resta escluso.

**Correggere le letture.** Preparando $00$ e contando quante volte si legge altro si trova $r$. Dividere ogni media per $(1-2r)^2$ dà il valore che si leggerebbe con strumenti perfetti, e **allarga** la barra dello stesso fattore. È utile per stimare un'energia. Per convincere uno scettico si presentano i dati senza correzione, perché la correzione presuppone di sapere come sbaglia la macchina.

::: approfondimento Scappatoie su un processore
Su un processore i due qubit distano meno di un millimetro, e un segnale potrebbe passare dall'uno all'altro durante la misura. Superare $2$ esclude quindi gli accordi, e lascia aperta la comunicazione nascosta. Per chiudere anche quella strada bisogna allontanare i qubit abbastanza da battere la luce. Un gruppo del Politecnico di Zurigo lo ha fatto nel $2023$ con due circuiti superconduttori collegati da un tubo freddo lungo $30$ metri: oltre un milione di prove, $S=2{,}0747\pm0{,}0033$.
:::

## Le dimostrazioni {#dimostrazione}

**La domanda lungo a.** Leggere $Z$ dopo $R_y(-a)$ equivale a misurare $R_y(a)\,Z\,R_y(-a)=\cos a\,Z+\sin a\,X$: il giro porta l'asse $z$ nella direzione $a$ del piano $xz$.

**La correlazione della coppia.** Per $\tfrac1{\sqrt2}(\ket{00}+\ket{11})$ si ha $\langle ZZ\rangle=\langle XX\rangle=1$ e $\langle ZX\rangle=\langle XZ\rangle=0$. Quindi $E=\cos a\cos b+\sin a\sin b=\cos(a-b)$. Con le quattro scelte: $\cos45°$ tre volte e $\cos135°$ con il segno meno, in tutto $4\cdot\tfrac{\sqrt2}2=2\sqrt2$.

**I guasti.** Una coppia che risponde a caso ha media $0$: la media complessiva è $w\cos(a-b)$. Un errore di lettura cambia segno al prodotto. Per una lettura il segno medio è $(1-r)-r=1-2r$, e per due letture indipendenti i fattori si moltiplicano: $(1-2r)^2$. $\square$

## Esempi svolti {#esempi}

::: esempio Numero di esecuzioni per cinque scarti
Ci si aspetta $S\approx2{,}48$. Si vuole stare $5$ scarti sopra la soglia.

**La distanza.** $2{,}476-2=0{,}476$, quindi $\sigma_S\le0{,}095$.

**Il numero.** $N=\bigl(\tfrac{1{,}571}{0{,}0953}\bigr)^2\approx272$ per circuito, poco più di mille in tutto.

**La prudenza.** Se la macchina fosse un po' peggiore del previsto, con $S=2{,}2$, ne servirebbero circa $1700$. Se ne ordinano $2000$ per circuito: in tutto costano due secondi.
:::

::: esempio Calibrazione degli errori di lettura
Preparando $00$ per $5000$ volte si legge $01$ $98$ volte, $10$ $104$ volte e $11$ $2$ volte. Quanto vale $r$? Quale $S$ massimo permettono le letture?

**Gli errori.** Il qubit $0$ sbaglia $98+2=100$ volte, il qubit $1$ $104+2=106$: in media $\tfrac{103}{5000}\approx2{,}1\%$.

**Il limite.** $(1-2\cdot0{,}0206)^2\approx0{,}919$ e $S\le2{,}60$ anche con coppie perfette.

**La lettura.** Le due letture sbagliano insieme $2$ volte su $5000$, come ci si aspetta se gli errori sono indipendenti: $5000\cdot0{,}0206^2\approx2{,}1$.
:::

::: esempio Formulazione di una conclusione
Con $2000$ esecuzioni per circuito si trova $S=2{,}44\pm0{,}04$. Che cosa si può scrivere?

**Si può scrivere.** «La somma supera di undici scarti il limite degli accordi. I conteggi di questa macchina non si spiegano con risposte decise in anticipo da qubit isolati.»

**Non si può scrivere.** «I qubit comunicano più veloci della luce», né «La macchina eseguirà bene circuiti da cento qubit». La prova riguarda una coppia.
:::

```qiskit L'esperimento, dall'inizio alla fine
from math import pi, sqrt
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import DensityMatrix

INTATTE, LETTURA, COLPI = 0.95, 0.02, 2000
caso = np.random.default_rng(7)

def esegui(qc, colpi):
    """Una macchina finta: coppie guaste, poi letture sbagliate. Restituisce i conteggi."""
    w = INTATTE if qc.num_nonlocal_gates() else 1    # si guasta solo ciò che si intreccia
    p = w * DensityMatrix(qc).probabilities() + (1 - w) / 4
    veri = caso.choice(4, size=colpi, p=p / p.sum())
    sbagli = caso.random((colpi, 2)) < LETTURA
    letti = veri ^ sbagli[:, 0] ^ (2 * sbagli[:, 1])
    return np.bincount(letti, minlength=4)

def gioco(a, b):
    qc = QuantumCircuit(2)
    qc.h(1)
    qc.cx(1, 0)
    qc.ry(-a * pi / 180, 1)
    qc.ry(-b * pi / 180, 0)
    return qc

n = esegui(QuantumCircuit(2), 5000)                  # collaudo delle letture
r = (n[1] + n[2] + 2 * n[3]) / 10_000
print(f"errore di lettura {r:.4f}")
S = varianza = 0
for a, b, segno in ((0, 45, 1), (0, -45, 1), (90, 45, 1), (90, -45, -1)):
    n = esegui(gioco(a, b), COLPI)
    E = (n[0] + n[3] - n[1] - n[2]) / COLPI
    print(f"a = {a:2}°  b = {b:3}°  {n}  E = {E:+.3f}")
    S += segno * E
    varianza += (1 - E * E) / COLPI
s = sqrt(varianza)
print(f"S = {S:.3f} ± {s:.3f}, sopra 2 di {(S - 2) / s:.0f} scarti")
k = (1 - 2 * r) ** 2
print(f"senza errori di lettura sarebbe {S / k:.3f} ± {s / k:.3f}")
>>> uscita
errore di lettura 0.0189
a =  0°  b =  45°  [837 180 183 800]  E = +0.637
a =  0°  b = -45°  [805 191 191 813]  E = +0.618
a = 90°  b =  45°  [819 193 198 790]  E = +0.609
a = 90°  b = -45°  [177 806 821 196]  E = -0.627
S = 2.491 ± 0.035, sopra 2 di 14 scarti
senza errori di lettura sarebbe 2.691 ± 0.038
```

I conteggi sono nell'ordine $00$, $01$, $10$, $11$. La funzione che finge la macchina è l'unica da sostituire quando ne arriva una vera: il resto dell'esperimento rimane uguale.

## Gli errori tipici {#errori}

::: errore Soglia scelta dopo i dati
Chi guarda i dati e poi decide quale combinazione sommare trova sempre qualcosa di notevole. Angoli, segni e numero di esecuzioni si scrivono prima.
:::

::: errore Selezione delle esecuzioni sgradite
Togliere i risultati che non piacciono può far superare $2$ anche a un accordo. Se una parte dei dati va scartata, la regola non deve guardare le risposte.
:::

::: errore Informazione attribuita alla correzione
Dividere per $(1-2r)^2$ sposta il centro e allarga la barra: la distanza da zero, in scarti, resta la stessa. Con molti qubit il fattore diventa minuscolo, e la barra corretta così larga da non dire più nulla.
:::

## Esercizi {#esercizi}

::: esercizio Correlazione dai conteggi [base]
Per una scelta di angoli i conteggi di $00,01,10,11$ sono $410,95,85,410$. Quanto vale $E$, con la sua incertezza?
>>> soluzione
**La media.** $\tfrac{410+410-95-85}{1000}=0{,}64$.
---
**L'incertezza.** $\sqrt{\tfrac{1-0{,}64^2}{1000}}\approx0{,}024$.
:::

::: esercizio Confronto con la soglia classica [base]
Tre macchine danno $2{,}30\pm0{,}20$, $2{,}12\pm0{,}03$ e $1{,}95\pm0{,}01$. Che cosa concludi per ognuna, chiedendo tre scarti?
>>> soluzione
**La prima.** $\tfrac{0{,}30}{0{,}20}=1{,}5$ scarti: servono altri dati.
---
**La seconda.** $\tfrac{0{,}12}{0{,}03}=4$ scarti: supera la prova.
---
**La terza.** Sta sotto $2$, e il gioco tace. Anche una coppia intrecciata, con abbastanza guasti, dà quel valore.
:::

::: esercizio Errore di lettura tollerabile [medio]
Con il $95\%$ di coppie intatte, quale errore di lettura $r$ porta $S$ esattamente a $2$?
>>> soluzione
**La condizione.** $0{,}95\,(1-2r)^2=\tfrac1{\sqrt2}$, quindi $(1-2r)^2\approx0{,}744$.
---
**Il conto.** $1-2r\approx0{,}863$ e $r\approx6{,}9\%$.
---
**La verifica.** Nel laboratorio, al $7\%$ la somma tende a poco meno di $2$.
:::

::: esercizio Tempo di misura e valore di $S$ [medio]
Due macchine hanno $S=2{,}5$ e $S=2{,}1$. Per stare $5$ scarti sopra $2$, quante volte più esecuzioni chiede la seconda? Usa $\sigma_S=\sqrt{\tfrac{4-S^2/4}N}$.
>>> soluzione
**La formula.** $N=\tfrac{25\,(4-S^2/4)}{(S-2)^2}$.
---
**I numeri.** $S=2{,}5$: $\tfrac{25\cdot2{,}4375}{0{,}25}\approx244$. $S=2{,}1$: $\tfrac{25\cdot2{,}8975}{0{,}01}\approx7244$.
---
**Il rapporto.** Circa trenta volte. Una macchina migliore risparmia più tempo di una macchina più veloce.
:::

::: esercizio Verifica di uno stato GHZ [avanzato]
Vuoi verificare che una macchina prepari $\tfrac1{\sqrt2}(\ket{000}+\ket{111})$ e non una mescolanza a metà di $000$ e $111$. Quali circuiti mandi? Quale numero separa i due casi? Quante esecuzioni servono per stare $5$ scarti dalla mescolanza, se la macchina ha qualità $0{,}8$?
>>> soluzione
**Leggere Z.** Entrambi danno $000$ e $111$ in parti uguali: è necessario, e insufficiente.
---
**Leggere X.** Un secondo circuito ha una $H$ su ogni qubit prima della lettura e dà $\langle XXX\rangle$: vale $1$ per la sovrapposizione e $0$ per la mescolanza.
---
**Le esecuzioni.** Ci si aspetta $0{,}8$, con $\sigma=\sqrt{\tfrac{1-0{,}64}N}=\tfrac{0{,}6}{\sqrt N}$. $5\sigma\le0{,}8$ dà $\sqrt N\ge3{,}75$: bastano $15$ esecuzioni. La soglia netta fa risparmiare più dei dati.
---
**La lettura.** Con così poche esecuzioni la campana è un'approssimazione grossolana, e un centinaio è una scelta più onesta.
:::

## Hai capito? {#domande}

::: domanda Errore sistematico con piccola incertezza
Dopo un milione di esecuzioni una macchina dà $S=1{,}80\pm0{,}002$. L'azienda propone di farne altre dieci milioni. Che cosa rispondi?
(x) Rifiuto: vanno ridotti i guasti. | Il valore a cui si tende dipende solo da coppie e letture.
( ) Accetto: con più dati la somma salirà. | I dati stringono la barra e lasciano il centro dov'è.
( ) Rifiuto: è dimostrato che i qubit sono separabili. | Sotto $2$ il gioco tace, e altre prove potrebbero rivelare un legame.
:::

::: domanda Uso corretto di un dato mitigato
Uno studente trova $S=1{,}95\pm0{,}03$, corregge gli errori di lettura e ottiene $2{,}25\pm0{,}035$. Può annunciare di avere escluso gli accordi?
( ) No, perché correggere i dati è sempre scorretto. | Per stimare una grandezza la correzione è lecita e utile, se dichiarata.
(x) Può dire che il dato è compatibile con coppie buone lette male. | L'esclusione vale solo con i conteggi che la macchina ha davvero restituito.
( ) Sì: sono sette scarti sopra $2$. | Il numero è giusto se è giusto il modello degli errori, che uno scettico può contestare.
:::

::: domanda Conclusioni lecite da una violazione
Una macchina con due qubit vicinissimi dà $S=2{,}6\pm0{,}01$. Quale affermazione è sostenuta dai dati?
( ) I due qubit si scambiano messaggi. | Le letture di ognuno, da sole, restano monete: nessun messaggio passa.
(x) Senza uno scambio di segnali fra i qubit, nessun accordo spiega i conteggi. | È esattamente ciò che la soglia $2$ esclude.
( ) La macchina è adatta a rompere le chiavi crittografiche. | Servono migliaia di qubit con errori molto più piccoli.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un esperimento comincia da una domanda con una soglia, fissata prima dei dati.
- I guasti spostano il risultato, le poche esecuzioni lo rendono incerto: sono due rimedi diversi.
- $S=2\sqrt2\,w(1-2r)^2$: sotto il $71\%$ di qualità il gioco non può riuscire.
- Un collaudo con risposta nota misura gli errori di lettura, che si possono correggere pagando in incertezza.
- La conclusione dice che cosa è escluso, e anche che cosa rimane possibile.
:::

**Prima di questa lezione**: [Disuguaglianza CHSH](unit:sistemi-composti-ed-entanglement-4); [Numero di esecuzioni e incertezza](unit:programmazione-in-qiskit-e-q-3).

**Dopo questa lezione**: [Algoritmo di Deutsch](unit:deutsch-jozsa-e-bernstein-vazirani-1), dove gli stessi strumenti servono a risolvere problemi; [Metriche di prestazione](unit:piattaforme-fisiche-4), per gli errori delle macchine; [Principio variazionale e VQE](unit:metodi-variazionali-vqe-e-qaoa-1).

**Per approfondire**: J. Clauser, M. Horne, A. Shimony, R. Holt, «Proposed experiment to test local hidden-variable theories», 1969; S. Storz e altri, «Loophole-free Bell inequality violation with superconducting circuits», 2023.

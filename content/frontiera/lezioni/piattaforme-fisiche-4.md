---
unit: piattaforme-fisiche-4
titolo: Metriche di prestazione
sottotitolo: Quanti qubit, quanto precisi, per quante porte: i numeri che decidono e quelli che distraggono
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Confronto fra due processori
Il primo annuncia un processore con mille qubit. Il secondo ne ha novantotto, e insiste su un numero con molti nove: $99{,}921\%$. Devi eseguire un programma con cento qubit e mille porte. Quale macchina scegli, e che cosa manca nei due comunicati per decidere?
:::

Il numero di qubit dice quanto può essere **largo** un programma. Quanto può essere **lungo** lo decide l'errore di ogni porta. Una macchina con mille qubit e porte che sbagliano una volta su cinquanta non finisce nessun programma interessante.

Questa lezione mette insieme i numeri delle precedenti in un conto solo, e spiega come si misurano: anche la misura di una precisione può essere imprecisa.

## L'idea in parole {#idea}

::: idea Mille passaggi di mano
Un messaggio passa di mano in mano per mille persone, e ciascuna lo altera una volta su mille. Quante volte arriva intatto? Una su tre, circa. Se ciascuna sbagliasse una volta su cento, arriverebbe intatto quattro volte su centomila. La bravura di ognuno si eleva alla lunghezza della catena.
:::

Per questo una fedeltà si legge guardando quanto le **manca** a cento. Fra $99\%$ e $99{,}9\%$ la differenza sembra piccola, e vale un programma dieci volte più lungo.

L'analogia ha due limiti.

- Un messaggio alterato si può ancora capire. In un circuito un errore si propaga con le porte successive, e a volte rovina tutto, a volte nulla.
- In una catena ognuno lavora da solo. Su un chip le porte vicine si disturbano, e il conto fatto una porta alla volta è ottimista.

## L'esperimento guidato {#esperimento}

Nel laboratorio un circuito a strati: in ognuno tutti i qubit fanno una porta da soli e poi una in coppia. La curva è la quota di esecuzioni che finiscono senza un solo guasto.

::: previsione Frazione di esecuzioni senza errori
Cento qubit, venti strati, porte fra due qubit che sbagliano una volta su mille, tutto il resto perfetto. Quante esecuzioni finiscono pulite?
( ) $99{,}9\%$
( ) $90\%$
(x) $37\%$
( ) $0{,}1\%$
>>> esito
Cinquanta coppie per venti strati fanno mille porte. $0{,}999^{1000}\approx e^{-1}\approx37\%$. Il numero di porte che si possono fare è all'incirca l'inverso dell'errore.
:::

::: laboratorio macchine
{"vista":"bilancio","qubit":98,"strati":15,"uno":2.5e-5,"due":7.9e-4,"lettura":4.8e-4,"scelte":[{"nome":"98 ioni, 2026","qubit":98,"strati":15,"uno":2.5e-5,"due":7.9e-4,"lettura":4.8e-4},{"nome":"105 circuiti, 2024","qubit":105,"strati":15,"uno":3.5e-4,"due":3.3e-3,"lettura":7.7e-3},{"nome":"una macchina corretta","qubit":200,"strati":60,"uno":1e-7,"due":1e-6,"lettura":1e-6}]}
---
Per le prime due macchine cerca quanti strati reggono sopra il $50\%$. Riduci i qubit a quaranta: chi ne guadagna di più? Poi, sulla seconda macchina, abbassa soltanto l'errore delle porte fra due qubit fino a $10^{-6}$. Che cosa resta a limitarla?
:::

Gli ioni reggono quindici strati. I circuiti, usati tutti insieme, partono già sotto la metà: bastano le letture a scendere al $44\%$. Migliorare una sola voce serve finché è lei la peggiore.

## Il formalismo {#formalismo}

::: legge Probabilità di un'esecuzione corretta
Se le operazioni sbagliano in modo indipendente con probabilità $\varepsilon_1,\varepsilon_2,\dots$ tutte piccole, la quota di esecuzioni senza guasti è

$$P=\prod_k(1-\varepsilon_k)\approx e^{-(\varepsilon_1+\varepsilon_2+\cdots)}.$$
:::

Il numero che conta è la somma: gli errori attesi in un'esecuzione. Con un errore atteso si finisce puliti il $37\%$ delle volte, con tre il $5\%$, con dieci una volta su ventimila.

**Come si misura l'errore di una porta.** Provarla una volta è inutile. Un errore di $10^{-3}$ si perde in quello di lettura, che spesso è più grande. L'idea è ripeterla. Si estraggono $m$ porte a caso, si aggiunge alla fine **quella** che annulla tutto il percorso, e si guarda se si ritorna a $\ket0$. Si fa per molti $m$ e si disegna la curva. Il metodo si chiama *randomized benchmarking*.

::: lettura La curva che scende
{"w":468,"h":218,"items":[{"t":"line","p":[56.0,182,378.4,182],"c":"muted","w":1.4},{"t":"line","p":[56.0,182,56.0,23.0],"c":"muted","w":1.4},{"t":"text","p":[40,112.0],"s":"½","size":14,"c":"muted"},{"t":"text","p":[40,37],"s":"1","size":14,"c":"muted"},{"t":"line","p":[56.0,107.0,378.4,107.0],"c":"muted","w":1.2,"dash":"4 4"},{"t":"poly","pts":[[56.0,44.0],[61.4,44.9],[66.7,45.7],[72.1,46.6],[77.5,47.4],[82.9,48.2],[88.2,49.0],[93.6,49.8],[99.0,50.6],[104.4,51.4],[109.7,52.2],[115.1,52.9],[120.5,53.7],[125.9,54.4],[131.2,55.1],[136.6,55.8],[142.0,56.5],[147.3,57.2],[152.7,57.9],[158.1,58.6],[163.5,59.3],[168.8,59.9],[174.2,60.6],[179.6,61.2],[185.0,61.8],[190.3,62.5],[195.7,63.1],[201.1,63.7],[206.5,64.3],[211.8,64.9],[217.2,65.5],[222.6,66.0],[227.9,66.6],[233.3,67.1],[238.7,67.7],[244.1,68.2],[249.4,68.8],[254.8,69.3],[260.2,69.8],[265.6,70.3],[270.9,70.8],[276.3,71.3],[281.7,71.8],[287.1,72.3],[292.4,72.8],[297.8,73.3],[303.2,73.7],[308.5,74.2],[313.9,74.6],[319.3,75.1],[324.7,75.5],[330.0,76.0],[335.4,76.4],[340.8,76.8],[346.2,77.2],[351.5,77.6],[356.9,78.0],[362.3,78.4],[367.7,78.8],[373.0,79.2],[378.4,79.6]],"c":"force","w":3,"parte":"a"},{"t":"circle","p":[56.0,43.9,4],"c":"force","parte":"a"},{"t":"circle","p":[96.3,51.2,4],"c":"force","parte":"a"},{"t":"circle","p":[136.6,54.2,4],"c":"force","parte":"a"},{"t":"circle","p":[176.9,62.7,4],"c":"force","parte":"a"},{"t":"circle","p":[217.2,64.0,4],"c":"force","parte":"a"},{"t":"circle","p":[257.5,70.2,4],"c":"force","parte":"a"},{"t":"circle","p":[297.8,73.5,4],"c":"force","parte":"a"},{"t":"circle","p":[338.1,75.4,4],"c":"force","parte":"a"},{"t":"circle","p":[378.4,81.3,4],"c":"force","parte":"a"},{"t":"text","p":[385.4,84.6],"s":"r = 0,0008","size":14.5,"c":"force","a":"start","parte":"a"},{"t":"poly","pts":[[56.0,44.0],[61.4,49.3],[66.7,54.1],[72.1,58.5],[77.5,62.5],[82.9,66.2],[88.2,69.6],[93.6,72.8],[99.0,75.6],[104.4,78.2],[109.7,80.6],[115.1,82.8],[120.5,84.8],[125.9,86.7],[131.2,88.4],[136.6,89.9],[142.0,91.4],[147.3,92.7],[152.7,93.9],[158.1,95.0],[163.5,96.0],[168.8,96.9],[174.2,97.7],[179.6,98.5],[185.0,99.2],[190.3,99.9],[195.7,100.5],[201.1,101.0],[206.5,101.5],[211.8,102.0],[217.2,102.4],[222.6,102.8],[227.9,103.1],[233.3,103.4],[238.7,103.7],[244.1,104.0],[249.4,104.3],[254.8,104.5],[260.2,104.7],[265.6,104.9],[270.9,105.1],[276.3,105.2],[281.7,105.4],[287.1,105.5],[292.4,105.6],[297.8,105.7],[303.2,105.9],[308.5,105.9],[313.9,106.0],[319.3,106.1],[324.7,106.2],[330.0,106.3],[335.4,106.3],[340.8,106.4],[346.2,106.4],[351.5,106.5],[356.9,106.5],[362.3,106.6],[367.7,106.6],[373.0,106.6],[378.4,106.7]],"c":"accent","w":3,"parte":"b"},{"t":"circle","p":[56.0,43.6,4],"c":"accent","parte":"b"},{"t":"circle","p":[96.3,75.4,4],"c":"accent","parte":"b"},{"t":"circle","p":[136.6,88.2,4],"c":"accent","parte":"b"},{"t":"circle","p":[176.9,99.9,4],"c":"accent","parte":"b"},{"t":"circle","p":[217.2,101.1,4],"c":"accent","parte":"b"},{"t":"circle","p":[257.5,105.0,4],"c":"accent","parte":"b"},{"t":"circle","p":[297.8,106.3,4],"c":"accent","parte":"b"},{"t":"circle","p":[338.1,105.0,4],"c":"accent","parte":"b"},{"t":"circle","p":[378.4,108.4,4],"c":"accent","parte":"b"},{"t":"text","p":[385.4,111.7],"s":"r = 0,005","size":14.5,"c":"accent","a":"start","parte":"b"},{"t":"line","p":[56.0,32,93.2,32],"c":"force2","w":1.6,"dash":"4 3","parte":"l"},{"t":"arrow","p":[61.6,32,61.6,43.2],"c":"force2","w":2.4,"parte":"l"},{"t":"text","p":[98.2,37],"s":"errore di lettura","size":14,"c":"force2","a":"start","parte":"l"},{"t":"text","p":[217.2,206],"s":"porte in fila","size":14,"c":"muted"}]}
---
$$P(m)=\tfrac12+\parte{l}{A}\,(1-2r)^m,\qquad\parte{a}{r=0{,}0008},\quad\parte{b}{r=0{,}005}$$

[a] una porta buona : la curva scende piano, e conta la pendenza più dell'altezza
[b] una porta mediocre : dopo duecento porte si è vicini a una moneta
[l] $A$ : preparazione e lettura spostano la partenza, e lasciano intatto il ritmo della discesa
:::

::: legge Prova con porte casuali
Qualunque [forma](unit:matrici-densita-e-canali-3) abbia il rumore, la media su porte estratte a caso lo rende uguale in tutte le direzioni. Il ritorno a $\ket0$ scende come $(1-2r)^m$, dove $r$ è l'errore medio per porta, uno meno la fedeltà media.
:::

**Cinque macchine a confronto.** I valori sono quelli dichiarati dai gruppi che le hanno costruite.

| Macchina | Qubit | Errore, porta su due | Collegamenti |
|---|---|---|---|
| ioni di bario, 2026 | $98$ | $0{,}079\%$ | tutti con tutti |
| circuiti superconduttori, 2024 | $105$ | $0{,}33\%$ | quattro vicini |
| atomi neutri, 2026 | centinaia | $0{,}15\%$ | spostando gli atomi |
| spin nel silicio, 2025 | $2$ | sotto l'$1\%$ | il vicino |
| fotoni, 2025 | pochi | $0{,}8\%$, perdite escluse | fibre ottiche |

La tabella invecchierà in fretta. Il modo di leggerla resta: larghezza, errore, collegamenti, e i tempi, che qui mancano.

::: metodo Criteri di lettura di un annuncio
1. L'errore è una **media** o il valore della coppia migliore?
2. È misurato con una porta alla volta o con tutte insieme?
3. Quanto sbagliano preparazione e lettura?
4. Chi può fare una porta con chi? Ogni collegamento mancante costa [scambi](unit:universalita-e-compilazione-3), cioè tre CNOT l'uno.
5. Quanto dura uno strato, e quante esecuzioni al secondo si fanno?
6. Quanti qubit sono stati usati **nello stesso circuito**?
:::

**Un numero per tutto.** Il **volume quantistico** prova circuiti quadrati, $n$ qubit per $n$ strati di porte a caso, e cerca il più grande che riesca. Se riesce fino a $n$, il volume è $2^n$. È una prova onesta perché mette alla prova tutto insieme, e ha il limite di essere quadrata: tace su programmi stretti e lunghi, o larghi e corti.

::: approfondimento Attenuazione degli errori
Se le esecuzioni pulite sono poche, il risultato è comunque sepolto nella media. Si può provare a estrarlo: si ripete il circuito aumentando il rumore di proposito, per esempio sostituendo una porta con tre, e si prolunga la curva all'indietro fino al rumore zero. Si chiama **attenuazione** degli errori. Funziona su circuiti brevi, e ha un prezzo: se la quota pulita è $P$, le ripetizioni crescono come $\tfrac1{P^2}$. Con $P=15\%$ sono circa cinquanta volte tante, con $P=0{,}7\%$ ventimila. La correzione degli errori, che lavora **durante** il calcolo, serve a uscire da questa spirale.
:::

## Le dimostrazioni {#dimostrazione}

**Il prodotto.** $\ln\prod(1-\varepsilon_k)=\sum\ln(1-\varepsilon_k)$, e $\ln(1-\varepsilon)=-\varepsilon-\tfrac{\varepsilon^2}2-\cdots$ Con $\varepsilon\sim10^{-3}$ il secondo termine è duemila volte più piccolo del primo. $\square$

**La media sulle porte.** Un rumore accorcia i tre assi di $k_x,k_y,k_z$. Prima del rumore una porta a caso ha girato lo stato, e l'ultima porta disfa tutti i giri: visto dal sistema di partenza, il rumore agisce ogni volta lungo assi scelti a caso. In media ogni direzione si accorcia allo stesso modo, $\bar k=\tfrac{k_x+k_y+k_z}3$. Dopo $m$ porte la freccia di $\ket0$ è lunga $\bar k^m$. $\square$

**Dal fattore all'errore.** La fedeltà media è $\tfrac12+\tfrac{k_x+k_y+k_z}6=\tfrac{1+\bar k}2$, quindi $r=\tfrac{1-\bar k}2$ e $\bar k=1-2r$. Una lettura che sbaglia con probabilità $e$ moltiplica la distanza da $\tfrac12$ per $1-2e$, una volta sola: entra in $A$ e lascia stare il ritmo. $\square$

## Esempi svolti {#esempi}

::: esempio Scelta della macchina per un circuito
Confronta le prime due macchine della tabella su un circuito con $40$ qubit e $20$ strati, con gli errori del laboratorio.

**Le operazioni.** $800$ porte da soli, $400$ in coppia, $40$ letture.

**Gli ioni.** $800\cdot2{,}5\cdot10^{-5}+400\cdot7{,}9\cdot10^{-4}+40\cdot4{,}8\cdot10^{-4}\approx0{,}355$ errori attesi: $P\approx70\%$.

**I circuiti.** $0{,}28+1{,}32+0{,}31\approx1{,}91$ errori: $P\approx15\%$, e meno ancora se il circuito chiede scambi.

**E il tempo.** I circuiti fanno uno strato in un decimo di microsecondo, gli ioni in tempi migliaia di volte più lunghi. Anche ripetendo cinque volte tanto, i primi finiscono molto prima.
:::

::: esempio Errore medio da due lunghezze
In una prova con porte a caso si ritorna a $\ket0$ nel $93\%$ dei casi dopo $50$ porte e nel $78\%$ dopo $200$. Quanto sbaglia una porta? E la lettura?

**Il ritmo.** Si toglie $\tfrac12$: $0{,}43$ e $0{,}28$. In $150$ porte il fattore è $0{,}651$, cioè $0{,}99714$ per porta.

**L'errore.** $r=\tfrac{1-0{,}99714}2\approx1{,}4\cdot10^{-3}$.

**La partenza.** $A=\tfrac{0{,}43}{0{,}99714^{50}}\approx0{,}496$: preparazione e lettura, insieme, sbagliano circa lo $0{,}4\%$.
:::

::: esempio Volume quantistico
La prova del volume quantistico si supera quando la quota pulita è almeno $48\%$. Ogni strato ha $\tfrac n2$ porte generiche, che valgono tre porte native ciascuna. Quale $n$ si raggiunge con un errore di $7{,}9\cdot10^{-4}$? E di $3{,}3\cdot10^{-3}$?

**L'equazione.** $\tfrac32n^2\varepsilon=\ln\tfrac1{0{,}48}\approx0{,}73$.

**I valori.** $n\approx24{,}8$ e $n\approx12{,}2$: volumi attorno a $2^{25}$ e $2^{12}$.

**La lettura.** $n$ cresce come $\tfrac1{\sqrt\varepsilon}$. Con cento qubit a disposizione se ne usano bene venticinque: gli altri aspettano porte migliori.
:::

```python Misurare un errore con porte a caso
from itertools import permutations, product
from random import Random

def per(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(3)) for j in range(3)] for i in range(3)]

def det(M):
    (a, b, c), (d, e, f), (g, h, i) = M
    return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g)

# le 24 rotazioni che portano gli assi negli assi
porte = []
for p in permutations(range(3)):
    for s in product((1, -1), repeat=3):
        M = [[s[i] if p[i] == j else 0 for j in range(3)] for i in range(3)]
        if det(M) == 1:
            porte.append(M)
print("porte:", len(porte))

p, lettura = 0.006, 0.02                      # segno rovesciato, errore di lettura
K = [1 - 2 * p, 1 - 2 * p, 1]
caso = Random(5)

def ritorno(m, prove=300):
    totale = 0
    for _ in range(prove):
        fatto, v = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [0, 0, 1]
        for _ in range(m):
            G = caso.choice(porte)
            v = [K[i] * sum(G[i][j] * v[j] for j in range(3)) for i in range(3)]
            fatto = per(G, fatto)
        z = sum(fatto[i][2] * v[i] for i in range(3))     # l'ultima porta disfa il percorso
        totale += (1 + (1 - 2 * lettura) * z) / 2
    return totale / prove

misure = {m: ritorno(m) for m in (1, 50, 100, 200)}
for m, quota in misure.items():
    print(f"m = {m:3}: {quota:.3f}")
fattore = ((misure[200] - 0.5) / (misure[1] - 0.5)) ** (1 / 199)
print(f"errore misurato {(1 - fattore) / 2:.5f}, errore vero {2 * p / 3:.5f}")
>>> uscita
porte: 24
m =   1: 0.976
m =  50: 0.820
m = 100: 0.716
m = 200: 0.596
errore misurato 0.00401, errore vero 0.00400
```

Il rumore del programma ha una direzione, l'errore di lettura è cinque volte più grande di quello cercato, e il metodo trova lo stesso il valore giusto: $\tfrac{2p}3$, uno meno la fedeltà media.

## Gli errori tipici {#errori}

::: errore Numero di qubit come unica misura
«Mille qubit battono cento.» Dipende da quanti se ne possono usare nello stesso circuito prima che un errore sia quasi certo. Con porte all'un per cento, cento qubit reggono un solo strato.
:::

::: errore Fedeltà non confrontabili
Una fedeltà per porte su un qubit, una per porte su due, una per l'intero circuito, una **logica** cioè dopo la correzione: sono quattro cose diverse, e un titolo le chiama tutte «fedeltà».
:::

::: errore Errori misurati su porte isolate
Una coppia che lavora da sola sbaglia meno che insieme a tutte le altre. I dati utili sono quelli misurati con tutte le porte accese nello stesso momento.
:::

## Esercizi {#esercizi}

::: esercizio Errori attesi in cinquecento porte [base]
Un circuito ha $500$ porte con errore dello $0{,}2\%$. Quanti errori ti aspetti? Quante esecuzioni finiscono pulite?
>>> soluzione
**Gli errori attesi.** $500\cdot0{,}002=1$.
---
**La quota.** $e^{-1}\approx37\%$.
:::

::: esercizio Lettura simultanea di cento qubit [base]
Cento qubit si leggono con un errore dell'$1\%$ ciascuno. Quante volte le cento risposte sono tutte giuste? E con un errore dello $0{,}05\%$?
>>> soluzione
**L'un per cento.** $0{,}99^{100}\approx37\%$.
---
**Lo $0{,}05\%$.** $0{,}9995^{100}\approx95\%$.
:::

::: esercizio Costo della connettività limitata [medio]
Un circuito chiede $200$ porte fra coppie qualunque. La macchina A le fa direttamente con errore $0{,}2\%$. La macchina B ha errore $0{,}1\%$, e ogni porta richiede in media due scambi, tre porte ciascuno. Quale conviene?
>>> soluzione
**La prima.** $200\cdot0{,}002=0{,}4$ errori: $P\approx67\%$.
---
**La seconda.** $200\cdot7\cdot0{,}001=1{,}4$ errori: $P\approx25\%$.
---
**La lettura.** I collegamenti valgono quanto un errore sette volte più piccolo.
:::

::: esercizio Stima del decadimento da tre punti [medio]
Una prova dà ritorni $0{,}97$ per $m=1$, $0{,}83$ per $m=100$. Stima $r$. Quale ritorno prevedi per $m=300$?
>>> soluzione
**Il ritmo.** $\tfrac{0{,}33}{0{,}47}\approx0{,}702$ in $99$ porte: $0{,}99643$ per porta, $r\approx1{,}8\cdot10^{-3}$.
---
**La previsione.** $0{,}5+0{,}33\cdot0{,}99643^{200}\approx0{,}5+0{,}33\cdot0{,}489\approx0{,}66$.
:::

::: esercizio Costo statistico della mitigazione [avanzato]
Una media vera $\mu$, fra $-1$ e $1$, arriva ridotta a $P\mu$, perché le esecuzioni guaste danno in media zero. Si divide il risultato per $P$. Dimostra che per la stessa precisione servono $\tfrac1{P^2}$ ripetizioni in più, e trova come crescono con il numero di porte.
>>> soluzione
**L'errore della media.** Con $N$ esecuzioni che valgono $\pm1$ la media ha una deviazione al più $\tfrac1{\sqrt N}$, [come per ogni conteggio](unit:programmazione-in-qiskit-e-q-3).
---
**Dividendo per $P$.** Anche la deviazione si divide: $\tfrac1{P\sqrt N}$. Per riportarla al valore di prima $N$ va moltiplicato per $\tfrac1{P^2}$.
---
**La crescita.** Con $g$ porte $P\approx e^{-g\varepsilon}$: il costo è $e^{2g\varepsilon}$, esponenziale. Raddoppiare le porte eleva il costo al quadrato, e per circuiti lunghi l'attenuazione da sola è senza speranza. $\square$
:::

## Hai capito? {#domande}

::: domanda Effetto di una fedeltà più alta
Una macchina passa da una fedeltà di $99{,}5\%$ a una di $99{,}95\%$. Quanto possono allungarsi i programmi?
(x) Di dieci volte. | L'errore scende da $0{,}5\%$ a $0{,}05\%$, e le porte possibili sono circa il suo inverso.
( ) Del doppio, circa. | Raddoppierebbero con un errore dimezzato.
( ) Dello $0{,}45\%$, la differenza fra i due numeri. | Conta quanto manca a cento, che si è ridotto di dieci volte.
:::

::: domanda Motivazione delle sequenze casuali
Perché si misura l'errore con lunghe serie di porte estratte a caso, invece che con una porta sola?
(x) Per far emergere l'errore della porta da quello di lettura, e mediare su tutte le direzioni. | Il primo si accumula con $m$, il secondo compare una volta.
( ) Per scaldare il chip fino alla temperatura di lavoro. | La temperatura è regolata altrove.
( ) Per provare la macchina con programmi utili. | I percorsi tornano al punto di partenza: non calcolano nulla.
:::

::: domanda Contributo dominante all'errore
Su un circuito gli errori attesi sono $0{,}3$ per le porte singole, $1{,}3$ per quelle in coppia, $0{,}3$ per le letture. Hai fondi per dimezzarne uno. Quale?
( ) Le letture, perché vengono alla fine. | L'ordine è indifferente: conta la somma.
(x) Le porte in coppia. | Si passa da $1{,}9$ a $1{,}25$ errori, e la quota pulita quasi raddoppia.
( ) Uno qualunque: il prodotto è lo stesso. | Dimezzare $1{,}3$ toglie più che dimezzare $0{,}3$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con $s$ errori attesi le esecuzioni pulite sono $e^{-s}$: le porte possibili sono circa l'inverso dell'errore.
- L'errore di una porta si misura dalla pendenza di lunghe serie a caso, al riparo dagli errori di lettura.
- Larghezza, errore, collegamenti e tempi vanno letti insieme.
- Ripetere e ripulire dopo costa in modo esponenziale: per programmi lunghi bisogna correggere durante il calcolo.
:::

**Prima di questa lezione**: [Ioni intrappolati e atomi neutri](unit:piattaforme-fisiche-3); [Esperimento di Bell con guasti e incertezze](unit:programmazione-in-qiskit-e-q-4).

**Dopo questa lezione**: [Codice a ripetizione](unit:correzione-degli-errori-1); [Simulatori analogici e digitali](unit:simulazione-quantistica-4); [Mitigazione del rumore e limiti](unit:metodi-variazionali-vqe-e-qaoa-4).

**Per approfondire**: E. Magesan, J. M. Gambetta, J. Emerson, «Scalable and robust randomized benchmarking of quantum processes», 2011; A. W. Cross e altri, «Validating quantum computers using randomized model circuits», 2019; Google Quantum AI, *Willow Spec Sheet*, 2024; A. Ransford e altri, «A 98-qubit trapped-ion quantum computer with all-to-all connectivity», 2026.

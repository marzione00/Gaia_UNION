---
unit: correzione-degli-errori-1
titolo: Codice a ripetizione
sottotitolo: Scoprire un errore senza guardare il dato che ha colpito
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Protezione senza clonazione
Per proteggere un bit se ne scrivono tre copie e si vota a maggioranza. È il metodo più vecchio che ci sia. Con un qubit in $\alpha\ket0+\beta\ket1$ si incontrano tre ostacoli: le copie sono [vietate](unit:misura-e-regola-di-born-4), guardare il dato per votare lo distrugge, e gli errori hanno infinite sfumature, da una rotazione di un grado in su. Perché allora si dice che gli errori quantistici si possono correggere?
:::

Fino al $1995$ molti fisici pensavano che non fosse possibile. La risposta di Peter Shor aggira i tre ostacoli con una sola idea: fare domande che riguardano **l'errore** e tacciono sul dato. In questa lezione la si vede nel caso più piccolo, con tre qubit e un solo tipo di guasto.

## L'idea in parole {#idea}

::: idea Tre custodi discreti
Tre custodi conoscono la stessa parola segreta, e uno potrebbe averla scritta male. Nessuno deve pronunciarla. Si può però chiedere al primo e al secondo: «le vostre parole sono uguali?». E poi al secondo e al terzo. Se la prima risposta è no e la seconda è sì, ha sbagliato il primo. Il colpevole è trovato, e la parola resta segreta.
:::

Un qubit protetto fa così. Il dato è sparso su tre qubit, e si misurano soltanto i confronti fra vicini. Le risposte si chiamano **sindrome**, come i sintomi di una malattia: dicono che cosa non va senza raccontare la vita del paziente.

L'analogia ha due limiti.

- I custodi hanno ciascuno la parola intera. Nessuno dei tre qubit conosce $\alpha$ e $\beta$: presi da soli danno risposte a caso, e il dato sta nel loro legame.
- Una parola è giusta o sbagliata. Un qubit può essere sbagliato di poco. Sarà la domanda stessa a costringere l'errore a decidersi.

## L'esperimento guidato {#esperimento}

Nel laboratorio ci sono i tre qubit, numerati $2,1,0$ da sinistra, e fra loro le luci delle due domande: accese se i vicini sono diversi. Il cerchio verde indica il qubit che il rimedio rovescia.

::: previsione Errore residuo del codice a tre qubit
Ogni qubit si rovescia con probabilità $10\%$, indipendentemente dagli altri. Con tre qubit e la correzione, quanto spesso il dato finale è sbagliato?
( ) $30\%$
( ) $10\%$
(x) $2{,}8\%$
( ) $0{,}1\%$
>>> esito
Si sbaglia quando si rovesciano almeno due qubit su tre: $3\cdot0{,}1^2\cdot0{,}9+0{,}1^3=0{,}028$. Con tre qubit gli errori sono più frequenti, e la maggior parte si ripara.
:::

::: laboratorio sindromi
{"vista":"tre","errori":[0,0,0],"p":0.1}
---
Rovescia un qubit alla volta e annota le due risposte. Poi rovesciane due: quale rimedio viene scelto, e che cosa resta alla fine? Infine sposta la probabilità e cerca il punto in cui tre qubit non servono più a niente.
:::

Due errori danno la stessa sindrome di uno solo, quello sul terzo qubit. Il rimedio rovescia anche lui, e tutti e tre risultano rovesciati: un errore completo, che nessuna domanda vede. Il punto di pareggio è al $50\%$.

## Il formalismo {#formalismo}

::: definizione Codice a ripetizione
Il **codice a ripetizione** scrive

$$\alpha\ket0+\beta\ket1\ \longmapsto\ \alpha\ket{000}+\beta\ket{111}.$$

Bastano due CNOT dal qubit con il dato verso due qubit a $\ket0$.
:::

Non è una copia. Tre copie sarebbero $(\alpha\ket0+\beta\ket1)$ per sé stesso tre volte, con otto termini; qui i termini restano due, e i tre qubit sono intrecciati.

::: lettura Chiedere «siete uguali?»
{"w":430,"h":228,"items":[{"t":"line","p":[40,34,398,34],"c":"muted","w":1.8},{"t":"text","p":[26,39],"s":"2","size":14.5,"c":"muted"},{"t":"line","p":[40,74,398,74],"c":"muted","w":1.8},{"t":"text","p":[26,79],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[40,114,398,114],"c":"muted","w":1.8},{"t":"text","p":[26,119],"s":"0","size":14.5,"c":"muted"},{"t":"line","p":[40,164,336,164],"c":"muted","w":1.8},{"t":"text","p":[26,169],"s":"a","size":14.5,"c":"muted"},{"t":"line","p":[40,204,336,204],"c":"muted","w":1.8},{"t":"text","p":[26,209],"s":"b","size":14.5,"c":"muted"},{"t":"line","p":[74,34,74,85],"c":"force","w":2.2,"parte":"c"},{"t":"circle","p":[74,34,5],"c":"force","parte":"c"},{"t":"poly","pts":[[85.0,74.0],[84.8,76.1],[84.2,78.2],[83.1,80.1],[81.8,81.8],[80.1,83.1],[78.2,84.2],[76.1,84.8],[74.0,85.0],[71.9,84.8],[69.8,84.2],[67.9,83.1],[66.2,81.8],[64.9,80.1],[63.8,78.2],[63.2,76.1],[63.0,74.0],[63.2,71.9],[63.8,69.8],[64.9,67.9],[66.2,66.2],[67.9,64.9],[69.8,63.8],[71.9,63.2],[74.0,63.0],[76.1,63.2],[78.2,63.8],[80.1,64.9],[81.8,66.2],[83.1,67.9],[84.2,69.8],[84.8,71.9],[85.0,74.0]],"c":"force","w":2.2,"parte":"c"},{"t":"line","p":[63,74,85,74],"c":"force","w":2.2,"parte":"c"},{"t":"line","p":[104,34,104,125],"c":"force","w":2.2,"parte":"c"},{"t":"circle","p":[104,34,5],"c":"force","parte":"c"},{"t":"poly","pts":[[115.0,114.0],[114.8,116.1],[114.2,118.2],[113.1,120.1],[111.8,121.8],[110.1,123.1],[108.2,124.2],[106.1,124.8],[104.0,125.0],[101.9,124.8],[99.8,124.2],[97.9,123.1],[96.2,121.8],[94.9,120.1],[93.8,118.2],[93.2,116.1],[93.0,114.0],[93.2,111.9],[93.8,109.8],[94.9,107.9],[96.2,106.2],[97.9,104.9],[99.8,103.8],[101.9,103.2],[104.0,103.0],[106.1,103.2],[108.2,103.8],[110.1,104.9],[111.8,106.2],[113.1,107.9],[114.2,109.8],[114.8,111.9],[115.0,114.0]],"c":"force","w":2.2,"parte":"c"},{"t":"line","p":[93,114,115,114],"c":"force","w":2.2,"parte":"c"},{"t":"rect","p":[134,18,40,112],"c":"body","r":6},{"t":"rect","p":[134,18,40,112],"c":"force3","r":6,"vuoto":true,"parte":"e"},{"t":"text","p":[154,80],"s":"?","size":22,"c":"force3","parte":"e"},{"t":"line","p":[206,34,206,175],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[206,34,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[217.0,164.0],[216.8,166.1],[216.2,168.2],[215.1,170.1],[213.8,171.8],[212.1,173.1],[210.2,174.2],[208.1,174.8],[206.0,175.0],[203.9,174.8],[201.8,174.2],[199.9,173.1],[198.2,171.8],[196.9,170.1],[195.8,168.2],[195.2,166.1],[195.0,164.0],[195.2,161.9],[195.8,159.8],[196.9,157.9],[198.2,156.2],[199.9,154.9],[201.8,153.8],[203.9,153.2],[206.0,153.0],[208.1,153.2],[210.2,153.8],[212.1,154.9],[213.8,156.2],[215.1,157.9],[216.2,159.8],[216.8,161.9],[217.0,164.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[195,164,217,164],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[234,74,234,175],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[234,74,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[245.0,164.0],[244.8,166.1],[244.2,168.2],[243.1,170.1],[241.8,171.8],[240.1,173.1],[238.2,174.2],[236.1,174.8],[234.0,175.0],[231.9,174.8],[229.8,174.2],[227.9,173.1],[226.2,171.8],[224.9,170.1],[223.8,168.2],[223.2,166.1],[223.0,164.0],[223.2,161.9],[223.8,159.8],[224.9,157.9],[226.2,156.2],[227.9,154.9],[229.8,153.8],[231.9,153.2],[234.0,153.0],[236.1,153.2],[238.2,153.8],[240.1,154.9],[241.8,156.2],[243.1,157.9],[244.2,159.8],[244.8,161.9],[245.0,164.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[223,164,245,164],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[270,74,270,215],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[270,74,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[281.0,204.0],[280.8,206.1],[280.2,208.2],[279.1,210.1],[277.8,211.8],[276.1,213.1],[274.2,214.2],[272.1,214.8],[270.0,215.0],[267.9,214.8],[265.8,214.2],[263.9,213.1],[262.2,211.8],[260.9,210.1],[259.8,208.2],[259.2,206.1],[259.0,204.0],[259.2,201.9],[259.8,199.8],[260.9,197.9],[262.2,196.2],[263.9,194.9],[265.8,193.8],[267.9,193.2],[270.0,193.0],[272.1,193.2],[274.2,193.8],[276.1,194.9],[277.8,196.2],[279.1,197.9],[280.2,199.8],[280.8,201.9],[281.0,204.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[259,204,281,204],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[298,114,298,215],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[298,114,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[309.0,204.0],[308.8,206.1],[308.2,208.2],[307.1,210.1],[305.8,211.8],[304.1,213.1],[302.2,214.2],[300.1,214.8],[298.0,215.0],[295.9,214.8],[293.8,214.2],[291.9,213.1],[290.2,211.8],[288.9,210.1],[287.8,208.2],[287.2,206.1],[287.0,204.0],[287.2,201.9],[287.8,199.8],[288.9,197.9],[290.2,196.2],[291.9,194.9],[293.8,193.8],[295.9,193.2],[298.0,193.0],[300.1,193.2],[302.2,193.8],[304.1,194.9],[305.8,196.2],[307.1,197.9],[308.2,199.8],[308.8,201.9],[309.0,204.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[287,204,309,204],"c":"accent","w":2.2,"parte":"d"},{"t":"rect","p":[319,148,34,32],"c":"body","r":5},{"t":"rect","p":[319,148,34,32],"c":"force2","r":5,"vuoto":true,"parte":"m"},{"t":"poly","pts":[[346.0,170.0],[345.7,167.4],[344.7,165.0],[343.1,162.9],[341.0,161.3],[338.6,160.3],[336.0,160.0],[333.4,160.3],[331.0,161.3],[328.9,162.9],[327.3,165.0],[326.3,167.4],[326.0,170.0]],"c":"force2","w":1.8,"parte":"m"},{"t":"line","p":[336,170,344,156],"c":"force2","w":1.8,"parte":"m"},{"t":"rect","p":[319,188,34,32],"c":"body","r":5},{"t":"rect","p":[319,188,34,32],"c":"force2","r":5,"vuoto":true,"parte":"m"},{"t":"poly","pts":[[346.0,210.0],[345.7,207.4],[344.7,205.0],[343.1,202.9],[341.0,201.3],[338.6,200.3],[336.0,200.0],[333.4,200.3],[331.0,201.3],[328.9,202.9],[327.3,205.0],[326.3,207.4],[326.0,210.0]],"c":"force2","w":1.8,"parte":"m"},{"t":"line","p":[336,210,344,196],"c":"force2","w":1.8,"parte":"m"},{"t":"text","p":[366,169],"s":"2 ⊕ 1","size":15,"c":"force2","a":"start","parte":"m"},{"t":"text","p":[366,209],"s":"1 ⊕ 0","size":15,"c":"force2","a":"start","parte":"m"}]}
---
$$\parte{c}{\alpha\ket{000}+\beta\ket{111}}\ \xrightarrow{\ \parte{e}{X_1}\ }\ \alpha\ket{010}+\beta\ket{101}\ \xrightarrow{\ \parte{d}{Z_2Z_1,\ Z_1Z_0}\ }\ \parte{m}{(1,1)}$$

[c] due CNOT : spargono il dato sui tre qubit
[e] il guasto : ignoto, al massimo una $X$. Nell'esempio colpisce il qubit $1$
[d] le domande : ogni qubit di servizio raccoglie la parità di due vicini
[m] la sindrome : $1$ vuol dire «diversi». Entrambe accese: colpevole il qubit in mezzo
:::

Nei due termini $\ket{010}$ e $\ket{101}$ i vicini sono diversi **allo stesso modo**. La risposta è certa, uguale per i due termini, e tace su $\alpha$ e $\beta$: il dato attraversa la misura senza accorgersene.

| Errore | $2$ e $1$ | $1$ e $0$ | Rimedio |
|---|---|---|---|
| nessuno | $0$ | $0$ | nessuno |
| $X_2$ | $1$ | $0$ | $X_2$ |
| $X_1$ | $1$ | $1$ | $X_1$ |
| $X_0$ | $0$ | $1$ | $X_0$ |

::: legge Errore residuo e soglia
Se ogni qubit si rovescia con probabilità $p$, dopo la correzione il dato è sbagliato con probabilità

$$p_3=3p^2-2p^3,$$

minore di $p$ per ogni $p<\tfrac12$.
:::

Per $p$ piccolo conta il quadrato: con $p=1\%$ si scende allo $0{,}03\%$. Con cinque qubit la potenza diventa la terza, $10p^3$, e così via.

**E gli errori piccoli?** Supponi che il qubit $1$ giri di un piccolo angolo $\theta$ attorno all'asse $x$: $\cos\tfrac\theta2\,I-i\sin\tfrac\theta2\,X_1$. Lo stato diventa una sovrapposizione di «nessun errore» e «scambio completo». Le domande misurano proprio quale dei due: con probabilità $\cos^2\tfrac\theta2$ rispondono $00$ e l'errore è **sparito**; altrimenti rispondono $11$ e l'errore è diventato una $X$ intera, che si ripara.

::: legge Discretizzazione degli errori
Misurare la sindrome trasforma un errore qualunque, anche continuo, in uno dei pochi errori che il codice sa distinguere. È la **discretizzazione degli errori**.
:::

La misura, che sembrava il terzo ostacolo, è diventata lo strumento.

::: approfondimento Errori di segno non rilevati
Una $Z$ su uno qualunque dei tre qubit porta a $\alpha\ket{000}-\beta\ket{111}$. I vicini restano uguali, le domande rispondono $00$, e il dato è rovinato. Peggio: i qubit esposti sono tre, quindi il rovescio del segno è tre volte più frequente che con un qubit solo. Il codice protegge da un errore e aggrava l'altro. Nella macchina reale i due capitano insieme, e la prossima lezione mostra come curarli entrambi, mettendo un codice dentro l'altro.
:::

## Le dimostrazioni {#dimostrazione}

**La sindrome tace sul dato.** Un errore $X$ su un insieme di qubit rovescia le stesse cifre in $\ket{000}$ e in $\ket{111}$. La parità di due cifre cambia quando se ne rovescia una sola, ed è la stessa per una coppia di cifre e per la coppia opposta. Le due risposte dipendono quindi soltanto dall'insieme colpito, e lo stato resta com'è, perché è già un [autostato](unit:osservabili-e-autovalori-2) di $Z_2Z_1$ e $Z_1Z_0$. $\square$

**La probabilità.** Zero o un errore si riparano, due o tre no. Due esatti: $3p^2(1-p)$. Tre: $p^3$. La somma è $3p^2-2p^3$, e $p-p_3=p(1-p)(1-2p)$, positivo per $p<\tfrac12$. $\square$

**Le rotazioni.** Dopo la rotazione lo stato è $\cos\tfrac\theta2\ket{\Psi}-i\sin\tfrac\theta2X_1\ket\Psi$. I due addendi hanno sindromi diverse, quindi sono perpendicolari, e la misura ne sceglie uno con la probabilità data dal quadrato del coefficiente. Nessuna traccia di $\theta$ resta nello stato. $\square$

## Esempi svolti {#esempi}

::: esempio Interpretazione di una sindrome
Le domande rispondono $(0,1)$. Quale errore è avvenuto? Quale altra storia darebbe la stessa risposta?

**La lettura.** $2$ e $1$ sono uguali, $1$ e $0$ diversi: $X_0$.

**L'altra storia.** $X_2$ e $X_1$ insieme: anche così $2$ e $1$ sono uguali, e $1$ e $0$ diversi.

**La scelta.** Con $p=1\%$ la prima capita circa $100$ volte più spesso della seconda. Un codice scommette sulla spiegazione più semplice.
:::

::: esempio Discretizzazione di una rotazione
Il qubit $1$ gira di $10°$ attorno a $x$. Con quale probabilità le domande segnalano un errore? Che cosa resta dopo la correzione?

**La probabilità.** $\sin^25°\approx0{,}0076$.

**Dopo.** In ogni caso il dato è perfetto: $99{,}24$ volte su cento perché la misura ha riportato il qubit al suo posto, le altre perché la $X$ è stata tolta.

**Senza codice** la rotazione resterebbe, e altre dieci uguali porterebbero a $110°$. Le domande frequenti impediscono agli errori piccoli di sommarsi.
:::

::: esempio Affidabilità dopo mille passi
A ogni passo ogni qubit si rovescia con probabilità $0{,}1\%$. Quanto spesso il dato resiste mille passi, con un qubit solo e con tre qubit corretti a ogni passo?

**Un qubit.** Resta giusto con probabilità $\tfrac{1+(1-0{,}002)^{1000}}2\approx0{,}57$: quasi una moneta.

**Tre qubit.** A ogni passo si sbaglia con probabilità $3\cdot10^{-6}$: dopo mille, $0{,}3\%$.

**La condizione.** Le domande stesse devono essere quasi perfette. Quando sbagliano anche loro, il conto cambia, e lo vedremo nell'ultima lezione della stazione.
:::

```qiskit Tre qubit, due domande, anche per un errore piccolo
from math import acos, pi

import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

def circuito(guasto):
    qc = QuantumCircuit(5)                 # 2, 1, 0 per il dato, 4 e 3 per le domande
    qc.ry(2 * acos(0.6), 2)                # 0.6|0> + 0.8|1>
    qc.cx(2, 1)
    qc.cx(2, 0)
    guasto(qc)
    for da, a in ((2, 4), (1, 4), (1, 3), (0, 3)):
        qc.cx(da, a)
    return qc

rimedio = {0b00: 0, 0b10: 0b100, 0b11: 0b010, 0b01: 0b001}
guasti = {
    "nessuno": lambda qc: None,
    "X2": lambda qc: qc.x(2),
    "X1": lambda qc: qc.x(1),
    "X0": lambda qc: qc.x(0),
    "10 gradi": lambda qc: qc.rx(pi / 18, 1),
    "X2, X1": lambda qc: (qc.x(2), qc.x(1)),
}
for nome, guasto in guasti.items():
    # una riga per ogni sindrome, una colonna per ogni configurazione dei tre qubit
    tabella = Statevector(circuito(guasto)).data.reshape(4, 8)
    for s, riga in enumerate(tabella):
        quota = float(np.sum(abs(riga) ** 2))
        if quota < 1e-9:
            continue
        dopo = [abs(riga[k ^ rimedio[s]]) / quota**0.5 for k in (0b000, 0b111)]
        print(f"{nome:10} sindrome {s:02b} ({quota:.4f})  000: {dopo[0]:.2f}  111: {dopo[1]:.2f}")
>>> uscita
nessuno    sindrome 00 (1.0000)  000: 0.60  111: 0.80
X2         sindrome 10 (1.0000)  000: 0.60  111: 0.80
X1         sindrome 11 (1.0000)  000: 0.60  111: 0.80
X0         sindrome 01 (1.0000)  000: 0.60  111: 0.80
10 gradi   sindrome 00 (0.9924)  000: 0.60  111: 0.80
10 gradi   sindrome 11 (0.0076)  000: 0.60  111: 0.80
X2, X1     sindrome 01 (1.0000)  000: 0.80  111: 0.60
```

Dopo il rimedio le due ampiezze tornano $0{,}6$ e $0{,}8$ in ogni riga, tranne l'ultima: con due errori si sono scambiate, e il dato è diventato $X$ del dato.

## Gli errori tipici {#errori}

::: errore Misura diretta dei qubit di dato
Misurare i tre qubit uno per uno e scegliere la maggioranza dà la risposta giusta alla domanda «zero o uno?», e riduce $\alpha\ket{000}+\beta\ket{111}$ a uno dei due termini. Si è salvato un bit e perso un qubit.
:::

::: errore Sindrome intesa come certezza
La sindrome è un indizio. Con due errori indica il qubit innocente, con piena sicurezza. Un codice abbassa la probabilità di sbagliare, e nessun codice la porta a zero.
:::

::: errore Qubit di sindrome lasciati intrecciati
I qubit di servizio vanno letti, oppure riportati a $\ket0$. Se se ne vanno intrecciati con l'errore, portano con sé una notizia sull'errore e nessuna sul dato: è ciò che si vuole. Se una porta sbagliata li lega al dato, lo misurano.
:::

## Esercizi {#esercizi}

::: esercizio Sindromi degli errori singoli [base]
Il dato è $\tfrac{\ket{000}+\ket{111}}{\sqrt2}$ e avviene $X_2$. Scrivi lo stato, la sindrome e il rimedio.
>>> soluzione
**Lo stato.** $\tfrac{\ket{100}+\ket{011}}{\sqrt2}$.
---
**La sindrome.** $2$ e $1$ diversi in entrambi i termini, $1$ e $0$ uguali: $(1,0)$. Il rimedio è $X_2$.
:::

::: esercizio Riduzione dell'errore per $p=5\%$ [base]
Con $p=5\%$, quanto vale $p_3$? Di quante volte è migliorato l'errore?
>>> soluzione
**Il valore.** $3\cdot0{,}0025-2\cdot0{,}000125=0{,}00725$.
---
**Il guadagno.** $\tfrac{0{,}05}{0{,}00725}\approx6{,}9$ volte.
:::

::: esercizio Codice a ripetizione con cinque qubit [medio]
Con cinque qubit e quattro domande fra vicini si riparano due errori. Scrivi $p_5$ e calcolalo per $p=10\%$.
>>> soluzione
**La formula.** Tre, quattro o cinque errori: $10p^3(1-p)^2+5p^4(1-p)+p^5$.
---
**Il valore.** $0{,}0081+0{,}00045+0{,}00001\approx0{,}0086$, contro lo $0{,}028$ di tre qubit.
:::

::: esercizio Misura di un operatore non stabilizzante [medio]
Al posto di $Z_2Z_1$ qualcuno misura $Z_2$. Che risposta ottiene da $\alpha\ket{000}+\beta\ket{111}$? Che cosa resta?
>>> soluzione
**La risposta.** $+1$ con probabilità $|\alpha|^2$, $-1$ con probabilità $|\beta|^2$: è la domanda «zero o uno?».
---
**Lo stato.** $\ket{000}$ oppure $\ket{111}$. Il dato è perduto, e i tre qubit sono ancora uguali: le domande giuste direbbero «tutto bene».
:::

::: esercizio Rotazioni coerenti su tutti i qubit [avanzato]
Tutti e tre i qubit girano di un piccolo angolo $\theta$ attorno a $x$. Con $s=\sin^2\tfrac\theta2$ trova la probabilità che la correzione fallisca. Confrontala con il caso in cui la stessa rotazione si ripete $n$ volte senza domande in mezzo.
>>> soluzione
**I termini.** Il prodotto delle tre rotazioni contiene un termine per ogni insieme di qubit colpiti, con ampiezza di modulo $\cos^{3-k}\tfrac\theta2\sin^k\tfrac\theta2$ per $k$ colpiti.
---
**Le sindromi.** Ogni sindrome raccoglie un insieme e il suo complementare. Per un dato qualunque, in media, il fallimento ha probabilità $3s^2(1-s)+s^3=3s^2-2s^3$: come per errori a caso con $p=s$.
---
**Senza domande.** Dopo $n$ rotazioni l'angolo è $n\theta$, e per angoli piccoli $s$ diventa $n^2s$. Con una domanda a ogni passo i fallimenti si sommano, circa $3ns^2$; senza, crescono come $3n^4s^2$. $\square$
:::

## Hai capito? {#domande}

::: domanda Informazione contenuta nella sindrome
Le due domande rispondono $(1,1)$. Che cosa hai imparato sul dato $\alpha\ket0+\beta\ket1$?
( ) Che $|\alpha|$ e $|\beta|$ sono uguali. | Nessuna delle due domande dipende dalle ampiezze.
(x) Niente. | La risposta sarebbe la stessa per ogni $\alpha$ e $\beta$: riguarda solo l'errore.
( ) Che valeva $1$. | $1$ qui vuol dire «diversi», e vale per entrambi i termini.
:::

::: domanda Codifica e teorema di non clonazione
Scrivere $\alpha\ket{000}+\beta\ket{111}$ viola il divieto di copiare?
(x) No: il dato è uno solo, sparso nel legame fra tre qubit. | Presi uno per uno i qubit hanno matrice densità diagonale.
( ) Sì: ci sono tre qubit al posto di uno. | Conta lo stato di ciascuno, e nessuno è in $\alpha\ket0+\beta\ket1$.
( ) Sì, ma il divieto vale soltanto per stati sconosciuti a chi copia. | Il circuito funziona anche se nessuno conosce $\alpha$ e $\beta$, e resta lecito.
:::

::: domanda Correzione di una rotazione piccola
Un qubit è girato di un grado attorno a $x$. Come lo corregge il codice?
( ) È impossibile: corregge soltanto errori interi. | Li corregge perché la domanda li rende interi.
(x) La misura della sindrome quasi sempre annulla la rotazione, e di rado la trasforma in uno scambio completo che poi si ripara. | La sovrapposizione di due errori diventa uno dei due.
( ) Misura l'angolo e applica la rotazione opposta. | Una misura dà due risposte da un bit: l'angolo resta ignoto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il dato si sparge su più qubit intrecciati, senza copiarlo.
- Si misurano le parità fra qubit: la sindrome riguarda l'errore e tace sul dato.
- Con tre qubit l'errore passa da $p$ a $3p^2-2p^3$, e conviene per $p<\tfrac12$.
- La misura trasforma gli errori continui in errori interi.
:::

**Prima di questa lezione**: [Metriche di prestazione](unit:piattaforme-fisiche-4); [Calcolo reversibile e qubit di servizio](unit:porte-a-piu-qubit-3).

**Dopo questa lezione**: [Codice di Shor](unit:correzione-degli-errori-2).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, capitolo 5; P. W. Shor, «Scheme for reducing decoherence in quantum computer memory», 1995; S. J. Devitt, W. J. Munro, K. Nemoto, «Quantum error correction for beginners», 2013.

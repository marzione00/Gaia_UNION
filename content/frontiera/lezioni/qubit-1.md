---
unit: qubit-1
titolo: Ampiezze e interferenza
sottotitolo: Segni e probabilità, prima dei vettori
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Certezza prodotta da due operazioni casuali
Si prende una moneta con la faccia $0$ in alto e la si lancia: esce $0$ oppure $1$, ciascuno metà delle volte. La si lancia ancora: di nuovo metà e metà. Un qubit può subire un'operazione, chiamata $H$, che si comporta come il lancio: dopo una $H$ la misura dà $0$ metà delle volte. Dopo **due** $H$ consecutive la misura dà $0$ **sempre**. Com'è possibile?
:::

Con una moneta il secondo lancio può soltanto mantenere l'incertezza. Nessuna sequenza di lanci onesti riporta la moneta a un risultato sicuro. Con un qubit accade, e l'esperimento si ripete ogni giorno nei laboratori, con fotoni, atomi, circuiti superconduttori.

La spiegazione obbliga a cambiare descrizione. Se si dice soltanto «dopo la prima $H$ il qubit vale $0$ o $1$ con probabilità un mezzo», il risultato finale resta inspiegabile, e la sezione della dimostrazione mostra che è addirittura impossibile. Serve una quantità più ricca della probabilità, capace di sommarsi e di **cancellarsi**.

## L'idea in parole {#idea}

::: idea Un numero con un segno al posto della probabilità
A ogni risultato possibile si associa un numero, chiamato **ampiezza**, che può essere positivo, negativo o complesso. Finché nessuno misura, le ampiezze si combinano fra loro come le altezze delle onde: se hanno lo stesso segno si rinforzano, se hanno segno opposto si annullano. Al momento della misura ogni ampiezza diventa una probabilità, prendendo il quadrato del suo modulo.
:::

Le ampiezze $+0{,}6$ e $-0{,}6$ danno la stessa probabilità, $0{,}36$. Finché si misura subito, il segno passa inosservato. Se invece si applica prima un'altra operazione, il segno decide se due contributi si sommano o si eliminano. Questo fenomeno si chiama **interferenza**.

Le onde in una vasca aiutano a immaginarlo. Due onde che arrivano nello stesso punto, una alta e l'altra bassa, lasciano l'acqua ferma. Ciascuna da sola l'avrebbe mossa. Le probabilità si comportano in un altro modo: aggiungere una strada per cui un evento può accadere lo rende più probabile, o lo lascia com'è.

L'analogia ha due limiti.

- L'onda nell'acqua si vede in ogni suo punto. L'ampiezza di un qubit è inaccessibile: una misura restituisce soltanto $0$ oppure $1$, e per stimare le probabilità bisogna ripetere l'esperimento molte volte su qubit preparati nello stesso modo.
- L'onda è fatta di acqua che si muove. L'ampiezza è un numero che serve a calcolare le probabilità, e nulla autorizza a immaginarla come una sostanza.

## L'esperimento guidato {#esperimento}

Il laboratorio contiene un qubit che parte nello stato $\ket{0}$. La scrittura $\ket{0}$, che si legge «ket zero», è il nome dello stato in cui la misura dà certamente $0$; allo stesso modo $\ket{1}$ dà certamente $1$.

::: previsione Doppia applicazione della porta di Hadamard
Applichiamo $H$ due volte e poi misuriamo mille volte, ripreparando il qubit ogni volta. Quante volte uscirà $1$?
( ) Circa $500$.
( ) Circa $250$.
(x) Mai.
( ) Sempre.
>>> esito
Mai. Dopo la prima $H$ le ampiezze di $\ket{0}$ e $\ket{1}$ sono uguali. La seconda $H$ manda verso $\ket{1}$ due contributi uguali e di segno opposto, che si annullano, e verso $\ket{0}$ due contributi uguali e dello stesso segno, che si sommano fino a dare la certezza.
:::

::: laboratorio circuiti
{"qubit":1,"porte":"H 0; H 0","esempi":false,"strumenti":["ampiezze","misure"]}
---
Procedi un passo alla volta e guarda le ampiezze prima delle misure. Poi inserisci una porta $Z$ fra le due $H$: svuota il circuito e posa $H$, $Z$, $H$. La porta $Z$ cambia il segno dell'ampiezza di $\ket{1}$. Che cosa succede al risultato?
:::

Con $Z$ nel mezzo il risultato diventa $1$ con certezza. Subito dopo la $Z$ le probabilità sono ancora metà e metà, identiche a quelle di prima. Eppure il risultato finale si capovolge. L'informazione viaggiava nel segno.

## Il formalismo {#formalismo}

::: definizione Stato di un qubit
Lo stato di un **qubit** è una combinazione

$$\ket{\psi}=\alpha\ket{0}+\beta\ket{1},$$

dove le **ampiezze** $\alpha$ e $\beta$ sono numeri complessi che soddisfano $|\alpha|^2+|\beta|^2=1$. La misura nella base computazionale dà $0$ con probabilità $|\alpha|^2$ e $1$ con probabilità $|\beta|^2$. Dopo la misura il qubit si trova nello stato corrispondente al risultato, $\ket{0}$ o $\ket{1}$.
:::

La condizione sulla somma dei quadrati dice che uno dei due risultati deve uscire. Quando entrambe le ampiezze sono diverse da zero si parla di **sovrapposizione**.

**Dal bit al qubit.** Anche un bit ordinario si può scrivere così, e allora ha due stati soltanto, $\ket{0}$ e $\ket{1}$. Le operazioni reversibili su di lui sono due: lasciarlo com'è, oppure scambiare i due stati. Il qubit nasce allargando entrambi gli elenchi: come stati tutte le combinazioni con $|\alpha|^2+|\beta|^2=1$, come operazioni tutte le trasformazioni lineari che conservano questa somma.

Un qubit è un sistema fisico, e chi lo costruisce sceglie quali due stati chiamare $\ket{0}$ e $\ket{1}$.

| Sistema | $\ket{0}$ | $\ket{1}$ | Come si realizza $H$ |
|---|---|---|---|
| fotone in un interferometro | una strada | l'altra strada | specchio che riflette metà della luce |
| atomo o ione | livello di energia basso | livello più alto | impulso di microonde o di laser |
| circuito superconduttore | stato fondamentale | primo stato eccitato | impulso di microonde |

Le regole di calcolo sono le stesse in tutti i casi. Nel primo l'esperimento di questa lezione è un interferometro: la luce si divide, percorre due strade e si ricombina, e un'uscita resta buia. Si osserva anche inviando un fotone alla volta, quindi l'interferenza riguarda ogni singolo fotone con le proprie strade.

La porta $H$, detta di **Hadamard**, agisce sui due stati di base così:

$$H\ket{0}=\frac{\ket{0}+\ket{1}}{\sqrt2},\qquad H\ket{1}=\frac{\ket{0}-\ket{1}}{\sqrt2}.$$

Su una combinazione agisce termine per termine. Questa proprietà, la **linearità**, vale per ogni operazione quantistica su un qubit isolato, ed è la ragione per cui le ampiezze si sommano.

::: lettura Le quattro strade
{"w":440,"h":208,"items":[{"t":"arrow","p":[69.5,103.5,170.6,67.1],"c":"muted","w":2.4,"head":10},{"t":"text","p":[121.0,76.0],"s":"+","size":18,"c":"muted"},{"t":"arrow","p":[69.5,120.5,170.6,156.9],"c":"muted","w":2.4,"head":10},{"t":"text","p":[121.0,161.0],"s":"+","size":18,"c":"muted"},{"t":"arrow","p":[221.0,58.0,325.0,58.0],"c":"force","w":2.4,"head":10,"parte":"p"},{"t":"text","p":[274.0,49.0],"s":"+","size":18,"c":"force","parte":"p"},{"t":"arrow","p":[216.6,151.8,329.8,73.4],"c":"force","w":2.4,"head":10,"parte":"p"},{"t":"text","p":[311.4,112.1],"s":"+","size":18,"c":"force","parte":"p"},{"t":"arrow","p":[216.6,72.2,329.8,150.6],"c":"force2","w":2.4,"head":10,"parte":"m"},{"t":"text","p":[236.6,112.1],"s":"+","size":18,"c":"force2","parte":"m"},{"t":"arrow","p":[221.0,166.0,325.0,166.0],"c":"force2","w":2.4,"head":10,"parte":"m"},{"t":"text","p":[274.0,188.0],"s":"−","size":22,"c":"force4","parte":"s"},{"t":"circle","vuoto":true,"p":[46,112,25],"c":"body"},{"t":"text","p":[46,118],"s":"|0⟩","size":17,"c":"ax"},{"t":"circle","vuoto":true,"p":[196,58,25],"c":"body"},{"t":"text","p":[196,64],"s":"|0⟩","size":17,"c":"ax"},{"t":"circle","vuoto":true,"p":[196,166,25],"c":"body"},{"t":"text","p":[196,172],"s":"|1⟩","size":17,"c":"ax"},{"t":"circle","vuoto":true,"p":[352,58,25],"c":"force","parte":"p"},{"t":"text","p":[352,64],"s":"|0⟩","size":17,"c":"force","parte":"p"},{"t":"circle","vuoto":true,"p":[352,166,25],"c":"force2","parte":"m"},{"t":"text","p":[352,172],"s":"|1⟩","size":17,"c":"force2","parte":"m"},{"t":"text","p":[120,22],"s":"H","size":18,"i":true,"c":"muted"},{"t":"text","p":[274,22],"s":"H","size":18,"i":true,"c":"muted"},{"t":"text","p":[414,64],"s":"1","size":18,"c":"force","parte":"p"},{"t":"text","p":[414,172],"s":"0","size":18,"c":"force2","parte":"m"}]}
---
$$\parte{p}{\tfrac12+\tfrac12=1},\qquad \parte{m}{\tfrac12\;\parte{s}{-}\;\tfrac12=0}$$

Ogni freccia vale $\tfrac{1}{\sqrt2}$ con il segno indicato. Lungo una strada le ampiezze si moltiplicano, e le strade che arrivano allo stesso punto si sommano.
[p] $\tfrac12+\tfrac12$ : le due strade che terminano in $\ket{0}$, con lo stesso segno
[m] $\tfrac12-\tfrac12$ : le due strade che terminano in $\ket{1}$, con segni opposti
[s] $-$ : il segno meno, che compare soltanto nel passaggio da $\ket{1}$ a $\ket{1}$
:::

Lo stesso calcolo, scritto con i ket:

$$H\,H\ket{0}=\frac{H\ket{0}+H\ket{1}}{\sqrt2}=\frac{(\ket{0}+\ket{1})+(\ket{0}-\ket{1})}{2}=\ket{0}.$$

Quando le ampiezze sono complesse il segno diventa una **fase**: un numero di modulo $1$, cioè $e^{i\varphi}$. Il segno più corrisponde a $\varphi=0$, il segno meno a $\varphi=\pi$, e tutti i valori intermedi sono possibili. La fase è la direzione dell'ampiezza nel piano complesso, e il laboratorio la rappresenta con il colore e con la lancetta.

## La dimostrazione {#dimostrazione}

::: legge Limite dei procedimenti casuali
Un procedimento casuale che agisce sui valori $0$ e $1$, e che partendo da $0$ dà metà e metà, applicato due volte lascia il risultato $0$ con probabilità al massimo $\tfrac34$.
:::

**Dimostrazione.** Descriviamo il procedimento con due numeri: partendo da $0$ dà $0$ con probabilità $\tfrac12$; partendo da $1$ dà $0$ con una certa probabilità $q$, che possiamo scegliere a piacere fra $0$ e $1$.

Dopo la prima applicazione il valore è $0$ oppure $1$, ciascuno con probabilità $\tfrac12$. Dopo la seconda la probabilità di trovare $0$ è

$$\tfrac12\cdot\tfrac12+\tfrac12\cdot q=\tfrac14+\tfrac{q}{2}.$$

Poiché $q\le 1$, il risultato vale al massimo $\tfrac34$, meno di $1$. $\square$

La dimostrazione usa un'ipotesi sola: dopo il primo passaggio il valore **è** $0$ oppure $1$, anche se nessuno lo ha guardato. L'esperimento con il qubit dà $1$, oltre il massimo consentito. L'ipotesi va quindi abbandonata: fra le due $H$ il qubit si trova in uno stato diverso sia da $\ket{0}$ sia da $\ket{1}$, e anche da una loro mescolanza sconosciuta.

## Esempi svolti {#esempi}

::: esempio Probabilità dalle ampiezze
Un qubit si trova nello stato $\ket{\psi}=0{,}6\ket{0}+0{,}8\,i\ket{1}$. Quali sono le probabilità dei due risultati?

**Il controllo.** Il modulo di $0{,}6$ è $0{,}6$, quello di $0{,}8\,i$ è $0{,}8$. La somma dei quadrati è $0{,}36+0{,}64=1$: lo stato è scritto correttamente.

**Le probabilità.** $0$ con probabilità $0{,}36$, $1$ con probabilità $0{,}64$.

**L'errore da evitare.** Il quadrato di $0{,}8\,i$ è $-0{,}64$, un numero negativo che come probabilità è privo di senso. Si prende il quadrato del **modulo**.
:::

::: esempio Porta di Hadamard su uno stato generico
Applicare $H$ allo stato $0{,}6\ket{0}+0{,}8\ket{1}$ e confrontare le probabilità prima e dopo.

**Il calcolo.** Si applica $H$ a ciascun termine:

$$0{,}6\,\frac{\ket{0}+\ket{1}}{\sqrt2}+0{,}8\,\frac{\ket{0}-\ket{1}}{\sqrt2}=\frac{1{,}4}{\sqrt2}\ket{0}-\frac{0{,}2}{\sqrt2}\ket{1}.$$

**Le probabilità.** Prima erano $0{,}36$ e $0{,}64$. Dopo sono $\tfrac{1{,}96}{2}=0{,}98$ e $\tfrac{0{,}04}{2}=0{,}02$. La somma è ancora $1$.

**La lettura.** Verso $\ket{0}$ i contributi $0{,}6$ e $0{,}8$ si sommano; verso $\ket{1}$ si sottraggono e quasi si annullano. Con lo stato $0{,}6\ket{0}-0{,}8\ket{1}$, che ha le stesse probabilità iniziali, i ruoli si scambierebbero.
:::

::: esempio Misura intermedia e perdita dell'interferenza
Simuliamo tre esperimenti: una sola $H$; due $H$ di fila; due $H$ con una misura nel mezzo.

```python Tre esperimenti con un qubit
from math import sqrt
import random

def H(stato):
    a, b = stato
    return ((a + b) / sqrt(2), (a - b) / sqrt(2))

def misura(stato, caso):
    return 0 if caso.random() < abs(stato[0]) ** 2 else 1

ZERO, UNO = (1, 0), (0, 1)
caso, prove = random.Random(7), 10000

una = sum(misura(H(ZERO), caso) for _ in range(prove))
due = sum(misura(H(H(ZERO)), caso) for _ in range(prove))
mezzo = 0
for _ in range(prove):
    visto = misura(H(ZERO), caso)
    mezzo += misura(H(UNO if visto else ZERO), caso)

print("una H:           ", round(una / prove, 2))
print("due H:           ", round(due / prove, 2))
print("misura nel mezzo:", round(mezzo / prove, 2))
>>> uscita
una H:            0.5
due H:            0.0
misura nel mezzo: 0.5
```

**Il commento.** I numeri sono le frequenze del risultato $1$. La misura intermedia costringe il qubit in $\ket{0}$ o in $\ket{1}$. Le due strade smettono di sommarsi, l'interferenza scompare e il qubit si comporta come la moneta.
:::

## Gli errori tipici {#errori}

::: errore Qubit descritto come zero e uno insieme
La frase circola molto e porta fuori strada. Lo stato $\tfrac{1}{\sqrt2}(\ket{0}+\ket{1})$ è uno stato preciso, diverso da entrambi. Lo prova il fatto che, applicando $H$ e misurando, dà sempre $0$: su quella domanda la sua risposta è sicura.
:::

::: errore Ampiezze trattate come probabilità
Un'ampiezza $\tfrac{1}{\sqrt2}\approx 0{,}71$ dà probabilità $0{,}5$. Le ampiezze si sommano prima di elevare al quadrato, le probabilità dopo. Invertire i due passaggi cancella l'interferenza: $\left(\tfrac12-\tfrac12\right)^2=0$, mentre $\left(\tfrac12\right)^2+\left(\tfrac12\right)^2=\tfrac12$.
:::

::: errore Misura intesa come semplice lettura
Una misura restituisce $0$ oppure $1$ e cambia lo stato. Ripeterla subito dà lo stesso risultato della prima volta, e le ampiezze originali sono perdute. Da un solo qubit è quindi impossibile ricavare $\alpha$ e $\beta$.
:::

## Esercizi {#esercizi}

::: esercizio Normalizzazione di uno stato [base]
Le ampiezze di uno stato sono proporzionali a $3$ e a $4i$. Scrivi lo stato in modo corretto e calcola le probabilità.
>>> soluzione
**La lunghezza.** $|3|^2+|4i|^2=9+16=25$. Si divide per $\sqrt{25}=5$.
---
**Lo stato.** $\ket{\psi}=\tfrac35\ket{0}+\tfrac45\,i\ket{1}$.
---
**Le probabilità.** $\tfrac{9}{25}=0{,}36$ per $0$ e $\tfrac{16}{25}=0{,}64$ per $1$.
:::

::: esercizio Segno relativo e segno globale [base]
Applica $H$ a $\tfrac{1}{\sqrt2}(\ket{0}+\ket{1})$ e a $\tfrac{1}{\sqrt2}(\ket{0}-\ket{1})$. Che cosa danno le misure prima e dopo?
>>> soluzione
**Prima.** In entrambi i casi le probabilità sono $\tfrac12$ e $\tfrac12$: una misura immediata è incapace di distinguere i due stati.
---
**Dopo, con il più.** $H\tfrac{1}{\sqrt2}(\ket{0}+\ket{1})=HH\ket{0}=\ket{0}$: risultato $0$ sicuro.
---
**Dopo, con il meno.** $H\tfrac{1}{\sqrt2}(\ket{0}-\ket{1})=HH\ket{1}=\ket{1}$: risultato $1$ sicuro.
---
**La conclusione.** La porta $H$ traduce una differenza di segno in una differenza di risultato.
:::

::: esercizio Inversione di segno fra due porte di Hadamard [medio]
La porta $Z$ lascia $\ket{0}$ com'è e cambia segno a $\ket{1}$. Calcola $H\,Z\,H\ket{0}$, applicando le porte da destra a sinistra, e $H\,Z\,H\ket{1}$. Quale operazione nota risulta?
>>> soluzione
**Da $\ket{0}$.** $H\ket{0}=\tfrac{1}{\sqrt2}(\ket{0}+\ket{1})$. Con $Z$ diventa $\tfrac{1}{\sqrt2}(\ket{0}-\ket{1})$. Con $H$ diventa $\ket{1}$.
---
**Da $\ket{1}$.** $H\ket{1}=\tfrac{1}{\sqrt2}(\ket{0}-\ket{1})$. Con $Z$ diventa $\tfrac{1}{\sqrt2}(\ket{0}+\ket{1})$. Con $H$ diventa $\ket{0}$.
---
**Il nome.** La sequenza scambia $\ket{0}$ e $\ket{1}$. È la porta $X$, l'analogo della negazione logica: $HZH=X$.
:::

::: esercizio Misura non registrata fra due porte [medio]
Fra le due $H$ si misura il qubit, senza guardare il risultato. Calcola la probabilità di ottenere $0$ alla fine e confrontala con il caso senza misura.
>>> soluzione
**Dopo la misura intermedia.** Il qubit è in $\ket{0}$ con probabilità $\tfrac12$, in $\ket{1}$ con probabilità $\tfrac12$.
---
**Dopo la seconda $H$.** Da $\ket{0}$ si ottiene $0$ con probabilità $\tfrac12$. Da $\ket{1}$ anche, perché $\left|\tfrac{1}{\sqrt2}\right|^2=\tfrac12$.
---
**In tutto.** $\tfrac12\cdot\tfrac12+\tfrac12\cdot\tfrac12=\tfrac12$. Senza misura la probabilità era $1$.
---
**Il punto.** Che qualcuno legga il risultato è ininfluente. Conta che l'informazione sulla strada percorsa sia stata registrata da qualche parte.
:::

::: esercizio Interferenza con una fase arbitraria [avanzato]
La porta $P(\varphi)$ lascia $\ket{0}$ com'è e moltiplica l'ampiezza di $\ket{1}$ per $e^{i\varphi}$. Calcola la probabilità di ottenere $0$ dopo $H$, $P(\varphi)$, $H$, partendo da $\ket{0}$. Controlla i casi $\varphi=0$, $\pi$, $\tfrac{\pi}{2}$.
>>> soluzione
**Prima della seconda $H$.** Lo stato è $\tfrac{1}{\sqrt2}(\ket{0}+e^{i\varphi}\ket{1})$.
---
**Dopo.** Raccogliendo i termini, $\tfrac12(1+e^{i\varphi})\ket{0}+\tfrac12(1-e^{i\varphi})\ket{1}$.
---
**La probabilità.** $\tfrac14|1+e^{i\varphi}|^2=\tfrac14\left[(1+\cos\varphi)^2+\sin^2\varphi\right]=\tfrac{1+\cos\varphi}{2}$, uguale a $\cos^2\tfrac{\varphi}{2}$.
---
**I controlli.** Con $\varphi=0$ vale $1$, con $\varphi=\pi$ vale $0$: sono i due casi del laboratorio. Con $\varphi=\tfrac{\pi}{2}$ vale $\tfrac12$.
---
**L'importanza.** Una fase, che da sola è invisibile, è diventata una probabilità misurabile. Su questa formula si basano gli interferometri e gli orologi atomici.
:::

## Hai capito? {#domande}

::: domanda Stati distinti con le stesse probabilità
Gli stati $\tfrac{1}{\sqrt2}(\ket{0}+\ket{1})$ e $\tfrac{1}{\sqrt2}(\ket{0}-\ket{1})$ danno le stesse probabilità in una misura immediata. Sono lo stesso stato?
( ) Sì, perché contano soltanto le probabilità. | Contano le probabilità di **tutte** le misure possibili. Dopo una $H$ i due stati danno risultati opposti.
(x) No: esiste un'operazione dopo la quale si comportano in modo diverso. | Basta una $H$ prima della misura: il primo dà sempre $0$, il secondo sempre $1$.
( ) Dipende da quante volte si misura. | Con misure immediate, per quante se ne facciano, le frequenze restano uguali. Serve cambiare domanda.
:::

::: domanda Cancellazione delle ampiezze
Perché dopo due $H$ il risultato $1$ è impossibile?
( ) Perché la seconda $H$ annulla la prima come un interruttore riporta la luce spenta. | L'effetto complessivo è questo, ma la spiegazione resta fuori: anche un lancio di moneta potrebbe pretenderlo, e la dimostrazione mostra che gli è vietato.
(x) Perché le due strade che portano a $\ket{1}$ hanno ampiezze opposte. | I contributi $+\tfrac12$ e $-\tfrac12$ si annullano. Le probabilità, che sono sempre positive, resterebbero.
( ) Perché il qubit era in $\ket{0}$ anche fra le due porte. | Fra le due porte una misura darebbe $1$ metà delle volte.
:::

::: domanda Informazione ricavata da una misura singola
Si riceve un solo qubit in uno stato sconosciuto e lo si misura: esce $0$. Che cosa si può affermare dello stato di partenza?
( ) Era $\ket{0}$. | Molti stati danno $0$ con probabilità maggiore di zero.
( ) Aveva $|\alpha|^2=\tfrac12$. | Una singola prova lascia ignota la probabilità.
(x) Soltanto che $\alpha$ era diversa da zero. | L'unico stato escluso è $\ket{1}$. Per stimare le ampiezze servono molti qubit preparati allo stesso modo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Lo stato di un qubit è $\alpha\ket{0}+\beta\ket{1}$, con $|\alpha|^2+|\beta|^2=1$.
- Le ampiezze si sommano; le probabilità sono i quadrati dei loro moduli.
- Contributi di segno opposto si annullano: è l'interferenza, sconosciuta alle probabilità ordinarie.
- Una fase è invisibile a una misura immediata, e una porta $H$ può trasformarla in una differenza di risultato.
- Una misura restituisce un solo bit e cambia lo stato.
:::

**Prima di questa lezione**: per le ampiezze viste all'opera, [Interferenza di singoli elettroni](unit:doppia-fenditura-e-ampiezze-1); per i bit scritti come vettori, [Registri di qubit e porta di Hadamard](unit:spazi-complessi-e-prodotto-tensoriale-4); per i numeri complessi, [Complessi, aritmetica e polinomi](unit:math-p03); per le onde che si annullano, [Interferenza e interferometri](unit:physics-28).

**Dopo questa lezione**: [Sfera di Bloch](unit:qubit-2), dove ogni stato di un qubit diventa un punto.

**Per approfondire**: N. D. Mermin, *Quantum Computer Science: An Introduction*, capitolo 1; M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, sezione 1.2; R. Feynman, *La fisica di Feynman*, volume III, capitolo 1.

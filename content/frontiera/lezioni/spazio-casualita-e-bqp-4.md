---
unit: spazio-casualita-e-bqp-4
titolo: La classe BQP
sottotitolo: Che cosa può fare davvero un calcolatore quantistico, e perché «prova tutto insieme» è una spiegazione sbagliata
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Parallelismo quantistico frainteso
Un articolo di giornale spiega: «un calcolatore quantistico con quaranta qubit prova mille miliardi di soluzioni **contemporaneamente**». Se fosse così, basterebbe scrivere tutti i certificati possibili, controllarli insieme e leggere quello buono: ogni problema di NP sarebbe risolto. Eppure chi li progetta dice il contrario. Dov'è l'errore?
:::

Nella lezione [Ampiezze e interferenza](unit:qubit-1) abbiamo visto che un qubit ha **ampiezze**, numeri con un segno, e che la misura dà un risultato con probabilità uguale al quadrato del modulo. Qui guardiamo un intero calcolo come una somma di cammini.

## L'idea in parole {#idea}

::: idea Silenzio ovunque, tranne in un posto
In una sala ci sono mille altoparlanti. Se suonano a caso, ogni poltrona riceve un po' di rumore. Regolando i ritardi con cura, le onde si possono far arrivare in controfase quasi ovunque e in accordo su **una** poltrona: silenzio dappertutto, musica lì. Un algoritmo quantistico è una regolazione di ritardi. Le mille onde ci sono davvero; il merito è di chi ha trovato i ritardi giusti.
:::

Qui sta il punto: per certi problemi, che hanno una struttura regolare, sappiamo regolare i ritardi **senza conoscere già** la poltrona. Per una ricerca alla cieca si può fare soltanto un po' meglio del caso.

L'analogia ha due limiti.

- In sala si può ascoltare ogni poltrona. Una misura quantistica dà **un** risultato, e il resto è perduto.
- Gli altoparlanti sono mille oggetti. Con $n$ qubit gli oggetti sono $n$, mentre le ampiezze da calcolare sono $2^n$.

## L'esperimento guidato {#esperimento}

::: previsione Somma sui cammini di quattro porte
Partendo da $\ket0$ si applica $H$ quattro volte. I cammini sono $16$, e otto arrivano in $1$. Con quale probabilità si misura $1$?
( ) $\tfrac12$, otto cammini su sedici.
(x) $0$.
( ) $\tfrac14$.
( ) $1$.
>>> esito
Degli otto cammini verso $1$, quattro hanno peso $+\tfrac14$ e quattro $-\tfrac14$: la somma è zero. Degli otto verso $0$, sei hanno il più e due il meno: $\tfrac{6-2}4=1$. Contare i cammini è inutile; contano i pesi, con il loro segno.
:::

::: laboratorio classi
{"vista":"cammini","scelte":[{"nome":"un qubit: H, H","tipo":"qubit","mosse":["H","H"]},{"nome":"un qubit: H, Z, H","tipo":"qubit","mosse":["H","Z","H"]},{"nome":"un qubit: quattro volte H","tipo":"qubit","mosse":["H","H","H","H"]},{"nome":"una moneta: due lanci","tipo":"moneta","mosse":["lancia","lancia"]}]}
---
Confronta la moneta e il qubit, con lo stesso numero di mosse. Riesci a costruire, con la moneta, una sequenza che torni a un risultato certo dopo un lancio?
:::

## Il formalismo {#formalismo}

Un **circuito** è una successione di porte $U_1,\dots,U_m$ su $n$ qubit. Un **cammino** è una successione di stati di base $x_0\to x_1\to\dots\to x_m$, stringhe di $n$ bit. Il suo **peso** è il prodotto dei numeri che le porte assegnano a ogni passaggio.

::: legge Somma sui cammini
L'ampiezza di un risultato $x$ è la somma dei pesi di tutti i cammini che arrivano in $x$, e la sua probabilità è il quadrato del modulo di questa somma.
:::

::: lettura Sedici cammini, due arrivi
{"w":442,"h":196,"items":[{"t":"text","p":[22,65],"s":"0","c":"ax","size":22},{"t":"line","p":[44,58,312,58],"c":"muted","w":1.2},{"t":"arrow","p":[62,58,62,28],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[94,58,94,28],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[126,58,126,28],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[158,58,158,28],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[190,58,190,28],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[222,58,222,28],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[254,58,254,88],"c":"force4","w":3,"parte":"m"},{"t":"arrow","p":[286,58,286,88],"c":"force4","w":3,"parte":"m"},{"t":"text","p":[338,65],"s":"=","c":"muted","size":20},{"t":"line","p":[362,58,426,58],"c":"muted","w":1.2},{"t":"arrow","p":[394,58,394,12],"c":"force3","w":5},{"t":"text","p":[22,157],"s":"1","c":"ax","size":22},{"t":"line","p":[44,150,312,150],"c":"muted","w":1.2},{"t":"arrow","p":[62,150,62,120],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[94,150,94,120],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[126,150,126,120],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[158,150,158,120],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[190,150,190,180],"c":"force4","w":3,"parte":"m"},{"t":"arrow","p":[222,150,222,180],"c":"force4","w":3,"parte":"m"},{"t":"arrow","p":[254,150,254,180],"c":"force4","w":3,"parte":"m"},{"t":"arrow","p":[286,150,286,180],"c":"force4","w":3,"parte":"m"},{"t":"text","p":[338,157],"s":"=","c":"muted","size":20},{"t":"text","p":[394,158],"s":"0","c":"force3","size":24}]}
---
$$\text{ampiezza di }0=\frac{\parte{p}{6}-\parte{m}{2}}{4}=1\qquad\qquad\text{ampiezza di }1=\frac{\parte{p}{4}-\parte{m}{4}}{4}=0$$

[p] $6,\;4$ : i cammini di peso positivo, frecce in su
[m] $2,\;4$ : i cammini di peso negativo, frecce in giù
:::

::: definizione Classe BQP
La classe dei problemi che un circuito quantistico con un numero **polinomiale** di porte, scelte da un elenco fisso, risolve sbagliando su ogni ingresso con probabilità al più $\tfrac13$. Il circuito deve essere descritto da un algoritmo ordinario veloce.
:::

::: legge Inclusioni di BQP
$$P\subseteq BPP\subseteq BQP\subseteq PSPACE.$$
:::

L'ultima inclusione ha una conseguenza importante: ciò che è [indecidibile](unit:indecidibilita-e-riduzioni-2) resta indecidibile. Un calcolatore quantistico si simula con uno ordinario, con poca memoria e moltissimo tempo.

| Problema | Che cosa si sa |
|---|---|
| Scomporre un numero in fattori | sta in BQP (Shor, $1994$); nessun metodo ordinario veloce è noto |
| Trovare un oggetto fra $N$ senza ordine | circa $\sqrt N$ domande (Grover, $1996$), ed è dimostrato che è il meglio possibile |
| Problemi NP-completi | ignoto; si pensa che restino fuori da BQP |

::: approfondimento Proposta di Feynman
Nel $1981$ Richard Feynman fece notare che simulare la natura su un calcolatore ordinario sembra costare un tempo esponenziale, perché le ampiezze da seguire raddoppiano a ogni particella. Propose di rovesciare il problema: costruire calcolatori fatti di materia quantistica. Nel $1993$ Ethan Bernstein e Umesh Vazirani diedero alla classe BQP la sua definizione, e l'anno dopo Peter Shor mostrò che cosa se ne poteva fare. Che BQP sia più grande di BPP lo suggeriscono molti indizi, e una dimostrazione manca: proverebbe anche che P è diversa da PSPACE. Le stazioni di [Quantumbra](unit:qubit-1) raccontano gli algoritmi, uno per uno.
:::

## Le dimostrazioni {#dimostrazione}

**Somma sui cammini.** Dopo la porta $U_t$, l'ampiezza dello stato $x$ è $\sum_y (U_t)_{xy}\,a_{t-1}(y)$: ogni stato $y$ manda in $x$ la propria ampiezza, moltiplicata per il numero della porta. Sostituendo la stessa formula ad $a_{t-1}$, poi ad $a_{t-2}$ e così via, si ottiene una somma su tutte le successioni di stati, ciascuna con il prodotto dei suoi numeri. $\square$

**$BQP\subseteq PSPACE$.** I cammini sono un numero esponenziale, e ciascuno si descrive con $m$ stringhe di $n$ bit. Si generano uno alla volta nello stesso spazio, si calcola il peso di ognuno e lo si aggiunge a un totale. Poi si eleva al quadrato e si ripete per i risultati che valgono «sì». Basta tenere ogni numero con una quantità polinomiale di cifre, perché gli errori di arrotondamento si sommano senza superare la distanza fra $\tfrac13$ e $\tfrac23$. $\square$

**$BPP\subseteq BQP$, l'idea.** Un calcolo ordinario si può riscrivere con porte che permutano gli stati di base, conservando gli ingressi. Per tirare una moneta si applica $H$ a un qubit in $\ket0$ e lo si misura. $\square$

## Esempi svolti {#esempi}

::: esempio Informazione estraibile da quaranta qubit
**Il tentativo.** Con $H$ su ognuno dei quaranta qubit si ottengono tutte le stringhe di quaranta bit, ciascuna con ampiezza $2^{-20}$. Un circuito calcola accanto a ognuna se è un certificato valido.

**La misura.** Esce **una** stringa, con probabilità $2^{-40}$ ciascuna. Se il certificato buono è uno solo, lo si vede una volta su mille miliardi: come tirare quaranta monete.

**Che cosa manca.** L'interferenza. Bisogna far ricombinare i cammini, in modo che quelli sbagliati si annullino. Per una ricerca senza struttura il meglio possibile richiede circa $2^{20}$ giri, un milione.
:::

Il programma calcola l'ampiezza di un risultato in due modi: tenendo in memoria tutte le $2^n$ ampiezze, oppure sommando i cammini uno per volta. Il bit $0$ è quello più a destra.

```python Poca memoria per un calcolo quantistico
import cmath
import random

R, T = 2**-0.5, cmath.exp(1j * cmath.pi / 4)

def da_dove(porta, x):
    """Gli stati che mandano ampiezza in x, ciascuno con il suo peso."""
    nome, a, b = porta
    if nome == "H":
        uno = x >> a & 1
        return [(x & ~(1 << a), R), (x | 1 << a, -R if uno else R)]
    if nome == "T":
        return [(x, T if x >> a & 1 else 1)]
    return [(x ^ (x >> a & 1) << b, 1)]  # NOT controllato: a comanda b

def ampiezza(circuito, x):
    global visite
    visite += 1
    if not circuito:
        return 1 if x == 0 else 0
    return sum(w * ampiezza(circuito[:-1], y) for y, w in da_dove(circuito[-1], x))

random.seed(1981)
for n, m in ((3, 10), (5, 20), (7, 30)):
    circuito = [(random.choice(("H", "T", "C")), *random.sample(range(n), 2)) for _ in range(m)]
    vettore = [1] + [0] * (2**n - 1)
    for porta in circuito:
        vettore = [sum(w * vettore[y] for y, w in da_dove(porta, x)) for x in range(2**n)]
    x = max(range(2**n), key=lambda k: abs(vettore[k]))
    visite = 0
    uguali = abs(ampiezza(circuito, x) - vettore[x]) < 1e-9
    print(f"{n} qubit, {m} porte: p({x:0{n}b}) = {abs(vettore[x]) ** 2:.3f}, uguali: {uguali},",
          f"{2**n} ampiezze in memoria oppure {visite} passi")
>>> uscita
3 qubit, 10 porte: p(000) = 0.427, uguali: True, 8 ampiezze in memoria oppure 82 passi
5 qubit, 20 porte: p(00000) = 0.107, uguali: True, 32 ampiezze in memoria oppure 933 passi
7 qubit, 30 porte: p(1000000) = 0.023, uguali: True, 128 ampiezze in memoria oppure 2223 passi
```

Il secondo metodo tiene in memoria un solo cammino: al più trenta stati. Lo paga con un numero di passi che cresce come $2$ elevato al numero delle porte $H$.

## Gli errori tipici {#errori}

::: errore Ricerca simultanea fra tutte le soluzioni
La misura sceglie a caso secondo le ampiezze. Senza un'interferenza che spenga i risultati sbagliati, il calcolatore quantistico vale quanto un mazzo di monete.
:::

::: errore Soluzione attribuita ai problemi NP-completi
Nessun algoritmo quantistico veloce è noto per loro. Per la ricerca alla cieca è dimostrato che il guadagno si ferma alla radice quadrata: con chiavi da $256$ bit restano $2^{128}$ tentativi.
:::

::: errore Ampiezze contate come informazione
Descrivere $n$ qubit richiede $2^n$ numeri; misurarli ne restituisce $n$ bit. Le ampiezze lavorano durante il calcolo, e nessuna si può leggere direttamente.
:::

## Esercizi {#esercizi}

::: esercizio Cammini di una sequenza di tre porte [base]
La porta $X$ scambia $0$ e $1$. Elenca i cammini di $H,X,H$ partendo da $\ket0$, con i loro pesi, e trova le probabilità.
>>> soluzione
**Verso $0$.** $0\to0\to1\to0$ e $0\to1\to0\to0$: pesi $\tfrac12$ e $\tfrac12$, somma $1$.
---
**Verso $1$.** $0\to0\to1\to1$ ha peso $-\tfrac12$ e $0\to1\to0\to1$ ha $+\tfrac12$: somma $0$.
---
**Il risultato.** Si misura sempre $0$. Scambiare due ampiezze uguali le lascia uguali.
:::

::: esercizio Numero di cammini su trenta qubit [base]
Su $30$ qubit si applica $H$ a ognuno, poi alcune porte $Z$, poi di nuovo $H$ a ognuno. Quanti sono i cammini? Qual è il modulo del peso di ciascuno? Quanti arrivano nello stesso risultato?
>>> soluzione
**I cammini.** Ogni $H$ raddoppia: $60$ porte $H$, quindi $2^{60}$.
---
**Il peso.** $\left(\tfrac1{\sqrt2}\right)^{60}=2^{-30}$, con un segno. Le $Z$ cambiano soltanto il segno.
---
**Per risultato.** I risultati sono $2^{30}$, e in ciascuno ne arrivano $2^{30}$. Se hanno tutti lo stesso segno l'ampiezza è $1$.
:::

::: esercizio Ricerca quantistica di una chiave [medio]
Una chiave ha $128$ bit. A un miliardo di tentativi al secondo, quanto dura una ricerca quantistica da $2^{64}$ giri? E quella ordinaria, in media $2^{127}$? Come si difende chi crea la chiave?
>>> soluzione
**Quantistica.** $2^{64}\approx1{,}8\cdot10^{19}$, cioè $1{,}8\cdot10^{10}$ secondi: circa $585$ anni.
---
**Ordinaria.** $2^{127}\approx1{,}7\cdot10^{38}$: $1{,}7\cdot10^{29}$ secondi, circa $5\cdot10^{21}$ anni.
---
**La difesa.** Raddoppiare i bit: con $256$ la ricerca quantistica torna a $2^{128}$ giri.
:::

::: esercizio Tracce e perdita di interferenza [medio]
Due qubit partono da $00$. Al bit di destra si applica $H$; poi il suo valore si copia nel bit di sinistra con un NOT controllato; poi di nuovo $H$ a destra. Elenca i cammini e trova la probabilità che il bit di destra valga $1$. Confronta con $H,H$ senza copia.
>>> soluzione
**I cammini.** $00\to00\to00\to\{00,01\}$ con pesi $\tfrac12,\tfrac12$; $00\to01\to11\to\{10,11\}$ con pesi $\tfrac12,-\tfrac12$.
---
**Gli arrivi.** Sono quattro stati diversi, uno per cammino: nessuna somma, nessuna cancellazione. Ogni risultato ha probabilità $\tfrac14$, e il bit di destra vale $1$ con probabilità $\tfrac12$.
---
**Il confronto.** Senza la copia la probabilità è $0$. I cammini interferiscono soltanto se arrivano nello stesso stato di **tutti** i qubit: per questo gli algoritmi quantistici cancellano con cura i conti intermedi.
:::

::: esercizio Porte reali con elementi non negativi [avanzato]
Una porta reale $U$ ha colonne di lunghezza $1$ e perpendicolari fra loro. Supponi che tutti i suoi numeri siano maggiori o uguali a zero. Dimostra che $U$ si limita a permutare gli stati di base.
>>> soluzione
**Una riga.** Due colonne perpendicolari hanno $\sum_x U_{xy}U_{xz}=0$. I termini sono tutti maggiori o uguali a zero, quindi sono tutti nulli: in ogni riga **al più una** colonna ha un numero diverso da zero.
---
**Il conto.** Le colonne sono $N$, e ciascuna, avendo lunghezza $1$, contiene almeno un numero diverso da zero. Le righe sono $N$ e ne ospitano al più uno: quindi esattamente uno per riga e uno per colonna, e vale $1$.
---
**La morale.** Con numeri tutti positivi ogni stato va in un solo stato: nessuna sovrapposizione. La potenza sta nei segni, o nelle fasi complesse. $\square$
:::

## Hai capito? {#domande}

::: domanda Ruolo dell'interferenza in un algoritmo
Dopo aver creato una sovrapposizione di tutte le risposte possibili, che cosa serve ancora?
(x) Far interferire i cammini, in modo che quelli sbagliati si annullino. | È la parte difficile, e dipende dalla struttura del problema.
( ) Leggere tutte le ampiezze e prendere la più grande. | Le ampiezze sono inaccessibili.
( ) Soltanto misurare. | La misura darebbe una risposta a caso.
:::

::: domanda Conseguenze dell'inclusione in PSPACE
Dall'inclusione $BQP\subseteq PSPACE$ segue che
(x) l'arresto resta indecidibile anche per un calcolatore quantistico. | Tutto ciò che fa si simula con un calcolatore ordinario.
( ) un calcolatore ordinario è veloce quanto uno quantistico. | La simulazione usa poca memoria e un tempo esponenziale.
( ) i problemi NP-completi sono in BQP. | Il rapporto fra NP e BQP è ignoto.
:::

::: domanda Assenza di interferenza nelle probabilità
Perché le probabilità di una moneta non danno mai interferenza distruttiva?
( ) Perché una moneta ha due facce sole. | Anche un qubit ha due risultati soltanto.
( ) Perché i cammini di una moneta sono meno. | Possono essere altrettanti.
(x) Perché sono tutte positive, e sommandole il totale può soltanto crescere. | Per annullarsi servono segni opposti.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'ampiezza di un risultato è la somma dei pesi dei cammini che vi arrivano; la probabilità è il quadrato del modulo.
- Un algoritmo quantistico fa annullare i cammini sbagliati. Una misura senza interferenza vale come una moneta.
- $BPP\subseteq BQP\subseteq PSPACE$: la quantistica può accelerare, e lascia intatto ciò che è decidibile.
- Per i problemi NP-completi nessun vantaggio esponenziale è noto.
:::

**Prima di questa lezione**: [Gerarchia delle classi di complessità](unit:spazio-casualita-e-bqp-3), [Ampiezze e interferenza](unit:qubit-1).

**Dopo questa lezione**: [Termini e numeri di Church](unit:lambda-calcolo-tipi-e-correttezza-1). Per i circuiti che sfruttano le interferenze: [Algoritmo di Deutsch](unit:deutsch-jozsa-e-bernstein-vazirani-1).

**Per approfondire**: S. Aaronson, *Quantum Computing since Democritus*, 2013; N. D. Mermin, *Quantum Computer Science: An Introduction*, 2007.

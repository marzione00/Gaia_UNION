---
id: m14
titolo: Il tampone dentro la titolazione
sottotitolo: Il ponte fra la chimica dei tamponi e il metodo analitico
tipo: ponte
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: titolazione acido-base; curva di titolazione; punto di equivalenza; punto di semiequivalenza; capacità tamponante; indicatore
fonti: D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitoli 13 e 14; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 17-4; R. G. Bates, Determination of pH: Theory and Practice, 2ª edizione, Wiley, 1973, capitolo 4; Libro della galassia, capitolo «Soluzioni tampone», sezione «Le titolazioni acido-base»
---

## Due facce della stessa curva {#due}

La curva di titolazione di un acido debole descrive due cose insieme, e chi la guarda cercando una sola delle due ne ricava metà dell'informazione.

Per l'analista la curva serve a trovare il punto di equivalenza, cioè il volume a cui l'acido è esattamente neutralizzato, da cui si ricava la concentrazione incognita. Il tratto interessante è il salto, e tutto il resto è contorno.

Per il chimico la curva serve a leggere il pKa, al punto di semiequivalenza, e la capacità tamponante, dalla pendenza del tratto piatto. Il tratto interessante è quello piatto, e il salto è la fine della storia.

Il quaderno dei tamponi riporta la tabella che mette in corrispondenza le due letture.

| Punto della curva | Per l'analista | Per il chimico |
|---|---|---|
| inizio | pH dell'acido debole | $K_a$ dalla concentrazione e dal pH |
| tratto piatto iniziale | contorno | regione tamponata |
| semiequivalenza | metà del volume | $\mathrm{p}K_a$ letto direttamente |
| tratto piatto finale | avvicinamento al salto | capacità in calo |
| salto | il dato | esaurimento del tampone |
| equivalenza | volume da leggere | pH della base coniugata |
| oltre | controllo | eccesso di base forte |

## Perché il salto è ripido {#ripido}

La pendenza della curva è l'inverso della capacità tamponante, e questo collega in una riga i due moduli.

$$\frac{\mathrm{d\,pH}}{\mathrm{d}n} = \frac{1}{\beta} .$$

Dove la capacità è massima, cioè al pKa, la curva è più piatta; dove la capacità crolla, cioè quando una delle due specie si esaurisce, la curva è più ripida.

Il salto al punto di equivalenza corrisponde quindi al minimo della capacità tamponante lungo la titolazione. Il minimo non è nullo, perché l'acqua stessa ha una capacità, e questo è il motivo per cui il salto ha un'altezza finita invece di essere verticale.

L'altezza del salto dipende da tre fattori, e saperli è ciò che distingue una titolazione che funziona da una che non si può leggere.

La forza dell'acido: un acido più debole dà un salto più basso, perché il pH al punto di equivalenza è più basico e quello prima dell'equivalenza è più alto.

La concentrazione: diluendo, il salto si accorcia, perché il pH oltre l'equivalenza si abbassa e il tratto tamponato resta dov'è.

La presenza di altri equilibri, che aggiungono capacità e appiattiscono la curva.

## Quando la titolazione non si legge {#nonlegge}

La regola pratica che il laboratorio applica è che una titolazione acido-base è leggibile quando il salto supera le due unità di pH.

Per un acido monoprotico, la condizione si traduce in un prodotto fra costante e concentrazione superiore a circa $10^{-8}$. Un acido con $K_a = 10^{-9}$, come l'acido borico, resta illeggibile in acqua a concentrazioni ordinarie, perché il salto è troppo basso.

Le soluzioni sono tre, e tutte si usano nel laboratorio di {{colonia}}.

La prima è cambiare solvente. In un solvente più basico dell'acqua gli acidi deboli appaiono più forti, e in uno più acido lo appaiono le basi deboli: la titolazione in acido acetico glaciale permette di titolare basi che in acqua sono illeggibili.

La seconda è aggiungere un reagente che complessi uno dei prodotti, spostando l'equilibrio. Per l'acido borico si aggiunge mannitolo, che forma un complesso con il borato e rende l'acido molto più forte: il pKa apparente scende da 9,24 a circa 5,2, e la titolazione diventa netta.

La terza è usare un metodo diverso, per esempio potenziometrico con elettrodo selettivo, o spettrofotometrico se una delle specie assorbe.

## Il punto di semiequivalenza come strumento {#semi}

La lettura del pKa alla semiequivalenza è il metodo più semplice per determinare una costante di dissociazione, e merita qualche cautela.

Il valore letto è il pKa apparente alla forza ionica della titolazione, che cresce durante la titolazione stessa perché si forma il sale. La correzione a forza ionica nulla richiede di ripetere la determinazione a tre o quattro forze ioniche e di estrapolare.

Il volume di semiequivalenza va calcolato dal volume di equivalenza determinato nella stessa titolazione, invece che stimato. Un errore dell'uno per cento sul volume di equivalenza produce un errore di circa 0,01 unità sul pKa letto.

Per acidi poliprotici con costanti vicine, la lettura alla semiequivalenza è falsata dalla sovrapposizione fra le dissociazioni successive, e richiede un trattamento numerico dell'intera curva.

Pietro Sandri usa questo metodo per i tamponi sintetizzati nel laboratorio, perché il pKa di un composto nuovo non è tabulato e perché la determinazione richiede mezz'ora.

## Che cosa il ponte insegna {#insegna}

La conclusione del modulo è che tampone e titolazione sono lo stesso fenomeno guardato da due parti.

Un tampone è una soluzione ferma a metà di una titolazione. Una titolazione è un tampone che viene portato dall'inizio alla fine della propria scorta.

La conseguenza didattica, che Linnea sfrutta, è che chi ha capito uno dei due capisce l'altro con poco sforzo, e che il modo più rapido per capire un tampone è tracciare la curva di titolazione della sua coppia.

## Le titolazioni che non sono acido-base {#altre}

Il ponte si estende, perché la struttura della curva di titolazione si ripete in tutte le titolazioni, e riconoscerlo risparmia di imparare quattro volte la stessa cosa.

**Le titolazioni di precipitazione**, in cui si aggiunge un reagente che precipita l'analita. La grandezza che percorre la curva è il logaritmo della concentrazione dello ione, e il salto corrisponde all'esaurimento dell'analita. Il ruolo del tampone è svolto dalla presenza simultanea del solido e dello ione in soluzione.

**Le titolazioni complessometriche**, in cui si aggiunge un legante che complessa il metallo. La curva è il logaritmo della concentrazione del metallo libero, e la regione piatta corrisponde alla presenza simultanea di metallo libero e complessato.

**Le titolazioni redox**, in cui si aggiunge un ossidante o un riducente. La grandezza è il potenziale, e la regione piatta corrisponde alla presenza simultanea della forma ossidata e di quella ridotta: è un tampone redox, e la sua capacità si definisce nello stesso modo.

In tutti e quattro i casi, la struttura è la stessa. Una coppia di specie interconvertibili tiene costante una grandezza logaritmica finché entrambe sono presenti, e la grandezza salta quando una si esaurisce.

Il quaderno riporta la tabella delle corrispondenze, che Linnea fa completare agli studenti come esercizio di fine capitolo.

| Titolazione | Grandezza | Coppia | Equazione |
|---|---|---|---|
| acido-base | pH | acido e base coniugata | Henderson-Hasselbalch |
| precipitazione | $p$ dello ione | solido e ione | prodotto di solubilità |
| complessometrica | $p$ del metallo | metallo libero e complesso | costante di formazione |
| redox | potenziale | forma ossidata e ridotta | Nernst |

L'ultima colonna mostra che le quattro equazioni hanno la stessa forma: una costante più il logaritmo di un rapporto. L'equazione di Nernst, in particolare, è l'analogo esatto di quella di Henderson-Hasselbalch, con il potenziale standard al posto del pKa.

## Perché il parallelo è utile {#utile}

Il parallelo serve a tre cose, e il registro le elenca.

Permette di prevedere la forma di una curva che non si è mai vista, sapendo quali specie sono presenti.

Permette di trasferire le regole: il punto di semiequivalenza dà il pKa in acido-base e dà il potenziale standard in redox, per la stessa ragione.

Permette di riconoscere i tamponi dove non ci si aspetta di trovarli. Un tampone redox, cioè una soluzione con entrambe le forme di una coppia redox, mantiene il potenziale come un tampone acido-base mantiene il pH, e serve negli stessi casi: quando un processo richiede un potenziale stabile.

Il pianeta dedicato alle reazioni di ossidoriduzione riprende l'analogia dall'altro capo, partendo dal potenziale e arrivando alla stessa struttura.

## Domande {#esercizi}

::: esercizio Pendenza e capacità [base]
Qual è la relazione fra la pendenza della curva di titolazione e la capacità tamponante?
>>> soluzione
Sono una l'inverso dell'altra: dove la capacità è massima la curva è più piatta, dove la capacità crolla la curva è più ripida.
:::

::: esercizio Il salto che manca [medio]
Perché l'acido borico non si titola in acqua a concentrazioni ordinarie?
>>> soluzione
Perché la sua costante vale circa $10^{-9}$, e il prodotto fra costante e concentrazione resta sotto $10^{-8}$: il salto al punto di equivalenza è inferiore a due unità di pH e il punto finale non si legge.
:::

::: esercizio Il mannitolo [avanzato]
Perché aggiungere mannitolo rende titolabile l'acido borico?
>>> soluzione
Perché forma un complesso con il borato, cioè con la base coniugata, sottraendola dall'equilibrio. La sottrazione del prodotto sposta la dissociazione, e l'acido si comporta come se fosse molto più forte: il pKa apparente scende da 9,24 a circa 5,2.
:::

::: esercizio Tampone e titolazione [medio]
In che senso un tampone è una titolazione ferma a metà?
>>> soluzione
Nel senso che la composizione di un tampone è quella che si ottiene a un certo punto lungo una titolazione, e che il pH e la capacità del tampone corrispondono al valore e alla pendenza della curva in quel punto.
:::

---
id: m02
titolo: Il bilancio di un gas
sottotitolo: Dal tempo di vita al flusso che lo mantiene
tipo: capitolo
livello: applica
minuti: 70
luogo: base
concetti: bilancio stazionario; tempo di vita; metanogenesi; fotochimica
fonti: quaderno dei bacini di {{colonia}}, modulo del bilancio; Libro della galassia, capitolo «Biofirme e falsi positivi», sezione Il bilancio di un gas
c-albp: 100*albedo
---

La base delle analisi conserva i gascromatografi del programma, e vi si tiene la sessione sul bilancio dei gas atmosferici.

## La relazione {#relazione}

Un gas reattivo viene distrutto continuamente, e se la velocità di distruzione è proporzionale alla quantità presente il gas ha un tempo di vita definito: in assenza di sorgenti la sua abbondanza si riduce di un fattore pari alla base dei logaritmi naturali in quel tempo. Perché l'abbondanza resti costante, una sorgente deve sostituire esattamente il gas distrutto.

$$\frac{\mathrm dc}{\mathrm dt}=F-\frac{c}{\tau},\qquad\text{da cui nello stato stazionario}\qquad F=\frac{c}{\tau}$$

dove $c$ è l'abbondanza, $\tau$ il tempo di vita e $F$ il flusso della sorgente.

Partendo da abbondanza nulla con un flusso costante, la soluzione dell'equazione vale $c(t)=F\tau(1-\mathrm e^{-t/\tau})$: l'abbondanza cresce verso il valore stazionario $F\tau$ e ne raggiunge il novanta per cento dopo un tempo pari a $\tau\ln 10$, cioè circa 2,3 volte il tempo di vita. La relazione fornisce quindi due informazioni distinte, il valore finale e il tempo necessario per raggiungerlo, e la seconda conta quando si discute di variazioni.

| Gas | Abbondanza | Tempo di vita | Tempo per il novanta per cento |
|---|---|---|---|
| metano terrestre | 1,95 parti per milione | circa 9,1 anni | circa 21 anni |
| protossido di azoto terrestre | 0,339 | circa 116 | circa 267 |
| metano di {{pianeta}} | 12 | circa 240 | circa 550 |

La terza riga mostra che su {{pianeta}} una variazione del flusso impiegherebbe secoli a riflettersi nell'abbondanza, quindi l'atmosfera registra una media su tempi lunghi.

## I numeri terrestri {#terrestri}

| Grandezza | Valore |
|---|---|
| abbondanza media del metano nel 2025 | circa 1,95 parti per milione |
| tempo di vita | circa 9,1 anni |
| flusso necessario | circa 0,21 parti per milione all'anno |
| massa corrispondente | circa 600 milioni di tonnellate all'anno |
| emissioni stimate per via indipendente | circa 575 milioni nel decennio 2010-2019 |

L'accordo fra le ultime due righe, entro il cinque per cento, mostra che il calcolo stazionario fornisce il giusto ordine di grandezza malgrado le semplificazioni.

Il metano terrestre viene distrutto soprattutto dal radicale ossidrile nella troposfera, e in misura minore nei suoli e nella stratosfera. Circa due terzi delle emissioni provengono da attività umane, cioè combustibili fossili, allevamenti, risaie e discariche, e il resto soprattutto da zone umide, laghi e fiumi. La grande maggioranza del metano naturale e agricolo viene prodotta da archei metanogeni, gli unici organismi che generano metano con il proprio metabolismo energetico, mentre le sorgenti geologiche contribuiscono per una frazione piccola.

Il protossido di azoto segue lo stesso ragionamento con numeri diversi: un'abbondanza di circa 0,339 parti per milione, un tempo di vita di circa centosedici anni dovuto alla distruzione nella stratosfera, e un flusso necessario di circa 2,9 parti per miliardo all'anno. La sorgente è in gran parte microbica, perché batteri e archei dei suoli e degli oceani trasformano i composti dell'azoto con la nitrificazione e la denitrificazione, mentre i fulmini e alcune reazioni nei suoli ne producono quantità assai minori.

## Il ragionamento rovesciato {#rovesciato}

| Passo | Operazione |
|---|---|
| 1 | misurare l'abbondanza del gas dallo spettro |
| 2 | stimare il tempo di vita con un modello fotochimico dell'atmosfera |
| 3 | calcolare il flusso necessario come rapporto fra i due |
| 4 | confrontare il flusso con quanto la geologia può fornire |

Il quarto passo è quello che decide, e richiede una stima delle sorgenti geologiche del pianeta, cioè la parte meno vincolata del ragionamento.

Il secondo passo merita attenzione, perché il tempo di vita dipende dall'atmosfera invece che dal gas. Il metano dura circa nove anni nell'aria ossidante della Terra attuale e assai più a lungo dove i radicali ossidrile scarseggiano: secondo i modelli fotochimici di James Kasting e collaboratori, nella Terra dell'Archeano un flusso biologico simile a quello attuale avrebbe sostenuto abbondanze di metano centinaia di volte maggiori. Una stessa abbondanza misurata su due pianeti diversi implica quindi flussi assai diversi.

| Atmosfera | Tempo di vita del metano | Abbondanza sostenuta da un flusso terrestre |
|---|---|---|
| ossidante, come la Terra attuale | circa 9 anni | circa 2 parti per milione |
| riducente, come l'Archeano | centinaia di anni | centinaia di parti per milione |
| {{pianeta}} | circa 240 anni | 12 parti per milione con un flusso quattro volte minore |

La terza riga riporta il caso locale, misurato invece che stimato, e il modulo sulla stima ne svolge il calcolo completo.

## Il caso locale {#locale}

| Grandezza di {{pianeta}} | Valore |
|---|---|
| abbondanza del metano | 12 parti per milione |
| tempo di vita stimato | circa 240 anni |
| flusso necessario | 0,05 parti per milione all'anno |
| massa corrispondente | circa 35 milioni di tonnellate all'anno |
| produzione misurata dai tappeti | circa 31 milioni di tonnellate all'anno |
| emissioni geologiche stimate | circa 3 milioni di tonnellate all'anno |

La somma delle ultime due righe riproduce la terza entro il tre per cento, e questo accordo costituisce la verifica più importante del bilancio locale.

La misura della produzione dei tappeti richiede quattro stagioni di lavoro e procede per estrapolazione: si misura la produzione per metro quadrato in camere chiuse poste sui sedimenti, si mappa l'estensione dei bacini con rilievi, e si moltiplica tenendo conto della variazione stagionale. L'incertezza complessiva raggiunge il venti per cento, dovuta soprattutto alla disomogeneità dei tappeti, e il registro la dichiara accanto al valore.

## Come si misura un tempo di vita {#misura}

Il tempo di vita di un gas atmosferico si determina in tre modi, e il programma li usa tutti e tre per il metano locale. Il primo consiste nel calcolo cinetico: si elencano le reazioni che distruggono il gas, si misurano o si prendono dalla letteratura le loro costanti di velocità, si stimano le concentrazioni dei reagenti e si somma la velocità di distruzione complessiva. Il metodo fornisce un valore che dipende dalla completezza dell'elenco delle reazioni, e per il metano locale dà duecentoventi anni con un'incertezza del venticinque per cento.

Il secondo consiste nell'osservare una perturbazione. Se un evento altera l'abbondanza del gas e poi cessa, il ritorno al valore stazionario avviene con il tempo di vita come costante di tempo. Sul pianeta locale nessun evento di questo genere è stato osservato nelle quattro stagioni di misura, e il metodo resta inapplicato: su scale di secoli, gli archivi della colonia non risalgono abbastanza indietro.

Il terzo consiste nel bilancio rovesciato: nota la produzione per misura diretta e nota l'abbondanza, il tempo di vita si ricava come loro rapporto. Questo metodo dà per il metano locale duecentoquarantasette anni, in accordo con il calcolo cinetico entro le incertezze, e costituisce la verifica incrociata su cui il programma si fonda.

| Metodo | Valore ottenuto | Incertezza | Limite |
|---|---|---|---|
| calcolo cinetico | 220 anni | 25 per cento | completezza dell'elenco delle reazioni |
| osservazione di una perturbazione | non applicabile | | richiede archivi secolari |
| bilancio rovesciato | 247 anni | 22 per cento | richiede la misura della produzione |

L'accordo fra la prima e la terza riga vale come controllo, perché i due metodi condividono soltanto l'abbondanza misurata e sono per il resto indipendenti.

Per un esopianeta soltanto il primo metodo resta praticabile, e la sua incertezza si trasferisce per intero al flusso stimato. Teodoro Scalise annota che questa è la ragione per cui le valutazioni delle biofirme riportano intervalli invece di valori: un'incertezza di un fattore due sul tempo di vita produce un'incertezza di un fattore due sul flusso necessario, e la conclusione sul confronto con le sorgenti geologiche può cambiare di conseguenza.

## Che cosa il bilancio lascia fuori {#fuori}

Il bilancio stazionario assume tre condizioni che vanno verificate prima di applicarlo. La prima è che il sistema sia effettivamente stazionario, cioè che il flusso sia rimasto costante per un tempo superiore a qualche volta il tempo di vita: per il metano terrestre la condizione cade, perché le emissioni crescono e l'abbondanza con esse, e il calcolo stazionario fornisce comunque il giusto ordine di grandezza. La seconda è che la distruzione sia proporzionale all'abbondanza, condizione che cade quando il gas stesso altera la chimica che lo distrugge: a grandi abbondanze il metano consuma i radicali ossidrile e allunga il proprio tempo di vita, effetto noto come autoinibizione.

La terza condizione riguarda la distribuzione spaziale. Il bilancio tratta l'atmosfera come un recipiente unico con un'abbondanza sola, e un gas con tempo di vita breve rispetto al tempo di mescolamento atmosferico mostra invece gradienti marcati fra le regioni di produzione e il resto del pianeta. Il tempo di mescolamento di un'atmosfera è dell'ordine dell'anno, quindi la condizione regge per il metano e cade per specie assai più reattive.

| Condizione | Vale per il metano locale? |
|---|---|
| stazionarietà del flusso | sì, i tappeti sono stabili da almeno quattro stagioni |
| distruzione proporzionale all'abbondanza | approssimativamente, con autoinibizione modesta |
| mescolamento rapido rispetto al tempo di vita | sì, duecentoquaranta anni contro circa uno |

Le tre righe affermative giustificano l'uso del bilancio per il caso locale, e la seconda riga contiene l'unica approssimazione apprezzabile.

L'autoinibizione merita una nota quantitativa, perché su un esopianeta con molto metano diventa decisiva. Il metano consuma i radicali che lo distruggono, quindi il suo tempo di vita cresce con la sua abbondanza, e il bilancio perde la propria linearità, al punto che un raddoppio del flusso produce più di un raddoppio dell'abbondanza. I modelli fotochimici dell'Archeano mostrano l'effetto con chiarezza, perché a mille parti per milione il tempo di vita supera i mille anni. Su {{pianeta}}, con dodici parti per milione, la correzione resta entro il dieci per cento.

## Domande {#esercizi}

::: esercizio Il valore stazionario [base]
Da che cosa dipende l'abbondanza di un gas in stato stazionario?
>>> soluzione
Dal prodotto fra il flusso della sorgente e il tempo di vita del gas: raddoppiando l'uno oppure l'altro l'abbondanza raddoppia.
:::

::: esercizio Il tempo di risposta [medio]
Perché su {{pianeta}} l'atmosfera registra una media su tempi lunghi?
>>> soluzione
Perché il tempo di vita del metano vale circa duecentoquaranta anni, quindi una variazione del flusso impiegherebbe circa cinquecentocinquanta anni per riflettersi al novanta per cento nell'abbondanza.
:::

::: esercizio Perché il tempo di vita dipende dall'atmosfera [avanzato]
Perché la stessa abbondanza di metano implica flussi diversi su pianeti diversi?
>>> soluzione
Perché l'abbondanza stazionaria è il prodotto fra flusso e tempo di vita, e il tempo di vita dipende dai processi di distruzione, quindi dalla composizione dell'atmosfera. Nell'aria ossidante della Terra attuale il metano viene distrutto dal radicale ossidrile, prodotto dalla fotochimica dell'ozono e dell'acqua in presenza di ossigeno, e dura circa nove anni. In un'atmosfera priva di ossigeno i radicali ossidrile scarseggiano, la distruzione avviene per fotolisi diretta negli strati alti, e il tempo di vita cresce di uno o due ordini di grandezza. Su {{pianeta}} vale duecentoquaranta anni, quindi dodici parti per milione richiedono un flusso quattro volte minore di quello che sulla Terra ne mantiene due.
:::

## Fonti {#fonti}

Quaderno dei bacini di {{colonia}}, modulo del bilancio. Libro della galassia, capitolo «Biofirme e falsi positivi», sezione Il bilancio di un gas.

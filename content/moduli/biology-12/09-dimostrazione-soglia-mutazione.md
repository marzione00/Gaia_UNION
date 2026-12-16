---
id: m09
titolo: La soglia e la frazione conservata, ricavate
sottotitolo: Dal bilancio di una popolazione al limite di lunghezza
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: soglia d'errore; catastrofe d'errore; tasso di mutazione; distribuzione di Poisson
fonti: M. Eigen, Naturwissenschaften 58, 465 (1971); M. Eigen, P. Schuster, The Hypercycle, 1979; Libro della galassia, capitolo «Mutazioni e soglia d'errore», sezione La soglia d'errore
c-gr: g/9.81
---

Il giacimento di cristalli di olivina esposto a nord della trincea serve da punto di ritrovo per le lezioni all'esterno, e Siv Hovland vi svolge la dimostrazione con la lavagna portatile.

## Le ipotesi {#ipotesi}

**Prima ipotesi.** Una sequenza funzionale produce $\sigma$ volte più discendenti delle varianti difettose.

**Seconda ipotesi.** Ogni posizione muta indipendentemente con probabilità $\mu$ per replicazione.

**Terza ipotesi.** Una variante difettosa non torna funzionale, perché le sequenze funzionali sono una frazione minima di tutte.

La terza ipotesi è quella che semplifica il calcolo, e vale finché la lunghezza è abbastanza grande da rendere trascurabile la mutazione inversa.

## La frazione di copie esatte {#frazione}

La probabilità che nessuna delle $L$ posizioni muti vale

$$Q = (1-\mu)^L$$

Per $\mu$ piccolo conviene l'approssimazione esponenziale:

$$Q = \mathrm e^{L\ln(1-\mu)} \simeq \mathrm e^{-\mu L}$$

perché il logaritmo di uno meno $\mu$ vale circa meno $\mu$.

| μL | Q esatta con μ = 10⁻³ | Q approssimata |
|---|---|---|
| 0,1 | 0,9048 | 0,9048 |
| 0,5 | 0,6063 | 0,6065 |
| 1,0 | 0,3677 | 0,3679 |
| 2,0 | 0,1352 | 0,1353 |
| 3,0 | 0,0497 | 0,0498 |

Le due colonne coincidono alle tre cifre, quindi l'approssimazione è adeguata.

## Il bilancio {#bilancio}

Siano $N$ il numero di sequenze funzionali e $M$ quello delle varianti. A ogni generazione:

$$N' = \sigma Q N, \qquad M' = M + \sigma(1-Q)N$$

La prima relazione dice che le sequenze funzionali si moltiplicano per il vantaggio e per la frazione esatta; la seconda che le copie mutate si aggiungono alle varianti.

La sequenza funzionale si mantiene quando il proprio fattore di crescita supera quello della popolazione, e nel caso limite in cui le varianti si moltiplicano per uno si ottiene

$$\sigma Q > 1$$

## La soglia {#soglia}

Sostituendo l'espressione di $Q$:

$$\sigma\,\mathrm e^{-\mu L} > 1 \quad \Longrightarrow \quad \mathrm e^{-\mu L} > \frac{1}{\sigma}$$

Prendendo il logaritmo di entrambi i membri e cambiando segno:

::: legge Soglia d'errore
$$\mu L < \ln\sigma \qquad \text{cioè} \qquad L < \frac{\ln\sigma}{\mu}$$
Il prodotto fra tasso di mutazione e lunghezza deve restare sotto il logaritmo del vantaggio selettivo.
:::

## La frazione all'equilibrio {#equilibrio}

Sotto la soglia la popolazione raggiunge un equilibrio in cui la frazione funzionale vale

$$x = \frac{\sigma Q - 1}{\sigma - 1}$$

La formula si ottiene imponendo che la frazione resti costante di generazione in generazione, cioè che il fattore di crescita della parte funzionale eguagli quello della popolazione totale.

| σ | μL | Q | x |
|---|---|---|---|
| 2 | 0,2 | 0,819 | 0,637 |
| 2 | 0,5 | 0,607 | 0,213 |
| 2 | 0,693 | 0,500 | 0 |
| 10 | 1,0 | 0,368 | 0,298 |
| 10 | 2,0 | 0,135 | 0,039 |
| 100 | 3,0 | 0,050 | 0,040 |

Le righe con zero segnano la soglia, e il confronto fra la seconda e la quinta mostra che la frazione conservata crolla molto prima che la soglia sia raggiunta.

| Distanza dalla soglia | Frazione funzionale con σ = 10 |
|---|---|
| μL = 0,5 ln σ | 0,240 |
| μL = 0,8 ln σ | 0,065 |
| μL = 0,9 ln σ | 0,029 |
| μL = 0,95 ln σ | 0,014 |
| μL = ln σ | 0 |

L'andamento spiega perché la catastrofe d'errore sia percepita come un crollo improvviso. A metà strada verso la soglia resta già soltanto un quarto della popolazione in forma funzionale, e all'ottanta per cento della distanza ne resta un quindicesimo: gran parte dell'informazione si perde molto prima che il limite venga raggiunto.

## Le due letture della formula {#letture}

| Grandezza fissata | Grandezza limitata | Lettura |
|---|---|---|
| tasso e vantaggio | lunghezza | quanto genoma si può conservare |
| lunghezza e vantaggio | tasso | quanto si può sbagliare |
| lunghezza e tasso | vantaggio | quanto bisogna essere migliori |

La terza riga è quella meno usata e la più utile nel programma di questa colonia: dati la lunghezza del genoma e il tasso misurato nei pozzi, la formula dice quale vantaggio selettivo serve perché la popolazione conservi la propria sequenza.

Hovland chiude la dimostrazione osservando che la formula contiene tre grandezze e che fissarne due per ricavare la terza è l'unico modo di usarla su dati reali, perché nessun esperimento le misura tutte insieme.

## Che cosa la formula non contiene {#assenze}

La derivazione poggia su tre ipotesi, e ciascuna esclude un fenomeno reale.

| Ipotesi | Fenomeno escluso | Effetto della sua inclusione |
|---|---|---|
| nessuna mutazione inversa | ritorno di una variante alla forma funzionale | alza leggermente la soglia |
| tutte le varianti equivalenti | gradazione degli effetti | sposta la soglia, in un verso o nell'altro |
| popolazione infinita | deriva genetica | introduce il cliquet di Muller |

La seconda riga è la semplificazione più forte: nella formula una sequenza è funzionale oppure difettosa, mentre in realtà esiste un continuo di efficienze.

| Modello | Previsione sulla transizione |
|---|---|
| due classi, come nella derivazione | la frazione funzionale si annulla alla soglia |
| molte classi di efficienza | la transizione si allarga e si smussa |
| con mutazioni inverse | resta sempre una piccola frazione funzionale |

La terza riga ha una conseguenza pratica per gli esperimenti di mutagenesi letale: la popolazione non si estingue mai del tutto per effetto della sola soglia, e l'estinzione osservata dipende anche dalla dimensione finita della popolazione.

| Dimensione della popolazione | Esito oltre la soglia |
|---|---|
| infinita, nel modello | frazione funzionale nulla, popolazione presente |
| 10¹² | estinzione in poche decine di generazioni |
| 10⁶ | estinzione in poche generazioni |

Le due righe finali spiegano perché la terapia funzioni: oltre la soglia la popolazione perde la sequenza funzionale e, essendo finita, si estingue invece di sopravvivere in forma degradata.

Hovland chiude la dimostrazione con questa precisazione, perché il quaderno delle sostituzioni riporta un errore della seconda stagione in cui una popolazione sopravvissuta oltre la soglia prevista fu interpretata come un fallimento del modello, mentre dipendeva dalle mutazioni inverse su un genoma corto.

## Domande {#esercizi}

::: esercizio L'approssimazione esponenziale [base]
Perché $(1-\mu)^L$ si approssima con $\mathrm e^{-\mu L}$?
>>> soluzione
Perché il logaritmo di $1-\mu$ vale circa $-\mu$ quando $\mu$ è piccolo, quindi $L\ln(1-\mu) \simeq -\mu L$ e l'esponenziale di quella quantità approssima la potenza.
:::

::: esercizio La frazione conservata [medio]
Con σ = 2 e μL = 0,5, quale frazione funzionale all'equilibrio?
>>> soluzione
$Q = \mathrm e^{-0{,}5} = 0{,}607$, quindi $x = (2 \times 0{,}607 - 1)/1 = 0{,}213$, cioè il ventuno per cento.
:::

::: esercizio La terza lettura [avanzato]
Un genoma di 5 000 nucleotidi ha un tasso di 2×10⁻⁴ per nucleotide. Quale vantaggio selettivo serve?
>>> soluzione
Il prodotto vale $\mu L = 5\,000 \times 2\times10^{-4} = 1{,}0$, quindi serve $\ln\sigma > 1$, cioè $\sigma > 2{,}72$. La popolazione deve produrre almeno due discendenti e sette decimi in più delle varianti difettose per conservare la propria sequenza.
:::

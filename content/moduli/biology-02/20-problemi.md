---
id: m20
titolo: Problemi su scala e superficie
sottotitolo: Quattordici esercizi di calcolo e di ragionamento
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: rapporto fra superficie e volume; diffusione; legge di Fick; raggio critico di Krogh; ordini di grandezza; dimensione minima di una cellula; potere risolutivo; microscopia ottica; cellule giganti; limite di dimensione
fonti: S. Vogel, Life in Moving Fluids, 2ª edizione, Princeton University Press, 1994, capitolo 5, capitolo 5; A. Krogh, The Number and Distribution of Capillaries in Muscles, Journal of Physiology 52 (1919) 409-415; R. Milo, R. Phillips, Cell Biology by the Numbers, Garland Science, 2015, capitoli 1 e 2, capitoli 1 e 2; E. Abbe, Beiträge zur Theorie des Mikroskops, Archiv für mikroskopische Anatomie 9 (1873) 413-468; National Research Council, Size Limits of Very Small Microorganisms, National Academies Press, 1999; Libro della galassia, capitolo «Cellule, scala e superficie», sezione «Esercizi»
c-gr: g/9.81
c-fluxp: 100*flux
---

## I dati che ricorrono {#dati}

| Grandezza | Valore |
|---|---|
| pressione atmosferica di {{pianeta}} | {{pBar|3}} bar |
| temperatura media | {{Tc|1}} °C |
| gravità | {{g|2}} m/s², cioè {{gr|3}} volte quella terrestre |
| luce ricevuta | {{fluxp|0}} % del valore terrestre |

Costanti d'uso: coefficiente di diffusione dell'ossigeno in acqua $2{,}1\times10^{-9}$ m²/s; di una proteina media $2{,}1\times10^{-11}$ m²/s; concentrazione di ossigeno in equilibrio con l'aria terrestre 0,20 mol/m³; costante di Planck $6{,}626\times10^{-34}$ J·s; massa dell'elettrone $9{,}11\times10^{-31}$ kg.

## Come si presenta una soluzione {#presentazione}

Il registro delle scale chiede il dato di partenza con le unità, la relazione usata e il risultato con tre cifre significative, più un controllo di ordine di grandezza quando il risultato è un numero grande.

## Problemi {#esercizi}

::: esercizio Il rapporto di una sfera [base]
Calcola il rapporto fra superficie e volume per sfere di raggio 0,5, 5 e 50 micrometri.
>>> soluzione
Il rapporto vale $3/r$, quindi 6,0, 0,60 e 0,060 per micrometro. Diminuisce in proporzione inversa al raggio.
:::

::: esercizio Il cubo e la sfera [medio]
A parità di volume, quale ha superficie maggiore fra un cubo e una sfera, e di quanto?
>>> soluzione
Il cubo. Per volume unitario la sfera ha superficie $(36\pi)^{1/3} = 4{,}836$, il cubo 6,000. Il cubo ha quindi il 24 per cento di superficie in più.
:::

::: esercizio Il tempo di diffusione [base]
Quanto impiega l'ossigeno a diffondere per 10 micrometri?
>>> soluzione
$t = r^2/(6D) = (10^{-5})^2/(6 \times 2{,}1\times10^{-9}) = 10^{-10}/1{,}26\times10^{-8} = 7{,}9$ millisecondi.
:::

::: esercizio La proteina e l'ossigeno [medio]
Quanto impiega una proteina a percorrere la stessa distanza, e perché la differenza è quella?
>>> soluzione
$t = 10^{-10}/(6 \times 2{,}1\times10^{-11}) = 0{,}79$ secondi, cento volte tanto, perché il coefficiente di diffusione è cento volte minore. Il tempo è inversamente proporzionale a $D$.
:::

::: esercizio Il raggio critico [avanzato]
Calcola il raggio critico per un sedimento che consuma $2{,}5\times10^{-3}$ mol/(m³·s).
>>> soluzione
$R_c = \sqrt{6 \times 2{,}1\times10^{-9} \times 0{,}20/2{,}5\times10^{-3}} = \sqrt{1{,}008\times10^{-6}} = 1{,}00\times10^{-3}$ metri, cioè un millimetro.
:::

::: esercizio Il guscio attivo [avanzato]
Una cellula sferica di 400 μm di diametro ha un guscio attivo spesso 3 μm. Quale frazione del volume è attiva, e quanto vale il rapporto superficie-volume della parte attiva?
>>> soluzione
Il volume totale vale $\frac{4}{3}\pi (200)^3 = 3{,}35\times10^{7}$ μm³; quello del guscio $4\pi (200)^2 \times 3 = 1{,}51\times10^{6}$ μm³, cioè il 4,5 per cento. Il rapporto della parte attiva vale $1/h = 0{,}33$ per micrometro, come una sfera di 9 micrometri di raggio.
:::

::: esercizio Il potere risolutivo [medio]
Qual è la risoluzione di un obiettivo con apertura numerica 0,90 in luce blu a 450 nm?
>>> soluzione
$d = \lambda/(2\,\mathrm{AN}) = 450/1{,}80 = 250$ nanometri.
:::

::: esercizio L'ingrandimento vuoto [medio]
Un microscopio ha un obiettivo con apertura numerica 0,40 e dichiara 1 500 ingrandimenti. Il valore è utile?
>>> soluzione
L'ingrandimento utile massimo vale circa mille volte l'apertura numerica, cioè 400. I 1 500 dichiarati producono quindi un'immagine quasi quattro volte più grande del necessario, grande e sfocata.
:::

::: esercizio Il numero di cellule [medio]
Un reattore da 9 000 litri lavora a 2,2 g/L con cellule di massa secca $3{,}0\times10^{-12}$ g. Quante cellule contiene?
>>> soluzione
La biomassa vale $9\,000 \times 2{,}2 = 1{,}98\times10^{4}$ grammi, quindi il numero vale $1{,}98\times10^{4}/3{,}0\times10^{-12} = 6{,}6\times10^{15}$ cellule.
:::

::: esercizio La superficie totale [avanzato]
Le stesse cellule sono sfere di 3,2 μm di diametro. Qual è la loro superficie complessiva?
>>> soluzione
Ciascuna ha superficie $4\pi (1{,}6)^2 = 32{,}2$ μm², cioè $3{,}22\times10^{-11}$ m². Il totale vale $6{,}6\times10^{15} \times 3{,}22\times10^{-11} = 2{,}1\times10^{5}$ metri quadrati, cioè ventuno ettari in nove metri cubi.
:::

::: esercizio La dimensione minima [avanzato]
Una cellula contiene componenti per $4{,}0\times10^{6}$ nm³, con il 50 % di acqua in più. Qual è il suo diametro minimo?
>>> soluzione
Il volume totale vale $8{,}0\times10^{6}$ nm³. Il raggio vale $(3 \times 8{,}0\times10^{6}/4\pi)^{1/3} = (1{,}91\times10^{6})^{1/3} = 124$ nm, quindi il diametro è 248 nanometri, a cui si aggiungono 16 nanometri di membrana.
:::

::: esercizio Il filtro [medio]
Perché un filtro da 0,45 micrometri lascia passare alcuni batteri?
>>> soluzione
Perché esistono batteri di 0,2-0,3 micrometri, con genomi ridotti. La soglia di 0,45 fu scelta sui batteri comuni, che misurano da uno a cinque micrometri.
:::

::: esercizio Lo scambio in controcorrente [avanzato]
Perché una branchia in controcorrente preleva più ossigeno di una in equicorrente?
>>> soluzione
Perché la differenza di concentrazione fra acqua e sangue resta quasi costante lungo tutto il percorso, invece di annullarsi. Il sangue in uscita può quindi avere una concentrazione maggiore di quella dell'acqua in uscita.
:::

::: esercizio La pluricellularità [medio]
Perché costruire un organismo con molte cellule piccole invece di una grande?
>>> soluzione
Perché ogni cellula piccola mantiene un rapporto superficie-volume alto e tempi di diffusione brevi, quindi l'insieme può essere grande e compatto. Il prezzo è il coordinamento fra le cellule.
:::

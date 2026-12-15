---
id: m20
titolo: Problemi
sottotitolo: Quattordici problemi su tre livelli, dal conteggio delle particelle di uno ione alla datazione di una colata, passando per spettrometri, masse medie, energie di legame e traccianti
tipo: problemi
livello: applica
minuti: 80
luogo: base
concetti: leggi ponderali; legge delle proporzioni multiple; protoni, neutroni ed elettroni; numero atomico e numero di massa; notazione dei nuclidi; isotopi; ioni; dimensioni dell'atomo e del nucleo; unità di massa atomica; spettrometria di massa; abbondanza isotopica; massa atomica media; difetto di massa ed energia di legame; radioattività e decadimenti; tempo di dimezzamento; isotopi come traccianti
fonti: problemi originali scritti per questo pianeta; masse dei nuclidi da M. Wang e altri, The AME 2020 atomic mass evaluation, Chinese Physics C 45 (2021) 030003; abbondanze da J. Meija e altri, Isotopic compositions of the elements 2013 (IUPAC Technical Report), Pure and Applied Chemistry 88 (2016) 293-306; Libro della galassia, capitolo «Atomi, isotopi e massa media», esercizi
c-rk: sqrt(2*39*1.66054e-27*2000/1.602176634e-19)/0.4*100
c-rk41: rk*sqrt(41/39)
c-dk: (rk41-rk)*10
c-sep: 2*dk
---
## I dati {#dati}

I problemi usano, quando servono, questi valori. Masse atomiche in unità: idrogeno 1 1,007825, neutrone 1,008665, elio 4 4,002603, carbonio 12 12 esattamente, ossigeno 16 15,994915, litio 6 6,015123, litio 7 7,016003, argento 107 106,905092, argento 109 108,904756. Un'unità di massa atomica vale $1{,}66054\cdot10^{-27}$ chilogrammi e 931,494 megaelettronvolt; la carica elementare $1{,}602\cdot10^{-19}$ coulomb; il numero di Avogadro $6{,}022\cdot10^{23}$ per mole. Il potassio 40 ha un tempo di dimezzamento di 1,25 miliardi di anni e il 10,7% dei suoi decadimenti produce argon 40.

## Come lavorare {#metodo}

In ogni problema conviene chiedersi, prima di tutto, se i numeri dati si riferiscono a un singolo atomo o a una popolazione di atomi: il numero di massa e la massa di un nuclide riguardano un atomo, la massa media e le abbondanze riguardano un campione. Il secondo controllo riguarda le unità: le masse in unità di massa atomica vanno convertite in chilogrammi prima di usarle con le tensioni e i campi magnetici, e i tempi di dimezzamento vanno espressi nella stessa unità del tempo trascorso. Il terzo controllo è di plausibilità. Una massa media deve cadere fra le masse degli isotopi; un'energia di legame per nucleone sta fra uno e nove megaelettronvolt; un'abbondanza sta fra zero e uno.

Matteo Brizzi, che ha risolto questi problemi durante il suo primo mese nel laboratorio di {{colonia}}, ha lasciato nel diario un consiglio: scrivere la relazione da usare in forma simbolica, verificare le unità, e soltanto alla fine sostituire i numeri.

## Livello base {#base}

::: esercizio Le particelle di uno ione [base]
Quanti protoni, neutroni ed elettroni ha lo ione $^{56}\mathrm{Fe^{3+}}$, sapendo che il ferro ha numero atomico 26?
>>> soluzione
26 protoni, $56 - 26 = 30$ neutroni e $26 - 3 = 23$ elettroni.
:::

::: esercizio Un nuclide da identificare [base]
Un nuclide neutro ha 20 neutroni e 18 elettroni. Di quale elemento si tratta e qual è il suo numero di massa?
>>> soluzione
Gli elettroni di un atomo neutro sono uguali ai protoni: $Z = 18$, argon. Il numero di massa è $18 + 20 = 38$: argon 38.
:::

::: esercizio La massa media dell'argento [base]
L'argento ha due isotopi: argento 107, al 51,84%, e argento 109, al 48,16%. Calcola la massa media.
>>> soluzione
$\bar m = 0{,}5184 \times 106{,}905092 + 0{,}4816 \times 108{,}904756 \approx 107{,}868$. Controllo: la media è quasi a metà fra le due masse, perché le abbondanze sono quasi uguali.
:::

::: esercizio Tre dimezzamenti [base]
Un campione contiene 80 microgrammi di un isotopo con tempo di dimezzamento di 8 giorni. Quanto ne resta dopo 24 giorni?
>>> soluzione
24 giorni sono tre tempi di dimezzamento: restano $80/2^3 = 10$ microgrammi.
:::

::: esercizio Le proporzioni del rame [base]
Due ossidi del rame contengono, per ogni grammo di ossigeno, 3,97 e 7,94 grammi di rame. Verifica la legge delle proporzioni multiple.
>>> soluzione
Il rapporto fra le masse di rame che si combinano con la stessa massa di ossigeno è $7{,}94/3{,}97 = 2{,}00$, un rapporto fra interi piccoli. Formule compatibili sono $\mathrm{CuO}$ e $\mathrm{Cu_2O}$.
:::

## Livello medio {#medio}

::: esercizio Il potassio nello spettrometro [medio]
Ioni $\mathrm{K^+}$ accelerati con 2000 volt entrano in un campo magnetico di 0,4 tesla. Calcola i raggi delle traiettorie del potassio 39 e del potassio 41 e la loro separazione sul diametro.
>>> soluzione
$r = \sqrt{2mV/e}/B$: per il potassio 39 circa {{rk|2}} centimetri, per il potassio 41 circa {{rk41|2}}. Gli ioni arrivano dopo mezzo giro, quindi la separazione è il doppio della differenza dei raggi, circa {{sep|1}} millimetri.
:::

::: esercizio Le abbondanze del litio [medio]
Un campione di litio ha massa media 6,941. Calcola le abbondanze del litio 6 e del litio 7.
>>> soluzione
Con la regola della leva $x_6 = (7{,}016003 - 6{,}941)/(7{,}016003 - 6{,}015123) \approx 0{,}0749$: circa il 7,5% di litio 6 e il 92,5% di litio 7.
:::

::: esercizio L'energia di legame dell'ossigeno [medio]
Calcola l'energia di legame per nucleone dell'ossigeno 16 e confrontala con quella dell'elio 4, circa 7,07 megaelettronvolt.
>>> soluzione
Difetto di massa: $8 \times 1{,}007825 + 8 \times 1{,}008665 - 15{,}994915 = 0{,}137005$ unità, cioè circa 127,6 megaelettronvolt, 7,98 per nucleone. L'ossigeno è più legato dell'elio, come prevede la curva che sale fino al ferro.
:::

::: esercizio Il tracciante che si diluisce [medio]
Un serbatoio di 40 000 litri marcato con 10 parti per milione di deuterio in più viene mescolato con altri tre serbatoi uguali non marcati. Quale eccesso di deuterio resta?
>>> soluzione
Il deuterio aggiunto si distribuisce in un volume quattro volte maggiore: l'eccesso scende a 2,5 parti per milione, confrontabile con le variazioni naturali.
:::

## Livello avanzato {#avanzato}

::: esercizio La colata più antica [avanzato]
In un basalto il rapporto fra argon 40 radiogenico e potassio 40 vale 0,0600. Calcola l'età della roccia.
>>> soluzione
$\lambda = \ln 2/(1{,}25\cdot10^9) \approx 5{,}55\cdot10^{-10}$ all'anno. $t = \ln(1 + 0{,}0600/0{,}107)/\lambda \approx \ln(1{,}561)/\lambda \approx 8{,}0\cdot10^8$ anni.
:::

::: esercizio La densità del nucleo [avanzato]
Stima la densità di un nucleo di ossigeno 16 con la formula del raggio $1{,}2\un{fm}\cdot A^{1/3}$ e confrontala con quella dell'acqua.
>>> soluzione
Raggio circa 3,02 femtometri, volume circa $1{,}15\cdot10^{-43}$ metri cubi, massa circa $2{,}66\cdot10^{-26}$ chilogrammi: densità circa $2{,}3\cdot10^{17}$ chilogrammi per metro cubo, oltre duecento milioni di miliardi di volte quella dell'acqua. Il risultato non dipende quasi da $A$, perché volume e massa crescono entrambi in proporzione al numero di nucleoni.
:::

::: esercizio La diluizione isotopica [avanzato]
A un campione di rame naturale, con il 30,85% di rame 65, si aggiungono 2,00 micromoli di rame arricchito al 99,0% di rame 65. La miscela contiene il 45,00% di rame 65. Quante micromoli di rame conteneva il campione?
>>> soluzione
$n_x/n_s = (0{,}990 - 0{,}450)/(0{,}450 - 0{,}3085) = 0{,}540/0{,}1415 \approx 3{,}82$, quindi $n_x \approx 7{,}63$ micromoli.
:::

::: esercizio Un'attività da confrontare [avanzato]
Quanti nuclei di un isotopo con tempo di dimezzamento di sei ore servono per avere la stessa attività di un chilogrammo di cloruro di potassio, circa 16 600 becquerel?
>>> soluzione
$\lambda = \ln 2/21\,600 \approx 3{,}21\cdot10^{-5}$ al secondo, quindi $N = A/\lambda \approx 5{,}2\cdot10^{8}$ nuclei, un numero minuscolo rispetto ai $9\cdot10^{20}$ nuclei di potassio 40 del fertilizzante. A parità di attività, un isotopo di vita breve è presente in quantità infinitesime.
:::

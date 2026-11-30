---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dalle dimensioni dei nuclei all'energia che li tiene insieme, dal radon delle gallerie all'età delle rocce del canyon, dai generatori delle sonde al calore radioattivo del pianeta
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: scoperta del nucleo e diffusione di Rutherford; raggio e densità dei nuclei; energia di legame e curva per nucleone; legge del decadimento e tempo di dimezzamento; attività e catene di decadimento; decadimento alfa ed effetto tunnel; datazione radiometrica; carbonio-14 e isotopi cosmogenici; dose di radiazione e protezione
fonti: Libro della galassia, capitolo «Nuclei, decadimenti e datazioni», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-py: 50000*365.25/year
c-rp: 12.7*24/dayH
c-msi: 0.67*M*5.972e24
c-qt: msi*6e-12/1e12
c-qf: msi*6e-12/(4*pi*(R*1000)^2)*1000
---
## I dati {#dati}

I problemi usano $1\ \mathrm{u}=931{,}5$ MeV$/c^2$, $1\ \mathrm{MeV}=1{,}602\times10^{-13}$ J, $e^2/(4\pi\varepsilon_0)=1{,}44$ MeV fm, $R_0=1{,}2$ fm, il numero di Avogadro $6{,}022\times10^{23}$ e un anno di $3{,}156\times10^7$ s. I tempi di dimezzamento sono: uranio-238, 4,47 miliardi di anni; uranio-235, 704 milioni di anni; radio-226, 1600 anni; radon-222, 3,82 giorni; carbonio-14, 5700 anni; plutonio-238, 87,7 anni; berillio-10, 1,39 milioni di anni. Il pianeta di {{colonia}} ha un raggio di {{R|0}} km, una massa di circa {{M|2}} masse terrestri, un giorno di {{dayH|1}} ore e un anno di {{year|0}} giorni terrestri.

## Come verificare un risultato {#verifica}

In fisica nucleare le scale sono così lontane da quelle quotidiane che un errore di potenze di dieci passa facilmente inosservato. Conviene tenere a mente tre ancore: i nuclei misurano pochi femtometri, cioè qualche $10^{-15}$ m; le energie nucleari si contano in milioni di elettronvolt, cioè in decimi di picojoule per nucleo; un grammo di materia contiene circa $10^{23}$ nuclei, e quindi anche una frazione minuscola di nuclei che decadono produce attività enormi.

Per i decadimenti il controllo più rapido è contare i tempi di dimezzamento. Un tempo trascorso pari a cinque tempi di dimezzamento lascia circa il 3% dei nuclei, dieci circa un millesimo. Un'età radiometrica, infine, deve rispettare le relazioni fra le rocce: un filone è più giovane della roccia che attraversa, uno strato più giovane di quello su cui poggia, e nessuna roccia del pianeta può essere più vecchia del suo sistema planetario.

## Livello base {#base}

::: esercizio Il raggio dell'uranio [base]
Calcolate il raggio del nucleo di uranio-238 e il suo volume.
>>> soluzione
$R=1{,}2\times238^{1/3}\approx1{,}2\times6{,}20\approx7{,}4$ fm, e $V=\tfrac43\pi R^3\approx1{,}7\times10^3$ fm³, cioè circa $1{,}7\times10^{-42}$ m³.
:::

::: esercizio Il legame del deuterone [base]
Le masse dell'atomo d'idrogeno, del neutrone e dell'atomo di deuterio valgono 1,007825 u, 1,008665 u e 2,014102 u. Quanto vale l'energia di legame del deuterone?
>>> soluzione
La differenza di massa vale $1{,}007825+1{,}008665-2{,}014102=0{,}002388$ u, e l'energia di legame $0{,}002388\times931{,}5\approx2{,}22$ MeV.
:::

::: esercizio Il curie [base]
Calcolate l'attività di un grammo di radio-226.
>>> soluzione
$N=6{,}022\times10^{23}/226\approx2{,}66\times10^{21}$, $\lambda=0{,}693/(1600\times3{,}156\times10^7)\approx1{,}37\times10^{-11}$ s⁻¹, e $R=\lambda N\approx3{,}7\times10^{10}$ Bq.
:::

::: esercizio Il cesio dopo novant'anni [base]
Il cesio-137 ha un tempo di dimezzamento di 30 anni. Quale frazione di un campione resta dopo 90 anni?
>>> soluzione
Tre tempi di dimezzamento: resta un ottavo, il 12,5%.
:::

::: esercizio Il limite del carbonio nel calendario del pianeta [base]
Il carbonio-14 serve fino a circa 50 000 anni terrestri. A quanti anni del pianeta corrispondono?
>>> soluzione
$50\,000\times365{,}25/{{year|0}}\approx{{py|0}}$ anni del pianeta.
:::

## Livello medio {#medio}

::: esercizio La distanza di Rutherford [medio]
A quale distanza minima si avvicina a un nucleo d'oro, con $Z=79$, una particella alfa di 5,0 MeV in un urto frontale? Confrontatela con il raggio del nucleo d'oro, $A=197$.
>>> soluzione
$d=2\times79\times1{,}44/5{,}0\approx45{,}5$ fm. Il raggio vale $1{,}2\times197^{1/3}\approx7{,}0$ fm: la particella si ferma a più di sei raggi di distanza, dove vale soltanto la legge di Coulomb.
:::

::: esercizio Uno zircone antico [medio]
In uno zircone il rapporto fra piombo-206 e uranio-238 vale 0,40. Quanti anni ha?
>>> soluzione
$\lambda=0{,}693/4{,}47\times10^9\approx1{,}55\times10^{-10}$ per anno, e $t=\ln(1{,}40)/\lambda\approx0{,}336/1{,}55\times10^{-10}\approx2{,}17\times10^9$ anni.
:::

::: esercizio Il legno della spedizione [medio]
Un frammento di legno ha un'attività di carbonio-14, per grammo di carbonio, pari al 25% di quella di un legno vivo. Quanti anni ha, se la proporzione iniziale era quella di oggi?
>>> soluzione
Un quarto corrisponde a due tempi di dimezzamento: circa 11 400 anni.
:::

::: esercizio Il radon in un contenitore [medio]
Un campione di radio viene chiuso in un contenitore. Dopo quanto tempo l'attività del radon raggiunge il 90% di quella del radio? A quanti giorni del pianeta corrisponde?
>>> soluzione
Serve $1-2^{-t/3{,}82}=0{,}9$, cioè $t=3{,}82\times\log_210\approx12{,}7$ giorni terrestri, circa {{rp|1}} giorni del pianeta.
:::

::: esercizio L'energia dell'uranio [medio]
Il decadimento alfa dell'uranio-238 libera 4,27 MeV. Quanta energia libererebbe il decadimento di tutti i nuclei di un chilogrammo d'uranio-238, contando soltanto il primo passo della catena? Confrontatela con i circa $4\times10^6$ J liberati dall'esplosione di un chilogrammo di tritolo.
>>> soluzione
$N\approx2{,}53\times10^{24}$, e l'energia vale $2{,}53\times10^{24}\times4{,}27\times1{,}602\times10^{-13}\approx1{,}7\times10^{12}$ J, circa quattrocentomila volte quella del tritolo. Liberata in miliardi di anni, però, produce una potenza minuscola.
:::

## Livello avanzato {#avanzato}

::: esercizio Uranio e polonio [avanzato]
L'uranio-238, con $Q=4{,}27$ MeV, ha un tempo di dimezzamento di 4,47 miliardi di anni; il polonio-212, con $Q\approx8{,}95$ MeV, di circa $3\times10^{-7}$ s. Di quale fattore differiscono i tempi di dimezzamento? Perché un fattore due in energia produce una differenza così grande?
>>> soluzione
$4{,}47\times10^9\times3{,}156\times10^7/3\times10^{-7}\approx4{,}7\times10^{23}$, quasi $10^{24}$. La probabilità di attraversare la barriera coulombiana per effetto tunnel dipende in modo esponenziale dal suo spessore e dalla sua altezza sopra l'energia della particella, e una particella più energetica trova una barriera molto più sottile.
:::

::: esercizio Due orologi nello stesso cristallo [avanzato]
Lo zircone del problema con rapporto 0,40 fra piombo-206 e uranio-238 ha un rapporto fra piombo-207 e uranio-235 di 7,47. L'età concorda? Usate $\lambda_{235}=9{,}85\times10^{-10}$ per anno.
>>> soluzione
Con $t=2{,}17\times10^9$ anni, il rapporto atteso vale $e^{9{,}85\times10^{-10}\times2{,}17\times10^9}-1=e^{2{,}137}-1\approx7{,}47$. Le due età concordano: il cristallo è rimasto chiuso.
:::

::: esercizio Il generatore dopo vent'anni [avanzato]
Un generatore al plutonio-238 produce 300 W di calore. Quanti ne produce dopo vent'anni? Se le termocoppie perdono anche l'1% di rendimento all'anno, partendo dal 6%, quanta potenza elettrica dà allora?
>>> soluzione
Calore: $300\times2^{-20/87{,}7}\approx256$ W. Rendimento: $6\%\times0{,}99^{20}\approx4{,}9\%$. Potenza elettrica: circa $256\times0{,}049\approx12{,}6$ W, contro 18 W all'inizio.
:::

::: esercizio Il calore radioattivo del pianeta [avanzato]
Supponete che le rocce del pianeta, circa due terzi della sua massa, producano in media $6\times10^{-12}$ W per chilogrammo, come le rocce del mantello e della crosta terrestri. Quanta potenza producono in tutto, e quanto vale il flusso medio di calore radioattivo alla superficie?
>>> soluzione
La massa delle rocce vale circa ${{msi}}$ kg, e la potenza circa {{qt|0}} TW. Il flusso medio, diviso per la superficie $4\pi R^2$, vale circa {{qf|0}} mW per metro quadrato.
:::

::: esercizio Il berillio che decade [avanzato]
Se si tiene conto del decadimento, gli atomi di berillio-10 accumulati in un grammo di quarzo valgono $N=(P/\lambda)(1-e^{-\lambda t})$. Con $P=500$ atomi per grammo all'anno e $N=2{,}0\times10^8$, quanto vale l'età? Quanto si ottiene trascurando il decadimento?
>>> soluzione
$\lambda=0{,}693/1{,}39\times10^6\approx4{,}99\times10^{-7}$ per anno e $P/\lambda\approx1{,}0\times10^9$. Allora $1-e^{-\lambda t}=0{,}20$ e $t=-\ln0{,}80/\lambda\approx4{,}5\times10^5$ anni. Trascurando il decadimento, $N/P=4{,}0\times10^5$ anni, circa il 10% in meno.
:::

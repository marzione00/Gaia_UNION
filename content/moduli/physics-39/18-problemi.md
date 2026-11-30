---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dal reattore della città alla stella del sistema, dall'energia di una fissione a quella di una supernova, dal picco di Gamow ai neutrini che attraversano il pianeta
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: fissione e reazione a catena; reattore nucleare e neutroni ritardati; barriera coulombiana ed effetto tunnel; picco di Gamow; catena protone-protone; ciclo CNO; neutrini solari e oscillazioni; massa, luminosità e durata delle stelle; fusione controllata e criterio di Lawson
fonti: Libro della galassia, capitolo «Energia dal nucleo: fusione nelle stelle», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-fl: flux*1361
c-lw: fl*4*pi*(a*1.496e11)^2
c-ms: a^3/(year/365.25)^2
c-mk: ms*1.989e30
c-rr: sqrt(lw/(4*pi*5.67e-8*6180^4))
c-kh: 6.674e-11*mk^2/rr/lw/3.156e13
c-nf: 2*lw/(26.7*1.602e-13)/(4*pi*(a*1.496e11)^2)
c-nd: nf*86400
---
## I dati {#dati}

I problemi usano $c=3{,}00\times10^8$ m/s, $1\ \mathrm{u}=931{,}5$ MeV$/c^2$, $1\ \mathrm{MeV}=1{,}602\times10^{-13}$ J, $e^2/(4\pi\varepsilon_0)=1{,}44$ MeV fm, $G=6{,}674\times10^{-11}$ N m²/kg², la costante di Stefan e Boltzmann $5{,}67\times10^{-8}$ W/(m² K⁴) e un anno di $3{,}156\times10^7$ s. Le masse atomiche sono: idrogeno 1,007825 u, neutrone 1,008665 u, deuterio 2,014102 u, trizio 3,016049 u, elio-4 4,002603 u. Il Sole ha luminosità $3{,}83\times10^{26}$ W e massa $1{,}989\times10^{30}$ kg. La stella di {{colonia}} ha una temperatura superficiale di {{teff|0}} K; il pianeta le orbita a {{a|3}} unità astronomiche in {{year|1}} giorni e ne riceve, sopra le nubi, un flusso di {{fl|0}} W/m².

## Come verificare un risultato {#verifica}

In questi problemi le energie passano dai milioni di elettronvolt di una singola reazione ai $10^{26}$ watt di una stella, e il passaggio fra le due scale è il punto in cui si sbaglia più spesso. Conviene sempre ricondurre un risultato a una grandezza per nucleone o per chilogrammo: la fissione libera poco meno di un MeV per nucleone, la fusione dell'idrogeno circa 6,7, la chimica qualche elettronvolt per molecola. Un risultato che dà alla fusione meno energia della fissione per chilogrammo, o alla chimica più energia della fissione, contiene un errore.

Per le stelle il controllo è il Sole. Ogni stima per la stella del sistema deve dare numeri dello stesso ordine di quelli del Sole, corretti nel verso giusto: una stella un poco più massiccia è più luminosa, consuma più idrogeno al secondo e vive meno.

## Livello base {#base}

::: esercizio La fissione in joule [base]
Una fissione libera 200 MeV. Quante fissioni servono per produrre un kilowattora, $3{,}6\times10^6$ J?
>>> soluzione
Una fissione vale $3{,}2\times10^{-11}$ J; servono $3{,}6\times10^6/3{,}2\times10^{-11}\approx1{,}1\times10^{17}$ fissioni.
:::

::: esercizio La reazione deuterio-trizio [base]
Calcolate dalle masse l'energia liberata dalla reazione $^2\mathrm{H}+{}^3\mathrm{H}\to{}^4\mathrm{He}+\mathrm{n}$.
>>> soluzione
$2{,}014102+3{,}016049-4{,}002603-1{,}008665=0{,}018883$ u, cioè $0{,}018883\times931{,}5\approx17{,}6$ MeV.
:::

::: esercizio L'idrogeno del Sole [base]
Il Sole converte in energia lo 0,71% della massa dell'idrogeno che fonde. Quanti chilogrammi d'idrogeno fonde al secondo?
>>> soluzione
$3{,}83\times10^{26}/(0{,}0071\times9{,}0\times10^{16})\approx6{,}0\times10^{11}$ kg al secondo.
:::

::: esercizio Una nana rossa [base]
Con la durata proporzionale a $M^{-2{,}5}$ e il Sole che vive dieci miliardi di anni, quanto vive una stella di mezza massa solare?
>>> soluzione
$10\times0{,}5^{-2{,}5}=10\times5{,}66\approx57$ miliardi di anni.
:::

::: esercizio La luminosità della stella [base]
Calcolate la luminosità della stella del sistema dal flusso misurato sopra le nubi e dalla distanza del pianeta, $1\ \text{UA}=1{,}496\times10^{11}$ m.
>>> soluzione
$L=4\pi({{a|3}}\times1{,}496\times10^{11})^2\times{{fl|0}}\approx{{lw}}$ W.
:::

## Livello medio {#medio}

::: esercizio I neutrini del Sole sulla Terra [medio]
Ogni 26,7 MeV liberati dal Sole nascono due neutrini. Quanti neutrini solari attraversano un centimetro quadrato al secondo sulla Terra, a $1{,}496\times10^{11}$ m dal Sole?
>>> soluzione
Il Sole ne emette $2\times3{,}83\times10^{26}/(26{,}7\times1{,}602\times10^{-13})\approx1{,}8\times10^{38}$ al secondo. Divisi per $4\pi(1{,}496\times10^{13}\ \text{cm})^2\approx2{,}8\times10^{27}$ cm², danno circa $6{,}4\times10^{10}$ per cm² al secondo.
:::

::: esercizio La barriera del carbonio [medio]
Stimate la barriera coulombiana fra un protone e un nucleo di carbonio-12 quando le loro superfici si toccano, con raggi $R=1{,}2\,A^{1/3}$ fm.
>>> soluzione
La distanza vale $1{,}2\times(1+12^{1/3})\approx1{,}2\times3{,}29\approx3{,}9$ fm, e la barriera $6\times1{,}44/3{,}9\approx2{,}2$ MeV, circa tre volte quella fra due protoni a 2 fm.
:::

::: esercizio La pila di Fermi [medio]
La prima pila di Fermi funzionò con una potenza di circa mezzo watt. Quante fissioni avvenivano al secondo? Quanti nuclei d'uranio-235 consumò in quattro minuti e mezzo?
>>> soluzione
$0{,}5/3{,}2\times10^{-11}\approx1{,}6\times10^{10}$ fissioni al secondo. In 270 s circa $4{,}2\times10^{12}$ nuclei, poco più di un miliardesimo di grammo.
:::

::: esercizio La gravità della stella [medio]
Con la massa della stella ricavata dalla terza legge di Keplero, circa {{mk}} kg, e il suo raggio ricavato dalla luminosità e dalla temperatura, circa {{rr}} m, quanto potrebbe brillare la stella con la sola energia gravitazionale $GM^2/R$?
>>> soluzione
$GM^2/R$ diviso per la luminosità dà circa {{kh|0}} milioni di anni: molto meno dei tre miliardi di anni che la stella ha già vissuto.
:::

::: esercizio Il picco di una stella più calda [medio]
Se il nucleo della stella del sistema fosse il 15% più caldo di quello del Sole, di quale fattore si sposterebbe il picco di Gamow della reazione fra due protoni?
>>> soluzione
Il picco cresce come $T^{2/3}$: $1{,}15^{2/3}\approx1{,}10$, cioè circa il 10% più in alto, intorno a 6,7 keV.
:::

## Livello avanzato {#avanzato}

::: esercizio Fusione contro fissione [avanzato]
Confrontate l'energia per chilogrammo di combustibile della reazione deuterio-trizio con quella della fissione completa dell'uranio-235, $8\times10^{13}$ J/kg.
>>> soluzione
17,6 MeV per 5 u di combustibile: $17{,}6\times1{,}602\times10^{-13}/(5\times1{,}661\times10^{-27})\approx3{,}4\times10^{14}$ J/kg, circa quattro volte la fissione.
:::

::: esercizio I neutrini della stella attraverso il pianeta [avanzato]
Quanti neutrini della stella attraversano ogni giorno un metro quadrato sul pianeta?
>>> soluzione
Il flusso vale circa {{nf}} per m² al secondo, e in un giorno terrestre circa {{nd}}.
:::

::: esercizio Il criterio di Lawson [avanzato]
Un plasma di deuterio e trizio ha una densità di $10^{21}$ particelle per metro cubo e una temperatura di 10 keV. Quale tempo di confinamento dell'energia serve, con $nT\tau_E\gtrsim3\times10^{21}$ keV s/m³? E se la densità fosse mille volte minore?
>>> soluzione
$\tau_E\gtrsim3\times10^{21}/(10^{21}\times10)=0{,}3$ s. Con una densità mille volte minore servirebbero 300 s.
:::

::: esercizio La stella di neutroni [avanzato]
Il collasso del nucleo di una supernova forma una stella di neutroni di 1,4 masse solari e 12 km di raggio. Stimate con $GM^2/R$ l'energia liberata, che esce quasi tutta come neutrini.
>>> soluzione
$6{,}674\times10^{-11}\times(2{,}78\times10^{30})^2/1{,}2\times10^4\approx4\times10^{46}$ J, più di trecento volte l'energia che il Sole irradia in dieci miliardi di anni.
:::

::: esercizio L'uranio di Oklo [avanzato]
Oggi l'uranio-235 è lo 0,72% dell'uranio naturale. Con costanti di decadimento di $9{,}85\times10^{-10}$ per anno per l'uranio-235 e $1{,}55\times10^{-10}$ per l'uranio-238, quale frazione era 1,7 miliardi di anni fa, quando le reazioni di Oklo erano probabilmente già in corso?
>>> soluzione
Il rapporto fra i due isotopi cresce, andando indietro, di $e^{(9{,}85-1{,}55)\times10^{-10}\times1{,}7\times10^9}=e^{1{,}41}\approx4{,}1$. Da $0{,}0072/0{,}9928\approx0{,}00725$ si passa a circa 0,0298, cioè una frazione di circa il 2,9%.
:::

---
id: m20
titolo: Problemi su meteoriti e comete
sottotitolo: Quattordici esercizi di calcolo e di ragionamento
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: classificazione dei meteoriti; condriti carbonacee; datazione radiometrica; rapporto fra deuterio e idrogeno; origine dell'acqua; micrometeoriti; apporto di materia organica; amminoacidi nei meteoriti; contaminazione dei campioni; accrezione
fonti: G. Faure, T. M. Mensing, Isotopes: Principles and Applications, 3ª edizione, Wiley, 2005, capitoli 10 e 16; A. N. Krot e altri, Classification of Meteorites, in Treatise on Geochemistry, 2ª edizione, Elsevier, 2014, volume 1, capitolo 1.1; D. P. Glavin e altri, The Origin and Evolution of Organic Matter in Carbonaceous Chondrites, in Primitive Meteorites and Asteroids, Elsevier, 2018, capitolo 3; P. A. Bland e altri, The Flux of Meteorites to the Earth over the Last 50 000 Years, Monthly Notices of the Royal Astronomical Society 283 (1996) 551-565; C. M. O. Alexander e altri, The Provenances of Asteroids and Their Contributions to the Volatile Inventories of the Terrestrial Planets, Science 337 (2012) 721-723; C. F. Chyba, C. Sagan, Endogenous Production, Exogenous Delivery and Impact-Shock Synthesis of Organic Molecules, Nature 355 (1992) 125-132; Libro della galassia, capitolo «Meteoriti, comete e campioni di asteroidi», sezione «Esercizi»
c-gr: g/9.81
c-co2p: 100*co2
c-fluxp: 100*flux
---

## I dati che ricorrono {#dati}

| Grandezza | Valore |
|---|---|
| raggio di {{pianeta}} | {{R|0}} km |
| gravità | {{g|2}} m/s², cioè {{gr|3}} volte quella terrestre |
| velocità di fuga | {{vesc|1}} km/s |
| pressione atmosferica | {{pBar|2}} bar |
| anidride carbonica | {{co2p|1}} % |
| temperatura media | {{Tc|1}} °C |
| anno | {{year|0}} giorni terrestri |

Costanti d'uso: costante dei gas 8,314 J/(mol·K); numero di Avogadro $6{,}022\times10^{23}$; tempo di dimezzamento dell'uranio 238 pari a 4,468 miliardi di anni; dell'alluminio 26 pari a 0,717 milioni di anni.

## Come si presenta una soluzione {#presentazione}

Il registro delle cadute chiede il dato di partenza con le unità, la relazione usata, il risultato con tre cifre significative, e il controllo di ordine di grandezza per i numeri grandi.

## Problemi {#esercizi}

::: esercizio La superficie del pianeta [base]
Calcola la superficie di {{pianeta}}.
>>> soluzione
$S = 4\pi R^2 = 4\pi \times (5{,}352\times10^{3})^2 = 3{,}60\times10^{8}$ chilometri quadrati.
:::

::: esercizio Il flusso di cadute [medio]
Con $2{,}2\times10^{-4}$ cadute per km² all'anno, quante avvengono sul pianeta in un giorno?
>>> soluzione
$2{,}2\times10^{-4} \times 3{,}60\times10^{8} = 7{,}9\times10^{4}$ all'anno, cioè $7{,}9\times10^{4}/365 = 217$ al giorno.
:::

::: esercizio La datazione [avanzato]
Un campione ha un rapporto fra piombo 206 e uranio 238 di 0,620. Qual è la sua età?
>>> soluzione
$t = (1/\lambda)\ln(1+D/N)$ con $\lambda = \ln 2/4{,}468\times10^{9} = 1{,}551\times10^{-10}$ per anno. Quindi $t = \ln(1{,}620)/1{,}551\times10^{-10} = 0{,}4824/1{,}551\times10^{-10} = 3{,}11\times10^{9}$ anni.
:::

::: esercizio L'alluminio estinto [avanzato]
Dopo quanti tempi di dimezzamento l'alluminio 26 scende a un millesimo?
>>> soluzione
$0{,}5^n = 10^{-3}$ dà $n = 3/\log_{10} 2 = 9{,}97$, cioè dieci tempi di dimezzamento, pari a 7,17 milioni di anni.
:::

::: esercizio Il peso di un meteorite [base]
Un meteorite di 48 kg: quanto pesa su questo pianeta?
>>> soluzione
$P = mg = 48 \times {{g|2}} = 395$ newton, equivalenti a 40,3 chilogrammi terrestri.
:::

::: esercizio Gli amminoacidi di un campione [medio]
Una condrite di 1,8 kg contiene amminoacidi a 26 ppm. Quanti milligrammi sono?
>>> soluzione
$1\,800 \times 26\times10^{-6} = 0{,}047$ grammi, cioè 47 milligrammi.
:::

::: esercizio La contaminazione tollerabile [avanzato]
Nello stesso campione, quale contaminazione farebbe variare del cinque per cento il contenuto misurato?
>>> soluzione
Il cinque per cento di 47 milligrammi vale 2,3 milligrammi. Una contaminazione di quell'ordine corrisponde a materiale biologico visibile, quindi il limite di tolleranza per le analisi di routine è molto più stretto.
:::

::: esercizio La miscela isotopica [avanzato]
Un pianeta ha D/H di $1{,}80\times10^{-4}$. Con sorgenti a 1,41 e 3,85, quale frazione viene dalla seconda?
>>> soluzione
Da $1{,}80 = 3{,}85x + 1{,}41(1-x)$ segue $0{,}39 = 2{,}44x$, quindi $x = 0{,}16$, cioè il sedici per cento.
:::

::: esercizio La massa di una condrula [avanzato]
Una condrula sferica di 0,38 mm di diametro, con densità 3 300 kg/m³: quanto pesa?
>>> soluzione
$V = \frac{4}{3}\pi (1{,}9\times10^{-4})^3 = 2{,}87\times10^{-11}$ m³, quindi $m = 2{,}87\times10^{-11} \times 3\,300 = 9{,}5\times10^{-8}$ kg, cioè 95 microgrammi.
:::

::: esercizio Il numero di condrule [medio]
Quante condrule contiene un meteorite di 712 kg che ne è fatto per il 28 % in volume, con densità media 3 000 kg/m³?
>>> soluzione
Il volume vale $712/3\,000 = 0{,}237$ m³, di cui il 28 per cento è $0{,}0664$ m³. Dividendo per il volume di una condrula, $2{,}87\times10^{-11}$ m³, si ottengono $2{,}3\times10^{9}$ condrule.
:::

::: esercizio La velocità di alterazione [medio]
Un meteorite di 8 cm di diametro, con alterazione che penetra a 2 μm all'anno: in quanto tempo è completamente alterato?
>>> soluzione
Il fronte deve percorrere 4 centimetri, cioè $4\times10^{4}$ micrometri, quindi servono $4\times10^{4}/2 = 2{,}0\times10^{4}$ anni.
:::

::: esercizio La consegna organica [avanzato]
Con 2 700 t/anno di polvere al 7,5 % di carbonio organico e il 9 % di sopravvivenza, quanto carbonio organico arriva ogni anno?
>>> soluzione
$2{,}7\times10^{6} \times 0{,}075 \times 0{,}09 = 1{,}8\times10^{4}$ chilogrammi all'anno.
:::

::: esercizio Il frazionamento di fuga [avanzato]
Un pianeta ha perso il 40 % della propria acqua con $f = 0{,}6$. Di quanto è cresciuto il rapporto D/H?
>>> soluzione
$R/R_0 = (M/M_0)^{f-1} = 0{,}60^{-0{,}4} = 1{,}23$, cioè del ventitré per cento.
:::

::: esercizio Due classi, due letture [medio]
Un frammento contiene ferro metallico e nessun minerale idrato. È una condrite carbonacea ricca di acqua?
>>> soluzione
No. Le condriti carbonacee ricche di acqua hanno perso il ferro metallico e contengono minerali idrati. La presenza del primo e l'assenza dei secondi indicano una condrite ordinaria o un corpo differenziato.
:::

---
id: m12
titolo: I registri della sonda Rasol
sottotitolo: Dati recuperati dalla memoria della sonda Rasol, caduta su un colle dopo anni passati a misurare il vento della stella, per calcolare giorno per giorno la pressione del vento, la posizione della magnetopausa e i raggi di Larmor dei protoni, riconoscere nei numeri l'arrivo di una tempesta e verificare che il campo viaggia insieme al plasma
tipo: dati
livello: applica
minuti: 35
luogo: sito:sonda
concetti: vento stellare e magnetosfera; raggio di Larmor; frequenza di ciclotrone
fonti: Libro della galassia, capitolo «Particelle cariche nei campi magnetici», paragrafi «Moto circolare: raggio e frequenza di ciclotrone» e «Il vento solare e la magnetosfera»; i dati della sonda sono di fantasia
c-mq: (2*(2.6e-5)^2/(4*pi*1e-7*10.15e-9))^(1/6)*R/1000
c-ms: (2*(2.6e-5)^2/(4*pi*1e-7*73.7e-9))^(1/6)*R/1000
---
## La sonda caduta {#sonda}

La sonda Rasol fu la prima sentinella che i coloni misero fra il pianeta e la stella, dove il vento arriva prima di incontrare la magnetosfera. Dopo anni di misure perse il controllo dell'orbita, rientrò nell'atmosfera e si posò, in parte intera, sul fianco di un colle a est di {{colonia}}. Ascanio Ferrucci ne ha recuperato il modulo di memoria, e Ginevra Montaldi ha estratto i registri dell'ultima settimana di funzionamento. Li porta a Leandro Bassetti sul colle, accanto ai resti della sonda, con un compito preciso: ricostruire che cosa successe alla magnetosfera del pianeta in quei giorni.

## I dati {#dati}

La sonda misurava la velocità del vento, la densità dei protoni e il campo magnetico trasportato dal plasma. Ecco le medie giornaliere degli ultimi otto giorni.

| Giorno | Velocità (km/s) | Densità (protoni/cm³) | Campo (nT) |
|---|---|---|---|
| 1 | 380 | 42 | 25 |
| 2 | 410 | 36 | 27 |
| 3 | 400 | 38 | 26 |
| 4 | 430 | 33 | 29 |
| 5 | 720 | 85 | 58 |
| 6 | 650 | 60 | 44 |
| 7 | 520 | 40 | 33 |
| 8 | 440 | 34 | 28 |

## La pressione del vento {#pressione}

Leandro comincia dalla pressione dinamica, $P = nm_pv^2$, con $m_p = 1{,}673\times10^{-27}$ kg. Per il primo giorno ottiene

$$P = 42\times10^{6}\times1{,}673\times10^{-27}\times(3{,}8\times10^{5})^2 \approx 1{,}01\times10^{-8}\ \text{Pa},$$

cioè circa 10 nanopascal. Nei giorni 2, 3 e 4 la pressione resta fra 10,1 e 10,2 nanopascal, anche se velocità e densità cambiano: quando il vento è più veloce è anche più rado. Il giorno 5 tutto cambia. La velocità quasi raddoppia, la densità più che raddoppia, e la pressione sale a circa 74 nanopascal, più di sette volte il valore dei giorni precedenti. Nei giorni successivi scende a 42, 18 e 11 nanopascal. Leandro riconosce l'arrivo di una nube lanciata dalla stella, e la lenta ripresa del vento ordinario.

## La magnetopausa {#magnetopausa}

Con la formula della distanza della magnetopausa,

$$\frac{r_{\rm mp}}{R_p} = \left(\frac{2B_0^2}{\mu_0 P}\right)^{1/6},$$

e il campo equatoriale di 26 microtesla, Leandro trova per i giorni tranquilli circa 6,9 raggi planetari, cioè circa {{mq|0}} mila chilometri dal centro del pianeta. Il giorno 5 la magnetopausa scende a circa 4,9 raggi, circa {{ms|0}} mila chilometri; nei giorni 6, 7 e 8 risale a 5,4, 6,2 e 6,8 raggi. Una pressione sette volte maggiore ha spostato il confine soltanto del 28 per cento, effetto della potenza un sesto. Ginevra fa notare a Leandro un dettaglio pratico: i satelliti della base in orbita a sei raggi planetari, il giorno 5, si sono trovati fuori dalla magnetosfera, esposti direttamente al vento della stella.

## I raggi di Larmor {#larmor}

Leandro calcola poi il raggio di Larmor di un protone che si muove con la velocità del vento perpendicolarmente al campo. Il primo giorno,

$$r = \frac{m_pv}{eB} = \frac{1{,}673\times10^{-27}\times3{,}8\times10^{5}}{1{,}602\times10^{-19}\times2{,}5\times10^{-8}}\ \text{m} \approx 159\ \text{km}.$$

Il giorno 5, con velocità e campo entrambi più grandi, il raggio vale circa 130 chilometri. I raggi restano di un centinaio o poco più di chilometri in tutti i giorni, piccolissimi rispetto ai 39 mila chilometri della magnetopausa. Il periodo di ciclotrone, che dipende soltanto dal campo, passa da circa 2,6 secondi il primo giorno a circa 1,1 secondi il giorno 5. Leandro conclude che, in tutti i giorni dei registri, i protoni del vento sono rimasti legati alle linee del campo che trasportavano.

::: figura libro-larmor
{"w":760,"h":285,"items":[{"t":"rect","p":[168.3,80.0,181.7,170.0],"c":"muted","r":0},{"t":"text","p":[259.8,74.0],"s":"vento solare","c":"ax","size":10},{"t":"axes","o":[90,250],"x":[660,"B, nT"],"y":[225,"raggio di Larmor, km"],"sx":260,"sy":50,"xt":[[0,"1"],[1,"10"],[2,"100"]],"yt":[[0,"10¹"],[1,"10²"],[2,"10³"],[3,"10⁴"]]},{"t":"plot","o":[90,250],"sx":260,"sy":50,"pts":[[0.0,2.6207474],[0.04,2.5807474],[0.08,2.5407474],[0.12,2.5007474],[0.16,2.4607474],[0.2,2.4207474],[0.24,2.3807474],[0.28,2.3407474],[0.32,2.3007474],[0.36,2.2607474],[0.4,2.2207474],[0.44,2.1807474],[0.48,2.1407474],[0.52,2.1007474],[0.56,2.0607474],[0.6,2.0207474],[0.64,1.9807474],[0.68,1.9407474],[0.72,1.9007474],[0.76,1.8607474],[0.8,1.8207474],[0.84,1.7807474],[0.88,1.7407474],[0.92,1.7007474],[0.96,1.6607474],[1.0,1.6207474],[1.04,1.5807474],[1.08,1.5407474],[1.12,1.5007474],[1.16,1.4607474],[1.2,1.4207474],[1.24,1.3807474],[1.28,1.3407474],[1.32,1.3007474],[1.36,1.2607474],[1.4,1.2207474],[1.44,1.1807474],[1.48,1.1407474],[1.52,1.1007474],[1.56,1.0607474],[1.6,1.0207474],[1.64,0.9807474],[1.68,0.9407474],[1.72,0.9007474],[1.76,0.8607474],[1.8,0.8207474],[1.84,0.7807474],[1.88,0.7407474],[1.92,0.7007474],[1.96,0.6607474],[2.0,0.6207474]],"c":"force2","w":2.4},{"t":"text","p":[616,223.0],"s":"400 km/s","c":"force2","size":10,"a":"start"},{"t":"plot","o":[90,250],"sx":260,"sy":50,"pts":[[0.0,2.9217774],[0.04,2.8817774],[0.08,2.8417774],[0.12,2.8017774],[0.16,2.7617774],[0.2,2.7217774],[0.24,2.6817774],[0.28,2.6417774],[0.32,2.6017774],[0.36,2.5617774],[0.4,2.5217774],[0.44,2.4817774],[0.48,2.4417774],[0.52,2.4017774],[0.56,2.3617774],[0.6,2.3217774],[0.64,2.2817774],[0.68,2.2417774],[0.72,2.2017774],[0.76,2.1617774],[0.8,2.1217774],[0.84,2.0817774],[0.88,2.0417774],[0.92,2.0017774],[0.96,1.9617774],[1.0,1.9217774],[1.04,1.8817774],[1.08,1.8417774],[1.12,1.8017774],[1.16,1.7617774],[1.2,1.7217774],[1.24,1.6817774],[1.28,1.6417774],[1.32,1.6017774],[1.36,1.5617774],[1.4,1.5217774],[1.44,1.4817774],[1.48,1.4417774],[1.52,1.4017774],[1.56,1.3617774],[1.6,1.3217774],[1.64,1.2817774],[1.68,1.2417774],[1.72,1.2017774],[1.76,1.1617774],[1.8,1.1217774],[1.84,1.0817774],[1.88,1.0417774],[1.92,1.0017774],[1.96,0.9617774],[2.0,0.9217774]],"c":"force","w":2.4},{"t":"text","p":[616,207.9],"s":"800 km/s","c":"force","size":10,"a":"start"},{"t":"circle","p":[271.7,153.9,5],"c":"accent"},{"t":"text","p":[279.7,169.9],"s":"5 nT, circa 840 km","c":"accent","size":10,"a":"start"}]}
---
Raggio di Larmor di un protone in funzione del campo magnetico, per velocità perpendicolari al campo di $400$ e $800$ km/s, su scale logaritmiche. Il raggio è inversamente proporzionale al campo e proporzionale alla velocità. La banda indica i campi tipici del vento solare alla distanza della Terra.
:::

## Il campo e il plasma {#congelato}

Ginevra propone un ultimo controllo. Se il campo è congelato nel plasma, quando il plasma viene compresso le linee di campo si addensano insieme alle particelle, e il campo cresce con la densità. Leandro calcola il rapporto fra campo e densità: 0,60, 0,75, 0,68 e 0,88 nanotesla per protone al centimetro cubo nei primi quattro giorni, 0,68 il giorno 5, poi 0,73, 0,83 e 0,82. Il rapporto oscilla, perché il vento di ogni giorno viene da regioni diverse della corona, e intanto resta dello stesso ordine anche quando la densità raddoppia: la nube del giorno 5 era plasma compresso con il suo campo, come previsto. Ginevra aggiunge che il modello completo è più complicato, perché la compressione cambia anche la forma delle linee, e che due grandezze che crescono insieme già bastano a mostrare che campo e plasma viaggiano uniti.

## La pressione del campo {#confronto}

Infine Leandro confronta la pressione dinamica con la pressione del campo del vento, $B^2/(2\mu_0)$. Il primo giorno, con 25 nanotesla, la pressione magnetica vale circa 0,25 nanopascal, quaranta volte meno della pressione dinamica. Il giorno 5, con 58 nanotesla, vale circa 1,3 nanopascal, contro 74. Nel vento della stella domina il moto del plasma, che trascina il campo con sé. Vicino al pianeta i ruoli si invertono: alla magnetopausa la pressione del campo planetario è uguale a quella del vento, e all'interno la supera, e lì il campo guida le particelle.

## Il giorno 5 visto da terra {#terra}

Ginevra confronta i registri della sonda con quelli del magnetometro della stazione di Vasol negli stessi giorni. Circa un'ora dopo che la sonda aveva registrato il salto del vento, il campo al suolo crebbe di una trentina di nanotesla in pochi minuti: la nube aveva compresso la magnetosfera, e le correnti sulla magnetopausa, spinte più vicino al pianeta, ne avevano rafforzato il campo. Nelle ore successive il campo al suolo scese invece di oltre cento nanotesla sotto il valore normale, e impiegò più di un giorno a tornarvi. Leandro chiede che cosa abbia indebolito il campo. Ginevra gli spiega che la tempesta aveva riempito le fasce di particelle, e che le loro derive, opposte per protoni ed elettroni, formavano attorno al pianeta una corrente ad anello con un campo opposto a quello planetario. I due andamenti, un breve rialzo e un lungo calo, sono la firma che ogni magnetometro registra quando arriva una tempesta.

## Riassunto {#riassunto}

I registri della sonda Rasol mostrano un vento ordinario con pressione dinamica $nm_pv^2$ di circa 10 nanopascal e una nube stellare, il giorno 5, con pressione sette volte maggiore. La magnetopausa, che dipende dalla potenza $-1/6$ della pressione, è scesa da circa 6,9 a circa 4,9 raggi planetari. I raggi di Larmor dei protoni, di un centinaio di chilometri, sono rimasti molto minori delle dimensioni della magnetosfera, e il periodo di ciclotrone è sceso con l'aumento del campo. Il campo è cresciuto insieme alla densità, come previsto per un campo congelato nel plasma. Nel vento la pressione magnetica è molto minore di quella dinamica.

## Domande di controllo {#controllo}

::: esercizio La pressione del giorno 6 [base]
Calcola la pressione dinamica del vento il giorno 6, con 650 km/s e 60 protoni per cm³.
>>> soluzione
$P = 60\times10^{6}\times1{,}673\times10^{-27}\times(6{,}5\times10^{5})^2 \approx 4{,}2\times10^{-8}$ Pa, circa 42 nPa.
:::

::: esercizio La magnetopausa del giorno 6 [medio]
Con $2B_0^2/\mu_0 = 1{,}08\times10^{-3}$ Pa, dove si trovava la magnetopausa il giorno 6?
>>> soluzione
$(1{,}08\times10^{-3}/4{,}24\times10^{-8})^{1/6} = (2{,}5\times10^{4})^{1/6} \approx 5{,}4$ raggi planetari.
:::

::: esercizio Il periodo del giorno 7 [medio]
Quanto durava un giro di un protone attorno al campo il giorno 7? E il raggio di Larmor alla velocità del vento?
>>> soluzione
$T = 2\pi m_p/(eB) = 2\pi\times1{,}673\times10^{-27}/(1{,}602\times10^{-19}\times3{,}3\times10^{-8}) \approx 2{,}0$ s; $r = m_pv/(eB) \approx 8{,}70\times10^{-22}/5{,}29\times10^{-27} \approx 1{,}6\times10^{5}$ m, circa 165 km.
:::

::: esercizio La pressione che sposta di metà [avanzato]
Di quanto avrebbe dovuto crescere la pressione, rispetto ai giorni tranquilli, per portare la magnetopausa da 6,9 a 3,0 raggi planetari? Che cosa succederebbe ai satelliti a quattro raggi?
>>> soluzione
La distanza va come $P^{-1/6}$, quindi la pressione deve crescere di $(6{,}9/3{,}0)^6 \approx 150$ volte, fino a circa 1500 nPa. I satelliti a quattro raggi si troverebbero nel vento della stella, fuori dalla magnetosfera.
:::

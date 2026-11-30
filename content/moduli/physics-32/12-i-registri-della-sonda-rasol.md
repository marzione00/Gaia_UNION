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

---
id: m05
titolo: Il sondaggio del mattino
sottotitolo: Le misure di pressione e temperatura di un pallone sonda di {{pianeta}}, dal suolo a venti chilometri, lette come un insieme di dati per ricavare l'altezza di scala dell'atmosfera, la massa molare media dell'aria e la crescita del pallone
tipo: dati
livello: applica
minuti: 40
luogo: sito:sonda
concetti: equazione di stato dei gas ideali; densità e massa molare dei gas; legge di Boyle; legge di Charles e temperatura assoluta; ordini di grandezza
fonti: J. M. Wallace, P. V. Hobbs, Atmospheric Science: An Introductory Survey, 2ª edizione, Academic Press, 2006, capitolo 3; World Meteorological Organization, Guide to Instruments and Methods of Observation, WMO-No. 8, edizione 2018, volume I, capitolo 12; Libro della galassia, capitolo «Gas e stato aeriforme», sezioni «L'equazione di stato dei gas ideali» e «Densità e massa molare»
---
## I dati {#dati}

La sonda che la stazione meteorologica di {{pianeta}} tiene in un piccolo hangar sulla collina parte ogni mattina appesa a un pallone. Trasmette a terra, ogni secondo, la pressione, la temperatura e la sua quota, misurata con un ricevitore di posizione. Ingibjörg Eiríksdóttir estrae dal sondaggio di un giorno qualunque dodici righe, una ogni due chilometri, e le consegna ai tirocinanti con una domanda: che cosa dicono questi numeri sull'aria del pianeta?

| Quota (km) | Pressione (bar) | Temperatura (°C) | $\ln(P/\text{bar})$ |
|---|---|---|---|
| 0 | 15,98 | 19,5 | 2,771 |
| 2 | 12,90 | 9,5 | 2,557 |
| 4 | 10,33 | $-0{,}5$ | 2,335 |
| 6 | 8,20 | $-10{,}5$ | 2,105 |
| 8 | 6,46 | $-20{,}5$ | 1,865 |
| 10 | 5,04 | $-30{,}5$ | 1,616 |
| 12 | 3,88 | $-40{,}5$ | 1,357 |
| 14 | 2,98 | $-40{,}5$ | 1,092 |
| 16 | 2,29 | $-40{,}5$ | 0,827 |
| 18 | 1,75 | $-40{,}5$ | 0,562 |
| 20 | 1,35 | $-40{,}5$ | 0,297 |

## Prima osservazione: la temperatura {#temperatura}

Fino a dodici chilometri la temperatura scende di cinque gradi ogni chilometro, poi smette di scendere e resta a circa $-40$ gradi. Lo stesso accade sulla Terra, dove la temperatura scende di circa sei gradi e mezzo ogni chilometro fino a una quota di dieci-quindici chilometri, il confine fra la troposfera, scaldata dal basso, e la stratosfera. Su {{pianeta}} il confine sta intorno ai dodici chilometri.

## Seconda osservazione: la pressione {#pressione}

La pressione scende rapidamente: si dimezza in circa sei chilometri e mezzo vicino al suolo, e a venti chilometri vale meno di un decimo di quella alla superficie. Il logaritmo della pressione scende quasi in linea retta con la quota. È ciò che prevede l'equilibrio fra il peso dell'aria e la sua pressione, insieme all'equazione di stato: in un'atmosfera a temperatura costante la pressione decresce in modo esponenziale,

$$P(z) = P_0\, e^{-z/H}, \qquad H = \frac{RT}{Mg} ,$$

dove $H$, l'altezza di scala, è la quota alla quale la pressione si riduce di un fattore $e$, circa 2,72.

## Terza osservazione: due pendenze {#pendenze}

Fra 14 e 20 chilometri, dove la temperatura è costante, il logaritmo della pressione scende di 0,795 in sei chilometri: una pendenza di 0,1325 per chilometro, e un'altezza di scala di circa 7,55 chilometri. Vicino al suolo, dove l'aria è più calda, la pendenza è minore e l'altezza di scala maggiore, intorno a 9,3 chilometri: l'aria calda è meno densa, e la pressione diminuisce più lentamente con la quota. I dati confermano che l'altezza di scala è proporzionale alla temperatura assoluta.

## La massa molare dell'aria {#massa}

Dall'altezza di scala della parte isoterma si ricava la massa molare media dell'aria. Con $T = 232{,}6$ kelvin, $g = {{g|2}}$ metri al secondo quadrato e $H = 7550$ metri,

$$M = \frac{RT}{gH} = \frac{8{,}314 \times 232{,}6}{{{g|2}} \times 7550} \approx 0{,}0285\ \text{kg/mol} ,$$

cioè circa 28,5 grammi per mole. È un valore vicino a quello dell'aria terrestre, 29, e compatibile con un'aria fatta soprattutto di azoto con qualche per cento di anidride carbonica. Un pallone, una sonda e l'equazione di stato hanno pesato le molecole dell'aria di un pianeta.

## Quarta osservazione: la densità {#densita}

Con la massa molare e l'equazione di stato, la tabella si traduce in densità. Al suolo l'aria ha una densità di circa 18,7 chilogrammi per metro cubo; a venti chilometri, dove la pressione è scesa a 1,35 bar e la temperatura a $-40$ gradi, di circa due chilogrammi per metro cubo. Anche a quella quota, dunque, l'aria di {{pianeta}} è più densa dell'aria terrestre al livello del mare, che ne ha 1,2. Un aereo leggero, su questo pianeta, volerebbe meglio a venti chilometri che al suolo terrestre, e un animale volante, in un'aria così densa, potrebbe planare con ali molto più piccole di quelle di un uccello terrestre.

## Il confronto con la Terra {#terra}

Sulla Terra, a venti chilometri d'altezza, la pressione vale circa cinque centesimi di bar, e un pallone sonda vi arriva largo come una casa. Su {{pianeta}} la pressione a venti chilometri è ancora più alta di quella del livello del mare terrestre. Le due atmosfere hanno altezze di scala simili, fra sette e nove chilometri, perché temperatura, massa molare e gravità sono simili; la differenza è tutta nella pressione al suolo, sedici volte maggiore. Ogni chilometro di salita riduce la pressione della stessa frazione sui due pianeti, ma su {{pianeta}} si parte da molto più in alto.

## Il pallone cresce {#pallone}

Il gas nel pallone si trova sempre alla pressione e, dopo un po', alla temperatura dell'aria attorno. Dal suolo a venti chilometri la pressione scende di quasi dodici volte e la temperatura assoluta da 292,6 a 232,6 kelvin. Secondo l'equazione di stato il volume del pallone cresce del rapporto fra le pressioni moltiplicato per il rapporto fra le temperature: $11{,}8 \times 0{,}795 \approx 9{,}4$ volte. Un pallone partito con un diametro di un metro e mezzo arriva in quota con un diametro di circa tre metri e venti, perché il volume cresce come il cubo del diametro. Poco più su la gomma, troppo tesa, si rompe, e la sonda scende con un paracadute.

## Come lavora una sonda {#sonda}

Il pallone porta appesa a una cordicella una scatola di polistirolo grande come un libro: contiene un sensore di pressione, un termometro a filo sottile, un igrometro, un ricevitore di posizione satellitare e una piccola radio che trasmette le letture ogni secondo alla stazione. La quota si ricava dalla posizione, e il vento dallo spostamento del pallone. Sulla Terra, centinaia di stazioni lanciano palloni simili due volte al giorno, alla stessa ora in tutto il mondo, a mezzanotte e a mezzogiorno del meridiano di Greenwich; i dati alimentano i modelli delle previsioni del tempo. Ingibjörg Eiríksdóttir ha adottato la stessa regola, adattata al giorno di {{pianeta}}, che dura circa {{dayH|0}} ore: un lancio all'alba e uno al tramonto. Quando il pallone scoppia, la sonda scende con un piccolo paracadute. Nell'aria densa di {{pianeta}} la discesa è lenta, e a volte una squadra riesce a recuperarla, intatta, sulla spiaggia.

## Domande {#esercizi}

::: esercizio La quota del mezzo [medio]
Con un'altezza di scala di 9,3 chilometri, a quale quota la pressione è metà di quella del suolo, in un'atmosfera isoterma?
>>> soluzione
$z = H \ln 2 \approx 9{,}3 \times 0{,}693 \approx 6{,}4$ chilometri, in accordo con la tabella, dove fra 6 e 8 chilometri la pressione passa da 8,20 a 6,46 bar.
:::

::: esercizio Un'aria diversa [medio]
Se l'aria di {{pianeta}} fosse fatta soprattutto di anidride carbonica, con massa molare 44, quale altezza di scala avrebbe nella parte a $-40{,}5$ gradi?
>>> soluzione
$H = RT/(Mg) = 8{,}314 \times 232{,}6/(0{,}044 \times {{g|2}}) \approx 4{,}9$ chilometri: la pressione scenderebbe molto più in fretta con la quota.
:::

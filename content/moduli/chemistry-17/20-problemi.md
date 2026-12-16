---
id: m20
titolo: Problemi
sottotitolo: Diciassette problemi su tre livelli, dalle velocità medie e dai rapporti stechiometrici alle leggi cinetiche e agli ordini, dalle leggi integrate ai tempi di dimezzamento, dai grafici diagnostici ai meccanismi, con i numeri degli impianti di {{colonia}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: velocità di reazione; velocità media e velocità istantanea; legge cinetica; costante di velocità; ordine di reazione; metodo delle velocità iniziali; reazioni di ordine zero; reazioni del primo ordine; tempo di dimezzamento; reazioni del secondo ordine; riconoscere l'ordine dai grafici; passaggi elementari e meccanismo; ordini di grandezza
fonti: problemi originali scritti per questo pianeta; relazioni fra ordini e leggi integrate da P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17B; Libro della galassia, capitolo «Velocità di reazione», esercizi
---
## I dati {#dati}

Il logaritmo naturale di due vale 0,693. Le unità della costante di velocità sono moli per litro al secondo per l'ordine zero, al secondo per il primo ordine, litri per mole al secondo per il secondo ordine. Dove non è detto altro, le reazioni avvengono a volume e temperatura costanti e procedono in un solo verso.

## Come affrontarli {#metodo}

Conviene stabilire per prima cosa che cosa si cerca: una velocità, un ordine, una costante o un tempo. Gli ordini si ricavano confrontando velocità iniziali o individuando il grafico rettilineo. Le costanti si ricavano da una pendenza o da una singola coppia di valori, e le loro unità vanno sempre controllate. I tempi si ricavano dalla legge integrata dell'ordine giusto.

## Livello base {#base}

::: esercizio La velocità media [base]
In dodici secondi la concentrazione di un reagente scende da 0,80 a 0,44 moli per litro. Qual è la velocità media di consumo?
>>> soluzione
$0{,}36/12 = 0{,}030$ moli per litro al secondo.
:::

::: esercizio Le tre velocità [base]
Nella reazione $\mathrm{2\,A + B \rightarrow 3\,C}$ la sostanza B si consuma a 0,0025 moli per litro al secondo. A quali velocità si consuma A e si forma C?
>>> soluzione
A si consuma a 0,0050 e C si forma a 0,0075 moli per litro al secondo.
:::

::: esercizio Il dimezzamento [base]
Una reazione del primo ordine ha $k = 3{,}5 \times 10^{-3}$ al secondo. Quanto vale il tempo di dimezzamento?
>>> soluzione
$0{,}693/3{,}5 \times 10^{-3} \approx 198$ secondi, poco più di tre minuti.
:::

::: esercizio L'ordine zero [base]
Una reazione di ordine zero ha $k = 2{,}0 \times 10^{-4}$ moli per litro al secondo. Partendo da 0,050 moli per litro, quanta sostanza resta dopo due minuti?
>>> soluzione
$0{,}050 - 2{,}0 \times 10^{-4} \times 120 = 0{,}026$ moli per litro.
:::

::: esercizio Le unità [base]
Una costante di velocità vale 0,018 al secondo. Qual è l'ordine complessivo della reazione?
>>> soluzione
Il primo: le unità di un secondo alla meno uno appartengono soltanto al primo ordine.
:::

## Livello medio {#medio}

::: esercizio La costante dal decadimento [medio]
L'assorbanza di un reagente scende da 0,80 a 0,35 in 150 secondi, in una reazione del primo ordine. Quanto vale la costante?
>>> soluzione
$k = \ln(0{,}80/0{,}35)/150 = 0{,}827/150 = 5{,}5 \times 10^{-3}$ al secondo.
:::

::: esercizio Il secondo ordine [medio]
Una reazione del secondo ordine ha $k = 0{,}15$ litri per mole al secondo. Quanto vale il tempo di dimezzamento partendo da 0,25 moli per litro?
>>> soluzione
$t_{1/2} = 1/(0{,}15 \times 0{,}25) \approx 27$ secondi.
:::

::: esercizio La sonda [medio]
Un film si decompone secondo il primo ordine con $k = 0{,}0231$ al giorno. Quanto resta dopo cinquanta giorni? E qual è il tempo di dimezzamento?
>>> soluzione
$100\,e^{-1{,}155} = 31{,}5$ per cento; $t_{1/2} = 0{,}693/0{,}0231 = 30$ giorni.
:::

::: esercizio Gli ordini dalle prove [medio]
Con A 0,10 e B 0,20 la velocità è $8{,}0 \times 10^{-4}$; con A 0,20 e B 0,20 è $1{,}6 \times 10^{-3}$; con A 0,10 e B 0,40 è $3{,}2 \times 10^{-3}$. Qual è la legge cinetica, e quanto vale la costante?
>>> soluzione
Ordine uno rispetto ad A e due rispetto a B: $v = k[\mathrm{A}][\mathrm{B}]^2$, con $k = 8{,}0 \times 10^{-4}/(0{,}10 \times 0{,}040) = 0{,}20$ litri al quadrato per mole al quadrato al secondo.
:::

::: esercizio Il grafico giusto [medio]
In una serie di misure il reciproco della concentrazione cresce in modo lineare con il tempo, con pendenza 0,44 litri per mole al secondo. Quanto tempo serve per passare da 0,10 a 0,020 moli per litro?
>>> soluzione
$t = (1/0{,}020 - 1/0{,}10)/0{,}44 = 40/0{,}44 \approx 91$ secondi.
:::

::: esercizio Il raddoppio delle concentrazioni [medio]
Con $v = k[\mathrm{A}]^2$, che cosa succede alla velocità raddoppiando A? E con $v = k[\mathrm{A}][\mathrm{B}]$, raddoppiando entrambe?
>>> soluzione
In entrambi i casi la velocità quadruplica.
:::

::: esercizio Il reattore lento [medio]
Il reattore lento è di ordine zero e completa un ciclo in undici giorni con una carica di 0,21 moli per litro. Quanto durerebbe un ciclo con una carica doppia? E con un catalizzatore che raddoppia i siti attivi?
>>> soluzione
Con carica doppia, ventidue giorni, perché la velocità non dipende dalla concentrazione. Con il doppio dei siti attivi, cinque giorni e mezzo.
:::

::: esercizio Il tempo dal dimezzamento [medio]
Una reazione del primo ordine dimezza in 600 secondi. Dopo quanto tempo resta un ottavo del reagente? E quanto vale la costante?
>>> soluzione
Un ottavo corrisponde a tre dimezzamenti, 1800 secondi; $k = 0{,}693/600 = 1{,}16 \times 10^{-3}$ al secondo.
:::

## Livello avanzato {#avanzato}

::: esercizio La scorta della spedizione [avanzato]
Un reagente decade secondo il primo ordine con un dimezzamento di 50 giorni. Quanto se ne deve caricare per averne 300 millilitri attivi dopo 40 giorni?
>>> soluzione
Il fattore è $e^{-0{,}693 \times 40/50} = e^{-0{,}554} = 0{,}575$: servono $300/0{,}575 \approx 522$ millilitri.
:::

::: esercizio Il meccanismo e la legge [avanzato]
Per la reazione $\mathrm{2\,NO + O_2 \rightarrow 2\,NO_2}$ si misura $v = k[\mathrm{NO}]^2[\mathrm{O_2}]$. Un meccanismo in cui il primo passaggio è $\mathrm{NO + O_2 \rightarrow NO_3}$, veloce e reversibile, seguito da $\mathrm{NO_3 + NO \rightarrow 2\,NO_2}$, lento, è compatibile con questa legge?
>>> soluzione
Sì. Dall'equilibrio veloce, $[\mathrm{NO_3}] = K[\mathrm{NO}][\mathrm{O_2}]$; sostituendo nella velocità dello stadio lento, $v = k_2 K[\mathrm{NO}]^2[\mathrm{O_2}]$, che ha la forma osservata.
:::

::: esercizio La costante di pseudo primo ordine [avanzato]
Una reazione ha $v = k[\mathrm{A}][\mathrm{B}]$ con $k = 6{,}4 \times 10^{-2}$ litri per mole al secondo. Con B in eccesso a 0,15 molare, quanto valgono la costante osservata e il tempo di dimezzamento di A?
>>> soluzione
$k' = 6{,}4 \times 10^{-2} \times 0{,}15 = 9{,}6 \times 10^{-3}$ al secondo; $t_{1/2} = 0{,}693/9{,}6 \times 10^{-3} \approx 72$ secondi.
:::

::: esercizio Due misure, due leggi [avanzato]
Una paratia perde spessore a 0,082 millimetri all'anno per sei anni, poi lo spessore perso comincia a crescere come la radice quadrata del tempo. Se al sesto anno ha perso 0,49 millimetri, quanto avrà perso al ventiquattresimo, contando il tempo dall'inizio?
>>> soluzione
Con la legge parabolica ancorata al sesto anno, la perdita cresce come $\sqrt{t/6}$: al ventiquattresimo anno il fattore è $\sqrt{4} = 2$, e la perdita è $0{,}49 \times 2 = 0{,}98$ millimetri, contro i 1,97 che la retta avrebbe previsto.
:::

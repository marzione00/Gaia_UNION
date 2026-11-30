---
id: m05
titolo: Il condensatore di cucina
sottotitolo: Esperimento nel capannone delle serre abbandonate di Nemar, dove una studentessa costruisce un condensatore con due fogli di alluminio e la pellicola trasparente per alimenti, ne misura la capacità con uno, due, tre e quattro strati di pellicola e, disegnando l'inverso della capacità, ricava lo spessore della pellicola e il velo d'aria che resta fra gli strati
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre-abbandonate
concetti: capacità e condensatori; dielettrici; campo di filo, piano e sfera
fonti: Libro della galassia, capitolo «Legge di Gauss: gusci, pianeti e condensatori», paragrafi «Potenziale e capacità», «Dielettrici» e «Un'esperienza: un condensatore di cucina»; le misure dell'esperimento sono di fantasia
---
## Il capannone di Nemar {#capannone}

Le serre di Nemar furono abbandonate quando {{colonia}} costruì serre più grandi vicino alla costa, e il loro capannone degli attrezzi è diventato un piccolo laboratorio per gli studenti. Amaranta Celli, che progetta gli impianti elettrici del borgo, vi porta Viola Sartirana con un rotolo di carta di alluminio, un rotolo di pellicola trasparente per alimenti, due libri pesanti e un multimetro con la funzione di misura della capacità. Le propone di costruire il condensatore più semplice possibile e di verificare con esso la legge che lo descrive.

## Il condensatore piano {#piano}

Due piastre conduttrici parallele, di area $A$, a distanza $d$, con cariche opposte, formano un condensatore piano. La legge di Gauss dice che il campo fra le piastre è uniforme e vale $\sigma/\varepsilon_0$, dove $\sigma = q/A$ è la densità di carica; la differenza di potenziale vale $Ed$, e la capacità

$$C = \frac{q}{V} = \frac{\varepsilon_0 A}{d}.$$

Se fra le piastre c'è un isolante, le sue molecole si polarizzano nel campo, e sulle facce dell'isolante compaiono cariche indotte che riducono il campo interno di un fattore $\kappa$, la costante dielettrica relativa del materiale. A parità di carica la differenza di potenziale diminuisce, e la capacità cresce dello stesso fattore: $C = \kappa\varepsilon_0 A/d$. Per la pellicola di polietilene $\kappa$ vale circa 2,3.

## Il montaggio {#montaggio}

Viola ritaglia due quadrati di alluminio di venti centimetri di lato, ciascuno con una linguetta sporgente per i puntali del multimetro. Stende un foglio su un libro, lo copre con un solo strato di pellicola ben tesa, senza pieghe, e appoggia sopra il secondo foglio, con la linguetta dal lato opposto. Controlla che i due fogli non si tocchino in nessun punto, appoggia sopra il secondo libro per schiacciare gli strati, e misura la capacità. Poi ripete con due, tre e quattro strati di pellicola, rifacendo ogni misura tre volte. Amaranta le ricorda di usare soltanto il multimetro, che lavora con tensioni di pochi volt, e di non collegare mai il condensatore a un alimentatore o alla rete elettrica.

## Le misure {#misure}

| Strati di pellicola | Capacità (nF) | $1/C$ (nF⁻¹) |
|---|---|---|
| 1 | 40,3 | 0,0248 |
| 2 | 26,1 | 0,0383 |
| 3 | 19,3 | 0,0518 |
| 4 | 15,3 | 0,0654 |

La capacità diminuisce quando gli strati aumentano, come previsto: più spessore significa più distanza fra le armature. Ma la diminuzione non è proporzionale. Passando da uno a due strati, la capacità dovrebbe dimezzarsi se fra le armature ci fosse soltanto la pellicola, e invece scende di un terzo.

## Il grafico dell'inverso {#grafico}

Amaranta suggerisce di disegnare $1/C$ invece di $C$. Se fra le armature c'è uno spessore $nt$ di pellicola, con $n$ strati di spessore $t$, e in più un velo d'aria intrappolata di spessore totale $d_a$, i due strati si comportano come due condensatori uno dopo l'altro, e gli inversi delle capacità si sommano:

$$\frac{1}{C} = \frac{nt}{\kappa\varepsilon_0 A} + \frac{d_a}{\varepsilon_0 A}.$$

Il grafico di $1/C$ in funzione del numero di strati è una retta: la pendenza dipende dallo spessore di uno strato, l'intercetta dal velo d'aria. I punti di Viola stanno su una retta con una pendenza di circa 0,0135 nF⁻¹ per strato e un'intercetta di circa 0,0113 nF⁻¹.

## Lo spessore della pellicola {#spessore}

Con un'area di 0,040 metri quadrati, $\varepsilon_0 A$ vale $3{,}54 \times 10^{-13}$ farad per metro. La pendenza, $1{,}35 \times 10^{7}$ per farad, dà uno spessore per strato

$$t = 1{,}35 \times 10^{7} \times \kappa\varepsilon_0 A \approx 1{,}35 \times 10^{7} \times 2{,}3 \times 3{,}54 \times 10^{-13} \approx 1{,}1 \times 10^{-5}\ \text{m},$$

undici micrometri, un valore tipico per la pellicola per alimenti. L'intercetta, $1{,}13 \times 10^{7}$ per farad, dà un velo d'aria di circa quattro micrometri in tutto, distribuito fra le pieghe e le rugosità degli strati. Viola verifica la stima con un micrometro meccanico: dieci strati di pellicola, schiacciati, misurano circa un decimo di millimetro, cioè dieci micrometri ciascuno.

## La previsione e la realtà {#previsione}

Senza il velo d'aria, un solo strato di dieci micrometri darebbe una capacità di circa 80 nanofarad, il doppio di quella misurata. Il velo d'aria pesa tanto perché ha una costante dielettrica più piccola di quella della pellicola e perché lo strato di pellicola è sottilissimo: quattro micrometri d'aria valgono quanto nove micrometri di pellicola. Il grafico dell'inverso ha permesso di separare i due effetti con quattro misure, senza bisogno di eliminare l'aria. Amaranta aggiunge che nei condensatori industriali i fogli metallici sono depositati direttamente sul dielettrico, proprio per eliminare il velo d'aria e ottenere capacità prevedibili.

## Come misura il multimetro {#multimetro}

Viola chiede ad Amaranta come faccia il multimetro a misurare una capacità. Amaranta glielo spiega con un circuito che Viola può costruire da sola. Lo strumento carica il condensatore attraverso una resistenza nota, con una tensione di pochi volt, e misura il tempo che la tensione sul condensatore impiega a raggiungere una frazione fissata della tensione finale. All'inizio la corrente è grande, perché il condensatore scarico non oppone tensione; man mano che si carica, la sua tensione cresce e la corrente diminuisce, e la carica rallenta. Il tempo caratteristico della carica è il prodotto $RC$ della resistenza per la capacità: con una resistenza di un milione di ohm e una capacità di quaranta nanofarad vale quaranta millisecondi. Il multimetro misura quel tempo, lo divide per la resistenza, e mostra la capacità. Per questo le misure di Viola richiedevano qualche istante prima di stabilizzarsi, e per questo un condensatore molto grande, di migliaia di microfarad, impiega secondi a dare una lettura. Amaranta aggiunge che il metodo funziona soltanto con un dielettrico isolante: un velo d'umidità fra gli strati, che lasciasse passare una piccola corrente, falserebbe la lettura, esattamente come accade ai sensori delle serre.

## Riassunto {#riassunto}

Un condensatore piano con armature di area $A$ a distanza $d$ ha capacità $\varepsilon_0A/d$, moltiplicata per la costante dielettrica $\kappa$ se fra le armature c'è un isolante. Con due fogli di alluminio di 20 cm di lato e da uno a quattro strati di pellicola di polietilene, con $\kappa \approx 2{,}3$, Viola misura capacità da circa 40 a 15 nF. Il grafico di $1/C$ in funzione del numero di strati è una retta, perché pellicola e aria intrappolata si comportano come condensatori in serie: la pendenza dà uno spessore di circa 11 µm per strato, l'intercetta un velo d'aria di circa 4 µm. Senza l'aria un solo strato darebbe circa 80 nF.

## Domande di controllo {#controllo}

::: esercizio La capacità di due lastre [base]
Quale capacità hanno due lastre di 1,0 m² distanti 1,0 mm, con aria fra di esse?
>>> soluzione
$C = \varepsilon_0A/d = 8{,}854 \times 10^{-12} \times 1{,}0/1{,}0 \times 10^{-3} \approx 8{,}9$ nF.
:::

::: esercizio Il foglio di carta [medio]
Con le stesse armature di 0,040 m² e un foglio di carta spesso 0,10 mm, con $\kappa = 3{,}5$, quale capacità si misurerebbe trascurando l'aria?
>>> soluzione
$C = 3{,}5 \times 8{,}854 \times 10^{-12} \times 0{,}040/1{,}0 \times 10^{-4} \approx 12$ nF.
:::

::: esercizio Cinque strati [avanzato]
Con la retta di Viola, quale capacità prevedi per cinque strati di pellicola?
>>> soluzione
$1/C = 0{,}0113 + 5 \times 0{,}0135 = 0{,}0788$ nF⁻¹, quindi $C \approx 12{,}7$ nF.
:::

::: esercizio Il tempo di carica [medio]
Il multimetro carica il condensatore attraverso una resistenza di 1,0 MΩ. Quanto vale il tempo caratteristico $RC$ con uno strato e con quattro strati di pellicola?
>>> soluzione
Con 40,3 nF, $RC \approx 10^{6} \times 4{,}03 \times 10^{-8} \approx 40$ ms; con 15,3 nF circa 15 ms.
:::

---
id: m03
titolo: Superficie, volume e diffusione
sottotitolo: Perché le cellule sono piccole
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: base
concetti: rapporto fra superficie e volume; diffusione; legge di Fick; limite di dimensione; forme che aumentano la superficie; compartimentazione
fonti: A. Fick, Über Diffusion, Annalen der Physik 170 (1855) 59-86; H. C. Berg, Random Walks in Biology, Princeton University Press, 1993, capitoli 1 e 2; S. Vogel, Life in Moving Fluids, 2ª edizione, Princeton University Press, 1994, capitolo 5; N. A. Campbell, J. B. Reece, Biology, 12ª edizione, Pearson, 2021, capitoli 6 e 7; Libro della galassia, capitolo «Cellule, scala e superficie», sezioni «Superficie e volume» e «Diffusione: perché le cellule sono piccole»
c-co2p: 100*co2
---

## Il problema del rifornimento {#rifornimento}

Una cellula consuma sostanze in proporzione al proprio volume, perché le reazioni avvengono dappertutto nel citoplasma.

Una cellula si rifornisce attraverso la propria superficie, perché è lì che le sostanze entrano.

Il volume cresce con il cubo della dimensione lineare, la superficie con il quadrato. Raddoppiando il raggio, il consumo si moltiplica per otto e la capacità di rifornimento per quattro.

Il rapporto fra superficie e volume è quindi la grandezza critica, e per una sfera vale

$$\frac{S}{V} = \frac{4\pi r^2}{\frac{4}{3}\pi r^3} = \frac{3}{r} ,$$

cioè diminuisce in proporzione inversa al raggio.

## I numeri {#numeri}

La tabella riporta il rapporto per sfere di raggio crescente, con il tempo caratteristico di diffusione che il modulo calcola più avanti.

| Raggio | Superficie (μm²) | Volume (μm³) | S/V (μm⁻¹) | Tempo di diffusione |
|---|---|---|---|---|
| 0,25 μm | 0,79 | 0,065 | 12 | 5,0 μs |
| 1 μm | 12,6 | 4,19 | 3,0 | 79 μs |
| 5 μm | 314 | 524 | 0,60 | 2,0 ms |
| 25 μm | 7 850 | 65 400 | 0,12 | 50 ms |
| 100 μm | 1,26×10⁵ | 4,19×10⁶ | 0,030 | 0,79 s |
| 1 mm | 1,26×10⁷ | 4,19×10⁹ | 0,0030 | 79 s |
| 1 cm | 1,26×10⁹ | 4,19×10¹² | 0,00030 | 2,2 ore |

L'ultima colonna cresce con il quadrato della dimensione, perché la diffusione è un processo di cammino casuale, e questa è la ragione profonda del limite.

## La legge di Fick {#fick}

Il flusso di una sostanza dovuto alla diffusione è proporzionale al gradiente di concentrazione:

$$J = -D\frac{\mathrm{d}c}{\mathrm{d}x} ,$$

con $D$ il coefficiente di diffusione, che per l'ossigeno in acqua a venticinque gradi vale $2{,}1\times10^{-9}$ metri quadrati al secondo, e per una proteina media circa cento volte meno.

Dalla legge discende la relazione fra tempo e distanza percorsa:

$$\langle x^2 \rangle = 2Dt \quad \text{in una dimensione}, \qquad \langle r^2 \rangle = 6Dt \quad \text{in tre}.$$

Il tempo necessario a percorrere una distanza cresce quindi con il quadrato della distanza:

$$t = \frac{r^2}{6D} .$$

Il risultato è controintuitivo e decisivo. Percorrere un micrometro costa 79 microsecondi; percorrerne cento costa diecimila volte tanto, cioè 0,79 secondi; percorrere un centimetro costa più di due ore.

## Il raggio critico {#critico}

La condizione perché una cellula sferica possa rifornirsi solo per diffusione è che il consumo non superi l'apporto.

Detto $M$ il consumo per unità di volume e $c_0$ la concentrazione esterna, la soluzione dell'equazione di diffusione in stato stazionario dà la concentrazione al centro:

$$c(0) = c_0 - \frac{M r^2}{6D} .$$

La cellula resta rifornita finché $c(0) > 0$, cioè finché

$$r < \sqrt{\frac{6Dc_0}{M}} .$$

La relazione si chiama raggio critico di Krogh, e il modulo sulla dimostrazione la ricava per esteso.

Con i valori dell'ossigeno in un tessuto a riposo, $D = 2{,}1\times10^{-9}$ metri quadrati al secondo, $c_0 = 0{,}20$ moli per metro cubo e $M = 0{,}010$ moli per metro cubo al secondo, il raggio critico vale 0,50 millimetri.

Il valore spiega perché gli organismi più spessi di un millimetro abbiano un apparato circolatorio, e perché quelli che ne sono privi, come i vermi piatti, restino sottili.

## Perché le cellule stanno sotto il limite {#sotto}

Il raggio critico di mezzo millimetro sembra generoso rispetto ai cinque o dieci micrometri di una cellula tipica, e la discrepanza ha tre spiegazioni.

**Il consumo di una cellula è concentrato.** Il valore usato sopra è la media di un tessuto, in cui molto volume è matrice inerte. Dentro una cellula attiva il consumo per unità di volume è cento volte maggiore, cioè 1,0 mole per metro cubo al secondo, e il raggio critico scende a 50 micrometri.

**Non basta l'ossigeno.** Una cellula deve far entrare nutrienti, uscire prodotti di scarto, e distribuire internamente molecole grandi, il cui coefficiente di diffusione è cento volte minore. Il tempo di diffusione per una proteina in una cellula di cento micrometri sale a circa ottanta secondi.

**Serve velocità di risposta.** Una cellula che risponde a un segnale deve farlo in tempi utili. Un tempo di diffusione di secondi rende impossibile qualunque coordinamento rapido.

Il limite pratico, quindi, è dato dal più stringente dei requisiti, che di regola è la distribuzione interna delle molecole grandi.

## Le soluzioni che la biologia usa {#soluzioni}

Tre strategie permettono di superare il limite, e tutte compaiono nei moduli successivi.

**Cambiare forma.** Una cellula appiattita o allungata ha un rapporto superficie-volume molto maggiore di una sfera dello stesso volume. Un disco spesso due micrometri e largo venti ha lo stesso volume di una sfera di 5,3 micrometri di raggio e una superficie 2,1 volte maggiore.

**Aggiungere trasporto attivo.** Il citoplasma di molte cellule grandi è in movimento, con flussi che trasportano materiale molto più in fretta della diffusione. Il fenomeno si chiama corrente citoplasmatica.

**Moltiplicare le cellule invece di ingrandirle.** La soluzione degli organismi pluricellulari, che costruiscono strutture grandi con cellule piccole.

| Strategia | Guadagno tipico | Costo |
|---|---|---|
| appiattimento | fattore 2-10 in S/V | fragilità meccanica |
| estroflessioni della membrana | fattore 20-30 in superficie | materiale ed energia |
| corrente citoplasmatica | fattore 100 in velocità | energia continua |
| pluricellularità | illimitato | coordinamento, specializzazione |

## Il conto per i fotobioreattori {#reattori}

Il reparto di Teodora Marchetti applica queste relazioni ogni volta che sceglie una specie.

La produttività di una coltura, per unità di volume di reattore, dipende dalla velocità con cui le cellule assorbono anidride carbonica, che è proporzionale alla superficie totale.

Per una data concentrazione di biomassa, la superficie totale è inversamente proporzionale al raggio delle cellule. Passando da cellule di 5,5 micrometri a cellule di 1,5, a parità di biomassa, la superficie totale si moltiplica per 3,7.

Il calcolo spiega perché il reparto preferisca *Synechococcus*, che è piccolo, nonostante la raccolta sia più difficile: le cellule piccole attraversano i filtri, e la separazione richiede centrifughe invece che filtrazione.

La scelta finale dipende quindi dal confronto fra il guadagno di produttività e il costo di separazione, che il reparto rifà per ogni specie.

## Il caso delle colonie e dei biofilm {#biofilm}

Il modello si applica anche a strutture composte da molte cellule, e il caso più comune nei reattori di {{colonia}} è il biofilm.

Un biofilm è uno strato di cellule immerse in una matrice di polimeri, aderente a una superficie. Nei reattori si forma sulle pareti dei tubi e riduce la trasmissione della luce.

Dal punto di vista del trasporto, un biofilm è una lastra: il rifornimento arriva da una faccia sola, perché l'altra è attaccata alla parete.

Per una lastra di spessore $L$ con consumo $M$, il bilancio dà

$$c(x) = c_0 - \frac{M}{2D}\left(L^2 - x^2\right) ,$$

e lo spessore critico, oltre il quale il fondo resta privo di substrato, vale

$$L_c = \sqrt{\frac{2 D c_0}{M}} .$$

Il coefficiente 2 invece di 6 riflette la geometria piana, e lo spessore critico risulta quindi $\sqrt{3}$ volte minore del raggio critico di una sfera con lo stesso consumo.

Con il consumo di una coltura densa, $M = 0{,}059$ moli per metro cubo al secondo, lo spessore critico vale 0,12 millimetri.

Le misure dei reattori danno biofilm spessi fino a 0,8 millimetri, cioè quasi sette volte lo spessore critico. Gli strati profondi sono quindi privi di ossigeno, e l'analisi lo conferma: la parte a contatto con il vetro contiene batteri anaerobi e prodotti di fermentazione.

| Profondità nel biofilm | Condizione | Organismi prevalenti |
|---|---|---|
| 0 - 0,12 mm | ossigeno presente | alghe e batteri aerobi |
| 0,12 - 0,4 mm | ossigeno assente, nitrato presente | batteri denitrificanti |
| oltre 0,4 mm | ossigeno e nitrato assenti | fermentanti e solfatoriduttori |

La stratificazione riproduce in meno di un millimetro quella che nei sedimenti terrestri occupa decimetri, e il capitolo sui metabolismi vi tornerà.

## Perché il biofilm si forma comunque {#perche-biofilm}

Resta da capire perché le cellule costruiscano una struttura in cui la maggior parte di loro resta senza ossigeno.

Tre ragioni, misurate sui biofilm terrestri.

**La protezione.** La matrice polimerica rallenta la diffusione dei disinfettanti, e le cellule profonde sopravvivono a trattamenti che uccidono quelle libere. La resistenza misurata arriva a mille volte.

**La stabilità.** Una cellula aderente non viene portata via dal flusso, quindi resta dove le condizioni sono buone.

**La cooperazione.** Gli strati profondi producono sostanze che quelli superficiali usano, e viceversa, con scambi che nessuna cellula isolata potrebbe sostenere.

Il reparto di Saoirse Doyle combatte i biofilm con la geometria invece che con i disinfettanti: aumentando la velocità del flusso nei tubi, le forze di taglio alla parete impediscono l'adesione iniziale.

La velocità necessaria, misurata, è di 0,42 metri al secondo, e il costo in potenza di pompaggio è di 180 watt per reattore, cioè l'1,4 per cento dell'energia prodotta.

## Il calcolo per i tubi dei reattori {#tubi}

Il reparto di Saoirse Doyle usa le stesse relazioni per scegliere il diametro dei tubi, e il conto merita di essere seguito perché combina due vincoli opposti.

**Il primo vincolo è la luce.** In una coltura densa l'intensità cala esponenzialmente con la profondità, secondo la legge di Lambert e Beer:

$$I(x) = I_0 e^{-\alpha c x} ,$$

con $\alpha$ il coefficiente di assorbimento specifico, misurato a 0,18 metri quadrati per grammo, e $c$ la concentrazione di biomassa.

A 1,8 grammi per litro, cioè 1,8 chilogrammi per metro cubo, il prodotto $\alpha c$ vale 0,324 per millimetro, quindi la luce si dimezza ogni 2,1 millimetri e cade all'uno per cento a 14 millimetri.

Un tubo di diametro maggiore di una trentina di millimetri ha quindi un nucleo buio, dove le cellule respirano invece di fotosintetizzare.

**Il secondo vincolo è il pompaggio.** La perdita di carico in un tubo, a parità di portata, cresce con l'inverso della quarta potenza del diametro, secondo la legge di Hagen e Poiseuille. Dimezzare il diametro moltiplica per sedici la potenza richiesta.

| Diametro (mm) | Frazione illuminata | Potenza di pompaggio relativa |
|---|---|---|
| 16 | 0,97 | 16,0 |
| 24 | 0,86 | 3,2 |
| 32 | 0,74 | 1,0 |
| 48 | 0,56 | 0,20 |
| 64 | 0,44 | 0,063 |

Il bilancio fra le due colonne, pesato con il costo dell'energia, è migliore a 32 millimetri, che è il valore scelto.

Il calcolo va rifatto a ogni cambiamento di concentrazione, perché la frazione illuminata dipende da essa: a 3,0 grammi per litro l'ottimo scende a 22 millimetri.

## Perché la colonia non usa vasche aperte {#vasche}

Sulla Terra la maggior parte della produzione di microalghe avviene in vasche aperte poco profonde, che costano molto meno dei tubi.

Su {{pianeta}} la scelta è impossibile per tre ragioni, e vale la pena di elencarle perché mostrano come i vincoli ambientali entrino nella geometria.

**La pressione.** A {{pBar|3}} bar l'acqua evaporerebbe rapidamente da una superficie libera, e il recupero del vapore costerebbe più del risparmio sulla struttura.

**L'anidride carbonica.** Un sistema aperto scambia gas con l'atmosfera, che qui è per il {{co2p|1}} per cento anidride carbonica. La pressione parziale, quasi duecento volte quella terrestre, acidificherebbe l'acqua della vasca oltre quello che molte alghe sopportano.

**La contaminazione.** Una vasca aperta raccoglie polvere, che il modulo precedente ha mostrato essere delle stesse dimensioni delle cellule.

La terza ragione è quella che ha deciso, perché la polvere di questo pianeta contiene perclorati, tossici per le alghe a concentrazioni di qualche centinaio di parti per milione.

## Domande {#esercizi}

::: esercizio Il rapporto per una sfera [base]
Perché il rapporto fra superficie e volume di una sfera vale 3/r?
>>> soluzione
Perché la superficie vale $4\pi r^2$ e il volume $\frac{4}{3}\pi r^3$, quindi il rapporto è $3/r$, inversamente proporzionale al raggio.
:::

::: esercizio Il tempo di diffusione [medio]
Quanto tempo impiega l'ossigeno a diffondere per 100 μm in acqua, con $D = 2{,}1\times10^{-9}$ m²/s?
>>> soluzione
$t = r^2/(6D) = (10^{-4})^2/(6 \times 2{,}1\times10^{-9}) = 10^{-8}/1{,}26\times10^{-8} = 0{,}79$ secondi.
:::

::: esercizio Il raggio critico [avanzato]
Calcola il raggio critico per un tessuto a riposo, con $D = 2{,}1\times10^{-9}$ m²/s, $c_0 = 0{,}20$ mol/m³ e $M = 0{,}010$ mol/(m³·s), e poi per una cellula attiva con $M = 1{,}0$.
>>> soluzione
Nel primo caso $r = \sqrt{6 \times 2{,}1\times10^{-9} \times 0{,}20/0{,}010} = \sqrt{2{,}52\times10^{-7}} = 5{,}0\times10^{-4}$ metri, cioè mezzo millimetro. Nel secondo, con un consumo cento volte maggiore, il raggio si riduce di dieci volte, a 50 micrometri.
:::

::: esercizio Il disco e la sfera [avanzato]
Confronta la superficie di un disco spesso 2 μm e largo 20 μm con quella di una sfera di uguale volume.
>>> soluzione
Il volume del disco vale $\pi \times 10^2 \times 2 = 628$ μm³; la sfera di pari volume ha raggio $r = (3 \times 628/(4\pi))^{1/3} = 5{,}31$ μm e superficie $4\pi r^2 = 355$ μm². Il disco ha superficie $2\pi r^2 + 2\pi r h = 628 + 126 = 754$ μm², cioè 2,1 volte tanto.
:::

---
id: m18
titolo: Problemi di circuiti su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dalla carica che attraversa un filo alla profondità di pelle dell'alluminio al freddo, passando per la resistenza di un cavo, la serie e il parallelo, il partitore, la batteria con resistenza interna, una rete a due generatori, il condensatore che si carica, le perdite di una linea, la deriva degli elettroni, il modello di Drude e la risonanza
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: corrente elettrica e densità di corrente; velocità di deriva; legge di Ohm e resistenza; resistività e sua dipendenza dalla temperatura; resistori in serie e in parallelo; partitore di tensione; leggi di Kirchhoff; forza elettromotrice e resistenza interna; potenza ed effetto Joule; transitori RC; circuito RLC, impedenza e risonanza; modello di Drude; frequenza di plasma e profondità di pelle
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-rq: 1+0.0039*(Tc-20)
c-dq: 11.5*sqrt(1+0.0040*(Tc-20))
---
## I dati {#dati}

I problemi usano $e = 1{,}602 \times 10^{-19}$ C, $m_e = 9{,}11 \times 10^{-31}$ kg e $\mu_0 = 4\pi \times 10^{-7}$ H/m. Il rame ha una resistività di $1{,}68 \times 10^{-8}$ Ω·m a 20 °C e un coefficiente di temperatura di 0,0039 per grado; l'alluminio ha $n \approx 1{,}8 \times 10^{29}$ elettroni liberi per metro cubo, una conducibilità di $3{,}8 \times 10^7$ S/m e un coefficiente di 0,0040 per grado. La temperatura media di {{pianeta}} è di {{Tc|0}} °C.

## Come verificare un risultato {#verifica}

Prima di fidarsi di un numero conviene sottoporlo a qualche prova. Le unità: le sezioni in millimetri quadrati vanno trasformate in metri quadrati, moltiplicando per $10^{-6}$. Le disuguaglianze: una serie vale più del suo resistore più grande, un parallelo meno del più piccolo. I nodi: le correnti trovate devono soddisfare la legge dei nodi in ogni punto, ed è un controllo che si fa in pochi secondi. L'ordine di grandezza: le velocità di deriva sono frazioni di millimetro al secondo, i tempi fra gli urti nei metalli dell'ordine di $10^{-14}$ secondi.

## Livello base {#base}

::: esercizio La carica di due minuti [base]
Un filo porta 0,50 A per due minuti. Quanta carica lo attraversa, e quanti elettroni?
>>> soluzione
$Q = 0{,}50 \cdot 120 = 60$ C, cioè $60/1{,}602 \times 10^{-19} \approx 3{,}7 \times 10^{20}$ elettroni.
:::

::: esercizio La prolunga [base]
Quanto vale la resistenza di un filo di rame lungo 25 m con una sezione di 2,5 mm², a 20 °C?
>>> soluzione
$R = 1{,}68 \times 10^{-8} \cdot 25/2{,}5 \times 10^{-6} \approx 0{,}17$ Ω.
:::

::: esercizio Due resistori [base]
Quanto valgono la serie e il parallelo di due resistori da 40 Ω e 60 Ω?
>>> soluzione
Serie: 100 Ω. Parallelo: $40 \cdot 60/100 = 24$ Ω.
:::

::: esercizio La lampada della cabina [base]
Una lampada alimentata a 24 V assorbe 0,50 A. Quale potenza assorbe e quale resistenza ha il suo filamento acceso?
>>> soluzione
$P = 12$ W; $R = 24/0{,}50 = 48$ Ω.
:::

::: esercizio Il partitore [base]
Un partitore è fatto di resistori da 3,0 kΩ e 1,0 kΩ in serie, alimentati a 12 V. Quale tensione c'è ai capi del resistore da 1,0 kΩ?
>>> soluzione
$V = 12 \cdot 1/4 = 3{,}0$ V.
:::

## Livello medio {#medio}

::: esercizio La batteria sotto carico [medio]
Una batteria con forza elettromotrice di 12 V e resistenza interna di 0,40 Ω alimenta un carico da 5,6 Ω. Quale corrente eroga, e quale tensione si misura ai morsetti?
>>> soluzione
$I = 12/6{,}0 = 2{,}0$ A; $V = 12 - 0{,}40 \cdot 2{,}0 = 11{,}2$ V.
:::

::: esercizio Due generatori [medio]
Un generatore da 9,0 V con resistenza interna di 1,0 Ω e uno da 6,0 V con resistenza interna di 2,0 Ω sono collegati in parallelo, con i poli uguali uniti, a un carico da 6,0 Ω. Trovare la tensione del carico e le tre correnti.
>>> soluzione
Con $V$ il potenziale del polo positivo: $(9 - V)/1 + (6 - V)/2 = V/6$, cioè $72 = 10V$ e $V = 7{,}2$ V. Le correnti sono 1,8 A dal primo generatore, $-0{,}6$ A dal secondo, che quindi viene caricato, e 1,2 A nel carico: $1{,}8 - 0{,}6 = 1{,}2$.
:::

::: esercizio Il cavo al freddo [medio]
Un cavo di rame ha una resistenza di 1,00 Ω a 20 °C. Quanto vale alla temperatura media del pianeta?
>>> soluzione
$R = 1{,}00\,[1 + 0{,}0039\,(T - 20)] \approx$ {{rq|2}} Ω.
:::

::: esercizio Il condensatore al novanta percento [medio]
Un condensatore da 470 µF si carica attraverso un resistore da 10 kΩ. Quanto vale la costante di tempo e dopo quanto tempo il condensatore raggiunge il 90% della tensione finale?
>>> soluzione
$\tau = 4{,}7$ s. Dalla condizione $1 - e^{-t/\tau} = 0{,}90$ si ricava $t = \tau\ln 10 \approx 10{,}8$ s.
:::

::: esercizio Raddoppiare la tensione [medio]
Una linea con resistenza di 0,20 Ω porta 50 A. Quanto perde per effetto Joule? E se la stessa potenza fosse trasportata a tensione doppia?
>>> soluzione
$RI^2 = 0{,}20 \cdot 2500 = 500$ W. A tensione doppia la corrente si dimezza, 25 A, e la perdita scende a un quarto, 125 W.
:::

## Livello avanzato {#avanzato}

::: esercizio La deriva nell'alluminio [avanzato]
Un conduttore d'alluminio da 16 mm² porta 40 A. Quale velocità di deriva hanno gli elettroni?
>>> soluzione
$v_d = I/nAe = 40/(1{,}8 \times 10^{29} \cdot 1{,}6 \times 10^{-5} \cdot 1{,}602 \times 10^{-19}) \approx 8{,}7 \times 10^{-5}$ m/s.
:::

::: esercizio Il tempo fra gli urti dell'argento [avanzato]
L'argento ha una conducibilità di $6{,}3 \times 10^7$ S/m e $5{,}86 \times 10^{28}$ elettroni liberi per metro cubo. Quanto vale, nel modello di Drude, il tempo medio fra due urti?
>>> soluzione
$\tau = m\sigma/ne^2 \approx 9{,}11 \times 10^{-31} \cdot 6{,}3 \times 10^7/(5{,}86 \times 10^{28} \cdot 2{,}57 \times 10^{-38}) \approx 3{,}8 \times 10^{-14}$ s.
:::

::: esercizio La risonanza [avanzato]
Un circuito RLC serie ha $L = 50$ mH, $C = 2{,}0$ µF e $R = 20$ Ω ed è alimentato da 10 V alternati. Trovare la frequenza di risonanza, il fattore di qualità e la corrente alla risonanza.
>>> soluzione
$\omega_0 = 1/\sqrt{LC} = 1/\sqrt{10^{-7}} \approx 3160$ rad/s, cioè circa 503 Hz. $Q = \omega_0L/R \approx 7{,}9$. Alla risonanza $Z = R$, e la corrente vale $10/20 = 0{,}50$ A.
:::

::: esercizio La pelle dell'alluminio [avanzato]
Quanto vale la profondità di pelle dell'alluminio a 50 Hz e a 20 °C? Come cambia alla temperatura media del pianeta?
>>> soluzione
$\delta = \sqrt{2/\mu_0\sigma\omega} = \sqrt{2/(4\pi \times 10^{-7} \cdot 3{,}8 \times 10^7 \cdot 314)} \approx 11{,}5$ mm. Al freddo la conducibilità cresce, e $\delta$, proporzionale a $1/\sqrt{\sigma}$, scende a circa {{dq|1}} mm.
:::

::: esercizio Il pannello e il carico [avanzato]
Un pannello solare si comporta, in una certa condizione di luce, come un generatore da 40 V con una resistenza interna di 2,5 Ω. Quale carico riceve la potenza massima, e quanto vale?
>>> soluzione
Il carico ottimale ha la stessa resistenza, 2,5 Ω; la corrente è $40/5{,}0 = 8{,}0$ A e la potenza $\mathcal{E}^2/4r = 1600/10 = 160$ W.
:::

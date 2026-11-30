---
id: m12
titolo: Il pallone di Galimberti
sottotitolo: Dati del registro conservato al campo della prima spedizione, che in una mattina serena lanciò un pallone con un misuratore di campo e ne registrò le letture salendo fino a trenta chilometri, e analisi che sommando il campo strato per strato ricava la tensione fra il suolo e l'alta atmosfera, e dal calo del campo con la quota ricava come cresce la conducibilità dell'aria
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: circuito elettrico globale; capacità e condensatori; legge di Gauss
fonti: Libro della galassia, capitolo «Legge di Gauss: gusci, pianeti e condensatori», paragrafo «Il condensatore globale: Terra e ionosfera»; i dati del registro e il nome di chi lo compilò sono di fantasia
---
## Il registro del pallone {#registro}

Al campo della prima spedizione, fra i moduli abbandonati sulla pianura erbosa, la squadra di {{colonia}} ha recuperato il registro di Renata Galimberti, la fisica dell'atmosfera della spedizione. In una mattina serena, lontano dai temporali, Galimberti aveva lanciato un pallone che portava un piccolo misuratore di campo elettrico e un radiotrasmettitore, e ne aveva registrato le letture fino a trenta chilometri di quota, dove il pallone era scoppiato. Lucía Ibarra consegna i dati a Viola Sartirana con due domande: quanto vale la tensione fra il suolo e l'alta atmosfera, e perché il campo cala salendo?

## I dati {#dati}

| Quota (km) | Campo (V/m) |
|---|---|
| 0 | 120 |
| 1 | 78 |
| 2 | 52 |
| 3 | 35 |
| 5 | 17 |
| 7 | 8,5 |
| 10 | 3,2 |
| 15 | 0,9 |
| 20 | 0,30 |
| 30 | 0,05 |

Il campo è diretto verso il basso a tutte le quote. Galimberti stimava l'incertezza delle letture in circa il cinque per cento.

## La tensione {#tensione}

La differenza di potenziale fra due punti è la somma del campo lungo il percorso, strato dopo strato: in ogni strato sottile di spessore $\Delta z$ il potenziale cambia di $E\,\Delta z$. Viola somma con il metodo dei trapezi, intervallo per intervallo. Fra il suolo e un chilometro il campo medio vale 99 volt al metro, e il potenziale sale di 99 000 volt; fra uno e due chilometri sale di 65 000; fra due e tre di 43 500; fra tre e cinque di 52 000; e così via, con contributi sempre più piccoli. La somma fino a trenta chilometri dà circa 318 000 volt. Sopra i trenta chilometri il campo è così debole che aggiunge meno dell'uno per cento.

Il metodo dei trapezi sovrastima un poco la somma, perché il campo cala con una curva convessa e le corde dei trapezi stanno sopra la curva. Viola stima la correzione con un modello più semplice: nei primi chilometri il campo dimezza ogni 1,8 chilometri circa, come un esponenziale con una lunghezza caratteristica $H$ di circa 2,6 chilometri, e la somma di un esponenziale vale $E_0 H$, cioè $120 \times 2600 \approx 310\,000$ volt. La tensione fra il suolo e l'alta atmosfera è quindi di circa trecentomila volt, un poco più dei 250 000 della Terra.

## Perché il campo cala {#cala}

Lucía chiede a Viola di spiegare la forma della curva. Nell'aria serena una corrente verticale scende dall'alta atmosfera al suolo, portata dagli ioni. In condizioni stazionarie la carica non si accumula da nessuna parte fra il suolo e la ionosfera, e la stessa corrente per metro quadrato deve attraversare ogni strato d'aria. Per la legge di Ohm in forma locale, $J = \sigma E$, dove $\sigma$ è la conducibilità dell'aria: se $J$ è lo stesso a tutte le quote, il campo è inversamente proporzionale alla conducibilità.

Al suolo la stazione di Elva misura una conducibilità di circa $1{,}5 \times 10^{-14}$ siemens al metro, e con 120 volt al metro la corrente vale circa 1,8 picoampere per metro quadrato. Viola divide la stessa corrente per il campo a ogni quota:

| Quota (km) | 0 | 5 | 10 | 20 | 30 |
|---|---|---|---|---|---|
| Conducibilità (10⁻¹⁴ S/m) | 1,5 | 11 | 56 | 600 | 3600 |

La conducibilità cresce di più di duemila volte fra il suolo e trenta chilometri. La ragione è nella produzione di ioni: vicino al suolo gli ioni sono pochi e, nell'aria densa, si muovono a fatica; salendo, i raggi cosmici producono più ioni e l'aria rarefatta li lascia muovere più liberamente.

## La carica nell'aria {#carica}

Viola nota un'ultima conseguenza, che viene dalla legge di Gauss. Se il campo cambia con la quota, fra due quote deve esserci una carica: una scatola piatta con una base a quota $z$ e una a quota $z + \Delta z$ ha un flusso $(E_{\text{basso}} - E_{\text{alto}})A$, verso il basso, e racchiude la carica che sta nell'aria fra le due basi. Fra il suolo e un chilometro il campo passa da 120 a 78 volt al metro, e la carica per metro quadrato contenuta in quel chilometro d'aria vale $\varepsilon_0 \times 42 \approx 3{,}7 \times 10^{-10}$ coulomb, positiva. L'aria vicino al suolo contiene un leggero eccesso di ioni positivi, che bilancia gran parte della carica negativa del suolo. Sommando su tutta la colonna fino a trenta chilometri, la carica positiva dell'aria è quasi uguale e opposta a quella del suolo: il condensatore del pianeta ha la sua armatura positiva distribuita nell'aria, concentrata nei primi chilometri.

## Un modello con due numeri {#modello}

Viola prova a riassumere tutti i dati con un modello semplice. Se la conducibilità cresce in modo esponenziale con la quota, raddoppiando ogni chilometro e ottocento metri circa, e la corrente resta la stessa a tutte le quote, il campo deve calare in modo esponenziale con la stessa lunghezza caratteristica, circa 2,6 chilometri. Due numeri, il campo al suolo e quella lunghezza, bastano allora a descrivere l'intera colonna: la tensione è il loro prodotto, circa trecentomila volt, e la carica positiva dell'aria si concentra nei primi due o tre chilometri, dove il campo cambia più in fretta. I dati di Galimberti oltre i dieci chilometri si discostano un poco dal modello, perché lì la conducibilità cresce più in fretta, ma contribuiscono così poco alla tensione che l'approssimazione resta buona entro qualche punto percentuale.

## I giorni di temporale {#temporale}

Il registro di Galimberti contiene anche un secondo lancio, fatto in un pomeriggio di temporale a qualche decina di chilometri di distanza. Nei primi chilometri il campo era rovesciato e intenso, migliaia di volt al metro diretti verso l'alto, sotto la base carica negativamente delle nubi; più in alto, attraversato il bordo della nube, tornava diretto verso il basso, debole come nei giorni sereni. Galimberti annotò che la somma del campo lungo la salita dava la stessa tensione dei giorni sereni, circa trecentomila volt, soltanto dopo aver superato le nubi: la ionosfera, buon conduttore, sta allo stesso potenziale su tutto il pianeta, e ogni temporale ne modifica soltanto la parte bassa, intorno a sé.

## Riassunto {#riassunto}

Il pallone di Galimberti registra un campo di bel tempo che cala da 120 V/m al suolo a 0,05 V/m a 30 km. Sommando $E\,\Delta z$ strato per strato si ottiene una tensione di circa 318 kV, che il metodo dei trapezi sovrastima un poco; un modello esponenziale con lunghezza caratteristica di circa 2,6 km dà circa 310 kV. La corrente di bel tempo è la stessa a tutte le quote, e per la legge $J = \sigma E$ il campo è inversamente proporzionale alla conducibilità, che cresce di più di duemila volte salendo fino a 30 km. Per la legge di Gauss, il calo del campo rivela una carica positiva distribuita nell'aria, concentrata nei primi chilometri, quasi uguale e opposta a quella del suolo.

## Domande di controllo {#controllo}

::: esercizio Il primo chilometro [base]
Quanto pesa il primo chilometro sulla tensione totale di circa 310 kV?
>>> soluzione
Circa 99 kV su 310, quasi un terzo.
:::

::: esercizio La conducibilità a 15 km [medio]
Con la corrente di 1,8 pA/m² e il campo di 0,9 V/m a 15 km, quanto vale la conducibilità a quella quota?
>>> soluzione
$\sigma = J/E = 1{,}8 \times 10^{-12}/0{,}9 = 2{,}0 \times 10^{-12}$ S/m, circa 130 volte quella del suolo.
:::

::: esercizio La carica fra 3 e 5 km [avanzato]
Quanta carica per metro quadrato contiene l'aria fra 3 e 5 km di quota, e quanti ioni positivi in eccesso per centimetro cubo corrisponde, se ciascuno porta la carica elementare $1{,}6 \times 10^{-19}$ C?
>>> soluzione
$\Delta q/A = \varepsilon_0(35 - 17) \approx 1{,}6 \times 10^{-10}$ C/m², distribuita su 2000 m d'altezza: $8 \times 10^{-14}$ C/m³, cioè circa $5 \times 10^{5}$ ioni in eccesso per metro cubo, mezzo ione per centimetro cubo.
:::

::: esercizio La tensione fino a 10 km [medio]
Quanta parte della tensione totale si accumula nei primi dieci chilometri, sommando i contributi dei trapezi?
>>> soluzione
$99 + 65 + 43{,}5 + 52 + 25{,}5 + 17{,}6 \approx 303$ kV su circa 318, il 95 per cento.
:::

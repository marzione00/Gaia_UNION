---
id: m12
titolo: I colori della stella
sottotitolo: Dati del registro conservato al campo della prima spedizione, che misurò con un fotometro sopra l'atmosfera la luce della stella a sei lunghezze d'onda, e analisi che dai rapporti fra i colori ne ricava la temperatura, dalla somma dei flussi la potenza che arriva al pianeta e dal confronto con la legge di Planck il raggio e il diametro apparente della stella
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: legge di Planck e quanti; temperatura, raggio e luminosità delle stelle; legge di Stefan-Boltzmann; indice di colore e classi spettrali
fonti: Libro della galassia, capitolo «Radiazione termica e luce delle stelle», paragrafi «La legge di Stefan-Boltzmann», «Temperatura, raggio e luminosità delle stelle» e «Colori e classi spettrali»; i dati del registro e il nome di chi lo compilò sono di fantasia
c-ss: flux*1361
c-dd: a*1.496e11/1e11
---
## Il registro del fotometro {#registro}

Al campo della prima spedizione, accanto ai moduli abitativi ormai coperti di brina, la squadra del borgo di {{colonia}} ha recuperato il registro di Ottavio Brambati, il fisico della spedizione. Brambati aveva montato un fotometro su piccoli razzi sonda che salivano fino a trenta chilometri di quota, sopra quasi tutta l'atmosfera del pianeta, e aveva misurato la luce della stella attraverso sei filtri stretti, scelti lontano dalle righe più intense dell'idrogeno. Le sue misure danno, per ogni filtro, la potenza che arriva su un metro quadrato per ogni nanometro di lunghezza d'onda. Maddalena Ruspoli le consegna a Samuele Vianello con una domanda: quanto è calda la stella, e quanto è grande?

## I dati {#dati}

| Lunghezza d'onda (nm) | Flusso (W/m² per nm) |
|---|---|
| 400 | 2,010 |
| 500 | 1,656 |
| 600 | 1,281 |
| 700 | 0,937 |
| 800 | 0,693 |
| 1000 | 0,389 |

Il registro stima l'incertezza di ogni misura in circa l'uno per cento.

## La forma della curva {#forma}

Samuele disegna i punti. Il flusso cala dal blu all'infrarosso, senza un massimo nell'intervallo misurato: il massimo della curva della stella cade più in là, nell'ultravioletto. La legge di Wien, che darebbe la temperatura dalla posizione del massimo, resta quindi inutilizzabile in modo diretto. Si usa invece la forma della curva, attraverso i rapporti fra i flussi, che restano indipendenti dalla distanza e dal raggio della stella e dipendono soltanto dalla sua temperatura.

## La temperatura dai rapporti {#temperatura}

Il rapporto fra il flusso a 400 e a 800 nanometri vale $2{,}010/0{,}693 \approx 2{,}90$; quello fra 500 e 800 nanometri $1{,}656/0{,}693 \approx 2{,}39$. Samuele calcola gli stessi rapporti con la legge di Planck per varie temperature:

| Temperatura (K) | 400/800 | 500/800 |
|---|---|---|
| 7000 | 2,28 | 2,11 |
| 7500 | 2,67 | 2,31 |
| 8000 | 3,06 | 2,50 |
| 8500 | 3,44 | 2,68 |

Il primo rapporto cade fra 7500 e 8000 kelvin, vicino a 7800; il secondo un poco più in basso, vicino a 7700. La media dà circa 7750 kelvin, con un'incertezza di un centinaio di kelvin dovuta all'uno per cento di incertezza dei flussi. È la temperatura di una stella di classe A7, in accordo con lo spettro.

## La potenza che arriva {#potenza}

Per sapere quanta potenza arriva in tutto al pianeta bisogna sommare il flusso su tutte le lunghezze d'onda. Le misure coprono soltanto l'intervallo fra 400 e 1000 nanometri, e la somma con il metodo dei trapezi dà circa 631 watt per metro quadrato. Con la temperatura trovata, la legge di Planck dice quale frazione dell'energia di un corpo nero a 7750 kelvin cade fra 400 e 1000 nanometri: circa il 55 per cento. La potenza totale vale quindi circa $631/0{,}55 \approx 1150$ watt per metro quadrato, in accordo entro l'uno per cento con il valore che oggi i coloni misurano con le sonde, circa {{ss|0}}.

Lo stesso risultato si ottiene in un altro modo: per un corpo nero la potenza totale per metro quadrato alla superficie è $\sigma T^4$, e quella che arriva al pianeta è ridotta del fattore $(R/d)^2$, dove $R$ è il raggio della stella e $d$ la distanza. I due modi danno lo stesso numero se il raggio è quello giusto.

## Il raggio della stella {#raggio}

Samuele ricava il fattore di diluizione $(R/d)^2$ da uno qualunque dei punti. A 600 nanometri la legge di Planck dà, per un corpo nero a 7750 kelvin, un flusso alla superficie della stella $\pi B_\lambda$ di circa $2{,}3 \times 10^{5}$ watt per metro quadrato per nanometro; al pianeta ne arrivano 1,281. Il rapporto vale circa $5{,}6 \times 10^{-6}$, e la sua radice quadrata, $R/d$, circa $2{,}36 \times 10^{-3}$. La distanza del pianeta dalla stella è di circa {{dd|2}} × 10¹¹ metri, e il raggio vale circa $1{,}2 \times 10^{9}$ metri, cioè circa 1,75 raggi solari.

Dal raggio e dalla temperatura segue anche la luminosità: $L/L_\odot = (1{,}75)^2 \times (7750/5772)^4 \approx 3{,}06 \times 3{,}25 \approx 10$. La stella è dieci volte più luminosa del Sole.

## Il diametro nel cielo {#diametro}

Il rapporto $R/d$ ha un significato visibile: è il raggio angolare della stella vista dal pianeta, in radianti. Il diametro apparente vale circa $2 \times 2{,}36 \times 10^{-3} \approx 4{,}7 \times 10^{-3}$ radianti, cioè circa 16 primi d'arco, la metà del Sole visto dalla Terra. Maddalena lo conferma con una misura diretta: durante le eclissi, la luna del pianeta impiega un tempo preciso a coprire il disco della stella, e dalla velocità con cui la luna si muove nel cielo si ricava un diametro apparente di circa 16 primi.

## Le eclissi come righello {#eclissi}

Maddalena spiega a Samuele come le eclissi misurano il diametro della stella senza bisogno di alcuna legge della radiazione. Quando la luna del pianeta passa davanti alla stella, il suo bordo copre il disco stellare un poco alla volta: dal primo contatto, in cui il bordo della luna tocca il bordo della stella, al secondo, in cui la stella scompare del tutto, passa un tempo preciso. In quel tempo il bordo della luna percorre nel cielo esattamente il diametro apparente della stella. Se la luna si sposta rispetto alla stella di un angolo noto al minuto, misurato dalle sue posizioni nelle notti precedenti, il diametro apparente è il prodotto della sua velocità angolare per la durata della fase. Brambati aveva registrato con un fotometro veloce la luce della stella durante due eclissi, e il calo graduale della luce nella fase iniziale dava un diametro di circa 16 primi d'arco. Due metodi indipendenti, uno geometrico e uno fondato sulla legge di Planck, danno lo stesso numero: è la prova più convincente che la stella si comporta quasi come un corpo nero.

## Riassunto {#riassunto}

Il registro della prima spedizione misura il flusso della stella sopra l'atmosfera a sei lunghezze d'onda fra 400 e 1000 nm. Il massimo cade nell'ultravioletto, fuori dall'intervallo, e la temperatura si ricava dai rapporti fra i flussi, confrontati con la legge di Planck: circa 7750 K, una stella A7. La somma dei flussi, corretta con la frazione dell'energia di un corpo nero che cade nell'intervallo misurato, circa il 55 per cento, dà circa 1150 W/m². Il rapporto fra il flusso misurato e quello di Planck alla superficie dà il fattore $(R/d)^2$, da cui un raggio di circa 1,75 raggi solari, una luminosità di circa dieci volte il Sole e un diametro apparente di circa 16 primi d'arco, confermato dalle eclissi.

## Domande di controllo {#controllo}

::: esercizio Il rapporto per il Sole [base]
Il rapporto fra la radianza di un corpo nero a 400 nm e a 800 nm vale circa 1,36 a 5772 K. La stella del pianeta è più blu o più rossa del Sole?
>>> soluzione
Più blu: il suo rapporto, circa 2,9, è più del doppio di quello del Sole.
:::

::: esercizio La frazione fuori dall'intervallo [medio]
Se il 55% dell'energia della stella cade fra 400 e 1000 nm, quanta potenza per metro quadrato arriva al pianeta fuori da quell'intervallo?
>>> soluzione
Circa il 45% di 1150 W/m², cioè circa 520 W/m², in gran parte nell'ultravioletto vicino e nell'infrarosso.
:::

::: esercizio Il raggio dalla potenza totale [avanzato]
Con $S = 1142$ W/m², $T = 7760$ K e $d = 5{,}17 \times 10^{11}$ m, ricava $R/d$ dalla legge di Stefan-Boltzmann e poi il raggio della stella.
>>> soluzione
$(R/d)^2 = S/(\sigma T^4) = 1142/(5{,}67 \times 10^{-8} \times 3{,}63 \times 10^{15}) \approx 5{,}55 \times 10^{-6}$, quindi $R/d \approx 2{,}36 \times 10^{-3}$ e $R \approx 1{,}22 \times 10^{9}$ m, circa 1,75 raggi solari.
:::

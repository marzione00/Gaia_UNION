---
id: m12
titolo: Il respiro del pianeta
sottotitolo: Dati del registratore di pressione recuperato in un faro abbandonato, che in tre anni del pianeta mostra un ciclo stagionale, e analisi che con la legge di Stevino e l'equazione dei gas ne ricava la massa d'anidride carbonica che ogni inverno brina sulla calotta polare, con il confronto con le misure dei lander Viking su Marte
tipo: dati
livello: applica
minuti: 35
luogo: sito:faro
concetti: distribuzione barometrica; equazione del gas ideale; pressioni parziali; gas reali
fonti: Libro della galassia, capitolo «Gas ideali», paragrafo «Teoria cinetica dei gas»; S. L. Hess, J. A. Ryan, J. E. Tillman, R. M. Henry e C. B. Leovy, «The annual cycle of pressure on Mars measured by Viking landers 1 and 2», Geophysical Research Letters 7 (1980); i dati del registratore sono di fantasia
c-hpa: pPa/100
c-sol: year*24/dayH
c-q0: pPa/100*1.04
c-q1: pPa/100*1.07
c-q2: pPa/100*1.08
c-q3: pPa/100*1.05
c-q4: pPa/100*0.99
c-q5: pPa/100*0.94
c-q6: pPa/100*0.91
c-q7: pPa/100*0.94
c-q8: pPa/100*0.99
c-q9: pPa/100*1.02
c-q10: pPa/100*0.99
c-q11: pPa/100*1.01
c-dpp: pPa*0.17
c-Ar: 4*pi*(R*1000)^2/1e14
c-Ma: pPa*4*pi*(R*1000)^2/g/1e17
c-dm: pPa*0.17*4*pi*(R*1000)^2/g/1e16
c-sg: pPa*0.17/g
c-th: pPa*0.17/g/(0.10*1600)
c-nm: pPa*0.17*4*pi*(R*1000)^2/g/0.044/1e17
c-co2p: 100*co2
---
## Il registratore del faro {#faro}

Il Pharus Neel è una torre di metallo sulla punta di un promontorio, costruita dalla prima spedizione per guidare le navette verso la costa e abbandonata quando la colonia installò i radiofari. Alla base della torre la spedizione aveva lasciato un piccolo registratore meteorologico, alimentato da un pannello solare, che ha continuato a misurare la pressione dell'aria ogni ora per anni. Mateo Iturriaga ne ha recuperato la memoria e ne ha estratto le medie giornaliere di tre anni del pianeta.

Un anno del pianeta dura {{year|0}} giorni terrestri, circa {{sol|0}} giorni locali. Mateo ha mediato i tre anni, giorno per giorno, e ha ottenuto la curva tipica di un anno. La tabella ne riporta un valore ogni quattro giorni terrestri.

| giorno dell'anno | pressione media (hPa) |
|---|---|
| 0 | {{q0|1}} |
| 4 | {{q1|1}} |
| 8 | {{q2|1}} |
| 12 | {{q3|1}} |
| 16 | {{q4|1}} |
| 20 | {{q5|1}} |
| 24 | {{q6|1}} |
| 28 | {{q7|1}} |
| 32 | {{q8|1}} |
| 36 | {{q9|1}} |
| 40 | {{q10|1}} |
| 44 | {{q11|1}} |

La pressione media dell'anno è di circa {{hpa|1}} ettopascal. La curva sale fino a un massimo verso l'ottavo giorno, scende a un minimo profondo verso il ventiquattresimo, risale e mostra un secondo minimo, più debole, verso il quarantesimo. La differenza fra il massimo e il minimo è di circa il 17 per cento della media. I tre anni sono quasi identici.

## Che cosa non può essere {#esclusioni}

Oluwaseun Adeyemi propone subito una spiegazione: d'inverno fa più freddo, e l'aria fredda preme meno. Mateo gli chiede di pensarci meglio.

La pressione al suolo, mediata su un giorno, è il peso della colonna d'aria sovrastante diviso per la sua base. Lo dice la legge di Stevino applicata a un fluido in equilibrio: in ogni punto la pressione sostiene il peso di tutto ciò che sta sopra. Se l'aria si raffredda, la colonna si contrae e diventa più densa, ma il suo peso resta lo stesso, e con esso la pressione al suolo. Il freddo cambia la distribuzione dell'aria con la quota; il peso totale resta quello.

Una variazione della pressione media al suolo che si ripete ogni anno, su tutto il pianeta, significa allora una variazione della massa dell'atmosfera. Una parte del gas deve sparire dall'aria per una parte dell'anno, e riapparire dopo.

## Dove va il gas {#calotta}

L'atmosfera del pianeta è fatta per il {{co2p|1}} per cento di anidride carbonica. Durante la lunga notte polare, alle alte latitudini dell'emisfero in cui è inverno, la temperatura del suolo scende abbastanza perché l'anidride carbonica brini direttamente dall'aria, come la brina d'acqua nelle notti terrestri. Si forma una calotta stagionale di ghiaccio d'anidride carbonica, che in primavera sublima e restituisce il gas all'atmosfera.

Il minimo profondo della curva corrisponde all'inverno dell'emisfero con la calotta più estesa; il secondo minimo, più debole, all'inverno dell'altro emisfero, dove la calotta è più piccola. Le due calotte possono differire perché i due emisferi hanno quote e terreni diversi, o perché l'orbita, se è un poco ellittica, rende gli inverni di durata diversa.

## Quanta anidride carbonica {#massa}

Mateo e Oluwaseun stimano la massa di gas coinvolta. La superficie del pianeta, con un raggio di {{R|0}} km, è $4\pi R^2 \approx {{Ar|2}} \times 10^{14}$ m². La massa di tutta l'atmosfera è il peso della colonna moltiplicato per la superficie e diviso per la gravità:

$$M_\text{atm} = \frac{pA}{g} \approx {{Ma|2}} \times 10^{17}\ \text{kg}.$$

Una variazione di pressione del 17 per cento, circa {{dpp|0}} pascal, corrisponde a una massa di $\Delta p\,A/g \approx {{dm|1}} \times 10^{16}$ kg d'anidride carbonica, circa un sesto dell'atmosfera, che ogni anno passa dall'aria alla calotta e ritorna.

Distribuita su tutto il pianeta, quella massa sarebbe di circa {{sg|0}} chilogrammi per metro quadrato. Se si concentra su una calotta che copre un decimo della superficie, con una densità del ghiaccio d'anidride carbonica di circa 1600 kg/m³, la calotta ha uno spessore medio di circa {{th|2}} metri. È lo spessore della lastra che, in primavera, i getti degli Aranei Fenter spaccano.

## Il confronto con Marte {#marte}

Un ciclo come questo fu misurato per la prima volta su Marte, dai lander Viking, alla fine degli anni Settanta. Il barometro del Viking 1 registrò una pressione che variava, nel corso dell'anno marziano, da meno di 7 a quasi 9 millibar, con due minimi e due massimi; le misure di più anni si ripetevano con una regolarità sorprendente. L'interpretazione fu la stessa: una frazione importante dell'atmosfera marziana, fino a circa il 30 per cento secondo le stime, brina ogni inverno sulle calotte polari.

Sul pianeta della colonia l'escursione è minore, circa il 17 per cento contro il 25 o il 30 di Marte. L'atmosfera è più densa e l'inclinazione dell'asse è più piccola, e probabilmente le notti polari sono meno fredde: una parte minore del gas raggiunge la temperatura di brinamento.

## Riassunto {#riassunto}

Il registratore del faro mostra che la pressione media al suolo varia ogni anno di circa il 17 per cento, con un minimo profondo, un minimo secondario e una regolarità quasi perfetta. La pressione al suolo misura il peso della colonna d'aria, e il freddo, da solo, la lascia invariata: la variazione indica che la massa dell'atmosfera cambia, perché l'anidride carbonica brina sulle calotte polari d'inverno e sublima in primavera. Con la superficie del pianeta e la gravità si stima che circa un sesto dell'atmosfera partecipi al ciclo, e che la calotta raggiunga uno spessore dell'ordine di mezzo metro. Lo stesso fenomeno fu scoperto su Marte dai lander Viking.

## Domande di controllo {#controllo}

::: esercizio La colonna che si contrae [base]
Una notte la temperatura dell'aria cala di 20 gradi in tutta la colonna sopra il faro. Che cosa accade alla pressione al suolo, se nessun gas brina?
>>> soluzione
Resta la stessa: la colonna si contrae e diventa più densa, ma il suo peso resta invariato, e la pressione al suolo è quel peso diviso per la base.
:::

::: esercizio La massa dell'atmosfera [medio]
Verifica l'ordine di grandezza della massa dell'atmosfera usando $p = {{hpa|1}}$ hPa, $R = {{R|0}}$ km e $g = {{g|2}}$ m/s².
>>> soluzione
$A = 4\pi R^2 \approx {{Ar|2}} \times 10^{14}$ m²; $M = pA/g \approx {{Ma|2}} \times 10^{17}$ kg.
:::

::: esercizio Le moli della calotta [medio]
Quante moli d'anidride carbonica brinano ogni anno sulla calotta, con la massa stimata nel modulo?
>>> soluzione
Dividendo la massa per 0,044 kg/mol: circa ${{dm|1}} \times 10^{16}/0{,}044 \approx {{nm|1}} \times 10^{17}$ moli.
:::

::: esercizio Un registratore in montagna [avanzato]
Un secondo registratore, su un altopiano più alto di un'altezza di scala, mostrerebbe la stessa escursione relativa del 17 per cento?
>>> soluzione
Sì, all'incirca. Se la massa dell'atmosfera si riduce in proporzione su tutto il pianeta, la pressione cala nella stessa proporzione a tutte le quote, perché la distribuzione barometrica dipende dalla temperatura e dalla gravità, e la sua forma resta la stessa.
:::

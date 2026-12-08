---
id: m12
titolo: La roccia durante l'eclissi
sottotitolo: Dati registrati dalla stazione del faro durante un'eclissi di quaranta minuti, con la temperatura dell'aria quasi immobile e quella della roccia che scende e risale, e analisi che ne ricava con la legge di Newton il tempo caratteristico, il coefficiente di scambio e lo spessore della roccia che partecipa allo scambio, confrontandolo con la profondità di diffusione del calore
tipo: dati
livello: applica
minuti: 35
luogo: sito:faro
concetti: raffreddamento di Newton; inerzia termica; conduzione termica; convezione; calore specifico e capacità termica
fonti: Libro della galassia, capitolo «Calore e capacità termica», paragrafi «Trasferimento di energia: conduzione, convezione e irraggiamento» e «Attività sperimentale: Raffreddamento di un liquido»; i dati della stazione sono di fantasia
c-s0: Tc+10.0
c-s1: Tc+7.79
c-s2: Tc+6.07
c-s3: Tc+4.72
c-s4: Tc+3.68
c-s5: Tc+2.87
c-s6: Tc+2.23
c-s7: Tc+1.74
c-s8: Tc+1.35
c-s9: Tc+3.27
c-s10: Tc+4.76
c-s11: Tc+5.92
c-s12: Tc+6.82
c-s13: Tc+8.07
c-s14: Tc+8.83
c-hh: 600/10
c-Ca: 60*1200
c-dd: 60*1200/(2900*840)*100
c-ka: 2/(2900*840)*1e7
c-ld: sqrt(2/(2900*840)*1200)*100
c-dg: sqrt(2/(2900*840)*dayH*3600/pi)*100
c-da: sqrt(2/(2900*840)*year*86400/pi)*100
c-dt: sqrt(2/(2900*840)*365.25*86400/pi)
---
## La stazione del faro {#faro}

Il Pharus Oramar è una torre di pietra in rovina su un promontorio di basalto nero, a un'ora di rover da {{colonia}}. Alla sua base Itzel Ramírez ha installato una piccola stazione che misura, ogni cinque minuti, la temperatura dell'aria all'ombra e quella della superficie di una lastra di basalto esposta al cielo, con un sensore incollato alla roccia. La lastra è scura, assorbe bene la luce, e a mezzogiorno è più calda dell'aria.

Il giorno dell'ultima eclissi, quando la luna più grande ha coperto la stella per quaranta minuti, poco dopo mezzogiorno, la stazione ha registrato le due temperature. Itzel ha copiato i dati per Lukas Steiner, con l'istante zero all'inizio della totalità.

| minuti | aria (°C) | roccia (°C) |
|---|---|---|
| 0 | {{Tc|1}} | {{s0|1}} |
| 5 | {{Tc|1}} | {{s1|1}} |
| 10 | {{Tc|1}} | {{s2|1}} |
| 15 | {{Tc|1}} | {{s3|1}} |
| 20 | {{Tc|1}} | {{s4|1}} |
| 25 | {{Tc|1}} | {{s5|1}} |
| 30 | {{Tc|1}} | {{s6|1}} |
| 35 | {{Tc|1}} | {{s7|1}} |
| 40 | {{Tc|1}} | {{s8|1}} |
| 45 | {{Tc|1}} | {{s9|1}} |
| 50 | {{Tc|1}} | {{s10|1}} |
| 55 | {{Tc|1}} | {{s11|1}} |
| 60 | {{Tc|1}} | {{s12|1}} |
| 70 | {{Tc|1}} | {{s13|1}} |
| 80 | {{Tc|1}} | {{s14|1}} |

La luce torna al minuto 40.

## L'aria che non si accorge {#aria}

La prima colonna è sorprendente nella sua monotonia: per tutta l'eclissi l'aria resta alla stessa temperatura, entro la risoluzione del sensore. Lukas ricorda il conto fatto alla stazione meteorologica: la colonna d'aria sopra ogni metro quadrato ha una capacità termica di centinaia di milioni di joule per kelvin, e in un'ora d'eclissi perde una frazione di grado minuscola. L'aria del pianeta è un serbatoio di calore che le eclissi sfiorano appena.

## La roccia che risponde {#roccia}

La roccia si comporta in modo diverso. All'inizio della totalità è dieci gradi sopra l'aria, perché assorbe la luce della stella e la cede all'aria per convezione. Quando la luce scompare, la sua temperatura scende verso quella dell'aria; quando torna, risale verso la differenza iniziale.

Lukas guarda la differenza fra la roccia e l'aria nei primi quaranta minuti: 10,0 gradi, poi 7,8, 6,1, 4,7, 3,7 e così via. In ogni intervallo di cinque minuti la differenza si riduce dello stesso fattore, circa 0,78. È la firma del [raffreddamento di Newton](unit:physics-19#s-6-11): la differenza di temperatura cala in modo esponenziale, $\Delta T(t) = \Delta T_0\,e^{-t/\tau}$.

Il tempo di dimezzamento si legge dalla tabella: la differenza passa da 10 a 5 gradi in circa 14 minuti. Il tempo caratteristico è $\tau = t_{1/2}/\ln 2 \approx 20$ minuti. In un grafico del logaritmo della differenza in funzione del tempo, i punti della totalità stanno su una retta con pendenza $-1/\tau$.

Dopo il ritorno della luce, la differenza risale verso dieci gradi con lo stesso tempo caratteristico. Lo stesso processo, lo scambio di calore fra la roccia e l'aria, regola sia la discesa sia la salita.

## Il coefficiente di scambio {#scambio}

Prima dell'eclissi, la roccia era in equilibrio: assorbiva la luce della stella e la cedeva all'aria. Il sensore di luce della stazione misurava, a mezzogiorno, circa 600 W/m² assorbiti dalla roccia scura. In equilibrio la potenza assorbita è uguale a quella ceduta per convezione, $h\,\Delta T$, e quindi

$$h \approx \frac{600}{10} \approx {{hh|0}}\ \text{W/(m}^2\text{K)}.$$

È lo stesso ordine di grandezza dei valori usati da Wanjiru Kamau per le tute e per le foglie: nell'aria densa del pianeta la convezione è molto efficace. In questo conto l'irraggiamento della roccia verso le nubi, quasi alla stessa temperatura, si trascura.

## Quanta roccia partecipa {#spessore}

Il tempo caratteristico del raffreddamento di Newton è il rapporto fra la capacità termica e la conduttanza dello scambio: $\tau = C/(hA)$. Per un metro quadrato di superficie, la capacità termica che si scalda e si raffredda vale

$$C \approx h\,\tau \approx 60 \times 1200 \approx {{Ca|0}}\ \text{J/(m}^2\text{K)}.$$

Il basalto ha una densità di circa 2900 kg/m³ e un calore specifico di circa 840 J/(kg·K). La capacità trovata corrisponde a uno strato di roccia spesso circa {{dd|1}} centimetri. Durante l'eclissi, quindi, soltanto i primi centimetri della lastra cambiano temperatura in modo apprezzabile.

Lukas confronta il risultato con un'altra stima. In un materiale con conducibilità $k$, il calore penetra in un tempo $t$ fino a una profondità dell'ordine di $\sqrt{\kappa t}$, dove $\kappa = k/(\rho c)$ è la diffusività termica. Per il basalto, con $k \approx 2$ W/(m·K), la diffusività vale circa {{ka|1}} × 10⁻⁷ m²/s, e in venti minuti il calore penetra per circa {{ld|1}} centimetri. Le due stime coincidono: lo strato che risponde all'eclissi è quello che il calore riesce a raggiungere per conduzione nel tempo dell'eclissi.

## Il giorno e l'anno {#cicli}

Lukas estende il ragionamento ai cicli più lunghi. Se in venti minuti il calore penetra per tre centimetri, quanto penetra in un giorno o in un anno? Per un riscaldamento che si ripete con un periodo $P$, la profondità tipica a cui arriva l'oscillazione della temperatura è $\sqrt{\kappa P/\pi}$, e sotto qualche volta quella profondità la roccia resta quasi alla temperatura media.

Il giorno del pianeta dura {{dayH|1}} ore, e l'oscillazione giornaliera penetra nel basalto per circa {{dg|0}} centimetri. L'anno dura appena {{year|1}} giorni terrestri, e l'oscillazione stagionale penetra per circa {{da|0}} centimetri. Sotto un metro di roccia la temperatura è quasi costante nel tempo, e cresce soltanto con la profondità, per il calore che sale dall'interno.

Sulla Terra, con un anno di 365 giorni, la stessa formula dà per l'oscillazione stagionale una profondità di circa {{dt|1}} metri nella roccia. È la ragione per cui le cantine scavate a qualche metro di profondità hanno quasi la stessa temperatura in estate e in inverno: lo strato di terra sopra di loro smorza le stagioni, come qui pochi centimetri di basalto smorzano un'eclissi.

## I limiti dell'analisi {#limiti}

Itzel avverte che l'analisi è semplificata. La roccia è un corpo esteso, con una temperatura che varia con la profondità: la superficie risponde più in fretta degli strati profondi, e un modello più preciso tratterebbe la conduzione dentro la lastra. Il coefficiente di scambio cambia con il vento, che durante un'eclissi può calare. Le nubi, infine, irraggiano verso la roccia, e la loro temperatura non è nota con precisione. Con queste cautele, i dati raccontano bene una storia semplice: l'aria densa non si accorge dell'eclissi, la roccia sì, e la sua risposta segue la legge di Newton.

## Riassunto {#riassunto}

Durante un'eclissi di quaranta minuti l'aria del pianeta resta alla stessa temperatura, grazie all'enorme capacità termica della colonna atmosferica. La superficie di una roccia scura, invece, si raffredda verso la temperatura dell'aria con un andamento esponenziale, e risale con lo stesso tempo caratteristico quando la luce torna: è il raffreddamento di Newton, con un tempo caratteristico di circa venti minuti. Dalla differenza di temperatura a mezzogiorno si ricava un coefficiente di scambio di circa 60 W/(m²·K). Dal tempo caratteristico si ricava la capacità termica dello strato che partecipa, pochi centimetri di roccia, in accordo con la profondità di diffusione del calore.

## Domande di controllo {#controllo}

::: esercizio Il fattore costante [base]
Verifica che il rapporto fra due differenze di temperatura successive, nella totalità, è circa costante. Usa i minuti 0, 5 e 10.
>>> soluzione
$7{,}79/10{,}0 \approx 0{,}78$ e $6{,}07/7{,}79 \approx 0{,}78$: il rapporto è costante, come in un decadimento esponenziale.
:::

::: esercizio Il tempo caratteristico [medio]
Ricava il tempo caratteristico dal rapporto fra le differenze al minuto 0 e al minuto 40.
>>> soluzione
$\Delta T_{40}/\Delta T_0 = 1{,}35/10{,}0 = e^{-40/\tau}$, da cui $\tau = 40/\ln(7{,}4) \approx 20$ minuti.
:::

::: esercizio Una lastra di metallo [avanzato]
Al posto del basalto, la stazione misura una lastra d'acciaio spessa un centimetro, isolata sotto, con $\rho c \approx 3{,}7 \times 10^6$ J/(m³·K). Con lo stesso coefficiente di scambio, quale tempo caratteristico ci si aspetta?
>>> soluzione
La lastra sottile è tutta alla stessa temperatura: $C = 3{,}7 \times 10^6 \times 0{,}01 = 37\,000$ J/(m²·K), e $\tau = C/h \approx 620$ s, circa dieci minuti.
:::

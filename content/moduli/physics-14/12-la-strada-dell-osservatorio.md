---
id: m12
titolo: La strada dell'osservatorio
sottotitolo: Le letture di barometro e termometro prese lungo la strada che sale alle rovine dell'osservatorio, analizzate per ricavare l'altezza di scala dell'atmosfera, la massa molare dell'aria e, da questa, la frazione di anidride carbonica che la rende irrespirabile
tipo: dati
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: pressione atmosferica; manometri e barometri; legge di Stevino; pressione assoluta e relativa
fonti: Libro della galassia, capitolo «Fluidi e pressione», paragrafo «Manometri e barometri»; le misure sono di fantasia, costruite per l'esercizio a partire dai dati del pianeta
c-co2p: 100*co2
c-d1: 1000*pBar-1000*pBar*(1-0.0065*300/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-d5: 1000*pBar*(1-0.0065*1200/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))-1000*pBar*(1-0.0065*1500/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-p0: 1000*pBar
c-p3: 1000*pBar*(1-0.0065*300/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-p6: 1000*pBar*(1-0.0065*600/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-p9: 1000*pBar*(1-0.0065*900/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-p12: 1000*pBar*(1-0.0065*1200/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-p15: 1000*pBar*(1-0.0065*1500/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))
c-t0: T-273.15
c-t3: T-273.15-0.0065*300
c-t6: T-273.15-0.0065*600
c-t9: T-273.15-0.0065*900
c-t12: T-273.15-0.0065*1200
c-t15: T-273.15-0.0065*1500
c-lr: ln((1-0.0065*1500/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065)))
c-hh: -1500/ln((1-0.0065*1500/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065)))
c-tm: T-0.0065*750
c-mm: 8.314*(T-0.0065*750)/(g*(-1500/ln((1-0.0065*1500/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065)))))*1000
c-xx: 100*(8.314*(T-0.0065*750)/(g*(-1500/ln((1-0.0065*1500/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065)))))*1000-28)/16
c-dz: 8.314*(T-0.0065*150)/((co2*0.044+(1-co2)*0.028)*g)*ln(1000*pBar/(1000*pBar*(1-0.0065*300/T)^(g*(co2*0.044+(1-co2)*0.028)/(8.314*0.0065))))
---
## La strada {#strada}

L'osservatorio fu costruito dalla prima spedizione in cima a una montagna a nord di {{colonia}}, a millecinquecento metri sopra il livello del mare, dove l'aria più sottile e più secca rendeva le immagini del cielo più nitide. Fu abbandonato quando la colonia si trasferì sulla costa, e oggi della cupola restano gli archi di sostegno e il basamento del telescopio. La strada che vi sale, tutta tornanti, è ancora percorribile con un rover.

Jonah Petrakis la percorre in un mattino senza vento con la meteorologa della stazione, che porta un barometro elettronico di precisione e un termometro. Ogni trecento metri di dislivello, misurati con il ricevitore di navigazione, si fermano, aspettano qualche minuto che gli strumenti si stabilizzino e annotano le letture. La domanda della giornata è la stessa che si era posto Pascal, con un'ambizione in più: dalla pressione che cala salendo, si può capire di che cosa è fatta l'aria?

## La tabella {#tabella}

| quota (m) | pressione (hPa) | temperatura (°C) |
|---:|---:|---:|
| 0 | {{p0|1}} | {{t0|1}} |
| 300 | {{p3|1}} | {{t3|1}} |
| 600 | {{p6|1}} | {{t6|1}} |
| 900 | {{p9|1}} | {{t9|1}} |
| 1200 | {{p12|1}} | {{t12|1}} |
| 1500 | {{p15|1}} | {{t15|1}} |

## La prima lettura {#prima}

La pressione cala salendo, come previsto, e cala sempre meno: fra 0 e 300 metri perde circa {{d1|1}} ettopascal, fra 1200 e 1500 circa {{d5|1}}. La diminuzione rallenta perché l'aria in alto è meno densa, e ogni tratto di trecento metri contiene meno aria del tratto sottostante. La temperatura cala anch'essa, di circa due gradi ogni trecento metri, come accade di solito nella parte bassa di un'atmosfera.

Per un primo controllo, Jonah applica la legge di Stevino al primo tratto. Una differenza di pressione di circa {{d1|1}} ettopascal su 300 metri, divisa per $g$ e per il dislivello, dà una densità media dell'aria di circa 1,7 kg/m³, quasi una volta e mezza quella dell'aria terrestre al livello del mare.

## Il grafico logaritmico {#logaritmo}

Per un'atmosfera a temperatura costante, la pressione diminuisce in modo esponenziale, $p = p_0 e^{-z/H}$. Prendendo il logaritmo, la relazione diventa lineare: $\ln(p/p_0) = -z/H$. Jonah riporta in un grafico il logaritmo del rapporto fra ogni pressione e quella al livello del mare, in funzione della quota. I sei punti stanno quasi su una retta, che passa per l'origine. A 1500 metri il logaritmo vale circa {{lr|3}}, e la pendenza della retta dà un'altezza di scala

$$H = -\frac{z}{\ln(p/p_0)} \approx {{hh|0}}\ \text{m}.$$

I punti si scostano dalla retta di pochissimo, perché la temperatura non è costante; per tenerne conto, Jonah usa nei conti successivi la temperatura media del tratto, circa {{tm|0}} kelvin.

## Di che cosa è fatta l'aria {#composizione}

L'altezza di scala dipende dalla massa molare dell'aria, $H = RT/(Mg)$. Rovesciando la formula, con $R = 8{,}314$ J/(mol K), la temperatura media e la gravità del pianeta, Jonah ottiene

$$M = \frac{RT}{gH} \approx {{mm|1}}\ \text{g/mol}.$$

L'aria terrestre, fatta di azoto e di ossigeno, ha una massa molare di circa 29 grammi per mole. L'aria del pianeta è molto più pesante. Se si suppone che sia una miscela di azoto, 28 grammi per mole, e di anidride carbonica, 44 grammi per mole, la frazione molare $x$ di anidride carbonica si ricava da

$$M = 44\,x + 28\,(1-x) \quad\Rightarrow\quad x = \frac{M - 28}{16} \approx {{xx|0}}\ \%.$$

Le analisi chimiche dell'aria, eseguite dalla stazione, danno circa il {{co2p|0}} per cento: con un barometro, un termometro e una strada in salita, Jonah ha misurato la composizione dell'atmosfera con un errore di pochi punti percentuali. L'aria è irrespirabile, e i coloni che salgono all'osservatorio portano il respiratore, come in pianura.

## Le fonti d'errore {#errori}

La meteorologa fa notare a Jonah i limiti del metodo. Il barometro misura la pressione con un'incertezza di qualche decimo di ettopascal, piccola rispetto alle differenze misurate. Più delicata è la quota: un errore di dieci metri sulla quota della cima cambia l'altezza di scala di quasi l'uno per cento, e la massa molare di altrettanto. La temperatura conta molto: se Jonah avesse usato la temperatura del livello del mare invece di quella media, avrebbe sovrastimato la massa molare di quasi il due per cento. Il vento, infine, produce differenze di pressione dinamiche, e per questo le misure vanno prese in una giornata calma, come quella scelta.

Il metodo ha anche un limite di principio: la massa molare media non distingue fra miscele diverse con la stessa media. Un'aria fatta di ossigeno, 32 grammi per mole, e di un gas più pesante darebbe lo stesso risultato con proporzioni diverse. Per sapere quali gas compongono l'aria servono le analisi chimiche; il barometro dice soltanto quanto pesa, in media, una mole.

## Domande di controllo {#controllo}

::: esercizio Il primo tratto [base]
Con la legge di Stevino, ricava la densità media dell'aria fra 0 e 300 metri dai dati della tabella.
>>> soluzione
$\rho = \Delta p/(g\,\Delta z) = ({{p0|1}} - {{p3|1}}) \times 100/({{g|2}} \times 300)$, circa 1,7 kg/m³.
:::

::: esercizio La quota dal barometro [medio]
Un escursionista legge sul barometro {{p3|1}} ettopascal, mentre la stazione al livello del mare segna {{p0|1}}. A che quota si trova, con un'altezza di scala calcolata alla temperatura del primo tratto?
>>> soluzione
$z = H \ln(p_0/p)$, con $H = RT/(Mg)$ e la temperatura media del primo tratto: circa {{dz|0}} metri.
:::

---
id: m02
titolo: L'energia che cambia stato
sottotitolo: Capitolo di campo alla stazione meteorologica vicina ai geyser, sui cambiamenti di fase e sul calore latente, sulla curva di riscaldamento dell'acqua a venti bar, sul vapore che esplode dalle bocche dei geyser e sull'enorme inerzia termica di un'atmosfera densa, che lascia l'aria quasi immutata durante un'eclissi
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: calore latente e cambiamenti di fase; curve di riscaldamento; inerzia termica; calore specifico e capacità termica; calorimetria e bilancio energetico
fonti: Libro della galassia, capitolo «Calore e capacità termica», paragrafo «Capacità termica, calore specifico e cambiamenti di fase»
c-tb: round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10
c-qi: 2100*10/1000
c-qw: 4300*round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10/1000
c-qt: (2100*10+334000+4300*round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10+1890000+2000*10)/1e6
c-fv: 1890000/(2100*10+334000+4300*round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10+1890000+2000*10)*100
c-fl: 4800*(260-round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10)/1890000*100
c-fe: 4250*(125-100)/2257000*100
c-Cat: pPa/g*1040/1e8
c-Cea: 101325/9.81*1005/1e7
c-rat: (pPa/g*1040)/(101325/9.81*1005)
c-hw: pPa/g*1040/4.18e6
c-dTe: 750*3600/(pPa/g*1040)*1000
c-dTt: 750*3600/(101325/9.81*1005)
c-qj: 0.3*4000*(Tc-30)/1000
c-mi: 0.3*4000*(Tc-30)/(2100*10+334000+4180*30)*1000
c-nc: round(0.3*4000*(Tc-30)/(2100*10+334000+4180*30)*1000/20)
---
## Il fischio dei geyser {#geyser}

La Stazione meteorologica Pamar è un modulo rotondo su un costone di basalto, a poche centinaia di metri dal campo di geyser che i coloni chiamano la Caldaia. Itzel Ramírez vi lavora quasi ogni giorno: misura la temperatura dell'acqua delle sorgenti, la portata dei geyser e la composizione del vapore. Lukas Steiner la accompagna per la prima volta, e assiste a un'eruzione. Prima si sente un gorgoglio, poi un getto d'acqua e vapore sale per decine di metri con un fischio continuo, e dopo qualche minuto tutto si placa.

Lukas chiede da dove venga tanta energia. Itzel risponde che viene dalla roccia calda, e che il geyser è una macchina che trasforma in vapore, all'improvviso, l'acqua scaldata lentamente in profondità. Per capirla bisogna studiare i cambiamenti di fase.

## Il calore che non scalda {#latente}

Quando una sostanza cambia stato, passando da solido a liquido o da liquido a vapore, assorbe calore senza cambiare temperatura. Un cubetto di ghiaccio che fonde in un bicchiere resta a zero gradi finché non è fuso del tutto, anche se riceve calore dall'acqua intorno. L'energia ricevuta serve a rompere i legami che tengono le molecole ordinate nel cristallo, e viene restituita quando il liquido ricongela.

Il calore necessario per cambiare stato è proporzionale alla massa:

$$Q = m\,L,$$

dove $L$ è il [calore latente](unit:physics-19#s-6-4) della trasformazione. Per fondere il ghiaccio servono circa 334 kJ per chilogrammo. Per far evaporare l'acqua alla pressione atmosferica terrestre, a 100 °C, ne servono circa 2257: quasi sette volte di più, perché nel vapore le molecole si separano del tutto e si allontanano molto.

Il calore latente di vaporizzazione dipende dalla temperatura a cui avviene l'ebollizione, e quindi dalla pressione. A {{pBar|1}} bar l'acqua bolle a circa {{tb|0}} °C, e il suo calore latente scende a circa 1890 kJ/kg. Salendo ancora con la pressione, il calore latente continua a diminuire, fino ad annullarsi al punto critico dell'acqua, a 374 °C e 221 bar, dove il liquido e il vapore diventano la stessa cosa.

## La curva di riscaldamento a venti bar {#curva}

Lukas immagina un esperimento: prendere un chilo di ghiaccio dal congelatore della cucina, a −10 °C, e scaldarlo a potenza costante in un recipiente chiuso alla pressione della colonia, fino a trasformarlo tutto in vapore a 220 °C. La curva della temperatura in funzione del calore fornito ha cinque tratti.

Il primo è inclinato: il ghiaccio si scalda da −10 a 0 °C, con un calore specifico di circa 2100 J/(kg·K), e assorbe circa {{qi|0}} kJ. Il secondo è orizzontale: il ghiaccio fonde a 0 °C e assorbe 334 kJ. Il terzo è di nuovo inclinato e molto lungo: l'acqua si scalda da 0 a circa {{tb|0}} °C, assorbendo circa {{qw|0}} kJ. Il quarto è orizzontale: l'acqua bolle e assorbe circa 1890 kJ. L'ultimo tratto, il vapore che si scalda di qualche grado, è breve.

In tutto servono circa {{qt|2}} MJ, e la sola vaporizzazione ne richiede il {{fv|0}} per cento. Sulla curva i tratti orizzontali segnano i cambiamenti di fase; la loro lunghezza misura il calore latente. Lukas osserva che a venti bar il tratto dell'acqua liquida è molto più lungo che sulla Terra, perché l'acqua resta liquida fino a una temperatura molto più alta, e il tratto dell'ebollizione un poco più corto.

## Come funziona un geyser {#caldaia}

Sotto la Caldaia l'acqua scende per fratture nella roccia fino a qualche centinaio di metri di profondità, dove la roccia è molto calda. Laggiù l'acqua sostiene il peso della colonna sovrastante, e la sua pressione è molto più alta di quella in superficie: può scaldarsi ben oltre i {{tb|0}} gradi senza bollire. Itzel ha misurato, in un pozzo di prova, acqua a circa 260 °C.

Quando un po' d'acqua si trasforma in vapore e spinge fuori una parte della colonna, la pressione sull'acqua profonda cala di colpo. L'acqua si trova surriscaldata, cioè più calda della sua temperatura di ebollizione alla nuova pressione, e una parte di essa vaporizza all'istante. Il calore necessario viene dall'acqua stessa, che si raffredda fino alla temperatura di ebollizione: un bilancio di calorimetria con un cambiamento di fase.

Se l'acqua a 260 °C arriva in superficie, dove bolle a circa {{tb|0}} °C, la frazione che vaporizza è

$$f = \frac{c\,(T - T_b)}{L} \approx \frac{4800 \times (260 - {{tb|0}})}{1\,890\,000} \approx {{fl|0}}\ \%.$$

Il vapore occupa un volume molto maggiore del liquido, e spinge fuori tutto il resto con violenza. Sulla Terra un geyser tipico lavora con acqua profonda che supera di qualche decina di gradi i cento; per un'acqua a 125 °C che arriva in superficie a 100, la frazione è di appena il {{fe|1}} per cento. I geyser del pianeta, più caldi, liberano frazioni di vapore più grandi.

## I cubetti di Arjun {#cubetti}

Il calore latente rende il ghiaccio un refrigerante prezioso, e Arjun Pillai lo sa bene. In una colonia dove l'acqua del serbatoio esce a {{Tc|0}} gradi, una bevanda fresca è un lusso che costa energia, e Arjun calcola con cura quanti cubetti servono.

Per raffreddare un bicchiere di succo, 300 grammi con un calore specifico di circa 4000 J/(kg·K), da {{Tc|0}} a 30 °C, bisogna sottrargli circa {{qj|1}} kJ. Ogni chilogrammo di ghiaccio preso dal congelatore a −10 °C assorbe calore in tre tappe: circa 21 kJ per scaldarsi fino a zero, 334 kJ per fondere e circa 125 kJ perché l'acqua di fusione salga fino a 30 °C, in tutto circa 480 kJ. Bastano quindi circa {{mi|0}} grammi di ghiaccio, {{nc|0}} cubetti da venti grammi. Più di due terzi del lavoro li fa la fusione.

Lo stesso succo raffreddato con acqua fredda a 5 °C, senza cambiamento di fase, richiederebbe una massa d'acqua molto maggiore, e il bicchiere traboccherebbe. Il ghiaccio rinfresca bene perché nasconde, nella sua fusione, una grande quantità di energia. Il rovescio della medaglia si legge sui contatori di Wanjiru Kamau: per produrre quel ghiaccio il congelatore della cucina deve togliere all'acqua la stessa energia, e cederla all'aria calda di fuori, ed è la macchina che consuma di più in tutta la cucina.

## L'inerzia di un'atmosfera densa {#inerzia}

Tornati nella stazione, Itzel mostra a Lukas la curva della temperatura dell'aria durante l'ultima eclissi, quando una delle due lune ha coperto la stella per quasi un'ora. La curva è quasi piatta. Lukas si aspettava un calo di qualche grado, come in un giorno nuvoloso sulla Terra.

La spiegazione è l'[inerzia termica](unit:physics-19#s-6-4) dell'atmosfera, cioè la sua capacità termica. Su ogni metro quadrato di suolo grava una colonna d'aria la cui massa è il rapporto fra la pressione e la gravità. La capacità termica di quella colonna vale

$$C = \frac{p}{g}\,c_P \approx {{Cat|2}} \times 10^{8}\ \text{J/(m}^2\text{K)},$$

circa {{rat|0}} volte quella della colonna d'aria terrestre, che è di circa {{Cea|2}} × 10⁷ J/(m²·K). È la stessa capacità termica di uno strato d'acqua profondo circa {{hw|0}} metri.

Se durante l'eclissi la colonna perde, per un'ora, i circa 750 watt per metro quadrato che riceve in media dalla stella, la sua temperatura media cala di appena {{dTe|0}} millesimi di grado. Sulla Terra, con la stessa perdita, la colonna d'aria si raffredderebbe di circa {{dTt|2}} gradi, e lo strato vicino al suolo molto di più. Su questo pianeta l'aria è un serbatoio di calore enorme, e le notti e le eclissi cambiano poco la sua temperatura. A raffreddarsi davvero durante l'eclissi è soltanto la superficie delle rocce esposte, come mostra un altro modulo.

## Riassunto {#riassunto}

Durante un cambiamento di fase una sostanza assorbe o cede calore senza cambiare temperatura; il calore vale $Q = mL$, con $L$ calore latente. Fondere il ghiaccio richiede 334 kJ/kg, vaporizzare l'acqua circa 2257 kJ/kg a 100 °C e meno a temperature più alte, fino a zero al punto critico. Sulla curva di riscaldamento i tratti orizzontali segnano i cambiamenti di fase; a venti bar l'acqua resta liquida fino a circa {{tb|0}} °C. Nei geyser l'acqua surriscaldata in profondità vaporizza in parte quando la pressione cala, e il bilancio di calorimetria dice quanta. Un'atmosfera densa ha una capacità termica enorme, e le eclissi e le notti ne cambiano appena la temperatura.

## Domande di controllo {#controllo}

::: esercizio Il ghiaccio nel bicchiere [base]
Quanto calore serve per fondere 50 grammi di ghiaccio a 0 °C?
>>> soluzione
$Q = mL = 0{,}050 \times 334\,000 \approx 16{,}7$ kJ.
:::

::: esercizio Il vapore che scotta [medio]
Perché una scottatura col vapore a 100 °C è più grave di una con acqua a 100 °C?
>>> soluzione
Il vapore che condensa sulla pelle le cede il suo calore latente, circa 2257 kJ/kg, oltre al calore del raffreddamento; l'acqua alla stessa temperatura cede soltanto quest'ultimo.
:::

::: esercizio La frazione di vapore [medio]
In un geyser terrestre l'acqua profonda è a 130 °C e in superficie bolle a 100 °C. Con $c = 4250$ J/(kg·K) e $L = 2257$ kJ/kg, quale frazione vaporizza?
>>> soluzione
$f = 4250 \times 30/2\,257\,000 \approx 0{,}056$, poco meno del 6 per cento.
:::

::: esercizio L'acqua equivalente [avanzato]
Mostra che uno strato d'acqua profondo 2,5 metri ha all'incirca la stessa capacità termica per metro quadrato della colonna d'aria terrestre.
>>> soluzione
$2{,}5 \times 1000 \times 4180 \approx 1{,}05 \times 10^7$ J/(m²·K), vicino a $p\,c_P/g \approx {{Cea|2}} \times 10^7$ J/(m²·K).
:::

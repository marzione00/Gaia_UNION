---
id: m18
titolo: Problemi di calore su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dall'acqua del serbatoio scaldata in cucina al ghiaccio che fonde nel succo, passando per le pareti di micelio, l'irraggiamento delle tute, il raffreddamento di una tazza, la legge di Dulong e Petit, il modello di Einstein, il cubo di Debye, il vapore dei geyser e il serbatoio d'emergenza
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: calore specifico e capacità termica; capacità molari a volume e a pressione costanti; calorimetria e bilancio energetico; calore latente e cambiamenti di fase; inerzia termica; legge di Dulong-Petit; modello di Einstein; modello di Debye e fononi; conduzione termica; irraggiamento termico; raffreddamento di Newton
fonti: Libro della galassia, capitolo «Calore e capacità termica», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-tb: round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10
c-p1: 2*4180*(Tc-30)/1000
c-p3: 0.05*10*(Tc-30)/0.2
c-p4: 5.67e-8*T^4
c-p5: (Tc+2*30)/3
c-p7a: 0.5*4180*Tc/1000
c-p7t: (0.5*4180*Tc-0.1*334000)/(0.6*4180)
c-p9: 0.05*5.67e-8*2*(T^4-308^4)
c-p10: 3*8.314/0.027
c-p11: (500/T)^2*exp(500/T)/(exp(500/T)-1)^2*100
c-p12: 12*pi^4/5*8.314*(10/645)^3*1000
c-p13: 4700*(240-round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10)/1890000*100
c-p15a: 2898/1450
c-p15b: 2898/T
---
## I dati {#dati}

I problemi usano i dati del pianeta: aria a {{pBar|1}} bar e {{Tc|0}} °C, cioè {{T|0}} K, con l'acqua che bolle a circa {{tb|0}} °C. Nei moduli la temperatura è di 30 °C. Dove non è detto altrimenti, si usano per l'acqua $c = 4180$ J/(kg·K), per il ghiaccio $L_f = 334$ kJ/kg, e $\sigma = 5{,}67 \times 10^{-8}$ W/(m²·K⁴).

## Come verificare un risultato {#verifica}

Prima di consegnare un risultato conviene fare tre verifiche. Il segno: in una miscela senza cambiamenti di fase la temperatura finale cade fra quelle iniziali. Le fasi: prima di scrivere un bilancio con il ghiaccio, si controlla se il calore disponibile basta a fonderlo tutto. Le temperature dell'irraggiamento: nella legge di Stefan e Boltzmann la temperatura va sempre in kelvin, e alla quarta potenza.

## Livello base {#base}

::: esercizio L'acqua del serbatoio [base]
Quanto calore bisogna sottrarre a 2 litri d'acqua del serbatoio esterno per portarli da {{Tc|0}} a 30 °C?
>>> soluzione
$Q = mc\Delta T = 2 \times 4180 \times ({{Tc|0}} - 30) \approx {{p1|0}}$ kJ.
:::

::: esercizio Il ghiaccio della cucina [base]
Quanto calore serve per fondere 200 grammi di ghiaccio a 0 °C?
>>> soluzione
$Q = mL_f = 0{,}200 \times 334 = 66{,}8$ kJ.
:::

::: esercizio La parete di micelio [base]
Una parete di micelio di 10 m², spessa 20 cm, con $k = 0{,}05$ W/(m·K), separa i 30 °C di un modulo dall'aria esterna. Quale potenza la attraversa?
>>> soluzione
$\dot{Q} = kA\Delta T/L = 0{,}05 \times 10 \times ({{Tc|0}} - 30)/0{,}2 \approx {{p3|0}}$ W.
:::

::: esercizio Un metro quadrato di roccia [base]
Quale potenza irraggia un metro quadrato di roccia nera, assimilabile a un corpo nero, alla temperatura dell'aria del pianeta?
>>> soluzione
$P = \sigma T^4 \approx {{p4|0}}$ W.
:::

::: esercizio La miscela d'acqua [base]
Si mescolano 1 kg d'acqua a {{Tc|0}} °C e 2 kg d'acqua a 30 °C. Quale temperatura raggiungono?
>>> soluzione
$T_f = ({{Tc|0}} + 2 \times 30)/3 \approx {{p5|0}}$ °C.
:::

## Livello medio {#medio}

::: esercizio Elio a volume e a pressione costanti [medio]
Quanto calore serve per scaldare di 50 K una mole d'elio a volume costante? E a pressione costante?
>>> soluzione
A volume costante $\tfrac{3}{2}R \times 50 \approx 624$ J; a pressione costante $\tfrac{5}{2}R \times 50 \approx 1039$ J. La differenza, $R \times 50 \approx 416$ J, è il lavoro di espansione.
:::

::: esercizio Il ghiaccio nell'acqua calda [medio]
In un thermos ideale si mettono 0,5 kg d'acqua a {{Tc|0}} °C e 0,1 kg di ghiaccio a 0 °C. Il ghiaccio fonde tutto? Quale temperatura finale si raggiunge?
>>> soluzione
Raffreddandosi fino a 0 °C, l'acqua cederebbe circa {{p7a|0}} kJ, più dei 33,4 kJ necessari a fondere il ghiaccio: fonde tutto. Dal bilancio $0{,}5\,c\,({{Tc|0}} - T) = 0{,}1 L_f + 0{,}1\,c\,T$ si ottiene $T \approx {{p7t|0}}$ °C.
:::

::: esercizio La tazza che si raffredda [medio]
Una tazza con 250 g d'acqua ha una conduttanza di scambio con l'aria $hA = 0{,}5$ W/K. Quanto vale il tempo caratteristico? In quanto tempo l'acqua passa da 90 a 50 °C in una stanza a 30 °C?
>>> soluzione
$\tau = mc/(hA) = 0{,}25 \times 4180/0{,}5 \approx 2090$ s, circa 35 minuti. La differenza passa da 60 a 20 gradi, un fattore 3: $t = \tau\ln 3 \approx 2300$ s, circa 38 minuti.
:::

::: esercizio La tuta argentata [medio]
Una tuta di 2 m², con la superficie a 35 °C e un'emissività di 0,05, è circondata da pareti alla temperatura dell'aria del pianeta. Quale potenza netta riceve per irraggiamento?
>>> soluzione
$P = \varepsilon\sigma A(T_a^4 - T^4) \approx {{p9|0}}$ W.
:::

::: esercizio L'alluminio di Dulong e Petit [medio]
Con una massa molare di 27 g/mol, quale calore specifico prevede la legge di Dulong e Petit per l'alluminio? Il valore misurato è di circa 900 J/(kg·K).
>>> soluzione
$3R/0{,}027 \approx {{p10|0}}$ J/(kg·K), circa il 3 per cento sopra il valore misurato.
:::

## Livello avanzato {#avanzato}

::: esercizio Il solido di Einstein [avanzato]
Un solido ha una temperatura di Einstein di 500 K. Quale frazione del valore di Dulong e Petit raggiunge la sua capacità molare alla temperatura del pianeta?
>>> soluzione
Con $x = 500/{{T|0}}$, la frazione $x^2e^x/(e^x - 1)^2$ vale circa il {{p11|0}} per cento.
:::

::: esercizio Il silicio a 10 K [avanzato]
Il silicio ha una temperatura di Debye di circa 645 K. Stima con la legge del cubo la sua capacità molare a 10 K.
>>> soluzione
$C_m \approx \tfrac{12\pi^4}{5}R\,(10/645)^3 \approx {{p12|1}}$ mJ/(mol·K), migliaia di volte meno di $3R$.
:::

::: esercizio Il vapore del pozzo [avanzato]
L'acqua di un pozzo a 240 °C risale e si porta alla pressione della superficie, dove bolle a circa {{tb|0}} °C. Con $c \approx 4700$ J/(kg·K) e $L \approx 1890$ kJ/kg, quale frazione vaporizza?
>>> soluzione
$f = c\,(240 - {{tb|0}})/L \approx {{p13|1}}$ per cento.
:::

::: esercizio La riserva d'emergenza [avanzato]
La colonia ha un serbatoio d'emergenza di 50 m³ d'acqua a 30 °C, in cui può scaricare il calore dei moduli se le pompe di calore si fermano. Con un carico di 30 kW, di quanti gradi si scalda il serbatoio in un'ora?
>>> soluzione
$\Delta T = Pt/(mc) = 30\,000 \times 3600/(50\,000 \times 4180) \approx 0{,}52$ gradi l'ora: in un giorno, circa dodici gradi.
:::

::: esercizio Tre massimi di Wien [avanzato]
Calcola la lunghezza d'onda del massimo d'emissione della lava a 1450 K, delle rocce del pianeta e della pelle umana a 307 K. Quale dei tre massimi cade più vicino al visibile?
>>> soluzione
Lava $\approx {{p15a|1}}$ µm, rocce $\approx {{p15b|1}}$ µm, pelle $\approx 9{,}4$ µm. Il massimo della lava è il più vicino al visibile, che finisce intorno a 0,75 µm.
:::

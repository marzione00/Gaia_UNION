---
id: m19
titolo: Sintesi delle soluzioni
sottotitolo: Le misure della concentrazione, le formule per passare dall'una all'altra, la preparazione e la diluizione, la solubilità dei solidi e dei gas, con i collegamenti fra i moduli di {{pianeta}}, dall'infermeria alla salamoia della sonda, e gli errori che ritornano più spesso
tipo: sintesi
livello: base
minuti: 25
luogo: minore:affioramento, minore:cippo
concetti: soluzioni, soluti e solventi; elettroliti forti, deboli e non elettroliti; molarità; preparazione di una soluzione; diluizione; reazioni in soluzione e stechiometria; percentuali in massa e in volume; parti per milione e per miliardo; frazione molare e molalità; solubilità e soluzioni sature; curve di solubilità e temperatura; solubilità dei gas e legge di Henry
fonti: R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, capitoli 4 e 13; D. C. Harris, Quantitative Chemical Analysis, 9ª edizione, Freeman, 2015, capitoli 1 e 2; Libro della galassia, capitolo «Soluzioni e concentrazione», sintesi
---
## Che cosa riunisce {#riunisce}

I moduli di {{pianeta}} hanno seguito le soluzioni dall'infermeria di {{colonia}} alla stazione di misura, dalle serre idroponiche alla salamoia di una sonda di perforazione, dallo scambiatore incrostato della miniera ai cristalli giganti di gesso, dall'iridio di un cratere al fusto d'acido di un relitto. Qui sono raccolti in poco spazio le misure, le formule, i numeri e gli sbagli più frequenti, da rileggere prima dei problemi.

## Le misure della concentrazione {#misure}

| Misura | Definizione | Unità | Dove si usa nei moduli |
|---|---|---|---|
| molarità | moli di soluto per litro di soluzione | mol/L, M | laboratorio, titolazioni |
| percentuale in massa | grammi di soluto in 100 g di soluzione | % | acido concentrato, antigelo |
| percentuale massa su volume | grammi di soluto in 100 mL di soluzione | % | soluzione fisiologica |
| percentuale in volume | mL di soluto in 100 mL di soluzione | % | alcol |
| parti per milione | mg di soluto per kg di soluzione | ppm, circa mg/L | analisi dell'acqua |
| parti per miliardo | µg di soluto per kg di soluzione | ppb, circa µg/L | piombo, iridio |
| molalità | moli di soluto per kg di solvente | mol/kg | salamoia, antigelo |
| frazione molare | moli di un componente su moli totali | adimensionale | acido concentrato |

## Le formule {#formule}

Per una soluzione di frazione in massa $w$, densità $\rho$ in grammi per millilitro e massa molare del soluto $M$:

$$c = \frac{1000\,\rho\,w}{M} , \qquad b = \frac{1000\,c}{1000\,\rho - cM} .$$

Per la diluizione e il mescolamento si conservano le moli:

$$c_1V_1 = c_2V_2 , \qquad c = \frac{c_1V_1 + c_2V_2}{V_1 + V_2} .$$

Per i gas disciolti vale la legge di Henry, $c = k_H P$. Per un elettrolita forte, la molarità di ciascuno ione è la molarità del sale per il numero di quegli ioni nella formula.

## Preparare e diluire {#preparare}

Per preparare una soluzione di molarità nota si calcolano le moli, $n = cV$, e la massa, $m = nM$; si pesa, si scioglie in parte del solvente in un matraccio tarato e si porta a volume. Da una soluzione concentrata si preleva il volume $V_1 = c_2V_2/c_1$, si versa nell'acqua e si porta a volume. Gli acidi concentrati si versano sempre nell'acqua. Le diluizioni grandi si fanno per passi.

## La solubilità {#solubilita}

La solubilità è la massima quantità di soluto che si scioglie a una data temperatura; una soluzione che la raggiunge è satura, una che la supera, soprassatura e instabile. Per la maggior parte dei sali cresce con la temperatura, con curve più o meno ripide: il nitrato di potassio molto, il cloruro di sodio poco, il solfato di calcio cresce fino a circa quaranta gradi e poi diminuisce. I gas si sciolgono in proporzione alla loro pressione parziale, e meno a caldo che a freddo.

::: figura libro-solubilita
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[215,""],"sx":5.0,"sy":0.82,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[50,"50"],[100,"100"],[150,"150"],[200,"200"],[250,"250"]]},{"t":"text","p":[40,26],"s":"solubilità (g per 100 g di acqua)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"temperatura (°C)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":5.0,"sy":0.82,"pts":[[0,13.3],[10,21.2],[20,31.6],[30,46],[40,63.9],[60,110.1],[80,168.8],[100,243.6]],"c":"force4","w":2.4},{"t":"circle","p":[80.0,239.1,3],"c":"force4"},{"t":"circle","p":[130.0,232.6,3],"c":"force4"},{"t":"circle","p":[180.0,224.1,3],"c":"force4"},{"t":"circle","p":[230.0,212.3,3],"c":"force4"},{"t":"circle","p":[280.0,197.6,3],"c":"force4"},{"t":"circle","p":[380.0,159.7,3],"c":"force4"},{"t":"circle","p":[480.0,111.6,3],"c":"force4"},{"t":"circle","p":[580.0,50.2,3],"c":"force4"},{"t":"text","p":[588.0,54.2],"s":"KNO₃","c":"force4","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5.0,"sy":0.82,"pts":[[0,28],[10,31.2],[20,34.2],[30,37.2],[40,40.1],[50,42.6],[60,45.8],[80,51.3],[90,53.9],[100,56.3]],"c":"force3","w":2.4},{"t":"circle","p":[80.0,227.0,3],"c":"force3"},{"t":"circle","p":[130.0,224.4,3],"c":"force3"},{"t":"circle","p":[180.0,222.0,3],"c":"force3"},{"t":"circle","p":[230.0,219.5,3],"c":"force3"},{"t":"circle","p":[280.0,217.1,3],"c":"force3"},{"t":"circle","p":[330.0,215.1,3],"c":"force3"},{"t":"circle","p":[380.0,212.4,3],"c":"force3"},{"t":"circle","p":[480.0,207.9,3],"c":"force3"},{"t":"circle","p":[530.0,205.8,3],"c":"force3"},{"t":"circle","p":[580.0,203.8,3],"c":"force3"},{"t":"text","p":[588.0,207.8],"s":"KCl","c":"force3","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5.0,"sy":0.82,"pts":[[0,35.7],[20,36.0],[50,37.0],[100,39.2]],"c":"force2","w":2.4},{"t":"circle","p":[80.0,220.7,3],"c":"force2"},{"t":"circle","p":[180.0,220.5,3],"c":"force2"},{"t":"circle","p":[330.0,219.7,3],"c":"force2"},{"t":"circle","p":[580.0,217.9,3],"c":"force2"},{"t":"text","p":[588.0,231.9],"s":"NaCl","c":"force2","size":12,"a":"start"}]}
---
Curve di solubilità in acqua di nitrato di potassio, cloruro di potassio e cloruro di sodio. La solubilità del nitrato di potassio cresce di quasi venti volte fra $0$ e $100\,^\circ\mathrm{C}$; quella del cloruro di sodio cambia di poco.
:::

## Gli errori che ritornano {#errori}

| Errore | Correzione |
|---|---|
| sciogliere il soluto in un litro di solvente per fare una soluzione 1 M | portare a volume in un matraccio |
| versare l'acqua sull'acido concentrato | versare l'acido nell'acqua |
| scrivere «1:10» senza spiegarlo | indicare il volume o la concentrazione finale |
| dimenticare che un sale libera più ioni | moltiplicare per il numero di ioni nella formula |
| confondere molarità e molalità nelle soluzioni concentrate | usare la densità per convertire |
| leggere i ppm senza chiedersi la base | dichiarare massa o volume |
| supporre che a caldo si sciolga sempre di più | controllare la curva di solubilità |
| sommare i volumi di liquidi diversi | portare a volume, o misurare il volume finale |

## Collegamenti {#collegamenti}

La formazione delle soluzioni e gli elettroliti tornano nell'infermeria, nel conduttimetro delle serre e nella storia di Arrhenius; la molarità, la preparazione e la diluizione nella stazione di misura, nell'esperimento delle serre, nell'errore del faro, nello spettrofotometro e nel fusto d'acido; le altre misure della concentrazione nell'osservatorio, nella salamoia della sonda, nella dimostrazione dell'avamposto e nell'iridio del cratere; la solubilità nello scambiatore incrostato, nei cristalli giganti e nella curva del nitrato di potassio; la legge di Henry nel circuito dell'osservatorio e nel dialogo sull'azoto nel sangue.

## Come ragionare sulle soluzioni {#ragionare}

Molti problemi si risolvono con tre domande. Che cosa si conserva? Nelle diluizioni le moli di soluto, nei mescolamenti la loro somma, nelle reazioni i rapporti stechiometrici. In quale base conviene lavorare? Un litro di soluzione per la molarità, cento grammi per le percentuali, un chilogrammo di solvente per la molalità. E il risultato è plausibile? Una soluzione acquosa non supera qualche decina di moli per litro, un'acqua potabile contiene centinaia di milligrammi di sali per litro, una traccia si misura in microgrammi. Le stesse tre domande valgono per l'infermeria, per le serre e per un fusto d'acido trovato in un relitto.

## Domande {#esercizi}

::: esercizio Tre modi per dire la stessa cosa [base]
Una soluzione contiene 9,0 grammi di cloruro di sodio, massa molare 58,44, in un litro. Esprimi la concentrazione in grammi per litro, in percentuale massa su volume e in moli per litro.
>>> soluzione
9,0 grammi per litro; 0,90 per cento massa su volume; $9{,}0/58{,}44 \approx 0{,}154$ moli per litro.
:::

::: esercizio La diluizione giusta [base]
Come si preparano 500 millilitri di soluzione 0,20 M partendo da una soluzione 2,0 M dello stesso soluto?
>>> soluzione
Si prelevano $0{,}20 \times 500/2{,}0 = 50$ millilitri della soluzione 2,0 M, si versano in un matraccio da 500 millilitri con un poco d'acqua e si porta a volume.
:::

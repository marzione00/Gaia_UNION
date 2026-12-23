---
id: m20
titolo: Problemi su che cos'è la vita
sottotitolo: Quattordici esercizi di calcolo e di ragionamento
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: pressione di vapore; relazione di Clausius-Clapeyron; punto triplo; sublimazione; attività dell'acqua; ambiente abitabile; metabolismo; elementi della vita; acqua liquida in profondità; proprietà dei viventi
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 3, 4 e 5; D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 97ª edizione, CRC Press, 2016, sezione 6; J. E. Hallsworth e altri, Limits of Life in MgCl₂-Containing Environments: Chaotropicity Defines the Window, Environmental Microbiology 9 (2007) 801-813; N. A. Campbell, J. B. Reece, Biology, 12ª edizione, Pearson, 2021, capitoli 1, 3 e 8; C. E. Cleland, C. F. Chyba, Defining «Life», Origins of Life and Evolution of Biospheres 32 (2002) 387-393; Libro della galassia, capitolo «Che cos'è la vita», sezione «Esercizi»
c-co2p: 100*co2
c-Teb: 1730.63/(8.07131-log10(pBar*750.062))-233.426
---

## I dati che ricorrono {#dati}

I problemi usano le condizioni di {{pianeta}}, raccolte qui per comodità.

| Grandezza | Valore |
|---|---|
| pressione atmosferica | {{pBar|3}} bar |
| temperatura media | {{Tc|1}} °C |
| anidride carbonica | {{co2p|1}} % |
| gravità | {{g|2}} m/s² |
| anno | {{year|0}} giorni terrestri |
| giorno | {{dayH|1}} ore |
| gradiente geotermico | 14 °C/km |

Costanti d'uso: costante dei gas 8,314 J/(mol·K); punto triplo dell'acqua 611,7 Pa e 0,01 °C; entalpia di evaporazione dell'acqua 40,7 kJ/mol; entalpia di sublimazione del ghiaccio 51,0 kJ/mol; entalpia di fusione 6,01 kJ/mol; densità del ghiaccio 917 kg/m³; densità del basalto 2 700 kg/m³.

## Come si presenta una soluzione {#presentazione}

Il quaderno delle definizioni chiede tre cose a ogni soluzione: il dato di partenza con le unità, la relazione usata, il risultato con le cifre significative che i dati consentono, che qui sono tre.

## Problemi {#esercizi}

::: esercizio L'ebollizione locale [base]
A quale temperatura bolle l'acqua alla pressione di questo pianeta, con l'equazione di Antoine $\log_{10} p_{\text{mmHg}} = 8{,}07131 - 1730{,}63/(233{,}426+T)$?
>>> soluzione
La pressione vale {{pBar|3}} bar, cioè 202 mmHg. $\log_{10} 202 = 2{,}306$, quindi $233{,}426+T = 1730{,}63/(8{,}07131-2{,}306) = 300{,}2$ e $T = ${{Teb|1}} gradi.
:::

::: esercizio Il punto triplo [base]
La pressione di questo pianeta è sopra o sotto quella del punto triplo dell'acqua, e che conseguenza ha?
>>> soluzione
La pressione vale {{pPa|0}} pascal contro i 611,7 del punto triplo, quindi è quarantaquattro volte maggiore. Il ghiaccio scaldato fonderebbe prima di evaporare.
:::

::: esercizio La pressione di vapore del ghiaccio [avanzato]
Calcola la pressione di vapore del ghiaccio a −50 °C, partendo dal punto triplo e con entalpia di sublimazione 51,0 kJ/mol.
>>> soluzione
$\ln(p/611{,}7) = -(51\,000/8{,}314)(1/223{,}15 - 1/273{,}16) = -6\,134 \times 8{,}205\times10^{-4} = -5{,}033$, quindi $p = 611{,}7 \times e^{-5{,}033} = 4{,}0$ pascal.
:::

::: esercizio L'entalpia da due punti [avanzato]
La pressione di vapore del ghiaccio vale 13,3 Pa a −39,8 °C e 4,0 Pa a −50,0 °C. Ricava l'entalpia di sublimazione.
>>> soluzione
$\ln(13{,}3/4{,}0) = 1{,}201$. $(1/223{,}15 - 1/233{,}36) = 1{,}961\times10^{-4}$. $\Delta H = 8{,}314 \times 1{,}201/1{,}961\times10^{-4} = 5{,}09\times10^{4}$ joule per mole, cioè 50,9 kJ/mol.
:::

::: esercizio La profondità del liquido [medio]
A quale profondità la temperatura raggiunge lo zero, partendo dalla superficie a {{Tc|1}} gradi con gradiente di 14 gradi per chilometro?
>>> soluzione
$z = 39{,}8/14 = 2{,}84$ chilometri.
:::

::: esercizio La pressione a quella profondità [medio]
Quanto vale la pressione litostatica a 2 840 metri, con densità 2 700 kg/m³?
>>> soluzione
$p = \rho g z = 2\,700 \times {{g|2}} \times 2\,840 = 5{,}86\times10^{7}$ pascal, cioè 586 bar, a cui si aggiunge la pressione atmosferica, trascurabile.
:::

::: esercizio L'attività dell'acqua [medio]
Una salamoia contiene 2,0 moli di cloruro di magnesio in 20,0 moli d'acqua. Stima l'attività dell'acqua con la legge di Raoult, considerando la dissociazione completa.
>>> soluzione
Il sale dà 6,0 moli di ioni. $a_w = 20{,}0/(20{,}0+6{,}0) = 0{,}769$. Il valore reale è molto più basso, perché la soluzione concentrata si discosta dall'idealità.
:::

::: esercizio La soglia della vita [base]
Un campione ha attività dell'acqua 0,58. Quali organismi noti vi crescerebbero?
>>> soluzione
Nessuno: il valore sta sotto 0,61, che è il limite inferiore documentato per la crescita, raggiunto dai funghi xerofili più resistenti.
:::

::: esercizio Il consumo specifico [medio]
Un campione di 15 grammi dissipa 0,21 watt. Il valore è compatibile con una popolazione batterica attiva?
>>> soluzione
Il consumo specifico vale $0{,}21/0{,}015 = 14$ watt per chilogrammo, cioè molto sopra un organismo pluricellulare e molto sotto un batterio in crescita attiva, che sta fra 1 000 e 10 000. È compatibile con una frazione viva piccola, attorno all'uno per cento, oppure con un metabolismo rallentato.
:::

::: esercizio Il bilancio entropico [avanzato]
Una cellula costruisce strutture con una diminuzione di entropia di 0,45 J/K e dissipa 2,6 kJ di calore a 280 K. Il processo è compatibile con il secondo principio?
>>> soluzione
L'ambiente guadagna $2\,600/280 = 9{,}29$ joule per kelvin. Il bilancio vale $-0{,}45 + 9{,}29 = +8{,}84$ joule per kelvin, positivo, quindi compatibile.
:::

::: esercizio La sublimazione annua [avanzato]
Con un flusso di sublimazione di $3{,}1\times10^{-7}$ kg/(m²·s), quanti millimetri di ghiaccio si perdono in un anno locale?
>>> soluzione
L'anno vale {{year|0}} giorni terrestri, cioè $2{,}10\times10^{7}$ secondi. La massa persa vale $3{,}1\times10^{-7} \times 2{,}10\times10^{7} = 6{,}5$ chilogrammi per metro quadrato, cioè $6{,}5/917 = 7{,}1\times10^{-3}$ metri, circa 7,1 millimetri.
:::

::: esercizio L'acqua nei pori [medio]
Un chilometro cubo di basalto ha porosità 0,031 e pori pieni d'acqua per l'80 %. Quanta acqua contiene?
>>> soluzione
$10^9 \times 0{,}031 \times 0{,}80 = 2{,}5\times10^{7}$ metri cubi, cioè venticinque milioni di metri cubi.
:::

::: esercizio Abitabile o abitato [medio]
Un campione mostra acqua liquida, carbonio organico, un disequilibrio chimico sfruttabile e nessuna cellula. Che cosa si può concludere?
>>> soluzione
Che l'ambiente soddisfa almeno tre dei quattro requisiti di abitabilità. La presenza di organismi resta indimostrata, perché l'assenza di cellule in un campione può dipendere dal volume esaminato, dal metodo o dall'assenza reale.
:::

::: esercizio Le due spiegazioni [avanzato]
Una parete mostra strutture tondeggianti regolari con carbonio. Quali misure distinguerebbero un'origine biologica da una minerale?
>>> soluzione
La forma chimica del carbonio, organico invece che carbonato; il rapporto fra carbonio dodici e tredici, che gli organismi alterano; la distribuzione delle dimensioni, larga nelle popolazioni e stretta nei depositi; la presenza di strutture interne su scale diverse, che i minerali non producono.
:::

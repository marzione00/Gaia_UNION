---
id: m09
titolo: Volumi uguali, numeri uguali
sottotitolo: Dalle leggi empiriche dei gas all'equazione di stato, la legge di Avogadro, il volume molare e la massa molare di un gas ricavata dalla sua densità
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: legge di Avogadro; volume molare dei gas; massa molare; quantità di sostanza; cifre significative nei calcoli molari
fonti: A. Avogadro, Essai d'une manière de déterminer les masses relatives des molécules élémentaires des corps, et les proportions selon lesquelles elles entrent dans ces combinaisons, Journal de physique 73 (1811) 58-76; J. L. Gay-Lussac, Mémoire sur la combinaison des substances gazeuses, les unes avec les autres, Mémoires de la Société d'Arcueil 2 (1809) 207-234; P. Atkins, J. de Paula, J. Keeler, Atkins' Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo «The properties of gases»; Libro della galassia, capitolo «Mole e quantità di sostanza», paragrafo «Uno sguardo ai gas: il volume molare»
c-vm: 8.314462618*273.15/1e5*1000
c-vm25: 8.314462618*298.15/1e5*1000
c-vmc: 8.314462618*T/1e5*1000
c-mg: 0.0657*8.314*293.15/(1e5*1e-4)
c-um: mg*sqrt((0.0002/0.0657)^2+(0.1/100)^2+(0.2/293.15)^2+(0.001/1)^2)
---
## Il problema {#problema}

Nel laboratorio accanto all'osservatorio di {{colonia}}, Bastien Leclerc ha ricevuto un'ampolla di vetro piena di un gas raccolto durante la fusione di un blocco di ghiaccio di un nuovo fronte di scavo. Il ghiaccio dei crateri freddi intrappola, oltre all'acqua, piccole quantità di altre sostanze volatili, e Bastien vuole sapere quale sia questo gas. Ha a disposizione soltanto una bilancia, un termometro e un manometro. La strada che segue è quella aperta all'inizio dell'Ottocento da Gay-Lussac e da Avogadro, e si basa su un risultato che conviene dimostrare: alla stessa temperatura e pressione, volumi uguali di gas diversi contengono lo stesso numero di molecole.

## Le leggi empiriche {#leggi}

Fra il Seicento e l'inizio dell'Ottocento si scoprirono tre regolarità del comportamento dei gas a bassa pressione. Robert Boyle trovò che, a temperatura costante, il volume di una quantità fissa di gas è inversamente proporzionale alla pressione: $pV = \text{costante}$. Jacques Charles e Gay-Lussac trovarono che, a pressione costante, il volume cresce linearmente con la temperatura, e si annullerebbe, estrapolando, a circa meno 273 gradi: espresso con la temperatura assoluta, $V/T = \text{costante}$. Infine il volume, a temperatura e pressione fissate, è proporzionale alla quantità di gas: raddoppiando il gas raddoppia il volume.

Le tre regolarità si combinano in un'unica relazione. Il volume è proporzionale alla quantità di gas e alla temperatura assoluta, e inversamente proporzionale alla pressione:

$$V \propto \frac{n\,T}{p} \quad\Rightarrow\quad pV = nRT ,$$

dove la costante di proporzionalità $R$, la costante dei gas, si determina sperimentalmente e vale circa 8,314 joule per mole e per kelvin.

## Il passaggio cruciale {#cruciale}

La forma della relazione nasconde un'ipotesi importante: che la costante $R$ sia la stessa per tutti i gas quando la quantità si misura in moli. Che sia così non è ovvio. Se si misurasse la quantità di gas in grammi, la costante cambierebbe da un gas all'altro: un grammo di idrogeno occupa un volume sedici volte maggiore di un grammo di ossigeno nelle stesse condizioni. Misurando invece in moli, cioè in numero di molecole, la costante risulta la stessa per l'idrogeno, l'ossigeno, l'azoto, l'anidride carbonica e ogni altro gas, entro gli scostamenti dovuti al comportamento non ideale.

Da qui segue la legge di Avogadro. Si prendano due gas qualsiasi alla stessa temperatura e pressione, in volumi uguali. Per entrambi vale $n = pV/(RT)$, e poiché $p$, $V$, $T$ ed $R$ sono uguali, anche $n$ è uguale:

$$n_1 = \frac{pV}{RT} = n_2 .$$

Volumi uguali di gas diversi, nelle stesse condizioni, contengono lo stesso numero di molecole. Avogadro lo propose nel 1811 come ipotesi, per spiegare le osservazioni di Gay-Lussac sui rapporti semplici fra i volumi dei gas che reagiscono: due volumi di idrogeno con uno di ossigeno danno due volumi di vapore acqueo. L'ipotesi fu accolta soltanto mezzo secolo dopo, quando Stanislao Cannizzaro ne mostrò la forza al congresso di Karlsruhe.

## Il volume molare {#volume-molare}

Dalla stessa equazione segue che una mole di qualunque gas ideale occupa, a temperatura e pressione date, lo stesso volume, il volume molare $V_m = RT/p$. A zero gradi e un bar vale circa {{vm|2}} litri; a 25 gradi e un bar circa {{vm25|2}}; alla temperatura del suolo di {{pianeta}}, {{T|0}} kelvin, e alla stessa pressione, circa {{vmc|1}}. Il vecchio valore di 22,4 litri, che compare in molti libri, si riferisce a zero gradi e a un'atmosfera, cioè 1,01325 bar.

## La massa molare dalla densità {#massa}

Il risultato più utile per Bastien è un altro. Se in un volume $V$ di gas, a temperatura $T$ e pressione $p$, c'è una massa $m$, la quantità di sostanza è $n = pV/(RT)$, e la massa molare è

$$M = \frac{m}{n} = \frac{m\,R\,T}{p\,V} = \frac{\rho R T}{p} .$$

La massa molare di un gas si ricava quindi dalla sua densità, misurata a temperatura e pressione note. È il metodo usato nell'Ottocento da Jean-Baptiste Dumas per determinare le masse molari delle sostanze volatili, e si basa interamente sulla legge di Avogadro.

L'ampolla di Bastien ha un volume interno di 100,0 millilitri. Vuota, poi piena del gas a 20,0 gradi e 1,000 bar, la sua massa aumenta di 0,0657 grammi. La massa molare risulta

$$M = \frac{0{,}0657 \times 8{,}314 \times 293{,}15}{1{,}000\cdot10^{5} \times 1{,}000\cdot10^{-4}} \approx {{mg|2}}\un{g/mol} .$$

Il valore corrisponde al metano, $\mathrm{CH_4}$, con massa molare 16,04. Il metano è uno dei gas che i ghiacci dei corpi freddi del sistema solare intrappolano più spesso, e la sua presenza nel ghiaccio del nuovo fronte è un'informazione importante per la sicurezza dell'impianto, perché il metano liberato nella fusione forma con l'aria delle cupole miscele infiammabili.

## Quanto è precisa la misura {#incertezza}

La massa del gas è la differenza fra due pesate, con un'incertezza di circa due decimi di milligrammo su 65,7 milligrammi, cioè circa lo 0,3%: è il contributo più grande. Volume, temperatura e pressione sono noti a una parte su mille o meglio. Sommando in quadratura i contributi relativi, l'incertezza sulla massa molare risulta di circa {{um|2}} grammi per mole. Il valore misurato distingue senza ambiguità il metano dall'ammoniaca, con 17,03, e dall'acqua, con 18,02; due gas con masse molari più vicine richiederebbero una misura più accurata o un metodo diverso, come lo spettrometro di massa.

## Quando la legge vale meno {#limiti}

La dimostrazione poggia sull'equazione dei gas ideali, che descrive bene i gas a bassa pressione e a temperatura lontana da quella di condensazione. Le molecole reali si attraggono un poco e occupano un volume proprio, e queste due proprietà spostano il comportamento del gas da quello ideale. Lo scostamento si misura con il fattore di compressibilità $Z = pV/(nRT)$, uguale a uno per un gas ideale. Per il metano a 20 gradi e un bar $Z$ differisce da uno di circa due parti su mille, meno dell'incertezza della misura di Bastien. Per un gas facilmente condensabile, come l'ammoniaca, o per qualunque gas vicino alla sua temperatura di condensazione, lo scostamento cresce. Su {{pianeta}}, dove i serbatoi esterni stanno a {{T|0}} kelvin, i gas compressi si allontanano dall'idealità più che in un laboratorio a temperatura ambiente, e la legge di Avogadro va applicata con le correzioni delle tabelle.

## Domande di controllo {#controllo}

::: esercizio Un gas più pesante [medio]
Un'altra ampolla dello stesso volume, nelle stesse condizioni, contiene 0,1806 grammi di gas. Qual è la massa molare? Di quale gas comune potrebbe trattarsi?
>>> soluzione
$M = 0{,}1806 \times 8{,}314 \times 293{,}15/10 \approx 44{,}0$ grammi per mole: anidride carbonica, oppure protossido di azoto o propano, che hanno quasi la stessa massa molare. La densità da sola non distingue gas con masse molari uguali entro l'incertezza.
:::

::: esercizio Il rapporto delle densità [avanzato]
Dimostra che, alla stessa temperatura e pressione, il rapporto fra le densità di due gas è uguale al rapporto fra le loro masse molari.
>>> soluzione
Da $\rho = pM/(RT)$, a parità di $p$ e $T$ le densità sono proporzionali alle masse molari: $\rho_1/\rho_2 = M_1/M_2$. È una conseguenza diretta della legge di Avogadro, perché volumi uguali contengono lo stesso numero di molecole e la massa di ciascun volume è proporzionale alla massa di una molecola.
:::

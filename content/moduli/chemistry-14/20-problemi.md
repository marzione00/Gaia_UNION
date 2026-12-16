---
id: m20
titolo: Problemi
sottotitolo: Diciassette problemi su tre livelli, dal bilanciamento delle equazioni alle formule empiriche, dai calcoli con masse, gas e soluzioni al reagente limitante, dalle rese percentuali ai cicli del reattore di Sabatier e dell'elettrolizzatore, con i numeri di {{pianeta}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: equazioni chimiche e bilanciamento; rapporti stechiometrici fra moli; calcoli fra masse; stechiometria con gas e soluzioni; equazioni ioniche nette; reagente limitante e reagente in eccesso; resa teorica e resa percentuale; avanzamento di reazione; reazioni in più passaggi; formula empirica dall'analisi elementare
fonti: problemi originali scritti per questo pianeta; masse atomiche da IUPAC, Standard atomic weights, versione 2021; Libro della galassia, capitolo «Stechiometria e reagente limitante», esercizi
c-vgas: 8.314*T/pPa*1000
c-vco2: 100/100.09*8.314*T/pPa*1000
---
## I dati {#dati}

Masse atomiche in grammi per mole: idrogeno 1,008; litio 6,94; carbonio 12,011; azoto 14,007; ossigeno 15,999; magnesio 24,305; alluminio 26,982; cloro 35,453; calcio 40,078; ferro 55,845; argento 107,868. Nell'aria di {{pianeta}}, alla pressione di {{pBar|2}} bar e alla temperatura di {{Tc|0}} gradi, una mole di gas occupa {{vgas|2}} litri. Dove non è detto altro, le reazioni si considerano complete.

## Come affrontarli {#metodo}

Ogni problema si risolve con il percorso della sintesi: equazione bilanciata, conversione in moli, rapporto fra i coefficienti, conversione nella grandezza richiesta. Quando sono dati due reagenti, conviene sempre cercare per primo il limitante, dividendo le moli di ciascuno per il suo coefficiente. Nei problemi con campioni impuri si moltiplica la massa per la purezza prima di convertirla in moli. I risultati vanno arrotondati alle cifre significative dei dati.

## Livello base {#base}

::: esercizio Due equazioni [base]
Bilancia la combustione del propano, $\mathrm{C_3H_8 + O_2 \rightarrow CO_2 + H_2O}$, e l'ossidazione dell'alluminio, $\mathrm{Al + O_2 \rightarrow Al_2O_3}$.
>>> soluzione
$\mathrm{C_3H_8 + 5\,O_2 \rightarrow 3\,CO_2 + 4\,H_2O}$; $\mathrm{4\,Al + 3\,O_2 \rightarrow 2\,Al_2O_3}$.
:::

::: esercizio L'elettrolizzatore [base]
Quanti grammi d'idrogeno e d'ossigeno si ottengono dall'elettrolisi di un chilogrammo d'acqua, secondo $\mathrm{2\,H_2O \rightarrow 2\,H_2 + O_2}$?
>>> soluzione
Un chilogrammo d'acqua sono 55,5 moli: si formano 55,5 moli d'idrogeno, 112 grammi, e 27,8 moli d'ossigeno, 888 grammi. La somma dà di nuovo un chilogrammo.
:::

::: esercizio Bruciare il metano [base]
Quanta anidride carbonica si forma bruciando un chilogrammo di metano, e quanto ossigeno serve?
>>> soluzione
Un chilogrammo di metano sono 62,3 moli: si formano 62,3 moli d'anidride carbonica, 2,74 chilogrammi, e servono 124,7 moli d'ossigeno, 3,99 chilogrammi.
:::

::: esercizio La formula empirica [base]
Un idrocarburo contiene l'85,6 per cento di carbonio e il 14,4 per cento d'idrogeno in massa, e ha massa molare 42,1 grammi per mole. Trova la formula empirica e quella molecolare.
>>> soluzione
In cento grammi ci sono 7,13 moli di carbonio e 14,3 d'idrogeno: rapporto uno a due, formula empirica $\mathrm{CH_2}$, massa 14,03. Il rapporto fra le masse è tre: la formula molecolare è $\mathrm{C_3H_6}$.
:::

::: esercizio Gli ioni spettatori [base]
Scrivi l'equazione ionica netta della reazione fra nitrato d'argento e cloruro di sodio in soluzione, e indica gli ioni spettatori.
>>> soluzione
$\mathrm{Ag^+ + Cl^- \rightarrow AgCl(s)}$; gli ioni spettatori sono il sodio e il nitrato.
:::

## Livello medio {#medio}

::: esercizio Il gas del calcare [medio]
Quanti litri d'anidride carbonica, nell'aria di {{pianeta}}, libera la reazione di cento grammi di carbonato di calcio con acido cloridrico in eccesso?
>>> soluzione
Cento grammi di carbonato sono circa una mole, 0,999 moli, e liberano altrettanta anidride carbonica: circa {{vco2|1}} litri.
:::

::: esercizio Idrogeno e ossigeno [medio]
Dieci grammi d'idrogeno e 64,0 grammi d'ossigeno reagiscono formando acqua. Qual è il limitante? Quanta acqua si forma, e quanto reagente avanza?
>>> soluzione
L'idrogeno, 4,96 moli, diviso per due dà 2,48; l'ossigeno, 2,00 moli, diviso per uno dà 2,00: il limitante è l'ossigeno. Si formano 4,00 moli d'acqua, 72,1 grammi, e avanzano 0,96 moli d'idrogeno, 1,94 grammi.
:::

::: esercizio Il magnesio nell'acido [medio]
Quanti millilitri d'acido cloridrico 0,250 molare servono per sciogliere un grammo di magnesio, secondo $\mathrm{Mg + 2\,HCl \rightarrow MgCl_2 + H_2}$?
>>> soluzione
Il magnesio è 0,0411 moli; servono 0,0823 moli d'acido, cioè 329 millilitri.
:::

::: esercizio L'altoforno [medio]
Da una tonnellata d'ossido di ferro, $\mathrm{Fe_2O_3}$, ridotto con monossido di carbonio secondo $\mathrm{Fe_2O_3 + 3\,CO \rightarrow 2\,Fe + 3\,CO_2}$, si ottengono 650 chilogrammi di ferro. Qual è la resa?
>>> soluzione
Una tonnellata d'ossido sono 6262 moli, che danno al massimo 12 524 moli di ferro, 699 chilogrammi. La resa è del 93 per cento.
:::

::: esercizio Il precipitato [medio]
Si mescolano cinquanta millilitri di nitrato d'argento 0,100 molare e trenta millilitri di cloruro di sodio 0,200 molare. Quanti grammi di cloruro d'argento precipitano?
>>> soluzione
Ci sono 0,00500 moli d'argento e 0,00600 di cloruro: il limitante è l'argento. Precipitano 0,00500 moli di cloruro d'argento, 0,717 grammi.
:::

::: esercizio L'analizzatore [medio]
Mezzo grammo di un composto di carbonio, idrogeno e ossigeno brucia formando 0,733 grammi d'anidride carbonica e 0,300 grammi d'acqua. Trova la formula empirica; se la massa molare è 180 grammi per mole, qual è la formula molecolare?
>>> soluzione
Il carbonio è 0,01666 moli, 0,200 grammi; l'idrogeno 0,0333 moli, 0,0336 grammi; l'ossigeno, per differenza, 0,266 grammi, 0,0166 moli. La formula empirica è $\mathrm{CH_2O}$, massa 30,0; la molecolare è $\mathrm{C_6H_{12}O_6}$.
:::

::: esercizio La termite [medio]
Quanto alluminio serve per ridurre un chilogrammo d'ossido di ferro secondo $\mathrm{Fe_2O_3 + 2\,Al \rightarrow Al_2O_3 + 2\,Fe}$, e quanto ferro si ottiene?
>>> soluzione
L'ossido è 6,26 moli; servono 12,5 moli d'alluminio, 338 grammi, e si ottengono 12,5 moli di ferro, 699 grammi.
:::

## Livello avanzato {#avanzato}

::: esercizio Il ciclo del reattore [avanzato]
Il reattore di Sabatier, $\mathrm{CO_2 + 4\,H_2 \rightarrow CH_4 + 2\,H_2O}$, è accoppiato a un elettrolizzatore che scinde tutta l'acqua prodotta e altra acqua portata dall'esterno, finché l'idrogeno basta. Scrivi la reazione complessiva e calcola quanta acqua esterna serve per un chilogrammo di metano, e quanto ossigeno si produce.
>>> soluzione
Sommando la reazione di Sabatier a due elettrolisi dell'acqua, $\mathrm{4\,H_2O \rightarrow 4\,H_2 + 2\,O_2}$, si ottiene $\mathrm{CO_2 + 2\,H_2O \rightarrow CH_4 + 2\,O_2}$. Per 62,3 moli di metano servono 124,7 moli d'acqua esterna, 2,25 chilogrammi, e si producono 124,7 moli d'ossigeno, 3,99 chilogrammi: esattamente quanto serve per bruciare lo stesso metano.
:::

::: esercizio L'avanzamento [avanzato]
In un recipiente ci sono 2,0 moli d'azoto e 5,0 moli d'idrogeno, che reagiscono secondo $\mathrm{N_2 + 3\,H_2 \rightarrow 2\,NH_3}$. Qual è l'avanzamento massimo? Quali sono le moli di ogni sostanza quando l'avanzamento vale 1,2 moli?
>>> soluzione
L'avanzamento massimo è il minore fra 2,0/1 e 5,0/3, cioè 1,67 moli: il limitante è l'idrogeno. Con avanzamento 1,2 restano 0,8 moli d'azoto e 1,4 d'idrogeno, e si sono formate 2,4 moli d'ammoniaca.
:::

::: esercizio La spedizione [avanzato]
L'aria di un rover viene purificata con idrossido di litio, $\mathrm{2\,LiOH + CO_2 \rightarrow Li_2CO_3 + H_2O}$. Ogni persona espira circa un chilogrammo d'anidride carbonica al giorno. Quanto idrossido serve per una spedizione di due persone e tre giorni?
>>> soluzione
Ogni giorno una persona produce 22,7 moli d'anidride carbonica, che consumano 45,4 moli d'idrossido, 1,09 chilogrammi. Per sei giorni-persona servono circa 6,5 chilogrammi.
:::

::: esercizio La cella a combustibile [avanzato]
Le bombole di un rover contengono quattro chilogrammi d'idrogeno e ventiquattro d'ossigeno, che la cella a combustibile combina in acqua. Quale gas finisce per primo? Quanta acqua si forma e quanto dell'altro gas avanza?
>>> soluzione
L'idrogeno, 1984 moli, diviso per due dà 992; l'ossigeno, 750 moli, diviso per uno dà 750: finisce prima l'ossigeno. Si formano 1500 moli d'acqua, 27,0 chilogrammi, e avanzano 484 moli d'idrogeno, circa 0,98 chilogrammi.
:::

::: esercizio Il carburo umido [avanzato]
Si versano duecento grammi d'acqua su cinquecento grammi di carburo all'ottanta per cento. Quale reagente è limitante? Quanto acetilene si forma, e quanto carburo resta?
>>> soluzione
Il carburo puro è 400 grammi, 6,24 moli; l'acqua 11,1 moli, che divise per due danno 5,55. Il limitante è l'acqua: si formano 5,55 moli d'acetilene, 145 grammi, e restano 0,69 moli di carburo, circa 44 grammi.
:::

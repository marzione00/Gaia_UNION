---
id: m20
titolo: Problemi sul bilancio e sulla regolazione
sottotitolo: Quattordici esercizi sull'albedo, il modello e le retroazioni
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: albedo; bilancio radiativo; temperatura di equilibrio; modello Daisyworld; retroazione negativa; punto di equilibrio
fonti: quaderno dell'albedo di {{colonia}}, raccolta di esercizi; Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Esercizi
c-albp: 100*albedo
c-fluxp: 100*flux
---

Il relitto del primo vettore da carico, smontato nella piana occidentale, ospita l'aula in cui si svolgono le sessioni di esercizi.

## Costanti e dati {#costanti}

| Grandezza | Valore |
|---|---|
| costante di Stefan e Boltzmann | $5{,}670\times10^{-8}$ watt al metro quadrato per kelvin alla quarta |
| flusso ricevuto da {{pianeta}} | {{S|1}} watt al metro quadrato |
| albedo planetario | {{albedo|4}} |
| temperatura di equilibrio | {{Teq|2}} kelvin |
| effetto serra | {{greenhouse|1}} kelvin |
| parametro di trasporto del modello | $2{,}0\times10^{9}$ kelvin alla quarta |
| coefficiente della curva di crescita | 0,003265 per grado al quadrato |
| temperatura ottimale di crescita | 14 gradi |

La settima e l'ottava riga definiscono la curva di crescita, che si annulla a diciassette gradi e mezzo dall'ottimo.

| Albedo delle superfici | Valore |
|---|---|
| basalto nudo | 0,11 |
| copertura scura | 0,16 |
| copertura intermedia | 0,27 |
| copertura pallida | 0,42 |
| croste chiare | 0,51 |
| brina | 0,66 |

La differenza fra la seconda e la quarta riga è la grandezza su cui si basa l'intero modello.

## Metodo {#metodo}

| Passo | Contenuto |
|---|---|
| individuare la grandezza richiesta | con la sua unità |
| scegliere la relazione | fra quelle del glossario |
| verificare se la variazione sia piccola | sotto il cinque per cento di $1-A$ |
| usare la derivata oppure il calcolo diretto | secondo il passo precedente |
| confrontare con il valore misurato | dove la tabella lo riporta |

Il terzo passo è quello che le classi saltano più spesso, e il quaderno dell'albedo annota che la derivata sbaglia del tre per cento già per variazioni di albedo di 0,054.

## Errori ricorrenti {#errori}

| Errore | Effetto |
|---|---|
| usare l'albedo di superficie nel bilancio radiativo | temperatura sbagliata di quasi cinque gradi |
| dimenticare il fattore quattro nella temperatura di equilibrio | risultato maggiore del quaranta per cento |
| sommare le albedo invece di pesarle sulle aree | risultato privo di significato |
| confondere temperatura di equilibrio e temperatura al suolo | errore pari all'effetto serra |

L'ultima riga vale {{greenhouse|1}} kelvin su {{pianeta}}, ed è l'errore più frequente nelle verifiche.

## Esercizi {#esercizi}

::: esercizio La temperatura di equilibrio [base]
Calcola la temperatura di equilibrio di un pianeta che riceve 1 405,58 watt al metro quadrato con albedo 0,36.
>>> soluzione
$T=(1405{,}58\cdot0{,}64/(4\cdot5{,}670\times10^{-8}))^{1/4}=250{,}96$ kelvin.
:::

::: esercizio L'albedo medio [base]
Calcola l'albedo di superficie di un pianeta coperto per il venti per cento da copertura pallida e per il resto da basalto nudo.
>>> soluzione
$A=0{,}20\cdot0{,}42+0{,}80\cdot0{,}11=0{,}084+0{,}088=0{,}172$.
:::

::: esercizio La sensibilità [base]
Calcola la sensibilità della temperatura di equilibrio all'albedo per {{pianeta}}.
>>> soluzione
$dT/dA=-258{,}371/(4\cdot0{,}7191)=-89{,}8$ kelvin per unità di albedo.
:::

::: esercizio L'indice di vegetazione [base]
Una superficie riflette 0,13 nel rosso e 0,52 nel vicino infrarosso. Calcola l'indice.
>>> soluzione
$I=(0{,}52-0{,}13)/(0{,}52+0{,}13)=0{,}39/0{,}65=0{,}60$.
:::

::: esercizio La temperatura locale [base]
Calcola la temperatura locale di una copertura di albedo 0,27 su {{pianeta}}.
>>> soluzione
$T^4=2{,}0\times10^{9}\cdot(0{,}2809-0{,}27)+258{,}371^4=2{,}18\times10^{7}+4{,}457\times10^{9}=4{,}479\times10^{9}$, quindi $T=258{,}69$ kelvin.
:::

::: esercizio La crescita a una data temperatura [medio]
Calcola la crescita di una copertura la cui temperatura locale vale 9 gradi.
>>> soluzione
$\beta=1-0{,}003265\cdot(14-9)^2=1-0{,}003265\cdot25=0{,}918$.
:::

::: esercizio Il raddoppio della copertura intermedia [medio]
La copertura intermedia passa da 0,14 a 0,28. Calcola l'effetto sulla temperatura.
>>> soluzione
$\Delta A=0{,}14\cdot(0{,}27-0{,}11)=0{,}0224$, e poiché il rapporto con $1-A$ vale il tre per cento si usa la derivata: $\Delta T=-0{,}0224\cdot89{,}8=-2{,}01$ kelvin.
:::

::: esercizio La brina [medio]
La brina passa da 0,06 a 0,14 di area, sostituendo basalto nudo. Calcola l'effetto sulla temperatura.
>>> soluzione
$\Delta A=0{,}08\cdot(0{,}66-0{,}11)=0{,}0440$, e con il calcolo diretto si ottiene meno 4,05 kelvin.
:::

::: esercizio Il limite di crescita [medio]
A quale temperatura locale la crescita di una copertura si annulla?
>>> soluzione
Quando $(14-T)^2=1/0{,}003265=306{,}3$, cioè a diciassette gradi e mezzo dall'ottimo: a meno 3,5 e a 31,5 gradi.
:::

::: esercizio La differenza fra le temperature locali [medio]
Calcola di quanto la temperatura locale della copertura scura superi quella della pallida.
>>> soluzione
$T_{scura}=(2{,}0\times10^{9}\cdot0{,}1209+258{,}371^4)^{1/4}=261{,}81$ e $T_{pallida}=(2{,}0\times10^{9}\cdot(-0{,}1391)+258{,}371^4)^{1/4}=254{,}24$ kelvin: la differenza vale 7,57 kelvin.
:::

::: esercizio Perché la copertura scura prevale al freddo [avanzato]
Perché a temperature basse prevale la copertura scura?
>>> soluzione
Perché la sua temperatura locale supera di 7,57 kelvin quella della copertura pallida, quindi a parità di temperatura globale essa si trova più vicina all'ottimo di crescita di 14 gradi. Con temperatura globale di {{Tc|2}} gradi la copertura scura sta a 13,21 gradi, con crescita 0,998, e la pallida a 5,64, con crescita 0,772: la prima occupa suolo libero più rapidamente e lo sottrae alla seconda. Poiché la copertura scura riflette meno del suolo nudo, la sua espansione abbassa l'albedo e riscalda il pianeta, che è la correzione richiesta alle basse temperature.
:::

::: esercizio Il collasso oltre il limite [avanzato]
Perché il modello collassa bruscamente oltre la luminosità 1,38?
>>> soluzione
Perché le due coperture scompaiono insieme quando entrambe le temperature locali escono dall'intervallo di crescita. Fino a quel punto la copertura pallida mantiene l'albedo planetario a 0,374 e la temperatura a venti gradi, cioè undici sotto il limite superiore della crescita. Appena la luminosità supera la soglia, la crescita della pallida scende sotto il tasso di scomparsa, la sua area va a zero e l'albedo torna al valore del suolo nudo, {{albedo|4}}: la temperatura salta allora a 32,45 gradi. Il salto di dodici kelvin segue da una variazione di luminosità del 3,7 per cento, e il sistema non dà alcun preavviso perché fino alla soglia la regolazione appare efficace.
:::

::: esercizio La correzione da applicare al modello [avanzato]
Perché i risultati del modello vanno corretti prima di riferirli a {{pianeta}}?
>>> soluzione
Perché il modello non pone vincoli alla capacità portante e raggiunge aree di copertura fino a 0,70, mentre su {{pianeta}} la copertura osservata vale 0,33 per via dei vincoli di suolo, nutrienti e pendenza. L'intervallo di albedo ottenibile scende perciò da 0,182 a 0,086 e quello di temperatura da 16,52 a 7,74 kelvin, cioè di 2,1 volte. Restano invece validi i risultati qualitativi: l'esistenza di una retroazione negativa, la stabilità del punto di coesistenza e il collasso brusco oltre il limite.
:::

::: esercizio Il ruolo delle nubi [avanzato]
Perché le nubi rendono incerta ogni stima sull'effetto della copertura?
>>> soluzione
Perché il loro contributo all'albedo planetario vale 0,0520, quasi quanto l'effetto dell'intera copertura vegetale, stimato in 0,058, e perché quel contributo potrebbe dipendere dalla copertura stessa. Una vegetazione più estesa aumenta l'evaporazione e quindi la nuvolosità, il che amplificherebbe l'effetto sull'albedo; nubi più basse e più calde agirebbero invece in verso opposto riducendo l'emissione infrarossa. Nessuno dei due termini è stato misurato su {{pianeta}}, quindi l'incertezza su di essi è dello stesso ordine della grandezza da determinare, e questa è la ragione per cui la relazione della sesta stagione chiede strumenti per misurare l'evaporazione.
:::

## Fonti {#fonti}

Quaderno dell'albedo di {{colonia}}, raccolta di esercizi della sesta stagione. Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Esercizi.

---
id: m05
titolo: Quattordici legami in una tabella
sottotitolo: Lunghezze ed energie dei legami semplici, doppi e tripli fra carbonio, azoto e ossigeno, da leggere per trovare una regola empirica di Pauling e capire dove la coppia solitaria fa la differenza
tipo: dati
livello: applica
minuti: 45
luogo: sito:osservatorio
concetti: legami multipli e ordine di legame; curva di energia potenziale e lunghezza di legame; entalpie di legame ed entalpie di reazione; risonanza e delocalizzazione
fonti: R. H. Petrucci, F. G. Herring, J. D. Madura, C. Bissonnette, General Chemistry, 11ª edizione, Pearson, 2017, tabelle 10.2 e 10.3; L. Pauling, Atomic radii and interatomic distances in metals, Journal of the American Chemical Society 69 (1947) 542-553; F. H. Allen e altri, Tables of bond lengths determined by X-ray and neutron diffraction, Journal of the Chemical Society, Perkin Transactions 2 (1987) S1-S19; Libro della galassia, capitolo «Legame covalente ed energia di legame», sezione «Legami multipli: ordine, lunghezza, energia»
---
## La tabella {#tabella}

All'osservatorio di {{pianeta}} Kaisa Lindholm usa gli spettri delle molecole per misurare lunghezze di legame con grande precisione. Per la classe di Bernardo Riva ha preparato una tabella più semplice, con valori medi presi dai manuali: quattordici legami fra carbonio, azoto e ossigeno, di ordine uno, due e tre. Le lunghezze sono in picometri, le entalpie medie di legame in kilojoule per mole.

| Legame | Lunghezza | Entalpia | Legame | Lunghezza | Entalpia |
|---|---|---|---|---|---|
| C–C | 154 | 347 | N–N | 145 | 163 |
| C=C | 134 | 611 | N=N | 125 | 418 |
| C≡C | 120 | 837 | N≡N | 110 | 946 |
| C–N | 147 | 305 | O–O | 145 | 142 |
| C=N | 128 | 615 | O=O | 121 | 498 |
| C≡N | 116 | 891 | C–O | 143 | 360 |
| C=O | 120 | 736 | C≡O | 113 | 1072 |

Il compito è cercare le regolarità, misurare quanto valgono e trovare le eccezioni.

## Più legami, più corti {#lunghezze}

La prima regolarità è evidente: per ogni coppia di atomi la lunghezza diminuisce quando l'ordine cresce. Dal semplice al doppio il legame fra due carboni si accorcia di 20 picometri, dal doppio al triplo di altri 14. Le coppie carbonio-azoto, carbonio-ossigeno e azoto-azoto si comportano in modo simile, con accorciamenti di 19-23 picometri per il primo passo e di 7-15 per il secondo. Più coppie condivise concentrano più carica fra i nuclei e li tengono più vicini.

Nel 1947 Linus Pauling propose una relazione empirica fra lunghezza e ordine di legame:

$$r(n) = r(1) - 71\un{pm}\,\log_{10} n.$$

Per il carbonio, partendo dai 154 picometri del legame semplice, la formula prevede circa 133 picometri per il doppio e 120 per il triplo: proprio i valori della tabella. Per il legame fra carbonio e azoto prevede 126 e 113, contro 128 e 116; per il legame fra carbonio e ossigeno 122 e 109, contro 120 e 113. La regola funziona entro pochi picometri.

## Leggere le lunghezze al contrario {#risonanza}

La formula si può usare al contrario, per ricavare l'ordine di legame da una lunghezza misurata. Nel benzene i legami fra carboni misurano 140 picometri: la formula dà un ordine di circa 1,57, vicino all'ordine 1,5 che la risonanza fra le due strutture di Kekulé fa prevedere. Nella grafite, dove ogni carbonio condivide i suoi elettroni con tre vicini in un piano, i legami misurano 142 picometri, e l'ordine risulta circa 1,48, vicino al valore 4/3 che si ottiene distribuendo un doppio legame fra tre posizioni. La regola di Pauling trasforma un righello in un contatore di coppie condivise.

## Più legami, più forti {#energie}

La seconda regolarità riguarda le energie: per ogni coppia di atomi l'entalpia cresce con l'ordine. Il modo in cui cresce, però, è diverso da coppia a coppia. Per il carbonio il doppio legame vale circa 1,76 volte il semplice e il triplo circa 2,41 volte: il secondo e il terzo legame, di tipo $\pi$, aggiungono meno del primo. Per il legame fra carbonio e ossigeno il rapporto fra doppio e semplice vale circa 2,0, e fra triplo e semplice circa 3,0. Per l'azoto i rapporti salgono a circa 2,6 e 5,8, e per l'ossigeno il doppio vale 3,5 volte il semplice.

::: figura libro-ordine
{"w":640,"h":235,"items":[{"t":"text","p":[170,24],"s":"lunghezza di legame (pm)","c":"ax","size":12},{"t":"text","p":[480,24],"s":"energia di legame (kJ/mol)","c":"ax","size":12},{"t":"text","p":[70,66],"s":"N₂","c":"ax","size":14,"a":"end"},{"t":"text","p":[70,82],"s":"triplo","c":"muted","size":10,"a":"end"},{"t":"rect","p":[80,52,164.7,24],"c":"force2","r":1},{"t":"text","p":[250.7,69],"s":"109,8","c":"ax","size":11,"a":"start"},{"t":"rect","p":[370,52,226.8,24],"c":"force","r":1},{"t":"text","p":[602.8,69],"s":"945","c":"ax","size":11,"a":"start"},{"t":"text","p":[70,122],"s":"O₂","c":"ax","size":14,"a":"end"},{"t":"text","p":[70,138],"s":"doppio","c":"muted","size":10,"a":"end"},{"t":"rect","p":[80,108,181.1,24],"c":"force2","r":1},{"t":"text","p":[267.1,125],"s":"120,7","c":"ax","size":11,"a":"start"},{"t":"rect","p":[370,108,119.5,24],"c":"force","r":1},{"t":"text","p":[495.5,125],"s":"498","c":"ax","size":11,"a":"start"},{"t":"text","p":[70,178],"s":"F₂","c":"ax","size":14,"a":"end"},{"t":"text","p":[70,194],"s":"semplice","c":"muted","size":10,"a":"end"},{"t":"rect","p":[80,164,211.8,24],"c":"force2","r":1},{"t":"text","p":[297.8,181],"s":"141,2","c":"ax","size":11,"a":"start"},{"t":"rect","p":[370,164,37.9,24],"c":"force","r":1},{"t":"text","p":[413.9,181],"s":"158","c":"ax","size":11,"a":"start"},{"t":"text","p":[320,222],"s":"più coppie condivise: legame più corto e più forte","c":"muted","size":12}]}
---
Lunghezze di legame ed entalpie di legame a $25\,^\circ\mathrm{C}$ di azoto, ossigeno e fluoro. Passando dal legame triplo dell'azoto al legame semplice del fluoro la distanza fra i nuclei aumenta di un terzo e l'energia necessaria per separare gli atomi diminuisce di sei volte.
:::

## L'eccezione delle coppie solitarie {#solitarie}

I rapporti anomali dell'azoto e dell'ossigeno dipendono soprattutto dalla debolezza dei legami semplici, più che dalla forza dei legami multipli. Nell'idrazina, con un legame semplice fra due azoti, ogni azoto ha una coppia solitaria; nel perossido di idrogeno ogni ossigeno ne ha due. Quelle coppie, in atomi piccoli del secondo periodo, si trovano molto vicine e si respingono, indebolendo il legame. Lo stesso accade nella molecola di fluoro, il cui legame vale appena 158 kilojoule per mole. Nei legami fra due carboni le coppie solitarie mancano, e il legame semplice è forte. Il confronto ha conseguenze pratiche: i composti con legami semplici fra azoti o fra ossigeni, come l'idrazina e i perossidi, tendono a decomporsi liberando molecole di azoto o di ossigeno, con legami multipli molto più stabili, e per questo sono usati come propellenti o come candeggianti.

## Dalla tabella a un propellente {#propellente}

Lautaro Salgado usa la tabella per una stima che riguarda il porto. Alcuni piccoli motori di manovra delle navette bruciano idrazina, $\mathrm{N_2H_4}$, con l'ossigeno: $\mathrm{N_2H_4} + \mathrm{O_2} \rightarrow \mathrm{N_2} + 2\,\mathrm{H_2O}$, tutto in fase gassosa. Si rompono un legame semplice fra azoti, 163 kilojoule per mole, quattro legami fra azoto e idrogeno, circa 391 ciascuno, e un doppio legame fra ossigeni, 498; si formano un triplo legame fra azoti, 946, e quattro legami fra ossigeno e idrogeno, circa 463 ciascuno. Il bilancio è

$$163 + 4 \times 391 + 498 - 946 - 4 \times 463 \simeq -573\un{kJ},$$

vicino ai circa $-579$ che si ricavano dalle entalpie di formazione. Gran parte dell'energia viene dal passaggio dal debole legame semplice fra azoti dell'idrazina al fortissimo triplo legame della molecola di azoto: è la stessa ragione per cui molti esplosivi contengono legami semplici fra atomi di azoto.

## Un dato da guardare con attenzione {#attenzione}

Due valori della tabella meritano un commento. L'entalpia del doppio legame fra carbonio e ossigeno, 736 kilojoule per mole, è una media su molte molecole; nell'anidride carbonica ciascun legame vale circa 799, perché la molecola è stabilizzata dalla risonanza con strutture minori. Il valore del triplo legame, 1072, appartiene al monossido di carbonio, la molecola con il legame più forte di tutta la chimica. Le tabelle di entalpie medie sono strumenti per stime, e chi le usa per calcolare l'energia di una reazione deve accettare errori di qualche decina di kilojoule.

## Domande sui dati {#esercizi}

::: esercizio La regola di Pauling per l'ossigeno [medio]
Usa la regola di Pauling con il legame semplice fra ossigeni, 148 picometri nel perossido di idrogeno, per prevedere la lunghezza di un legame di ordine 1,5 come quelli dell'ozono. Il valore misurato è 128 picometri. Che cosa concludi?
>>> soluzione
$148 - 71 \times \log_{10} 1{,}5 \approx 135$ picometri, sette in più del valore misurato. La regola, ricavata soprattutto per il carbonio, funziona peggio per legami fra atomi con molte coppie solitarie.
:::

::: esercizio Rapporti fra energie [base]
Calcola i rapporti fra le entalpie del legame doppio e del semplice per le coppie C–C, C–N e N–N, e ordinali.
>>> soluzione
C–C: $611/347 \approx 1{,}76$; C–N: $615/305 \approx 2{,}02$; N–N: $418/163 \approx 2{,}56$. Il rapporto cresce con il numero di coppie solitarie che indeboliscono il legame semplice.
:::

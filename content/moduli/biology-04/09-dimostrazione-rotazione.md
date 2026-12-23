---
id: m09
titolo: Da dove vengono le righe rotazionali
sottotitolo: Dalla quantizzazione del momento angolare allo spettro
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:inselberg
concetti: spettroscopia rotazionale; righe spettrali; transizioni molecolari; chimica a bassa temperatura
fonti: C. H. Townes, A. L. Schawlow, Microwave Spectroscopy, McGraw-Hill, 1955, capitoli 1 e 4; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 11 e 17; A. G. G. M. Tielens, The Physics and Chemistry of the Interstellar Medium, Cambridge University Press, 2005, capitoli 4, 6 e 10; Libro della galassia, capitolo «Elementi e molecole della vita nello spazio», sezione «Riconoscere le molecole a distanza»
---

## Il rotatore rigido {#rotatore}

Si consideri una molecola biatomica come due masse $m_1$ e $m_2$ a distanza fissa $r$, libera di ruotare attorno al proprio centro di massa.

Il momento d'inerzia vale

$$I = \mu r^2 , \qquad \mu = \frac{m_1 m_2}{m_1+m_2} ,$$

con $\mu$ la massa ridotta.

L'energia cinetica di rotazione, in funzione del momento angolare $L$, vale

$$E = \frac{L^2}{2I} .$$

## La quantizzazione {#quantizzazione}

La meccanica quantistica impone che il quadrato del momento angolare assuma soltanto i valori

$$L^2 = J(J+1)\hbar^2 , \qquad J = 0, 1, 2, \dots$$

Sostituendo:

$$E_J = \frac{J(J+1)\hbar^2}{2I} = h c B\, J(J+1) ,$$

dove la costante rotazionale, espressa in numeri d'onda, vale

$$B = \frac{h}{8\pi^2 c I} .$$

I livelli si allontanano progressivamente, perché la differenza fra livelli successivi cresce linearmente con $J$.

$$E_J - E_{J-1} = hcB\left[J(J+1) - (J-1)J\right] = 2hcBJ .$$

## Le transizioni permesse {#permesse}

La regola di selezione per lo spettro rotazionale puro è $\Delta J = \pm 1$, e richiede che la molecola abbia un momento di dipolo permanente.

La seconda condizione ha una conseguenza importante. L'idrogeno molecolare è simmetrico, quindi è privo di dipolo e di spettro rotazionale puro.

La specie più abbondante dell'universo resta quindi quasi invisibile nelle nubi fredde, e per questo si usa il monossido di carbonio come tracciante.

Le frequenze delle righe permesse valgono quindi

$$\nu_{J \to J-1} = 2cBJ ,$$

cioè una successione di righe equispaziate con passo $2cB$.

## La distribuzione sui livelli {#distribuzione}

L'intensità di ciascuna riga dipende da quante molecole si trovino nel livello di partenza.

La popolazione relativa segue la distribuzione di Boltzmann, moltiplicata per la degenerazione del livello, che vale $2J+1$:

$$\frac{N_J}{N_0} = (2J+1)\,e^{-hcBJ(J+1)/k_BT} .$$

Il prodotto di un fattore crescente e di uno decrescente dà un massimo, e il livello più popolato si trova derivando:

$$J_{\max} \approx \sqrt{\frac{k_BT}{2hcB}} - \frac{1}{2} .$$

Per il monossido di carbonio, con $B = 1{,}931$ cm⁻¹, a dieci kelvin si ottiene

$$J_{\max} = \sqrt{\frac{1{,}381\times10^{-23} \times 10}{2 \times 6{,}626\times10^{-34} \times 3\times10^{10} \times 1{,}931}} - 0{,}5 = \sqrt{1{,}80} - 0{,}5 = 0{,}84 ,$$

cioè il livello più popolato è $J = 1$.

Il risultato spiega perché nelle nubi fredde si osservi soprattutto la transizione da $J=1$ a $J=0$, mentre nelle regioni calde compaiono le transizioni superiori.

## La misura della temperatura {#temperatura}

La relazione si usa al contrario, e questa è l'applicazione più importante.

Misurando le intensità di due righe della stessa molecola si ricava il rapporto delle popolazioni dei due livelli, e da questo la temperatura:

$$T = \frac{hcB[J_2(J_2+1) - J_1(J_1+1)]}{k_B \ln\left[\frac{(2J_2+1)N_1}{(2J_1+1)N_2}\right]} .$$

Il metodo si chiama diagramma di rotazione e fornisce una temperatura senza alcuna ipotesi sulla distanza o sulla quantità di materia.

L'antenna dell'avamposto lo usa come misura di riferimento, e il registro delle righe riporta il risultato per la nube vicina: $11{,}4 \pm 0{,}6$ kelvin, da sette transizioni del monossido di carbonio e del suo isotopo con carbonio tredici.

## La correzione del rotatore non rigido {#nonrigido}

Il modello assume la distanza fra i nuclei costante, e la rotazione la allunga leggermente per effetto centrifugo.

La correzione aggiunge un termine negativo:

$$E_J = hcB\,J(J+1) - hcD\,J^2(J+1)^2 ,$$

con $D$ la costante di distorsione centrifuga, tipicamente $10^{-6}$ volte $B$.

L'effetto è piccolo per i primi livelli e cresce con la quarta potenza di $J$, quindi diventa misurabile per le transizioni alte.

Sulla prima riga del monossido di carbonio la correzione vale poche parti per milione, quindi lo scarto dello 0,5 per cento trovato nel terzo modulo ha un'altra causa: la vibrazione di punto zero, che allunga in media il legame rispetto alla distanza di equilibrio.

Per le identificazioni, la distorsione centrifuga è una risorsa: due molecole con costanti rotazionali simili hanno distorsioni diverse, quindi le loro successioni di righe divergono alle alte frequenze.

## Domande {#esercizi}

::: esercizio L'idrogeno invisibile [medio]
Perché l'idrogeno molecolare non ha spettro rotazionale puro?
>>> soluzione
Perché è una molecola simmetrica, priva di momento di dipolo permanente, che è la condizione necessaria perché le transizioni rotazionali siano permesse.
:::

::: esercizio I livelli non equispaziati [base]
Perché i livelli rotazionali si allontanano al crescere di $J$?
>>> soluzione
Perché l'energia vale $hcBJ(J+1)$, quindi la differenza fra livelli successivi vale $2hcBJ$, che cresce linearmente con $J$.
:::

::: esercizio Il livello più popolato [avanzato]
Calcola $J_{\max}$ per il monossido di carbonio a 10 K, con $B = 1{,}931$ cm⁻¹.
>>> soluzione
$J_{\max} = \sqrt{k_BT/(2hcB)} - 1/2 = \sqrt{1{,}381\times10^{-22}/(7{,}68\times10^{-23})} - 0{,}5 = \sqrt{1{,}80} - 0{,}5 = 0{,}84$, quindi il livello 1.
:::

::: esercizio La distorsione come risorsa [avanzato]
Perché la distorsione centrifuga aiuta a distinguere due molecole simili?
>>> soluzione
Perché cresce con la quarta potenza di $J$ e dipende dalla rigidità del legame, quindi due molecole con costanti rotazionali quasi uguali hanno successioni di righe che divergono progressivamente alle frequenze alte.
:::

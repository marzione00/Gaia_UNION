---
id: m05
titolo: Il calore del travertino
sottotitolo: Esperimento di calorimetria di miscela alle terrazze di travertino, dove un campione di roccia scaldato nella vasca di una sorgente a centocinquanta gradi viene immerso nell'acqua fresca di un thermos, per misurarne il calore specifico, tarare il recipiente, correggere le perdite in un ambiente più caldo dell'esperimento e confrontare il risultato con la legge di Dulong e Petit
tipo: esperimento
livello: applica
minuti: 40
luogo: raro:travertino
concetti: calorimetria e bilancio energetico; calore specifico e capacità termica; legge di Dulong-Petit; raffreddamento di Newton
fonti: Libro della galassia, capitolo «Calore e capacità termica», paragrafi «Capacità termica, calore specifico e cambiamenti di fase» e «Attività sperimentale: Calorimetria di miscela»
c-cc: (0.2*4180*(70-49.3)/(49.3-30))-0.2*4180
c-cs: (0.4*4180+60)*(43.0-30)/(0.25*(150-43.0))
c-dp: 5*3*8.314/0.1001
c-rd: (0.4*4180+60)*(43.0-30)/(0.25*(150-43.0))/(5*3*8.314/0.1001)*100
---
## Le terrazze {#terrazze}

Le Terrazze di Davel sono una scalinata di vasche bianche sul fianco di una collina, costruite in migliaia d'anni dal carbonato di calcio che l'acqua di una sorgente calda deposita raffreddandosi. L'acqua esce dalla roccia a circa 150 °C, liquida grazie alla pressione dell'atmosfera, e scende di vasca in vasca fino a raggiungere la temperatura dell'aria, {{Tc|0}} gradi, nelle vasche più basse.

Lukas Steiner vuole misurare il calore specifico del travertino, la roccia delle terrazze. Itzel Ramírez gli ha dato un campione di 250 grammi, un cilindretto tagliato con la sega, e Lukas ha portato un thermos, un termometro elettronico, una bilancia e un filo d'acciaio. L'idea è quella della calorimetria di miscela: scaldare il campione a una temperatura nota, immergerlo in una quantità nota d'acqua più fredda e misurare la temperatura finale.

## La taratura del thermos {#taratura}

Il thermos stesso assorbe calore, e prima di tutto Lukas deve sapere quanto. Lo fa con una prova di taratura. Versa nel thermos 200 grammi d'acqua a 30 °C, presa dal circuito fresco della colonia, aspetta che pareti e acqua siano in equilibrio, poi aggiunge 200 grammi d'acqua a 70 °C. La temperatura finale si stabilizza a 49,3 °C.

Senza il thermos, l'acqua si sarebbe fermata a 50 °C, a metà strada. La differenza è il calore assorbito dalle pareti. Dal bilancio

$$0{,}2 \times 4180 \times (70 - 49{,}3) = (0{,}2 \times 4180 + C_\text{cal}) \times (49{,}3 - 30)$$

Lukas ricava una capacità termica del thermos di circa {{cc|0}} J/K: il recipiente si comporta come una quindicina di grammi d'acqua in più.

## La misura {#misura}

Lukas appende il campione al filo d'acciaio e lo immerge in una vasca alta delle terrazze, vicino alla bocca della sorgente, dove il termometro segna 150 °C. Lo lascia lì un quarto d'ora, perché tutto il cilindretto arrivi alla temperatura dell'acqua. Intanto versa nel thermos 400 grammi d'acqua a 30 °C.

Poi estrae il campione e lo cala nel thermos in meno di due secondi, chiude il tappo e agita piano. La temperatura sale in fretta e si stabilizza a 43,0 °C.

Il bilancio di calorimetria dice che il calore ceduto dal campione è uguale a quello ricevuto dall'acqua e dal thermos:

$$m_s\,c_s\,(150 - T_f) = (m_w c_w + C_\text{cal})(T_f - 30).$$

Con $m_s = 0{,}25$ kg, $m_w = 0{,}40$ kg, $C_\text{cal} \approx 60$ J/K e $T_f = 43{,}0$ °C si ottiene

$$c_s = \frac{(0{,}40 \times 4180 + 60)(43{,}0 - 30)}{0{,}25\,(150 - 43{,}0)} \approx {{cs|0}}\ \text{J/(kg·K)}.$$

Le tabelle danno per il carbonato di calcio, a queste temperature, valori fra 800 e 900 J/(kg·K). La misura di Lukas è nell'intervallo giusto.

## Le correzioni {#correzioni}

Itzel guarda i dati e chiede a Lukas di pensare a tre fonti d'errore, tutte legate a un fatto insolito: l'esperimento si svolge in un ambiente più caldo dell'acqua del thermos.

La prima è il trasferimento. Nei due secondi fra la vasca e il thermos, il campione a 150 °C attraversa un'aria a {{Tc|0}} gradi densa e ventosa, e perde calore per convezione molto più in fretta che nell'aria terrestre. Il campione arriva nel thermos un poco più freddo di 150 °C, e il calore specifico misurato risulta un poco più basso del vero. Per ridurre l'errore il thermos va tenuto accanto alla vasca, e il passaggio dev'essere il più rapido possibile.

La seconda è la deriva. Il thermos isola bene, ma l'aria esterna è a {{Tc|0}} gradi, e l'acqua al suo interno, più fredda, riceve un poco di calore dall'esterno per tutto il tempo dell'esperimento. Lukas registra la temperatura per cinque minuti prima e dieci minuti dopo l'immersione: prima sale di circa 0,05 gradi al minuto, dopo di circa 0,04. Prolungando le due rette fino all'istante dell'immersione si ottiene la temperatura finale che si avrebbe senza deriva, qualche centesimo di grado più bassa di quella letta. È il metodo usato in tutti i laboratori di calorimetria.

La terza è l'acqua che il campione porta con sé. Il travertino è poroso, e il cilindretto esce dalla vasca bagnato, con qualche goccia d'acqua a 150 °C nei pori e sulla superficie. Quelle gocce cedono anch'esse calore, e fanno sembrare il calore specifico più grande del vero. Pesare il campione bagnato e asciutto permette di stimare quanta acqua porta, e di correggere il bilancio.

## Il confronto con Dulong e Petit {#dulong}

Nel 1819 i francesi Pierre Louis Dulong e Alexis Thérèse Petit osservarono che, per molti elementi solidi, il prodotto del calore specifico per la massa atomica è quasi lo stesso: circa 25 J/(mol·K), cioè $3R$ per ogni mole di atomi. La regola si spiega con l'equipartizione, come mostra il modulo dimostrativo.

Lukas prova ad applicarla al travertino. Una mole di carbonato di calcio, CaCO₃, contiene cinque moli di atomi e ha una massa di circa 100 grammi. Secondo Dulong e Petit dovrebbe avere un calore specifico di circa $5 \times 3R/0{,}1 \approx {{dp|0}}$ J/(kg·K). Il valore misurato è appena il {{rd|0}} per cento di quello previsto.

La differenza è istruttiva. Gli atomi leggeri del carbonio e dell'ossigeno, legati con forza, vibrano a frequenze così alte che, a queste temperature, molti dei loro modi di vibrazione ricevono poca energia. È la stessa ragione per cui il diamante, fatto soltanto di carbonio, ha un calore specifico molto basso a temperatura ambiente: un enigma che Einstein risolse nel 1907.

## Riassunto {#riassunto}

La calorimetria di miscela misura il calore specifico di un campione immergendolo, caldo, in una quantità nota d'acqua più fredda, e usando il bilancio fra calore ceduto e calore ricevuto. Il recipiente va tarato con una prova fra acque a temperature diverse, che ne dà la capacità termica. Per il travertino delle terrazze la misura dà circa {{cs|0}} J/(kg·K). Le correzioni principali riguardano il calore perso nel trasferimento, la deriva dovuta all'ambiente e l'acqua trattenuta dal campione poroso. Il valore misurato è più basso di quello previsto dalla legge di Dulong e Petit, perché le vibrazioni degli atomi leggeri sono eccitate soltanto in parte.

## Domande di controllo {#controllo}

::: esercizio Senza il thermos [base]
Se Lukas avesse trascurato la capacità termica del thermos, il calore specifico calcolato sarebbe stato maggiore o minore?
>>> soluzione
Minore. Il calore assorbito dal thermos verrebbe ignorato, e il campione sembrerebbe aver ceduto meno calore di quanto ha fatto davvero.
:::

::: esercizio Un campione di ferro [medio]
Un campione di ferro da 250 g, con $c = 450$ J/(kg·K), scaldato a 150 °C, viene immerso nelle stesse condizioni. Quale temperatura finale si aspetta?
>>> soluzione
$0{,}25 \times 450 \times (150 - T) = 1732 \times (T - 30)$, da cui $T = (16\,875 + 51\,960)/1844{,}5 \approx 37{,}3$ °C.
:::

::: esercizio La deriva [medio]
Perché nell'esperimento di Lukas la deriva fa salire la temperatura del thermos, mentre in un laboratorio terrestre, con l'acqua più calda dell'ambiente, la fa scendere?
>>> soluzione
Il calore passa sempre dal corpo più caldo al più freddo. Qui l'ambiente è più caldo dell'acqua, e il thermos riceve calore; in un laboratorio terrestre l'acqua calda ne cede all'ambiente più freddo.
:::

::: esercizio Il rame secondo Dulong e Petit [avanzato]
Stima il calore specifico del rame, con una massa molare di 63,5 g/mol, con la legge di Dulong e Petit, e confrontalo con il valore misurato di circa 385 J/(kg·K).
>>> soluzione
$3R/0{,}0635 \approx 393$ J/(kg·K), a circa il 2 per cento dal valore misurato: per un metallo come il rame la legge funziona bene già a temperatura ambiente.
:::

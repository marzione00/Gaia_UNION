---
id: m03
titolo: Palloni, chiatte e pesi che cadono
sottotitolo: Capitolo di campo all'avamposto sul lago termale, raggiunto ogni settimana da un dirigibile da carico, sul galleggiamento nei gas, sulla stabilità di un corpo che galleggia, con il baricentro, il centro di spinta e il metacentro, e sul peso efficace che decide la velocità con cui un corpo affonda
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: aerostati; galleggiamento nei gas; peso efficace; velocità limite di un corpo immerso; baricentro e centro di spinta; stabilità del galleggiamento; metacentro
fonti: Libro della galassia, capitolo «Galleggiamento e Archimede», paragrafi «Spinta di Archimede e peso efficace», «Palloni e aria» e «Stabilità di un corpo che galleggia»; P. Bouguer, Traité du navire (Parigi, 1746), sul metacentro
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-rhe: pPa*0.004/(8.314*T)
c-rh2: pPa*0.002/(8.314*T)
c-lhe: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)-pPa*0.004/(8.314*T)
c-lh2: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)-pPa*0.002/(8.314*T)
c-lha: pPa*(co2*0.044+(1-co2)*0.028)/8.314*(1/T-1/393.15)
c-vhe: 5000/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)-pPa*0.004/(8.314*T))
c-ve: 5000/(1.225-0.169)
c-bm: 6^2/(12*1)
c-ml: 11340*pi/6*0.02^3
c-we: (11340*pi/6*0.02^3-968*pi/6*0.02^3)*g
c-vt: sqrt(2*(11340*pi/6*0.02^3-968*pi/6*0.02^3)*g/(0.47*968*pi*0.01^2))
c-vte: sqrt(2*(11340*pi/6*0.02^3-1000*pi/6*0.02^3)*9.81/(0.47*1000*pi*0.01^2))
---
## Il dirigibile del giovedì {#dirigibile}

L'avamposto sul lago termale è un gruppo di blocchi su piloni sulla sponda di un lago d'acqua calda, a due giorni di cammino da {{colonia}} attraverso un altopiano di lava. Nessuna strada lo raggiunge: ogni giovedì un dirigibile da carico vi porta le scorte, e riporta indietro i campioni di minerali che l'avamposto estrae dal fondo del lago con una chiatta. Amara Diallo, che comanda il dirigibile, accetta di portare con sé Tamar Ben-David, a patto che durante il volo faccia i conti della spinta.

## Volare in un'aria calda {#volare}

Un pallone vola per la stessa ragione per cui un pezzo di legno galleggia: il volume del pallone sposta un peso d'aria maggiore del peso del pallone. La spinta dell'aria su un volume $V$ vale $\rho_\text{aria} V g$; il peso del gas che lo riempie vale $\rho_\text{gas} V g$. Il carico che il gas può sollevare, involucro compreso, è la differenza:

$$m_\text{max} = (\rho_\text{aria} - \rho_\text{gas})\,V.$$

La gravità si semplifica di nuovo, e il carico dipende soltanto dalla differenza di densità fra l'aria e il gas. Sul pianeta l'aria è calda e rarefatta, con una densità di circa {{ra|3}} kg/m³. Il dirigibile di Amara è gonfiato con elio, che alla stessa pressione e temperatura ha una densità di circa {{rhe|3}} kg/m³. Ogni metro cubo di elio solleva quindi circa {{lhe|3}} kg. Con l'idrogeno, densità {{rh2|3}} kg/m³, solleverebbe {{lh2|3}} kg, appena di più.

Sulla Terra, al livello del mare, un metro cubo di elio solleva più di un chilogrammo. Sul pianeta l'aria leggera riduce la portata di ogni metro cubo di quasi il quaranta per cento, e per sollevare cinque tonnellate di carico e di struttura il dirigibile ha bisogno di circa {{vhe|0}} metri cubi di elio, contro i {{ve|0}} che basterebbero sulla Terra.

Le mongolfiere sono ancora meno adatte al pianeta. Una mongolfiera vola scaldando l'aria al suo interno: l'aria calda, alla stessa pressione, è meno densa di quella fredda. Ma sul pianeta l'aria esterna è già a {{Tc|0}} gradi. Scaldando l'interno fino a 120 gradi, il massimo che il tessuto sopporta, la differenza di densità è di appena {{lha|3}} kg per metro cubo, circa un quinto di quella che si ottiene sulla Terra con la stessa temperatura interna e l'aria esterna fresca. Una mongolfiera del pianeta dovrebbe essere cinque volte più grande di una terrestre per portare lo stesso carico.

## La quota di volo {#quota}

Un pallone sale finché la spinta supera il peso, e la spinta diminuisce salendo, perché l'aria diventa più rarefatta. Un pallone sonda con l'involucro elastico continua a gonfiarsi mentre sale, perché la pressione esterna diminuisce, finché l'involucro scoppia; un dirigibile con un involucro rigido, come quello di Amara, raggiunge una quota di equilibrio dove la spinta, ridotta, uguaglia il peso. Per scendere, Amara comprime una parte dell'elio in serbatoi, riducendo il volume del gas e quindi la spinta; per salire, lo rilascia o getta zavorra d'acqua.

## La chiatta del lago {#chiatta}

All'avamposto, Tamar sale sulla chiatta che draga il fondo del lago. È uno scafo piatto e largo, lungo dodici metri, largo sei, con una gru sul ponte. Il capo dell'avamposto le spiega che la chiatta galleggerebbe anche con il doppio del carico, e che il suo problema è la stabilità: con la gru che solleva un carico pesante di lato, la chiatta potrebbe ribaltarsi.

Un corpo che galleggia è soggetto a due forze: il peso, applicato al baricentro $G$, e la spinta, applicata al centro di spinta $B$, il baricentro del volume d'acqua spostato. All'equilibrio le due forze sono uguali, opposte e sulla stessa verticale. Per un corpo del tutto immerso, come un sommergibile, l'equilibrio è stabile se il baricentro sta sotto il centro di spinta: inclinando il corpo, le due forze formano una coppia che lo raddrizza.

Per un corpo che galleggia in superficie la situazione è più interessante. Quando la chiatta si inclina, la forma della parte immersa cambia: un lato affonda, l'altro emerge, e il centro di spinta si sposta verso il lato immerso. La nuova verticale della spinta incrocia l'asse di simmetria della chiatta in un punto, il metacentro $M$. Se il metacentro sta sopra il baricentro, la coppia fra peso e spinta raddrizza la chiatta; se sta sotto, la rovescia. La distanza fra $G$ e $M$, l'altezza metacentrica, misura la stabilità.

Per piccole inclinazioni, la distanza fra il centro di spinta e il metacentro vale $BM = I/V$, dove $I$ è il momento d'inerzia geometrico della sezione di galleggiamento attorno all'asse longitudinale e $V$ il volume immerso. Per uno scafo a scatola largo $b$ e immerso per un tratto $d$, il conto dà $BM = b^2/(12d)$: per la chiatta, larga 6 metri e immersa per un metro, circa {{bm|1}} metri. Uno scafo largo è molto stabile, perché la larghezza entra al quadrato. Il metacentro fu introdotto a metà del Settecento dall'idrografo francese Pierre Bouguer nel suo trattato sulle navi, e il suo calcolo è ancora oggi il primo che si fa per uno scafo nuovo.

La gru alza il baricentro: un carico sollevato in cima al braccio agisce, per la stabilità, come se fosse appeso al bozzello, e un carico che oscilla sposta il baricentro di lato. Per questo il capo dell'avamposto vieta di sollevare carichi con il braccio esteso quando il lago è mosso.

La storia navale conosce molti esempi di navi troppo alte. Il più celebre è il galeone svedese Vasa, varato con due ponti di cannoni pesanti: il 10 agosto 1628, appena uscito nel porto di Stoccolma per il viaggio inaugurale, una raffica di vento lo inclinò, l'acqua entrò dai portelli aperti dei cannoni e la nave affondò dopo pochi minuti di navigazione. Il suo baricentro era troppo alto, e la sua altezza metacentrica troppo piccola. Il relitto fu recuperato nel 1961 ed è oggi esposto in un museo di Stoccolma.

## Il peso che affonda {#affonda}

L'ultima lezione della giornata riguarda lo scandaglio della chiatta, un peso di piombo legato a una sagola graduata, che serve a misurare la profondità del lago. Tamar si chiede con quale velocità scenda. Un corpo che affonda in un fluido è spinto in basso dal peso, in alto dalla spinta e dalla resistenza del fluido, che cresce con la velocità. La differenza fra peso e spinta è il peso efficace,

$$W_\text{eff} = (m - \rho_f V)\,g,$$

e il corpo accelera finché la resistenza non lo uguaglia. Da quel momento scende a velocità costante, la velocità limite. Per una sfera abbastanza grande e veloce, in cui la resistenza cresce con il quadrato della velocità, la velocità limite vale

$$v_t = \sqrt{\frac{2\,W_\text{eff}}{C_D\,\rho_f\,A}},$$

dove $A$ è la sezione della sfera e $C_D$, circa 0,47, il suo coefficiente di resistenza. Per una sfera di piombo di 2 centimetri di diametro, con una massa di circa {{ml|3}} kg, il peso efficace nell'acqua del lago vale circa {{we|2}} N, e la velocità limite circa {{vt|1}} m/s. Sulla Terra, nell'acqua fredda, la stessa sfera scenderebbe a circa {{vte|1}} m/s: la gravità maggiore del pianeta accelera la caduta, e l'acqua calda, meno densa, la frena un poco di meno.

## Salire e scendere nell'acqua {#zavorra}

Sulla chiatta c'è anche un piccolo robot subacqueo, che l'avamposto usa per ispezionare il fondo del lago. Per scendere e risalire senza consumare energia nelle eliche, il robot fa ciò che fa il dirigibile nell'aria: cambia la propria densità media. Al suo interno c'è una sacca elastica che una pompa riempie d'acqua o d'olio, prelevandolo da un serbatoio rigido: quando la sacca esterna si sgonfia, il volume del robot diminuisce, la spinta cala e il robot affonda; quando si gonfia, il robot risale. I sommergibili usano casse di zavorra che si riempiono d'acqua o si svuotano con aria compressa; i pesci, una vescica piena di gas.

Tamar riconosce lo stesso principio in un giocattolo che ha costruito a scuola: il diavoletto di Cartesio, una fialetta capovolta con una bolla d'aria, che galleggia in una bottiglia piena d'acqua. Stringendo la bottiglia, la pressione cresce in tutta l'acqua, la bolla si comprime, la fialetta sposta meno acqua e affonda; lasciando la presa, la bolla si espande e la fialetta risale. Il giocattolo fu descritto a metà del Seicento, negli stessi anni in cui Pascal studiava la pressione dell'aria, ed è un esperimento in cui la spinta di Archimede e il principio di Pascal lavorano insieme.

## Riassunto {#riassunto}

Un pallone vola se il peso dell'aria che sposta supera il suo peso, e il carico che può sollevare dipende dalla differenza fra la densità dell'aria e quella del gas, indipendentemente dalla gravità. Sul pianeta l'aria calda e leggera riduce la portata dei palloni a gas e rende le mongolfiere quasi inutili. Un corpo che galleggia è stabile se il metacentro sta sopra il baricentro; la distanza fra il centro di spinta e il metacentro cresce con il quadrato della larghezza dello scafo, e un baricentro alto rende instabile anche uno scafo largo. Un corpo che affonda raggiunge una velocità limite che dipende dal peso efficace, la differenza fra peso e spinta, e dalla resistenza del fluido.

## Domande di controllo {#controllo}

::: esercizio Il pallone della scuola [base]
Un palloncino di elio da 10 litri, sul pianeta, quanto carico può sollevare, involucro compreso?
>>> soluzione
$m = (\rho_\text{aria} - \rho_\text{He})V \approx {{lhe|3}} \times 0{,}010 \approx 6{,}5$ grammi.
:::

::: esercizio La chiatta più stretta [medio]
Se la chiatta fosse larga 3 metri invece di 6, a parità di immersione, quanto varrebbe la distanza fra centro di spinta e metacentro?
>>> soluzione
$BM = b^2/(12d) = 9/12 = 0{,}75$ m, un quarto del valore per la chiatta larga: la stabilità cala con il quadrato della larghezza.
:::

::: esercizio La sfera che sale [avanzato]
Una sfera di plastica di densità 500 kg/m³ viene liberata sul fondo del lago. In quale verso agisce il peso efficace, e che cosa accade?
>>> soluzione
Il peso efficace $(m - \rho_f V)g$ è negativo, cioè rivolto verso l'alto, perché la sfera è meno densa dell'acqua: la sfera sale, accelera fino a una velocità limite e risale fino alla superficie, dove galleggia.
:::

---
id: m10
titolo: La pinza che abbraccia il cavo
sottotitolo: Strumento portato nella miniera di Arri, dove una pinza amperometrica chiusa attorno ai cavi dei nastri trasportatori misura la corrente senza toccare il rame, per capire come un anello di ferrite e un sensore di Hall applicano la legge di Ampère, perché la posizione del cavo dentro la pinza non conta e come la stessa pinza, chiusa attorno ai due conduttori, scopre una dispersione verso terra
tipo: strumento
livello: applica
minuti: 35
luogo: sito:miniera
concetti: legge di Ampère; solenoidi e toroidi; campo di un filo e di una spira
fonti: Libro della galassia, capitolo «Correnti, dipoli e dinamo dei pianeti», paragrafi «Correnti che generano campi: la legge di Biot-Savart» e «La legge di Ampère»; per la sezione sul sensore di Hall, il capitolo «Particelle cariche nei campi magnetici», paragrafo «L'effetto Hall»
---
## Il nastro che rallenta {#nastro}

La miniera di Arri estrae minerale di rame da una collina a est di {{colonia}}, e un nastro trasportatore lungo mezzo chilometro porta il materiale dalla galleria al frantoio. Da qualche giorno il nastro rallenta nelle ore più calde, e il motore si scalda. Rosalba Fumagalli scende in galleria con Edoardo Caprioli e una pinza amperometrica: uno strumento a forma di tenaglia, con due ganasce che si aprono e si richiudono attorno a un cavo, e un display sul manico. Rosalba chiude la pinza attorno a uno dei conduttori che alimentano il motore, e il display segna 86 ampere. Senza staccare un filo, senza toccare il rame.

## Che cosa c'è dentro le ganasce {#dentro}

Rosalba apre la pinza e mostra a Edoardo come è fatta. Le due ganasce, quando si chiudono, formano un anello di ferrite, un materiale magnetico che si magnetizza facilmente e concentra al suo interno le linee del campo. In un punto l'anello è interrotto da una fessura di due millimetri, e nella fessura sta un piccolo sensore di Hall, una lamina di semiconduttore che dà una tensione proporzionale al campo magnetico che la attraversa. La corrente nel cavo produce un campo che gira attorno al cavo; la ferrite raccoglie quel campo e lo convoglia attraverso la fessura; il sensore lo misura, e l'elettronica converte il campo in corrente.

## La legge di Ampère nella ferrite {#ampere}

Edoardo chiede come faccia lo strumento a conoscere la corrente dal campo, se il campo di un filo dipende dalla distanza. Rosalba gli risponde con la legge di Ampère. Lungo l'anello, la circuitazione della grandezza che misura la spinta magnetica, il campo diviso per la permeabilità del materiale, è uguale alla corrente racchiusa. Nella ferrite il materiale è così permeabile che la spinta necessaria a farvi passare le linee è quasi nulla, e quasi tutta la circuitazione si concentra nella fessura, dove c'è aria. Se la fessura è larga $g$, la legge dà

$$\frac{B_{\rm f}}{\mu_0}\,g \approx I, \qquad B_{\rm f} \approx \frac{\mu_0 I}{g}.$$

Il campo nella fessura dipende soltanto dalla corrente racchiusa e dalla larghezza della fessura. Con 86 ampere e due millimetri, Edoardo trova circa 54 millitesla. Senza la ferrite, a un centimetro dal cavo, il campo sarebbe di circa 1,7 millitesla: l'anello lo moltiplica per una trentina di volte, e lo rende indipendente da come il cavo sta dentro la pinza.

## La posizione non conta {#posizione}

Rosalba sposta la pinza in modo che il cavo stia appoggiato contro una ganascia, poi contro l'altra, poi al centro. La lettura resta 86 ampere. È la proprietà più utile della legge di Ampère: la circuitazione lungo l'anello dipende soltanto dalla corrente che lo attraversa, qualunque sia il punto in cui passa. Un cavo più vicino a una parte dell'anello produce lì un campo più intenso e altrove uno più debole, e la somma lungo il percorso chiuso resta la stessa. Edoardo prova anche a chiudere la pinza vicino a un altro cavo, lasciandolo fuori dalle ganasce: la lettura resta quasi zero, perché le correnti esterne all'anello danno circuitazione nulla.

## La pinza attorno a tutto il cavo {#entrambi}

Edoardo, per fare in fretta, chiude la pinza attorno al cavo completo, con i due conduttori di andata e di ritorno sotto la stessa guaina. Il display segna 0,0. Le due correnti attraversano l'anello in versi opposti, e la corrente totale racchiusa è nulla. Rosalba gli spiega che questo errore, comune fra chi usa la pinza le prime volte, diventa un metodo prezioso se fatto apposta. Se tutta la corrente che va al motore torna indietro per il conduttore di ritorno, la pinza attorno ai due conduttori legge zero. Se una parte della corrente si disperde verso terra, per esempio attraverso l'isolamento umido o danneggiato di un avvolgimento, la pinza legge la differenza. Rosalba ripete la misura con la scala più sensibile: 0,34 ampere. Una dispersione di un terzo di ampere è troppo grande per un motore sano.

## La causa {#causa}

Rosalba fa fermare il nastro e apre la scatola dei collegamenti del motore. L'isolamento di un avvolgimento è annerito in un punto: il calore delle ore più calde, sommato a quello del motore sotto sforzo, lo ha degradato, e la corrente filtra verso la carcassa, collegata a terra. La perdita spiega il riscaldamento e il rallentamento. Gli interruttori differenziali delle case del borgo funzionano con lo stesso principio della pinza chiusa attorno ai due conduttori: un anello magnetico abbraccia andata e ritorno, e se la differenza supera pochi centesimi di ampere l'interruttore apre il circuito, prima che una dispersione attraverso il corpo di una persona diventi pericolosa.

## La pinza vede anche il pianeta {#pianeta}

Mentre risalgono verso l'uscita, Edoardo fa un conto sulla sensibilità. Nella fessura il campo cresce di circa 0,63 millitesla per ogni ampere, e per leggere un decimo di ampere il sensore deve distinguere 63 microtesla, poco più del campo del pianeta. Rosalba conferma che il campo del pianeta entra nella misura: l'anello di ferrite raccoglie anche le sue linee e le concentra nella fessura, in misura diversa secondo come è orientata la pinza. Per questo, nelle misure di corrente continua, la pinza va azzerata con le ganasce chiuse e senza cavo, tenendola orientata come durante la misura. Se la si gira dopo l'azzeramento, la lettura si sposta di qualche decimo di ampere anche senza corrente. Per la dispersione del motore, un terzo di ampere, Rosalba ha ripetuto la misura tre volte, azzerando ogni volta la pinza nella stessa posizione, e ha preso la media.

## I limiti della pinza {#limiti}

Rosalba elenca i limiti dello strumento. La ferrite si satura: sopra qualche decimo di tesla smette di magnetizzarsi di più, e con una fessura di due millimetri la pinza misura correttamente fino a qualche centinaio di ampere. Il sensore di Hall ha uno zero che si sposta con la temperatura, e per le correnti continue la pinza va azzerata a ganasce chiuse senza cavo, prima di ogni misura. Le ganasce devono chiudersi bene: una seconda fessura, anche di pochi decimi di millimetro, riduce il campo misurato. Per le correnti alternate molto grandi si usano anche bobine flessibili senza ferro, avvolte a toroide attorno al conduttore, che sfruttano l'induzione, un fenomeno che si studierà più avanti.

## Riassunto {#riassunto}

Una pinza amperometrica racchiude il conduttore in un anello di ferrite con una fessura, dove un sensore di Hall misura il campo. Per la legge di Ampère, con un materiale molto permeabile la circuitazione si concentra nella fessura e il campo vale circa $\mu_0 I/g$: dipende soltanto dalla corrente racchiusa e non dalla posizione del cavo nelle ganasce. Le correnti esterne all'anello non contribuiscono. Chiusa attorno ai due conduttori di un circuito, la pinza legge la differenza fra andata e ritorno, cioè la corrente dispersa verso terra, lo stesso principio degli interruttori differenziali.

## Domande di controllo {#controllo}

::: esercizio Il campo nella fessura [base]
Quale campo c'è nella fessura di 2,0 mm di una pinza chiusa attorno a un conduttore che porta 86 A?
>>> soluzione
$B \approx \mu_0 I/g = 4\pi\times10^{-7}\times86/0{,}0020 \approx 5{,}4\times10^{-2}$ T, circa 54 mT.
:::

::: esercizio La corrente massima [medio]
Se la ferrite si satura a 0,35 T, quale corrente massima può misurare la pinza con la fessura di 2,0 mm?
>>> soluzione
$I_{\max} \approx B_{\rm sat}\,g/\mu_0 = 0{,}35\times0{,}0020/(4\pi\times10^{-7}) \approx 560$ A.
:::

::: esercizio Il cavo a tre conduttori [avanzato]
Un cavo contiene tre conduttori: il primo porta 40 A verso il motore, il secondo 25 A verso il motore e il terzo 64,7 A di ritorno. Che cosa legge la pinza chiusa attorno al cavo intero, e che cosa significa?
>>> soluzione
La corrente racchiusa vale $40 + 25 - 64{,}7 = 0{,}3$ A: la pinza legge 0,3 A, la corrente che non torna per il cavo e si disperde verso terra.
:::

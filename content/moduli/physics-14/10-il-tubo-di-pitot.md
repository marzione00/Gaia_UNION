---
id: m10
titolo: Il tubo di Pitot
sottotitolo: Biografia di uno strumento, dal tubo ricurvo con cui Henri Pitot misurò la corrente della Senna nel 1732 alla sonda che misura la velocità degli aerei, letta nel registro di una sonda di discesa precipitata vicino alla colonia
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: equazione di Bernoulli; effetto Venturi; manometri e barometri; pressione assoluta e relativa; limiti del fluido ideale
fonti: Libro della galassia, capitolo «Fluidi e pressione», paragrafo «Fluidi in moto: applicazioni dell'equazione di Bernoulli»; H. Pitot, «Description d'une machine pour mesurer la vitesse des eaux courantes», Histoire de l'Académie royale des sciences (Parigi, 1732)
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-qd: 0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*20^2
c-hd: 0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*20^2/(1000*g)*100
c-ve: sqrt(2*0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*20^2/1.225)
c-vs: sqrt(2*900/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
c-hr: 0.5*1000*0.8^2/(1000*g)*100
---
## La sonda {#sonda}

A sud di {{colonia}}, in una conca di sabbia fine, giace ciò che resta di una sonda di discesa, lanciata dall'orbita negli anni dell'esplorazione per misurare l'atmosfera del pianeta prima dell'arrivo dei coloni. Il paracadute strappato è ancora impigliato fra le rocce; il guscio, ammaccato, conserva nel muso un tubicino di metallo sporgente, piegato ad angolo retto, con un foro rivolto in avanti. Jonah Petrakis lo riconosce: è un tubo di Pitot, lo strumento che la sonda usava per misurare la propria velocità rispetto all'aria. Lieke Vermeulen, che ha recuperato la memoria della sonda anni fa, gli mostra il registro delle ultime misure.

## L'idea di Pitot {#pitot}

Nel 1732 l'ingegnere francese Henri Pitot presentò all'Accademia delle scienze di Parigi un dispositivo semplice per misurare la velocità della corrente di un fiume: un tubo di vetro piegato ad angolo retto, con l'estremità inferiore immersa nell'acqua e rivolta contro la corrente, e quella superiore verticale, sopra il pelo dell'acqua. L'acqua che entra nel tubo si ferma, e sale nel tratto verticale oltre il livello del fiume. Pitot usò il dispositivo per misurare la corrente della Senna, a Parigi, a diverse profondità.

Il principio si capisce con l'equazione di Bernoulli, che Daniel Bernoulli avrebbe pubblicato sei anni dopo. Un filetto d'acqua che arriva con velocità $v$ verso l'imboccatura del tubo vi si arresta, e nel punto di arresto, il punto di ristagno, la sua energia cinetica si è trasformata in pressione:

$$p_0 = p + \tfrac12 \rho v^2.$$

La pressione di ristagno $p_0$ supera la pressione statica $p$ del fiume della pressione dinamica $\tfrac12 \rho v^2$, e l'acqua nel tubo sale sopra il pelo libero di un'altezza $h = v^2/(2g)$. Per una corrente di 0,8 m/s, sul pianeta, il dislivello è di circa {{hr|1}} centimetri: misurando $h$ si ricava $v = \sqrt{2gh}$, la stessa formula di Torricelli letta all'inverso.

## Dal fiume all'aria {#aria}

Per l'aria, il tubo di Pitot va combinato con una seconda presa, laterale, che misura la pressione statica dell'aria che scorre accanto allo strumento, senza fermarla. La differenza fra la pressione di ristagno e quella statica, misurata da un manometro, dà la pressione dinamica, e da questa la velocità:

$$v = \sqrt{\frac{2(p_0 - p)}{\rho}}.$$

Nel corso dell'Ottocento e del Novecento lo strumento fu perfezionato più volte, fino al tubo combinato, con la presa frontale e le prese laterali nello stesso corpo affusolato, che oggi sporge dal muso o dalle ali di quasi tutti gli aerei. Gli strumenti di bordo trasformano la differenza di pressione nella velocità che il pilota legge sul quadrante.

## La densità che manca {#densita}

La formula contiene un dettaglio importante: la densità dell'aria. Un drone della colonia che vola a 20 metri al secondo, nell'aria densa del pianeta, produce nel suo tubo di Pitot una pressione dinamica di circa {{qd|0}} pascal, che un manometro ad acqua tradurrebbe in circa {{hd|1}} centimetri di dislivello. Sulla Terra, al livello del mare, la stessa pressione dinamica corrisponderebbe a una velocità di circa {{ve|1}} m/s, perché l'aria è meno densa.

Gli aerei terrestri convivono da sempre con questo problema. Il quadrante principale degli aerei mostra una velocità indicata, calcolata con la densità dell'aria al livello del mare; in quota, dove l'aria è più rarefatta, la velocità vera rispetto all'aria è più alta di quella indicata. La velocità indicata, però, ha un pregio: misura direttamente la pressione dinamica, cioè la grandezza da cui dipendono la portanza delle ali e la resistenza dell'aria. Un pilota che vola a una certa velocità indicata sa come risponderà l'aereo, qualunque sia la quota.

## Il registro della sonda {#registro}

Il registro della sonda copre gli ultimi minuti della discesa. Sotto il paracadute, il tubo di Pitot misura una pressione dinamica di circa 900 pascal, e la sonda calcola la sua velocità rispetto all'aria, circa {{vs|0}} m/s, una discesa regolare. Poi, a due chilometri dal suolo, la pressione dinamica crolla a zero in pochi secondi, mentre l'accelerometro di bordo continua a registrare la stessa spinta frenante del paracadute. Il computer della sonda, convinto di essersi fermato, sgancia il paracadute per prepararsi all'atterraggio con i retrorazzi; la sonda cade, e i retrorazzi si accendono troppo tardi.

Lieke spiega a Jonah che cosa era accaduto: la presa frontale del tubo di Pitot si era ostruita, probabilmente con la sabbia sollevata da una tempesta che la sonda stava attraversando. Con il foro chiuso, l'aria nel tubo smette di essere aggiornata dalla corrente, e la pressione misurata diventa quella rimasta intrappolata, che dipende dalla quota e dalla temperatura e smette di dire qualunque cosa sulla velocità.

L'episodio ha un precedente reale e tragico. Il 1° giugno 2009 un aereo di linea in volo da Rio de Janeiro a Parigi attraversò, di notte, una zona di nubi temporalesche sopra l'Atlantico; i suoi tubi di Pitot si ostruirono per qualche decina di secondi con cristalli di ghiaccio, le velocità indicate divennero incoerenti, il pilota automatico si disinserì e l'equipaggio non riuscì a riprendere il controllo dell'aereo, che precipitò in mare. Dopo l'incidente i tubi di Pitot di quel modello furono sostituiti, e l'addestramento dei piloti alle indicazioni di velocità inaffidabili fu rivisto.

## Che cosa misura davvero {#misura}

Jonah annota nel quaderno che il tubo di Pitot misura una differenza di pressione, e che la velocità è una conseguenza dedotta con una teoria e con un valore della densità. Se la teoria smette di valere, come quando l'aria va veloce quanto il suono e diventa comprimibile, o se la densità è sbagliata, o se il foro si ostruisce, la velocità calcolata è sbagliata. Per questo le sonde e gli aerei portano più tubi di Pitot, e i loro computer confrontano le velocità con quelle ricavate da altri strumenti, come i ricevitori di navigazione e gli accelerometri.

## Domande di controllo {#controllo}

::: esercizio Il Pitot nel fiume [base]
Un tubo di Pitot immerso nel fiume mostra l'acqua 5 centimetri sopra il pelo libero. Quanto vale la velocità della corrente, sul pianeta?
>>> soluzione
$v = \sqrt{2gh} = \sqrt{2 \times {{g|2}} \times 0{,}05} \approx 0{,}93$ m/s.
:::

::: esercizio La velocità indicata [medio]
Un drone con il tubo di Pitot tarato per l'aria terrestre al livello del mare, 1,225 kg/m³, vola sul pianeta a 20 m/s. Quale velocità indica?
>>> soluzione
La pressione dinamica vera è circa {{qd|0}} Pa; lo strumento calcola $v = \sqrt{2 \times {{qd|0}}/1{,}225} \approx {{ve|1}}$ m/s, una velocità più alta di quella reale.
:::

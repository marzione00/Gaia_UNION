---
id: m09
titolo: Perché il deuterio si concentra nel freddo
sottotitolo: Il frazionamento isotopico, dalla termodinamica al tracciante
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:sorgente
concetti: rapporto fra deuterio e idrogeno; origine dell'acqua; comete; condriti carbonacee
fonti: H. C. Urey, The Thermodynamic Properties of Isotopic Substances, Journal of the Chemical Society (1947) 562-581; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 5 e 20; K. Altwegg e altri, 67P/Churyumov-Gerasimenko, a Jupiter Family Comet with a High D/H Ratio, Science 347 (2015) 1261952; C. M. O. Alexander e altri, The Provenances of Asteroids and Their Contributions to the Volatile Inventories of the Terrestrial Planets, Science 337 (2012) 721-723; Libro della galassia, capitolo «Meteoriti, comete e campioni di asteroidi», sezione «Il deuterio e l'origine dell'acqua terrestre»
---

## Il punto di partenza {#partenza}

Due isotopi dello stesso elemento hanno chimica identica e masse diverse, e la differenza di massa produce effetti misurabili.

L'origine è l'energia di punto zero. Un legame chimico vibra, e anche allo zero assoluto conserva un'energia

$$E_0 = \frac{1}{2}h\nu , \qquad \nu = \frac{1}{2\pi}\sqrt{\frac{k}{\mu}} ,$$

con $k$ la costante di forza del legame e $\mu$ la massa ridotta.

Una massa maggiore dà una frequenza minore, quindi un'energia di punto zero minore, quindi un legame più stabile.

Il legame ossigeno-deuterio è quindi più forte del legame ossigeno-idrogeno, pur avendo la stessa costante di forza.

## Il conto dell'energia {#energia}

Per il legame O-H la frequenza di stiramento vale 3 657 numeri d'onda, per O-D vale 2 671, perché la massa ridotta passa da 0,948 a 1,789 unità.

Il rapporto delle frequenze vale $\sqrt{0{,}948/1{,}789} = 0{,}728$, e infatti $2\,671/3\,657 = 0{,}730$.

La differenza di energia di punto zero, per legame, vale

$$\Delta E_0 = \frac{1}{2}hc(3\,657 - 2\,671) = \frac{1}{2} \times 6{,}626\times10^{-34} \times 3\times10^{10} \times 986 = 9{,}80\times10^{-21} \ \text{J} ,$$

cioè 5,90 chilojoule per mole.

Il valore sembra piccolo e basta, perché entra in un esponenziale.

## La costante di scambio {#scambio}

Si consideri la reazione di scambio fra due specie che contengono idrogeno:

$$\mathrm{HD} + \mathrm{H_2O} \rightleftharpoons \mathrm{HDO} + \mathrm{H_2} .$$

La costante di equilibrio vale

$$K = e^{-\Delta G^\circ/RT} \approx e^{\Delta E_0/RT} ,$$

dove la differenza di energia di punto zero fra i due lati favorisce il deuterio nella specie con il legame più forte.

Il deuterio si concentra nella molecola in cui è legato più saldamente, cioè nell'acqua piuttosto che nell'idrogeno molecolare.

Con $\Delta E_0$ dell'ordine di qualche chilojoule per mole, la costante vale

| Temperatura (K) | $e^{3\,000/RT}$ |
|---|---|
| 10 | 10^15,7 |
| 50 | 1 360 |
| 100 | 36,9 |
| 300 | 3,3 |
| 1 000 | 1,43 |

L'ultima colonna mostra il punto: a temperatura ambiente il frazionamento è modesto, a dieci kelvin è enorme.

## Perché le reazioni a dieci kelvin non raggiungono l'equilibrio {#nonequilibrio}

Il conto precedente descrive l'equilibrio, e a dieci kelvin le reazioni di scambio sono lentissime.

Il frazionamento osservato nelle nubi è quindi cinetico invece che di equilibrio, e il meccanismo è diverso.

Lo ione $\mathrm{H_3^+}$ reagisce con l'idrogeno deuterato HD dando $\mathrm{H_2D^+}$, e la reazione inversa richiede un'energia di 232 kelvin, che a dieci kelvin è proibitiva.

Il risultato è che lo ione deuterato si accumula, e cede il proprio deuterio a tutto quello che incontra.

Il frazionamento che ne risulta resta molto sotto il valore teorico di equilibrio, ed è comunque enorme: spiega gli arricchimenti di un fattore mille osservati in alcune molecole delle nubi fredde.

## Il tracciante {#tracciante}

La conclusione pratica è quella che il capitolo usa.

L'acqua formata a bassa temperatura è arricchita in deuterio; quella formata a temperatura alta no.

Misurando il rapporto in un corpo si stima la temperatura a cui la sua acqua si è formata, e quindi la distanza dalla stella.

| Luogo di formazione | Temperatura (K) | D/H atteso (×10⁻⁴) |
|---|---|---|
| nube molecolare, prima del disco | 10 | oltre 10 |
| disco esterno | 30-50 | 3-8 |
| disco intermedio | 100-150 | 1,5-3 |
| disco interno | oltre 500 | 0,2-0,5 |

Il valore degli oceani terrestri, 1,56, corrisponde al disco intermedio, cioè alla regione della fascia di asteroidi.

Il valore della nebulosa protosolare, 0,21, corrisponde al disco interno, come atteso per il gas non rielaborato.

## Il caso di questo pianeta {#qui}

Le sorgenti termali di {{pianeta}} hanno un rapporto di $1{,}52\times10^{-4}$, e le condriti carbonacee dell'archivio $1{,}41\times10^{-4}$ in media.

La differenza dell'otto per cento richiede una spiegazione, e il modulo sulla relazione ne considera tre: una miscela di sorgenti, una perdita preferenziale dell'acqua leggera durante l'evoluzione dell'atmosfera, oppure un campione di meteoriti non rappresentativo.

La seconda ipotesi è quantificabile. Un pianeta che perde atmosfera perde preferenzialmente l'idrogeno leggero, quindi il rapporto residuo cresce nel tempo.

Un aumento dell'otto per cento corrisponde, con i modelli di fuga, a una perdita di circa il ventidue per cento dell'inventario iniziale d'acqua.

Il valore è plausibile per questo pianeta, e il modulo sulla relazione lo confronta con altri indizi.

## Il frazionamento di equilibrio con la temperatura {#tempfraz}

Il fattore di frazionamento fra due fasi dipende dalla temperatura, e la dipendenza è ciò che rende il deuterio un termometro.

Per lo scambio fra vapore e liquido, il fattore si approssima bene con

$$\ln \alpha = \frac{A}{T^2} + \frac{B}{T} + C ,$$

dove per l'acqua i coefficienti valgono $A = 24\,844$, $B = -76{,}248$ e $C = 0{,}052\,612$ con $T$ in kelvin.

| T (K) | α | Arricchimento del liquido |
|---|---|---|
| 273 | 1,113 | 11,3 % |
| 290 | 1,089 | 8,9 % |
| 310 | 1,067 | 6,7 % |
| 350 | 1,038 | 3,8 % |
| 400 | 1,017 | 1,7 % |

L'arricchimento diminuisce al crescere della temperatura, e il fattore tende a uno ad alta temperatura.

La ragione fisica è che il frazionamento dipende dalla differenza di energia di punto zero fra le molecole leggere e pesanti, mentre l'energia termica cresce con la temperatura: quando l'energia termica domina, la differenza diventa irrilevante.

A {{T|0}} kelvin, la temperatura media della superficie di {{pianeta}}, il fattore vale 1,088, e questo è il valore atteso fra acqua e vapore in equilibrio.

## Perché il termometro funziona al contrario {#contrario}

Il risultato sorprendente del ragionamento è che il frazionamento misurato permette di stimare la temperatura alla quale è avvenuto lo scambio.

Se si misurano i rapporti D/H di due fasi in equilibrio, il loro rapporto dà $\alpha$, e invertendo la relazione si ottiene $T$.

Per il campione discusso, con $\alpha = 1{,}072$ misurato fra l'acqua e il vapore rimasti nelle inclusioni fluide dei minerali idrati, la temperatura risulta

$$T \approx 305 \ \text{K} ,$$

cioè trentadue gradi.

L'alterazione acquosa del corpo parentale è quindi avvenuta attorno a quella temperatura, un valore coerente con quanto si ricava dagli isotopi dell'ossigeno sugli stessi campioni.

La coerenza fra due termometri indipendenti è la verifica che rende credibile il metodo, e Solveig Aamodt la indica come l'esempio migliore di quanto gli isotopi possano dire su eventi avvenuti miliardi di anni fa su un corpo che non esiste più.

## Domande {#esercizi}

::: esercizio L'energia di punto zero [avanzato]
Perché un legame con deuterio è più stabile di uno con idrogeno?
>>> soluzione
Perché la frequenza di vibrazione è inversamente proporzionale alla radice della massa ridotta, quindi è minore per il deuterio. L'energia di punto zero, pari a metà della frequenza per la costante di Planck, è minore, e il legame si trova più in basso nella buca di potenziale.
:::

::: esercizio Il rapporto delle frequenze [medio]
Verifica che il rapporto fra le frequenze O-D e O-H sia quello previsto dalle masse ridotte.
>>> soluzione
$\sqrt{\mu_{\mathrm{OH}}/\mu_{\mathrm{OD}}} = \sqrt{0{,}948/1{,}789} = 0{,}728$, contro il valore osservato $2\,671/3\,657 = 0{,}730$. L'accordo è dello 0,3 per cento.
:::

::: esercizio Il frazionamento cinetico [avanzato]
Perché nelle nubi fredde il frazionamento è cinetico invece che di equilibrio?
>>> soluzione
Perché a dieci kelvin gli scambi diretti sono troppo lenti. Lo ione $\mathrm{H_2D^+}$ si forma facilmente e la reazione inversa richiede 232 kelvin di energia, proibitiva a dieci kelvin. Lo ione deuterato si accumula e cede deuterio a tutto quello che incontra.
:::

::: esercizio La perdita di atmosfera [avanzato]
Perché la fuga atmosferica aumenta il rapporto D/H di un pianeta?
>>> soluzione
Perché l'idrogeno leggero sfugge più facilmente del deuterio, a parità di energia termica, quindi quello che resta è progressivamente arricchito nell'isotopo pesante.
:::

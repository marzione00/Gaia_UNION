---
id: m12
titolo: Un giorno di campo
sottotitolo: Dati del mulino di campo lasciato dalla prima spedizione, che per un giorno intero del pianeta registra il campo elettrico dell'aria, con la sua oscillazione regolare e i disturbi della notte delle aurore, e analisi che ne ricava la carica del suolo, la corrente che l'aria lascia filtrare e il tempo in cui il pianeta si scaricherebbe se nulla lo ricaricasse
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: campo elettrico; conduttori in equilibrio e schermatura; legge di Gauss; flusso del campo elettrico; conduttori e isolanti
fonti: Libro della galassia, capitolo «Cariche e campo elettrico», paragrafo «Carica elettrica, forza e campo»; i dati del registratore sono di fantasia
c-em: (118+121+126+131+135+138+137+133+128+122+117+113+111+112+115+117)/16
c-sg: 8.854e-12*(118+121+126+131+135+138+137+133+128+122+117+113+111+112+115+117)/16*1e9
c-j: 1.5e-14*(118+121+126+131+135+138+137+133+128+122+117+113+111+112+115+117)/16*1e12
c-tau: 8.854e-12/1.5e-14/60
c-it: round(1.5e-14*(118+121+126+131+135+138+137+133+128+122+117+113+111+112+115+117)/16*4*pi*(R*1000)^2/10)*10
---
## Il registratore della spedizione {#registratore}

Al Castrum primae expeditionis, su una spianata d'erba sopra il fiordo, è ancora in funzione un mulino di campo installato dai primi esploratori, alimentato da un pannello solare. Registra il campo elettrico dell'aria ogni dieci minuti, e Dariusz Wrona ne scarica i dati ogni mese. Questa volta porta Nicola Barbieri con sé e gli affida l'analisi di un giorno intero del pianeta, che dura {{dayH|1}} ore, scelto perché il cielo era limpido. Ecco le medie orarie, con l'ora zero a mezzanotte.

| ora | campo (V/m) | ora | campo (V/m) |
|---|---|---|---|
| 0 | 118 | 8 | 128 |
| 1 | 121 | 9 | 122 |
| 2 | 126 | 10 | 117 |
| 3 | 131 | 11 | 113 |
| 4 | 135 | 12 | 111 |
| 5 | 138 | 13 | 112 |
| 6 | 137 | 14 | 115 |
| 7 | 133 | 15 | 117 |

Il campo è sempre diretto verso il basso. Nelle note del giorno Dariusz ha segnato anche un episodio: fra l'ora 1 e l'ora 2 un'aurora ha acceso il cielo, e per una ventina di minuti i valori registrati ogni dieci minuti hanno oscillato fra 90 e 170 V/m, prima di tornare regolari. Le medie orarie della tabella attenuano quel disturbo.

## L'andamento {#andamento}

Nicola nota subito che il campo oscilla in modo regolare nel corso del giorno, fra un minimo di circa 111 V/m e un massimo di circa 138 V/m, con una media di circa {{em|0}} V/m. L'oscillazione è di circa il dieci per cento intorno alla media, e il massimo cade qualche ora dopo la mezzanotte locale.

Dariusz gli racconta che sulla Terra il campo dell'aria limpida ha un'oscillazione simile, scoperta negli anni Venti del Novecento dalle misure della nave Carnegie, che lo registrò sugli oceani lontano dalle città. La sorpresa fu che sulla Terra l'oscillazione segue l'ora di Greenwich ovunque ci si trovi, con un massimo intorno alle 19 del tempo universale: è l'ora in cui, in media, sono attivi più temporali su tutto il pianeta, soprattutto sui continenti tropicali nel pomeriggio. I temporali sono i generatori di un circuito elettrico che abbraccia tutta la Terra.

Per sapere se anche qui l'oscillazione è la stessa in tutto il pianeta, servirebbe un secondo mulino lontano. Dariusz ne ha chiesto uno per l'Excubitorium Pamo, in fondo al fiordo, ma i due siti sono troppo vicini: ne servirebbe uno sull'altro emisfero.

## La carica del suolo {#carica}

Con la legge di Gauss, il campo appena sopra un suolo conduttore dà la densità di carica superficiale: $\sigma = \varepsilon_0 E$. Con il campo medio, la carica del suolo è di circa {{sg|2}} nanocoulomb per metro quadrato, negativa perché il campo punta verso il suolo. Una quantità minuscola per ogni metro quadrato, come Nicola ha già visto alla stazione meteorologica.

## La corrente dell'aria {#corrente}

L'aria non è un isolante perfetto. La radiazione cosmica e la radioattività naturale delle rocce strappano elettroni alle molecole, e l'aria contiene sempre un po' di ioni, positivi e negativi, che si muovono nel campo. Lo strumento di Dariusz che misura la conducibilità dell'aria ha dato, per quel giorno, circa $1{,}5 \times 10^{-14}$ siemens per metro, un valore vicino a quello dell'aria terrestre al livello del suolo.

Con una conducibilità $\sigma_a$, l'aria lascia scorrere verso il suolo una corrente per metro quadrato $J = \sigma_a E$, che con il campo medio vale circa {{j|1}} picoampere per metro quadrato. Moltiplicata per tutta la superficie del pianeta, diventa una corrente di circa {{it|0}} ampere. Gli ioni positivi che scendono neutralizzano poco alla volta la carica negativa del suolo.

## Il pianeta che si scaricherebbe {#scarica}

Nicola si chiede quanto durerebbe la carica del suolo se nulla la ricaricasse. La carica per metro quadrato vale $\varepsilon_0 E$, e la corrente che la neutralizza vale $\sigma_a E$. Il rapporto fra le due è un tempo:

$$\tau = \frac{\varepsilon_0}{\sigma_a} \approx {{tau|0}}\ \text{minuti}.$$

Se la carica non venisse ricaricata, il campo vicino al suolo si ridurrebbe di un fattore $e$ in una decina di minuti. Il calcolo per l'intera colonna d'aria è più complicato, perché la conducibilità cresce con la quota; ma il risultato resta di pochi minuti, mentre il campo si osserva identico da anni.

La conclusione è che qualcosa ricarica continuamente il suolo. Sulla Terra sono i temporali, che spostano carica negativa verso il suolo e positiva verso l'alto. Sul pianeta della colonia i temporali sono rari, e Dariusz cerca altrove il generatore: forse le correnti dell'alta atmosfera legate alle aurore, forse le nubi di polvere sollevate dal vento sulle pianure dell'interno. Il registratore della spedizione è uno dei pochi indizi.

## Il campo delle aurore {#aurore}

Nicola torna al disturbo della notte, i venti minuti in cui il campo oscillò fra 90 e 170 V/m. Dariusz gli spiega che le aurore nascono in alto, a un centinaio di chilometri di quota, quando particelle cariche venute dalla stella, intrappolate dal campo magnetico del pianeta, piovono nell'alta atmosfera e ne eccitano le molecole. Durante un'aurora l'alta atmosfera è attraversata da correnti intense, e la sua conducibilità cambia.

Il mulino di campo, al suolo, è troppo lontano per vedere direttamente quelle correnti; ne vede gli effetti sul circuito che lega l'alta atmosfera al suolo: se cambia lo stato elettrico degli strati alti, cambia il campo in tutta la colonna d'aria sottostante. Sulla Terra effetti simili si osservano soprattutto alle alte latitudini, vicino alle zone delle aurore, e gli studiosi dell'elettricità atmosferica li separano con cura dalle variazioni dovute ai temporali.

Per Dariusz quei venti minuti sono un indizio prezioso. Se le aurore modificano il campo al suolo, forse contribuiscono anche a ricaricare il circuito del pianeta. Per verificarlo servono molte notti d'aurora registrate e un confronto con le misure del campo magnetico, che la stazione comincerà presto a fare.

## Riassunto {#riassunto}

Il mulino di campo della spedizione mostra che il campo elettrico dell'aria limpida è sempre diretto verso il basso e oscilla di circa il dieci per cento nel corso del giorno, con disturbi forti durante le aurore. Con la legge di Gauss il campo dà la carica negativa del suolo, circa un nanocoulomb per metro quadrato. L'aria, debolmente conduttrice per gli ioni prodotti dalla radiazione, lascia scorrere verso il suolo una corrente di qualche picoampere per metro quadrato, che scaricherebbe il suolo in un tempo dell'ordine di $\varepsilon_0/\sigma_a$, una decina di minuti vicino al suolo. Il campo persiste perché un generatore lo ricarica: sulla Terra sono i temporali, sul pianeta un generatore ancora da identificare.

## Domande di controllo {#controllo}

::: esercizio La carica del massimo [base]
Quanto vale la densità di carica del suolo all'ora 5, quando il campo è massimo?
>>> soluzione
$\sigma = \varepsilon_0 E = 8{,}854 \times 10^{-12} \times 138 \approx 1{,}22$ nC/m².
:::

::: esercizio L'aria più conduttrice [medio]
Se la conducibilità dell'aria raddoppiasse, con lo stesso generatore che fornisce la stessa corrente totale, che cosa accadrebbe al campo vicino al suolo?
>>> soluzione
Con una corrente fissata, $J = \sigma_a E$ impone che il campo si dimezzi: un'aria più conduttrice sostiene un campo minore.
:::

::: esercizio La media e il disturbo [medio]
Perché per studiare l'oscillazione giornaliera conviene usare le medie orarie invece dei valori ogni dieci minuti?
>>> soluzione
Le medie attenuano le fluttuazioni brevi, come quelle dell'aurora o delle raffiche di vento, e mettono in evidenza l'andamento lento. Per studiare i disturbi servono invece proprio i valori ravvicinati.
:::

---
id: m10
titolo: Il generatore a nastro
sottotitolo: Strumento studiato su un vecchio generatore di Van de Graaff ritrovato fra l'attrezzatura della prima spedizione, sul nastro che porta la carica dentro una sfera cava, sul limite che la rigidità dell'aria impone al suo potenziale e sulla cisterna di gas compresso che trasformò un giocattolo da laboratorio in un acceleratore di particelle
tipo: strumento
livello: applica
minuti: 35
luogo: minore:attrezzatura
concetti: conduttori in equilibrio e potere delle punte; capacità; rigidità dielettrica e scarica nei gas; potenziale di cariche puntiformi; elettronvolt; energia del condensatore
fonti: Libro della galassia, capitolo «Potenziale ed energia elettrica», paragrafi «Potenziale, conduttori, capacità e dielettrici» e «L'elettronvolt»; per la storia dei generatori in pressione, la memoria biografica di R. G. Herb della National Academy of Sciences (1997) e R. G. Herb, «The Pelletron accelerator», Particle Accelerator Conference (1971)
---
## La cassa sotto la sabbia {#cassa}

Una tempesta di sabbia ha scoperchiato, a poca distanza dal campo della prima spedizione, una cassa d'alluminio rimasta sepolta per anni. Dentro, avvolto in teli isolanti, c'è un apparecchio alto quanto un bambino: una colonna di plastica trasparente con un motore alla base e, in cima, una sfera d'acciaio lucido di trenta centimetri di diametro. Rodrigo Albornoz lo riconosce subito: è un generatore di Van de Graaff, la macchina che in ogni laboratorio scolastico fa rizzare i capelli di chi tocca la sfera. La prima spedizione lo usava per provare gli isolatori dei suoi strumenti.

## Come funziona {#funzionamento}

Dentro la colonna scorre un nastro di gomma, teso fra due rulli, uno in basso, mosso dal motore, e uno in alto, dentro la sfera. Vicino al rullo inferiore un pettine di punte metalliche è collegato a un alimentatore di qualche migliaio di volt. Le punte concentrano il campo, l'aria intorno a esse si ionizza per effetto corona, e gli ioni si depositano sul nastro che passa: il nastro sale carico. In alto, dentro la sfera, un secondo pettine collegato alla sfera stessa raccoglie la carica dal nastro, che riscende scarico.

Il punto delicato è proprio quest'ultimo passaggio. La sfera diventa sempre più carica, e il suo potenziale cresce: come può il nastro continuare a consegnarle carica, se ogni nuova carica deve essere portata a un potenziale sempre più alto? La risposta sta nella forma della sfera. Dentro un conduttore cavo in equilibrio il campo dovuto alle cariche della sfera è nullo, qualunque sia la carica che essa porta, perché le cariche si dispongono sulla superficie esterna. Il pettine interno, collegato alla sfera, sente soltanto il campo delle cariche del nastro, vicinissime alle sue punte: quel campo intenso ionizza l'aria fra le punte e il nastro, la carica passa al pettine e da lì si trasferisce subito alla superficie esterna della sfera. Il lavoro necessario lo fa il motore, che deve spingere il nastro carico verso l'alto contro la repulsione della sfera mentre il nastro sale lungo la colonna.

## Il limite del potenziale {#limite}

La sfera, di raggio $R$, ha la capacità di un conduttore isolato, $C = 4\pi\varepsilon_0 R$, e con una carica $Q$ si porta al potenziale $V = Q/C$. Sulla sua superficie il campo vale

$$E = \frac{V}{R}.$$

Quando $E$ raggiunge la rigidità dell'aria, l'aria vicino alla sfera diventa conduttrice e la carica si disperde, in modo silenzioso per effetto corona o con una scintilla verso l'oggetto più vicino. Il potenziale massimo è dunque

$$V_{\max} = E_{\text{rottura}}\,R.$$

Con 3 MV/m e un raggio di 15 centimetri, nell'aria terrestre si arriverebbe a 450 000 volt. Le macchine scolastiche di quella taglia si fermano di solito a qualche centinaio di migliaia di volt, perché la sfera ha graffi e saldature che concentrano il campo e l'aria non è mai perfettamente secca. Per salire di potenziale bisogna ingrandire la sfera, oppure circondarla di un isolante migliore.

## Quanta carica, quanta energia {#carica}

Alla tensione massima la sfera porta $Q = CV \approx 1{,}7 \times 10^{-11}\ \text{F} \cdot 4{,}5 \times 10^5\ \text{V} \approx 7{,}5$ µC e contiene un'energia $\frac12CV^2$ di poco meno di due joule. La scintilla che salta verso un dito è dolorosa ma innocua, perché l'energia è piccola: centinaia di migliaia di volt, con pochi joule, fanno meno danni di qualche centinaio di volt su un grosso condensatore.

La corrente che il nastro trasporta è limitata anch'essa dalla rigidità dell'aria. La carica superficiale che il nastro può portare senza che l'aria intorno si rompa è dell'ordine di $\varepsilon_0 E_{\text{rottura}} \approx 2{,}7 \times 10^{-5}$ C/m². Un nastro largo cinque centimetri che corre a dieci metri al secondo trasporta allora al più

$$I \approx 2{,}7 \times 10^{-5} \cdot 0{,}05 \cdot 10\ \text{A} \approx 13\ \mu\text{A},$$

poche decine di microampere, come nelle macchine reali. Con questa corrente la sfera arriverebbe alla tensione massima in meno di un secondo; in pratica servono alcuni secondi, perché una parte della carica si disperde lungo la colonna e nell'aria.

## La macchina di Van de Graaff {#storia}

Robert J. Van de Graaff cominciò a lavorare al generatore a nastro a Princeton nell'autunno del 1929, e nel 1931 presentò alla Società americana di fisica una macchina con due sfere, una positiva e una negativa, fra le quali misurò un milione e mezzo di volt. L'obiettivo era accelerare particelle: un protone che attraversa una differenza di potenziale di un milione di volt acquista un'energia di un milione di elettronvolt, un MeV, sufficiente a provocare reazioni nucleari nei nuclei leggeri.

Il limite era sempre lo stesso: l'aria intorno alla sfera. Per vincerlo bisognava costruire sfere enormi, oppure cambiare l'isolante. Nel 1933 Raymond Herb, all'università del Wisconsin, provò la seconda strada. Chiuse il generatore dentro una cisterna d'acciaio piena d'aria compressa, e ottenne con una macchina compatta tensioni che all'aria aperta avrebbero richiesto sfere di parecchi metri. Nel 1940 il gruppo di Herb aveva un acceleratore da 4,5 MeV. In seguito le cisterne furono riempite di gas ancora più isolanti, come l'esafluoruro di zolfo, e nelle macchine costruite da Herb negli anni Sessanta il nastro fu sostituito da una catena di cilindretti metallici collegati da anelli isolanti. Le macchine più grandi, chiuse in cisterne alte come edifici, hanno superato i venti milioni di volt.

## Il generatore sul pianeta {#pianeta}

Rodrigo ed Elisa rimontano il generatore nell'officina della colonia, dove l'aria è a un bar, e ottengono scintille di una decina di centimetri. Poi lo portano fuori, nella camera di prova pressurizzata con l'aria del pianeta a {{pBar|1}} bar. L'aria densa fa per loro quello che la cisterna di Herb faceva in Wisconsin: le scintille diventano rare e il potenziale della sfera sale molto più in alto prima che l'aria ceda. Su {{pianeta}} ogni generatore elettrostatico lavora, senza bisogno di cisterne, dentro un isolante in pressione.

## Riassunto {#riassunto}

Nel generatore di Van de Graaff un nastro isolante porta dentro una sfera cava la carica depositata da un pettine di punte; poiché il campo interno di un conduttore cavo è nullo, la sfera continua a ricevere carica anche ad alto potenziale, e il lavoro necessario è fornito dal motore. Il potenziale massimo è il prodotto della rigidità dell'isolante per il raggio della sfera, e la corrente è di poche decine di microampere. Chiudendo il generatore in una cisterna di gas compresso, Herb ottenne tensioni di milioni di volt con macchine compatte, usate per decenni come acceleratori di particelle.

## Domande di controllo {#controllo}

::: esercizio La sfera più grande [base]
Quale potenziale massimo raggiunge nell'aria terrestre una sfera di 50 cm di raggio, con una rigidità di 3 MV/m?
>>> soluzione
$V_{\max} = 3 \times 10^6 \cdot 0{,}50 = 1{,}5 \times 10^6$ V.
:::

::: esercizio I protoni accelerati [base]
Quale energia acquista un protone accelerato da un generatore a 4,5 MV, in elettronvolt e in joule?
>>> soluzione
4,5 MeV, cioè $4{,}5 \times 10^6 \cdot 1{,}602 \times 10^{-19} \approx 7{,}2 \times 10^{-13}$ J.
:::

::: esercizio La cisterna [medio]
Se il gas di una cisterna sopporta un campo sei volte maggiore dell'aria, quale raggio dovrebbe avere una sfera all'aria aperta per arrivare allo stesso potenziale di una sfera di 0,5 m nella cisterna?
>>> soluzione
$V_{\max} = ER$: a parità di potenziale il raggio deve essere sei volte maggiore, 3 m.
:::

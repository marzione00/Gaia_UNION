---
id: m05
titolo: Sessanta giorni di una sonda
sottotitolo: Le misure che una sonda automatica di {{pianeta}} ha raccolto su un film di reagente esposto alla superficie: una serie di concentrazioni nel tempo, i tre grafici che riconoscono l'ordine, la costante che ne esce e la previsione verificata al novantesimo giorno
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: reazioni del primo ordine; tempo di dimezzamento; riconoscere l'ordine dai grafici; costante di velocità; misura della velocità; ordini di grandezza
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17B; D. C. Harris, Quantitative Chemical Analysis, 9ª edizione, Freeman, 2015, capitolo 4; J. E. House, Principles of Chemical Kinetics, 2ª edizione, Academic Press, 2007, capitolo 2; Libro della galassia, capitolo «Velocità di reazione», sezione «Riconoscere l'ordine dai dati»
c-giorno: dayH
---
## I dati {#dati}

Su un terrazzo roccioso a nord di {{colonia}}, una sonda automatica tiene un portacampioni con dieci celle chiuse da una finestra di quarzo. In ciascuna c'è un film sottile di un composto che la colonia usa come indicatore, e che si decompone lentamente alla luce della stella bianca. Uno spettrofotometro miniaturizzato misura l'assorbanza di ogni cella una volta al giorno, e da quella si ricava la concentrazione.

Saoirse Bannon consegna alla classe di Rasmus Thorvald i primi sessanta giorni di una cella.

| Giorno | Concentrazione (% dell'iniziale) | $\ln c$ | $1/c$ |
|---|---|---|---|
| 0 | 100,0 | 4,605 | 0,0100 |
| 10 | 63,0 | 4,143 | 0,0159 |
| 20 | 39,7 | 3,681 | 0,0252 |
| 30 | 25,0 | 3,219 | 0,0400 |
| 40 | 15,8 | 2,760 | 0,0633 |
| 60 | 6,3 | 1,841 | 0,159 |

## Prima osservazione: quale grafico è retto {#grafico}

La classe disegna i tre grafici del capitolo. La concentrazione contro il tempo è una curva ripida all'inizio e piatta alla fine. Il reciproco contro il tempo è una curva che si impenna. Il logaritmo contro il tempo è una retta: fra un punto e il successivo cala sempre di circa 0,462 ogni dieci giorni.

La reazione è quindi del primo ordine, e la costante è la pendenza cambiata di segno:

$$k = \frac{0{,}462}{10} = 0{,}0462\ \text{al giorno}.$$

## Seconda osservazione: il dimezzamento {#dimezzamento}

Dalla costante segue il tempo di dimezzamento:

$$t_{1/2} = \frac{0{,}693}{0{,}0462} \approx 15{,}0\ \text{giorni terrestri}.$$

Il dato si legge anche direttamente nella tabella: da 100 a 50 si passa poco prima del quindicesimo giorno, da 50 a 25 intorno al trentesimo, da 25 a 12,5 intorno al quarantacinquesimo. I dimezzamenti sono tutti uguali, come il primo ordine richiede, ed è il controllo che la classe preferisce perché non richiede logaritmi.

Un giorno di {{pianeta}} dura {{giorno|0}} ore, quindi il dimezzamento vale circa sette giorni del pianeta: Saoirse annota tutti e due i numeri, perché i turni della colonia seguono il giorno locale e le tabelle di laboratorio il giorno terrestre.

## Terza osservazione: la previsione {#previsione}

Con la costante nota, la concentrazione a un tempo qualsiasi si calcola:

$$c(t) = 100\,e^{-0{,}0462\,t} .$$

Al novantesimo giorno la previsione dà 1,6 per cento. La sonda, che ha continuato a misurare, ha registrato 1,5: l'accordo è buono, e conferma che la legge vale su sei dimezzamenti, cioè su un intervallo in cui la concentrazione è scesa di quasi settanta volte.

Rasmus fa notare che una legge verificata su sei dimezzamenti è una legge solida, mentre una verificata su mezzo dimezzamento non distingue il primo ordine dall'ordine zero. È il motivo per cui le misure cinetiche si progettano chiedendosi prima quanti dimezzamenti si riusciranno a seguire.

## Quarta osservazione: che cosa dicono le altre celle {#celle}

Le altre nove celle contenevano lo stesso composto con additivi diversi, e le loro costanti vanno da 0,012 a 0,21 al giorno, cioè da sessanta a tre giorni di dimezzamento. Con l'additivo migliore il film dura venti volte più che con il peggiore.

La classe nota che la grandezza da confrontare, qui, è la costante, mai il tempo di una singola misura. Due celle lette al trentesimo giorno darebbero numeri incomparabili se le misure fossero cominciate in giorni diversi, mentre le costanti si confrontano sempre.

## Quinta osservazione: che cosa manca {#manca}

Rasmus chiede che cosa la tabella lasci fuori, e gli studenti elencano. Manca la temperatura della cella, che sulla superficie varia di decine di gradi fra il giorno e la notte, e che influisce moltissimo sulla velocità. Manca la dose di luce ricevuta, perché la reazione è avviata dalla radiazione della stella e una cella in ombra dura di più. Manca l'incertezza di ogni punto, che per uno spettrofotometro miniaturizzato è di qualche per cento e cresce quando la concentrazione diventa piccola. Manca infine la verifica che il composto scompaia per decomposizione invece che per sublimazione, che a quelle temperature e nel vuoto è tutt'altro che esclusa.

Saoirse conferma che l'ultima obiezione è la più seria, e racconta come è stata chiusa: una cella di controllo, schermata dalla luce e tenuta alla stessa temperatura, ha perso in sessanta giorni meno del due per cento del contenuto.

## Sesta osservazione: che cosa si fa con la costante {#uso}

La classe conclude chiedendosi a che cosa serva, in pratica, il numero trovato. Saoirse elenca tre usi, che sono gli stessi in ogni laboratorio.

Il primo è la previsione, già vista: con la costante si calcola quanto resterà a una data futura, e si decide quando sostituire un materiale o rinnovare una scorta.

Il secondo è il confronto. Due additivi, due rivestimenti o due condizioni di conservazione si confrontano sulle loro costanti, che sono numeri indipendenti dalla quantità, dal momento in cui la misura è cominciata e dalla durata della prova. Un confronto fatto su «quanto ne resta oggi» sarebbe invece senza significato, se i campioni fossero stati esposti in giorni diversi.

Il terzo è la retroazione sul progetto. Una costante molto diversa dall'attesa indica che il meccanismo è diverso da quello immaginato, e spinge a cercare la causa. Nelle dieci celle del portacampioni le costanti coprono un fattore venti, e la cella migliore ha un additivo che assorbe la radiazione ultravioletta prima che raggiunga il composto: è una protezione fisica invece che chimica, e lo si capisce dal fatto che la costante dipende dalla trasparenza dell'additivo invece che dalla sua reattività.

Rasmus chiude osservando che la serie di sessanta misure, nata per sapere quanto durava un film, ha finito per dire anche come proteggerlo.

## Domande {#esercizi}

::: esercizio Il settantesimo giorno [medio]
Quanto resterà nella cella al settantesimo giorno?
>>> soluzione
$100\,e^{-0{,}0462 \times 70} = 100\,e^{-3{,}23} \approx 4{,}0$ per cento.
:::

::: esercizio La cella migliore [medio]
Una cella ha costante 0,012 al giorno. Qual è il suo tempo di dimezzamento, e dopo quanti giorni resta un quarto del contenuto?
>>> soluzione
$t_{1/2} = 0{,}693/0{,}012 \approx 58$ giorni; un quarto corrisponde a due dimezzamenti, circa 116 giorni.
:::

::: esercizio Il confronto fra due celle [medio]
Una cella ha costante 0,021 e un'altra 0,084 al giorno. Dopo quanti giorni la prima arriva dove la seconda arriva in dieci?
>>> soluzione
La seconda in dieci giorni scende a $e^{-0{,}84} = 0{,}43$. La prima raggiunge quella frazione dopo $0{,}84/0{,}021 = 40$ giorni, cioè quattro volte tanto, come il rapporto fra le costanti.
:::

---
id: m02
titolo: Sopravvivere nello spazio
sottotitolo: Vuoto, ultravioletto, raggi cosmici e il peso della schermatura
tipo: capitolo
livello: applica
minuti: 70
luogo: base
concetti: dose decimale; dose annua; raggi cosmici galattici; vento solare; schermatura; traversata
fonti: registro della collezione di {{colonia}}, modulo dell'esposizione; Libro della galassia, capitolo «Panspermia e protezione planetaria», sezione Sopravvivere nello spazio
c-albp: 100*albedo
---

La base strumentale accanto alla collezione ospita il rastrello di esposizione del programma, montato all'esterno, e vi si tiene la sessione sulla sopravvivenza nello spazio.

## I quattro pericoli {#pericoli}

| Pericolo | Effetto | Schermatura efficace |
|---|---|---|
| vuoto | disidratazione | nessuna necessaria per le spore secche |
| escursioni di temperatura | stress fisico | modesta |
| luce ultravioletta solare | danno al materiale genetico in superficie | pochi millimetri di roccia o polvere |
| radiazione ionizzante | danno cumulativo in profondità | metri di roccia |

Le ultime due righe costituiscono la gerarchia stabilita dagli esperimenti: l'ultravioletto uccide in fretta chi è esposto, e basta pochissimo a fermarlo; la radiazione ionizzante agisce lentamente e richiede schermature spesse.

## Il vento solare e i raggi cosmici {#vento}

| Radiazione | Energia tipica | Profondità di penetrazione |
|---|---|---|
| vento solare | circa un chiloelettronvolt per nucleone | meno di un micrometro di roccia |
| particelle dei brillamenti solari | da megaelettronvolt a gigaelettronvolt | centimetri o decimetri |
| raggi cosmici galattici | da gigaelettronvolt in su | metri |

La prima riga mostra che il vento solare non raggiunge l'interno di una roccia, e la sua confusione con i raggi cosmici costituisce uno degli errori che il modulo dedicato elenca.

La distinzione ha una conseguenza pratica sulla progettazione degli esperimenti. Un campione esposto sulla superficie di una stazione subisce vento solare, ultravioletto e raggi cosmici insieme, e la separazione dei contributi richiede schermature differenziate: un filtro che blocchi l'ultravioletto lascia passare i raggi cosmici, uno spessore di alluminio ferma il vento solare e le particelle dei brillamenti, e nulla di ragionevole ferma i raggi cosmici galattici.

## Gli esperimenti di esposizione {#esperimenti}

| Esperimento | Periodo | Risultato principale |
|---|---|---|
| LDEF | dal 1984 al 1990 | spore di Bacillus subtilis al buio sopravvissute in buona parte per quasi sei anni |
| LDEF | lo stesso | spore esposte al Sole senza schermo quasi tutte uccise |
| EXPOSE | dal 2008 | l'ultravioletto è il pericolo principale in superficie, pochi millimetri lo schermano |
| Tanpopo | uno, due e tre anni | aggregati di Deinococcus radiodurans spessi almeno mezzo millimetro ancora vivi dopo tre anni |

L'ultima riga, riferita nel 2020 da Yuko Kawaguchi e collaboratori, mostra un meccanismo di autoprotezione: gli strati esterni di cellule morte schermano quelli interni.

## La legge di sopravvivenza {#legge}

Per i microrganismi chiusi dentro una roccia l'ultravioletto non conta, e il fattore limitante diventa la radiazione ionizzante, che si accumula per tutta la durata del viaggio. La sopravvivenza segue con buona approssimazione una legge esponenziale:

$$S=10^{-d\,t/D_{10}}$$

dove $d$ è la dose annua, $t$ la durata e $D_{10}$ la dose decimale, cioè la dose che riduce la popolazione di un fattore dieci.

| Grandezza | Valore |
|---|---|
| dose misurata dallo strumento RAD in viaggio verso Marte | circa 1,8 milligray al giorno, cioè 0,67 gray all'anno |
| dose a qualche metro di profondità in una roccia | circa un milligray all'anno |
| dose decimale di spore batteriche | circa 2 kilogray |
| dose decimale di Deinococcus radiodurans | circa 10 kilogray |

Le prime due righe differiscono di un fattore seicentosettanta, e questo rapporto decide la sopravvivenza su tempi lunghi.

| Condizione | Tempo per una riduzione di dieci volte |
|---|---|
| dietro schermatura leggera, 0,67 gray all'anno | circa 3 000 anni |
| a qualche metro di profondità, un milligray all'anno | circa 2 milioni di anni |

Con la prima riga, dopo un milione di anni resterebbe meno di una spora su dieci alla trecentotrentacinque, cioè nessuna; con la seconda, una parte della popolazione sopravvive a viaggi lunghi come quello di ALH84001.

## Che cosa la legge trascura {#trascura}

| Processo trascurato | Effetto |
|---|---|
| idrolisi del materiale genetico | degradazione lenta anche senza radiazione |
| ossidazione | la stessa |
| assenza di riparazione nelle spore | i danni si accumulano fino alla germinazione |
| vuoto e freddo | rallentano le reazioni chimiche |

Le prime due righe procedono anche in assenza di radiazione, e la loro importanza su tempi di milioni di anni resta poco nota: le conclusioni degli studi sono perciò di plausibilità invece che di certezza.

## Il contributo locale {#locale}

| Prova condotta a {{colonia}} | Durata | Esito |
|---|---|---|
| esposizione sul rastrello esterno, spore secche al buio | 3 anni | sopravvivenza del 12 per cento |
| esposizione sul rastrello, spore esposte alla stella | 3 anni | nessuna sopravvivenza |
| esposizione sotto un millimetro di regolite | 3 anni | sopravvivenza del 9 per cento |
| campioni nella grotta a venti metri di profondità | 4 anni | sopravvivenza del 94 per cento |

L'ultima riga fornisce il termine di confronto per le schermature spesse, e il programma la usa per verificare i modelli di dose.

Il confronto fra la prima e la terza riga mostra che un millimetro di regolite schermava già quasi tutto l'ultravioletto, perché la differenza fra le due sopravvivenze resta modesta. La seconda riga quantifica l'effetto dell'esposizione diretta, e Ingrid Vollan annota che la stella locale, una nana rossa, emette assai meno ultravioletto del Sole in proporzione alla luce visibile: la mortalità totale osservata dipende perciò dalla durata dell'esposizione invece che dall'intensità.

## Come si misura una dose decimale {#decimale}

La dose decimale di un organismo si determina irraggiando campioni con dosi crescenti e contando quante cellule restano capaci di formare colonie. I punti, riportati su una scala logaritmica, si dispongono lungo una retta la cui pendenza fornisce la dose decimale: il metodo richiede di coprire almeno tre o quattro ordini di grandezza di sopravvivenza, quindi popolazioni iniziali di milioni di cellule.

| Passo | Operazione |
|---|---|
| 1 | preparare campioni identici con popolazione iniziale nota |
| 2 | irraggiare con dosi crescenti, mantenendo un campione non irraggiato |
| 3 | contare le colonie formate da ciascun campione |
| 4 | riportare il logaritmo della frazione sopravvissuta in funzione della dose |
| 5 | ricavare la dose decimale dalla pendenza della retta |

Il quarto passo rivela gli scostamenti dalla legge esponenziale, perché una curva con una spalla iniziale indica un meccanismo di riparazione che funziona fino a una soglia.

Gli scostamenti sono comuni e informativi. Deinococcus radiodurans mostra una spalla marcata, perché il suo sistema di riparazione del materiale genetico ripara i danni finché non viene saturato, e oltre quella soglia la curva diventa esponenziale. Le spore batteriche, prive di metabolismo attivo, mostrano curve quasi esponenziali fin dall'inizio, e questa è la ragione per cui la legge semplice si applica loro meglio che a qualunque altro organismo.

| Organismo | Forma della curva | Dose decimale |
|---|---|---|
| spore batteriche | quasi esponenziale | circa 2 kilogray |
| Deinococcus radiodurans | con spalla iniziale marcata | circa 10 kilogray |
| Escherichia coli | con spalla modesta | circa 0,3 kilogray |

La terza riga fornisce il confronto che il capitolo del Libro della galassia corregge: la resistenza di Deinococcus supera quella di Escherichia coli di circa trenta volte, invece delle dieci riportate in alcune fonti, e dipende dalla riparazione efficientissima del materiale genetico frammentato oltre che dalla protezione delle proteine con complessi di manganese.

Il laboratorio di {{colonia}} determina le dosi decimali con una sorgente di radiazione gamma, e Ingrid Vollan annota una cautela che il registro riporta: la dose decimale misurata dipende dalle condizioni dell'irraggiamento, perché campioni secchi e freddi resistono più di campioni idratati a temperatura ambiente. I valori usati nei calcoli di sopravvivenza devono perciò provenire da misure su campioni secchi, come quelli che un viaggio interplanetario comporta.

## Il rastrello di esposizione {#rastrello}

L'apparato montato all'esterno della stazione segue lo schema degli esperimenti orbitali, adattato alle condizioni locali. Consiste in una piastra con quarantotto alloggiamenti, ciascuno chiuso da una finestra diversa: alcune trasparenti all'ultravioletto, alcune che lo filtrano, alcune cieche, alcune coperte da spessori calibrati di regolite locale. I campioni vengono inseriti secchi, la piastra resta esposta per periodi di uno, due e tre anni, e il recupero avviene durante le attività esterne ordinarie.

| Tipo di alloggiamento | Che cosa misura |
|---|---|
| finestra trasparente all'ultravioletto | effetto dell'esposizione diretta |
| finestra che filtra l'ultravioletto | effetto delle altre componenti |
| alloggiamento cieco | effetto del vuoto e delle escursioni termiche |
| coperto da regolite di spessore calibrato | efficacia della schermatura |

La quarta categoria costituisce la parte più utile dell'apparato, perché fornisce la curva di sopravvivenza in funzione dello spessore.

| Spessore di regolite | Sopravvivenza dopo tre anni |
|---|---|
| nessuno, esposto | nessuna |
| 0,1 millimetri | 2 per cento |
| 1 millimetro | 9 |
| 5 millimetri | 11 |
| alloggiamento cieco | 12 |

Le ultime tre righe differiscono poco fra loro, e la differenza fra la prima e la seconda copre quasi tutto l'effetto: un decimo di millimetro schermava già la maggior parte dell'ultravioletto.

Il risultato concorda con quelli degli esperimenti orbitali, che indicano pochi millimetri come schermatura sufficiente, e lo precisa verso il basso. La ragione sta nell'opacità della regolite, che per le lunghezze d'onda ultraviolette ha un coefficiente di assorbimento elevatissimo: uno strato di un decimo di millimetro riduce l'intensità di diversi ordini di grandezza. Il programma usa questo risultato nelle valutazioni di protezione planetaria, perché un frammento espulso dalla colonia con un velo di polvere aderente porterebbe microrganismi protetti.

## Domande {#esercizi}

::: esercizio La gerarchia dei pericoli [base]
Quale pericolo domina in superficie e quale in profondità?
>>> soluzione
In superficie la luce ultravioletta, che uccide in fretta e che pochi millimetri di roccia schermano; in profondità la radiazione ionizzante, che si accumula lentamente e richiede metri di schermatura.
:::

::: esercizio Vento solare e raggi cosmici [medio]
Perché il vento solare non minaccia i microrganismi dentro una roccia?
>>> soluzione
Perché le sue particelle hanno energie di circa un chiloelettronvolt per nucleone e si fermano in meno di un micrometro di roccia: la radiazione che raggiunge l'interno è quella dei raggi cosmici galattici e delle particelle dei brillamenti.
:::

::: esercizio Il rapporto fra le due dosi [avanzato]
Perché il fattore seicentosettanta fra le due dosi annue decide la sopravvivenza?
>>> soluzione
Perché la sopravvivenza dipende dalla dose accumulata, cioè dal prodotto fra la dose annua e la durata, e quel prodotto compare a esponente. Con 0,67 gray all'anno e una dose decimale di due kilogray, la popolazione si riduce di dieci volte ogni tremila anni, quindi in un milione di anni subisce trecentotrentacinque riduzioni di dieci volte: nessuna spora sopravvive, e il risultato resta invariato qualunque sia la popolazione iniziale. Con un milligray all'anno la riduzione di dieci volte richiede due milioni di anni, quindi un viaggio di sedici milioni di anni, come quello di ALH84001, comporta otto riduzioni, cioè una sopravvivenza di una parte su cento milioni: su una popolazione iniziale grande, qualcosa resta. La schermatura decide quindi fra l'impossibilità e la possibilità, invece di modificare un risultato quantitativo.
:::

## Fonti {#fonti}

Registro della collezione di {{colonia}}, modulo dell'esposizione. Libro della galassia, capitolo «Panspermia e protezione planetaria», sezione Sopravvivere nello spazio.

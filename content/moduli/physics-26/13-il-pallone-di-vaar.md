---
id: m13
titolo: Il pallone di Vaar
sottotitolo: Caso dell'avamposto di Vaar, rimasto isolato e poi abbandonato quando il satellite a pallone che rifletteva le sue comunicazioni verso la città rientrò nell'atmosfera anni prima del previsto, ricostruito con la pressione della luce su un oggetto grande e leggero, il suo effetto che si accumula orbita dopo orbita sulla forma dell'orbita e il precedente terrestre del satellite Echo 1
tipo: caso
livello: applica
minuti: 35
luogo: sito:abbandonato
concetti: pressione di radiazione; rapporto fra pressione della luce e gravità; quantità di moto della luce; costante solare e flusso dei pianeti
fonti: Libro della galassia, capitolo «Onde elettromagnetiche e pressione della luce», paragrafi «La luce spinge: pressione di radiazione» e «Le vele solari»; per il satellite Echo 1, i rapporti del Goddard Space Flight Center sulle perturbazioni della sua orbita; i nomi, le date e le misure del caso sono di fantasia
c-am: pi*10^2/40
c-ar: flux*1361/3e8*am*1e6
c-gr: g*(R/(R+800))^2
c-nm: sqrt(g*(R*1000)^2/((R+800)*1000)^3)
c-tp: 2*pi/nm/3600
c-pd: 1.5*ar*1e-6*86400/(nm*1000)
---
## La valle di Vaar {#valle}

L'avamposto di Vaar fu costruito in una valle chiusa da montagne, a più di mille chilometri da {{colonia}}, per sorvegliare un giacimento di metalli. Le montagne bloccavano le onde radio dirette verso la città, e la colonia, che allora era priva di satelliti attivi, scelse una soluzione semplice ed economica: un satellite passivo, un pallone di plastica alluminata di venti metri di diametro, gonfiato in orbita, che rifletteva verso la città i segnali radio dell'avamposto e viceversa. Il pallone pesava quaranta chilogrammi e girava in un'orbita circolare a ottocento chilometri di quota, sopra le ultime tracce dell'atmosfera. I progettisti avevano calcolato che l'attrito dell'aria residua lo avrebbe fatto rientrare dopo una decina d'anni.

Il pallone rientrò dopo otto mesi. L'avamposto restò collegato soltanto con una radio a onde corte, che funzionava male nelle ore di luce, e dopo un inverno di comunicazioni intermittenti fu evacuato. Anni dopo Tomasz Wiśniewski, preparando la vela solare della colonia, ricostruì che cosa era successo.

## Una forza piccolissima {#forza}

I progettisti avevano considerato la pressione della luce e l'avevano scartata. A prima vista avevano ragione. Un pallone di venti metri di diametro presenta alla luce della stella una sezione di circa 314 metri quadrati, e con una massa di quaranta chilogrammi ha un rapporto fra area e massa di circa {{am|1}} metri quadrati per chilogrammo, altissimo per un satellite. Per una sfera la pressione della luce produce una forza pari all'intensità per la sezione divisa per $c$, qualunque sia la sua capacità di riflettere, e l'accelerazione vale

$$a = \frac{I}{c}\,\frac{A}{m},$$

circa {{ar|0}} micrometri al secondo quadrato. La gravità del pianeta, a ottocento chilometri di quota, vale circa {{gr|2}} metri al secondo quadrato, centinaia di migliaia di volte di più.

## Una forza che si accumula {#accumulo}

L'errore dei progettisti fu confrontare le forze, invece dei loro effetti. La gravità tiene il pallone in orbita, ma i suoi effetti si ripetono identici a ogni giro. La spinta della luce, invece, ha sempre la stessa direzione, quella che va dalla stella al pianeta, mentre il pallone gira. In metà dell'orbita lo frena, nell'altra metà lo accelera. Se queste due metà fossero perfettamente simmetriche, gli effetti si compenserebbero. L'asimmetria nasce dal fatto che il pallone le percorre in punti diversi dell'orbita, e la spinta, sommata giro dopo giro, allunga l'orbita in una direzione fissata dalla posizione della stella. L'orbita circolare diventa ellittica, e il punto più basso, il perigeo, scende.

Tomasz stima l'effetto con una formula approssimata della meccanica celeste: una piccola accelerazione costante $f$ in una direzione fissa cambia l'eccentricità di un'orbita circolare al ritmo di circa $\tfrac32 f/(n r)$, dove $n$ è la velocità angolare orbitale e $r$ il raggio dell'orbita. Per il pallone, con un periodo di circa {{tp|1}} ore, il perigeo scendeva di circa {{pd|1}} chilometri al giorno.

## La caduta {#caduta}

Tre chilometri e mezzo al giorno sembrano pochi, ma in cento giorni sono trecentocinquanta chilometri. In pochi mesi il perigeo del pallone scese dagli ottocento chilometri iniziali verso i due o trecento, dove l'aria del pianeta, anche se tenuissima, frena in modo sensibile un oggetto così grande e leggero. A ogni passaggio al perigeo l'attrito gli sottraeva energia, l'apogeo si abbassava a sua volta, e la caduta accelerò. Il registro dei radar della colonia, che Tomasz ha ritrovato, mostra il periodo orbitale del pallone che si accorcia di qualche secondo al giorno nelle ultime settimane, fino al rientro.

Da sola, la pressione della luce avrebbe soltanto fatto oscillare il perigeo: con il cambiare della posizione della stella nel corso dell'anno, l'eccentricità sarebbe tornata a diminuire, e il perigeo a salire. Ma il pianeta impiega più di cinque anni terrestri a girare intorno alla stella, e la geometria cambiava troppo lentamente: il perigeo ebbe il tempo di scendere nell'aria prima che la luce lo riportasse su.

## Il precedente terrestre {#echo}

Il destino del pallone di Vaar era prevedibile. Il 12 agosto 1960 gli Stati Uniti lanciarono Echo 1, il primo satellite per comunicazioni passivo, un pallone di Mylar alluminato di trenta metri e mezzo di diametro, spesso poco più di un centesimo di millimetro, in un'orbita a circa 1600 chilometri di quota. Nei primi dodici giorni la pressione della luce del Sole abbassò il suo perigeo di una quarantina di chilometri, e nel primo anno lo fece scendere da circa 1500 a circa 930 chilometri prima di riportarlo quasi a 1500. Echo 1 era abbastanza alto da sopravvivere a queste oscillazioni, e rientrò nel 1968. Le perturbazioni della sua orbita furono studiate a lungo e servirono anche a misurare la densità dell'aria ad alta quota.

## Dopo i palloni {#dopo}

Sulla Terra i satelliti passivi ebbero vita breve per una ragione che riguarda ancora l'inverso del quadrato. Un pallone riflette il segnale in tutte le direzioni, e la potenza che torna a terra cala due volte con il quadrato della distanza: una volta all'andata e una al ritorno. Per i collegamenti di Echo servivano trasmettitori potentissimi e antenne enormi, e il segnale ricevuto era debolissimo. Nel luglio del 1962 il satellite Telstar 1 trasmise per la prima volta immagini televisive attraverso l'Atlantico ricevendo il segnale, amplificandolo con la potenza dei suoi pannelli solari e ritrasmettendolo: da allora quasi tutti i satelliti per comunicazioni sono attivi. Il programma spaziale di {{colonia}} seguirà la stessa strada: il prossimo ripetitore per le valli lontane sarà un satellite compatto con un trasmettitore proprio, e la vela solare userà la luce soltanto per muoversi.

## Le conclusioni {#conclusioni}

La commissione che Tomasz ha convocato per la vela solare ha tratto tre lezioni dal caso di Vaar. Ogni orbita va calcolata con tutte le forze, anche le più piccole, se agiscono sempre nello stesso verso. Un satellite con un grande rapporto fra area e massa è una vela, anche se nessuno l'ha progettato come tale. E un satellite passivo in orbita bassa deve stare abbastanza in alto da sopportare le oscillazioni del perigeo, oppure avere un piccolo motore per correggerle.

## Riassunto {#riassunto}

Il satellite a pallone dell'avamposto di Vaar, venti metri di diametro e quaranta chilogrammi, aveva un rapporto fra area e massa di circa {{am|1}} m²/kg, e la luce della stella gli imprimeva un'accelerazione di circa {{ar|0}} µm/s², centinaia di migliaia di volte meno della gravità. Ma la spinta, sempre nella stessa direzione, cambiava giro dopo giro l'eccentricità dell'orbita e abbassava il perigeo di circa {{pd|1}} km al giorno. In pochi mesi il pallone entrò nell'aria residua e rientrò. Echo 1, nel 1960, aveva mostrato lo stesso effetto in orbita terrestre.

## Domande di controllo {#controllo}

::: esercizio Il rapporto di un satellite compatto [base]
Un satellite compatto ha una massa di 400 kg e una sezione di 4 m². Di quanto è più piccolo il suo rapporto fra area e massa rispetto a quello del pallone?
>>> soluzione
$4/400 = 0{,}01$ m²/kg, circa ottocento volte meno del pallone: la pressione della luce lo disturba ottocento volte meno.
:::

::: esercizio L'accelerazione di Echo 1 [medio]
Echo 1 aveva una sezione di circa 730 m² e una massa di circa 70 kg. Quale accelerazione gli dava la luce del Sole, 1361 W/m²?
>>> soluzione
$a = (1361/3{,}00 \times 10^{8}) \times 730/70 \approx 4{,}7 \times 10^{-5}$ m/s².
:::

::: esercizio Il perigeo in un mese [medio]
Con un abbassamento del perigeo di 3,4 km al giorno, quanto scende il perigeo in 30 giorni?
>>> soluzione
Circa 100 km.
:::

::: esercizio Il pallone più pesante [avanzato]
Se il pallone avesse avuto la stessa sezione e una massa di 160 kg, di quanto sarebbe sceso il perigeo in cento giorni?
>>> soluzione
L'accelerazione, e quindi l'abbassamento giornaliero, si riduce di quattro volte: circa 0,85 km al giorno, cioè circa 85 km in cento giorni, lasciando il perigeo ben sopra l'aria residua.
:::

::: esercizio Andata e ritorno [medio]
Per un riflettore passivo, di quanto cala la potenza ricevuta se la distanza del riflettore raddoppia, sia all'andata sia al ritorno?
>>> soluzione
Ogni tratto introduce un fattore $1/r^2$: raddoppiando entrambe le distanze la potenza cala di $4 \times 4 = 16$ volte.
:::

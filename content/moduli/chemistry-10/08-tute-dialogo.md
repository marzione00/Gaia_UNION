---
id: m08
titolo: Perché le tute sono rigide
sottotitolo: Un dialogo al campo di una spedizione su {{pianeta}} fra l'ingegnere delle camere stagne e un tirocinante che vorrebbe respirare l'aria esterna compressa, con le pressioni parziali di ossigeno, azoto e anidride carbonica come argomenti
tipo: dialogo
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: pressioni parziali e frazioni molari; legge di Boyle; equazione di stato dei gas ideali; ordini di grandezza
fonti: US Navy, U.S. Navy Diving Manual, revisione 7, Naval Sea Systems Command, 2016, capitoli 2, 3 e 15; P. B. Bennett, D. H. Elliott (a cura di), The Physiology and Medicine of Diving, 4ª edizione, Saunders, 1993, capitoli sulla narcosi, sulla tossicità dell'ossigeno e sulla sindrome nervosa da alta pressione; Libro della galassia, capitolo «Gas e stato aeriforme», riquadro «Le pressioni parziali del subacqueo»
c-pco2: pBar*co2
c-co2p: 100*co2
c-o2a: 0.16/pBar*100
c-o2b: 1.4/pBar*100
---
## La scena {#scena}

Una spedizione della colonia ha montato il campo su un promontorio, per riparare un'antenna danneggiata da una tempesta. Le tende sono moduli pressurizzati alla pressione della colonia, e per uscire bisogna indossare le tute rigide, pesanti e scomode, con le loro bombole. La sera, nel modulo comune, Viggo, tirocinante al primo mese, si massaggia le spalle e si lamenta con Hamid Rostami, l'ingegnere che guida la spedizione.

## Il dialogo {#dialogo}

**Viggo.** Queste tute pesano quanto me. Sulla Terra i subacquei vanno a centocinquanta metri con una muta e una bombola. Qui fuori la pressione è la stessa che a centocinquanta metri di profondità. Perché non usiamo anche noi una maschera e una bombola d'aria compressa?

**Hamid.** È una buona domanda, e la risposta sta tutta nelle pressioni parziali. Cominciamo dall'aria della colonia. Se la respirassi alla pressione esterna, circa {{pBar|0}} bar, quanto ossigeno respireresti?

**Viggo.** L'aria della colonia ha il 21 per cento di ossigeno. Alla pressione esterna sarebbero circa tre bar e mezzo di ossigeno.

**Hamid.** Il corpo umano è fatto per circa due decimi di bar. Oltre un bar e mezzo, l'ossigeno diventa tossico per il sistema nervoso, e provoca convulsioni in pochi minuti. Tre bar e mezzo ti ucciderebbero prima di arrivare all'antenna.

**Viggo.** Allora basta diluire l'ossigeno. Una bombola con meno ossigeno.

**Hamid.** Quanto meno? Facciamo il conto. La pressione parziale dell'ossigeno deve restare fra circa 0,16 bar, sotto i quali ci si sente male, e 1,4. Alla pressione esterna?

**Viggo.** La frazione molare è la pressione parziale divisa per la totale. Fra {{o2a|1}} e {{o2b|1}} per cento di ossigeno. Una miscela con il 2 o 3 per cento.

**Hamid.** E il resto della bombola?

**Viggo.** Azoto, come nell'aria.

**Hamid.** A quindici bar di azoto? I subacquei terrestri sentono la narcosi d'azoto già a tre o quattro bar: un'ebbrezza che confonde il giudizio. A quindici bar si perde conoscenza. Per questo i subacquei che scendono a quelle profondità respirano miscele di elio e ossigeno: l'elio non ha effetti narcotici apprezzabili.

**Viggo.** Allora elio e ossigeno. Problema risolto.

**Hamid.** Non ancora. Respirando una miscela a sedici bar, il gas si scioglie nel sangue e nei tessuti in proporzione alla sua pressione parziale. Quando rientri nel modulo, a un bar, quel gas deve uscire. Se esce troppo in fretta, forma bolle, come una bibita gasata stappata di colpo. Dopo un giorno passato a quella pressione, i subacquei terrestri restano in camera di decompressione per molti giorni prima di tornare in superficie.

**Viggo.** Ogni uscita richiederebbe una settimana di decompressione.

**Hamid.** E la squadra vivrebbe sempre in una camera a sedici bar, con l'elio che ti fa parlare con la voce acuta e ti raffredda, perché conduce il calore meglio dell'aria. C'è anche un limite oltre il quale l'elio stesso dà problemi: a pressioni come queste molti subacquei mostrano tremori e disturbi nervosi.

**Viggo.** E l'aria esterna?

**Hamid.** Ha circa {{pco2|2}} bar di anidride carbonica. Sulla Terra mezzo centesimo di bar è già il limite per una giornata di lavoro. Nessuna maschera filtrerebbe abbastanza a lungo.

**Viggo.** Quindi la tuta rigida tiene dentro la pressione della colonia, e io respiro aria normale a un bar, come qui.

**Hamid.** Esatto. La tuta sopporta la differenza di pressione al posto del tuo corpo. Pesa, ma ti permette di uscire e rientrare in venti minuti, senza decompressione.

## Il conto delle pressioni {#conto}

| Gas respirato a {{pBar|0}} bar | Frazione | Pressione parziale | Effetto |
|---|---|---|---|
| ossigeno dell'aria della colonia | 21 % | circa 3,4 bar | tossico in pochi minuti |
| azoto dell'aria della colonia | 78 % | circa 12,5 bar | narcosi grave |
| ossigeno di una miscela con elio | 2-3 % | 0,3-0,5 bar | respirabile |
| anidride carbonica dell'aria esterna | {{co2p|1}} % | {{pco2|2}} bar | letale |

## Che cosa resta {#resta}

La sera stessa Viggo scrive nel suo quaderno che una miscela respirabile si giudica dalle pressioni parziali, assai più che dalle percentuali, e che a sedici bar le percentuali dell'aria terrestre diventano veleno. Hamid aggiunge una riga: la legge di Dalton decide le regole di sicurezza di ogni uscita.

## Dopo il dialogo {#dopo}

Tornati alla tenda del campo, Hamid mostra a Viggo l'interno di una tuta rigida aperta per la manutenzione. Il guscio è di un composito di fibre e resina, spesso pochi centimetri, con giunti a tenuta alle spalle, ai gomiti e alle ginocchia, che permettono di piegarsi senza cambiare il volume interno. Dentro, l'aria è quella della colonia, a un bar. Un piccolo compressore e una cartuccia di idrossido di litio rinnovano l'aria per otto ore, e un sensore di ossigeno controlla la pressione parziale. Fuori, la differenza di quindici bar spinge su ogni centimetro quadrato del guscio con la forza di una massa di quindici chilogrammi: per questo un guanto morbido sarebbe impossibile, e le mani della tuta sono pinze articolate, comandate dalle dita del minatore attraverso leve. Viggo chiede se sarebbe più semplice adattare il corpo all'aria esterna. Hamid ricorda che anche i subacquei più esperti, con miscele d'elio e ossigeno, scendono raramente oltre qualche centinaio di metri, cioè qualche decina di bar, e impiegano giorni a risalire: per un turno di lavoro, il guscio rigido resta la soluzione più sicura.

## Domande {#esercizi}

::: esercizio La miscela giusta [medio]
Una bombola contiene il 2,5 per cento di ossigeno e il resto elio. Che pressione parziale di ossigeno respirerebbe un subacqueo a {{pBar|1}} bar? E a un bar?
>>> soluzione
A {{pBar|1}} bar, circa $0{,}025 \times {{pBar|1}} \approx 0{,}40$ bar, respirabile. A un bar soltanto 0,025 bar: troppo poco, e si perderebbe conoscenza. Una miscela adatta al fondo è pericolosa in superficie.
:::

::: esercizio La profondità equivalente [medio]
A quale profondità nell'acqua di mare terrestre si trova la stessa pressione dell'aria di {{pianeta}}, sapendo che la pressione cresce di circa un bar ogni dieci metri?
>>> soluzione
All'aperto la pressione è circa {{pBar|1}} bar: l'acqua deve aggiungere circa quindici bar a quello dell'atmosfera terrestre, cioè circa 150 metri di profondità.
:::

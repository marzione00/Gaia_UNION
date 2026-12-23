---
id: m13
titolo: La conca del gas
sottotitolo: Studio di un caso nell'avamposto abbandonato in fondo a una conca, dove una notte senza vento l'anidride carbonica di una fumarola scese lungo il pendio e riempì gli edifici bassi, con il confronto con un disastro della Terra e le regole che la colonia adottò dopo
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: galleggiamento nei gas; spinta di Archimede; densità relativa; peso efficace; galleggiamento
fonti: Libro della galassia, capitolo «Galleggiamento e Archimede», paragrafi «Spinta di Archimede e peso efficace» e «Palloni e aria»; G. W. Kling e altri, «The 1986 Lake Nyos Gas Disaster in Cameroon, West Africa», Science 236 (1987); il caso dell'avamposto è di fantasia
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-rc: pPa*0.044/(8.314*T)
c-gp: g*(pPa*0.044/(8.314*T)-pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))/(pPa*0.044/(8.314*T))
c-vg: sqrt(g*(pPa*0.044/(8.314*T)-pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))/(pPa*0.044/(8.314*T))*2)/2
c-vv: round(pi*100^2*3/1000)*1000
c-mv: pi*100^2*3*pPa*0.044/(8.314*T)/1000
---
## Il caso {#caso}

L'avamposto Rimo sorge in fondo a una conca larga circa duecento metri, ai piedi del versante di un vulcano, a mezza giornata da {{colonia}}. Fu costruito negli anni della fondazione, prima che la colonia adottasse la regola dei piloni, e i suoi edifici, una serra, un deposito e due blocchi abitativi, poggiano direttamente sul suolo, e le prese d'aria del sistema di ventilazione stanno a un metro da terra. Oggi l'avamposto è abbandonato. Amara Diallo vi atterra con il dirigibile, con Tamar Ben-David, e le mostra il registro dell'ultima notte.

## Che cosa accadde {#accadde}

La notte era calma, senza un filo di vento. Sul versante sopra la conca, una fumarola che emetteva di solito vapore e poca anidride carbonica aumentò la sua attività, come accade a volte prima di una piccola eruzione. Il gas, più denso dell'aria, invece di disperdersi verso l'alto scivolò lungo il pendio, seguendo gli impluvi come un ruscello invisibile, e si raccolse nella conca.

Poco dopo mezzanotte i sensori del deposito segnarono un aumento dell'anidride carbonica nell'aria esterna, e un'ora dopo i sensori dei blocchi abitativi suonarono l'allarme: le prese d'aria, vicine al suolo, aspiravano gas. I sei tecnici dell'avamposto indossarono i respiratori, uscirono, salirono sul pendio opposto della conca e chiamarono {{colonia}}. Nessuno subì danni gravi; un tecnico, che si era fermato a recuperare gli strumenti nel deposito, dove il gas era più concentrato, fu curato per un forte mal di testa. Al mattino, con il primo vento, il gas si disperse. La colonia decise di chiudere l'avamposto e di adottare, per tutti gli edifici, la regola dei piloni.

## Perché il gas scorre {#scorre}

L'anidride carbonica, con una massa molare di 44 grammi per mole, è più pesante dell'aria del pianeta, che ne ha circa 29. Alla stessa pressione e temperatura, la sua densità è circa {{rc|2}} kg/m³, contro i {{ra|2}} dell'aria. Una porzione di anidride carbonica immersa nell'aria riceve una spinta, il peso dell'aria che sposta, minore del suo peso: affonda, come un sasso nell'acqua. In una notte calma, il gas emesso da una fumarola si comporta quindi come un liquido versato sul pendio: scende, segue le valli, si raccoglie nelle depressioni.

Il moto di uno strato di gas pesante che scorre lungo il terreno sotto un fluido più leggero si chiama corrente di gravità, e la sua velocità si stima con la differenza di densità. Il peso efficace per unità di massa del gas immerso nell'aria vale

$$g' = g\,\frac{\rho_\text{CO}_2 - \rho_\text{aria}}{\rho_\text{CO}_2} \approx {{gp|1}}\ \text{m/s}^2,$$

una gravità ridotta, e il fronte di uno strato alto due metri avanza a una velocità dell'ordine di $\tfrac12\sqrt{g' h}$, circa {{vg|1}} m/s: il passo di una persona che cammina svelta. Una nube di gas più spessa, su un pendio ripido, scende più veloce.

Per riempire la conca di Rimo fino a tre metri d'altezza servono circa {{vv|0}} metri cubi di gas, circa {{mv|0}} tonnellate di anidride carbonica: una quantità che una fumarola attiva può emettere in poche ore.

## Un disastro della Terra {#nyos}

Il caso di Rimo ha un precedente terrestre molto più grave. Nella notte del 21 agosto 1986, in Camerun, il lago Nyos, un lago vulcanico profondo più di duecento metri, liberò improvvisamente una grande quantità di anidride carbonica che si era accumulata, disciolta, nei suoi strati profondi. La nube di gas traboccò dal bordo del cratere e scese nelle valli circostanti, raggiungendo villaggi lontani chilometri. Morirono circa 1700 persone e migliaia di capi di bestiame, quasi tutti nel sonno. Due anni prima un evento simile, più piccolo, era avvenuto in un altro lago della stessa regione, il lago Monoun.

Lo studio del disastro mostrò che il gas, più denso dell'aria, aveva seguito le valli come una colata, e che le vittime si trovavano soprattutto nelle zone basse; chi viveva più in alto, sui pendii, si era salvato. Dagli anni Duemila nel lago sono stati installati tubi verticali che portano in superficie l'acqua profonda e le permettono di liberare il gas a poco a poco, prima che si accumuli di nuovo fino al punto critico.

## Misurare lo strato {#strato}

Il registro di Rimo contiene anche le misure dei sensori, e Tamar le usa per ricostruire la forma dello strato di gas. Il deposito aveva tre sensori, a 0,5, 1,5 e 3 metri da terra. Alle due di notte il sensore più basso segnava una concentrazione di anidride carbonica di quasi il quaranta per cento, quello intermedio del quindici, quello più alto di poco più del valore normale dell'aria. Lo strato di gas pesante era spesso un paio di metri, con un confine sfumato: la parte bassa ricca di gas, la parte alta mescolata con l'aria.

Il confine sfumato racconta una seconda storia. In un'aria perfettamente ferma, il gas pesante resterebbe separato dall'aria sovrastante, e si mescolerebbe soltanto per diffusione molecolare, lentissima. Ma anche nelle notti più calme l'aria si muove un poco, e i piccoli vortici rimescolano lo strato al suo confine. Al mattino, quando il sole scalda il suolo e il vento si alza, la turbolenza cresce, mescola il gas con una quantità d'aria sempre maggiore e lo diluisce fino a renderlo innocuo. A differenza di un lago d'acqua, che evapora, lo strato si disperde per mescolamento, e la sua spinta negativa, che lo teneva in basso, si riduce man mano che il gas si diluisce nell'aria.

## Le regole della colonia {#regole}

Dopo la notte di Rimo, la colonia scrisse un regolamento. Tamar lo legge con Amara, e riconosce in ogni articolo una conseguenza della fisica del galleggiamento nei gas.

Gli edifici stanno su piloni alti alcuni metri, sopra lo spessore che uno strato di gas raggiunge nelle notti più calme. Le prese d'aria della ventilazione stanno in alto, sul tetto, dove il gas pesante arriva per ultimo. Nessun edificio abitato si costruisce in fondo a una conca o in un impluvio sotto una fumarola. Le cantine, i sottopassi e le fosse di manutenzione, dove il gas si accumula per primo, hanno sensori di anidride carbonica e ventilatori forzati. E i coloni imparano, fin dal primo giorno, che in caso di allarme bisogna salire, mai scendere: il gas pesante sta in basso, come l'acqua.

Amara aggiunge un dettaglio pratico del suo mestiere. Il dirigibile evita di atterrare in una conca nelle ore della notte, perché un pallone che scende in uno strato di gas pesante riceve una spinta maggiore, perché sposta un fluido più denso, e il pilota che non se lo aspetta si ritrova a galleggiare sul lago invisibile, qualche metro più in alto del previsto.

## Domande di controllo {#controllo}

::: esercizio Il palloncino nella conca [base]
Un palloncino d'aria, gettato nella conca piena di anidride carbonica, si ferma a mezz'aria. Perché?
>>> soluzione
Perché galleggia sulla superficie dello strato di gas: l'aria del palloncino, più leggera dell'anidride carbonica, riceve dallo strato una spinta maggiore del proprio peso, e il palloncino si ferma dove il peso uguaglia la spinta, al confine fra il gas pesante e l'aria.
:::

::: esercizio Salire o scendere [medio]
Perché, in caso di allarme per l'anidride carbonica, la regola della colonia dice di salire? Varrebbe la stessa regola per una fuga di un gas più leggero dell'aria, come l'idrogeno?
>>> soluzione
L'anidride carbonica, più densa dell'aria, si raccoglie in basso, e salendo si esce dallo strato. Un gas più leggero dell'aria sale e si raccoglie sotto i soffitti e in alto: per l'idrogeno la regola andrebbe rovesciata: bisognerebbe scendere, e i sensori andrebbero messi sotto i soffitti.
:::

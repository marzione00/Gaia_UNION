---
id: m13
titolo: Il geyser freddo
sottotitolo: Cronaca di un'eruzione di gas e polvere nel campo dei ragni, con un bilancio energetico del getto, dell'altezza della colonna e della luce che, giorno dopo giorno, ne ha accumulato l'energia
tipo: cronaca
livello: applica
minuti: 35
luogo: raro:ragni
concetti: energia potenziale gravitazionale; energia cinetica; conservazione dell'energia meccanica; potenza; rendimento; scelta del sistema nei bilanci energetici
fonti: Libro della galassia, capitolo «Lavoro ed energia», paragrafi [«Conservazione dell'energia meccanica e dissipazione»](unit:physics-08#s-3-5) e [«Bilanci energetici: scegliere il sistema prima della formula»](unit:physics-08#s-3-9); H. H. Kieffer, P. R. Christensen, T. N. Titus, CO2 Jets Formed by Sublimation beneath Translucent Slab Ice in Mars' Seasonal South Polar Ice Cap, Nature 442 (2006); registro della stazione meteorologica di {{colonia}}; la cronaca è di fantasia
c-v60: sqrt(2*g*60)
c-up: 3000*g*30/1e6
c-rho: pPa*0.044/(8.314*T)
c-mf: pPa*0.044/(8.314*T)*0.5*50
c-kp: 0.5*pPa*0.044/(8.314*T)*0.5*50*50^2
c-ke: 0.5*pPa*0.044/(8.314*T)*0.5*50*50^2*720/1e6
c-pp: 3000*g*30/720
c-se: flux*1361*0.1*400*86400*20/1e9
c-ef: 3000*g*30/(flux*1361*0.1*400*86400*20)*100
---
## La mattina dell'eruzione {#eruzione}

Il campo dei ragni è una pianura di ghiaccio scuro a nord della colonia, segnata da centinaia di figure ramificate, larghe da qualche metro a qualche decina, che dall'alto ricordano ragni distesi sulla brina. Ogni figura è una rete di canali scavati nel terreno, che convergono verso un foro centrale. In una mattina di fine inverno, la squadra della stazione meteorologica, impegnata a sostituire un sensore, vide una colonna scura alzarsi da uno dei ragni, a circa un chilometro di distanza. Rafael Mendes, che guidava la squadra, puntò il telemetro laser sulla sommità della colonna e registrò un'altezza di circa sessanta metri. Il getto durò dodici minuti, poi si spense. Nei giorni successivi il vento distese sulla brina, a valle del foro, un ventaglio di polvere scura lungo trecento metri.

La squadra raccolse campioni della polvere, misurò lo spessore dello strato in diversi punti e stimò che il getto avesse sollevato circa tre tonnellate di polvere. Oksana Hrytsenko, ricevuti i dati, propose alla scuola di farne un bilancio energetico.

## Che cosa è un geyser freddo {#meccanismo}

I geyser del campo dei ragni sono freddi, e la loro forza viene dal gas. D'inverno, sulla pianura, si deposita uno strato di ghiaccio di anidride carbonica, trasparente come una lastra di vetro. In primavera la luce della stella attraversa la lastra e scalda il terreno scuro sotto di essa. Il ghiaccio, scaldato dal basso, sublima, cioè passa direttamente da solido a gas, e il gas resta intrappolato sotto la lastra. La pressione cresce finché la lastra si rompe nel punto più debole, e il gas esce con violenza, trascinando la polvere del terreno. I canali dei ragni sono scavati dal gas che, sotto la lastra, scorre verso il foro. Il meccanismo fu proposto nel 2006 da Hugh Kieffer, Philip Christensen e Timothy Titus per spiegare figure molto simili osservate vicino al polo sud di Marte.

## L'altezza della colonna {#altezza}

Una particella di polvere che sale fino a sessanta metri, nel vuoto, dovrebbe partire dal foro con una velocità minima di $\sqrt{2 g h}$, circa {{v60|0}} m/s. Il conto usa la conservazione dell'energia meccanica della particella, e trascura l'aria. L'atmosfera del pianeta è molto rarefatta, e la sua resistenza su granelli di qualche decina di micrometri è piccola; il gas del getto, però, continua a spingere le particelle per un tratto, e la velocità di uscita stimata è un limite inferiore. Le osservazioni dei getti su Marte suggeriscono velocità del gas di qualche decina di metri al secondo, coerenti con la stima.

## L'energia della polvere {#polvere}

Tre tonnellate di polvere, sollevate in media a circa trenta metri, cioè a metà dell'altezza della colonna, guadagnano un'energia potenziale gravitazionale di circa {{up|2}} MJ. Il valore è un ordine di grandezza: la massa è stimata dallo spessore del deposito, e la quota media dipende da come la polvere era distribuita nella colonna. Il getto è durato dodici minuti, e la potenza media spesa per sollevare la polvere è l'energia divisa per il tempo, circa {{pp|0}} W, quella di una stufa elettrica.

## L'energia del gas {#gas}

Il gas del getto possiede anche un'energia cinetica. La squadra stima un foro di mezzo metro quadrato e una velocità del gas di circa cinquanta metri al secondo. L'anidride carbonica, alla pressione e alla temperatura della pianura, ha una densità di circa {{rho|3}} kg/m³, e attraverso il foro escono circa {{mf|2}} kg di gas al secondo. L'energia cinetica trasportata in un secondo vale la metà della massa per il quadrato della velocità, circa {{kp|0}} W, e in dodici minuti circa {{ke|1}} MJ. L'energia del gas e quella della polvere sono dello stesso ordine di grandezza: il gas ha ceduto alla polvere una parte importante della sua energia cinetica, e il resto si è disperso nell'atmosfera.

## Il sistema e la sorgente {#sistema}

Per un bilancio corretto bisogna scegliere il sistema. Se il sistema è la polvere, l'energia potenziale che guadagna viene dal lavoro della forza del gas, una forza esterna. Se il sistema comprende la polvere, il gas e il pianeta, l'energia della colonna viene dall'energia del gas sotto pressione, accumulata sotto la lastra. Se il sistema si allarga fino a comprendere la luce della stella, la sorgente prima è la radiazione assorbita dal terreno nei giorni precedenti l'eruzione.

Quest'ultima energia si stima facilmente. La luce della stella, sopra l'atmosfera, porta circa {{flux|3}} volte l'intensità della luce solare sulla Terra. Supponendo che la lastra di un ragno raccolga la luce su circa quattrocento metri quadrati, che il terreno ne assorba in media un decimo dell'intensità massima, tenuto conto del giorno, della notte e dell'inclinazione, e che il gas si accumuli per una ventina di giorni, l'energia raccolta vale circa {{se|1}} GJ. Il rendimento della conversione, dall'energia della luce all'energia potenziale della polvere, risulta piccolissimo, circa {{ef|3}} per cento. Quasi tutta l'energia della luce serve a trasformare il ghiaccio in gas e si disperde nel terreno e nell'aria; soltanto una frazione minuscola diventa il lavoro meccanico che solleva la colonna.

## Le incertezze del bilancio {#incertezze}

Ogni numero del bilancio porta con sé un'incertezza grande, e Oksana insiste perché la scuola lo dichiari. La massa della polvere, stimata dallo spessore del deposito in pochi punti, può sbagliare di un fattore due; la quota media della polvere nella colonna, di un altro fattore due; la velocità del gas, che nessuno ha misurato direttamente, di un fattore uno e mezzo, che diventa più di due sull'energia cinetica, proporzionale al suo quadrato. Il bilancio, quindi, dice con sicurezza soltanto gli ordini di grandezza: l'energia della polvere e quella del gas sono di qualche milione di joule, la potenza del getto di qualche kilowatt, il rendimento della conversione dalla luce dell'ordine di un centomillesimo. Per un fenomeno naturale osservato da lontano, è già un risultato prezioso.

## Che cosa ha imparato la colonia {#lezione}

La cronaca dell'eruzione ha avuto anche una conseguenza pratica. La stazione meteorologica ha installato una telecamera sul campo dei ragni, e la colonia ha vietato di avvicinarsi ai fori nelle settimane di fine inverno, quando le lastre sono più cariche. Un getto capace di sollevare tre tonnellate di polvere a sessanta metri può rovesciare una persona e danneggiare un rover, anche se la sua energia totale è modesta: ciò che conta, per il rischio, è la potenza concentrata in pochi metri quadrati.

## Esercizi {#esercizi}

::: esercizio Una colonna più alta [base]
Se la colonna avesse raggiunto 120 m, con la stessa massa di polvere distribuita in modo simile, come sarebbe cambiata l'energia potenziale della polvere? E la velocità minima di uscita?
>>> soluzione
L'energia potenziale raddoppia, perché la quota media raddoppia. La velocità minima cresce con la radice dell'altezza, di circa $\sqrt 2 \approx 1{,}41$ volte, fino a circa 45 m/s.
:::

::: esercizio Lo stesso getto sulla Terra [medio]
Un getto con la stessa velocità di uscita, sulla Terra, a quale altezza porterebbe la polvere, trascurando l'aria? Perché, nella realtà, l'aria terrestre cambierebbe molto il risultato?
>>> soluzione
L'altezza è inversamente proporzionale alla gravità: circa $60 \times {{g|2}}/9{,}81 \approx 51$ m. Nella realtà l'aria terrestre, circa diciassette volte più densa del gas del pianeta, frenerebbe molto di più i granelli, e la colonna resterebbe più bassa.
:::

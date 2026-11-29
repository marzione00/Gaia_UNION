---
id: m15
titolo: Volare in un'aria densa
sottotitolo: I volatori che nidificano sotto l'arco di roccia, i batteri, i pesci e i droni letti con lo stesso numero, quello di Reynolds, in un ponte fra fisica, biologia e ingegneria
tipo: ponte
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: resistenza viscosa; resistenza quadratica; velocità limite; forze di contatto e forze di campo
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafi [«Resistenza del mezzo e velocità limite»](unit:physics-07#s-2-6-6) e [«Casi di studio e attività sperimentali»](unit:physics-07#casi); E. M. Purcell, Life at Low Reynolds Number, American Journal of Physics 45 (1977); S. Vogel, Life in Moving Fluids (Princeton University Press, seconda edizione 1994); quaderno della stazione meteorologica di {{colonia}}, osservazioni dei volatori
c-rho: pPa*0.029/(8.314*T)
c-nu: 2.05e-5/(pPa*0.029/(8.314*T))
c-ra: 1.5e-5/(2.05e-5/(pPa*0.029/(8.314*T)))
c-rw: 1.0e-6/(2.05e-5/(pPa*0.029/(8.314*T)))
c-aw: 2*1*g/(pPa*0.029/(8.314*T)*1*9)
c-ae: 2*1*9.80665/(1.2*1*9)
c-rev: 3*0.3/(2.05e-5/(pPa*0.029/(8.314*T)))/1e6
c-reb: 30e-6*2e-6/1e-6
---
## Sotto l'arco {#arco}

Sotto il grande arco di roccia a sud della costa nidificano centinaia di volatori, gli animali alati che popolano le scogliere del pianeta. Mei Zhou li osserva con Tomás Ortega dal basso, con un binocolo e una telecamera veloce. Gli animali, grandi come un gatto, si staccano dalle pareti dell'arco con pochi battiti lenti di ali sorprendentemente piccole, planano sul mare quasi immobili contro il vento e risalgono senza sforzo apparente. Un uccello terrestre della stessa massa, con quelle ali, cadrebbe come un sasso.

La differenza dipende dall'aria. Per capirla, il modulo usa un numero che la fisica, la biologia e l'ingegneria condividono, il numero di Reynolds, e lo segue dai batteri ai pesci, dagli uccelli ai droni della colonia.

## Un numero per tutti i fluidi {#reynolds}

Il numero di Reynolds confronta due effetti di un fluido su un corpo che vi si muove: l'inerzia del fluido, che il corpo deve spostare, e la sua viscosità, che il corpo deve vincere. Si scrive

$$ Re = \frac{v\, L}{\nu} , $$

dove $v$ è la velocità, $L$ la dimensione del corpo e $\nu$ la viscosità cinematica del fluido, il rapporto fra la viscosità e la densità. Il numero è privo di unità di misura, e in questo sta la sua forza: due corpi con lo stesso numero di Reynolds, uno nell'acqua e uno nell'aria, uno grande e uno piccolo, vedono intorno a sé lo stesso tipo di flusso, con le stesse proporzioni fra resistenza viscosa e resistenza quadratica.

La viscosità cinematica dell'aria del pianeta vale circa {{nu}} m²/s. È circa {{ra|0}} volte più piccola di quella dell'aria terrestre e circa {{rw|1}} volte più piccola di quella dell'acqua. A parità di dimensioni e velocità, un corpo nell'aria del pianeta ha quindi un numero di Reynolds trenta volte più grande che nell'aria della Terra, e un poco più grande che nell'acqua.

## La vita a basso numero di Reynolds {#batteri}

All'estremo inferiore ci sono i batteri. Un batterio lungo due micrometri, che nuota a circa trenta micrometri al secondo, ha in acqua un numero di Reynolds di circa {{reb}}. In quel regime l'inerzia non conta nulla, e la resistenza è puramente viscosa. Edward Purcell, in una celebre conferenza del 1976 pubblicata l'anno dopo, descrisse il mondo dei batteri come quello di un nuotatore immerso nella melassa: se il batterio smette di agitare il flagello, si ferma in circa un milionesimo di secondo, dopo aver percorso meno di un decimo del diametro di un atomo. Per avanzare, un batterio deve muoversi in modo che il suo moto, visto all'indietro, sia diverso da quello in avanti, come fa un cavatappi che ruota: una coda che si piegasse avanti e indietro come una pinna lo lascerebbe esattamente dove si trova.

Le goccioline delle nubi e i granuli di polline vivono anch'essi a numeri di Reynolds piccoli, e per loro la densità del fluido conta poco. È la ragione per cui la nebbia della sorgente calda cade sul pianeta con la stessa lentezza delle nebbie terrestri.

## Volare e nuotare {#volo}

All'estremo opposto ci sono gli uccelli, gli aerei, i pesci e le balene, con numeri di Reynolds che vanno dalle decine di migliaia ai centinaia di milioni. In quel regime la resistenza e la portanza delle ali sono forze quadratiche, proporzionali alla densità del fluido, alla superficie e al quadrato della velocità. La portanza, la forza perpendicolare al moto che sostiene un'ala, segue la stessa legge della resistenza quadratica, con un coefficiente diverso.

Per un animale che vola a velocità costante, la portanza deve bilanciare il peso. La superficie alare necessaria a sostenere un chilogrammo, a tre metri al secondo, con un coefficiente di portanza di circa 1, vale

$$ A = \frac{2\, m\, g}{\rho\, C_L\, v^2} , $$

cioè circa {{aw|3}} metri quadrati nell'aria del pianeta, un'ala di trenta centimetri per quindici. Nell'aria terrestre, alla stessa velocità, servirebbero circa {{ae|1}} metri quadrati, un'ala larga come un tavolo per un animale di un chilo. Per volare a velocità basse sulla Terra, gli uccelli hanno bisogno di ali grandi o di battiti rapidi; sul pianeta, la densità dell'aria rende possibile un volo lento con ali piccole. I volatori dell'arco, con un'apertura alare di poco più di mezzo metro e una velocità di volo di qualche metro al secondo, hanno un numero di Reynolds di circa {{rev|1}} milioni, calcolato sulla lunghezza del corpo, nel regime di un pesce di grandi dimensioni.

Il volo lento con ali piccole somiglia, in effetti, più al nuoto che al volo terrestre. I volatori battono le ali come un pinguino muove le pinne sott'acqua, con colpi ampi e lenti, e sfruttano la densità del fluido per spingersi. Tomás ha osservato che planano controvento per minuti, sostenuti da correnti ascensionali lungo le pareti dell'arco: una tecnica che anche molti uccelli marini terrestri usano lungo le scogliere.

## Il rovescio della medaglia {#costi}

La densità che sostiene il volo lento rende costoso il volo veloce. La resistenza cresce con il quadrato della velocità e con la densità, e un volatore che accelerasse fino alle velocità di un falco terrestre incontrerebbe una resistenza decine di volte maggiore. È un vincolo che vale per gli animali e per le macchine. I droni della colonia, progettati per l'aria del pianeta, hanno eliche piccole che girano lentamente e volano a pochi metri al secondo; un drone terrestre, portato sul pianeta, avrebbe eliche inutilmente grandi e motori troppo deboli per vincere la resistenza alla sua velocità di crociera.

## Lo stesso numero, tre discipline {#discipline}

Il numero di Reynolds è uno degli strumenti con cui la fisica parla alle altre discipline. Il biologo lo usa per capire perché un batterio nuota con un cavatappi e un tonno con una coda a falce; l'ingegnere per provare in una galleria del vento un modello in scala di un'ala, scegliendo la velocità dell'aria in modo che il numero sia quello dell'ala vera; il meteorologo per sapere se una goccia cade in regime viscoso o quadratico. Sul pianeta lo stesso numero spiega perché i volatori hanno ali piccole, perché la nebbia cade piano e perché i rover della colonia viaggiano lenti.

## Esercizi {#esercizi}

::: esercizio Un modello in galleria [avanzato]
Mei vuole provare nell'aria terrestre, in una galleria del vento, un modello in scala uno a uno dell'ala di un volatore, che sul pianeta vola a 3 m/s. A quale velocità deve soffiare l'aria della galleria perché il numero di Reynolds sia lo stesso? Quale problema pratico pone il risultato?
>>> soluzione
A parità di dimensioni, la velocità deve crescere come la viscosità cinematica: circa {{ra|0}} volte di più, quasi cento metri al secondo. A quella velocità le forze sul modello sarebbero molto diverse da quelle reali, e l'aria comincerebbe a comprimersi in modo apprezzabile: conviene usare un fluido diverso, per esempio l'acqua, o aria compressa.
:::

::: esercizio Le ali del volatore [medio]
Un volatore di 2 kg vola a 4 m/s con un coefficiente di portanza di 1,2. Quale superficie alare gli serve sul pianeta?
>>> soluzione
$A = 2 \times 2 \times {{g|2}}/({{rho|1}} \times 1{,}2 \times 16) \approx 0{,}043$ m², poco più di quella del volatore di un chilo a 3 m/s, perché la velocità più alta compensa la massa doppia.
:::

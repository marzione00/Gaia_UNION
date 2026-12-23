---
id: m06
titolo: La miniera allagata
sottotitolo: Stime di ordine di grandezza dopo la piena del fiume, che ha riempito d'acqua le gallerie di una miniera: quanta acqua c'è, perché una pompa in superficie non basta, quale pressione deve vincere una pompa sommersa, quanta energia e quanto tempo servono per svuotare tutto e quanto spinge l'acqua sulla porta stagna
tipo: stima
livello: applica
minuti: 40
luogo: sito:miniera
concetti: legge di Stevino; pressione assoluta e relativa; manometri e barometri; pressione atmosferica; viscosità; limiti del fluido ideale
fonti: Libro della galassia, capitolo «Fluidi e pressione», paragrafi «La legge di Stevino» e «Manometri e barometri»; le dimensioni della miniera sono di fantasia, scelte per l'esercizio
c-hs: (pPa-3000)/(1000*g)
c-pp: 1000*g*60/1e5
c-en: 1000*20000*g*45/3.6e9
c-ee: 1000*20000*g*45/3.6e9/0.6
c-tt: 1000*20000*g*45/3.6e9/0.6*1000/60
c-ef: 1000*20000*9.81*45/3.6e9/0.6
c-fp: 1000*g*48*4/1e6
c-mt: 1000*g*48*4/g/1000
---
## Dopo la piena {#piena}

Dopo tre giorni di pioggia sulle colline, il fiume è uscito dagli argini a monte della miniera, a nord di {{colonia}}, e l'acqua è entrata nel pozzo principale, riempiendo le gallerie più profonde. Nessuno si è fatto male: le squadre erano state richiamate in superficie quando il livello del fiume ha cominciato a salire. Ma la miniera è ferma, e la direttrice chiede a Lieke Vermeulen quanto tempo servirà per svuotarla.

Lieke risponde che prima di ordinare le pompe vuole fare qualche stima con Jonah Petrakis, che la segue come apprendista. Per ora bastano gli ordini di grandezza, che dicono se il lavoro richiede ore, giorni o mesi.

## Quanta acqua {#quanta}

La miniera ha un pozzo verticale profondo 60 metri, da cui partono tre livelli di gallerie, a 20, 40 e 60 metri. Dalle mappe, Lieke stima il volume delle gallerie allagate in circa 20 000 metri cubi: chilometri di cunicoli larghi tre metri e alti due e mezzo, più le camere di scavo. L'acqua è salita nel pozzo fino a una decina di metri dall'imbocco, e ha allagato tutti e tre i livelli. In tutto, circa venti milioni di litri, venti milioni di chilogrammi.

## La pompa che non basta {#aspirazione}

Jonah propone la soluzione più semplice: una grande pompa in superficie, con un tubo che scende fino in fondo al pozzo. Lieke gli chiede di calcolare fino a che profondità una pompa del genere può aspirare.

Una pompa aspirante, a dispetto del nome, si limita ad abbassare la pressione nel tubo, e la pressione dell'aria sul pelo dell'acqua spinge l'acqua su per il tubo. Anche con il vuoto perfetto nel tubo, l'acqua sale fino a quando la sua colonna pesa quanto la colonna d'aria, cioè fino all'altezza di un barometro ad acqua. Bisogna poi tener conto che a bassa pressione l'acqua bolle anche a temperatura ambiente, e la sua pressione di vapore, circa 3 kilopascal alla temperatura della miniera, va sottratta. Il limite teorico vale quindi circa

$$h_\text{max} = \frac{p_\text{atm} - p_\text{vap}}{\rho g} \approx {{hs|1}}\ \text{m},$$

più di quanto si otterrebbe sulla Terra, ma molto meno dei 60 metri del pozzo. Nella pratica, con le perdite nel tubo e le bolle di vapore che si formano nella pompa, le pompe aspiranti lavorano bene soltanto fino a sette o otto metri.

La soluzione è opposta: una pompa sommersa, calata in fondo al pozzo, che spinge l'acqua verso l'alto. Una pompa che spinge non ha il limite della pressione atmosferica, perché può produrre tutta la pressione che serve.

## La pressione della pompa sommersa {#pressione}

Quanta pressione serve? Il tubo di mandata, pieno d'acqua dal fondo alla superficie, contiene una colonna di 60 metri, e alla base la pompa deve vincere la sua pressione relativa:

$$\Delta p = \rho g H = 1000 \times {{g|2}} \times 60 \approx {{pp|1}}\ \text{bar}.$$

A questa pressione statica si aggiungono le perdite per attrito nel tubo, che dipendono dalla velocità dell'acqua e quindi dalla portata: per un tubo di 15 centimetri e una portata di qualche decina di litri al secondo, le perdite in un tubo di 60 metri sono di qualche decimo di bar. Lieke sceglie pompe in grado di fornire sei bar, con un margine.

## L'energia {#energia}

Per svuotare la miniera bisogna sollevare venti milioni di chilogrammi d'acqua, ciascuno da una profondità diversa: l'acqua del fondo da 60 metri, quella del livello superiore da 20. Lieke stima un dislivello medio di circa 45 metri, perché la maggior parte delle gallerie allagate sta nei livelli più profondi. L'energia potenziale da fornire vale

$$E = mgh \approx 2 \times 10^7 \times {{g|2}} \times 45\ \text{J},$$

circa {{en|2}} megawattora. Le pompe sommerse, con i loro motori, hanno un rendimento di circa il sessanta per cento: il resto dell'energia va in attrito nell'acqua, nel tubo e nel motore. L'energia elettrica necessaria sale a circa {{ee|1}} megawattora.

La centrale a biomassa della colonia può destinare alle pompe 60 kilowatt per tutto il tempo che serve. Il tempo di svuotamento vale quindi circa

$$t = \frac{E_\text{el}}{P} \approx {{tt|0}}\ \text{ore},$$

poco più di due giorni e mezzo di pompaggio continuo. La risposta alla direttrice è «giorni»: il lavoro richiede due pompe, una squadra a turni e il tempo di asciugare le gallerie dopo. Sulla Terra, con la stessa miniera, sarebbero serviti circa {{ef|1}} megawattora: la gravità più debole del pianeta fa risparmiare circa un nono dell'energia.

## La porta stagna {#porta}

C'è un ultimo problema. Al livello dei 60 metri, una porta stagna separa le gallerie allagate dal deposito degli esplosivi, rimasto asciutto. Il livello dell'acqua nel pozzo sta circa 48 metri sopra il centro della porta. La porta, alta e larga due metri, ha una superficie di quattro metri quadrati, e la differenza di pressione fra le sue facce vale $\rho g h$, con $h$ di 48 metri. La forza totale vale

$$F = \rho g h A = 1000 \times {{g|2}} \times 48 \times 4 \approx {{fp|2}}\ \text{MN},$$

la forza con cui premerebbe un carico di circa {{mt|0}} tonnellate. Le cerniere e i chiavistelli devono reggerla, e la porta va aperta soltanto quando l'acqua dall'altra parte sarà stata pompata via: un uomo con le mani nude avrebbe la forza di spostare un carico di qualche decina di chili.

## Le incertezze {#incertezze}

Le stime di Jonah hanno incertezze grandi. Il volume delle gallerie allagate è noto al venti per cento, perché alcune camere sono state scavate dopo l'ultima mappa. Il rendimento delle pompe dipende dalla portata. L'acqua del fiume porta fango, che si deposita nelle gallerie e intasa i filtri; le pompe dovranno fermarsi per la pulizia. E le rocce della miniera, imbevute, continueranno a lasciar filtrare acqua per settimane. Ma l'ordine di grandezza è solido: qualche megawattora, qualche giorno di pompaggio, qualche bar di pressione, qualche meganewton sulla porta. Sono questi numeri che decidono come organizzare il lavoro.

## Domande di controllo {#controllo}

::: esercizio La pompa a metà del pozzo [base]
Un'altra squadra propone di sistemare la pompa aspirante a metà del pozzo, a 30 metri di profondità, per aspirare dal fondo. Funzionerebbe?
>>> soluzione
No: la pompa aspirerebbe da 30 metri più in basso, ben oltre il limite di circa {{hs|0}} metri. Servirebbe una seconda pompa, o una pompa sommersa sul fondo.
:::

::: esercizio La portata delle pompe [medio]
Con una potenza utile di 36 kW (il 60 per cento di 60 kW), quanti litri al secondo si possono sollevare di 45 metri?
>>> soluzione
$Q = P/(\rho g h) = 36\,000/(1000 \times {{g|2}} \times 45) \approx 0{,}092$ m³/s, circa 92 litri al secondo.
:::

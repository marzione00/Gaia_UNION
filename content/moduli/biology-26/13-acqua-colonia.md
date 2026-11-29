---
id: m13
titolo: L'acqua di {{colonia}}
sottotitolo: Riciclare, estrarre, importare: un caso di progetto con l'energia come vincolo
tipo: caso
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: ghiaccio nelle trappole fredde; sublimazione; pressione di vapore ed ebollizione; argille, solfati e carbonati
fonti: NASA, Water recovery milestone on the International Space Station (2023), recupero del 98% dell'acqua; masse molari e calori specifici da tabelle standard; i consumi della colonia sono ipotesi dichiarate
c-np: 80
c-uso: 25
c-rec: 0.95
c-dom: np*uso
c-perd: dom*(1-rec)
c-ser: 400*4
c-pser: ser*0.02
c-tot: perd+pser
c-ann: tot*year/1000
c-fg: 36.03/172.17
c-mg: tot/fg
c-eice: (5*0.8*183+1*2.1*183+334+4.18*20)/1000
c-egy: (4.78*1.09*130+2900)/1000
c-pw: tot*eice*1000/86400
---
## Il problema {#problema}

{{colonia}} conta {{np}} abitanti e vive in un habitat sigillato. Ogni goccia d'acqua che i coloni bevono, usano per lavarsi o danno alle piante delle serre viene raccolta, depurata e riutilizzata. Il riciclo, però, lascia sempre qualche perdita. Mara Okafor, responsabile dell'impianto idrico, deve presentare al Consiglio un piano per l'acqua dei prossimi dieci anni: quanta se ne perde, da dove reintegrarla, con quale costo in energia.

## Quanta acqua si perde {#bilancio}

Il punto di partenza è l'esperienza della Stazione spaziale internazionale. Nel 2023 la NASA ha annunciato che il sistema di supporto vitale della stazione recupera il 98% dell'acqua, grazie a un impianto che distilla l'urina sotto vuoto e a un processore che estrae l'acqua anche dalla salamoia residua. L'acqua del vapore emesso con il respiro e il sudore viene condensata dai deumidificatori e rientra nel ciclo.

Una colonia è diversa da una stazione. I coloni usano più acqua: docce, lavatrici, cucina. Mara assume un consumo domestico di {{uso}} litri per persona al giorno, cioè {{dom|0}} litri per tutta la colonia, e un recupero del {{rec|2}}, più basso di quello della stazione perché l'impianto è più grande, ha più tubazioni e perde acqua a ogni apertura delle camere stagne. La perdita domestica vale circa {{perd|0}} litri al giorno.

Le serre traspirano molta più acqua: circa {{ser|0}} litri al giorno per quattrocento metri quadrati di colture. Quasi tutta viene recuperata dai deumidificatori delle serre; con una perdita del 2%, mancano altri {{pser|0}} litri. La colonia deve quindi reintegrare circa {{tot|0}} litri d'acqua al giorno, cioè circa {{ann|0}} tonnellate in un anno del pianeta.

## Tre fonti possibili {#fonti}

**Il ghiaccio del cratere polare.** La perforazione del primo equipaggio ha trovato ghiaccio mescolato alla polvere, circa il 20% in massa, in un deposito stimato in milioni di tonnellate. Per ogni chilogrammo d'acqua bisogna scavare e scaldare circa cinque chilogrammi di suolo, portarli da circa 90 kelvin alla temperatura di fusione, fondere il ghiaccio e scaldare l'acqua. Il conto dà circa {{eice|1}} megajoule per chilogrammo d'acqua, a cui si aggiunge il trasporto: il cratere si trova a quasi duemila chilometri, e un convoglio di rifornimento consuma energia e tempo a ogni viaggio.

**Il gesso della conca dei cristalli.** Il gesso è solfato di calcio con due molecole d'acqua, che costituiscono circa il {{fg|2}} della sua massa. Scaldato sopra i cento gradi in un forno chiuso, il gesso libera l'acqua come vapore, che si condensa e si raccoglie. Per ottenere {{tot|0}} litri al giorno servono circa {{mg|0}} chilogrammi di gesso. Il costo in energia è più alto, circa {{egy|1}} megajoule per chilogrammo d'acqua, perché bisogna rompere i legami fra l'acqua e il cristallo e far evaporare l'acqua; una parte di quell'energia si recupera condensando il vapore. La conca è però a un'ora di cammino dalla colonia.

**Le argille della miniera.** Le smectiti trattengono acqua fra i loro strati e la cedono a temperature simili a quelle del gesso. Contengono però molta meno acqua, qualche per cento in massa, e richiederebbero di scaldare quantità di roccia molto maggiori.

Esiste anche una quarta via, l'importazione dalla Terra, che Mara scarta subito: ogni chilogrammo portato da un altro sistema stellare costa, in energia e in tempo, enormemente più dell'acqua estratta sul posto.

## I criteri {#criteri}

Mara confronta le tre fonti con quattro criteri.

| Criterio | Ghiaccio polare | Gesso della conca | Argille della miniera |
|---|---|---|---|
| Energia per kg d'acqua, esclusi i trasporti | circa {{eice|1}} MJ | circa {{egy|1}} MJ | più alta, per la poca acqua contenuta |
| Distanza dalla colonia | quasi 2000 km | un'ora di cammino | nella miniera attiva |
| Purezza dell'acqua | alta, con poca polvere | alta dopo condensazione | media, con sali disciolti |
| Impatto su luoghi da proteggere | il deposito è un archivio scientifico | la conca è un luogo raro | trascurabile |

La potenza necessaria per fondere il ghiaccio del fabbisogno giornaliero, mediata sulla giornata, è di circa {{pw|1}} kilowatt, poco più di quella di un forno elettrico domestico. Il vincolo principale è quindi la logistica, insieme alla tutela dei luoghi, più che l'energia.

## La proposta {#proposta}

Mara propone al Consiglio un piano in tre parti. La prima è migliorare il riciclo, perché ogni punto percentuale di recupero domestico in più riduce il fabbisogno di circa un sesto: un nuovo processore della salamoia, simile a quello della stazione spaziale, porterebbe il recupero domestico dal 95 al 97%. La seconda è estrarre l'acqua quotidiana dal gesso ai margini della conca, lasciando intatta la parte centrale con i cristalli più grandi, che il Consiglio ha dichiarato luogo protetto. La terza è usare il ghiaccio polare come riserva strategica, con un convoglio all'anno, senza intaccare gli strati profondi che conservano la storia dell'acqua del pianeta.

## Domande per discutere {#discussione}

1. Perché un miglioramento del riciclo dal 95 al 97% vale più di un nuovo pozzo?
2. È giusto sacrificare una parte della conca dei cristalli per l'acqua della colonia? Chi dovrebbe decidere?
3. Se la popolazione raddoppiasse, quale delle tre fonti diventerebbe la più conveniente?

## Domande di controllo {#controllo}

::: esercizio Il valore del riciclo [base]
Con un consumo domestico di {{dom|0}} litri al giorno, quanta acqua si risparmia ogni giorno portando il recupero dal 95 al 97%?
>>> soluzione
La perdita passa dal 5 al 3% di {{dom|0}} litri, cioè da circa {{perd|0}} a circa 60 litri: si risparmiano circa 40 litri al giorno, quasi un terzo del fabbisogno totale di reintegro.
:::

::: esercizio Quanto gesso [medio]
Verifica che il gesso contiene circa il 21% di acqua in massa, sapendo che la sua formula è $\mathrm{CaSO_4 \cdot 2H_2O}$ e che le masse molari sono 136,14 g/mol per il solfato di calcio e 18,02 g/mol per l'acqua.
>>> soluzione
La massa molare del gesso è $136{,}14 + 2 \times 18{,}02 = 172{,}18$ g/mol; l'acqua ne costituisce $36{,}04/172{,}18 \approx 0{,}209$, cioè circa il 21%.
:::

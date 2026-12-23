---
id: m10
titolo: Le passerelle e il passo dei coloni
sottotitolo: Un caso di progetto, una frequenza propria da spostare e quattro soluzioni da confrontare
tipo: caso
livello: applica
minuti: 35
luogo: colonia, sito:avamposto
concetti: frequenza propria e risonanza; periodo e frequenza; legge di Hooke e costante elastica; dipendenza del periodo da g e dalla lunghezza; limiti del modello ideale (grandi ampiezze, attrito)
fonti: Libro della galassia, capitolo «Oscillazioni armoniche», sezione 5.7; P. Dallard et al., The London Millennium Footbridge, The Structural Engineer 79 (2001); i dati della passerella sono di fantasia
c-fE: 1.9
c-fP: fE*sqrt(gRel)
c-flE: fE/2
c-flP: fP/2
c-mw: 2000
c-fw: 0.86
c-kw: 4*pi^2*mw*fw^2
c-ft: 1.3
c-kt: 4*pi^2*mw*ft^2
c-kr: kt/kw
c-dist: abs(fw-flP)/fw*100
c-distE: abs(fw-flE)/fw*100
---
## Il problema {#problema}

La nuova passerella che collega l'insediamento {{colonia}} all'isola dei magazzini attraversa la parte più larga della laguna. È formata da campate leggere appoggiate su galleggianti e trattenute lateralmente da cavi d'ormeggio. Nei collaudi, con una decina di operai che camminavano in fila, si è notato un ondeggiamento laterale lento, di pochi centimetri. Nessun pericolo immediato; ma l'ingegnere responsabile, Teo Brannick, deve decidere se intervenire prima dell'inaugurazione, quando sulla passerella passeranno centinaia di persone.

Questo modulo affronta il caso come un problema di progetto. Si raccolgono i dati, si individua il meccanismo, si costruiscono le possibili soluzioni e le si confronta secondo criteri espliciti: efficacia, costo, effetti collaterali. Come in ogni problema reale, la risposta corretta dipende dai vincoli, e più soluzioni possono essere ragionevoli.

## Un precedente terrestre {#precedente}

Il caso ha un precedente famoso. Il Millennium Bridge di Londra, una passerella pedonale sul Tamigi, fu aperto al pubblico il 10 giugno 2000 e chiuso due giorni dopo, perché sotto la folla dell'inaugurazione oscillava lateralmente in modo vistoso. Le indagini degli ingegneri mostrarono un meccanismo inatteso. Camminando, una persona spinge il terreno in avanti, verso il basso e anche di lato, alternando destra e sinistra a ogni passo: la frequenza di questa spinta laterale è la metà della frequenza dei passi, circa un hertz per un passo normale. Il ponte aveva un modo di oscillazione laterale vicino a quella frequenza. Quando il ponte cominciava a muoversi, i pedoni, per mantenere l'equilibrio, allargavano il passo e lo sincronizzavano con il movimento del ponte, spingendolo ancora di più nella fase giusta. Il ponte fu riaperto nel 2002, dopo l'installazione di smorzatori.

## I dati del caso {#dati}

Le misure dei collaudi danno per una campata tipica una massa di circa {{mw}} kg, compresi galleggianti e persone, e una frequenza propria dell'oscillazione laterale di {{fw|2}} Hz. Dalla formula della frequenza di un oscillatore, $f = \frac{1}{2\pi}\sqrt{k/m}$, si ricava la rigidezza laterale efficace fornita dai cavi d'ormeggio:

$$k = 4\pi^2 m f^2 = {{kw|0}}\un{N/m}.$$

La frequenza dei passi va stimata per il pianeta. Sulla Terra una persona cammina con circa {{fE|1}} passi al secondo. Il ritmo naturale del passo è fissato in larga parte dall'oscillazione delle gambe come pendoli, con una frequenza proporzionale a $\sqrt{g}$; su {{pianeta}} ci si aspetta quindi un ritmo più lento, circa $1{,}9 \cdot \sqrt{{{gRel|2}}} = {{fP|2}}$ passi al secondo. La spinta laterale ha frequenza metà: {{flP|2}} Hz su {{pianeta}}, contro {{flE|2}} Hz sulla Terra.

La frequenza propria della passerella, {{fw|2}} Hz, dista dalla frequenza della spinta laterale dei coloni circa il {{dist|0}}% del suo valore. La stessa passerella sulla Terra ne disterebbe il {{distE|0}}%. Su questo pianeta, con passi più lenti, la passerella è più vicina alla risonanza di quanto lo sarebbe sulla Terra: i progettisti, che hanno usato tabelle terrestri per il passo dei pedoni, se ne sono accorti soltanto al collaudo.

## Il meccanismo {#meccanismo}

Un oscillatore spinto da una forza periodica risponde con un'ampiezza che dipende dalla distanza fra la frequenza della forza e la propria. Quando le due frequenze sono lontane, ogni spinta arriva in un momento diverso del ciclo e l'effetto medio è piccolo. Quando sono vicine, le spinte arrivano sempre nella stessa fase, l'energia si accumula e l'ampiezza cresce finché la dissipazione la bilancia. Per una struttura leggera e poco smorzata, come una passerella su galleggianti, l'ampiezza a regime vicino alla risonanza può essere molte volte quella prodotta da una spinta costante della stessa intensità.

A questo si aggiunge l'effetto osservato a Londra, la sincronizzazione dei pedoni. Su una superficie che ondeggia, le persone adattano il passo al movimento, e la loro spinta smette di essere casuale: diventa coerente con il moto della struttura. È un meccanismo di retroazione positiva, in cui l'oscillazione genera le condizioni per crescere. Basta un numero di persone superiore a una soglia perché l'ondeggiamento si avvii quasi all'improvviso.

## Quattro soluzioni {#soluzioni}

**Soluzione A: irrigidire gli ormeggi.** Si sposta la frequenza propria lontano da quella dei passi, per esempio a {{ft|1}} Hz, ben sopra la spinta laterale. Poiché $f \propto \sqrt{k}$, la rigidezza deve diventare $4\pi^2 m f^2 = {{kt|0}}\un{N/m}$, cioè circa {{kr|1}} volte quella attuale: servono cavi più robusti o più numerosi e ancoraggi più solidi sul fondo della laguna. È una soluzione definitiva per la spinta laterale. Va controllato che la nuova frequenza non si avvicini alla frequenza piena dei passi, circa {{fP|2}} Hz, che agisce in verticale e in parte anche lateralmente.

**Soluzione B: aggiungere smorzatori.** Si lascia invariata la frequenza e si aumenta la dissipazione, così che l'ampiezza di risonanza resti piccola. A Londra si usarono smorzatori viscosi e smorzatori a massa accordata, cioè masse montate su molle e immerse in un fluido, con una frequenza propria scelta vicina a quella del ponte: quando il ponte oscilla, la massa oscilla in opposizione e assorbe energia. Sulla passerella della laguna gli smorzatori si possono montare sotto le campate, nell'acqua, che offre un fluido gratuito. È una soluzione efficace anche contro altre spinte, come le onde, ma richiede manutenzione.

**Soluzione C: appesantire le campate.** Aumentare la massa abbassa la frequenza propria, perché $f \propto 1/\sqrt{m}$. Abbassarla molto sotto la frequenza delle spinte allontanerebbe la risonanza, ma servirebbero masse enormi: per scendere a metà frequenza occorrerebbe quadruplicare la massa, con galleggianti molto più grandi. La soluzione si scarta per costo, e per un difetto ulteriore: ridurre la frequenza di poco la avvicinerebbe ancora di più alla spinta dei coloni.

**Soluzione D: regolare il traffico.** Si limita il numero di persone sulla passerella e si chiede di non camminare al passo, come si fa sui ponti dove transitano reparti in marcia. Costa poco e si attua subito, ma lascia aperto il problema, perché la sincronizzazione dei pedoni è spontanea e difficile da impedire con dei cartelli.

## Il confronto {#confronto}

| Soluzione | Efficacia | Costo | Tempi | Effetti collaterali |
|---|---|---|---|---|
| A, ormeggi più rigidi | alta | medio | settimane | da verificare la frequenza dei passi in verticale |
| B, smorzatori | alta | medio | settimane | manutenzione periodica |
| C, campate più pesanti | bassa o negativa | alto | mesi | rischio di avvicinare la risonanza |
| D, regole di transito | parziale | basso | subito | dipende dal comportamento delle persone |

Una decisione ragionevole combina le soluzioni: le regole di transito subito, come misura provvisoria, e uno fra gli interventi A e B prima dell'inaugurazione. La scelta fra A e B dipende da dati che il caso non fornisce, come il costo dei cavi e la facilità di accesso sotto le campate. È un risultato tipico dei problemi di progetto: la fisica esclude alcune soluzioni e quantifica le altre, la decisione finale richiede anche considerazioni economiche e pratiche.

## Domande di controllo {#controllo}

::: esercizio Il fattore della rigidezza [base]
Perché, per portare la frequenza da {{fw|2}} a {{ft|1}} Hz, la rigidezza deve crescere di un fattore {{kr|1}} e non di un fattore 1,3/0,86?
>>> soluzione
Perché la frequenza è proporzionale alla radice della rigidezza: $f \propto \sqrt k$. Per aumentare la frequenza del fattore $1{,}3/0{,}86 \approx 1{,}51$ occorre aumentare la rigidezza del quadrato di quel fattore, circa {{kr|1}}.
:::

::: esercizio Il pianeta e le tabelle [medio]
Spiega perché le tabelle terrestri sul passo dei pedoni sono inadatte al progetto su {{pianeta}}, e in quale verso sbagliano.
>>> soluzione
Il ritmo naturale del passo dipende dall'oscillazione delle gambe, che si comportano come pendoli con frequenza proporzionale a $\sqrt g$. Con una gravità minore i coloni camminano con passi più lenti, e la spinta laterale ha una frequenza più bassa di quella terrestre: in questo caso più vicina alla frequenza propria della passerella. Le tabelle terrestri sovrastimano la frequenza dei passi e fanno credere la passerella più lontana dalla risonanza di quanto sia.
:::

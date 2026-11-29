---
id: m17
titolo: Una strada vicino al campo
sottotitolo: Il villaggio chiede alla colonia di rallentare i rover vicino a un campo stagionale; le distanze di arresto diventano la base di un accordo fra due comunità
tipo: societa
livello: approfondisci
minuti: 40
luogo: sito:campo
concetti: tempo di reazione e distanza di arresto; relazione fra velocità e spostamento; decelerazione e segno dell'accelerazione; moti a tratti; accelerazioni sopportabili dal corpo
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», paragrafo «Tempi di reazione, frenata e sicurezza stradale»; Organizzazione mondiale della sanità, Global status report on road safety (2023), sul rapporto fra velocità e gravità delle lesioni dei pedoni; l'accordo è di fantasia
c-aa: 0.5*g
c-ab: 0.3*g
c-v1: (-2*aa*1.5+sqrt((2*aa*1.5)^2+4*2*aa*40))/2
c-k1: v1*3.6
c-v2: (-2*ab*1.5+sqrt((2*ab*1.5)^2+4*2*ab*40))/2
c-k2: v2*3.6
c-r5: (50/3.6)*1.5
c-b5: (50/3.6)^2/(2*ab)
c-s5: r5+b5
c-vi: sqrt((50/3.6)^2-2*ab*(40-r5))
c-ki: vi*3.6
---
## La richiesta {#richiesta}

Ogni anno, nella stagione della raccolta, alcune famiglie del villaggio di {{villaggio}} si trasferiscono in un campo stagionale a qualche chilometro dal villaggio, vicino ai boschi di felci dove raccolgono le foglie giovani. Da due anni la nuova pista dei rover della colonia passa a poche centinaia di metri dal campo, e i bambini del campo la attraversano per andare a prendere l'acqua al torrente. In primavera un rover ha frenato bruscamente per non investire un ragazzo che correva sulla pista. Nessuno si è fatto male, ma il consiglio degli anziani del villaggio ha chiesto un incontro con il consiglio della colonia.

La richiesta degli anziani è semplice e precisa: che i rover, vicino al campo, vadano abbastanza piano da potersi fermare se un bambino compare all'improvviso. Nari fa da interprete, e Bruno Ferraz porta i dati delle prove di frenata della colonia.

## Che cosa vuol dire fermarsi in tempo {#in-tempo}

Bruno parte da una domanda concreta: a quale distanza un autista vede un bambino che sbuca sulla pista dai cespugli di felci? Nel tratto vicino al campo la vegetazione arriva fino al bordo della pista, e un bambino diventa visibile, nel caso peggiore, quando è a una quarantina di metri dal rover. Per fermarsi in tempo, la distanza di arresto deve essere minore di 40 metri.

La distanza di arresto è la somma della distanza di reazione e della distanza di frenata. Per un ostacolo inatteso il tempo di reazione è più lungo che in una prova su pista, dove l'autista aspetta il segnale: Bruno usa un secondo e mezzo, un valore prudente ma realistico. Sulla terra battuta asciutta la decelerazione massima dei rover vale circa {{aa|2}} m/s²; dopo la pioggia scende a circa {{ab|2}} m/s².

La velocità massima che permette di fermarsi in 40 metri si trova risolvendo

$$ v\,t_r + \frac{v^2}{2a} = 40\ \mathrm{m} , $$

un'equazione di secondo grado nella velocità. Sulla pista asciutta la soluzione vale circa {{v1|1}} m/s, cioè circa {{k1|0}} km/h. Sulla pista bagnata vale circa {{v2|1}} m/s, cioè circa {{k2|0}} km/h. In quel tratto i rover viaggiavano fino ad allora a 50 km/h.

## Che cosa succede a 50 km/h {#cinquanta}

A 50 km/h, cioè a circa 13,9 m/s, sulla pista bagnata, la distanza di arresto vale circa {{s5|0}} metri: {{r5|0}} durante la reazione e {{b5|0}} durante la frenata. Un rover che vede un bambino a 40 metri lo raggiunge prima di essersi fermato. La relazione fra velocità e spostamento dice anche a quale velocità avverrebbe l'urto: dopo i {{r5|0}} metri della reazione, il rover ha soltanto i metri restanti per frenare, e arriva sul bambino a circa {{vi|1}} m/s, cioè a circa {{ki|0}} km/h.

I dati raccolti sulla Terra dall'Organizzazione mondiale della sanità e da molti studi sugli incidenti stradali dicono che il rischio di lesioni gravi o mortali per un pedone cresce molto rapidamente con la velocità dell'urto: un pedone investito a 30 km/h sopravvive quasi sempre, uno investito a 50 km/h corre un rischio molto più grande. Per un bambino, più piccolo e più leggero di un adulto, il rischio è maggiore. Bruno avverte che le statistiche terrestri vanno applicate con cautela: i rover sono diversi dalle automobili, e la gravità del pianeta è minore. La tendenza generale, però, è sicura.

## La discussione {#discussione}

Gli anziani ascoltano i numeri, tradotti da Nari, e fanno domande che i coloni non si erano posti. Che cosa succede di notte, quando i fari illuminano soltanto la pista? In quali stagioni il campo è abitato? Si può spostare la pista? I coloni, a loro volta, chiedono in quali punti i bambini attraversano più spesso e se sia possibile segnalarli.

La discussione fa emergere che il problema riguarda insieme fisica, abitudini e responsabilità. La fisica dice quale velocità permette di fermarsi in una data distanza, con dati tempi di reazione e date aderenze. Non dice quale rischio una comunità sia disposta ad accettare, né chi debba decidere come usare un territorio che entrambe le comunità frequentano. Gli anziani ricordano che il campo esisteva molte generazioni prima della pista; i coloni ricordano che la pista collega la colonia a una sorgente d'acqua di cui ha bisogno anche il villaggio. Entrambe le osservazioni sono vere, e nessuna delle due risolve da sola la questione.

## L'accordo {#accordo}

Dopo tre incontri, i due consigli firmano un accordo, scritto nelle due lingue. Nel tratto di pista che passa entro un chilometro dal campo, durante la stagione della raccolta, la velocità massima dei rover è di 30 km/h, un valore che permette di fermarsi entro 40 metri anche sulla pista bagnata, con margine. Due attraversamenti, nei punti indicati dagli anziani, vengono segnalati con pali colorati visibili da lontano e liberati dalla vegetazione per trenta metri da ciascun lato, in modo da aumentare la distanza a cui un autista vede chi attraversa. Di notte i rover non passano vicino al campo, salvo emergenze. La colonia si impegna a misurare ogni anno, con gli abitanti del campo, se le regole vengono rispettate, e a rivedere l'accordo se cambia qualcosa.

Bruno annota nel registro della sicurezza i numeri usati, le ipotesi fatte e le fonti, perché chiunque, nel villaggio o nella colonia, possa ripetere il calcolo. Nari traduce anche quelle pagine.

## Un anno dopo {#anno-dopo}

Alla fine della stagione della raccolta successiva, i due consigli si ritrovano per controllare l'accordo. La colonia porta i dati di un piccolo radar installato accanto a uno degli attraversamenti, che ha misurato la velocità di ogni rover in transito. La maggior parte dei rover è passata fra 25 e 30 km/h; un rover su dieci ha superato il limite, quasi sempre di pochi chilometri all'ora, e quasi sempre all'inizio della stagione. Gli abitanti del campo raccontano che i bambini hanno imparato a usare gli attraversamenti segnalati, e che nessuno si è più trovato in pericolo.

La discussione dell'anno dopo porta due modifiche. Gli anziani chiedono di estendere il limite anche alla stagione delle piogge, quando alcune famiglie tornano al campo per pochi giorni a riparare i ripari, e la colonia accetta. La colonia propone di sostituire i pali colorati con lampade a energia solare, visibili anche al crepuscolo, e il villaggio accetta a sua volta. I numeri della frenata, nel frattempo, sono rimasti gli stessi: la fisica resta quella, mentre le regole che due comunità costruiscono su di essa possono migliorare con l'esperienza.

## Che cosa insegna il caso {#insegna}

Il caso mostra come una legge semplice, la relazione fra velocità e spazio di frenata, possa entrare in una decisione che riguarda due comunità con storie diverse. La fisica offre un linguaggio comune, verificabile da entrambe le parti, e trasforma un timore generico in numeri discutibili: quaranta metri di visibilità, un secondo e mezzo di reazione, due metri e mezzo al secondo quadrato di decelerazione sul bagnato. La scelta finale resta una scelta di convivenza, presa da chi vive sul territorio e da chi lo attraversa, con i numeri sul tavolo.

## Domande di controllo {#controllo}

::: esercizio Il limite di 30 km/h [medio]
A 30 km/h, sulla pista bagnata, con un tempo di reazione di 1,5 s e una decelerazione di {{ab|2}} m/s², quanto vale la distanza di arresto? Quanto margine resta rispetto a 40 m?
>>> soluzione
30 km/h sono circa 8,33 m/s. Reazione: circa 12,5 m. Frenata: $8{,}33^2/(2 \times {{ab|2}}) \approx 14{,}4$ m. Arresto: circa 26,9 m, con un margine di circa 13 m.
:::

::: esercizio Vedere più lontano [avanzato]
Liberando dalla vegetazione i bordi della pista, la distanza di visibilità sale da 40 m a 70 m. Quale velocità massima permetterebbe di fermarsi in tempo sulla pista bagnata? Perché l'accordo mantiene comunque il limite di 30 km/h negli attraversamenti?
>>> soluzione
Risolvendo $1{,}5\,v + v^2/(2 \times {{ab|2}}) = 70$ si ottiene circa 15,1 m/s, cioè circa 54 km/h. L'accordo mantiene il limite più basso perché tiene conto della notte, della nebbia, di autisti distratti e di bambini che possono sbucare anche fuori dagli attraversamenti: un margine di sicurezza grande è una scelta condivisa, più che un risultato del calcolo.
:::

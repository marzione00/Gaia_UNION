---
id: m17
titolo: Ridefinire il secondo
sottotitolo: Una questione aperta della metrologia, e che cosa c'entra la gravità
tipo: aperta
livello: approfondisci
minuti: 20
luogo: sito:osservatorio, sito:stazione
concetti: orologi, dal pendolo al quarzo e all'atomo; frequenza propria e risonanza; periodo e frequenza; dipendenza del periodo da g e dalla lunghezza
fonti: Bureau international des poids et mesures, Frequently Asked Questions concerning the Redefinition of the Second (aggiornamento 2025); N. Dimarcq et al., Roadmap towards the redefinition of the second, Metrologia 61 (2024) 012001; Risoluzione 5 della 27ª Conferenza generale dei pesi e delle misure (2022)
c-cl: 2.998e8
c-shiftE: g0*0.01/cl^2
c-shiftP: g*0.01/cl^2
---
## Lo stato della questione {#stato}

Dal 1967 il secondo è definito attraverso l'atomo di cesio: è la durata di 9 192 631 770 periodi della radiazione emessa in una transizione fra due livelli dello stato fondamentale del cesio 133. Gli orologi che realizzano questa definizione hanno incertezze relative dell'ordine di $10^{-16}$. Negli ultimi due decenni, però, sono stati costruiti orologi ottici, basati su transizioni di atomi o ioni con frequenze nella luce visibile o vicine, che raggiungono incertezze di qualche parte su $10^{18}$: cento volte meglio del cesio. È diventato possibile realizzare il secondo meglio di quanto lo permetta la sua definizione.

La comunità metrologica discute quindi come ridefinirlo. Il Comitato consultivo per il tempo e la frequenza ha preparato una tabella di marcia, aggiornata più volte, che fissa criteri obbligatori: gli orologi ottici devono essere confrontati fra laboratori diversi con incertezze adeguate, devono contribuire con regolarità alla scala di tempo internazionale, le tecniche per trasferire il tempo a distanza devono essere all'altezza. Secondo la tabella di marcia la Conferenza generale dei pesi e delle misure potrà decidere la nuova definizione nel 2030, se i criteri saranno soddisfatti; l'adozione seguirebbe la decisione.

## Le opzioni in campo {#opzioni}

Le possibilità discusse sono essenzialmente tre.

1. **Una sola transizione ottica.** Si sceglie un atomo o uno ione e si fissa il valore della frequenza di una sua transizione, come oggi si fa con il cesio. È la scelta più semplice da spiegare. Il rischio è scegliere oggi una transizione che fra vent'anni risulterà meno adatta di un'altra.
2. **Un insieme di transizioni.** Si definisce il secondo attraverso una media pesata delle frequenze di diverse transizioni, con pesi da aggiornare man mano che le misure migliorano. Distribuisce il rischio e valorizza il lavoro di molti laboratori, ma è più difficile da comunicare e da mantenere.
3. **Una costante fondamentale.** Si fissa il valore di una costante della natura legata alle frequenze atomiche, come si è fatto nel 2019 per il chilogrammo fissando la costante di Planck. Per il secondo questa via è oggi considerata poco praticabile, perché nessuna costante adatta è nota con l'accuratezza necessaria.

La scelta coinvolge questioni tecniche e anche organizzative: quali laboratori possono realizzare la definizione, come si garantisce la continuità con il secondo attuale, come si trasferisce il tempo a chi non possiede un orologio ottico.

## Dove entra la gravità {#gravita}

Gli orologi ottici sono così precisi da risentire della gravità in un modo che nessun orologio a pendolo potrebbe mostrare. Secondo la relatività generale, un orologio posto più in basso in un campo gravitazionale scorre più lentamente di uno posto più in alto. Per piccole differenze di quota la differenza relativa di frequenza è circa $g\,\Delta h/c^2$, dove $c$ è la velocità della luce. Sulla Terra, per un dislivello di un centimetro, vale

$$\frac{\Delta f}{f} \approx \frac{g_0 \cdot 0{,}01\un{m}}{c^2} \approx {{shiftE}} ,$$

paragonabile all'incertezza dei migliori orologi ottici. Due orologi ottici identici, uno sul tavolo e uno sul pavimento, segnano tempi diversi in modo misurabile. Su {{pianeta}}, con una gravità minore, l'effetto per centimetro è un poco più piccolo, circa {{shiftP}}.

Questo fatto ha due facce. Da un lato complica la ridefinizione: il secondo realizzato da un orologio ottico dipende dalla quota a cui l'orologio si trova, e i laboratori devono conoscere il potenziale gravitazionale del loro sito con un'accuratezza di centimetri. Dall'altro apre una nuova scienza: confrontando orologi ottici in località diverse si possono misurare differenze di quota e di potenziale gravitazionale, una geodesia relativistica che sulla Terra si sta sperimentando. È un ritorno inatteso all'idea di Richer e dei geodeti del Seicento: un orologio che misura la gravità del luogo in cui si trova.

## Perché la questione è aperta {#aperta}

La questione resta aperta perché nessuna delle opzioni domina le altre su tutti i criteri, perché i criteri stessi dipendono da progressi tecnici ancora in corso e perché una definizione dell'unità di tempo deve durare decenni. Un errore di scelta costerebbe caro a tutta la metrologia, che dal secondo deriva anche il metro e, attraverso la costante di Planck, il chilogrammo. Per uno studente è un esempio di come la scienza tratta una decisione: con criteri espliciti, confronti fra laboratori indipendenti e tempi lunghi.

Per la colonia di {{pianeta}} la questione ha un risvolto pratico: la nave in orbita e la stazione meteorologica a terra si trovano a potenziali gravitazionali diversi, e un orologio a bordo della nave scorre più veloce di uno sulla superficie per effetto della gravità, più lento per effetto della velocità orbitale. I sistemi di navigazione della colonia tengono conto di entrambe le correzioni, come fanno i satelliti di navigazione terrestri.

## Domande di controllo {#controllo}

::: esercizio Il pavimento e il tavolo [avanzato]
Due orologi ottici identici stanno uno sul pavimento e uno su un tavolo alto un metro, sulla Terra. Quale dei due va più veloce, e di quanto circa in un anno?
>>> soluzione
Va più veloce quello sul tavolo, che si trova più in alto nel campo gravitazionale. La differenza relativa è circa $g_0\cdot 1\un{m}/c^2 \approx 1{,}1\cdot 10^{-16}$; in un anno, circa $3{,}16\cdot 10^{7}$ s, si accumula una differenza di circa 3,4 nanosecondi.
:::

::: esercizio Perché non subito [medio]
Gli orologi ottici sono già cento volte più precisi del cesio. Indica due ragioni per cui la ridefinizione richiede ancora anni.
>>> soluzione
Prima ragione: occorre dimostrare che orologi ottici di laboratori diversi concordano fra loro alle incertezze dichiarate, con confronti ripetuti. Seconda ragione: il tempo deve poter essere trasferito e diffuso con un'accuratezza adeguata alla nuova definizione, e gli orologi ottici devono contribuire con regolarità alla scala di tempo internazionale. A queste si aggiunge la scelta fra le opzioni, che richiede consenso.
:::

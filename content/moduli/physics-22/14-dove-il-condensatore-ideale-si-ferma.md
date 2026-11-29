---
id: m14
titolo: Dove il condensatore ideale si ferma
sottotitolo: Limiti del modello, discussi nella miniera abbandonata davanti al quadro elettrico di un vecchio argano, sui campi ai bordi delle armature, sui dielettrici che smettono di essere lineari, sulla costante dielettrica che cambia con la frequenza, sulla scarica che arriva per caso, sul potenziale che perde senso quando i campi variano e sui condensatori così piccoli da sentire un elettrone alla volta
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: condensatore piano; dielettrici e costante dielettrica; polarizzazione e campo di spostamento; rigidità dielettrica e scarica nei gas; lavoro del campo e forza conservativa; capacità
fonti: Libro della galassia, capitolo «Potenziale ed energia elettrica», paragrafo «Potenziale, conduttori, capacità e dielettrici»
---
## Il quadro dell'argano {#quadro}

La miniera Arar fu abbandonata quando la vena di minerale si esaurì, e il suo argano principale è rimasto fermo da allora, con il quadro elettrico aperto. Nkechi Eze ci porta Elisa Lombardi per recuperare alcuni componenti, e le mostra una scheda di condensatori ceramici, piccoli parallelepipedi color sabbia. Molti hanno una capacità misurata molto diversa da quella stampata sull'involucro. Nessuno è guasto. La formula $C = \varepsilon_r\varepsilon_0 A/d$ descrive un condensatore ideale, e i condensatori reali se ne allontanano in molti modi, ciascuno con un suo campo di validità.

## I bordi delle armature {#bordi}

La formula del condensatore piano suppone che il campo sia uniforme fra le armature e nullo fuori. Vicino ai bordi, però, le linee di campo si incurvano verso l'esterno, e una parte del campo occupa lo spazio oltre le armature. Se la distanza fra le armature è molto minore delle loro dimensioni, l'effetto è piccolo; se è paragonabile, la capacità reale supera quella calcolata, perché il campo di bordo aggiunge un contributo.

Per le misure di precisione William Thomson, poi Lord Kelvin, inventò nell'Ottocento l'anello di guardia: un'armatura circondata da un anello conduttore separato da una fessura sottile e mantenuto allo stesso potenziale. Il campo si incurva sotto l'anello, mentre sulla parte centrale resta uniforme. Misurando soltanto la carica della parte centrale si ottiene un condensatore che obbedisce alla formula ideale con grande precisione.

## Dielettrici che perdono la linearità {#linearita}

La relazione $\vec D = \varepsilon_r\varepsilon_0\vec E$ suppone che la polarizzazione sia proporzionale al campo. Per l'aria, il vetro e molte plastiche è un'ottima approssimazione fino a campi vicini alla rottura. I condensatori ceramici dell'argano usano invece materiali come il titanato di bario, che hanno costanti dielettriche di migliaia perché i loro dipoli interni si allineano spontaneamente in piccole regioni del cristallo, e un campo esterno può riorientare intere regioni. In materiali così la polarizzazione segue il campo in modo tutt'altro che proporzionale: cresce rapidamente con campi deboli, poi si satura, e dipende anche dalla storia del materiale, con un ciclo d'isteresi.

Ne seguono due conseguenze pratiche. La capacità di un condensatore ceramico di questo tipo cala quando gli si applica una tensione continua, a volte di più della metà, perché i dipoli già allineati dal campo non possono contribuire ulteriormente. E cambia molto con la temperatura: il titanato di bario perde le sue proprietà speciali sopra una temperatura critica di poco superiore ai cento gradi. Su un pianeta dove l'aria esterna è a {{Tc|0}} gradi, un quadro esposto lavora già vicino a quel limite, e le capacità misurate da Elisa ne portano i segni.

## La costante dielettrica dipende dalla frequenza {#frequenza}

Le molecole d'acqua hanno un dipolo permanente e si orientano nel campo, e questo spiega la costante dielettrica di circa 80 a temperatura ambiente. Orientarsi richiede però un tempo: le molecole devono ruotare in mezzo alle vicine. Se il campo cambia verso miliardi di volte al secondo, come nelle microonde, le molecole riescono a seguirlo soltanto in parte, e la costante dielettrica cala; il ritardo dissipa energia, ed è il principio del forno a microonde. Alle frequenze della luce visibile, centinaia di migliaia di miliardi di oscillazioni al secondo, contribuiscono soltanto gli elettroni, e la costante dielettrica dell'acqua scende a circa 1,8, il quadrato del suo indice di rifrazione. Un numero solo, $\varepsilon_r$, descrive bene un materiale soltanto per campi lenti.

## La scarica è un evento casuale {#caso}

La rigidità dielettrica si presenta come una soglia netta: sotto un certo campo l'isolante regge, sopra si perfora. In realtà la scarica richiede che un primo elettrone libero si trovi nel posto giusto al momento giusto, e la sua comparsa è casuale. Ripetendo la stessa prova molte volte si ottiene una distribuzione di tensioni di scarica, e la tensione che un isolante regge per un secondo è maggiore di quella che regge per un anno. Contano anche l'area degli elettrodi, più grande e più ricca di difetti, la forma della tensione, continua, alternata o impulsiva, e l'età del materiale. Il quaderno della prima spedizione riportava infatti mediane di dieci scariche, e i progettisti della colonia applicano margini ampi.

## Il potenziale perde senso {#induzione}

Tutto il percorso sul potenziale poggia su un fatto: il lavoro del campo elettrico lungo un percorso chiuso è nullo, perché il campo è prodotto da cariche ferme. Quando i campi cambiano nel tempo questo fatto smette di valere. Un campo magnetico variabile produce un campo elettrico le cui linee si chiudono su se stesse, e lungo un percorso chiuso il suo lavoro è diverso da zero: è il principio dei generatori e dei trasformatori, che il percorso affronterà con l'[induzione elettromagnetica](unit:physics-24). In quella situazione il potenziale elettrostatico smette di bastare: la tensione fra due punti dipende dal percorso del filo che li collega, e un voltmetro può indicare valori diversi a seconda di come sono disposti i suoi cavi. Il potenziale torna utile, con qualche correzione, quando le variazioni sono lente rispetto al tempo che la luce impiega ad attraversare il circuito.

## Un elettrone alla volta {#elettrone}

La capacità tratta la carica come una quantità continua. Per un condensatore microscopico la natura granulare della carica diventa visibile. Un'isola metallica di qualche decina di nanometri può avere una capacità dell'ordine di un attofarad, $10^{-18}$ F. Aggiungere un solo elettrone ne cambia il potenziale di

$$\Delta V = \frac{e}{C} \approx \frac{1{,}6 \times 10^{-19}}{10^{-18}}\ \text{V} \approx 0{,}16\ \text{V},$$

e richiede un'energia $e^2/2C$ di circa 80 meV, più dell'energia termica tipica a temperatura ambiente, circa 26 meV. Gli elettroni entrano nell'isola uno alla volta, ciascuno soltanto quando la tensione applicata basta a pagare il suo ingresso. I transistor a singolo elettrone sfruttano questo blocco, che a temperatura ambiente richiede isole minuscole e diventa più facile da osservare al freddo. Sotto questa scala la descrizione classica del condensatore cede il passo alla meccanica quantistica.

## Riassunto {#riassunto}

La formula del condensatore piano trascura i campi di bordo, che l'anello di guardia di Kelvin permette di eliminare. La relazione lineare fra $\vec D$ ed $\vec E$ fallisce nei materiali ferroelettrici, la cui capacità dipende dalla tensione, dalla temperatura e dalla storia. La costante dielettrica dipende dalla frequenza, e quella dell'acqua scende da 80 a meno di 2 passando dai campi lenti alla luce. La scarica è un evento casuale che dipende da tempo, area e forma della tensione. Il potenziale elettrostatico vale soltanto per campi che non cambiano nel tempo, o cambiano lentamente. Per condensatori di un attofarad la carica granulare diventa visibile, e l'ingresso di un elettrone richiede un'energia maggiore di quella termica.

## Domande di controllo {#controllo}

::: esercizio L'isola più grande [medio]
Un'isola metallica ha una capacità di $10^{-16}$ F. Di quanto cambia il suo potenziale per l'ingresso di un elettrone, e si osserva il blocco a temperatura ambiente?
>>> soluzione
$\Delta V = 1{,}6 \times 10^{-19}/10^{-16} = 1{,}6$ mV, ed $e^2/2C \approx 0{,}8$ meV, molto meno dei 26 meV termici: a temperatura ambiente il blocco scompare, e serve un forte raffreddamento.
:::

::: esercizio L'anello di guardia [medio]
Perché un anello di guardia funziona soltanto se è mantenuto allo stesso potenziale dell'armatura che circonda?
>>> soluzione
Se il potenziale fosse diverso, fra anello e armatura ci sarebbe un campo, e il campo sopra l'armatura centrale si deformerebbe vicino alla fessura; allo stesso potenziale le due superfici formano un'unica superficie equipotenziale piana.
:::

::: esercizio Il condensatore polarizzato [avanzato]
Un condensatore ceramico da 10 µF perde il 60% della sua capacità sotto una tensione continua di 25 V. Quanta energia immagazzina a quella tensione, e quanta ne immagazzinerebbe se restasse ideale?
>>> soluzione
Approssimando con la capacità effettiva di 4 µF, $\frac12 \cdot 4 \times 10^{-6} \cdot 625 \approx 1{,}3$ mJ; con 10 µF sarebbero 3,1 mJ. Per un dielettrico di questo tipo il calcolo esatto richiede l'integrale di $V\,\mathrm{d}Q$; l'ordine di grandezza resta quello trovato.
:::

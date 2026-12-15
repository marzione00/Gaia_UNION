---
id: m11
titolo: Una membrana di vetro che sente i protoni
sottotitolo: Biografia dell'elettrodo a vetro, dalla fisiologia del 1906 alla sonda caduta vicino alla colonia
tipo: strumento
livello: base
minuti: 30
luogo: sito:sonda
concetti: misura del pH con l'elettrodo a vetro; pH e pOH; dipendenza del prodotto ionico dalla temperatura; acidi e basi forti
fonti: M. Cremer, Über die Ursache der elektromotorischen Eigenschaften der Gewebe, Zeitschrift für Biologie 47 (1906) 562; F. Haber, Z. Klemensiewicz, Über elektrische Phasengrenzkräfte, Zeitschrift für physikalische Chemie 67 (1909) 385-431; S. P. L. Sørensen, Enzymstudien II, Biochemische Zeitschrift 21 (1909) 131-304; Arnold and Mabel Beckman Foundation, A (very) brief history of pH measurements; P. Spitzer, K. W. Pratt, The history and development of a rigorous metrological basis for pH measurements, Journal of Solid State Electrochemistry 15 (2011) 69-76
c-sl25: 0.1984*298.15
c-sl: 0.1984*T
c-mis: 55.1
c-eff: 100*mis/sl25
---
## La sonda nel cratere {#sonda}

Pochi chilometri a sud di {{colonia}} giace una sonda automatica, scesa sul pianeta anni prima della colonia per studiare le acque della zona. Il suo braccio di campionamento contiene ancora un sensore di pH, un piccolo cilindro con la punta di vetro sottile, protetto da una gabbia metallica. Hana Rautio lo ha smontato e portato in laboratorio. Lo strumento funziona ancora, ma le sue letture sono sbagliate di qualche decimo di unità. Per capire perché, conviene ripercorrere la storia di quella punta di vetro.

## Un fisiologo e una membrana {#cremer}

Nel 1906 il fisiologo tedesco Max Cremer studiava le proprietà elettriche dei tessuti viventi. Le membrane delle cellule separano soluzioni diverse, e fra i due lati di una membrana si stabilisce una differenza di potenziale. Cremer cercava un modello semplice di membrana e scelse una bolla di vetro sottilissimo, con soluzioni diverse dentro e fuori. Osservò che fra i due lati del vetro compariva una tensione, e che questa dipendeva dall'acidità delle due soluzioni. Il suo interesse restava la fisiologia, e l'idea di uno strumento di misura gli era estranea. Aveva però scoperto che il vetro può comportarsi come una membrana sensibile agli ioni idrogeno.

## Il 1909, un anno per il pH {#1909}

Tre anni dopo accaddero due cose quasi contemporanee. A Copenaghen il chimico danese Søren Sørensen, che studiava l'effetto dell'acidità sugli enzimi nel laboratorio della birreria Carlsberg, propose la scala del pH, come racconta il paragrafo [La scala del pH](unit:chemistry-21#ph) del libro. A Karlsruhe Fritz Haber e il suo studente Zygmunt Klemensiewicz ripresero la bolla di Cremer, la usarono per seguire una titolazione acido-base e dimostrarono che la tensione cambiava in proporzione al logaritmo della concentrazione degli ioni idrogeno. L'elettrodo a vetro era diventato uno strumento.

Per molti anni, però, il riferimento dei laboratori rimase l'elettrodo a idrogeno: una lamina di platino ricoperta di platino finissimo, immersa nella soluzione e lambita da idrogeno gassoso. È preciso, ed è ancora oggi il riferimento della scala dei potenziali elettrochimici, ma è scomodo: richiede una bombola di idrogeno, si avvelena facilmente e funziona male nelle soluzioni che contengono sostanze ossidanti o riducenti. L'elettrodo a vetro era più comodo, ma aveva un problema serio. La membrana di vetro ha una resistenza elettrica enorme, e la piccola corrente che la attraversa si poteva misurare soltanto con galvanometri delicatissimi e costosi.

## I limoni della California {#beckman}

La soluzione venne da un problema industriale. Nel 1934 Glen Joseph, un chimico che lavorava per l'associazione dei coltivatori di agrumi della California, doveva misurare l'acidità di succhi di limone trattati con anidride solforosa, da cui si ricavavano pectina e acido citrico. L'anidride solforosa rendeva inutilizzabili gli elettrodi a idrogeno; gli elettrodi a vetro disponibili erano fragili e le misure lente. Joseph chiese aiuto a un suo vecchio compagno di università, Arnold Beckman, che insegnava chimica al Caltech e aveva lavorato nei laboratori della compagnia telefonica Bell.

Beckman ebbe un'idea da elettronico: invece di misurare direttamente la corrente debolissima, la amplificò con un circuito a valvole, capace di trasformarla in un segnale leggibile con uno strumento robusto ed economico. Il risultato fu un apparecchio compatto, che Beckman chiamò acidimetro. Nel 1936 cominciò a venderlo, e la sua piccola società divenne in pochi decenni una grande industria di strumenti scientifici. L'elettrodo a vetro, con il suo amplificatore, uscì dai laboratori specializzati e arrivò nelle industrie, negli ospedali, nelle scuole.

## Come funziona oggi {#funziona}

Il sensore della sonda è un elettrodo combinato: nello stesso cilindro stanno l'elettrodo a vetro e un elettrodo di riferimento, che fornisce una tensione stabile. La parte sensibile è la punta di vetro, spessa una frazione di millimetro. Le sue superfici si idratano e scambiano ioni idrogeno con la soluzione; la differenza fra l'acidità esterna e quella della soluzione interna produce la tensione misurata. In condizioni ideali la tensione cambia di una quantità fissa per ogni unità di pH, proporzionale alla temperatura assoluta: circa {{sl25|1}} millivolt a 25 gradi, circa {{sl|1}} a {{Tc|0}} gradi.

Un elettrodo reale si allontana dal comportamento ideale per tre ragioni. La pendenza, cioè il numero di millivolt per unità di pH, diminuisce con l'invecchiamento del vetro. Il punto zero si sposta, perché la soluzione interna e il riferimento cambiano lentamente. Infine il vetro risponde un poco anche ad altri ioni: in soluzioni molto basiche e ricche di sodio l'elettrodo scambia il sodio per ioni idrogeno e indica un pH troppo basso, un difetto noto come errore alcalino.

## La taratura della sonda {#taratura}

Per questo un pH-metro si tara prima dell'uso con soluzioni tampone di pH noto, preparate secondo norme internazionali che garantiscono la riferibilità delle misure. Hana usa due tamponi a 25 gradi, uno a pH 4,01 e uno a pH 7,00, e misura la tensione in ciascuno. La differenza fra le due tensioni divisa per la differenza dei pH dà la pendenza effettiva: per il sensore della sonda risulta di circa {{mis|1}} millivolt per unità, il {{eff|0}}% del valore ideale. È un vetro invecchiato. Lo strumento della sonda, che usava la pendenza ideale memorizzata alla partenza, sbagliava di circa sette centesimi di unità per ogni unità di distanza dal punto zero, cioè di qualche decimo per un campione lontano dalla neutralità.

I produttori di elettrodi considerano buona una pendenza fra il 95 e il 105% del valore ideale, e consigliano di pulire o sostituire l'elettrodo quando scende sotto quella soglia. Il sensore della sonda va quindi sostituito, ma racconta ancora una cosa utile: le acque che ha misurato negli anni sono state registrate con la tensione grezza, e con la pendenza appena misurata Hana può correggere tutti i dati vecchi. Gli strumenti che conservano le misure originali, oltre ai risultati elaborati, permettono di ricalcolare il passato.

## Domande di controllo {#controllo}

::: esercizio La pendenza ideale [base]
Calcola la variazione di tensione di un elettrodo a vetro ideale fra pH 4,00 e pH 9,00, a 25 °C e a {{Tc|0}} °C.
>>> soluzione
Cinque unità di pH: circa $5 \times {{sl25|1}} \approx 296$ mV a 25 °C e circa $5 \times {{sl|1}} \approx 357$ mV a {{Tc|0}} °C.
:::

::: esercizio Perché amplificare [base]
Qual era il problema pratico degli elettrodi a vetro prima dell'acidimetro di Beckman, e come lo risolse l'amplificatore?
>>> soluzione
La membrana di vetro ha una resistenza elettrica altissima, e la corrente che la attraversa si poteva misurare soltanto con galvanometri delicati e costosi. L'amplificatore a valvole trasformava quella corrente debolissima in un segnale leggibile con uno strumento robusto.
:::

::: esercizio Correggere i dati vecchi [medio]
La sonda aveva registrato una tensione di 110 mV rispetto al tampone a pH 7,00, nel verso acido. Con la pendenza ideale a 25 °C il pH calcolato era 5,14. Quale pH si ottiene con la pendenza misurata, {{mis|1}} mV per unità?
>>> soluzione
Con la pendenza ideale: $7{,}00 - 110/{{sl25|2}} \approx 5{,}14$. Con quella misurata: $7{,}00 - 110/{{mis|1}} \approx 5{,}00$. La correzione vale circa 0,14 unità.
:::

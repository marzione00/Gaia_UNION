---
id: m03
titolo: Il banco dei condensatori
sottotitolo: Capitolo di campo all'avamposto ai piedi della scarpata, dove un montacarichi solleva i container della miniera e restituisce energia quando li cala, sulla capacità, sul condensatore piano, sui condensatori in serie e in parallelo, sull'energia immagazzinata e sulla sua densità, sui dielettrici, sulla polarizzazione, sul campo di spostamento e sulla rigidità dielettrica
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: capacità; condensatore piano; condensatori in serie e in parallelo; energia del condensatore; densità di energia del campo elettrico; dielettrici e costante dielettrica; polarizzazione e campo di spostamento; rigidità dielettrica e scarica nei gas
fonti: Libro della galassia, capitolo «Potenziale ed energia elettrica», paragrafi «Potenziale, conduttori, capacità e dielettrici» ed «Energia immagazzinata in un condensatore»; per le celle a doppio strato, le schede tecniche dei costruttori di supercondensatori da 3000 farad
c-mgh: 1e4*g*80/1e6
---
## Il montacarichi di Solten {#montacarichi}

L'avamposto Solten sta ai piedi della scarpata che separa l'altopiano della colonia dalla pianura delle miniere. Un montacarichi su rotaie inclinate porta su per ottanta metri di dislivello i container pieni di minerale, e riporta giù quelli vuoti. Ogni salita di un container da dieci tonnellate richiede, contro la gravità del pianeta, un'energia di circa {{mgh|1}} megajoule; ogni discesa ne restituisce quasi altrettanta, perché il motore del montacarichi, frenando il carico, funziona da generatore.

Nkechi Eze mostra a Elisa Lombardi dove finisce quell'energia: in un armadio refrigerato, dentro lo scafo dell'avamposto, ottocento cilindri d'alluminio grandi come una bottiglia sono collegati fra loro da sbarre di rame. Sono supercondensatori, e accumulano in pochi secondi l'energia della discesa per restituirla alla salita successiva. Le batterie della colonia immagazzinano molta più energia per chilogrammo, ma si caricano più lentamente e si consumano dopo qualche migliaio di cicli; i condensatori reggono centinaia di migliaia di cicli rapidi.

## Che cos'è la capacità {#capacita}

Un condensatore è fatto di due conduttori, le armature, separati da un isolante. Collegandolo a un generatore, una delle armature si carica con $+Q$ e l'altra con $-Q$, e fra le due si stabilisce una differenza di potenziale $V$. Raddoppiando la carica raddoppia il campo fra le armature, e con esso la differenza di potenziale: carica e tensione sono proporzionali. Il rapporto fra le due è la capacità,

$$C = \frac{Q}{V},$$

che dipende soltanto dalla forma e dalla posizione dei conduttori e dal materiale che li separa. Si misura in farad: un farad è un coulomb per volt. Alessandro Volta, che negli anni intorno al 1780 studiò la relazione fra la quantità di elettricità e la tensione, introdusse proprio i termini di capacità e di tensione.

## Il condensatore piano {#piano}

Il condensatore più semplice è fatto di due lastre piane di area $A$, parallele, a distanza $d$ molto minore delle loro dimensioni. Le cariche si distribuiscono uniformemente sulle facce interne con densità $\sigma = Q/A$, e la legge di Gauss dà fra le lastre un campo uniforme

$$E = \frac{\sigma}{\varepsilon_0} = \frac{Q}{\varepsilon_0 A}.$$

La differenza di potenziale vale $V = Ed$, e quindi

$$C = \frac{\varepsilon_0 A}{d}.$$

La capacità cresce con l'area e diminuisce con la distanza. Due lastre di un metro quadrato a un millimetro di distanza, con l'aria in mezzo, hanno una capacità di appena 8,9 nanofarad. Per costruire un condensatore piano da un farad con lo stesso spazio fra le lastre servirebbero armature di più di cento chilometri quadrati, un quadrato di oltre dieci chilometri di lato. Il farad è un'unità enorme, e i cilindri dell'armadio di Nkechi, che ne valgono tremila ciascuno, devono ricorrere a un trucco che si vedrà più avanti.

## In serie e in parallelo {#serie}

Un solo cilindro sopporta al massimo 2,7 volt. Per lavorare a tensioni più alte i condensatori vanno collegati in serie, uno dopo l'altro. In serie ogni condensatore porta la stessa carica, perché le armature affacciate di due condensatori vicini formano un conduttore isolato, inizialmente neutro; le tensioni si sommano, e la capacità equivalente soddisfa

$$\frac{1}{C_{\text{serie}}} = \frac{1}{C_1} + \frac{1}{C_2} + \dots$$

Collegati in parallelo, cioè con le armature corrispondenti unite fra loro, i condensatori hanno tutti la stessa tensione, le cariche si sommano, e si sommano le capacità:

$$C_{\text{parallelo}} = C_1 + C_2 + \dots$$

Nell'armadio dell'avamposto gli ottocento cilindri formano quattro file di duecento in serie, e le quattro file sono collegate in parallelo. Ogni fila regge $200 \cdot 2{,}7 = 540$ V e ha una capacità di $3000/200 = 15$ F; le quattro file insieme valgono 60 F a 540 V.

## L'energia immagazzinata {#energia}

Caricare un condensatore costa lavoro, perché ogni nuova carica va spinta contro la differenza di potenziale creata da quelle già presenti. Quando l'armatura porta la carica $q$, la tensione vale $q/C$, e portare una carica in più $\mathrm{d}q$ richiede $\mathrm{d}W = (q/C)\,\mathrm{d}q$. Sommando da zero alla carica finale $Q$ si ottiene l'[energia del condensatore](unit:physics-22#g-energia):

$$U = \int_0^Q \frac{q}{C}\,\mathrm{d}q = \frac{Q^2}{2C} = \frac{1}{2}CV^2 = \frac{1}{2}QV.$$

Il fattore un mezzo ricorda che la tensione cresce durante la carica: le prime cariche passano gratis, le ultime pagano la tensione piena. Un cilindro da 3000 F a 2,7 V contiene circa 11 kJ, cioè 3 wattora; l'intero banco, con 60 F a 540 V, circa 8,7 MJ, quanto serve per una salita del montacarichi. Con una batteria agli ioni di litio della stessa energia si risparmierebbe più di nove decimi della massa: i cilindri pesano mezzo chilo ciascuno e accumulano circa 6 wattora per chilogrammo, le batterie intorno a 200.

## L'energia sta nel campo {#densita}

L'energia di un condensatore si può attribuire al campo fra le armature. Nel condensatore piano, sostituendo $C = \varepsilon_0 A/d$ e $V = Ed$,

$$U = \frac{1}{2}\varepsilon_0 E^2 \,(Ad),$$

dove $Ad$ è il volume occupato dal campo. La densità d'energia del campo elettrico è quindi

$$u = \frac{1}{2}\varepsilon_0 E^2.$$

Il risultato, dimostrato qui per un caso particolare, vale in generale: dovunque ci sia un campo elettrico c'è energia, in ragione del quadrato del campo. L'aria terrestre sopporta circa tre milioni di volt al metro prima di diventare conduttrice, e a quel campo la densità d'energia è appena 40 joule per metro cubo. Se l'aria densa del pianeta reggesse un campo sette volte maggiore, la densità crescerebbe di quasi cinquanta volte, fino a circa 2 kJ per metro cubo: un condensatore ad aria resta comunque un pessimo serbatoio d'energia.

## I dielettrici {#dielettrici}

Nel 1837 Michael Faraday riempì lo spazio fra le armature di un condensatore sferico con gommalacca, zolfo o vetro, e trovò che, alla stessa tensione, il condensatore accoglieva più carica che con l'aria. Il rapporto fra la capacità con l'isolante e quella con il vuoto è la costante dielettrica relativa $\varepsilon_r$ del materiale:

$$C = \varepsilon_r \varepsilon_0 \frac{A}{d}.$$

Per l'aria $\varepsilon_r$ supera l'unità di pochi diecimillesimi; per le plastiche vale fra 2 e 4, per il vetro fra 4 e 10, per l'acqua circa 80 a temperatura ambiente e circa 60 alla temperatura media del pianeta.

Il motivo sta nelle molecole dell'isolante. In un campo elettrico ogni molecola si deforma un poco, con le cariche positive spinte nel verso del campo e quelle negative nel verso opposto, e le molecole che hanno già un dipolo, come quelle dell'acqua, tendono a orientarsi. L'isolante si polarizza. All'interno le cariche dei dipoli vicini si compensano, ma sulle due facce affacciate alle armature resta uno strato di cariche legate di segno opposto a quelle delle armature, che riduce il campo. A parità di carica libera sulle armature, il campo nell'isolante diventa $E_0/\varepsilon_r$, la tensione cala nella stessa proporzione e la capacità cresce.

## Il campo di spostamento {#spostamento}

La polarizzazione $\vec P$ è il momento di dipolo per unità di volume dell'isolante, e la densità delle cariche legate sulla sua superficie vale $\sigma_b = \vec P \cdot \hat n$. Nella legge di Gauss compaiono allora due specie di carica: quelle libere, che si possono portare e togliere con un filo, e quelle legate, che dipendono dal campo stesso. Conviene separarle definendo il [campo di spostamento](unit:physics-22#s-7-3)

$$\vec D = \varepsilon_0 \vec E + \vec P, \qquad \oint \vec D \cdot \mathrm{d}\vec A = Q_{\text{libera}}.$$

Il flusso di $\vec D$ dipende soltanto dalle cariche libere. Nel condensatore piano $D = \sigma$, la densità di carica libera sulle armature, con o senza isolante. Nei materiali lineari e isotropi $\vec P$ è proporzionale a $\vec E$ e $\vec D = \varepsilon_r \varepsilon_0 \vec E$; la relazione vale soltanto per questi materiali, e in un cristallo o in un isolante sottoposto a campi molto intensi diventa più complicata.

## Il trucco dei supercondensatori {#doppio-strato}

I cilindri dell'avamposto usano due accorgimenti insieme. Le armature sono fatte di carbone attivo, un materiale spugnoso che offre più di mille metri quadrati di superficie per grammo. L'isolante è sostituito da uno strato di ioni dell'elettrolita che si dispone a ridosso della superficie del carbone, a meno di un nanometro dalle cariche dell'armatura. Area enorme e distanza minuscola danno capacità di migliaia di farad, con un prezzo: oltre i 2,7 volt l'elettrolita si decompone. Le schede tecniche fissano anche una temperatura massima di esercizio intorno ai 65 gradi, e per questo l'armadio è refrigerato: l'aria del pianeta, a {{Tc|0}} gradi, li rovinerebbe in poco tempo.

## La rigidità dielettrica {#rigidita}

Ogni isolante sopporta un campo massimo, la sua rigidità dielettrica, oltre il quale gli elettroni vengono strappati agli atomi e l'isolante si perfora. Per l'aria terrestre in condizioni ordinarie la rigidità è di circa 3 MV/m; per le pellicole di plastica dei condensatori di potenza, alcune centinaia di MV/m. La tensione massima di un condensatore è il prodotto della rigidità per lo spessore dell'isolante, e la sua energia massima per unità di volume cresce con il quadrato della rigidità. Nei gas la rigidità dipende dalla densità, e nell'aria del pianeta è molto maggiore che sulla Terra: un tema che la colonia ha misurato con cura fin dalla prima spedizione.

## Riassunto {#riassunto}

La capacità è il rapporto fra la carica e la tensione di un condensatore; per il condensatore piano vale $\varepsilon_0 A/d$. In parallelo le capacità si sommano, in serie si sommano gli inversi. L'energia di un condensatore vale $\frac12 CV^2$, e si può attribuire al campo con la densità $\frac12\varepsilon_0E^2$. Un isolante fra le armature si polarizza, riduce il campo a parità di carica e moltiplica la capacità per la costante dielettrica relativa. Il campo di spostamento $\vec D$ ha un flusso che dipende soltanto dalle cariche libere. La rigidità dielettrica fissa il campo massimo che un isolante sopporta.

## Domande di controllo {#controllo}

::: esercizio La capacità di due lastre [base]
Due lastre di 0,50 m² distano 2,0 mm nel vuoto. Quanto vale la capacità? E con una plastica di costante dielettrica 2,5 in mezzo?
>>> soluzione
$C = 8{,}854 \times 10^{-12} \cdot 0{,}50/0{,}0020 \approx 2{,}2$ nF; con la plastica $2{,}5$ volte tanto, circa $5{,}5$ nF.
:::

::: esercizio Tre condensatori in serie [medio]
Tre condensatori da 6, 3 e 2 µF sono collegati in serie a 12 V. Quanto vale la capacità equivalente e quale carica porta ciascuno?
>>> soluzione
$1/C = 1/6 + 1/3 + 1/2 = 1$, quindi $C = 1$ µF. In serie la carica è la stessa per tutti: $Q = CV = 12$ µC.
:::

::: esercizio La tensione raddoppiata [medio]
Un condensatore carico viene staccato dal generatore e la distanza fra le armature viene raddoppiata. Che cosa succede alla carica, alla tensione e all'energia?
>>> soluzione
La carica resta la stessa, la capacità si dimezza, la tensione raddoppia e l'energia $Q^2/2C$ raddoppia: il lavoro fatto per allontanare le armature, che si attraggono, finisce nell'energia del campo.
:::

::: esercizio Lo strato di ioni [avanzato]
Se lo strato di ioni di un supercondensatore si comportasse come un condensatore piano con $\varepsilon_r = 10$ e $d = 0{,}5$ nm, quale capacità avrebbe un metro quadrato di superficie?
>>> soluzione
$C = 10 \cdot 8{,}854 \times 10^{-12}/0{,}5 \times 10^{-9} \approx 0{,}18$ F per metro quadrato: con mille metri quadrati per grammo si arriva a centinaia di farad per grammo di carbone.
:::

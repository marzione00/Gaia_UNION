---
id: m16
titolo: Il sorteggio degli orti di Riis
sottotitolo: La colonia riapre le serre abbandonate come orti familiari e li assegna per sorteggio; la probabilità classica dice che ogni famiglia ha le stesse possibilità, il complemento conta le famiglie escluse per anni di fila, un'urna mal mescolata tradisce l'equità, e il sorteggio entra nella storia della democrazia da Atene alle assemblee di cittadini
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: probabilità classica; combinazioni; indipendenza; unione e complemento; probabilità condizionata
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Conteggio di esiti e configurazioni», «Modelli di probabilità» e «Condizionamento e indipendenza»; Aristotele, Politica, libro IV; Stephen E. Fienberg, Randomization and social affairs: the 1970 draft lottery, Science, volume 171, 1971
---
## Le serre da riaprire {#serre}

Le Domus vitreae Riis furono abbandonate cinque anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di fila. Nei telai sfondati sopravvivono, inselvatichite, alcune delle colture di allora. Il consiglio di {{colonia}} ha deciso di ripararle e di dividerle in dodici orti familiari, ciascuno coltivato da una famiglia per una stagione. Le famiglie che hanno chiesto un orto sono quaranta. Il consiglio propone di assegnarli per sorteggio, e chiede alla classe di Annunziata Varchi di preparare una nota che spieghi il metodo all'assemblea della colonia.

## Le stesse possibilità per tutti {#equita}

Il sorteggio si fa con quaranta gettoni uguali, uno per famiglia, mescolati in un'urna; se ne estraggono dodici. Ogni gruppo di dodici famiglie ha la stessa probabilità di uscire, e i gruppi possibili sono $\binom{40}{12}$, più di cinque miliardi. I gruppi che contengono una famiglia fissata, per esempio quella di Ippolito Gualandi, si ottengono scegliendo le altre undici fra le trentanove rimaste, e sono $\binom{39}{11}$. La probabilità di ottenere un orto è il loro rapporto:

$$\frac{\binom{39}{11}}{\binom{40}{12}}=\frac{12}{40}=0{,}3.$$

Il risultato si ottiene anche senza calcoli, per simmetria: dodici posti fra quaranta famiglie in condizioni identiche danno a ciascuna dodici possibilità su quaranta. L'equità del sorteggio sta qui: prima dell'estrazione ogni famiglia ha la stessa probabilità, e nessuno può influire sull'esito.

## Tre stagioni di fila {#stagioni}

Ippolito osserva che le famiglie escluse vorrebbero almeno una garanzia per gli anni successivi. Se ogni stagione si rifà lo stesso sorteggio, in modo indipendente, una famiglia resta senza orto in una stagione con probabilità 0,7, e per tre stagioni di fila con probabilità $0{,}7^3=0{,}343$. Per complemento, la probabilità di ottenere almeno un orto in tre stagioni è $1-0{,}343\approx0{,}66$. Su quaranta famiglie, circa quattordici resterebbero escluse per tre anni, pur avendo avuto ogni anno le stesse possibilità delle altre.

La classe propone una variante: chi ha già coltivato un orto esce dall'urna finché tutte le famiglie hanno avuto il loro turno. Nella prima stagione si estraggono dodici famiglie su quaranta, nella seconda dodici sulle ventotto rimaste, nella terza dodici sulle sedici che restano. In tre stagioni trentasei famiglie su quaranta hanno un orto, e la probabilità per ciascuna sale a $36/40=0{,}9$. La probabilità di ottenere l'orto nella seconda stagione, sapendo di essere stati esclusi nella prima, vale $12/28\approx0{,}43$: la regola cambia le probabilità condizionate, e lascia a ogni famiglia la stessa probabilità complessiva.

## Un'urna mal mescolata {#urna}

Un sorteggio è equo soltanto se il meccanismo lo è. Annunziata racconta alla classe un episodio studiato dagli statistici. Nel dicembre 1969 gli Stati Uniti stabilirono con un sorteggio l'ordine di chiamata alle armi: i 366 giorni dell'anno, chiusi in capsule, furono estratti da un contenitore, e chi era nato nei giorni estratti per primi veniva chiamato per primo. Le capsule erano state inserite mese per mese, e il mescolamento fu insufficiente: i nati negli ultimi mesi dell'anno ricevettero in media numeri di chiamata più bassi degli altri. L'analisi pubblicata da Stephen Fienberg nel 1971 mostrò che una differenza così sistematica difficilmente poteva nascere dal caso. L'anno dopo la procedura fu cambiata.

Per gli orti la classe propone tre accorgimenti. I gettoni devono essere identici al tatto. L'urna va scossa a lungo, in pubblico, e l'estrazione affidata a una persona bendata. L'elenco dei numeri associati alle famiglie va reso pubblico prima del sorteggio, perché nessuno possa cambiarlo dopo.

## Un dado per quaranta famiglie {#dado}

Ippolito propone di fare il sorteggio con i dadi, che tutti possono controllare. Due dadi danno 36 coppie equiprobabili, meno delle quaranta famiglie; la somma dei due dadi, poi, è lontana dall'equiprobabilità. Tre lanci di un dado danno invece $6^3=216$ terne ordinate, tutte con la stessa probabilità. La classe numera le terne da 1 a 216 e tiene soltanto le prime 200, cioè cinque blocchi da quaranta: la terna numero $t$ indica la famiglia che corrisponde al resto della divisione di $t$ per 40, contando il resto zero come famiglia 40. Ogni famiglia riceve esattamente cinque terne. Se esce una terna oltre la duecentesima, i tre lanci si ripetono. Il rifiuto capita con probabilità $16/216\approx0{,}074$ e lascia intatta l'equità, perché le terne accettate restano equiprobabili e ogni famiglia ne possiede lo stesso numero. Una famiglia già estratta che esca di nuovo viene saltata, e si ripetono i lanci.

## Quando i titoli sono diversi {#titoli}

Il sorteggio tratta tutte le famiglie allo stesso modo, ed è giusto quando le loro richieste hanno lo stesso peso. All'assemblea qualcuno osserva che dieci famiglie hanno lavorato alla riparazione delle tubazioni, e propone di dare loro due gettoni ciascuna. Con cinquanta gettoni, alla prima estrazione una di quelle famiglie esce con probabilità $2/50$, un'altra con probabilità $1/50$: il sorteggio pesato resta casuale, e trasforma in probabilità una scelta di valore. Il calcolo dice quanto pesa ciascun gettone in più; la decisione su chi meriti un gettone in più appartiene all'assemblea.

## Il sorteggio nella storia {#storia}

Nell'Atene classica gran parte delle cariche pubbliche, compresi i membri del Consiglio dei Cinquecento e i giurati dei tribunali, veniva assegnata per sorteggio, con macchine di pietra chiamate kleroteria. Aristotele, nella Politica, scrive che l'assegnazione delle cariche per sorteggio è considerata democratica, e l'elezione oligarchica. Oggi il sorteggio sceglie le giurie popolari in molti paesi, e assemblee di cittadini estratti a sorte discutono questioni difficili: in Irlanda, fra il 2016 e il 2017, un'assemblea di 99 cittadini scelti a caso, con un campionamento che rispettava la composizione della popolazione per età, sesso e territorio, discusse la legge sull'aborto prima del referendum del 2018.

## Che cosa resta {#bilancio}

Un sorteggio con gettoni identici e ben mescolati dà a ogni partecipante la stessa probabilità, che per simmetria vale il numero di posti diviso il numero di partecipanti. Ripetuto in modo indipendente, lascia alcune famiglie escluse per anni di fila, e una regola di rotazione può ridurre questo rischio senza rinunciare alla casualità. L'equità dipende dal meccanismo fisico tanto quanto dalla formula. Quando le richieste hanno pesi diversi, il sorteggio pesato traduce una decisione politica in probabilità, e la decisione resta da discutere. La nota della classe viene letta all'assemblea, e il sorteggio è fissato per il primo giorno della nuova stagione.

## Domande di controllo {#controllo}

::: esercizio Due famiglie insieme [base]
Qual è la probabilità che la famiglia di Ippolito e quella di una sua vicina ottengano entrambe un orto, nel sorteggio di dodici orti fra quaranta famiglie?
>>> soluzione
$\dfrac{\binom{38}{10}}{\binom{40}{12}}=\dfrac{12\cdot11}{40\cdot39}=\dfrac{132}{1560}\approx0{,}085$. È meno di $0{,}3^2=0{,}09$, perché le due estrazioni dipendono l'una dall'altra.
:::

::: esercizio Quattro stagioni [base]
Con sorteggi indipendenti, qual è la probabilità di restare senza orto per quattro stagioni di fila?
>>> soluzione
$0{,}7^4\approx0{,}24$.
:::

::: esercizio Il gettone doppio [base]
Con dieci famiglie a due gettoni e trenta a un gettone, qual è la probabilità che il primo gettone estratto appartenga a una famiglia con due gettoni?
>>> soluzione
I gettoni delle famiglie con due gettoni sono 20 su 50: la probabilità è $20/50=0{,}4$, contro una quota di famiglie di $10/40=0{,}25$.
:::

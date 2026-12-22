---
id: m03
titolo: I filtri della miniera Pane
sottotitolo: Capitolo di approfondimento nella miniera dei fondali, dove i filtri delle pompe arrivano da due fornitori e qualcuno è difettoso, per imparare l'inversione del condizionamento con la formula di Bayes, le prove ripetute e la distribuzione binomiale, il confronto fra probabilità teorica e frequenza osservata e la legge dei grandi numeri
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:miniera
concetti: probabilità condizionata; formula di Bayes; distribuzione binomiale; frequenza relativa e legge dei grandi numeri; indipendenza
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Condizionamento e indipendenza», con il sottoparagrafo «Un'inversione del condizionamento, con numeri controllabili», «Prove ripetute e modello binomiale» e «Probabilità teorica e frequenza osservata»; unità «Combinatoria, probabilità e statistica» del percorso guidato
---
## I filtri delle pompe {#filtri}

Nella Fodina Pane cinque persone estraggono minerale dai fondali costieri, e un rover lo porta a {{colonia}}, a 1,3 chilometri. Le pompe che tengono asciutti i pozzi di scavo hanno filtri che si sostituiscono ogni settimana. I filtri arrivano da due fornitori: l'officina della colonia, che ne produce il 70%, e le spedizioni dall'orbita, che forniscono il restante 30%. Dalle prove di collaudo risulta che il 3% dei filtri dell'officina è difettoso, contro il 6% di quelli spediti.

Una mattina una pompa si ferma per un filtro difettoso. Il capo della miniera chiede a Leopoldo Cicognani da dove venga probabilmente il filtro, e se valga la pena di rivedere gli ordini. Annunziata Varchi porta la classe alla miniera, perché la domanda richiede di rovesciare una probabilità condizionata.

## Rovesciare il condizionamento {#bayes}

Ippolito Gualandi risponde subito: il filtro viene probabilmente dalle spedizioni, perché i loro filtri sono difettosi due volte più spesso. Annunziata gli chiede di controllare con i numeri, traducendo le percentuali in un lotto di riferimento di 1000 filtri.

| provenienza | filtri | difettosi | buoni |
|---|---|---|---|
| officina | 700 | $700\cdot0{,}03=21$ | 679 |
| spedizioni | 300 | $300\cdot0{,}06=18$ | 282 |
| totale | 1000 | 39 | 961 |

Il filtro della pompa ferma appartiene al gruppo dei 39 difettosi, e di questi 21 vengono dall'officina. La probabilità che venga dall'officina, sapendo che è difettoso, è quindi $21/39=7/13$, circa il 54%. Ippolito aveva torto: l'officina produce filtri migliori, ma ne produce così tanti che la maggior parte dei difettosi viene comunque da lì.

Annunziata ritrova il risultato con le probabilità. Chiamiamo $O$ l'evento «il filtro viene dall'officina», $S$ l'evento «viene dalle spedizioni» e $D$ l'evento «è difettoso». I due gruppi di difettosi sono disgiunti e insieme formano $D$:
$$P(D)=P(O)\,P(D\mid O)+P(S)\,P(D\mid S)=0{,}7\cdot0{,}03+0{,}3\cdot0{,}06=0{,}039.$$
La definizione della probabilità condizionata, letta nei due versi, dà $P(O\cap D)=P(D\mid O)\,P(O)$, e quindi
$$P(O\mid D)=\frac{P(D\mid O)\,P(O)}{P(D)}=\frac{0{,}021}{0{,}039}=\frac7{13}.$$
È la formula di Bayes: permette di passare dalla probabilità dell'effetto data la causa, il 3% di difetti dell'officina, alla probabilità della causa dato l'effetto, il 54% di difettosi provenienti dall'officina. Il 3% e il 54% rispondono a domande diverse, con denominatori diversi: il primo conta fra i filtri dell'officina, il secondo fra i filtri difettosi. Scambiarli è uno degli errori più comuni nel ragionamento probabilistico. Gli altri 18 difettosi vengono dalle spedizioni, $P(S\mid D)=18/39=6/13$, e le due probabilità condizionate sommano a 1, perché l'officina e le spedizioni esauriscono le provenienze dei filtri.

Il capo della miniera trae la sua conclusione: conviene migliorare l'officina, da cui vengono più della metà dei guasti, anche se le spedizioni hanno un tasso di difetti doppio.

## Prove ripetute {#binomiale}

La seconda domanda riguarda le scatole. Le spedizioni arrivano in scatole di 10 filtri, e il capo della miniera vuole sapere quanto spesso una scatola contiene almeno due filtri difettosi. Annunziata introduce una variabile aleatoria: un numero associato a ogni risultato, qui il numero $X$ di filtri difettosi nella scatola.

Se i filtri sono difettosi in modo indipendente l'uno dall'altro, ciascuno con probabilità $p=0{,}06$, una particolare sequenza con $k$ difettosi e $10-k$ buoni ha probabilità $p^k(1-p)^{10-k}$. Le posizioni dei difettosi nella scatola si scelgono in $\binom{10}k$ modi, e le sequenze sono disgiunte, quindi
$$P(X=k)=\binom{10}k\,p^k\,(1-p)^{10-k}.$$
È la distribuzione binomiale, che descrive il numero di successi in $n$ prove indipendenti con la stessa probabilità $p$; qui il «successo» è un filtro difettoso, e la parola non ha alcun senso di approvazione.

Per la scatola:
$$P(X=0)=0{,}94^{10}\approx0{,}539,\qquad P(X=1)=10\cdot0{,}06\cdot0{,}94^9\approx0{,}344.$$
La probabilità di almeno due difettosi è il complemento: $1-0{,}539-0{,}344\approx0{,}118$. Circa una scatola su otto ne contiene due o più. Ippolito controlla che tutte le probabilità sommino a 1: sommando anche i casi da due a dieci, il totale è $(0{,}06+0{,}94)^{10}=1$, per lo sviluppo del binomio.

::: figura calcolo-math-c10
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,280.0,552,280.0],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52.0,284,52.0,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,314.0],"s":"difettosi nella scatola","c":"ax","size":13,"a":"end"},{"t":"text","p":[61.0,22],"s":"P(X = k)","c":"ax","size":13,"a":"start"},{"t":"line","p":[92.5,280.0,92.5,285.0],"c":"ax"},{"t":"text","p":[92.5,299.0],"s":"0","c":"muted","size":12,"a":"middle"},{"t":"line","p":[160.0,280.0,160.0,285.0],"c":"ax"},{"t":"text","p":[160.0,299.0],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[227.5,280.0,227.5,285.0],"c":"ax"},{"t":"text","p":[227.5,299.0],"s":"2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[295.0,280.0,295.0,285.0],"c":"ax"},{"t":"text","p":[295.0,299.0],"s":"3","c":"muted","size":12,"a":"middle"},{"t":"line","p":[362.5,280.0,362.5,285.0],"c":"ax"},{"t":"text","p":[362.5,299.0],"s":"4","c":"muted","size":12,"a":"middle"},{"t":"line","p":[430.0,280.0,430.0,285.0],"c":"ax"},{"t":"text","p":[430.0,299.0],"s":"5","c":"muted","size":12,"a":"middle"},{"t":"line","p":[497.5,280.0,497.5,285.0],"c":"ax"},{"t":"text","p":[497.5,299.0],"s":"6","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47.0,198.71,52.0,198.71],"c":"ax"},{"t":"text","p":[43.0,202.71],"s":"0,2","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,117.42,52.0,117.42],"c":"ax"},{"t":"text","p":[43.0,121.42],"s":"0,4","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,36.13,52.0,36.13],"c":"ax"},{"t":"text","p":[43.0,40.13],"s":"0,6","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[70.9,280.0],[70.9,61.08],[114.1,61.08],[114.1,280.0]],"c":"force2","w":2.4},{"t":"text","p":[92.5,54.08],"s":"0,539","c":"force2","size":12,"a":"middle"},{"t":"poly","pts":[[138.4,280.0],[138.4,140.26],[181.6,140.26],[181.6,280.0]],"c":"force2","w":2.4},{"t":"text","p":[160.0,133.26],"s":"0,344","c":"force2","size":12,"a":"middle"},{"t":"poly","pts":[[205.9,280.0],[205.9,239.86],[249.1,239.86],[249.1,280.0]],"c":"force","w":2.4},{"t":"text","p":[227.5,232.86],"s":"0,099","c":"force","size":12,"a":"middle"},{"t":"poly","pts":[[273.4,280.0],[273.4,273.17],[316.6,273.17],[316.6,280.0]],"c":"force","w":2.4},{"t":"text","p":[295.0,266.17],"s":"0,017","c":"force","size":12,"a":"middle"},{"t":"poly","pts":[[340.9,280.0],[340.9,279.24],[384.1,279.24],[384.1,280.0]],"c":"force","w":2.4},{"t":"text","p":[362.5,272.24],"s":"0,002","c":"force","size":12,"a":"middle"}]}
---
La distribuzione del numero di filtri difettosi in una scatola da dieci, con $p=0{,}06$. Le barre da due in su, in arancione, sommano circa 0,118: una scatola su otto. Oltre quattro difettosi le probabilità sono troppo piccole per comparire.
:::

## Le condizioni del modello {#condizioni}

Annunziata insiste sulle condizioni. Il modello binomiale richiede un numero fissato di prove, l'indipendenza fra le prove e la stessa probabilità a ogni prova. Se i difetti nascessero da un problema di un'intera partita di produzione, i filtri di una stessa scatola sarebbero tutti buoni o difettosi insieme, e l'indipendenza mancherebbe.

Anche le estrazioni senza reinserimento da una popolazione piccola escono dal modello. In una scatola di 20 filtri ce ne sono 2 difettosi, e il capo della miniera ne prende 5 per una prova. La probabilità di non prendere alcun difettoso è il numero dei gruppi di 5 filtri buoni diviso il numero di tutti i gruppi di 5:
$$\frac{\binom{18}5}{\binom{20}5}=\frac{8568}{15\,504}\approx0{,}553.$$
Il modello binomiale, con $p=2/20=0{,}1$, darebbe $0{,}9^5\approx0{,}590$: un valore diverso, perché dopo ogni estrazione la composizione della scatola cambia. Con una popolazione molto grande la differenza diventa trascurabile, e il modello binomiale torna una buona approssimazione.

## Il banco di collaudo e il tasso di base {#collaudo}

Il nuovo banco di collaudo dell'officina segnala come difettoso il 95% dei filtri difettosi, ma sbaglia anche con il 2% dei filtri buoni, che vengono scartati per errore. Ippolito chiede quanto sia probabile che un filtro segnalato sia davvero difettoso, e propone il 95%. Annunziata gli fa rifare il conto con un lotto di 10 000 filtri, con la frequenza complessiva di difetti del 3,9%. I difettosi sono 390, e il banco ne segnala circa 370; i buoni sono 9610, e il banco ne segnala per errore circa 192. Fra i 562 filtri segnalati, i difettosi sono circa 370:
$$P(\text{difettoso}\mid\text{segnalato})\approx\frac{370}{562}\approx66\%.$$
Un filtro segnalato su tre è buono, anche se il banco riconosce quasi tutti i difettosi. Il motivo è il tasso di base: i filtri buoni sono così numerosi che anche il 2% di errori produce molte segnalazioni. Annunziata aggiunge che lo stesso ragionamento vale per ogni prova di controllo applicata a un problema raro, dagli allarmi alle analisi mediche, e che per questo un primo esito positivo si conferma di solito con una seconda prova indipendente. Ippolito rifà il conto per un filtro segnalato due volte, supponendo indipendenti gli errori delle due prove: la probabilità di partenza diventa il 66%, e l'aggiornamento dà circa $0{,}66\cdot0{,}95/(0{,}66\cdot0{,}95+0{,}34\cdot0{,}02)\approx99\%$.

## Quanti difettosi in media {#media}

Il capo della miniera vuole anche un numero semplice per gli ordini. In una scatola di 10 filtri delle spedizioni, il numero medio di difettosi è $10\cdot0{,}06=0{,}6$; su 50 scatole, circa 30 filtri da scartare. In generale il numero medio di successi in $n$ prove binomiali è $np$. Il valore medio può non essere uno dei valori possibili, perché nessuna scatola contiene 0,6 filtri difettosi: descrive il comportamento di molte scatole insieme.

## Probabilità e frequenza {#frequenza}

Alla fine dell'anno la miniera ha usato 400 filtri, e 15 si sono rivelati difettosi: una frequenza relativa di $15/400=3{,}75\%$. Il modello prevedeva $P(D)=3{,}9\%$, cioè 15,6 filtri su 400. Ippolito chiede se la differenza smentisca il modello. Annunziata risponde che una frequenza osservata oscilla intorno alla probabilità, e che lo scarto di poco più di mezzo filtro è del tutto normale.

La legge dei grandi numeri, che Annunziata enuncia senza dimostrazione, riguarda prove indipendenti con la stessa probabilità $p$: per ogni soglia fissata, la probabilità che la frequenza relativa si discosti da $p$ più della soglia tende a zero quando il numero delle prove cresce. La legge non dice che ogni nuova prova avvicini la frequenza alla probabilità, né che dopo una serie di filtri buoni un difettoso diventi più probabile. Il filtro successivo ha sempre probabilità 0,039 di essere difettoso, qualunque sia stata la storia dei precedenti, perché le prove sono indipendenti.

Il capo della miniera racconta che un suo collega, dopo dieci filtri buoni di fila, aveva scartato l'undicesimo «perché toccava a un difettoso». Annunziata chiama questo ragionamento l'errore del giocatore: attribuire alle prove una memoria che non hanno. La compensazione descritta dalla legge dei grandi numeri nasce dalla diluizione, e le prove successive lasciano intatte le precedenti: su migliaia di prove, poche decine di scarti iniziali pesano sempre meno.

## Che cosa resta {#bilancio}

La formula di Bayes rovescia una probabilità condizionata, e un lotto di riferimento con numeri interi rende il calcolo controllabile: il denominatore è il totale dei casi che hanno l'effetto osservato, raccolti da tutte le cause. La probabilità dell'effetto data la causa e quella della causa dato l'effetto sono diverse, e scambiarle porta a conclusioni sbagliate. La distribuzione binomiale conta i successi in un numero fissato di prove indipendenti con la stessa probabilità, e i suoi termini sono quelli dello sviluppo del binomio. Il tasso di base decide quanto valga un controllo positivo. Le estrazioni senza reinserimento da una popolazione piccola richiedono un altro modello. La frequenza osservata oscilla intorno alla probabilità, e la legge dei grandi numeri riguarda le grandi serie, senza dare alle prove alcuna memoria. Dopo la riunione, l'officina della colonia ha ricevuto un nuovo banco di collaudo per i suoi filtri.

## Domande di controllo {#controllo}

::: esercizio Un altro fornitore [avanzato]
Se l'officina producesse il 50% dei filtri con il 3% di difetti e le spedizioni il 50% con il 6%, quale sarebbe la probabilità che un filtro difettoso venga dall'officina?
>>> soluzione
Su 1000 filtri: 15 difettosi dall'officina e 30 dalle spedizioni. $P(O\mid D)=15/45=1/3$.
:::

::: esercizio Esattamente due [avanzato]
Con $p=0{,}06$, qual è la probabilità che una scatola di 10 filtri contenga esattamente due difettosi?
>>> soluzione
$\binom{10}2\cdot0{,}06^2\cdot0{,}94^8=45\cdot0{,}0036\cdot0{,}6096\approx0{,}099$.
:::

::: esercizio Almeno un difettoso [avanzato]
Quanti filtri delle spedizioni bisogna esaminare perché la probabilità di trovarne almeno uno difettoso superi il 50%?
>>> soluzione
Serve $1-0{,}94^n>0{,}5$, cioè $0{,}94^n<0{,}5$. $0{,}94^{11}\approx0{,}506$ e $0{,}94^{12}\approx0{,}476$: servono 12 filtri.
:::

---
id: m04
titolo: Due stanze e le lame di Ulnor
sottotitolo: Analogia fra una reazione reversibile e un gruppo di persone che passa fra due cupole collegate, suggerita dalle lame di ghiaccio che la sublimazione scolpisce; i flussi nei due versi, l'equilibrio come pareggio dei flussi, il rapporto che fissa la composizione e la somma che fissa la rapidità, il ghiaccio che sparisce quando il vapore non torna e i limiti del confronto
tipo: analogia
livello: base
minuti: 35
luogo: raro:penitenti
concetti: ordini di reazione e reazioni reversibili; costante di equilibrio e composizione; cinetica del primo ordine e tempo di dimezzamento; microstati, molteplicità ed entropia
fonti: Matematica di base, dispensa del corso, argomento avanzato P11 «Scala, energia, equilibrio e trasformazioni», paragrafi «L'ordine della reazione non si legge dai coefficienti» e «Composizione, attività e minimo di Gibbs»; le cupole e i loro abitanti sono un esempio di fantasia
---
## Lame di ghiaccio sotto la stella {#penitenti}

A poca distanza dalla colonia {{colonia}} il ghiaccio forma un campo di lame affilate, alte fino a quasi quattro metri, allineate in file da est a ovest e inclinate verso il punto in cui la stella culmina a mezzogiorno, alta sull'orizzonte a nord. Si chiamano penitenti, e nascono dove l'aria è fredda e secca: qui la temperatura media è di {{Tc|0}} gradi, e il ghiaccio passa direttamente allo stato di vapore senza fondere. Nelle cavità fra le lame la luce si riflette e si concentra, e il ghiaccio sublima più in fretta che sulle creste: le cavità si approfondiscono, le lame si alzano. Sulla Terra si formano sulle Ande ad alta quota, e le immagini della sonda New Horizons fanno pensare a lame simili, molto più grandi, sulla superficie di Plutone.

Tecla Pedrazzini porta qui la classe per parlare di un argomento che sembra lontano dal ghiaccio: le reazioni che procedono in entrambi i versi. Il ghiaccio che sublima e il vapore che si deposita di nuovo sul ghiaccio sono un esempio di trasformazione reversibile, e per capirla Tecla propone un confronto con qualcosa di più familiare.

## Due cupole e un corridoio {#cupole}

Immaginiamo due cupole della colonia, $A$ e $B$, collegate da un corridoio, con sessanta persone che vi passano la giornata. Ogni minuto ciascuna persona che si trova in $A$ ha una probabilità di 0,3 di passare in $B$, e ciascuna persona che si trova in $B$ ha una probabilità di 0,1 di tornare in $A$; le decisioni sono indipendenti. Se in un certo istante ci sono $n_A$ persone in $A$ e $n_B$ in $B$, nel minuto successivo passano in media $0{,}3\,n_A$ persone da $A$ a $B$ e $0{,}1\,n_B$ da $B$ ad $A$.

All'inizio tutte le sessanta persone sono in $A$. Nel primo minuto ne passano in media diciotto verso $B$, e nessuna torna. Man mano che $B$ si riempie, il flusso di ritorno cresce e quello di andata diminuisce. Il numero di persone in $B$ smette di cambiare, in media, quando i due flussi si pareggiano:
$$0{,}3\,n_A=0{,}1\,n_B,\qquad\frac{n_B}{n_A}=3.$$
All'equilibrio ci sono 45 persone in $B$ e 15 in $A$. Arcangelo Iacobelli nota un dettaglio: le persone continuano a muoversi anche all'equilibrio, circa quattro e mezza al minuto in ciascun verso. L'equilibrio è un pareggio di flussi, e nessuno resta fermo. Si parla per questo di equilibrio dinamico.

## Il rapporto e la somma {#rapporto}

Il confronto diventa preciso con le equazioni della cinetica. Se $b$ è il numero medio di persone in $B$ e il tempo è misurato in minuti, la variazione nel tempo è il flusso di andata meno quello di ritorno:
$$b'=0{,}3\,(60-b)-0{,}1\,b=-0{,}4\,(b-45).$$
È la stessa equazione di una reazione reversibile $A\rightleftharpoons B$ con costanti $k_f=0{,}3$ e $k_b=0{,}1$ al minuto. La soluzione che parte da $b=0$ è $b(t)=45\bigl(1-e^{-0{,}4t}\bigr)$: la distanza dall'equilibrio si riduce di un fattore $e$ ogni 2,5 minuti, e si dimezza ogni $\ln2/0{,}4\approx1{,}7$ minuti.

Due numeri governano dunque il sistema, e Tecla chiede alla classe di separarne i ruoli. Il rapporto $k_f/k_b=3$ decide la composizione finale: tre persone in $B$ per ogni persona in $A$. La somma $k_f+k_b=0{,}4$ decide la rapidità con cui la composizione si avvicina all'equilibrio. Se tutte le probabilità raddoppiassero, il rapporto resterebbe 3 e l'equilibrio lo stesso, mentre la somma raddoppierebbe e l'equilibrio verrebbe raggiunto in metà tempo. In chimica il rapporto fra le costanti di velocità di una reazione elementare è la costante di equilibrio, e un catalizzatore, che accelera entrambi i versi nella stessa proporzione, cambia la rapidità senza cambiare la composizione finale.

## Quando il vapore non torna {#vapore}

Il ghiaccio dei penitenti si comporta come una cupola da cui le persone escono. Le molecole d'acqua lasciano continuamente la superficie del ghiaccio, e alcune molecole di vapore vi ritornano. In una scatola chiusa e fredda, con un pezzo di ghiaccio all'interno, il vapore si accumula finché il flusso di ritorno pareggia quello di uscita: la pressione del vapore raggiunge un valore di equilibrio, e il ghiaccio smette di diminuire. All'aperto la situazione è diversa. Il vento secco porta via il vapore appena si forma, e il flusso di ritorno resta piccolo: è come se la cupola $B$ avesse una porta aperta verso l'esterno, da cui le persone escono senza tornare. Il ghiaccio continua allora a perdere molecole, e dove la luce lo scalda di più, nelle cavità, le perde più in fretta.

Arcangelo riassume la lezione dei penitenti: un equilibrio richiede che il sistema sia chiuso, o almeno che quello che esce possa tornare. In un sistema aperto il flusso netto può restare sempre nello stesso verso, e la forma del ghiaccio registra dove quel flusso è stato più intenso.

## Dove l'analogia si ferma {#limiti}

Tecla elenca le differenze. Le persone scelgono, le molecole no: la probabilità di uscita di una molecola dipende dalla temperatura e cresce molto rapidamente con essa, tanto che pochi gradi in più cambiano sensibilmente la velocità della sublimazione. Le persone sono sessanta, le molecole di un granello di ghiaccio sono un numero con una ventina di cifre. Con sessanta persone il numero in $B$ all'equilibrio oscilla intorno a 45 di circa tre o quattro unità, e un conteggio istantaneo potrebbe dare 42 o 48; con un numero enorme di molecole le oscillazioni relative diventano trascurabili, e la composizione di equilibrio appare costante. È lo stesso passaggio dal caso individuale al comportamento medio che lega il conteggio dei microstati all'entropia. Infine l'analogia riguarda una reazione del tipo più semplice, una molecola che si trasforma in un'altra; se due molecole dovessero incontrarsi per reagire, i flussi dipenderebbero dal prodotto delle quantità e il confronto con le persone che camminano da sole non basterebbe più.

## Per verificare l'analogia {#verifica}

::: esercizio Probabilità uguali [base]
Ottanta persone passano fra due cupole con la stessa probabilità di 0,2 al minuto in entrambi i versi. Quante se ne trovano in media in ciascuna cupola all'equilibrio?
>>> soluzione
I flussi si pareggiano quando $0{,}2\,n_A=0{,}2\,n_B$, cioè $n_A=n_B=40$. Con costanti uguali la costante di equilibrio vale 1.
:::

::: esercizio Un corridoio più comodo [base]
Le probabilità diventano 0,5 al minuto da $A$ a $B$ e 0,1 da $B$ ad $A$. Quale frazione delle persone si trova in $B$ all'equilibrio?
>>> soluzione
Il rapporto è $n_B/n_A=0{,}5/0{,}1=5$, quindi la frazione in $B$ è $5/6$. Con sessanta persone, 50 in $B$ e 10 in $A$.
:::

::: esercizio Le oscillazioni all'equilibrio [medio]
All'equilibrio ciascuna delle sessanta persone si trova in $B$ con probabilità $3/4$, indipendentemente dalle altre. Calcola la deviazione standard del numero di persone in $B$ e quella relativa. Che cosa accadrebbe con seicentomila persone?
>>> soluzione
Il numero in $B$ è binomiale: deviazione standard $\sqrt{60\cdot\frac34\cdot\frac14}\approx3{,}35$, cioè circa il 7 per cento di 45. Con seicentomila persone la deviazione standard sarebbe $\sqrt{600\,000\cdot0{,}1875}\approx335$, lo 0,07 per cento di 450 000: le oscillazioni relative diminuiscono come l'inverso della radice del numero.
:::

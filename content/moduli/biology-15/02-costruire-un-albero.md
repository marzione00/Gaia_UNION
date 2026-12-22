---
id: m02
titolo: Costruire un albero e correggere le distanze
sottotitolo: Allineamento, metodi di ricostruzione, saturazione e modello di Jukes e Cantor
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: allineamento; sequenza omologa; metodo di distanza; massima parsimonia; massima verosimiglianza; saturazione; modello di Jukes e Cantor; distanza evolutiva; sostegno dei rami
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §22.2-22.3; T. H. Jukes, C. R. Cantor, Evolution of protein molecules, 1969; Libro della galassia, capitolo «L'albero universale e LUCA», sezione Costruire un albero
c-gr: g/9.81
---

La stazione di calcolo della base occupa un container pressurizzato e ricostruisce alberi per tutta la rete di {{pianeta}}, con tre metodi diversi sugli stessi dati.

## Dall'allineamento all'albero {#passi}

| Passo | Operazione | Errore tipico |
|---|---|---|
| 1 | verificare l'ortologia delle sequenze | includere paraloghi |
| 2 | allineare, inserendo spazi dove serve | forzare l'allineamento di regioni ripetute |
| 3 | scartare le colonne incerte | scartarne troppe e perdere segnale |
| 4 | ricostruire l'albero | fidarsi di un solo metodo |
| 5 | misurare il sostegno dei nodi | riportare l'albero senza i valori |

Il secondo passo determina la qualità di tutto il resto, perché ogni colonna dell'allineamento afferma che quelle basi derivano dalla stessa posizione ancestrale, e un allineamento sbagliato produce un albero sbagliato con ottimi valori di sostegno.

| Metodo | Criterio | Costo di calcolo |
|---|---|---|
| distanza, UPGMA o neighbor joining | unisce per primi i più vicini | basso |
| massima parsimonia | minimizza i cambiamenti necessari | medio |
| massima verosimiglianza | massimizza la probabilità dei dati sotto un modello | alto |
| inferenza bayesiana | esplora la distribuzione posteriore degli alberi | molto alto |

La prima riga basta per campioni numerosi e sequenze simili, le ultime due servono quando le sequenze sono lontane, perché soltanto loro usano un modello esplicito delle sostituzioni.

## Perché le differenze sottostimano {#saturazione}

Quando due sequenze si separano, ciascuna accumula mutazioni, e la frazione di posizioni diverse cresce con il tempo. La crescita però rallenta, perché una seconda mutazione nella stessa posizione può riportare la base a quella di partenza oppure mascherare la prima.

| Tipo di evento nella stessa posizione | Effetto sulla differenza osservata |
|---|---|
| una sola sostituzione | la posizione risulta diversa |
| due sostituzioni nella stessa sequenza | la posizione può tornare uguale |
| sostituzioni parallele nelle due sequenze | la posizione risulta uguale |
| sostituzioni successive diverse | la posizione risulta diversa, con due eventi |

La prima riga è l'unico caso in cui il conteggio diretto è esatto, e le altre tre spiegano perché la frazione osservata di posizioni diverse resta sempre inferiore al numero di sostituzioni avvenute.

Con quattro basi equiprobabili, due sequenze senza alcuna parentela differiscono in tre quarti delle posizioni: è il valore di **saturazione**, oltre il quale la differenza osservata smette di crescere e perde ogni informazione sul tempo.

| Distanza evolutiva $d$ | Frazione attesa di posizioni diverse |
|---|---|
| 0,1 | 0,094 |
| 0,3 | 0,247 |
| 0,5 | 0,365 |
| 1,0 | 0,552 |
| 2,0 | 0,698 |
| 3,0 | 0,736 |

Le ultime due righe differiscono di poco pur corrispondendo a distanze molto diverse, quindi in quella regione una piccola incertezza sulla frazione osservata si traduce in un'incertezza enorme sulla distanza.

## Il modello di Jukes e Cantor {#jukes}

Il modello più semplice assume che tutte le sostituzioni fra le quattro basi avvengano con la stessa probabilità. Detta $p$ la frazione di posizioni diverse e $d$ il numero medio di sostituzioni per posizione, il modello dà

$$p=\frac34\left(1-\mathrm e^{-4d/3}\right)$$

e, risolvendo rispetto a $d$,

$$d=-\frac34\ln\left(1-\frac{4p}{3}\right)$$

| $p$ osservato | $d$ corretto | Rapporto $d/p$ |
|---|---|---|
| 0,05 | 0,052 | 1,03 |
| 0,10 | 0,107 | 1,07 |
| 0,20 | 0,233 | 1,16 |
| 0,30 | 0,383 | 1,28 |
| 0,40 | 0,572 | 1,43 |
| 0,50 | 0,824 | 1,65 |
| 0,60 | 1,207 | 2,01 |
| 0,70 | 2,031 | 2,90 |

La prima riga mostra che per sequenze simili la correzione è trascurabile, e l'ultima che per sequenze lontane il conteggio diretto sottostima di un fattore quasi tre.

Per $d$ piccolo lo sviluppo in serie dà $p\approx d-\frac23 d^2$: a $d=0,1$ la formula approssimata dà 0,0933 contro il valore esatto 0,0936, quindi l'errore resta sotto il mezzo per cento.

| $p$ osservato | $d$ calcolabile |
|---|---|
| 0,70 | sì, 2,03 |
| 0,74 | sì, 3,24, con incertezza grande |
| 0,75 | no, l'argomento del logaritmo si annulla |
| oltre 0,75 | no, il modello non si applica |

La terza riga segna il limite matematico del modello: raggiunta la saturazione la distanza diverge, e nessuna correzione può recuperare un'informazione che le sequenze hanno perso.

::: figura libro-saturazione
{"w":820,"h":285,"items":[{"t":"axes","o":[80,250],"x":[710,"sostituzioni per sito d"],"y":[240,"frazione di siti diversi p"],"sx":180,"sy":280,"xt":[[0,"0"],[0.5,"0,5"],[1,"1"],[1.5,"1,5"],[2,"2"],[2.5,"2,5"],[3,"3"]],"yt":[[0,"0"],[0.25,"0,25"],[0.5,"0,5"],[0.75,"0,75"]]},{"t":"plot","o":[80,250],"sx":180,"sy":280,"pts":[[0.0,0.0],[0.01,0.0099336],[0.02,0.0197357],[0.03,0.0294079],[0.04,0.038952],[0.05,0.0483698],[0.06,0.0576627],[0.07,0.0668326],[0.08,0.0758811],[0.09,0.0848097],[0.1,0.09362],[0.11,0.1023137],[0.12,0.1108922],[0.13,0.119357],[0.14,0.1277098],[0.15,0.1359519],[0.16,0.1440849],[0.17,0.1521101],[0.18,0.1600291],[0.19,0.1678432],[0.2,0.1755537],[0.21,0.1831622],[0.22,0.1906699],[0.23,0.1980781],[0.24,0.2053882],[0.25,0.2126015],[0.26,0.2197193],[0.27,0.2267428],[0.28,0.2336732],[0.29,0.2405119],[0.3,0.24726],[0.31,0.2539187],[0.32,0.2604892],[0.33,0.2669727],[0.34,0.2733703],[0.35,0.2796832],[0.36,0.2859125],[0.37,0.2920592],[0.38,0.2981246],[0.39,0.3041096],[0.4,0.3100153],[0.41,0.3158429],[0.42,0.3215932],[0.43,0.3272674],[0.44,0.3328664],[0.45,0.3383913],[0.46,0.343843],[0.47,0.3492224],[0.48,0.3545307],[0.49,0.3597686],[0.5,0.3649372],[0.51,0.3700373],[0.52,0.3750698],[0.53,0.3800357],[0.54,0.3849358],[0.55,0.389771],[0.56,0.3945422],[0.57,0.3992502],[0.58,0.4038958],[0.59,0.4084799],[0.6,0.4130033],[0.61,0.4174667],[0.62,0.4218711],[0.63,0.4262171],[0.64,0.4305056],[0.65,0.4347372],[0.66,0.4389128],[0.67,0.4430331],[0.68,0.4470988],[0.69,0.4511107],[0.7,0.4550695],[0.71,0.4589758],[0.72,0.4628303],[0.73,0.4666339],[0.74,0.470387],[0.75,0.4740904],[0.76,0.4777448],[0.77,0.4813508],[0.78,0.484909],[0.79,0.4884201],[0.8,0.4918847],[0.81,0.4953034],[0.82,0.4986768],[0.83,0.5020055],[0.84,0.5052902],[0.85,0.5085313],[0.86,0.5117295],[0.87,0.5148854],[0.88,0.5179994],[0.89,0.5210722],[0.9,0.5241043],[0.91,0.5270963],[0.92,0.5300486],[0.93,0.5329618],[0.94,0.5358365],[0.95,0.538673],[0.96,0.541472],[0.97,0.5442339],[0.98,0.5469593],[0.99,0.5496485],[1.0,0.5523021],[1.01,0.5549206],[1.02,0.5575044],[1.03,0.560054],[1.04,0.5625698],[1.05,0.5650523],[1.06,0.5675019],[1.07,0.569919],[1.08,0.5723042],[1.09,0.5746577],[1.1,0.5769801],[1.11,0.5792717],[1.12,0.581533],[1.13,0.5837643],[1.14,0.5859661],[1.15,0.5881387],[1.16,0.5902825],[1.17,0.5923979],[1.18,0.5944854],[1.19,0.5965451],[1.2,0.5985776],[1.21,0.6005832],[1.22,0.6025622],[1.23,0.604515],[1.24,0.6064419],[1.25,0.6083433],[1.26,0.6102195],[1.27,0.6120709],[1.28,0.6138977],[1.29,0.6157004],[1.3,0.6174792],[1.31,0.6192344],[1.32,0.6209664],[1.33,0.6226754],[1.34,0.6243618],[1.35,0.6260258],[1.36,0.6276679],[1.37,0.6292881],[1.38,0.6308869],[1.39,0.6324646],[1.4,0.6340213],[1.41,0.6355574],[1.42,0.6370732],[1.43,0.6385689],[1.44,0.6400448],[1.45,0.6415011],[1.46,0.6429382],[1.47,0.6443562],[1.48,0.6457554],[1.49,0.6471361],[1.5,0.6484985],[1.51,0.6498429],[1.52,0.6511695],[1.53,0.6524785],[1.54,0.6537701],[1.55,0.6550447],[1.56,0.6563023],[1.57,0.6575434],[1.58,0.6587679],[1.59,0.6599763],[1.6,0.6611686],[1.61,0.6623452],[1.62,0.6635062],[1.63,0.6646518],[1.64,0.6657822],[1.65,0.6668976],[1.66,0.6679983],[1.67,0.6690844],[1.68,0.6701561],[1.69,0.6712136],[1.7,0.6722572],[1.71,0.6732868],[1.72,0.6743029],[1.73,0.6753055],[1.74,0.6762948],[1.75,0.677271],[1.76,0.6782343],[1.77,0.6791848],[1.78,0.6801228],[1.79,0.6810483],[1.8,0.6819615],[1.81,0.6828627],[1.82,0.6837519],[1.83,0.6846294],[1.84,0.6854952],[1.85,0.6863495],[1.86,0.6871926],[1.87,0.6880245],[1.88,0.6888453],[1.89,0.6896553],[1.9,0.6904546],[1.91,0.6912432],[1.92,0.6920214],[1.93,0.6927894],[1.94,0.6935471],[1.95,0.6942948],[1.96,0.6950326],[1.97,0.6957607],[1.98,0.696479],[1.99,0.6971879],[2.0,0.6978874],[2.01,0.6985776],[2.02,0.6992587],[2.03,0.6999308],[2.04,0.7005939],[2.05,0.7012483],[2.06,0.701894],[2.07,0.7025312],[2.08,0.7031599],[2.09,0.7037803],[2.1,0.7043925],[2.11,0.7049965],[2.12,0.7055926],[2.13,0.7061808],[2.14,0.7067611],[2.15,0.7073338],[2.16,0.7078989],[2.17,0.7084565],[2.18,0.7090068],[2.19,0.7095497],[2.2,0.7100855],[2.21,0.7106142],[2.22,0.7111358],[2.23,0.7116506],[2.24,0.7121585],[2.25,0.7126597],[2.26,0.7131543],[2.27,0.7136423],[2.28,0.7141238],[2.29,0.714599],[2.3,0.7150679],[2.31,0.7155306],[2.32,0.7159871],[2.33,0.7164376],[2.34,0.7168821],[2.35,0.7173208],[2.36,0.7177536],[2.37,0.7181807],[2.38,0.7186021],[2.39,0.719018],[2.4,0.7194283],[2.41,0.7198333],[2.42,0.7202328],[2.43,0.7206271],[2.44,0.7210161],[2.45,0.7214],[2.46,0.7217788],[2.47,0.7221526],[2.48,0.7225214],[2.49,0.7228854],[2.5,0.7232445],[2.51,0.7235989],[2.52,0.7239486],[2.53,0.7242936],[2.54,0.7246341],[2.55,0.72497],[2.56,0.7253016],[2.57,0.7256287],[2.58,0.7259515],[2.59,0.72627],[2.6,0.7265843],[2.61,0.7268944],[2.62,0.7272005],[2.63,0.7275024],[2.64,0.7278004],[2.65,0.7280945],[2.66,0.7283846],[2.67,0.7286709],[2.68,0.7289534],[2.69,0.7292321],[2.7,0.7295072],[2.71,0.7297786],[2.72,0.7300465],[2.73,0.7303107],[2.74,0.7305715],[2.75,0.7308289],[2.76,0.7310828],[2.77,0.7313333],[2.78,0.7315806],[2.79,0.7318245],[2.8,0.7320653],[2.81,0.7323028],[2.82,0.7325372],[2.83,0.7327685],[2.84,0.7329967],[2.85,0.7332219],[2.86,0.7334441],[2.87,0.7336634],[2.88,0.7338798],[2.89,0.7340933],[2.9,0.734304],[2.91,0.7345119],[2.92,0.734717],[2.93,0.7349194],[2.94,0.7351192],[2.95,0.7353163],[2.96,0.7355108],[2.97,0.7357027],[2.98,0.735892],[2.99,0.7360789],[3.0,0.7362633]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":180,"sy":280,"pts":[[0.0,0.0],[0.01,0.01],[0.02,0.02],[0.03,0.03],[0.04,0.04],[0.05,0.05],[0.06,0.06],[0.07,0.07],[0.08,0.08],[0.09,0.09],[0.1,0.1],[0.11,0.11],[0.12,0.12],[0.13,0.13],[0.14,0.14],[0.15,0.15],[0.16,0.16],[0.17,0.17],[0.18,0.18],[0.19,0.19],[0.2,0.2],[0.21,0.21],[0.22,0.22],[0.23,0.23],[0.24,0.24],[0.25,0.25],[0.26,0.26],[0.27,0.27],[0.28,0.28],[0.29,0.29],[0.3,0.3],[0.31,0.31],[0.32,0.32],[0.33,0.33],[0.34,0.34],[0.35,0.35],[0.36,0.36],[0.37,0.37],[0.38,0.38],[0.39,0.39],[0.4,0.4],[0.41,0.41],[0.42,0.42],[0.43,0.43],[0.44,0.44],[0.45,0.45],[0.46,0.46],[0.47,0.47],[0.48,0.48],[0.49,0.49],[0.5,0.5],[0.51,0.51],[0.52,0.52],[0.53,0.53],[0.54,0.54],[0.55,0.55],[0.56,0.56],[0.57,0.57],[0.58,0.58],[0.59,0.59],[0.6,0.6],[0.61,0.61],[0.62,0.62],[0.63,0.63],[0.64,0.64],[0.65,0.65],[0.66,0.66],[0.67,0.67],[0.68,0.68],[0.69,0.69],[0.7,0.7],[0.71,0.71],[0.72,0.72],[0.73,0.73],[0.74,0.74],[0.75,0.75]],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[80,40.0,620,40.0],"c":"force","w":1.2,"dash":true},{"t":"text","p":[628,44.0],"s":"limite 3/4","c":"force","size":11,"a":"start"},{"t":"text","p":[183.6,72.4],"s":"p = d","c":"muted","size":11,"a":"end"},{"t":"circle","p":[170.0,147.8,5],"c":"force4"},{"t":"circle","p":[620,43.8,5],"c":"force4"},{"t":"text","p":[180.0,161.8],"s":"d = 0,5: p ≈ 0,365","c":"force4","size":11,"a":"start"}]}
---
Frazione di siti diversi in funzione del numero di sostituzioni per sito secondo il modello di Jukes e Cantor. Per distanze piccole la frazione coincide con la distanza, linea tratteggiata; per distanze grandi si avvicina al limite di $3/4$, e le differenze osservate non distinguono più fra divergenze molto diverse.
:::

## I conti della stazione {#conti}

Il campione dei tappeti e il ceppo di riferimento portato dalla colonia differiscono in 375 posizioni su 1 500 dell'RNA ribosomiale.

| Grandezza | Valore |
|---|---|
| posizioni confrontate | 1 500 |
| posizioni diverse | 375 |
| frazione $p$ | 0,250 |
| distanza corretta $d$ | 0,304 |
| sostituzioni stimate sull'intera molecola | 456 |

La differenza fra la seconda e l'ultima riga è il contributo delle sostituzioni multiple: 81 sostituzioni avvenute e invisibili nel confronto diretto.

Branka Pavlović annota nel registro dei rami che la stazione applica la correzione anche quando è trascurabile, perché l'abitudine di applicarla sempre costa meno della disciplina di ricordarsi quando serva.

## Allineare prima di contare {#allineare}

L'allineamento è il passo che la stazione rifà più volte, perché ogni scelta sulle colonne incerte cambia le distanze.

| Trattamento delle colonne incerte | Posizioni conservate su 1 542 | Nodi con bootstrap oltre 70 |
|---|---|---|
| nessuno scarto | 1 542 | 13 |
| scarto delle colonne con spazi in oltre metà delle sequenze | 1 423 | 17 |
| scarto delle regioni a variabilità massima | 1 211 | 20 |
| scarto di ogni colonna con almeno uno spazio | 712 | 15 |

La terza riga è il compromesso che il programma adotta, e la quarta mostra che scartare troppo riduce il sostegno quanto scartare troppo poco, perché toglie segnale insieme al rumore.

| Regione dell'RNA ribosomiale 16S | Variabilità | Uso |
|---|---|---|
| regioni conservate | bassa | allineamento fra domini diversi |
| regioni variabili V1-V9 | alta | distinzione fra specie vicine |
| anse esposte | molto alta | scartate nei confronti lontani |

La prima riga è ciò che rende la molecola adatta all'albero universale, perché senza regioni allineabili fra batteri e archei nessun confronto sarebbe possibile.

## Tre metodi sugli stessi dati {#tremetodi}

Il protocollo della stazione impone di ricostruire ogni albero con tre metodi e di confrontare le topologie.

| Metodo | Nodi su 23 | Nodi in accordo con gli altri due |
|---|---|---|
| neighbor joining | 23 | 19 |
| massima parsimonia | 23 | 20 |
| massima verosimiglianza | 23 | 21 |

I quattro nodi su cui i metodi divergono sono gli stessi che il bootstrap segnala come deboli, quindi i due criteri di solidità concordano.

| Causa di disaccordo | Rimedio |
|---|---|
| rami lunghi attratti dalla loro lunghezza | aggiungere taxa intermedi |
| modello di sostituzione inadeguato | usare un modello con tassi variabili |
| allineamento incerto in una regione | scartare quella regione |
| ramificazioni ravvicinate nel tempo | collassare il nodo in politomia |

La prima riga descrive l'attrazione dei rami lunghi, l'errore sistematico per cui due linee molto divergenti si raggruppano per la sola quantità di cambiamenti accumulati, e il rimedio richiede materiale nuovo invece di calcolo nuovo.

Esteri Niemelä annota che il valore del protocollo sta nei disaccordi: tre metodi che concordano aggiungono poco a quanto diceva il primo, tre metodi che divergono indicano esattamente dove l'albero va trattato con cautela.

## Che cosa resta nel registro {#registro}

Ogni albero ricostruito alla stazione lascia nel registro dei rami cinque voci fisse: il codice dell'allineamento, il trattamento applicato alle colonne incerte, il modello di sostituzione, il metodo di ricostruzione e i valori di sostegno dei nodi.

| Voce | Perché il registro la richiede |
|---|---|
| codice dell'allineamento | consente di rifare l'albero sugli stessi dati |
| trattamento delle colonne | la scelta cambia le distanze |
| modello di sostituzione | la correzione dipende dal modello |
| metodo di ricostruzione | metodi diversi danno topologie diverse |
| valori di sostegno | distinguono i nodi solidi da quelli irrisolti |

La prima riga è la condizione di ogni verifica successiva: un albero ricostruito da un allineamento perduto resta un disegno, perché nessuno può rifarlo per controllarlo.

Il registro di {{colonia}} conta in cinque stagioni 318 alberi depositati, di cui 41 rifatti da un operatore diverso per controllo. In 38 casi la topologia dei nodi solidi è risultata identica; nei tre rimanenti la differenza riguardava nodi che il bootstrap collocava sotto cinquanta, quindi nodi che il protocollo prescriveva di collassare fin dall'inizio.

Il tasso di riproducibilità così misurato, 38 casi su 41, vale soltanto per le topologie: le lunghezze dei rami differiscono sempre di qualche percento fra due ricostruzioni indipendenti, perché dipendono dal trattamento delle colonne incerte, e il registro le riporta con due cifre significative per ricordarlo a chi le rilegge. La stessa regola vale per le distanze corrette: il valore depositato è quello calcolato sull'allineamento depositato, e una terza cifra suggerirebbe una precisione che il materiale di partenza non possiede. Chi rilegge trova quindi nel registro i numeri e insieme il margine entro cui vanno presi.

## Domande {#esercizi}

::: esercizio Saturazione [base]
Perché due sequenze senza parentela differiscono in tre quarti delle posizioni invece che in tutte?
>>> soluzione
Perché in ogni posizione le due sequenze portano una base scelta indipendentemente fra quattro: la probabilità che coincidano per caso è un quarto, quindi differiscono in tre quarti delle posizioni.
:::

::: esercizio Applicare la correzione [medio]
Due sequenze differiscono in 240 posizioni su 1 200. Calcola la distanza corretta.
>>> soluzione
La frazione osservata è $p=240/1200=0,20$. Il modello dà $d=-0,75\ln(1-4\cdot 0,20/3)=-0,75\ln(0,7333)=0,233$ sostituzioni per posizione, contro le 0,200 contate direttamente, quindi circa 280 sostituzioni sull'intera sequenza invece di 240.
:::

::: esercizio Il limite del modello [avanzato]
Perché la formula perde significato quando la frazione osservata raggiunge tre quarti?
>>> soluzione
Perché l'argomento del logaritmo è $1-4p/3$, che si annulla per $p=0,75$: il logaritmo diverge e la distanza stimata diventa infinita. Il motivo biologico è che tre quarti è la differenza attesa fra sequenze senza alcuna parentela, quindi una coppia che raggiunge quel valore è compatibile con qualunque distanza evolutiva sufficientemente grande, e i dati smettono di contenere informazione sul tempo trascorso.
:::

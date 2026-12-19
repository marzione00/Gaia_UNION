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

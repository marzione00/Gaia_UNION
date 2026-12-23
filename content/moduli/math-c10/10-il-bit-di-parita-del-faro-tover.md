---
id: m10
titolo: Il bit di parità del faro Tover
sottotitolo: La scheda di codifica del faro che guidava le navi della prima spedizione aggiungeva a ogni parola un bit di controllo; la distribuzione binomiale dice quante parole arrivano intatte, quante sbagliate ma riconosciute e quante sbagliate senza che nessuno se ne accorga, e quanto costa ripetere ogni bit tre volte
tipo: strumento
livello: applica
minuti: 35
luogo: sito:faro
concetti: distribuzione binomiale; combinazioni; indipendenza; unione e complemento; frequenza relativa e legge dei grandi numeri
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Ordine e ripetizione», «Condizionamento e indipendenza», «Prove ripetute e modello binomiale» e «Probabilità teorica e frequenza osservata»; Richard W. Hamming, Error detecting and error correcting codes, Bell System Technical Journal, volume 29, 1950
c-wd: dayH*3600
c-un1: 28*pow(0.001,2)*pow(0.999,6)*dayH*3600
c-un2: 28*pow(0.01,2)*pow(0.99,6)*dayH*3600
c-rep: (3*pow(0.01,2)*0.99+pow(0.01,3))*dayH*3600
---
## La scheda nelle macerie {#scheda}

Il Pharus Tover guidava le navi della prima spedizione verso il sito della colonia {{colonia}}. È crollato ventinove anni fa, quando la colonia ha acceso il proprio faro, e nessuno lo ha più riparato. Leopoldo Cicognani ha recuperato fra le macerie la scheda che codificava i messaggi, e l'ha portata alla sala radio insieme al manuale. Il faro trasmetteva parole di otto bit: sette per l'informazione, l'ottavo per il controllo. Annunziata Varchi chiede alla classe di capire come funziona quel bit e quanto si può contare su di esso.

## La regola della parità {#parita}

La regola è semplice. Prima di trasmettere, la scheda conta quanti 1 compaiono nei sette bit d'informazione, e sceglie l'ottavo bit in modo che il numero totale di 1 nella parola sia pari. Il ricevitore conta di nuovo gli 1: se sono in numero dispari, la parola è stata danneggiata durante il viaggio, e il ricevitore la scarta e chiede di ripeterla. Per esempio, i sette bit 1011001 contengono quattro 1, e il bit di controllo è 0; i sette bit 1011011 ne contengono cinque, e il bit di controllo è 1.

Un bit sbagliato cambia la parità, e il controllo lo rivela. Due bit sbagliati la riportano pari, e il controllo li lascia passare. In generale il controllo rivela ogni numero dispari di errori e ignora ogni numero pari. Per sapere quanto vale lo strumento bisogna dunque calcolare la probabilità di ciascun numero di errori in una parola.

## Il modello binomiale {#binomiale}

Il manuale indica che, con il cielo sereno, ogni bit arriva sbagliato con probabilità $p=0{,}001$, e che durante le tempeste la probabilità sale a $p=0{,}01$. Se gli errori sui diversi bit sono indipendenti, il numero $X$ di bit sbagliati in una parola di otto segue la distribuzione binomiale:

$$P(X=k)=\binom8k\,p^k\,(1-p)^{8-k}.$$

Il coefficiente binomiale conta in quante posizioni possono cadere i $k$ errori; il prodotto delle potenze dà la probabilità di una qualsiasi di quelle configurazioni.

Con $p=0{,}001$:

- $P(X=0)=0{,}999^8\approx0{,}99203$: la parola arriva intatta;
- $P(X=1)=8\cdot0{,}001\cdot0{,}999^7\approx0{,}00794$: un errore, rivelato;
- $P(X=2)=28\cdot0{,}001^2\cdot0{,}999^6\approx0{,}0000278$: due errori, che passano il controllo.

I casi con tre o più errori hanno probabilità ancora molto più piccole. Con $p=0{,}01$ i numeri diventano $0{,}9227$, $0{,}0746$ e $0{,}00264$. Il valore atteso del numero di bit sbagliati per parola è $8p$, cioè 0,008 con il cielo sereno e 0,08 durante le tempeste.

## Quante parole sfuggono in un giorno {#giorno}

Il faro trasmetteva una parola al secondo. In un giorno del pianeta, lungo {{dayH|2}} ore, le parole sono {{wd|0}}. Il numero atteso di parole con due errori, accettate dal ricevitore come buone, si ottiene moltiplicando il numero di parole per la probabilità: con il cielo sereno circa {{un1|1}} parole al giorno, durante una tempesta circa {{un2|0}}. Le parole scartate e ripetute sono molte di più, circa otto ogni mille con il cielo sereno, e il loro costo è soltanto un ritardo.

La legge dei grandi numeri dà senso a queste medie: su molti giorni la frazione di parole accettate per errore si avvicina alla probabilità calcolata. Il numero di un singolo giorno può allontanarsene, e un giorno senza alcun errore non dimostra che la scheda sia migliore del modello.

## Il modello alla prova del registro {#registro}

Il registro del faro conserva, per alcuni giorni, il numero di parole scartate dal ricevitore. In un giorno di tempesta, su circa novantamila parole, ne furono scartate 6750. La probabilità che una parola contenga un numero dispari di errori vale $\tfrac12\,[1-(1-2p)^8]$, come si verifica sottraendo gli sviluppi di $(q+p)^8$ e $(q-p)^8$ con $q=1-p$: i termini con un numero pari di errori si cancellano. Con $p=0{,}01$ la probabilità è circa 0,0746, cioè circa 6700 parole su novantamila, e l'accordo è buono. In un altro giorno di tempesta le parole scartate furono 9800, una frazione di circa 0,109. Dall'equazione $\tfrac12\,[1-(1-2p)^8]=0{,}109$ si ottiene $(1-2p)^8\approx0{,}783$ e $p\approx0{,}015$. Leopoldo osserva che il dato si spiega in due modi: una tempesta più violenta, con errori più frequenti, oppure errori a raffica, che il modello indipendente traduce in una probabilità apparente più alta. Il solo conteggio delle parole scartate non basta a distinguere le due spiegazioni; servirebbe sapere quante parole scartate avevano più errori vicini.

## Ripetere tre volte {#ripetizione}

Per i messaggi importanti il manuale prevedeva un'altra modalità: ogni bit veniva trasmesso tre volte, e il ricevitore sceglieva il valore che compariva almeno due volte. Il bit decodificato è sbagliato quando almeno due delle tre copie sono sbagliate:

$$P(\text{errore})=\binom32p^2(1-p)+\binom33p^3=3p^2(1-p)+p^3.$$

Con $p=0{,}01$ la probabilità scende a circa $0{,}000298$, più di trenta volte meno di un singolo bit. Su {{wd|0}} bit trasmessi in questa modalità durante una tempesta, gli errori attesi sono circa {{rep|0}}. Il prezzo è la lunghezza: per trasmettere la stessa informazione servono tre volte i bit, e il faro trasmette un terzo delle parole.

La ripetizione corregge l'errore senza chiedere di ritrasmettere, e il bit di parità soltanto lo rivela. Nel 1950 Richard Hamming pubblicò codici che correggono un errore con molti meno bit aggiunti: il più noto usa tre bit di controllo per quattro bit d'informazione, contro gli otto bit aggiunti dalla ripetizione tripla degli stessi quattro.

## Quando il modello cede {#limiti}

Il calcolo assume che gli errori sui diversi bit siano indipendenti. Durante una scarica elettrica della tempesta, però, il disturbo dura più del tempo di un bit e ne guasta parecchi di fila. Gli errori arrivano allora a raffiche, e due errori vicini diventano molto più probabili di quanto dica la binomiale: il bit di parità ne lascia passare di più. Leopoldo ricorda che per questo il faro intercalava le parole, trasmettendo i bit di parole diverse uno dopo l'altro, in modo che una raffica colpisse un bit di ciascuna parola e il controllo potesse rivelarla.

La distanza fra faro e colonia, poco meno di 0,8 km, conta poco: il segnale la percorre in 2,6 µs, un tempo trascurabile rispetto alla durata di un bit. Il rumore lungo il percorso conta molto di più della lunghezza del percorso.

## Che cosa resta {#bilancio}

Un bit di parità rivela ogni numero dispari di errori e lascia passare ogni numero pari. Con errori indipendenti, il numero di bit sbagliati in una parola segue la binomiale, e le parole accettate per errore sono dominate dal caso di due errori, con probabilità vicina a $28p^2$. Ripetere ogni bit tre volte riduce l'errore a circa $3p^2$ e triplica la lunghezza. Quando gli errori arrivano a raffiche l'indipendenza cade, e il calcolo va rifatto con un altro modello. Leopoldo propone di dare alla scheda un posto nella sala radio della colonia, accanto al ricevitore che la sostituisce.

## Domande di controllo {#controllo}

::: esercizio Il bit di controllo [medio]
Quale bit di controllo va aggiunto ai sette bit 0110111? Il ricevitore riceve la parola 01100110: la accetta?
>>> soluzione
I sette bit contengono cinque 1, e il bit di controllo è 1. La parola ricevuta contiene quattro 1, un numero pari: il ricevitore la accetta. Rispetto alla parola trasmessa, 01101111, due bit sono cambiati, e il controllo non può accorgersene.
:::

::: esercizio Tre errori [medio]
Con $p=0{,}01$, calcola la probabilità di esattamente tre errori in una parola di otto bit. Il controllo li rivela?
>>> soluzione
$\binom83p^3(1-p)^5=56\cdot10^{-6}\cdot0{,}951\approx5{,}3\cdot10^{-5}$. Tre è dispari: il controllo li rivela.
:::

::: esercizio Almeno un errore [medio]
Con $p=0{,}001$, qual è la probabilità che una parola contenga almeno un errore? E con $p=0{,}01$?
>>> soluzione
Per complemento, $1-0{,}999^8\approx0{,}0080$ e $1-0{,}99^8\approx0{,}0773$.
:::

::: esercizio Parole più lunghe [medio]
Una parola di sedici bit con un solo bit di parità, con $p=0{,}001$: stima la probabilità che due errori passino il controllo, e confrontala con la parola di otto bit.
>>> soluzione
$\binom{16}2p^2(1-p)^{14}\approx120\cdot10^{-6}\approx1{,}2\cdot10^{-4}$, circa quattro volte il valore per otto bit, perché le coppie di posizioni passano da 28 a 120.
:::

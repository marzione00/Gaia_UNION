---
id: m10
titolo: Il contatore della miniera Ismo
sottotitolo: Il contatore dei carichi di una miniera costiera somma con porte logiche; l'aggiunta di 1 come catena di sommatori completi, il riporto che corre lungo le cifre, il traboccamento dopo 255 carichi, la verifica esaustiva di un sommatore a otto cifre e la dimostrazione per induzione che vale per qualunque numero di cifre
tipo: strumento
livello: applica
minuti: 35
luogo: sito:miniera
concetti: sommatore binario; algebra booleana; controllo esaustivo su un dominio finito; principio di induzione; invariante
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafi «Dalla logica a un circuito che somma» e «Una dimostrazione che accompagna il successore»; il contatore e i suoi registri sono di fantasia
---
## Un contatore che torna a zero {#contatore}

Alla Fodina Ismo dieci persone estraggono minerale dai fondali costieri, e un rover lo porta alla colonia {{colonia}}, un chilometro e mezzo più in là. Sulla banchina di carico un sensore manda un impulso ogni volta che il rover parte pieno, e un piccolo circuito conta gli impulsi. Elvira Montanaro, la responsabile della miniera, ha notato una stranezza: ogni tre settimane circa il contatore sembra ripartire da zero, anche se nessuno lo azzera. Chiede a Nazzareno Pagliarani di capire perché, e Nazzareno porta il circuito a scuola.

## Otto cifre binarie {#registro}

Il contatore conserva il numero dei carichi in un registro di otto celle, ciascuna delle quali vale 0 oppure 1: un numero di otto cifre binarie. Il registro $00010110$, per esempio, contiene $16+4+2=22$. A ogni impulso il circuito somma 1 al numero conservato, e la somma è fatta da otto sommatori completi in fila, uno per cifra.

Cesira Bellincioni ricorda alla classe come funziona un sommatore completo. Riceve tre ingressi, le due cifre da sommare $a$ e $b$ e il riporto $r$ dalla cifra precedente, e produce la cifra della somma $s=(a\oplus b)\oplus r$ e il nuovo riporto $c=(a\wedge b)\vee\big(r\wedge(a\oplus b)\big)$, con $a+b+r=s+2c$. Per sommare 1, il secondo numero è $00000001$: alla cifra più bassa arriva un 1, alle altre arrivano zeri, e il resto lo fanno i riporti.

## Il riporto che corre {#riporto}

Taoni prova a mano l'aggiunta di 1 a $01011111$, cioè 95. Alla cifra più bassa $1+1$ dà 0 con riporto 1. Alla seconda cifra $1+0+1$ dà ancora 0 con riporto 1, e così per le cinque cifre basse, tutte uguali a 1. Alla sesta cifra il riporto incontra uno 0 e si ferma: $0+0+1=1$, senza riporto. Il risultato è $01100000$, cioè 96. Il calcolo ha coinvolto sei sommatori, uno dopo l'altro.

Nazzareno spiega che ogni sommatore deve aspettare il riporto del precedente prima di dare la propria uscita. In questo circuito, detto sommatore a propagazione del riporto, il tempo di calcolo cresce con il numero delle cifre. Per otto cifre il ritardo è trascurabile; nei processori che sommano numeri di sessantaquattro cifre si usano circuiti più complessi, che calcolano in anticipo dove nasceranno i riporti.

## Il traboccamento {#traboccamento}

Il numero più grande che il registro può contenere è $11111111$, cioè $2^8-1=255$. Taoni somma 1: il riporto attraversa tutte le otto cifre, le porta tutte a 0, ed esce dall'ultimo sommatore senza trovare una cella in cui fermarsi. Il registro torna a $00000000$. Il riporto uscito dall'ultima cifra rappresenta il 256, che il registro è incapace di conservare, e si chiama traboccamento.

Elvira conferma i numeri: il rover fa in media dodici viaggi al giorno, e 256 carichi si raggiungono in poco più di ventuno giorni, tre settimane. Il contatore trabocca, invece di azzerarsi, e conserva soltanto il resto della divisione per 256 del numero vero dei carichi. Una lettura di 40, dopo venticinque giorni, significa in realtà $256+40=296$ carichi. Nazzareno propone due rimedi. Il primo è collegare il riporto uscente a un secondo registro, che conta i traboccamenti: con sedici cifre il contatore arriva a $2^{16}-1=65\,535$, più di quattordici anni di carichi. Il secondo, più economico, è un segnale che si accende al primo traboccamento, perché chi legge sappia che il numero va corretto.

Taoni prova a spingersi oltre. Con trentadue cifre il contatore arriverebbe a $2^{32}-1$, più di quattro miliardi di carichi: a dodici viaggi al giorno, quasi un milione di anni prima di traboccare. Ogni cifra aggiunta raddoppia la durata, e poche cifre in più bastano a rendere il traboccamento irrilevante per qualunque miniera.

## Otto righe, poi sessantacinquemila {#esaustivo}

Prima di installare il nuovo contatore, Nazzareno vuole essere sicuro che il circuito sommi correttamente. Un sommatore completo ha tre ingressi, e i casi possibili sono $2^3=8$: la classe li controlla tutti con una tavola di verità, e in ogni riga trova $a+b+r=s+2c$. Il controllo esaustivo è una dimostrazione, perché i casi sono esattamente otto.

Per il sommatore a otto cifre, che riceve due numeri di otto cifre, i casi sono $2^8\cdot2^8=2^{16}=65\,536$ coppie. Un calcolatore li controlla tutti in meno di un secondo. Con sessantaquattro cifre le coppie diventano $2^{128}$, un numero con trentanove cifre decimali: nessun calcolatore potrebbe controllarle tutte, nemmeno in un tempo lunghissimo. Taoni chiede come si possa allora essere sicuri dei sommatori dei processori.

## Una dimostrazione per ogni numero di cifre {#induzione}

Cesira risponde con l'induzione sul numero di cifre. Siano $a$ e $b$ due numeri di $n$ cifre binarie, e si guardino soltanto le $k$ cifre più basse di ciascuno, che formano due numeri $a_k$ e $b_k$. L'affermazione da dimostrare, per ogni $k$ da 0 a $n$, è questa: le $k$ cifre di somma prodotte dai primi $k$ sommatori, insieme al riporto che esce dal sommatore $k$, rappresentano esattamente $a_k+b_k$, con il riporto che vale $2^k$.

Per $k=0$ non c'è alcuna cifra, il riporto iniziale è 0 e anche $a_0+b_0=0$. Se l'affermazione vale per $k$, il sommatore $k+1$ riceve le cifre $a$ e $b$ di posto $k$, che valgono $2^k$ ciascuna, e il riporto $r$, che vale anch'esso $2^k$. Il sommatore completo garantisce $a+b+r=s+2c$, cioè, moltiplicando per $2^k$, che la cifra $s$ di posto $k$ e il nuovo riporto $c$, che vale $2^{k+1}$, rappresentano esattamente ciò che è entrato. Sommando a quanto già rappresentato si ottiene $a_{k+1}+b_{k+1}$. Per induzione l'affermazione vale per $k=n$, e il circuito somma correttamente numeri di qualunque lunghezza.

Taoni nota la struttura della dimostrazione. Il controllo esaustivo di otto righe dimostra il passo, una volta per tutte; l'induzione lo estende a qualunque numero di cifre. Ciò che si conserva da un sommatore al successivo, cioè l'uguaglianza fra quanto è entrato e quanto è rappresentato in uscita, è un invariante della catena.

## Che cosa resta {#bilancio}

Un contatore binario somma 1 con una catena di sommatori completi, e il riporto può attraversare molte cifre. Un registro di $n$ cifre conta fino a $2^n-1$ e poi trabocca, conservando soltanto il resto della divisione per $2^n$. Il controllo esaustivo dimostra la correttezza del sommatore completo e, con l'aiuto di un calcolatore, quella di un sommatore a otto cifre; per qualunque numero di cifre serve l'induzione. Elvira fa installare il contatore a sedici cifre, con il segnale di traboccamento, e ricostruisce dai registri il numero vero dei carichi dell'ultimo anno.

## Domande di controllo {#controllo}

::: esercizio Un'aggiunta da fare a mano [medio]
Somma 1 a $00111011$ e conta quanti sommatori attraversa il riporto. Verifica il risultato in base dieci.
>>> soluzione
$00111011=59$. Le due cifre basse sono 1 e diventano 0, alla terza il riporto si ferma: $00111100=60$. Il riporto attraversa due sommatori prima di fermarsi al terzo.
:::

::: esercizio La lettura dopo due mesi [medio]
In due mesi il rover ha fatto 731 viaggi. Che cosa legge un contatore a otto cifre senza segnale di traboccamento?
>>> soluzione
$731=2\cdot256+219$: il contatore legge 219, in binario $11011011$.
:::

::: esercizio Il sommatore a dodici cifre [medio]
Quante coppie di ingressi ha un sommatore a dodici cifre? Fino a quale numero di carichi arriva un contatore a dodici cifre?
>>> soluzione
$2^{12}\cdot2^{12}=2^{24}=16\,777\,216$ coppie. Il contatore arriva a $2^{12}-1=4095$.
:::

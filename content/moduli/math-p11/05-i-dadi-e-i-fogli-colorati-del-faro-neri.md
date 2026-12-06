---
id: m05
titolo: I dadi e i fogli colorati del faro Neri
sottotitolo: Laboratorio in due parti con materiale recuperato da un faro crollato; centoventi dadi che decadono a ogni lancio, con il tempo di dimezzamento, la retta dei logaritmi e le fluttuazioni binomiali, e un fotodiodo che misura la luce attraverso fogli di plastica colorata, con l'assorbanza che cresce di un passo costante e la correzione della corrente di buio
tipo: laboratorio
livello: applica
minuti: 50
luogo: sito:faro
concetti: cinetica del primo ordine e tempo di dimezzamento; legge di Beer e Lambert e assorbanza; retta di calibrazione e incertezza; microstati, molteplicità ed entropia
fonti: Matematica di base, dispensa del corso, argomento avanzato P11 «Scala, energia, equilibrio e trasformazioni», paragrafi «La stessa frazione in tempi uguali», «Una misura di luce diventa una concentrazione» e «Calibrazione, interpolazione e incertezza»; i risultati della classe sono di fantasia
---
## Materiale da un faro crollato {#faro}

Il faro Neri guidava le navi della prima spedizione verso il luogo dove sarebbe sorta la colonia {{colonia}}. Da quando la colonia ne ha acceso uno proprio, il vecchio faro è stato lasciato senza manutenzione, e sedici anni fa la torre è crollata; dista circa 2,2 chilometri dalla base, una distanza che un segnale radio copre in poco più di sette microsecondi. Bonifacio Brugnoli vi ha recuperato una scatola di dadi usati dai tecnici per passare il tempo durante i turni e il fotodiodo che controllava la lampada di segnalazione. Tecla Pedrazzini li usa per un laboratorio sulla legge esponenziale, che compare in due fenomeni diversi: un insieme di oggetti che si riduce di una frazione fissa a ogni passo, e la luce che attraversa strati uguali di materiale.

## Prima parte: i dadi che decadono {#dadi}

Ogni gruppo riceve centoventi dadi. La regola è semplice: si lanciano tutti insieme, si tolgono quelli che mostrano il sei, si contano quelli rimasti e si ripete con questi. Ogni dado, a ogni lancio, ha probabilità un sesto di essere tolto, indipendentemente dagli altri e da quanti lanci abbia già superato. È lo stesso modello del decadimento radioattivo ideale, in cui ogni nucleo ha una probabilità fissa di decadere per unità di tempo, qualunque sia la sua età.

Dopo $n$ lanci, il numero medio di dadi rimasti è $N_0(5/6)^n$. Scritto con l'esponenziale, $N_0e^{-kn}$ con $k=\ln(6/5)\approx0{,}182$ per lancio, e il tempo di dimezzamento è
$$n_{1/2}=\frac{\ln2}{\ln(6/5)}\approx3{,}80\ \text{lanci}.$$
I dadi rimasti si dimezzano ogni tre lanci e quattro quinti, qualunque sia il lancio da cui si comincia a contare.

## I conteggi di un gruppo {#conteggi}

Il gruppo di Arcangelo Iacobelli registra questi numeri di dadi rimasti, dal lancio zero al decimo:

| lancio | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| dadi | 120 | 98 | 83 | 71 | 58 | 50 | 41 | 35 | 27 | 22 | 19 |

La previsione media è 120, 100, 83,3, 69,4, 57,9, 48,2, 40,2, 33,5, 27,9, 23,3, 19,4. I conteggi oscillano intorno a questi valori, ora sopra ora sotto. Per stimare $k$ dai dati, il gruppo calcola i logaritmi naturali dei conteggi e adatta una retta: la pendenza risulta $-0{,}185$ per lancio, contro $-0{,}182$ previsto, e il tempo di dimezzamento stimato è 3,75 lanci. Tecla chiede alla classe di confrontare i gruppi: le pendenze vanno da $-0{,}17$ a $-0{,}20$, e la media dei sei gruppi è $-0{,}183$.

Arcangelo si chiede quanto debbano oscillare i conteggi. Dopo cinque lanci ciascun dado è ancora in gioco con probabilità $p=(5/6)^5\approx0{,}402$, indipendentemente dagli altri, quindi il numero rimasto è una variabile binomiale con media $120\,p\approx48{,}2$ e deviazione standard $\sqrt{120\,p(1-p)}\approx5{,}4$. Il conteggio di 50 del gruppo è a un terzo di deviazione standard dalla media; un conteggio di 40 o di 56 sarebbe ancora del tutto normale. La curva esponenziale descrive il valore medio, e un singolo esperimento ne differisce per fluttuazioni il cui peso relativo diminuisce quando i dadi sono molti. Con centoventi dadi la fluttuazione relativa al quinto lancio è circa l'undici per cento; con dodicimila dadi sarebbe dieci volte più piccola. Un campione di materiale radioattivo contiene un numero enorme di nuclei, e per questo il suo decadimento appare regolare quanto la curva.

## Una variante con due facce {#variante}

Un secondo giro usa una regola diversa: si tolgono i dadi che mostrano il cinque o il sei, con probabilità un terzo a ogni lancio. La costante diventa $k=\ln(3/2)\approx0{,}405$, e il tempo di dimezzamento scende a $\ln2/\ln1{,}5\approx1{,}71$ lanci. Arcangelo osserva che la probabilità per lancio è raddoppiata, mentre il tempo di dimezzamento si è ridotto a meno della metà: $k$ e la probabilità per lancio coincidono soltanto quando la probabilità è piccola, perché $\ln\frac1{1-q}\approx q$ per $q$ vicino a zero.

## Seconda parte: la luce attraverso i fogli {#fogli}

Il fotodiodo del faro produce una corrente proporzionale alla luce che lo colpisce, letta da un amperometro in unità arbitrarie. Bonifacio lo monta di fronte a una lampada, e fra i due la classe inserisce, uno dopo l'altro, fogli identici di plastica rossa. Le letture, da zero a sei fogli, sono

| fogli | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| lettura | 1000 | 809 | 655 | 531 | 434 | 354 | 292 |

Se ogni foglio lascia passare la stessa frazione della luce che lo colpisce, la luce dopo $n$ fogli è $I_0T^n$, e l'assorbanza $\log_{10}(I_0/I)$ cresce di un passo costante a ogni foglio, come la legge di Beer e Lambert prevede per strati successivi. La classe calcola le assorbanze dalle letture: 0; 0,092; 0,184; 0,275; 0,363; 0,451; 0,535. I passi sono 0,092, 0,092, 0,091, 0,088, 0,088, 0,084: invece di restare costanti, diminuiscono.

Bonifacio spiega il problema. Il fotodiodo, anche al buio, produce una piccola corrente, e lo strumento legge 40 unità con la lampada spenta. Quella corrente si somma a ogni lettura ed è la stessa con qualunque numero di fogli; va sottratta prima di calcolare il logaritmo, come l'intercetta della retta di calibrazione rappresentava il contributo del fondo. Con le letture corrette, $I-40$, le assorbanze diventano 0; 0,096; 0,193; 0,291; 0,387; 0,485; 0,581, e i passi oscillano fra 0,096 e 0,099. La retta dei minimi quadrati ha pendenza 0,0969 per foglio, cioè una trasmittanza di $10^{-0{,}0969}\approx0{,}80$: ogni foglio lascia passare l'80 per cento della luce. L'effetto della corrente di buio è più forte dove la luce è poca, perché lì un contributo costante pesa di più in proporzione.

## Che cosa hanno in comune le due parti {#confronto}

Tecla chiede alla classe di confrontare i due esperimenti. In entrambi una quantità si riduce di una frazione fissa a ogni passo, e il logaritmo trasforma la curva in una retta. Le differenze sono istruttive. I dadi sono pochi, e le fluttuazioni casuali sono visibili; la luce è fatta di un numero enorme di fotoni, e le letture del fotodiodo sono regolari, mentre l'errore principale è sistematico, la corrente di buio. Una fluttuazione casuale si riduce ripetendo la misura e facendo la media; un errore sistematico resta uguale a ogni ripetizione, e si elimina soltanto riconoscendone la causa.

## Per rielaborare le misure {#esercizi}

::: esercizio Dadi a otto facce [base]
Si ripete l'esperimento con dadi a otto facce, togliendo quelli che mostrano l'otto. Qual è il tempo di dimezzamento in lanci?
>>> soluzione
La probabilità di restare in gioco è $7/8$ a ogni lancio, quindi $n_{1/2}=\ln2/\ln(8/7)\approx5{,}19$ lanci.
:::

::: esercizio Il conteggio dopo otto lanci [medio]
Con 120 dadi a sei facce, calcola la media e la deviazione standard del numero di dadi rimasti dopo otto lanci, e giudica il conteggio di 27 del gruppo.
>>> soluzione
La probabilità di restare dopo otto lanci è $(5/6)^8\approx0{,}233$; la media è circa 27,9 e la deviazione standard $\sqrt{120\cdot0{,}233\cdot0{,}767}\approx4{,}6$. Il conteggio di 27 è a meno di un quinto di deviazione standard dalla media.
:::

::: esercizio La corrente di buio dimenticata [medio]
Con sei fogli la lettura è 292 e la corrente di buio 40. Calcola l'assorbanza dei sei fogli con e senza la correzione e l'errore relativo che si commette dimenticandola.
>>> soluzione
Senza correzione $\log_{10}(1000/292)\approx0{,}535$; con la correzione $\log_{10}(960/252)\approx0{,}581$. Dimenticare la corrente di buio sottostima l'assorbanza di circa l'8 per cento, e l'errore crescerebbe con altri fogli.
:::

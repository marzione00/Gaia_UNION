---
id: m03
titolo: Gli strati delle immagini dell'osservatorio Solmo
sottotitolo: Capitolo di approfondimento sulle direzioni che una trasformazione privilegia, a partire dall'archivio di immagini della prima spedizione; gli autovettori e gli autovalori, una media che si ripete e converge lungo un autovettore, la decomposizione di un'immagine in strati ordinati per importanza e le componenti principali di una nuvola di misure
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:osservatorio
concetti: autovettori e autovalori; ricorrenze lineari; decomposizione ai valori singolari; componenti principali; basi e indipendenza lineare; norme e distanze
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Direzioni che la trasformazione riconosce», «Fibonacci e la crescita lungo un autovettore», «Due basi ortonormali per una sola trasformazione», «Trattenere i primi strati e misurare la perdita» e «Le stesse direzioni in una nuvola di misure», e problemi AV-P02.04–AV-P02.06; le immagini e i loro valori sono di fantasia
---
## Un archivio da alleggerire {#archivio}

All'Observatorium Solmo la prima spedizione misurò l'anno del pianeta, {{year|0}} giorni terrestri, e la sua distanza dalla stella. La cupola è crollata, e il telescopio è stato portato nella colonia {{colonia}}. Restano gli archivi: migliaia di immagini del cielo e delle aurore, ciascuna una griglia di numeri che indicano la luminosità dei pixel. Lamberto Lucchesini deve trasferirle nella memoria della colonia, che in un insediamento sigillato è preziosa come l'aria, e vorrebbe conservarne l'essenziale occupando meno spazio. Romilda Ferracuti propone di partire da una domanda più semplice: quali direzioni una trasformazione lascia invariate?

## Direzioni che una trasformazione riconosce {#autovettori}

La matrice
$$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$$
manda il vettore $(x,y)$ in $(2x+y,\,x+2y)$. Quasi ogni vettore cambia sia direzione sia lunghezza: $(1,0)$ diventa $(2,1)$. Due direzioni fanno eccezione. Il vettore $(1,1)$ diventa $(3,3)$, cioè tre volte sé stesso; il vettore $(1,-1)$ diventa $(1,-1)$, invariato. Un vettore non nullo $v$ per cui $Av=\lambda v$ si chiama autovettore, e il numero $\lambda$ autovalore. Qui gli autovalori sono 3 e 1.

Fosca Benvenuti chiede perché si escluda il vettore nullo. Romilda risponde che $A\cdot0=\lambda\cdot0$ vale per qualunque $\lambda$, e quindi lascerebbe indeterminata la direzione. Ogni vettore si scrive come combinazione dei due autovettori: $(x,y)=\tfrac{x+y}{2}(1,1)+\tfrac{x-y}{2}(1,-1)$. In queste coordinate la trasformazione è semplice: moltiplica per 3 la prima componente e lascia la seconda com'è. Gli autovettori formano una base in cui la matrice agisce separatamente su ciascuna direzione.

## Una media che si ripete {#ricorrenza}

Lamberto porta un esempio dalle stazioni meteorologiche. Per attenuare il rumore delle misure, un programma usato in una delle stazioni sostituisce ogni nuovo valore con la media dei due valori precedenti della serie, e ripete l'operazione a ogni passo: $x_{n+1}=\tfrac12(x_n+x_{n-1})$. Partendo da $x_0=0$ e $x_1=3$ si ottiene 1,5, poi 2,25, poi 1,875, poi 2,0625: i valori oscillano e sembrano avvicinarsi a 2.

Lo stato della ricorrenza è una coppia, perché ogni termine dipende dai due precedenti. La coppia $(x_{n+1},x_n)$ si ottiene da $(x_n,x_{n-1})$ moltiplicando per la matrice
$$M=\begin{pmatrix}\tfrac12&\tfrac12\\1&0\end{pmatrix}.$$
Gli autovalori di $M$ sono le radici di $\lambda^2-\tfrac12\lambda-\tfrac12=0$, cioè $1$ e $-\tfrac12$, con autovettori $(1,1)$ e $(-\tfrac12,1)$. Lo stato iniziale si scompone lungo i due autovettori; a ogni passo la prima componente resta uguale, la seconda si moltiplica per $-\tfrac12$, cambiando segno e dimezzandosi. Dopo molti passi resta soltanto la componente lungo $(1,1)$: tutti i termini si avvicinano a uno stesso numero. Fosca osserva che la stessa analisi vale per qualunque ricorrenza lineare di questo tipo, come quella di Fibonacci, dove l'autovalore più grande, il numero aureo, supera 1 e fa crescere i termini invece di fermarli.

Per trovare quel numero Fosca cerca una quantità che non cambi. La somma $x_{n+1}+\tfrac12x_n$ resta uguale a ogni passo, perché $x_{n+2}+\tfrac12x_{n+1}=\tfrac12(x_{n+1}+x_n)+\tfrac12x_{n+1}=x_{n+1}+\tfrac12x_n$. All'inizio vale $3+0=3$; alla fine, se tutti i termini valgono $L$, vale $\tfrac32L$. Quindi $L=2$: il limite è $(x_0+2x_1)/3$, una media pesata che dà più importanza all'ultima lettura iniziale. L'autovalore 1 spiega perché c'è un limite, quello negativo e più piccolo di 1 in valore assoluto spiega l'oscillazione che si smorza.

## Perché le due direzioni sono perpendicolari {#simmetrica}

Fosca nota che $(1,1)$ e $(1,-1)$ sono perpendicolari, e chiede se sia un caso. Romilda risponde che dipende dalla simmetria della matrice: $A$ è uguale alla sua trasposta, cioè alla matrice ottenuta scambiando righe e colonne. Se $Au=\lambda u$ e $Av=\mu v$, il prodotto scalare $(Au)\cdot v$ si può calcolare in due modi. Da una parte vale $\lambda\,(u\cdot v)$. Dall'altra, per la simmetria, è uguale a $u\cdot(Av)=\mu\,(u\cdot v)$. Quindi $(\lambda-\mu)\,(u\cdot v)=0$, e quando gli autovalori sono diversi il prodotto scalare è zero: gli autovettori sono perpendicolari. Per le matrici simmetriche vale di più, e si assume qui senza dimostrazione in generale: esiste sempre una base di autovettori di lunghezza 1, perpendicolari fra loro, con autovalori reali. La matrice $M$ della media ripetuta, invece, è priva di simmetria, e i suoi autovettori $(1,1)$ e $(-\tfrac12,1)$ formano un angolo diverso da un angolo retto.

## Un'immagine come somma di strati {#strati}

Un'immagine in scala di grigi con $m$ righe e $n$ colonne è una matrice di $mn$ numeri. Una matrice della forma $u\,v^{T}$, prodotto di una colonna $u$ di $m$ numeri per una riga $v^{T}$ di $n$ numeri, ha tutte le colonne proporzionali a $u$: ha rango 1, e descrive uno strato molto semplice, in cui un profilo verticale è modulato da un profilo orizzontale. Bastano $m+n$ numeri per descriverla.

Romilda enuncia il risultato che rende possibile la compressione. Ogni matrice $A$ si scrive come somma di strati di rango 1,
$$A=\sigma_1u_1v_1^{T}+\sigma_2u_2v_2^{T}+\dots+\sigma_ru_rv_r^{T},$$
dove i vettori $u_i$ sono di lunghezza 1 e perpendicolari fra loro, così come i $v_i$, e i numeri $\sigma_1\ge\sigma_2\ge\dots\ge\sigma_r>0$, detti valori singolari, misurano l'importanza di ciascuno strato. È la decomposizione ai valori singolari. Trattenere i primi $k$ strati dà la matrice $A_k$, e un teorema dimostrato da Carl Eckart e Gale Young nel 1936 garantisce che nessuna matrice di rango $k$ è più vicina ad $A$, se la distanza si misura con la norma di Frobenius, la radice della somma dei quadrati delle differenze fra tutti i pixel. L'errore vale
$$\|A-A_k\|_F=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}.$$

Per vedere la decomposizione nel caso più piccolo, la classe prende la matrice con righe $(3,0)$ e $(0,1)$. I suoi strati sono evidenti: $3\,e_1e_1^{T}$ e $1\,e_2e_2^{T}$, con valori singolari 3 e 1. Trattenere il primo strato dà la matrice con righe $(3,0)$ e $(0,0)$, con errore di Frobenius 1. Fosca prova poi la matrice con righe $(3,0)$ e $(0,-1)$, e si chiede se un valore singolare possa essere negativo. Romilda risponde di no: il segno si sposta in uno dei profili, scrivendo il secondo strato come $1\cdot e_2\,(-e_2)^{T}$, e i valori singolari restano 3 e 1. I valori singolari misurano quanto la matrice allunga, e una lunghezza è sempre positiva o nulla.

Lamberto applica il risultato a un'immagine di un'aurora di 100 righe per 150 colonne, cioè 15 000 numeri. I suoi valori singolari principali sono 20, 8, 5 e 2, e gli altri sono trascurabili. La somma dei quadrati, che Romilda chiama energia dell'immagine, vale $400+64+25+4=493$. Il primo strato conserva l'81% dell'energia, i primi due il 94%, i primi tre il 99,2%. Gli errori di Frobenius sono $\sqrt{93}\approx9{,}6$, $\sqrt{29}\approx5{,}4$ e $2$. Ogni strato richiede $m+n+1=251$ numeri, i due profili e il valore singolare: con due strati bastano 502 numeri invece di 15 000, circa il 3%.

Fosca chiede che cosa si perda. Romilda risponde che si perdono gli strati deboli, che spesso corrispondono ai dettagli fini e al rumore; quale perdita sia accettabile dipende dall'uso. Per riconoscere la forma di un'aurora due strati possono bastare, per misurare una stella debole in un angolo dell'immagine forse no.

## Le stesse direzioni in una nuvola di misure {#componenti}

La stessa decomposizione serve per i dati. Brunella Zanardelli, la ricercatrice dell'avamposto, ha misurato per quattro meteoriti due grandezze, già espresse in unità confrontabili e centrate, cioè con la media di ciascuna colonna sottratta: $(3,1)$, $(1,3)$, $(-1,-3)$, $(-3,-1)$. Disposte nelle righe di una matrice $X$, le misure formano una nuvola di punti. Brunella cerca la direzione lungo la quale la nuvola è più allungata, quella che riassume meglio i dati con un solo numero per meteorite.

Per una direzione unitaria $v$, le proiezioni dei punti sono le componenti di $Xv$, e la somma dei loro quadrati è $v^{T}X^{T}Xv$. Qui
$$X^{T}X=\begin{pmatrix}20&12\\12&20\end{pmatrix},$$
con autovettori $(1,1)$ e $(1,-1)$ e autovalori 32 e 8. La direzione migliore è $(1,1)/\sqrt2$, e le proiezioni su di essa conservano $32/40=80\%$ della somma dei quadrati delle distanze dal centro. Proiettare sulla direzione migliore equivale a minimizzare la somma dei quadrati delle distanze perpendicolari dei punti dalla retta, perché le due somme, per il teorema di Pitagora, danno sempre il totale. È il principio dell'analisi delle componenti principali.

Fosca torna alla sua domanda preferita. Se la seconda grandezza fosse misurata in un'unità dieci volte più piccola, i suoi numeri diventerebbero dieci volte più grandi, e la direzione migliore si piegherebbe quasi tutta verso di essa. Le componenti principali dipendono dalle unità, e quando le coordinate hanno unità diverse bisogna prima dichiarare una scala per ciascuna. Romilda sottolinea che questa scelta appartiene al modello, e va scritta accanto al risultato.

## Che cosa resta {#bilancio}

Un autovettore è una direzione che la trasformazione conserva, e il suo autovalore dice di quanto la allunga. In una base di autovettori una ricorrenza lineare si separa in componenti indipendenti, e gli autovalori decidono quali crescono, quali restano e quali si smorzano. La decomposizione ai valori singolari scrive ogni matrice come somma di strati di rango 1 ordinati per importanza, e trattenere i primi strati dà la migliore approssimazione di rango fissato, con un errore calcolabile dai valori singolari scartati. Le componenti principali sono le direzioni di massima dispersione di una nuvola di dati, e dipendono dalle unità scelte. Lamberto comprime l'archivio con un numero di strati scelto immagine per immagine.

## Domande di controllo {#controllo}

::: esercizio Autovettori di una diagonale [avanzato]
Trova autovettori e autovalori di $\begin{pmatrix}3&0\\0&-2\end{pmatrix}$ e descrivi l'effetto della trasformazione sulla griglia.
>>> soluzione
$(1,0)$ con autovalore 3 e $(0,1)$ con autovalore $-2$. La griglia è allungata di 3 volte in orizzontale, allungata di 2 volte e ribaltata in verticale.
:::

::: esercizio Il limite della media ripetuta [avanzato]
Con $x_{n+1}=\tfrac12(x_n+x_{n-1})$, $x_0=10$ e $x_1=4$, calcola il limite usando la quantità che resta costante, e verifica con i primi termini.
>>> soluzione
$x_1+\tfrac12x_0=9$ resta costante, quindi $\tfrac32L=9$ e $L=6$. I termini sono 10, 4, 7, 5,5, 6,25, 5,875: si avvicinano a 6.
:::

::: esercizio Quanti strati [avanzato]
Per l'immagine dell'aurora con valori singolari 20, 8, 5, 2, qual è il numero minimo di strati per avere un errore di Frobenius al più 3? Quanti numeri richiede?
>>> soluzione
Con due strati l'errore è $\sqrt{29}\approx5{,}4$, con tre è $2\le3$. Servono tre strati, cioè $3\cdot251=753$ numeri.
:::

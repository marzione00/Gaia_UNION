---
unit: entropia-e-informazione-1
titolo: Sorpresa ed entropia
sottotitolo: Misurare la sorpresa, e scoprire che si misura in domande da sì o no
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Domande binarie e logaritmo
Penso un numero fra $1$ e $100$ e rispondo soltanto sì o no. Quante domande ti servono, nel caso peggiore? E se sapessi che nove volte su dieci penso il $7$, che cosa chiederesti per prima?
:::

Nel primo gioco conviene dimezzare: «è maggiore di $50$?». Ogni risposta elimina metà delle possibilità, e sette domande bastano, perché $2^7=128$. Nel secondo gioco la domanda migliore è «è il $7$?», e quasi sempre il gioco finisce lì. I numeri possibili sono gli stessi cento; è cambiato quanto c'è da scoprire. Questa lezione costruisce la grandezza che misura quel «quanto», l'entropia, e la misura in domande.

## L'idea in parole {#idea}

::: idea La sorpresa conta le metà
Un evento di probabilità $\tfrac12$ porta una unità di informazione, un **bit**: la risposta a una domanda equilibrata. Un evento di probabilità $\tfrac14$ ne porta due, uno di probabilità $\tfrac18$ ne porta tre. La sorpresa conta quante volte si è dimezzata la certezza. L'**entropia** è la sorpresa media: quanto ci si aspetta di imparare guardando il risultato.
:::

Un redattore sceglie i titoli nello stesso modo. «Domani sorge il sole» non vale niente, perché lo sapevano tutti. «Domani eclissi totale» vale la prima pagina. Il peso di una notizia cresce con la sua improbabilità.

L'analogia ha due limiti.

- Il redattore pesa anche l'importanza. L'entropia ignora il significato: il numero estratto al lotto e l'esito di un esame clinico valgono uguale se hanno la stessa probabilità.
- La sorpresa dipende da chi legge. Le probabilità descrivono ciò che un osservatore sa, e per chi ha già sentito la notizia la sorpresa è zero.

## L'esperimento guidato {#esperimento}

::: previsione Informazione di una moneta sbilanciata
Una moneta dà testa nove volte su dieci, e tu lo sai. Quanta informazione porta in media ogni lancio, rispetto a una moneta equa che ne porta un bit?
( ) Un bit: i risultati possibili sono sempre due.
( ) Circa $0{,}9$ bit.
(x) Circa $0{,}47$ bit.
( ) Circa $0{,}1$ bit.
>>> esito
Testa sorprende poco, $0{,}15$ bit, e capita spesso. Croce sorprende molto, $3{,}32$ bit, e capita di rado. La media è $0{,}9\cdot 0{,}15+0{,}1\cdot 3{,}32\approx 0{,}47$. Mille lanci di questa moneta si possono raccontare con circa $470$ cifre binarie.
:::

::: laboratorio entropia
{"p":[4,2,1,1]}
---
I quattro simboli hanno probabilità $\tfrac12$, $\tfrac14$, $\tfrac18$ e $\tfrac18$. Qual è la strategia di domande più breve? Leggila nell'albero, scendendo dalla cima. Rendi poi uguali i pesi e osserva che cosa succede all'entropia.
:::

Con i pesi di partenza si chiede prima «è A?», poi «è B?», poi «è C?». La media è $\tfrac12\cdot1+\tfrac14\cdot2+\tfrac14\cdot3=1{,}75$ domande, uguale all'entropia. Con quattro simboli equiprobabili ne servono sempre due, il massimo. Portando un peso verso l'intero totale l'entropia scende a zero: quando il risultato è certo, guardarlo non insegna niente.

## Il formalismo {#formalismo}

::: definizione Sorpresa ed entropia
La **sorpresa** di un evento di probabilità $p$ è $s(p)=\log_2\dfrac1p$ bit. L'**entropia** di una variabile che assume i valori $x_i$ con probabilità $p_i$ è la sorpresa media: $H(X)=\sum_ip_i\log_2\dfrac1{p_i}$. I termini con $p_i=0$ valgono zero.
:::

Il logaritmo in base $2$ risponde alla domanda «quante volte devo raddoppiare $1$ per arrivare a questo numero?». Per le probabilità conta le volte in cui bisogna dimezzare.

::: lettura L'entropia è un'area
{"w":400,"h":264,"items":[{"t":"line","p":[38,222,364,222],"c":"muted","w":1.6},{"t":"rect","p":[44,164,155.0,58],"c":"force","r":2,"parte":"t"},{"t":"line","p":[44,230,196.0,230],"c":"force","w":4,"parte":"p"},{"t":"text","p":[121.5,252],"s":"½","size":18,"c":"force","parte":"p"},{"t":"text","p":[121.5,156],"s":"1 bit","size":16,"c":"force2","parte":"s"},{"t":"rect","p":[199.0,106,77.5,116],"c":"force2","r":2,"parte":"t"},{"t":"line","p":[199.0,230,273.5,230],"c":"force","w":4,"parte":"p"},{"t":"text","p":[237.8,252],"s":"¼","size":18,"c":"force","parte":"p"},{"t":"text","p":[237.8,98],"s":"2 bit","size":16,"c":"force2","parte":"s"},{"t":"rect","p":[276.5,48,38.8,174],"c":"force3","r":2,"parte":"t"},{"t":"line","p":[276.5,230,312.2,230],"c":"force","w":4,"parte":"p"},{"t":"text","p":[295.9,252],"s":"⅛","size":18,"c":"force","parte":"p"},{"t":"text","p":[295.9,40],"s":"3","size":16,"c":"force2","parte":"s"},{"t":"rect","p":[315.2,48,38.8,174],"c":"accent","r":2,"parte":"t"},{"t":"line","p":[315.2,230,351.0,230],"c":"force","w":4,"parte":"p"},{"t":"text","p":[334.6,252],"s":"⅛","size":18,"c":"force","parte":"p"},{"t":"text","p":[334.6,40],"s":"3","size":16,"c":"force2","parte":"s"}]}
---
$$H(X)=\parte{t}{\sum_i}\;\parte{p}{p_i}\;\parte{s}{\log_2\frac1{p_i}}$$

[p] $p_i$ : la base del rettangolo: quanto spesso capita
[s] $\log_2\tfrac1{p_i}$ : l'altezza: quanto sorprende, in bit
[t] $\sum_i$ : l'area di tutti i rettangoli insieme
:::

Due fatti orientano ogni calcolo. L'entropia è compresa fra zero e $\log_2n$, dove $n$ è il numero dei valori possibili. Vale zero quando un valore è certo, e raggiunge $\log_2n$ quando i valori sono equiprobabili.

| Fenomeno | Valori | Entropia in bit |
|---|---|---|
| moneta equa | $2$ | $1$ |
| moneta $90\%$, $10\%$ | $2$ | $0{,}47$ |
| dado | $6$ | $2{,}58$ |
| otto lettere a caso su $26$ | $26^8$ | $37{,}6$ |
| pioggia in un deserto, $1\%$ | $2$ | $0{,}08$ |

La tabella mostra la differenza fra sorpresa ed entropia. Nel deserto la pioggia, quando arriva, sorprende di $6{,}6$ bit. La previsione del tempo laggiù, in media, insegna pochissimo.

::: approfondimento Origine del termine entropia
Claude Shannon introdusse questa misura nel 1948, studiando i telefoni della Bell. La stessa formula era comparsa settant'anni prima nella fisica di Boltzmann e di Gibbs, dove conta i modi microscopici in cui può presentarsi un gas: da lì il nome. Il legame è sostanziale. L'entropia di un gas, divisa per una costante, è l'informazione che manca a chi ne conosce soltanto temperatura, volume e pressione. Shannon ci aggiunse una lettura operativa, sorprendente per i fisici: quel numero è la quantità minima di cifre con cui descrivere il risultato, e la terza lezione della stazione lo dimostra.
:::

## Le dimostrazioni {#dimostrazione}

**Perché proprio il logaritmo.** Alla sorpresa si chiedono tre cose: che diminuisca quando $p$ cresce, che valga zero per $p=1$, e che per eventi indipendenti si sommi, $s(pq)=s(p)+s(q)$. Dalla terza segue $s(p^n)=n\,s(p)$ per ogni intero $n$, poi per ogni esponente razionale, e per monotonia per ogni esponente reale. Scrivendo $p=2^{-u}$ con $u=\log_2\tfrac1p$ si ottiene $s(p)=u\,s\!\left(\tfrac12\right)$. Fissare $s\!\left(\tfrac12\right)=1$ è la scelta dell'unità, il bit. $\square$

**Il minimo di domande nel caso peggiore.** Con $k$ risposte da sì o no le sequenze possibili sono al più $2^k$. Se due numeri diversi producono la stessa sequenza, le domande li confondono. Quindi $2^k\ge n$, cioè $k\ge\log_2n$. Per $n=100$ si ha $\log_2100\approx 6{,}64$, e servono $7$ domande. $\square$

## Esempi svolti {#esempi}

::: esempio Ricerca di un guasto con il minor numero di prove
Uno di otto calcolatori si è guastato. L'esperienza dà probabilità $\tfrac12$, $\tfrac14$, $\tfrac18$, $\tfrac1{16}$ ai primi quattro e $\tfrac1{64}$ a ciascuno degli altri. Quante verifiche servono in media, se ogni verifica può escludere un gruppo intero?

**Senza usare l'esperienza.** Otto casi, tre dimezzamenti: sempre $3$ verifiche.

**L'entropia.** $\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+\tfrac1{16}\cdot4+4\cdot\tfrac1{64}\cdot6=2$ bit.

**La strategia.** Si controlla il primo, poi il secondo, il terzo, il quarto; se sono tutti sani restano quattro casi uguali, e bastano altre due verifiche. Media: $2$. Sapere dove si rompono le macchine fa risparmiare un terzo del lavoro.
:::

::: esempio Problema delle dodici monete
Fra dodici monete identiche una è falsa, più leggera o più pesante. Con una bilancia a due piatti, quante pesate servono almeno?

**Che cosa si cerca.** Dodici monete per due possibilità: $24$ casi, $\log_224\approx 4{,}58$ bit.

**Che cosa dà una pesata.** Tre risultati: sinistra, destra, equilibrio. Al massimo $\log_23\approx 1{,}58$ bit.

**Il conto.** $\tfrac{4{,}58}{1{,}58}\approx 2{,}89$: due pesate sono impossibili, e tre bastano appena. La prima deve avere tre esiti equiprobabili: quattro monete contro quattro.
:::

Il programma misura l'entropia di un testo contando le lettere, e la confronta con quella di lettere tutte ugualmente frequenti.

```python L'entropia delle lettere
from collections import Counter
from math import log2

def entropia(testo):
    conta = Counter(testo)
    n = len(testo)
    return sum(k / n * log2(n / k) for k in conta.values())

frasi = [
    "nel mezzo del campo cresce una quercia",
    "aaaaaaaaaaaaaaab",
    "abcdefghijklmnop",
]
for f in frasi:
    f = f.replace(" ", "")
    lettere = len(set(f))
    print(f"{entropia(f):.3f} bit su un massimo di {log2(lettere):.3f}")
>>> uscita
3.679 bit su un massimo di 3.907
0.337 bit su un massimo di 1.000
4.000 bit su un massimo di 4.000
```

La frase usa alcune lettere più di altre e resta sotto il massimo. La seconda riga è quasi prevedibile, la terza raggiunge i quattro bit.

## Gli errori tipici {#errori}

::: errore Entropia confusa con disordine
Una scrivania sommersa di carte può avere entropia bassissima per chi sa dove si trova ogni foglio. La grandezza appartiene a una distribuzione di probabilità, cioè a uno stato di conoscenza.
:::

::: errore Logaritmo del numero di casi
$\log_2n$ vale soltanto con casi equiprobabili. Con probabilità diverse è un limite superiore, spesso molto lontano: una moneta che dà testa novantanove volte su cento ha due casi e $0{,}08$ bit.
:::

::: errore Bit di informazione e cifre binarie
Un file può occupare otto milioni di cifre binarie e contenere poca informazione, per esempio un'immagine tutta nera. La stessa parola indica una cifra e una unità di misura.
:::

## Esercizi {#esercizi}

::: esercizio Informazione di tre eventi [base]
Quanti bit di sorpresa portano eventi di probabilità $\tfrac18$, $\tfrac1{1000}$ e $1$?
>>> soluzione
**I tre valori.** $3$ bit; $\log_21000\approx 9{,}97$ bit; $0$ bit.
---
**Un riferimento utile.** Mille è quasi $2^{10}$: ogni fattore mille vale circa dieci bit.
:::

::: esercizio Entropia di una previsione meteorologica [base]
Sole, nuvole, pioggia e neve hanno probabilità $\tfrac12$, $\tfrac14$, $\tfrac18$, $\tfrac18$. Calcola l'entropia e trova una strategia di domande che la raggiunga.
>>> soluzione
**L'entropia.** $\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+\tfrac18\cdot3=1{,}75$ bit.
---
**Le domande.** «C'è il sole?», «è nuvoloso?», «piove?». Ognuna divide in due parti ugualmente probabili ciò che resta, e la media è $1{,}75$.
:::

::: esercizio Ricerca di una moneta falsa fra nove [medio]
Fra nove monete una è falsa e più leggera. Quante pesate servono almeno? Trova la strategia.
>>> soluzione
**Il limite.** $\tfrac{\log_29}{\log_23}=2$ pesate.
---
**La prima.** Tre monete contro tre: i tre esiti indicano in quale terzetto sta la falsa, con probabilità $\tfrac13$ ciascuno.
---
**La seconda.** Una moneta contro una, dentro il terzetto trovato.
:::

::: esercizio Strategia ottimale di domande per un dado [medio]
Un dado ha entropia $2{,}585$ bit. Trova la strategia di domande con la media più bassa e confrontala con l'entropia. Perché resta uno scarto?
>>> soluzione
**La strategia.** «È maggiore di $3$?» lascia tre facce. Fra tre facce si chiede di una: con probabilità $\tfrac13$ si finisce subito, altrimenti serve una domanda in più. Media: $1+\tfrac13\cdot1+\tfrac23\cdot2=\tfrac83\approx 2{,}667$.
---
**Lo scarto.** Tre facce uguali si dividono soltanto in una e due: la domanda è sbilanciata e porta meno di un bit. Indovinando molti dadi insieme lo scarto per dado si riduce quanto si vuole.
:::

::: esercizio Entropia di una legge geometrica [avanzato]
Si lancia una moneta fino alla prima testa, e si vuole sapere quanti lanci sono serviti. Calcola l'entropia per una moneta equa. Poi, per una moneta con probabilità di testa $0{,}1$, trova la prima domanda più utile.
>>> soluzione
**Moneta equa.** $P(N=k)=2^{-k}$ ha sorpresa $k$: $H=\sum_kk\,2^{-k}=2$ bit. I valori possibili sono infiniti e l'entropia è finita.
---
**Moneta sbilanciata.** Chiedere «è stato il primo?» porta soltanto $0{,}47$ bit. Conviene «al massimo $m$ lanci?», con $1-0{,}9^m$ vicino a $\tfrac12$.
---
**Il valore.** Per $m=7$ la probabilità è $0{,}522$, per $m=6$ è $0{,}469$: si chiede di sette, e la risposta vale $0{,}999$ bit.
---
**Il totale.** Ogni lancio porta $0{,}469$ bit e in media ce ne sono dieci: $H=\tfrac{0{,}469}{0{,}1}\approx 4{,}69$ bit. Procedendo un lancio alla volta servirebbero dieci domande in media.
:::

## Hai capito? {#domande}

::: domanda Domanda di massima informazione
Fra le domande da sì o no, quale insegna di più in media?
( ) Quella con una risposta quasi certamente «no». | Il «sì» sorprenderebbe molto e capita di rado: la media è bassa.
(x) Quella con «sì» e «no» ugualmente probabili. | Vale un bit intero, il massimo per due risposte.
( ) Quella che riguarda più valori possibili. | Conta la probabilità totale di quei valori, qualunque sia il loro numero.
:::

::: domanda Entropia e numero di casi
Un'urna passa da $64$ a $128$ palline tutte diverse. L'entropia dell'estrazione:
( ) Raddoppia. | Passa da $6$ a $7$: il logaritmo trasforma i raddoppi in somme.
( ) Resta uguale. | I casi equiprobabili sono aumentati.
(x) Cresce di un bit. | Serve una domanda in più per dimezzare una volta in più.
:::

::: domanda Dipendenza dalle conoscenze iniziali
Due persone aspettano lo stesso risultato. Una conosce i dati dell'ultimo mese, l'altra no. Per chi l'entropia è maggiore?
(x) Di solito per chi sa meno. | In media i dati riducono l'incertezza; le probabilità descrivono la conoscenza di ciascuno.
( ) È uguale: il risultato è lo stesso. | È uguale il risultato, sono diverse le probabilità assegnate.
( ) Per chi conosce i dati, perché ha più informazione. | Chi ha già l'informazione ha meno da scoprire.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La sorpresa di un evento è $\log_2\tfrac1p$ bit: conta i dimezzamenti.
- L'entropia è la sorpresa media, il numero medio di domande equilibrate.
- Va da zero, risultato certo, a $\log_2n$, casi equiprobabili.
- Descrive la conoscenza di chi osserva, e ignora il significato.
:::

**Prima di questa lezione**: [Varianza e principali leggi discrete](unit:variabili-discrete-2).

**Dopo questa lezione**: [Entropia, divergenza, informazione](unit:entropia-e-informazione-2).

**Per approfondire**: J. Gleick, *L'informazione*; C. E. Shannon e W. Weaver, *La teoria matematica delle comunicazioni*.

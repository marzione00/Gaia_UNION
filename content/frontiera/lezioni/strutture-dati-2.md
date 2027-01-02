---
unit: strutture-dati-2
titolo: Tabelle hash
sottotitolo: Trovare un nome fra dieci milioni senza cercarlo, e il prezzo esatto delle collisioni
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ricerca di un nome fra dieci milioni
Un sito con dieci milioni di iscritti riceve un nome utente e deve dire se esiste già. Scorrere l'elenco richiede in media cinque milioni di confronti. Tenerlo ordinato e dimezzare ne richiede ventiquattro. Il dizionario di Python ne fa poco più di **uno**, e il numero resta uguale con mille iscritti o con un miliardo. Come può trovare qualcosa senza cercarla?
:::

Un array dà subito l'elemento numero $37$. Se dal nome si potesse calcolare il numero della sua casella, avremmo finito. È quello che si fa, e il prezzo sta in un dettaglio: due nomi possono ricevere la stessa casella.

## L'idea in parole {#idea}

::: idea Il guardaroba senza elenco
A teatro il guardarobiere riceve un cappotto e, invece di annotare dove lo mette, applica una regola: somma le lettere del cognome e guarda le ultime due cifre. Al ritorno rifà la somma e va dritto all'attaccapanni. Nessun registro, nessuna ricerca. Se due cognomi danno lo stesso numero, i cappotti stanno sullo stesso gancio e se ne guardano due invece di uno.
:::

La regola si chiama **funzione hash**, dall'inglese «tritare»: riduce una chiave a un numero che sembra casuale. La tabella funziona finché i ganci sono abbastanza e la regola sparge bene.

L'analogia ha due limiti.

- Sommare le lettere sparge male: «Rosa» e «Raso» danno lo stesso numero. Una buona funzione mescola anche l'ordine.
- Un guardaroba ha un numero fisso di ganci. Una tabella si **allarga** quando si riempie, e tutti cambiano posto.

## L'esperimento guidato {#esperimento}

::: previsione Prima collisione in una tabella
Si mettono chiavi a caso in una tabella di un **milione** di caselle. Dopo quante chiavi, circa, è più probabile che no che due siano finite nella stessa casella?
( ) Mezzo milione.
( ) Centomila.
( ) Diecimila.
(x) Milleduecento.
>>> esito
Con $n$ chiavi le coppie sono circa $\tfrac{n^2}2$, e ciascuna coincide con probabilità $\tfrac1m$. Si arriva a una su due con $n\approx1{,}18\sqrt m$: per un milione, $1178$. È lo stesso conto dei compleanni. Le collisioni arrivano prestissimo, e una tabella va progettata per conviverci.
:::

::: laboratorio strutture
{"vista":"hash","posti":8,"scelte":[{"nome":"chi si scontra sta in lista","chiavi":["rosa","mare","luna","vento","sale","neve"],"modo":"liste"},{"nome":"chi si scontra va accanto","chiavi":["rosa","mare","luna","vento","sale","neve"],"modo":"vicini"}]}
---
Inserisci le chiavi una alla volta e guarda il calcolo della casella. Quali coppie si scontrano? Passa al secondo modo: dove finisce la seconda di ogni coppia, e quante caselle bisogna guardare per ritrovarla?
:::

Nel secondo modo chi trova occupato prende la prima casella libera a destra. Si formano **gruppi** di caselle piene, e un gruppo lungo cresce più in fretta degli altri, perché chiunque cada al suo interno finisce in coda.

## Il formalismo {#formalismo}

::: definizione Tabella hash
Una **tabella hash** è un array di $m$ caselle con una funzione $h$ che manda ogni chiave in un intero. La chiave $k$ appartiene alla casella $h(k)\bmod m$. Due chiavi diverse con la stessa casella fanno una **collisione**. Il **carico** è $\alpha=\tfrac nm$, con $n$ chiavi presenti.
:::

**Con le liste.** Ogni casella tiene un elenco di chiavi. Per cercare $k$ si calcola la casella e si confrontano le chiavi del suo elenco.

**Con i vicini.** Ogni casella tiene una chiave sola. Se è occupata da un'altra si prova la seguente, e così via in tondo. La ricerca si ferma trovando $k$ oppure una casella vuota.

::: lettura Quanto si cerca
{"w":400,"h":204,"items":[{"t":"line","p":[46,176,346,176],"c":"muted","w":1.6},{"t":"line","p":[46,176,46,32],"c":"muted","w":1.6},{"t":"text","p":[38,181.0],"s":"1","c":"muted","size":13,"a":"end"},{"t":"text","p":[38,133.0],"s":"3","c":"muted","size":13,"a":"end"},{"t":"text","p":[38,85.0],"s":"5","c":"muted","size":13,"a":"end"},{"t":"text","p":[38,37.0],"s":"7","c":"muted","size":13,"a":"end"},{"t":"line","p":[196.0,176,196.0,181],"c":"muted","w":1.6},{"t":"text","p":[196.0,196],"s":"0,5","c":"muted","size":13,"parte":"a"},{"t":"line","p":[346,176,346,181],"c":"muted","w":1.6},{"t":"text","p":[346,196],"s":"1","c":"muted","size":13,"parte":"a"},{"t":"text","p":[271.0,196],"s":"carico","c":"force","size":14,"parte":"a"},{"t":"poly","pts":[[46.0,176.0],[61.0,175.4],[76.0,174.8],[91.0,174.2],[106.0,173.6],[121.0,173.0],[136.0,172.4],[151.0,171.8],[166.0,171.2],[181.0,170.6],[196.0,170.0],[211.0,169.4],[226.0,168.8],[241.0,168.2],[256.0,167.6],[271.0,167.0],[286.0,166.4],[301.0,165.8],[316.0,165.2],[331.0,164.6],[346.0,164.0]],"c":"force3","w":2.8,"parte":"l"},{"t":"poly","pts":[[46.0,176.0],[49.0,175.9],[52.0,175.8],[55.0,175.6],[58.0,175.5],[61.0,175.4],[64.0,175.2],[67.0,175.1],[70.0,175.0],[73.0,174.8],[76.0,174.7],[79.0,174.5],[82.0,174.4],[85.0,174.2],[88.0,174.0],[91.0,173.9],[94.0,173.7],[97.0,173.5],[100.0,173.4],[103.0,173.2],[106.0,173.0],[109.0,172.8],[112.0,172.6],[115.0,172.4],[118.0,172.2],[121.0,172.0],[124.0,171.8],[127.0,171.6],[130.0,171.3],[133.0,171.1],[136.0,170.9],[139.0,170.6],[142.0,170.4],[145.0,170.1],[148.0,169.8],[151.0,169.5],[154.0,169.2],[157.0,169.0],[160.0,168.6],[163.0,168.3],[166.0,168.0],[169.0,167.7],[172.0,167.3],[175.0,166.9],[178.0,166.6],[181.0,166.2],[184.0,165.8],[187.0,165.4],[190.0,164.9],[193.0,164.5],[196.0,164.0],[199.0,163.5],[202.0,163.0],[205.0,162.5],[208.0,161.9],[211.0,161.3],[214.0,160.7],[217.0,160.1],[220.0,159.4],[223.0,158.7],[226.0,158.0],[229.0,157.2],[232.0,156.4],[235.0,155.6],[238.0,154.7],[241.0,153.7],[244.0,152.7],[247.0,151.6],[250.0,150.5],[253.0,149.3],[256.0,148.0],[259.0,146.6],[262.0,145.1],[265.0,143.6],[268.0,141.8],[271.0,140.0],[274.0,138.0],[277.0,135.8],[280.0,133.5],[283.0,130.9],[286.0,128.0],[289.0,124.8],[292.0,121.3],[295.0,117.4],[298.0,113.0],[301.0,108.0],[304.0,102.3],[307.0,95.7],[310.0,88.0],[313.0,78.9],[316.0,68.0],[319.0,54.7],[322.0,38.0]],"c":"force4","w":2.8,"parte":"v"},{"t":"text","p":[352,168.0],"s":"liste","c":"force3","size":14,"a":"start","parte":"l"},{"t":"text","p":[304.0,62],"s":"vicini","c":"force4","size":14,"a":"end","parte":"v"},{"t":"text","p":[54,26],"s":"confronti","c":"muted","size":13,"a":"start"}]}
---
$$\parte{l}{C_{\text{liste}}\approx1+\frac{\alpha}{2}}\qquad\parte{v}{C_{\text{vicini}}\approx\frac12\Bigl(1+\frac1{1-\alpha}\Bigr)}\qquad\parte{a}{\alpha=\frac nm}$$

[a] $\alpha$ : il carico, l'unica cosa che conta: la grandezza della tabella da sola è indifferente
[l] $C$ : con le liste, i confronti medi per trovare una chiave presente crescono piano
[v] $\tfrac1{1-\alpha}$ : con i vicini, vicino al pieno il costo esplode: a $\alpha=0{,}9$ vale $5{,}5$
:::

::: legge Costo medio delle operazioni
Se $h$ sparge le chiavi come se fossero estratte a caso e si tiene $\alpha$ sotto una soglia fissa, trovare, inserire e togliere costano in media un numero di confronti che **non dipende da $n$**.
:::

**Allargare.** Quando $\alpha$ supera la soglia si prende un array doppio e si rimettono tutte le chiavi, ricalcolando $h(k)\bmod 2m$. Costa $n$, e succede così di rado che, diviso fra tutte le inserzioni, pesa poche operazioni ciascuna.

**Una buona $h$.** Deve usare tutta la chiave, essere veloce, e cambiare molto quando la chiave cambia poco. Per un testo si usa spesso un polinomio: $h=(c_0b^{\ell-1}+c_1b^{\ell-2}+\dots+c_{\ell-1})\bmod p$, che dipende dall'ordine delle lettere.

Il caso peggiore resta: se **tutte** le chiavi finiscono nella stessa casella, si torna a scorrere un elenco. Con chiavi scelte da un avversario può accadere, e per questo molti linguaggi mescolano nella funzione un numero segreto, diverso a ogni avvio.

::: approfondimento Hans Peter Luhn e l'origine dell'idea
Hans Peter Luhn era entrato in un'azienda di calcolatori dopo aver inventato, fra l'altro, uno strumento per contare i fili dei tessuti. Nel gennaio del $1953$ scrisse un appunto interno che proponeva di mettere le informazioni in «secchi» scelti con un calcolo sulla chiave, e di collegare in una catena quelle finite nello stesso secchio. È la tabella hash con le liste. La versione con i vicini nacque l'anno dopo, in un gruppo che scriveva un traduttore per la stessa macchina e aveva poca memoria. Quanto costasse davvero restò oscuro per anni, perché i gruppi di caselle piene si influenzano a vicenda. Donald Knuth trovò la formula nel $1963$, e ha raccontato che quel calcolo gli fece cambiare mestiere: da allora l'analisi esatta degli algoritmi è diventata una materia di studio.
:::

## Le dimostrazioni {#dimostrazione}

**Con le liste, chiave assente.** Si confrontano tutte le chiavi della casella. Ogni chiave presente sta in quella casella con probabilità $\tfrac1m$: in media sono $n\cdot\tfrac1m=\alpha$. $\square$

**Con le liste, chiave presente.** Supponiamo che ogni chiave si aggiunga in fondo. Cercando la chiave inserita per $i$-esima si guardano lei e quelle, fra le $i-1$ precedenti, finite nella stessa casella: in media $1+\tfrac{i-1}m$. Facendo la media su $i$,

$$\frac1n\sum_{i=1}^n\Bigl(1+\frac{i-1}m\Bigr)=1+\frac{n-1}{2m}\approx1+\frac\alpha2.\qquad\square$$

**Il caso peggiore è inevitabile.** Se le chiavi possibili sono più di $m(n-1)$, qualunque sia $h$, una casella riceve almeno $n$ chiavi possibili: con meno, il totale sarebbe al più $m(n-1)$. Chi inserisce proprio quelle ottiene una tabella con una sola lista. Per questo il teorema parla di media. $\square$

## Esempi svolti {#esempi}

::: esempio Inserimento con liste e con vicini
Chiavi $27,14,35,6,20$, con $h(k)=k$ e $m=7$. Riempi la tabella con le liste, poi con i vicini. Quanti confronti servono in media per ritrovare una chiave?

**Le caselle.** Resti: $27\to6$, $14\to0$, $35\to0$, $6\to6$, $20\to6$.

**Con le liste.** Casella $0$: $14,35$; casella $6$: $27,6,20$. Confronti: $1,1,2,2,3$. Media $\tfrac95=1{,}8$.

**Con i vicini.** $27$ in $6$, $14$ in $0$, $35$ in $1$. $6$ trova pieno $6,0,1$ e va in $2$: quattro caselle. $20$ prova $6,0,1,2$ e va in $3$: cinque. Media $\tfrac{1+1+2+4+5}5=2{,}6$. I due gruppi si sono fusi.
:::

::: esempio Scelta del fattore di carico
Una tabella con i vicini tiene dieci milioni di chiavi. Quante caselle servono perché una chiave si trovi in media con al più $1{,}5$ confronti? E con $3$?

**La formula.** $\tfrac12(1+\tfrac1{1-\alpha})=1{,}5$ dà $\tfrac1{1-\alpha}=2$, $\alpha=\tfrac12$: venti milioni di caselle.

**Con $3$.** $\tfrac1{1-\alpha}=5$, $\alpha=0{,}8$: dodici milioni e mezzo.

**La scelta.** È uno scambio fra memoria e tempo, e lo decide chi progetta. Molte realizzazioni si allargano quando $\alpha$ passa $\tfrac23$ o $\tfrac34$.
:::

Il programma riempie una tabella con chiavi a caso, conta i confronti e li mette accanto alle due formule. Poi prova una funzione pessima.

```python Il prezzo di una collisione
import random

def confronti(chiavi, m, h, liste):
    """Media dei confronti per ritrovare ogni chiave."""
    tabella, totale = [[] for _ in range(m)], 0
    for k in chiavi:
        p, visti = h(k) % m, 1
        if liste:
            visti += len(tabella[p])
        else:
            while tabella[p]:
                p, visti = (p + 1) % m, visti + 1
        tabella[p].append(k)
        totale += visti
    return totale / len(chiavi)

random.seed(1953)
m = 100_003
print("carico  liste  formula   vicini  formula")
for a in (0.25, 0.5, 0.75, 0.9):
    chiavi = random.sample(range(10**12), int(a * m))
    misure = [confronti(chiavi, m, lambda k: k, t) for t in (True, False)]
    print(f"{a:5}  {misure[0]:6.2f} {1 + a / 2:8.2f} {misure[1]:8.2f} {(1 + 1 / (1 - a)) / 2:8.2f}")

nomi = ["".join(p) for p in {tuple(random.sample("aeilmnorst", 6)) for _ in range(3000)}]
somma = lambda t: sum(map(ord, t))
polinomio = lambda t: int.from_bytes(t.encode(), "big") * 31 % (2**61 - 1)
print([round(confronti(nomi, 6007, h, True), 2) for h in (somma, polinomio)])
>>> uscita
carico  liste  formula   vicini  formula
 0.25    1.12     1.12     1.16     1.17
  0.5    1.25     1.25     1.51     1.50
 0.75    1.37     1.38     2.51     2.50
  0.9    1.45     1.45     5.44     5.50
[44.68, 1.24]
```

Misure e formule coincidono. Con tremila parole la somma delle lettere usa così poche caselle che ogni ricerca costa decine di confronti; il polinomio ne fa poco più di uno.

## Gli errori tipici {#errori}

::: errore Assenza di collisioni come aspettativa
Le chiavi possibili sono infinite e le caselle un numero finito: due chiavi coincidono di sicuro. Una tabella che scambia «stessa casella» per «stessa chiave» restituisce i dati di un altro. Il confronto finale fra le chiavi è obbligatorio.
:::

::: errore Cancellazione con indirizzamento aperto
Con i vicini, svuotare una casella spezza il cammino: chi era finito più in là diventa introvabile. Si lascia un segno «era occupata», che la ricerca scavalca e un'inserzione può riusare.
:::

::: errore Chiave modificabile
Se una chiave cambia dopo essere stata inserita, la sua casella calcolata è un'altra e il dato sembra sparito. Per questo Python rifiuta le liste come chiavi e accetta le tuple.
:::

## Esercizi {#esercizi}

::: esercizio Tabella con liste di collisione [base]
Con $h(k)=k$, $m=5$ e le liste, inserisci $12,7,22,3,18,5$. Qual è il carico? Quanti confronti servono per trovare $22$? E per dire che $17$ manca?
>>> soluzione
**Le caselle.** Casella $2$: $12,7,22$. Casella $3$: $3,18$. Casella $0$: $5$. Carico $\tfrac65$: con le liste può superare $1$.
---
**Le ricerche.** $22$ è terzo: tre confronti. $17$ cade nella casella $2$: tre confronti, tutti falliti.
:::

::: esercizio Funzione hash poco uniforme [base]
Una tabella ha $m=100$ caselle e usa come chiavi prezzi in centesimi con $h(k)=k$. Quasi tutti i prezzi finiscono per $99$. Che cosa succede? Che cosa migliorerebbe con $m=101$?
>>> soluzione
**Con $100$.** $k\bmod100$ sono le ultime due cifre: quasi tutti nella casella $99$. La tabella è una lista.
---
**Con $101$.** $99,199,299,\dots$ danno $99,98,97,\dots$: ogni prezzo in una casella diversa, perché $100\equiv-1$. Un numero primo di caselle nasconde le regolarità delle chiavi.
:::

::: esercizio Frazione attesa di caselle vuote [medio]
$n$ chiavi cadono a caso in $m$ caselle. Qual è la probabilità che una casella data resti vuota? Quante sono vuote in media con $n=m$, per $m$ grande? Che cosa dice sull'idea «tante caselle quante chiavi»?
>>> soluzione
**La probabilità.** Ogni chiave la evita con probabilità $1-\tfrac1m$: in tutto $(1-\tfrac1m)^n\approx e^{-\alpha}$.
---
**Con $n=m$.** $e^{-1}\approx0{,}368$: il $37\%$ delle caselle è vuoto.
---
**Che cosa dice.** Il posto basterebbe per tutti e più di un terzo resta inutilizzato, mentre altre caselle ne tengono due o tre. È il prezzo del caso: una tabella vive con spazio libero.
:::

::: esercizio Coppie con somma assegnata [medio]
In un elenco di $n$ interi si cerca una coppia con somma $100$. Quante coppie prova il metodo diretto? Descrivi un metodo che legge l'elenco una volta sola, e fallo su $30,85,12,70$.
>>> soluzione
**Diretto.** $\tfrac{n(n-1)}2$ coppie.
---
**Con una tabella.** Per ogni $x$ si chiede se $100-x$ è già stato visto, poi si inserisce $x$. Ogni domanda costa in media un numero fisso di confronti.
---
**Sull'elenco.** $30$: manca $70$. $85$: manca $15$. $12$: manca $88$. $70$: $30$ c'è. Trovata in quattro domande.
:::

::: esercizio Probabilità di errore di un filtro di Bloom [avanzato]
Un **filtro di Bloom** tiene $m$ bit, tutti a zero. Per inserire una chiave si accendono i $k$ bit indicati da $k$ funzioni hash; una chiave è «forse presente» se i suoi $k$ bit sono tutti accesi. Può sbagliare dicendo «assente»? Con $n$ chiavi qual è la probabilità di un falso «forse»? Calcolala con $m=10n$ e $k=7$.
>>> soluzione
**«Assente» è certo.** Se la chiave fosse stata inserita, i suoi bit sarebbero accesi, e nessuno li spegne mai.
---
**Un bit spento.** Dopo $kn$ accensioni a caso, un bit è ancora spento con probabilità $(1-\tfrac1m)^{kn}\approx e^{-kn/m}$.
---
**Un falso «forse».** Servono $k$ bit accesi per caso: circa $(1-e^{-kn/m})^k$. Con $kn/m=0{,}7$: $1-e^{-0{,}7}\approx0{,}5034$, e $0{,}5034^7\approx0{,}0082$. Con dieci bit per chiave, lunga quanto si vuole, si sbaglia meno di una volta su cento. Un browser può così escludere quasi tutti gli indirizzi senza chiedere nulla alla rete.
:::

## Hai capito? {#domande}

::: domanda Dipendenza dal fattore di carico
Una tabella con mille chiavi e una con un miliardo hanno lo stesso carico e la stessa buona funzione. Come si confrontano i confronti medi?
( ) La seconda ne fa circa venti in più. | Varrebbe dimezzando un elenco ordinato.
( ) La seconda ne fa un milione di volte tanti. | Varrebbe scorrendo un elenco.
(x) Sono uguali. | Le formule contengono $\alpha$ e basta.
:::

::: domanda Prestazioni di una tabella quasi piena
Una tabella con i vicini passa da un carico di $0{,}5$ a $0{,}95$. Che cosa succede alle ricerche?
( ) Quasi niente: c'è ancora posto. | Il posto c'è, e per arrivarci si attraversano gruppi lunghi.
( ) Raddoppiano, perché il carico è raddoppiato. | La crescita è molto più rapida del carico.
(x) Da circa $1{,}5$ a oltre $10$ confronti. | $\tfrac12(1+\tfrac1{0{,}05})=10{,}5$.
:::

::: domanda Operazioni sfavorite da una tabella hash
Rispetto a un elenco ordinato, che cosa una tabella hash fa **peggio**?
(x) Elencare le chiavi comprese fra due valori. | Le chiavi vicine sono state sparse apposta.
( ) Dire se una chiave è presente. | È la cosa che fa meglio.
( ) Inserire una chiave nuova. | Un elenco ordinato deve spostare tutte le seguenti.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una funzione hash trasforma la chiave nel numero della casella: si calcola invece di cercare.
- Le collisioni arrivano presto; si gestiscono con liste o con le caselle vicine.
- Il costo medio dipende dal carico $\tfrac nm$, tenuto basso allargando la tabella.
- Si perde l'ordine: per gli intervalli serve un'altra struttura.
:::

**Prima di questa lezione**: [Array, liste, pile e code](unit:strutture-dati-1), [Aritmetica delle classi di resto](unit:aritmetica-modulare-1). Il conto dei compleanni è in [Occupazioni, tentativi, collisioni](unit:variabili-discrete-4).

**Dopo questa lezione**: [Alberi di ricerca bilanciati](unit:strutture-dati-3).

**Per approfondire**: D. E. Knuth, *The Art of Computer Programming*, volume 3, il capitolo sull'hashing; T. H. Cormen e altri, *Introduction to Algorithms*, il capitolo sulle tabelle hash.

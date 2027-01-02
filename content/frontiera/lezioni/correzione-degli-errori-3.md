---
unit: correzione-degli-errori-3
titolo: Codice di Steane e stabilizzatori
sottotitolo: Sette qubit, sei domande che vanno d'accordo, e le porte che si possono fare restando protetti
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Commutatività delle misure di sindrome
I nove qubit di Shor usano due famiglie di domande molto diverse, sei piccole e due grandi. Vorresti un codice più corto e più ordinato. Le domande, però, vanno scelte con cura. Per esempio $Z_1$ e $X_1$ si [disturbano](unit:osservabili-e-autovalori-3), e la risposta della seconda cancella quella della prima. Come si costruisce un gruppo di domande che si possano fare tutte insieme?
:::

C'è poi una seconda richiesta. Un dato protetto che resta fermo è una memoria. Per calcolare bisogna fare porte sul dato **senza** toglierlo dalla protezione, e senza che un guasto su una porta si allarghi a tutto il blocco.

## L'idea in parole {#idea}

::: idea Un numero da uno a sette
Un mago ti mostra tre carte. Sulla prima ci sono $4,5,6,7$; sulla seconda $2,3,6,7$; sulla terza $1,3,5,7$. Pensa un numero e di' su quali carte compare. Il mago lo indovina subito: somma $4$, $2$ e $1$ per ogni sì. Ogni numero ha la sua combinazione di risposte, perché le carte contengono le cifre binarie.
:::

I numeri sono i qubit, e le carte le domande: «quante cifre sono rovesciate fra $4,5,6,7$, pari o dispari?». Se un solo qubit è stato colpito, le tre risposte sono il suo numero. È il [codice di Richard Hamming](unit:spazi-basi-e-dimensione-4), del $1950$, e Andrew Steane lo portò nel mondo quantistico usando le stesse carte due volte.

L'analogia ha due limiti.

- Il mago suppone che tu abbia pensato un numero solo. Con due qubit colpiti le carte danno la somma binaria dei due, che è un terzo qubit innocente.
- Le carte non cambiano se le guardi. Per i qubit serve che le sei domande siano compatibili, e per fortuna queste lo sono.

## L'esperimento guidato {#esperimento}

Nel laboratorio i sette qubit stanno su un triangolo, e ogni carta è una zona colorata con quattro qubit. In ogni zona ci sono due luci: la prima cerca gli scambi, la seconda i segni.

::: previsione Correzione errata di due scambi
Vengono colpiti con una $X$ i qubit $3$ e $5$. Quale qubit indicano le tre risposte?
( ) Il $3$.
( ) Il $5$.
(x) Il $6$.
( ) Nessuno: due errori si annullano.
>>> esito
$3=011$ e $5=101$: la carta dell'uno li contiene entrambi, e resta spenta; le altre due si accendono. Si legge $110=6$. Il rimedio colpisce anche il $6$, e i tre insieme formano un errore completo sul dato.
:::

::: laboratorio sindromi
{"vista":"sette","x":[5],"z":[2],"tipo":"X"}
---
Controlla che ogni qubit, colpito da solo, si annunci con il suo numero. Poi metti una $X$ su un qubit e una $Z$ su un altro: perché due errori, questa volta, si riparano? Infine colpisci i tre qubit di un lato del triangolo con la stessa lettera: quali luci si accendono?
:::

Un lato intero, per esempio $1,3,2$, lascia tutto spento: ogni zona ne contiene due oppure nessuno. È il più piccolo errore invisibile, ed è lungo tre.

## Il formalismo {#formalismo}

**Quando due domande vanno d'accordo.** $X$ e $Z$ sullo stesso qubit anticommutano: scambiarle costa un segno meno. Un prodotto di $X$ e un prodotto di $Z$ ne accumulano uno per ogni qubit in comune.

::: legge Criterio di commutazione
Un prodotto di $X$ sull'insieme $A$ e un prodotto di $Z$ sull'insieme $B$ commutano se e solo se $A$ e $B$ hanno in comune un numero **pari** di qubit.
:::

Le tre carte passano l'esame: due carte diverse hanno in comune due numeri, e ciascuna ne ha quattro in comune con sé stessa. Si possono quindi usare le stesse tre per gli scambi, con le $Z$, e per i segni, con le $X$.

::: lettura Tre zone, sei domande
{"w":420,"h":232,"items":[{"t":"poly","pts":[[138,28],[187,117],[138,147],[89,117],[138,28]],"c":"force","fill":true,"parte":"a"},{"t":"poly","pts":[[40,206],[89,117],[138,147],[138,206],[40,206]],"c":"accent","fill":true,"parte":"b"},{"t":"poly","pts":[[236,206],[138,206],[138,147],[187,117],[236,206]],"c":"force3","fill":true,"parte":"c"},{"t":"circle","p":[236,206,14],"c":"body"},{"t":"poly","pts":[[250.0,206.0],[249.7,208.7],[248.9,211.4],[247.6,213.8],[245.9,215.9],[243.8,217.6],[241.4,218.9],[238.7,219.7],[236.0,220.0],[233.3,219.7],[230.6,218.9],[228.2,217.6],[226.1,215.9],[224.4,213.8],[223.1,211.4],[222.3,208.7],[222.0,206.0],[222.3,203.3],[223.1,200.6],[224.4,198.2],[226.1,196.1],[228.2,194.4],[230.6,193.1],[233.3,192.3],[236.0,192.0],[238.7,192.3],[241.4,193.1],[243.8,194.4],[245.9,196.1],[247.6,198.2],[248.9,200.6],[249.7,203.3],[250.0,206.0]],"c":"ax","w":1.8},{"t":"text","p":[236,211],"s":"1","size":14.5,"c":"ax"},{"t":"circle","p":[40,206,14],"c":"body"},{"t":"poly","pts":[[54.0,206.0],[53.7,208.7],[52.9,211.4],[51.6,213.8],[49.9,215.9],[47.8,217.6],[45.4,218.9],[42.7,219.7],[40.0,220.0],[37.3,219.7],[34.6,218.9],[32.2,217.6],[30.1,215.9],[28.4,213.8],[27.1,211.4],[26.3,208.7],[26.0,206.0],[26.3,203.3],[27.1,200.6],[28.4,198.2],[30.1,196.1],[32.2,194.4],[34.6,193.1],[37.3,192.3],[40.0,192.0],[42.7,192.3],[45.4,193.1],[47.8,194.4],[49.9,196.1],[51.6,198.2],[52.9,200.6],[53.7,203.3],[54.0,206.0]],"c":"ax","w":1.8},{"t":"text","p":[40,211],"s":"2","size":14.5,"c":"ax"},{"t":"circle","p":[138,206,14],"c":"body"},{"t":"poly","pts":[[152.0,206.0],[151.7,208.7],[150.9,211.4],[149.6,213.8],[147.9,215.9],[145.8,217.6],[143.4,218.9],[140.7,219.7],[138.0,220.0],[135.3,219.7],[132.6,218.9],[130.2,217.6],[128.1,215.9],[126.4,213.8],[125.1,211.4],[124.3,208.7],[124.0,206.0],[124.3,203.3],[125.1,200.6],[126.4,198.2],[128.1,196.1],[130.2,194.4],[132.6,193.1],[135.3,192.3],[138.0,192.0],[140.7,192.3],[143.4,193.1],[145.8,194.4],[147.9,196.1],[149.6,198.2],[150.9,200.6],[151.7,203.3],[152.0,206.0]],"c":"ax","w":1.8},{"t":"text","p":[138,211],"s":"3","size":14.5,"c":"ax"},{"t":"circle","p":[138,28,14],"c":"body"},{"t":"poly","pts":[[152.0,28.0],[151.7,30.7],[150.9,33.4],[149.6,35.8],[147.9,37.9],[145.8,39.6],[143.4,40.9],[140.7,41.7],[138.0,42.0],[135.3,41.7],[132.6,40.9],[130.2,39.6],[128.1,37.9],[126.4,35.8],[125.1,33.4],[124.3,30.7],[124.0,28.0],[124.3,25.3],[125.1,22.6],[126.4,20.2],[128.1,18.1],[130.2,16.4],[132.6,15.1],[135.3,14.3],[138.0,14.0],[140.7,14.3],[143.4,15.1],[145.8,16.4],[147.9,18.1],[149.6,20.2],[150.9,22.6],[151.7,25.3],[152.0,28.0]],"c":"ax","w":1.8},{"t":"text","p":[138,33],"s":"4","size":14.5,"c":"ax"},{"t":"circle","p":[187,117,14],"c":"body"},{"t":"poly","pts":[[201.0,117.0],[200.7,119.7],[199.9,122.4],[198.6,124.8],[196.9,126.9],[194.8,128.6],[192.4,129.9],[189.7,130.7],[187.0,131.0],[184.3,130.7],[181.6,129.9],[179.2,128.6],[177.1,126.9],[175.4,124.8],[174.1,122.4],[173.3,119.7],[173.0,117.0],[173.3,114.3],[174.1,111.6],[175.4,109.2],[177.1,107.1],[179.2,105.4],[181.6,104.1],[184.3,103.3],[187.0,103.0],[189.7,103.3],[192.4,104.1],[194.8,105.4],[196.9,107.1],[198.6,109.2],[199.9,111.6],[200.7,114.3],[201.0,117.0]],"c":"ax","w":1.8},{"t":"text","p":[187,122],"s":"5","size":14.5,"c":"ax"},{"t":"circle","p":[89,117,14],"c":"body"},{"t":"poly","pts":[[103.0,117.0],[102.7,119.7],[101.9,122.4],[100.6,124.8],[98.9,126.9],[96.8,128.6],[94.4,129.9],[91.7,130.7],[89.0,131.0],[86.3,130.7],[83.6,129.9],[81.2,128.6],[79.1,126.9],[77.4,124.8],[76.1,122.4],[75.3,119.7],[75.0,117.0],[75.3,114.3],[76.1,111.6],[77.4,109.2],[79.1,107.1],[81.2,105.4],[83.6,104.1],[86.3,103.3],[89.0,103.0],[91.7,103.3],[94.4,104.1],[96.8,105.4],[98.9,107.1],[100.6,109.2],[101.9,111.6],[102.7,114.3],[103.0,117.0]],"c":"ax","w":1.8},{"t":"text","p":[89,122],"s":"6","size":14.5,"c":"ax"},{"t":"circle","p":[138,147,14],"c":"body"},{"t":"poly","pts":[[152.0,147.0],[151.7,149.7],[150.9,152.4],[149.6,154.8],[147.9,156.9],[145.8,158.6],[143.4,159.9],[140.7,160.7],[138.0,161.0],[135.3,160.7],[132.6,159.9],[130.2,158.6],[128.1,156.9],[126.4,154.8],[125.1,152.4],[124.3,149.7],[124.0,147.0],[124.3,144.3],[125.1,141.6],[126.4,139.2],[128.1,137.1],[130.2,135.4],[132.6,134.1],[135.3,133.3],[138.0,133.0],[140.7,133.3],[143.4,134.1],[145.8,135.4],[147.9,137.1],[149.6,139.2],[150.9,141.6],[151.7,144.3],[152.0,147.0]],"c":"ax","w":1.8},{"t":"text","p":[138,152],"s":"7","size":14.5,"c":"ax"},{"t":"text","p":[290,72],"s":"4 5 6 7","size":17,"c":"force","a":"start","parte":"a"},{"t":"text","p":[372,72],"s":"1··","size":17,"c":"muted","a":"start","parte":"a"},{"t":"text","p":[290,116],"s":"2 3 6 7","size":17,"c":"accent","a":"start","parte":"b"},{"t":"text","p":[372,116],"s":"·1·","size":17,"c":"muted","a":"start","parte":"b"},{"t":"text","p":[290,160],"s":"1 3 5 7","size":17,"c":"force3","a":"start","parte":"c"},{"t":"text","p":[372,160],"s":"··1","size":17,"c":"muted","a":"start","parte":"c"}]}
---
$$\parte{a}{Z_4Z_5Z_6Z_7,\ X_4X_5X_6X_7}\quad\parte{b}{Z_2Z_3Z_6Z_7,\ X_2X_3X_6X_7}\quad\parte{c}{Z_1Z_3Z_5Z_7,\ X_1X_3X_5X_7}$$

[a] $1\cdot\cdot$ : la cifra dei quattro: accesa se il colpevole è $4,5,6$ o $7$
[b] $\cdot1\cdot$ : la cifra dei due: accesa per $2,3,6,7$
[c] $\cdot\cdot1$ : la cifra degli uni: accesa per i numeri dispari
:::

::: definizione Stabilizzatori
Le domande di un codice, con tutti i loro prodotti, si chiamano **stabilizzatori**: lo stato protetto dà sempre $+1$, cioè resta stabile. Ogni domanda indipendente dimezza lo spazio. Con $n$ qubit e $n-k$ domande restano $k$ qubit protetti.
:::

Qui $7-6=1$. Conoscere le domande vuol dire conoscere il codice: gli stati si ricavano. È lo stesso linguaggio delle [righe di segni](unit:universalita-e-compilazione-4) incontrate parlando della porta $T$.

::: definizione Distanza
La **distanza** $d$ di un codice è il numero più piccolo di qubit che un errore deve colpire per cambiare il dato senza accendere nessuna luce. Un codice di distanza $d$ ripara $\tfrac{d-1}2$ errori qualunque, arrotondando per difetto.
:::

I codici di Shor e di Steane hanno distanza tre. Si scrive $[[n,k,d]]$: $[[9,1,3]]$ e $[[7,1,3]]$.

**Calcolare restando protetti.** Applicare $H$ a tutti e sette i qubit scambia ogni domanda di $Z$ con la gemella di $X$: l'elenco resta lo stesso, e sul dato avviene una $H$. Un CNOT fra due blocchi si fa accoppiando i qubit con lo stesso numero, sette CNOT in parallelo.

::: legge Porte trasversali
Una porta **trasversale** agisce separatamente su ogni posto. Se una delle sue parti si guasta, in ogni blocco si rovina al più un qubit, e la correzione successiva lo ripara.
:::

Il codice di Steane ha trasversali $H$, $S$ e CNOT. Manca la $T$, e [senza $T$](unit:universalita-e-compilazione-4) il calcolo non è universale. Nessun codice sfugge: un teorema del $2009$, di Bryan Eastin ed Emanuel Knill, dice che le porte trasversali di un codice non bastano mai per tutte le altre. La $T$ si ottiene consumando stati preparati a parte, ed è per questo che costa tanto.

::: approfondimento Famiglia dei codici di colore
Il triangolo di sette qubit è il più piccolo di una famiglia, i **codici a colori**: con $19$ qubit la distanza è cinque, con $37$ è sette. Nel $2021$ un gruppo di Honeywell, oggi Quantinuum, ripeté la correzione più volte di seguito sul codice a sette, mentre il calcolo era in corso. Nell'ottobre del $2026$ lo stesso gruppo ha pubblicato la prova sui tre triangoli, con ioni di bario: l'errore per giro di domande scende da $5{,}5\cdot10^{-4}$ a $3{,}8\cdot10^{-5}$ e poi a circa $5\cdot10^{-6}$. Ogni allargamento lo divide in media per dodici, a patto di accettare un giro molto più lento di quello dei circuiti superconduttori.
:::

## Le dimostrazioni {#dimostrazione}

**Criterio di commutazione.** Per portare il prodotto di $Z$ davanti a quello di $X$ si scambiano $X$ e $Z$ su ogni qubit comune, e ogni scambio dà $-1$. Con un numero pari di scambi il segno è $+1$. $\square$

**La distanza è tre.** Una $X$ sull'insieme $A$ sfugge alle domande se la somma binaria dei numeri in $A$ è zero. Un numero solo è diverso da zero; due numeri diversi hanno somma diversa da zero; tre possono farcela, come $1,2,3$. Gli insiemi con somma zero e quattro elementi sono prodotti delle carte, che lo stato non sente; quelli con tre scambiano il dato. $\square$

**$H$ su tutti.** $HXH=Z$ e $HZH=X$: $H^{\otimes7}$ trasforma l'elenco delle domande in sé stesso, quindi porta stati protetti in stati protetti. I comandi sul dato, $\bar X=X^{\otimes7}$ e $\bar Z=Z^{\otimes7}$, si scambiano fra loro: è ciò che fa una $H$. $\square$

## Esempi svolti {#esempi}

::: esempio Interpretazione di due sindromi
Le domande sugli scambi rispondono $101$, quelle sui segni $011$. Che cosa è successo, secondo il codice?

**Gli scambi.** $101=5$: una $X$ sul qubit $5$.

**I segni.** $011=3$: una $Z$ sul qubit $3$.

**La lettura.** Due errori su qubit diversi, uno per tipo, si riparano entrambi. Se le due letture coincidono, il colpevole è una $Y$.
:::

::: esempio Stati logici di base
Scrivi $\ket{0_L}$ e $\ket{1_L}$ del codice di Steane.

**Lo zero.** Le domande di $X$ mescolano fra loro le configurazioni che si ottengono da $0000000$ rovesciando i qubit delle carte. Sono otto: quella nulla, le tre carte, le loro somme.

**L'elenco.** Ciascuna delle sette non nulle ha quattro uni. $\ket{0_L}$ è la loro somma, con ampiezza $\tfrac1{\sqrt8}$.

**L'uno.** Si rovesciano tutte le cifre: $1111111$ e sette configurazioni con tre uni. Per distinguere $0$ da $1$ si leggono tutti i qubit e si guarda se gli uni sono pari o dispari, anche dopo aver corretto un errore.
:::

::: esempio Errore residuo e convenienza
Ogni qubit si rovescia con probabilità $p$. Quanto vale l'errore finale per $p$ piccolo? Fino a quale $p$ conviene?

**Le coppie.** $\tfrac{7\cdot6}2=21$, e tutte ingannano: $21p^2$.

**Due valori.** Con $p=1\%$ si trova $0{,}20\%$, cinque volte meglio; con $p=0{,}1\%$, $2{,}1\cdot10^{-5}$, quarantotto volte.

**Il pareggio.** Il conto completo dà $6{,}5\%$. Se sbagliano anche le domande il limite scende di molto, e per questo servono porte sotto l'uno per mille.
:::

```python Le carte, gli stati, il conto degli errori
from itertools import combinations

CARTE = ((4, 5, 6, 7), (2, 3, 6, 7), (1, 3, 5, 7))

comuni = {len(set(a) & set(b)) for a in CARTE for b in CARTE}
print("numeri in comune fra due carte:", sorted(comuni))

zero = {frozenset()}
for carta in CARTE:
    zero |= {w ^ frozenset(carta) for w in zero}
uno = {frozenset(range(1, 8)) - w for w in zero}
print("uni in 0_L:", sorted(map(len, zero)), " uni in 1_L:", sorted(map(len, uno)))

def ripara(colpiti):
    """Il numero letto sulle carte, e se il dato è salvo dopo il rimedio."""
    numero = 0
    for q in colpiti:
        numero ^= q
    resto = set(colpiti) ^ ({numero} if numero else set())
    return numero, len(resto) % 2 == 0

guasti = [sum(not ripara(c)[1] for c in combinations(range(1, 8), k)) for k in range(8)]
print("casi che ingannano, per numero di errori:", guasti)
print("3 e 5 colpiti:", ripara((3, 5)))
for p in (0.001, 0.01, 0.05, 0.065, 0.1):
    fine = sum(n * p**k * (1 - p) ** (7 - k) for k, n in enumerate(guasti))
    print(f"p = {p:.3f}: {fine:.2e}  rapporto {p / fine:.1f}")
>>> uscita
numeri in comune fra due carte: [2, 4]
uni in 0_L: [0, 4, 4, 4, 4, 4, 4, 4]  uni in 1_L: [3, 3, 3, 3, 3, 3, 3, 7]
casi che ingannano, per numero di errori: [0, 0, 21, 7, 28, 0, 7, 1]
3 e 5 colpiti: (6, False)
p = 0.001: 2.09e-05  rapporto 47.8
p = 0.010: 2.00e-03  rapporto 5.0
p = 0.050: 4.15e-02  rapporto 1.2
p = 0.065: 6.53e-02  rapporto 1.0
p = 0.100: 1.31e-01  rapporto 0.8
```

Gli uni in $\ket{0_L}$ sono $0$ o $4$, quelli in $\ket{1_L}$ $3$ o $7$. Una $S$ su ogni qubit moltiplica il primo per $i^0=i^4=1$ e il secondo per $i^3=i^7=-i$: sul dato è $S^\dagger$, un'altra porta trasversale.

## Gli errori tipici {#errori}

::: errore Misure di sindrome incompatibili
Se due domande hanno in comune un numero dispari di qubit, una con $X$ e una con $Z$, la seconda risposta rimescola la prima. Lo stato non è più protetto da nessuna delle due.
:::

::: errore Decodifica per eseguire una porta
Decodificare, calcolare e codificare di nuovo lascia il dato scoperto proprio mentre lo si tocca. Un errore in quel momento passa inosservato. Le porte si fanno sul dato vestito.
:::

::: errore Riuso non protetto di un qubit ausiliario
Una domanda da quattro qubit si raccoglie con quattro CNOT su un qubit di servizio. Se questo si guasta a metà, l'errore può risalire su più qubit del blocco. I circuiti veri usano accorgimenti, un secondo qubit di guardia o un ordine studiato, perché un guasto resti un guasto solo.
:::

## Esercizi {#esercizi}

::: esercizio Sindromi di tre scambi [base]
Quale sindrome degli scambi danno $X_6$, $X_4$ e $X_7$? Quale qubit indica $001$?
>>> soluzione
**Le sindromi.** I numeri in base due: $110$, $100$, $111$.
---
**Il qubit.** $001=1$: il qubit $1$, che sta soltanto sulla terza carta.
:::

::: esercizio Commutatività di prodotti di Pauli [base]
$Z_1Z_2Z_3$ e $X_3X_4X_5$ commutano? E $Z_1Z_2Z_3Z_4$ con $X_3X_4X_5X_6$?
>>> soluzione
**La prima coppia.** In comune soltanto il $3$: no, anticommutano.
---
**La seconda.** In comune $3$ e $4$: sì.
:::

::: esercizio Operatore logico di peso tre [medio]
Mostra che $X_1X_2X_3$ non accende nessuna luce e scambia $\ket{0_L}$ con $\ket{1_L}$.
>>> soluzione
**Le luci.** Sulla prima carta non c'è nessuno dei tre, sulla seconda ci sono $2$ e $3$, sulla terza $1$ e $3$: sempre un numero pari.
---
**L'effetto.** $\{1,2,3\}$ è il complemento della carta $4,5,6,7$. Rovesciare tutti i qubit e poi quelli della carta equivale a rovesciare $1,2,3$. La carta non ha effetto, quindi resta $X^{\otimes7}$, lo scambio del dato.
:::

::: esercizio Numero di qubit logici [medio]
Un codice con otto qubit ha queste domande: $X$ su tutti e otto, e quattro prodotti di quattro $Z$ indipendenti e compatibili. Quanti qubit protegge? Quante sindromi ha?
>>> soluzione
**I qubit.** $8-5=3$.
---
**Le sindromi.** $2^5=32$.
---
**La lettura.** Con una sola domanda di $X$ i segni si scoprono, e nessuno può dire dove: per i segni la distanza è due. In compenso il codice ammette una porta con la $T$ su tutti i qubit, ed è usato per preparare gli stati magici.
:::

::: esercizio CNOT trasversale fra due blocchi [avanzato]
Due blocchi di Steane contengono due dati. Fai sette CNOT, dal qubit $k$ del primo al qubit $k$ del secondo. Dimostra che sul dato avviene un CNOT.
>>> soluzione
**Le configurazioni.** Se il primo blocco è nella configurazione $u$ e il secondo in $v$, i sette CNOT danno $u$ e $u\oplus v$.
---
**Le famiglie.** Gli insiemi di $\ket{0_L}$ sono chiusi per somma. Se $u$ sta in $\ket{0_L}$, sommarlo riordina gli elementi della famiglia di $v$, e la somma uguale su tutti resta com'era. Se sta in $\ket{1_L}$, $v$ passa all'altra famiglia.
---
**La conclusione.** Il secondo dato cambia se e solo se il primo è $1$. Un CNOT guasto rovina al più un qubit per blocco, e ogni blocco si ripara da solo. $\square$
:::

## Hai capito? {#domande}

::: domanda Autodualità del codice di Hamming
Perché le stesse tre carte si possono usare per le $X$ e per le $Z$?
(x) Perché due carte hanno sempre in comune un numero pari di qubit. | Quattro con sé stessa, due con ognuna delle altre: i segni meno si annullano.
( ) Perché $X$ e $Z$ commutano sempre. | Sullo stesso qubit anticommutano.
( ) Perché le domande di $X$ si fanno dopo quelle di $Z$. | L'ordine non aiuterebbe domande incompatibili.
:::

::: domanda Distanza e numero di errori correggibili
Un codice ha distanza $7$. Quanti errori qualunque ripara?
( ) Sette. | Sette errori ben disposti possono cambiare il dato senza farsi vedere.
(x) Tre. | Quattro errori somigliano di più a tre errori dall'altra parte.
( ) Sei. | Fino a sei si scoprono; per ripararli bisogna anche riconoscerli.
:::

::: domanda Porta $T$ non trasversale
Nel codice di Steane $H$, $S$ e CNOT si fanno qubit per qubit. Perché non si cerca un codice in cui si possa fare così anche la $T$?
( ) Perché servirebbero meno di sette qubit. | Il divieto vale per ogni codice, con qualunque numero di qubit.
(x) Perché un teorema vieta di averle tutte: chi guadagna la $T$ perde un'altra. | È il risultato di Eastin e Knill.
( ) Perché la $T$ serve di rado. | Serve in ogni calcolo che un computer ordinario non sappia imitare.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Domande di $X$ e di $Z$ sono compatibili se hanno in comune un numero pari di qubit.
- Con le tre carte di Hamming, usate due volte, sette qubit ne proteggono uno: la sindrome è il numero del colpevole.
- La distanza è l'errore invisibile più corto, e un codice ripara fino a $\tfrac{d-1}2$ errori.
- Le porte trasversali calcolano senza spogliare il dato, e la $T$ resta sempre fuori.
:::

**Prima di questa lezione**: [Codice di Shor](unit:correzione-degli-errori-2); [Teorema di Gottesman-Knill e costo della porta T](unit:universalita-e-compilazione-4).

**Dopo questa lezione**: [Codici di superficie](unit:correzione-degli-errori-4).

**Per approfondire**: A. M. Steane, «Error correcting codes in quantum theory», 1996; D. Gottesman, *Stabilizer Codes and Quantum Error Correction*, 1997; B. Eastin, E. Knill, «Restrictions on transversal encoded quantum gate sets», 2009; Quantinuum, «Quantum error correction well below the color code threshold», 2026.

---
unit: logica-4
titolo: Circuiti, vincoli e soddisfacibilità
sottotitolo: Scrivere un problema come formula e lasciare che sia una macchina a cercare i valori giusti
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Cavalieri e furfanti
Sull'isola i cavalieri dicono sempre il vero e i furfanti sempre il falso. Ada dice: «Bruno e Carla sono dello stesso tipo». Bruno: «Almeno uno fra Ada e Carla è un furfante». Carla: «Ada è un cavaliere». Chi è chi?
:::

Si può ragionare per tentativi, tenendo a mente chi mente e chi no. Oppure si scrive tutto in una formula: tre lettere, tre frasi, otto righe da controllare. Il secondo modo sembra una pedanteria su un indovinello, e invece è un metodo generale. Lo stesso passaggio, dal problema alla formula e dalla formula ai valori, serve a comporre orari, a verificare i circuiti di un processore, a stabilire quali versioni dei programmi possano convivere su un computer.

## L'idea in parole {#idea}

::: idea Prima tradurre, poi cercare
Ogni vincolo diventa una frase sulle stesse lettere, e il problema intero è la loro congiunzione. Una soluzione è un'assegnazione di vero e falso che rende vera la formula. A quel punto il significato delle lettere si può dimenticare: cercare i valori è un lavoro meccanico, uguale per gli orari e per i furfanti.
:::

È come aprire una serratura a combinazione con molte rotelle. Provare tutte le combinazioni funziona sempre e dura troppo. Chi è esperto muove una rotella, sente che lo scatto è sbagliato, e scarta in un colpo solo tutte le combinazioni che cominciano così.

L'analogia ha due limiti.

- Una serratura ha una sola combinazione. Una formula può averne molte, oppure nessuna, e anche scoprire che ne è priva è una risposta utile.
- Lo scatto sbagliato non arriva sempre presto. Ci sono formule in cui l'errore si rivela soltanto all'ultima rotella, e la ricerca torna lunghissima.

## L'esperimento guidato {#esperimento}

::: previsione Crescita esponenziale dei casi
Un programma prova un milione di combinazioni al secondo. Con $30$ interruttori impiega circa $18$ minuti a provarle tutte. Quanto impiega con $60$?
( ) Il doppio, $36$ minuti.
( ) Circa un giorno.
( ) Circa un secolo.
(x) Oltre trentamila anni.
>>> esito
Ogni interruttore in più raddoppia il lavoro. Trenta in più lo moltiplicano per $2^{30}$, un miliardo abbondante: $18$ minuti diventano $36\,500$ anni. Comprare una macchina mille volte più veloce fa guadagnare dieci interruttori. Per i problemi veri, che di lettere ne hanno migliaia, serve scartare senza provare.
:::

::: laboratorio verita
{"vista":"tavola","scelte":[{"nome":"«almeno uno di noi due è un furfante»","formule":["a <-> (!a | !b)"]},{"nome":"«siamo dello stesso tipo»","formule":["a <-> (a <-> b)"]},{"nome":"«io sono un furfante»","formule":["a <-> !a"]},{"nome":"le tre frasi del problema","formule":["(a <-> (b <-> c)) & (b <-> (!a | !c)) & (c <-> a)"]}]}
---
La lettera $a$ vuol dire «Ada è un cavaliere». Se Ada dice una frase $F$, Ada è un cavaliere **se e solo se** $F$ è vera: $a\leftrightarrow F$. Per ogni esempio conta le righe con l'ultima colonna vera. Che cosa significa una riga sola? E due? E nessuna?
:::

Una riga sola è una soluzione certa. Due righe lasciano un dubbio: dalla seconda frase si capisce chi è Bruno, e di Ada resta ignoto il tipo. Zero righe dicono che la situazione è impossibile: sull'isola nessuno può dire «io sono un furfante». Per il problema iniziale la riga è una: Ada e Carla sono furfanti, Bruno è un cavaliere.

## Il formalismo {#formalismo}

Un **letterale** è una lettera, $p$, oppure la sua negazione, $\lnot p$. Una **clausola** è una «o» di letterali, per esempio $p\lor\lnot q\lor r$.

::: definizione Forma normale congiuntiva e problema SAT
Una formula è in **forma normale congiuntiva** quando è una «e» di clausole. Il problema **SAT** chiede se esiste un'assegnazione che la rende vera; in tal caso la formula è **soddisfacibile**.
:::

La forma è comoda perché ogni clausola è un vincolo separato, e un'assegnazione deve rispettarli tutti. Ogni formula ci si riporta in tre mosse: si tolgono le frecce, si portano le negazioni sulle lettere con De Morgan, si distribuisce $\lor$ su $\land$. Così $p\leftrightarrow q$ diventa $(\lnot p\lor q)\land(\lnot q\lor p)$.

::: legge Regole di semplificazione
- **Clausola unitaria.** Se una clausola ha un letterale solo, quel letterale deve essere vero.
- **Semplificazione.** Fissato un letterale vero, si cancellano le clausole che lo contengono, e dalle altre si toglie la sua negazione. Una clausola rimasta vuota segnala un vicolo cieco.
:::

Con le due scorciatoie la ricerca diventa un albero: si sceglie una lettera, si prova un valore, si semplifica finché ci sono clausole unitarie, e si torna indietro quando ne compare una vuota. È il metodo di Davis, Putnam, Logemann e Loveland, degli anni Sessanta, e i programmi di oggi ne sono i discendenti.

::: lettura Una ricerca con un vicolo cieco
{"w":420,"h":252,"items":[{"t":"line","p":[196.2,41.9,117.8,98.1],"c":"force","w":3,"parte":"v"},{"t":"line","p":[222.0,44.0,288.0,110.0],"c":"force2","w":3,"parte":"f"},{"t":"circle","p":[210,32,17],"c":"body"},{"t":"poly","pts":[[227.0,32.0],[226.9,30.5],[226.7,29.0],[226.4,27.6],[226.0,26.2],[225.4,24.8],[224.7,23.5],[223.9,22.2],[223.0,21.1],[222.0,20.0],[220.9,19.0],[219.8,18.1],[218.5,17.3],[217.2,16.6],[215.8,16.0],[214.4,15.6],[213.0,15.3],[211.5,15.1],[210.0,15.0],[208.5,15.1],[207.0,15.3],[205.6,15.6],[204.2,16.0],[202.8,16.6],[201.5,17.3],[200.2,18.1],[199.1,19.0],[198.0,20.0],[197.0,21.1],[196.1,22.2],[195.3,23.5],[194.6,24.8],[194.0,26.2],[193.6,27.6],[193.3,29.0],[193.1,30.5],[193.0,32.0],[193.1,33.5],[193.3,35.0],[193.6,36.4],[194.0,37.8],[194.6,39.2],[195.3,40.5],[196.1,41.8],[197.0,42.9],[198.0,44.0],[199.1,45.0],[200.2,45.9],[201.5,46.7],[202.8,47.4],[204.2,48.0],[205.6,48.4],[207.0,48.7],[208.5,48.9],[210.0,49.0],[211.5,48.9],[213.0,48.7],[214.4,48.4],[215.8,48.0],[217.2,47.4],[218.5,46.7],[219.8,45.9],[220.9,45.0],[222.0,44.0],[223.0,42.9],[223.9,41.8],[224.7,40.5],[225.4,39.2],[226.0,37.8],[226.4,36.4],[226.7,35.0],[226.9,33.5],[227.0,32.0]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[210,37.5],"s":"a","c":"ax","size":16},{"t":"text","p":[140,62],"s":"V","c":"force","size":18,"parte":"v"},{"t":"text","p":[274,62],"s":"F","c":"force2","size":18,"parte":"f"},{"t":"text","p":[104,114],"s":"c  ∧  ¬c","c":"force4","size":18,"parte":"x"},{"t":"line","p":[90,128,118,156],"c":"force4","w":4,"parte":"x"},{"t":"line","p":[118,128,90,156],"c":"force4","w":4,"parte":"x"},{"t":"text","p":[104,182],"s":"si torna indietro","c":"force4","size":14,"parte":"x"},{"t":"circle","p":[300,122,17],"c":"body","parte":"f"},{"t":"poly","pts":[[317.0,122.0],[316.9,120.5],[316.7,119.0],[316.4,117.6],[316.0,116.2],[315.4,114.8],[314.7,113.5],[313.9,112.2],[313.0,111.1],[312.0,110.0],[310.9,109.0],[309.8,108.1],[308.5,107.3],[307.2,106.6],[305.8,106.0],[304.4,105.6],[303.0,105.3],[301.5,105.1],[300.0,105.0],[298.5,105.1],[297.0,105.3],[295.6,105.6],[294.2,106.0],[292.8,106.6],[291.5,107.3],[290.2,108.1],[289.1,109.0],[288.0,110.0],[287.0,111.1],[286.1,112.2],[285.3,113.5],[284.6,114.8],[284.0,116.2],[283.6,117.6],[283.3,119.0],[283.1,120.5],[283.0,122.0],[283.1,123.5],[283.3,125.0],[283.6,126.4],[284.0,127.8],[284.6,129.2],[285.3,130.5],[286.1,131.8],[287.0,132.9],[288.0,134.0],[289.1,135.0],[290.2,135.9],[291.5,136.7],[292.8,137.4],[294.2,138.0],[295.6,138.4],[297.0,138.7],[298.5,138.9],[300.0,139.0],[301.5,138.9],[303.0,138.7],[304.4,138.4],[305.8,138.0],[307.2,137.4],[308.5,136.7],[309.8,135.9],[310.9,135.0],[312.0,134.0],[313.0,132.9],[313.9,131.8],[314.7,130.5],[315.4,129.2],[316.0,127.8],[316.4,126.4],[316.7,125.0],[316.9,123.5],[317.0,122.0]],"close":true,"c":"force2","w":2.2,"parte":"f"},{"t":"text","p":[300,127.5],"s":"b","c":"force2","size":16,"parte":"f"},{"t":"line","p":[300.0,139.0,300.0,171.0],"c":"force3","w":3,"parte":"s"},{"t":"text","p":[318,160],"s":"V","c":"force3","size":18,"parte":"s"},{"t":"circle","p":[300,202,17],"c":"body","parte":"s"},{"t":"poly","pts":[[317.0,202.0],[316.9,200.5],[316.7,199.0],[316.4,197.6],[316.0,196.2],[315.4,194.8],[314.7,193.5],[313.9,192.2],[313.0,191.1],[312.0,190.0],[310.9,189.0],[309.8,188.1],[308.5,187.3],[307.2,186.6],[305.8,186.0],[304.4,185.6],[303.0,185.3],[301.5,185.1],[300.0,185.0],[298.5,185.1],[297.0,185.3],[295.6,185.6],[294.2,186.0],[292.8,186.6],[291.5,187.3],[290.2,188.1],[289.1,189.0],[288.0,190.0],[287.0,191.1],[286.1,192.2],[285.3,193.5],[284.6,194.8],[284.0,196.2],[283.6,197.6],[283.3,199.0],[283.1,200.5],[283.0,202.0],[283.1,203.5],[283.3,205.0],[283.6,206.4],[284.0,207.8],[284.6,209.2],[285.3,210.5],[286.1,211.8],[287.0,212.9],[288.0,214.0],[289.1,215.0],[290.2,215.9],[291.5,216.7],[292.8,217.4],[294.2,218.0],[295.6,218.4],[297.0,218.7],[298.5,218.9],[300.0,219.0],[301.5,218.9],[303.0,218.7],[304.4,218.4],[305.8,218.0],[307.2,217.4],[308.5,216.7],[309.8,215.9],[310.9,215.0],[312.0,214.0],[313.0,212.9],[313.9,211.8],[314.7,210.5],[315.4,209.2],[316.0,207.8],[316.4,206.4],[316.7,205.0],[316.9,203.5],[317.0,202.0]],"close":true,"c":"force3","w":2.2,"parte":"s"},{"t":"text","p":[300,207.5],"s":"c","c":"force3","size":16,"parte":"s"},{"t":"text","p":[330,207],"s":"V","c":"force3","size":18,"parte":"s"},{"t":"text","p":[300,242],"s":"soluzione","c":"force3","size":15,"parte":"s"},{"t":"arrow","p":[148,150,226,60],"c":"muted","w":1.6,"dash":true,"parte":"x"}]}
---
$$(a\lor b)\land(\lnot a\lor c)\land(\lnot b\lor c)\land(\lnot a\lor\lnot c)\qquad\parte{v}{a=\text{V}}\;\Rightarrow\;\parte{x}{c\land\lnot c}\qquad\parte{f}{a=\text{F}}\;\Rightarrow\;\parte{s}{b=c=\text{V}}$$

[v] $a$ : primo tentativo, $a$ vera: restano $c$, $\lnot c$ e $\lnot b\lor c$
[x] $c\land\lnot c$ : due clausole unitarie in contrasto: si torna indietro
[f] $\lnot a$ : secondo tentativo, $a$ falsa: la prima clausola si riduce a $b$
[s] $b=c$ : $b$ è obbligata, poi lo è $c$: soluzione trovata
:::

Delle otto assegnazioni se ne è guardata una intera, e quattro sono state scartate con una mossa. Il risparmio cresce con il numero di lettere, e dipende dalla formula. Nessuno conosce un metodo che sia rapido su **tutte**: è una delle grandi domande aperte dell'informatica.

Il verso contrario, dalla tavola alla formula, è altrettanto utile. Per ogni riga in cui l'uscita è vera si scrive la «e» dei letterali di quella riga, e si uniscono con «o»: è la **forma normale disgiuntiva**. Chi progetta un circuito parte di solito da lì: descrive in una tavola che cosa deve accadere, ne ricava la formula, e la semplifica per usare meno porte.

::: approfondimento Transizione di fase nella soddisfacibilità
Si prendono a caso clausole di tre letterali su $n$ lettere. Con poche clausole una soluzione si trova subito, perché i vincoli sono larghi. Con moltissime si scopre presto che è impossibile soddisfarli. Le formule che fanno faticare i programmi stanno in mezzo, attorno a $4{,}27$ clausole per lettera, dove la probabilità di avere una soluzione crolla da quasi uno a quasi zero. Il passaggio diventa più brusco al crescere di $n$, come il ghiaccio che fonde a una temperatura precisa, e i fisici della materia disordinata hanno contribuito a studiarlo con i loro metodi. Le formule che nascono dalla pratica sono diverse da quelle casuali: hanno una struttura, e i programmi moderni la sfruttano per risolverne di enormi, con milioni di clausole, in pochi minuti. Resta la garanzia mancante: una formula piccola e cattiva può bloccarli per anni.
:::

## Le dimostrazioni {#dimostrazione}

**Ogni tavola ha la sua formula.** Per una riga con uscita vera sia $m$ la «e» dei suoi letterali: $p$ dove $p$ è vera, $\lnot p$ dove è falsa. $m$ è vera in quella riga soltanto. La «o» di tutti questi $m$ è vera nelle righe volute e falsa nelle altre. Se nessuna riga è vera si prende $p\land\lnot p$. $\square$

**La semplificazione è corretta.** Sia $\ell$ vero. Una clausola che contiene $\ell$ è già soddisfatta, e toglierla lascia invariato il problema. Una clausola $\lnot\ell\lor D$ è vera se e solo se lo è $D$. Dunque la formula ha una soluzione con $\ell$ vero se e solo se ne ha una la formula ridotta. Provando $\ell$ e poi $\lnot\ell$ si esauriscono i casi, e a ogni passo le lettere calano: la ricerca termina e la risposta è esatta. $\square$

## Esempi svolti {#esempi}

::: esempio Formalizzazione di tre dichiarazioni
Le tre frasi del problema diventano $a\leftrightarrow(b\leftrightarrow c)$, $b\leftrightarrow(\lnot a\lor\lnot c)$, $c\leftrightarrow a$.

**La più semplice prima.** La terza dice che $a$ e $c$ hanno lo stesso valore.

**Caso $a$ e $c$ vere.** La prima chiede $b\leftrightarrow c$ vera, quindi $b$ vera. La seconda chiede $\lnot a\lor\lnot c$ vera, ed è falsa. Vicolo cieco.

**Caso $a$ e $c$ false.** La seconda dà $b$ vera. La prima chiede $b\leftrightarrow c$ falsa, e lo è. Soluzione unica: soltanto Bruno è un cavaliere.
:::

::: esempio Circuito di maggioranza
Tre sensori controllano una valvola, e si agisce quando almeno due sono d'accordo. Quale formula realizza il circuito?

**La tavola.** L'uscita è vera in quattro righe su otto: tre con due sensori accesi, una con tutti e tre.

**La forma disgiuntiva.** $(a\land b\land\lnot c)\lor(a\land\lnot b\land c)$ $\lor\,(\lnot a\land b\land c)\lor(a\land b\land c)$.

**La semplificazione.** Ogni coppia accesa basta: $(a\land b)\lor(a\land c)\lor(b\land c)$. Cinque operazioni al posto di quattordici, e un sensore guasto da solo lascia l'uscita com'era.
:::

::: esempio Orario di esami come problema di vincoli
Matematica e fisica hanno studenti in comune, e così fisica e informatica, matematica e informatica. Bastano due giornate?

**Le lettere.** $m,f,i$: vera se l'esame è il primo giorno, falsa se è il secondo.

**I vincoli.** Giorni diversi per ogni coppia: $(m\lor f)\land(\lnot m\lor\lnot f)$, e lo stesso per le altre due.

**La ricerca.** Con $m$ vera: $f$ falsa, $i$ falsa, e la coppia $f,i$ fallisce. Con $m$ falsa, lo stesso a valori scambiati. La formula è insoddisfacibile: servono tre giorni.
:::

Il programma contiene il metodo per intero, in poche righe. Un letterale è un numero intero, con il segno meno per la negazione.

```python Un piccolo risolutore di vincoli
def risolvi(clausole, scelte=()):
    if [] in clausole:
        return None
    if not clausole:
        return scelte
    unitaria = next((c for c in clausole if len(c) == 1), None)
    k = (unitaria or clausole[0])[0]
    for l in [k] if unitaria else [k, -k]:
        resto = [[x for x in c if x != -l] for c in clausole if l not in c]
        s = risolvi(resto, scelte + (l,))
        if s is not None:
            return s
    return None

isola = [[1, 2, 3], [1, -2, -3], [-1, 2, -3], [-1, -2, 3],
         [-2, -1, -3], [2, 1], [2, 3], [-3, 1], [3, -1]]
print("isola:", sorted(risolvi(isola), key=abs))

def orario(esami, giorni, conflitti):
    x = lambda e, g: 1 + esami.index(e) * giorni + g
    c = [[x(e, g) for g in range(giorni)] for e in esami]
    c += [[-x(a, g), -x(b, g)] for a, b in conflitti for g in range(giorni)]
    s = risolvi(c)
    return s and {e: next(g + 1 for g in range(giorni) if x(e, g) in s) for e in esami}

for giorni in (2, 3):
    print(giorni, "giorni:", orario("MFIC", giorni, ["MF", "MI", "FI", "IC"]))
>>> uscita
isola: [-1, 2, -3]
2 giorni: None
3 giorni: {'M': 1, 'F': 2, 'I': 3, 'C': 1}
```

Il primo risultato conferma il ragionamento: le lettere $1$ e $3$, Ada e Carla, sono false. Il secondo aggiunge la chimica, in conflitto con la sola informatica: tre giorni bastano per quattro esami.

## Gli errori tipici {#errori}

::: errore Traduzione errata di una dichiarazione
Se Ada dice $F$, la formula è $a\leftrightarrow F$. Scrivere soltanto $a\to F$ usa metà della regola, quella dei cavalieri, e lascia liberi i furfanti di dire il vero.
:::

::: errore Vincolo implicito omesso
Chi scrive l'orario sa che ogni esame va fatto. La formula lo ignora finché manca la clausola «giorno 1 o giorno 2 o giorno 3», e la soluzione più comoda diventa non fissare alcun esame. Una macchina risolve ciò che è scritto.
:::

::: errore Insoddisfacibilità confusa con falsità
Una formula può essere falsa con i valori di oggi e vera con altri. Insoddisfacibile significa falsa con **tutti** i valori, ed è un'informazione molto più forte: la negazione è una tautologia.
:::

## Esercizi {#esercizi}

::: esercizio Deduzione su due abitanti [base]
Ada dice: «Io sono un furfante oppure Bruno è un cavaliere». Che cosa sono?
>>> soluzione
**La formula.** $a\leftrightarrow(\lnot a\lor b)$.
---
**Caso $a$ falsa.** $\lnot a\lor b$ è vera, e dovrebbe essere falsa. Impossibile.
---
**Caso $a$ vera.** Serve $\lnot a\lor b$ vera, quindi $b$ vera. Sono entrambi cavalieri.
:::

::: esercizio Forma normale congiuntiva [base]
Porta in forma normale congiuntiva: $p\to(q\land r)$; $(p\lor q)\to r$.
>>> soluzione
**La prima.** $\lnot p\lor(q\land r)\equiv(\lnot p\lor q)\land(\lnot p\lor r)$.
---
**La seconda.** $\lnot(p\lor q)\lor r\equiv(\lnot p\land\lnot q)\lor r\equiv(\lnot p\lor r)\land(\lnot q\lor r)$.
:::

::: esercizio Ricerca manuale di un'assegnazione [medio]
Trova una soluzione di $(p\lor q)\land(\lnot p\lor r)\land(\lnot q\lor\lnot r)\land(p\lor\lnot r)$, partendo da $p$ vera. Poi di' se esistono soluzioni con $p$ falsa.
>>> soluzione
**Con $p$ vera.** Restano $r$ e $\lnot q\lor\lnot r$. La clausola unitaria obbliga $r$ vera, poi $q$ falsa. Soluzione: $p,r$ vere, $q$ falsa.
---
**Con $p$ falsa.** Restano $q$, $\lnot q\lor\lnot r$, $\lnot r$: $q$ vera e $r$ falsa, tutto soddisfatto. Una seconda soluzione esiste.
:::

::: esercizio Interruttori e disgiunzione esclusiva [medio]
Una luce ha due interruttori: premendone uno qualsiasi cambia stato. È spenta quando entrambi sono in basso. Scrivi la tavola con $a,b$ vere per «in alto», la forma disgiuntiva, e il connettivo corrispondente.
>>> soluzione
**La tavola.** In basso entrambi: spenta. Uno solo in alto: accesa. Tutti e due in alto: spenta, perché la seconda pressione cambia ancora stato.
---
**La formula.** $(a\land\lnot b)\lor(\lnot a\land b)$.
---
**Il connettivo.** $a\oplus b$. Con tre interruttori la stessa idea dà $a\oplus b\oplus c$.
:::

::: esercizio Sudoku come formula proposizionale [avanzato]
Una griglia $2\times2$ va riempita con $1$ e $2$ in modo che righe e colonne abbiano numeri diversi. In alto a sinistra c'è $1$. Scrivi il problema come clausole, risolvilo, e conta lettere e clausole di un sudoku $9\times9$ usando una lettera per ogni terna riga, colonna, numero.
>>> soluzione
**Le lettere.** Con due soli numeri ne basta una per casella: $a,b$ sopra, $c,d$ sotto, vera se c'è $1$.
---
**I vincoli.** Caselle vicine diverse: $(a\lor b)\land(\lnot a\lor\lnot b)$, e così per $a,c$; $b,d$; $c,d$. In più la clausola $a$.
---
**La soluzione.** $a$ vera obbliga $b$ e $c$ false, che obbligano $d$ vera: $1,2$ sopra e $2,1$ sotto.
---
**Il sudoku.** $9^3=729$ lettere. Ogni casella ha almeno un numero: $81$ clausole. In ognuna delle $27$ zone, per ogni numero, di due caselle al più una lo contiene: $27\cdot 9\cdot 36=8748$ clausole. Un risolutore ne viene a capo in un istante.
:::

## Hai capito? {#domande}

::: domanda Propagazione unitaria
Durante una ricerca restano le clausole $\lnot q$, $p\lor q$, $\lnot p\lor r$. Che cosa se ne ricava senza tentativi?
(x) $q$ falsa, $p$ vera, $r$ vera. | Ogni semplificazione produce una nuova clausola unitaria.
( ) Soltanto $q$ falsa. | Tolta $q$ dalla seconda resta $p$, che è unitaria.
( ) Che la formula è insoddisfacibile. | Nessuna clausola si svuota.
:::

::: domanda Conclusione da una dichiarazione falsa
Un abitante afferma $F$, e si sa che $F$ è falsa. Che cosa si conclude?
( ) Niente, potrebbe essersi sbagliato. | Sull'isola un cavaliere dice sempre il vero.
( ) È un cavaliere. | Un cavaliere afferma soltanto frasi vere.
(x) È un furfante. | $a\leftrightarrow F$ con $F$ falsa dà $a$ falsa.
:::

::: domanda Difficoltà effettiva e numero di variabili
Per una formula con $300$ lettere un risolutore risponde in un secondo «insoddisfacibile». È credibile?
( ) No, dovrebbe provare $2^{300}$ righe. | Una mossa può scartarne una quantità enorme.
(x) Sì, se i vicoli ciechi arrivano presto. | L'albero visitato può essere piccolissimo.
( ) Sì, perché l'algoritmo è rapido su ogni formula. | Un metodo rapido su tutte è sconosciuto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un problema di vincoli è una formula, e una soluzione è un'assegnazione che la rende vera.
- Clausole unite da «e»: ogni clausola è un vincolo separato.
- Clausole unitarie e semplificazioni evitano di provare tutte le $2^n$ righe, quando va bene.
- Da ogni tavola si ricava una formula, e da questa un circuito.
:::

**Prima di questa lezione**: [Connettivi e quantificatori](unit:logica-2), [Tecniche di dimostrazione](unit:logica-3).

**Dopo questa lezione**: [Insiemi e operazioni](unit:insiemi-e-relazioni-1), [Cammini minimi, reti, PageRank](unit:grafi-e-alberi-4).

**Per approfondire**: R. Smullyan, *Qual è il titolo di questo libro?*; D. Knuth, *The Art of Computer Programming*, volume 4B, sulla soddisfacibilità.

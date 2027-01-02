---
unit: grammatiche-e-analizzatori-2
titolo: Ambiguità delle grammatiche
sottotitolo: Quando la stessa parola ha due letture, e come si scrivono regole che ne lasciano una sola
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ambiguità di un'espressione aritmetica
«Ho visto un uomo con il binocolo»: chi lo teneva in mano, io o lui? La frase è una, le letture sono due. A un calcolatore succede lo stesso con `8-4-2`: può valere $2$, oppure $6$, a seconda di quale sottrazione si raggruppa per prima. Fra persone il dubbio si scioglie con il buon senso. Un programma ha bisogno di una regola scritta **dentro** la grammatica. Come si riconosce una grammatica che ammette due letture, e come si corregge?
:::

Nella [lezione precedente](unit:grammatiche-e-analizzatori-1) una grammatica decideva **quali** parole sono ben formate. Ora ci interessa **come** sono fatte: il significato si calcola sull'albero.

## L'idea in parole {#idea}

::: idea Un mobile da montare
Due scatole contengono gli stessi pezzi nello stesso ordine: due assi, quattro viti, uno sportello. Se il foglio dice soltanto l'elenco, due persone possono montare mobili diversi. Serve il disegno, che mostra quali pezzi stanno insieme e quali si aggiungono dopo. La parola è l'elenco dei pezzi, l'**albero** è il disegno. Una grammatica **ambigua** consegna due disegni per la stessa scatola.
:::

L'analogia ha due limiti.

- Un mobile montato male si vede. Un albero diverso può dare lo **stesso** risultato, come in $1+2+3$: la grammatica resta ambigua, e il difetto si nasconde.
- Per il mobile basta disegnare meglio. Per certi linguaggi **ogni** grammatica possibile è ambigua: il doppio disegno è nella natura delle parole.

## L'esperimento guidato {#esperimento}

::: previsione Numero di alberi di una somma
Con le regole $E\to E+E\mid E-E\mid n$, quanti alberi diversi ha un'espressione con **quattro** operazioni, come `8-4-2+1-3`?
( ) Due.
( ) Quattro, uno per operazione.
(x) Quattordici.
( ) Ventiquattro, tutti gli ordini delle operazioni.
>>> esito
In cima all'albero sta una delle quattro operazioni, l'ultima da eseguire. Le altre si dividono a sinistra e a destra, e si ricomincia: $1\cdot5+1\cdot2+2\cdot1+5\cdot1=14$. Gli ordini sono $24$, e molti danno lo stesso albero: fare prima l'operazione a sinistra o quella a destra è indifferente quando i due pezzi sono separati.
:::

::: laboratorio grammatiche
{"vista":"alberi","scelte":[{"nome":"somma e prodotto","regole":["E -> E + E | E · E | 1 | 2 | 3"],"parola":"1+2·3","valori":true},{"nome":"due sottrazioni","regole":["E -> E - E | 8 | 4 | 2"],"parola":"8-4-2","valori":true},{"nome":"regole a piani","regole":["E -> E + T | E - T | T","T -> T · F | F","F -> ( E ) | 1 | 2 | 3"],"parola":"1+2·3-2","valori":true},{"nome":"parentesi in pari","regole":["S -> S S | ( S ) | ( )"],"parola":"()()()","valori":false}]}
---
Nei primi due esempi scorri gli alberi e guarda il valore. Poi scegli le regole a piani e prova parole tue, anche con le parentesi: quanti alberi trovi?
:::

Con le regole a piani c'è sempre un albero solo, e il valore è quello che ci si aspetta. La grammatica è più lunga, e genera **le stesse parole**.

## Il formalismo {#formalismo}

::: definizione Ambiguità
Una grammatica è **ambigua** se almeno una parola del suo linguaggio ha due alberi di derivazione diversi.
:::

Contare gli alberi è più pratico se si fissa un ordine. Una derivazione è **sinistra** se a ogni passo sviluppa la variabile più a sinistra.

::: legge Alberi e derivazioni sinistre
Gli alberi di una parola e le sue derivazioni sinistre si corrispondono uno a uno. Quindi una grammatica è ambigua se e solo se una parola ha due derivazioni sinistre.
:::

::: lettura Gli stessi pezzi, montati in due modi
{"w":456,"h":218,"items":[{"t":"line","p":[98.4,37.6,79.6,60.4],"c":"force2","w":1.8,"parte":"s"},{"t":"line","p":[60.4,83.6,41.6,106.4],"c":"muted","w":1.8},{"t":"line","p":[32.0,133.0,32.0,149.0],"c":"muted","w":1.8},{"t":"circle","p":[32.0,164,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[32.0,169.6],"s":"8","c":"ax","size":16},{"t":"circle","p":[32.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[32.0,123.6],"s":"E","c":"ax","size":16},{"t":"line","p":[70.0,87.0,70.0,103.0],"c":"muted","w":1.8},{"t":"circle","p":[70.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[70.0,123.6],"s":"−","c":"ax","size":16},{"t":"line","p":[79.6,83.6,98.4,106.4],"c":"muted","w":1.8},{"t":"line","p":[108.0,133.0,108.0,149.0],"c":"muted","w":1.8},{"t":"circle","p":[108.0,164,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[108.0,169.6],"s":"4","c":"ax","size":16},{"t":"circle","p":[108.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[108.0,123.6],"s":"E","c":"ax","size":16},{"t":"circle","p":[70.0,72,14],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"s"},{"t":"text","p":[70.0,77.6],"s":"E","c":"force2","size":16,"parte":"s"},{"t":"line","p":[117.6,37.6,136.4,60.4],"c":"muted","w":1.8},{"t":"circle","p":[146.0,72,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[146.0,77.6],"s":"−","c":"ax","size":16},{"t":"line","p":[120.8,33.8,171.2,64.2],"c":"muted","w":1.8},{"t":"line","p":[184.0,87.0,184.0,103.0],"c":"muted","w":1.8},{"t":"circle","p":[184.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[184.0,123.6],"s":"2","c":"ax","size":16},{"t":"circle","p":[184.0,72,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[184.0,77.6],"s":"E","c":"ax","size":16},{"t":"circle","p":[108.0,26,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[108.0,31.6],"s":"E","c":"ax","size":16},{"t":"line","p":[335.2,33.8,284.8,64.2],"c":"muted","w":1.8},{"t":"line","p":[272.0,87.0,272.0,103.0],"c":"muted","w":1.8},{"t":"circle","p":[272.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[272.0,123.6],"s":"8","c":"ax","size":16},{"t":"circle","p":[272.0,72,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[272.0,77.6],"s":"E","c":"ax","size":16},{"t":"line","p":[338.4,37.6,319.6,60.4],"c":"muted","w":1.8},{"t":"circle","p":[310.0,72,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[310.0,77.6],"s":"−","c":"ax","size":16},{"t":"line","p":[357.6,37.6,376.4,60.4],"c":"force3","w":1.8,"parte":"d"},{"t":"line","p":[376.4,83.6,357.6,106.4],"c":"muted","w":1.8},{"t":"line","p":[348.0,133.0,348.0,149.0],"c":"muted","w":1.8},{"t":"circle","p":[348.0,164,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[348.0,169.6],"s":"4","c":"ax","size":16},{"t":"circle","p":[348.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[348.0,123.6],"s":"E","c":"ax","size":16},{"t":"line","p":[386.0,87.0,386.0,103.0],"c":"muted","w":1.8},{"t":"circle","p":[386.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[386.0,123.6],"s":"−","c":"ax","size":16},{"t":"line","p":[395.6,83.6,414.4,106.4],"c":"muted","w":1.8},{"t":"line","p":[424.0,133.0,424.0,149.0],"c":"muted","w":1.8},{"t":"circle","p":[424.0,164,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[424.0,169.6],"s":"2","c":"ax","size":16},{"t":"circle","p":[424.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[424.0,123.6],"s":"E","c":"ax","size":16},{"t":"circle","p":[386.0,72,14],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"d"},{"t":"text","p":[386.0,77.6],"s":"E","c":"force3","size":16,"parte":"d"},{"t":"circle","p":[348.0,26,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[348.0,31.6],"s":"E","c":"ax","size":16},{"t":"text","p":[60,206],"s":"(8 − 4) − 2","c":"force2","size":17,"parte":"s"},{"t":"text","p":[396,206],"s":"8 − (4 − 2)","c":"force3","size":17,"parte":"d"}]}
---
$$\parte{s}{(8-4)-2=2}\qquad\text{oppure}\qquad\parte{d}{8-(4-2)=6}$$

[s] $(8-4)-2$ : l'operazione in basso si fa per prima: qui è quella a sinistra
[d] $8-(4-2)$ : qui in basso c'è quella a destra, e il risultato cambia
:::

Per togliere l'ambiguità delle espressioni si decide prima che cosa si vuole. Due regole di lettura, note dalle elementari:

- **precedenza**: il prodotto lega più della somma, quindi sta più in basso nell'albero;
- **associatività**: fra operazioni della stessa forza si raggruppa da sinistra.

::: metodo Stratificazione delle regole
1. Una variabile per ogni livello di forza: $E$ per le somme, $T$ per i prodotti, $F$ per i pezzi indivisibili.
2. Ogni livello si costruisce con pezzi del livello più forte: $E\to E+T\mid E-T\mid T$, $T\to T\cdot F\mid F$.
3. La variabile che richiama sé stessa sta **a sinistra** dell'operazione, e così si raggruppa da sinistra. A destra si metterebbe per la potenza.
4. Le parentesi riportano al livello più debole: $F\to(E)\mid n$.
:::

Può andare peggio. Il linguaggio $\{a^ib^jc^k: i=j\text{ oppure }j=k\}$ è **ambiguo per natura**: ogni grammatica che lo genera dà due alberi a certe parole $a^nb^nc^n$. E nessun programma sa dire, davanti a una grammatica qualunque, se è ambigua: lo dimostreremo con le [riduzioni](unit:indecidibilita-e-riduzioni-3).

::: approfondimento Ambiguità del ramo altrimenti
Nel $1960$ il rapporto su ALGOL permetteva di scrivere: se piove, se fa freddo, prendi il cappotto, altrimenti esci in maglietta. A quale «se» appartiene l'«altrimenti»? Con il primo, chi esce con la pioggia e il caldo non riceve istruzioni; con il secondo le riceve. La grammatica dava due alberi, e se ne accorsero dopo la pubblicazione. Il C scelse una regola a voce: l'«altrimenti» va con il «se» più vicino. Python la rese visibile con i rientri, altri linguaggi con una parola che chiude. È lo stesso difetto di `8-4-2`, e costa ancora errori: chi legge si fida dell'impaginazione, il compilatore dell'albero.
:::

## Le dimostrazioni {#dimostrazione}

**Alberi e derivazioni sinistre.** Dato un albero, la derivazione sinistra è obbligata: la variabile da sviluppare è fissata, e la regola da usare si legge sotto di lei. Viceversa una derivazione sinistra costruisce un albero, aggiungendo a ogni passo i figli alla variabile sviluppata. Due alberi diversi differiscono per la prima volta, nell'ordine di lettura, sotto una certa variabile: lì le due derivazioni usano regole diverse, quindi sono diverse. $\square$

::: legge Unicità dell'albero di derivazione
La grammatica $E\to E+T\mid T$, $T\to T\cdot F\mid F$, $F\to(E)\mid n$ dà a ogni parola al più un albero.
:::

**Dimostrazione.** Per induzione sulla lunghezza. Sia $w$ ricavata da $E$, e guardiamo i $+$ **fuori da ogni parentesi**. Una $T$ non ne produce, perché nelle sue regole il $+$ può nascere soltanto dentro $(E)$. Se $w$ ne ha, la prima regola è $E+T$, e il $+$ mostrato è l'**ultimo** fra quelli esterni, perché a destra c'è una $T$: la divisione è obbligata, e i due pezzi, più corti, hanno un albero solo. Se manca, la prima regola è $E\to T$. Lo stesso ragionamento vale per $T$ e i prodotti. Infine $F$ si decide dal primo simbolo: una parentesi o un numero. $\square$

## Esempi svolti {#esempi}

::: esempio Analisi con una grammatica stratificata
**La prima scelta.** Fuori dalle parentesi c'è un $+$: si parte da $E\Rightarrow E+T$.

**A sinistra.** $E\Rightarrow T\Rightarrow T\cdot F\Rightarrow F\cdot F\Rightarrow2\cdot3$, che vale $6$.

**A destra.** $T\Rightarrow T\cdot F\Rightarrow^*4\cdot5$, che vale $20$.

**In cima.** $6+20=26$. Leggere $2\cdot(3+4)\cdot5=70$ chiederebbe una $T$ con un $+$ scoperto dentro: impossibile senza parentesi.
:::

::: esempio Associatività a destra della potenza
Per convenzione $2^{3^2}=2^9=512$, mentre $(2^3)^2=64$. Come si scrive la regola?

**Un piano in più.** La potenza lega più del prodotto: $T\to T\cdot P\mid P$ e $P\to F\uparrow P\mid F$.

**Il verso.** La $P$ che si richiama sta **a destra**: in $2\uparrow3\uparrow2$ la prima $F$ è $2$, e tutto il resto, $3\uparrow2$, finisce nella $P$ sotto. Si calcola prima $3^2$.
:::

Il programma conta gli alberi di un'espressione senza costruirli, e raccoglie tutti i valori possibili di `8-4-2+1-3`.

```python Quanti valori può avere
from functools import cache

pezzi = [8, "-", 4, "-", 2, "+", 1, "-", 3]
conti = {"+": lambda a, b: a + b, "-": lambda a, b: a - b, "*": lambda a, b: a * b}

@cache
def letture(i, j):
    """Quanti alberi e quali valori ha il tratto da i a j."""
    if i == j:
        return 1, frozenset([pezzi[i]])
    quanti, valori = 0, set()
    for k in range(i + 1, j, 2):
        (n, A), (m, B) = letture(i, k - 1), letture(k + 1, j)
        quanti += n * m
        valori |= {conti[pezzi[k]](a, b) for a in A for b in B}
    return quanti, frozenset(valori)

quanti, valori = letture(0, len(pezzi) - 1)
print(quanti, "alberi, valori", sorted(valori))
print("da sinistra:", 8 - 4 - 2 + 1 - 3)
for n in range(1, 11):
    pezzi = [1, "+"] * n + [1]
    letture.cache_clear()
    print(letture(0, 2 * n)[0], end=" ")
>>> uscita
14 alberi, valori [-2, 0, 2, 4, 8, 10]
da sinistra: 0
1 2 5 14 42 132 429 1430 4862 16796
```

Quattordici alberi, e sei valori diversi per la stessa scritta. L'ultima riga conta gli alberi al crescere delle operazioni: sono di nuovo i numeri di Catalan, che crescono quasi come $4^n$.

## Gli errori tipici {#errori}

::: errore Derivazioni diverse con lo stesso albero
$E\Rightarrow E+E\Rightarrow1+E\Rightarrow1+2$ e $E\Rightarrow E+E\Rightarrow E+2\Rightarrow1+2$ sono due derivazioni dello **stesso** albero. Servono due alberi, o due derivazioni entrambe sinistre.
:::

::: errore Assenza di ambiguità dedotta da un esempio
La parola `1+2` ha un albero anche nella grammatica ambigua. Per dire che una grammatica è ambigua basta una parola; per dire che non lo è serve un ragionamento su tutte.
:::

::: errore Parentesi imposte a chi scrive
Chiedere a chi scrive di mettere sempre le parentesi cambia il **linguaggio**: `1+2+3` diventerebbe un errore. Le regole a piani lasciano le parole come sono e tolgono gli alberi di troppo.
:::

## Esercizi {#esercizi}

::: esercizio Grammatica ambigua per un linguaggio semplice [base]
Dimostra che $S\to aS\mid Sa\mid a$ è ambigua, e scrivi una grammatica non ambigua per lo stesso linguaggio.
>>> soluzione
**Due alberi.** La parola $aa$ nasce da $S\Rightarrow aS\Rightarrow aa$ e da $S\Rightarrow Sa\Rightarrow aa$: regole diverse in cima, alberi diversi.
---
**La correzione.** Il linguaggio è $a^n$ con $n\ge1$: basta $S\to aS\mid a$.
:::

::: esercizio Numero di alberi con cinque addendi [base]
Nella grammatica $E\to E+E\mid n$ quanti alberi ha una somma di quattro numeri? Elenca i raggruppamenti.
>>> soluzione
**In cima il primo $+$.** A destra restano tre numeri, con $2$ alberi.
---
**Gli altri casi.** Con il secondo in cima: $1\cdot1$. Con il terzo: $2$. In tutto $5$.
---
**L'elenco.** $a+(b+(c+d))$, $a+((b+c)+d)$, $(a+b)+(c+d)$, $(a+(b+c))+d$, $((a+b)+c)+d$.
:::

::: esercizio Grammatica non ambigua per formule logiche [medio]
Scrivi una grammatica non ambigua per formule con lettera $p$, negazione $\lnot$, congiunzione $\land$, disgiunzione $\lor$ e parentesi, dove $\lnot$ lega più di $\land$ e $\land$ più di $\lor$. Come si legge $\lnot p\lor p\land p$?
>>> soluzione
**I piani.** $D\to D\lor C\mid C$, $C\to C\land N\mid N$, $N\to\lnot N\mid(D)\mid p$.
---
**La lettura.** Fuori dalle parentesi c'è un $\lor$: è l'operazione in cima. A sinistra $\lnot p$, a destra $p\land p$: $(\lnot p)\lor(p\land p)$.
:::

::: esercizio Effetto della ricorsione a destra [medio]
Con $E\to T-E\mid T$ e $T\to n$, quanto vale `9-4-3-1`? E con $E\to E-T\mid T$?
>>> soluzione
**Da destra.** $9-(4-(3-1))=9-(4-2)=7$.
---
**Da sinistra.** $((9-4)-3)-1=1$. Le due grammatiche hanno le stesse parole e nessuna è ambigua: danno però un albero solo **diverso**. Togliere l'ambiguità vuol dire anche scegliere quale lettura tenere.
:::

::: esercizio Alberi infiniti per una stessa parola [avanzato]
Dimostra che $S\to SS\mid(S)\mid\varepsilon$ dà **infiniti** alberi alla parola `()`, e che $S\to(S)S\mid\varepsilon$ ne dà uno solo a ogni parola.
>>> soluzione
**Infiniti.** Da $S\Rightarrow SS$ una delle due $S$ può sparire con $\varepsilon$. Lo si fa quante volte si vuole, e l'albero cresce mentre la parola resta `()`.
---
**Uno solo.** Se la parola è vuota, l'unica regola possibile è $\varepsilon$, perché l'altra produce parentesi. Se è piena, la regola è $(S)S$, e la chiusa mostrata deve essere quella che riporta il conto a zero per la **prima** volta: dentro $(x)$ la $x$ è in pari, quindi il conto lì dentro resta almeno a uno.
---
**La conclusione.** La divisione $w=(x)y$ è obbligata, e $x$ e $y$ sono più corte: per induzione hanno un albero solo. $\square$
:::

## Hai capito? {#domande}

::: domanda Criterio di ambiguità
Che cosa basta mostrare per dire che una grammatica è ambigua?
( ) Che una parola ha due derivazioni. | Possono cambiare soltanto l'ordine delle sostituzioni, con lo stesso albero.
( ) Che due parole diverse hanno lo stesso albero. | È impossibile: le foglie dell'albero sono la parola.
(x) Una parola con due alberi diversi. | È la definizione: ne basta una.
:::

::: domanda Precedenza e profondità nell'albero
Nell'albero di $1+2\cdot3$ letto nel modo abituale, dove sta il prodotto?
( ) In cima, perché è l'operazione più forte. | Più forte vuol dire che lega i suoi pezzi per prima, quindi sta in basso.
( ) Sullo stesso piano della somma. | Allora servirebbe un'altra regola per decidere chi viene prima.
(x) Sotto la somma, perché si calcola prima. | I valori salgono dalle foglie: chi sta in basso è pronto prima.
:::

::: domanda Ricorsione a sinistra e sottrazione
Per la sottrazione si usa $E\to E-T\mid T$. Che cosa cambierebbe con $E\to T-E\mid T$?
( ) Nulla, perché entrambe hanno un albero solo. | L'albero è uno, e ha un'altra forma.
( ) Il linguaggio: alcune espressioni sparirebbero. | Le parole generate sono le stesse.
(x) Il significato: `8-4-2` varrebbe $6$. | Si raggrupperebbe da destra, $8-(4-2)$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il significato si calcola sull'albero: due alberi possono voler dire due significati.
- Una grammatica è ambigua se una parola ha due alberi, cioè due derivazioni sinistre.
- Con un livello per ogni forza e la ricorsione dal lato giusto, precedenza e associatività entrano nelle regole.
- Certi linguaggi sono ambigui per natura, e nessun programma riconosce l'ambiguità in generale.
:::

**Prima di questa lezione**: [Grammatiche libere dal contesto](unit:grammatiche-e-analizzatori-1), [Strutture e linguaggi ricorsivi](unit:ricorsione-4).

**Dopo questa lezione**: [Analizzatori per grammatiche LL(1)](unit:grammatiche-e-analizzatori-3).

**Per approfondire**: A. V. Aho, M. S. Lam, R. Sethi, J. D. Ullman, *Compilers: Principles, Techniques, and Tools*, capitolo 4.

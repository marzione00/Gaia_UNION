---
unit: logica-2
titolo: Connettivi e quantificatori
sottotitolo: Le parole «e», «o», «se», «per ogni», «esiste», con un significato solo per ciascuna
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Formalizzazione di un regolamento
Il regolamento dice: «Il cancello si apre se il badge è valido e non è notte o c'è il custode». È notte, il custode è al suo posto, il tuo badge è scaduto. Il cancello si apre?
:::

Dipende da dove si mettono le parentesi, e il regolamento le tace. Con (badge **e** giorno) **o** custode il cancello si apre. Con badge **e** (giorno **o** custode) resta chiuso. Una persona risolve l'ambiguità con il buon senso; un programma apre o chiude secondo ciò che è scritto. Serve una lingua in cui ogni frase abbia un solo significato, e in cui due frasi si possano confrontare con un calcolo.

## L'idea in parole {#idea}

::: idea Frasi come macchine a due valori
Una frase composta è una macchina: riceve il valore delle parti, vero o falso, e restituisce il suo. Per conoscerla del tutto basta elencare ciò che fa in ogni caso, e i casi sono pochi. Quando la frase parla di molti oggetti insieme servono altre due parole, «per ogni» ed «esiste», e l'ordine in cui compaiono cambia il significato.
:::

Un condominio ha cento porte. «Per ogni porta c'è una chiave che la apre» descrive un mazzo di cento chiavi. «C'è una chiave che apre ogni porta» descrive il passe-partout. Le parole sono le stesse, l'ordine è scambiato, e la seconda situazione vale molto di più.

L'analogia ha due limiti.

- Nella lingua di tutti i giorni «c'è una chiave per ogni porta» può indicare l'una o l'altra cosa, e il tono fa capire quale. In logica conta soltanto l'ordine scritto.
- Un condominio ha un numero finito di porte, e la frase si controlla provandole. Sui numeri interi il controllo è infinito, e la stessa frase va dimostrata.

## L'esperimento guidato {#esperimento}

::: previsione Negazione di un'affermazione universale
Il professore dice: «Tutti gli studenti hanno superato l'esame». Quale frase è vera esattamente quando la sua è falsa?
( ) Nessuno studente ha superato l'esame.
(x) Almeno uno studente non ha superato l'esame.
( ) Quasi tutti hanno superato l'esame.
( ) Alcuni studenti hanno superato l'esame.
>>> esito
Per smentire «tutti» basta un'eccezione. «Nessuno» è troppo: se metà classe passa, sono false tutte e due le frasi. Negare significa descrivere tutti i mondi in cui la frase cade, compresi quelli a metà strada.
:::

::: laboratorio relazioni
{"vista":"quantificatori","scelte":[{"nome":"una chiave ciascuna","righe":["100","010","001"],"x":["porta 1","porta 2","porta 3"],"y":["chiave a","chiave b","chiave c"]},{"nome":"il passe-partout","righe":["110","011","010"],"x":["porta 1","porta 2","porta 3"],"y":["chiave a","chiave b","chiave c"]},{"nome":"una porta chiusa","righe":["110","000","011"],"x":["porta 1","porta 2","porta 3"],"y":["chiave a","chiave b","chiave c"]}]}
---
Una casella accesa vuol dire: quella chiave apre quella porta. Parti dal primo esempio e spegni o accendi caselle. Riesci a rendere vera $\exists y\,\forall x$ e falsa $\forall x\,\exists y$? E il contrario?
:::

Il contrario si trova subito, con una chiave diversa per ogni porta. La prima richiesta è impossibile: un passe-partout apre ogni porta, quindi ogni porta ha almeno una chiave. Da $\exists y\,\forall x$ segue $\forall x\,\exists y$, e il viaggio di ritorno è chiuso. Nella tabella la differenza si vede a occhio: nel primo caso c'è una **colonna** piena, nel secondo ogni **riga** ha almeno una casella accesa.

## Il formalismo {#formalismo}

I connettivi si definiscono con una tavola, una riga per ogni combinazione di valori.

| $p$ | $q$ | $\lnot p$ | $p\land q$ | $p\lor q$ | $p\oplus q$ | $p\to q$ | $p\leftrightarrow q$ |
|---|---|---|---|---|---|---|---|
| V | V | F | V | V | F | V | V |
| V | F | F | F | V | V | F | F |
| F | V | V | F | V | V | V | F |
| F | F | V | F | F | F | V | V |

Si leggono «non», «e», «o», «o l'uno o l'altro», «se… allora», «se e solo se». In $p\lor q$ possono valere tutte e due le parti; $p\oplus q$ lo esclude. L'implicazione è vera quando $p$ è falsa, qualunque sia $q$: una promessa condizionata resta mantenuta se la condizione manca. Per risparmiare parentesi si conviene che $\lnot$ leghi più di tutti, poi $\land$ e $\lor$, infine le frecce; fra $\land$ e $\lor$ le parentesi si scrivono sempre.

::: definizione Tautologia, contraddizione, equivalenza
Una formula vera in ogni riga è una **tautologia**, una falsa in ogni riga è una **contraddizione**. Due formule con la stessa colonna sono **equivalenti**, e si scrive $\varphi\equiv\psi$: in qualunque frase l'una può prendere il posto dell'altra.
:::

::: legge Equivalenze notevoli
$\lnot(p\land q)\equiv\lnot p\lor\lnot q$ e $\lnot(p\lor q)\equiv\lnot p\land\lnot q$ (leggi di De Morgan). $p\to q\equiv\lnot p\lor q$ e $\lnot(p\to q)\equiv p\land\lnot q$. $p\land(q\lor r)\equiv(p\land q)\lor(p\land r)$, e lo stesso scambiando $\land$ con $\lor$.
:::

Una frase come «$x$ è pari» diventa vera o falsa quando si dice chi è $x$. Si chiama **predicato**, e si scrive $P(x)$. Il quantificatore $\forall x\,P(x)$ afferma $P$ di ogni elemento, $\exists x\,P(x)$ di almeno uno.

::: legge Negazione dei quantificatori
$\lnot\,\forall x\,P(x)\equiv\exists x\,\lnot P(x)$ e $\lnot\,\exists x\,P(x)\equiv\forall x\,\lnot P(x)$. Con più quantificatori la negazione li attraversa uno alla volta, scambiandoli.
:::

::: lettura Righe e colonne
{"w":420,"h":208,"items":[{"t":"text","p":[122,20],"s":"∀x ∃y","c":"force","size":18,"parte":"r"},{"t":"text","p":[38,79],"s":"x₁","c":"muted","size":15},{"t":"text","p":[71,47],"s":"y₁","c":"muted","size":15},{"t":"poly","pts":[[54,56],[88,56],[88,90],[54,90]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[88,56],[122,56],[122,90],[88,90]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[122,56],[156,56],[156,90],[122,90]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[156,56],[190,56],[190,90],[156,90]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[38,113],"s":"x₂","c":"muted","size":15},{"t":"text","p":[105,47],"s":"y₂","c":"muted","size":15},{"t":"poly","pts":[[54,90],[88,90],[88,124],[54,124]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[88,90],[122,90],[122,124],[88,124]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[122,90],[156,90],[156,124],[122,124]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[156,90],[190,90],[190,124],[156,124]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[38,147],"s":"x₃","c":"muted","size":15},{"t":"text","p":[139,47],"s":"y₃","c":"muted","size":15},{"t":"poly","pts":[[54,124],[88,124],[88,158],[54,158]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[88,124],[122,124],[122,158],[88,158]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[122,124],[156,124],[156,158],[122,158]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[156,124],[190,124],[190,158],[156,158]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[38,181],"s":"x₄","c":"muted","size":15},{"t":"text","p":[173,47],"s":"y₄","c":"muted","size":15},{"t":"poly","pts":[[54,158],[88,158],[88,192],[54,192]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[88,158],[122,158],[122,192],[88,192]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[122,158],[156,158],[156,192],[122,192]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[156,158],[190,158],[190,192],[156,192]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[93,61,24,24],"c":"force","parte":"r"},{"t":"rect","p":[161,95,24,24],"c":"force","parte":"r"},{"t":"rect","p":[59,129,24,24],"c":"force","parte":"r"},{"t":"rect","p":[93,163,24,24],"c":"force","parte":"r"},{"t":"text","p":[326,20],"s":"∃y ∀x","c":"force2","size":18,"parte":"c"},{"t":"text","p":[242,79],"s":"x₁","c":"muted","size":15},{"t":"text","p":[275,47],"s":"y₁","c":"muted","size":15},{"t":"poly","pts":[[258,56],[292,56],[292,90],[258,90]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[292,56],[326,56],[326,90],[292,90]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[326,56],[360,56],[360,90],[326,90]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[360,56],[394,56],[394,90],[360,90]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[242,113],"s":"x₂","c":"muted","size":15},{"t":"text","p":[309,47],"s":"y₂","c":"muted","size":15},{"t":"poly","pts":[[258,90],[292,90],[292,124],[258,124]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[292,90],[326,90],[326,124],[292,124]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[326,90],[360,90],[360,124],[326,124]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[360,90],[394,90],[394,124],[360,124]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[242,147],"s":"x₃","c":"muted","size":15},{"t":"text","p":[343,47],"s":"y₃","c":"muted","size":15},{"t":"poly","pts":[[258,124],[292,124],[292,158],[258,158]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[292,124],[326,124],[326,158],[292,158]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[326,124],[360,124],[360,158],[326,158]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[360,124],[394,124],[394,158],[360,158]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[242,181],"s":"x₄","c":"muted","size":15},{"t":"text","p":[377,47],"s":"y₄","c":"muted","size":15},{"t":"poly","pts":[[258,158],[292,158],[292,192],[258,192]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[292,158],[326,158],[326,192],[292,192]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[326,158],[360,158],[360,192],[326,192]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[360,158],[394,158],[394,192],[360,192]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[331,61,24,24],"c":"force2","parte":"c"},{"t":"rect","p":[331,95,24,24],"c":"force2","parte":"c"},{"t":"rect","p":[331,129,24,24],"c":"force2","parte":"c"},{"t":"rect","p":[331,163,24,24],"c":"force2","parte":"c"},{"t":"poly","pts":[[323,53],[363,53],[363,195],[323,195]],"close":true,"c":"force2","w":2.6,"parte":"c"}]}
---
$$\parte{r}{\forall x\,\exists y}\;R(x,y)\qquad\qquad\parte{c}{\exists y\,\forall x}\;R(x,y)$$

[r] $\forall x\,\exists y$ : ogni riga ha una casella piena, anche in colonne diverse
[c] $\exists y\,\forall x$ : una stessa colonna è piena da cima a fondo
:::

Laboratorio e tavole hanno un costo che conviene conoscere. Con $n$ lettere le righe sono $2^n$: otto con tre lettere, più di un milione con venti. Le colonne possibili sono $2^{2^n}$, cioè sedici con due lettere. Tutte e sedici si costruiscono usando soltanto $\lnot$ e $\land$, perché $p\lor q\equiv\lnot(\lnot p\land\lnot q)$. Basta perfino un connettivo solo, $\lnot(p\land q)$, ed è il motivo per cui un intero processore si può costruire con un unico tipo di porta.

::: approfondimento Verità vacua
«Tutti i miei elicotteri sono rossi». Chi è privo di elicotteri dice la verità? In logica sì. La frase $\forall x\,\big(H(x)\to R(x)\big)$ si smentisce mostrando un elicottero di un altro colore, e mostrarlo è impossibile. Lo stesso vale per la gemella «tutti i miei elicotteri sono blu», e le due insieme vanno d'accordo: affermano soltanto che gli elicotteri sono zero. La convenzione sembra un cavillo e invece fa risparmiare eccezioni ovunque. Il programma che controlla se tutti gli elementi di un elenco sono positivi risponde di sì davanti all'elenco vuoto, e così l'elenco spezzato in due parti, una delle quali vuota, dà lo stesso risultato dell'elenco intero. Python fa proprio questo: `all([])` vale `True`, `any([])` vale `False`.
:::

## Le dimostrazioni {#dimostrazione}

**De Morgan, senza tavola.** $\lnot(p\land q)$ è vera quando è falso che valgano entrambe, cioè quando ne manca almeno una: $p$ è falsa oppure $q$ è falsa, $\lnot p\lor\lnot q$. Ogni passaggio vale nei due versi. $\square$

**La negazione dei quantificatori.** Su un insieme finito $\forall x\,P(x)$ è $P(a_1)\land P(a_2)\land\dots$, e la regola è De Morgan ripetuto. In generale, $\forall x\,P(x)$ è falsa quando qualche elemento fa fallire $P$, e questo è $\exists x\,\lnot P(x)$. $\square$

**Da $\exists y\,\forall x$ a $\forall x\,\exists y$.** Sia $y_0$ l'elemento che va bene per tutti. Dato un qualunque $x$, per lui si sceglie $y_0$: $R(x,y_0)$ vale. Quindi per ogni $x$ esiste un $y$. Il verso opposto cade sulla relazione $x=y$ fra due elementi distinti: ciascuno ha il suo, e nessuno va bene per entrambi. $\square$

## Esempi svolti {#esempi}

::: esempio Semplificazione di una condizione
In un programma si legge: `if not (età < 18 or not iscritto)`. Riscriverla senza la negazione esterna.

**I pezzi.** $p$: età sotto $18$; $q$: iscritto. La condizione è $\lnot(p\lor\lnot q)$.

**De Morgan.** $\lnot p\land\lnot\lnot q\equiv\lnot p\land q$.

**Il risultato.** `if età >= 18 and iscritto`: maggiorenne e iscritto. La stessa macchina, scritta in modo leggibile.
:::

::: esempio Negazione della definizione di limite
$a_n\to L$ significa $\forall\varepsilon>0\;\exists N\;\forall n>N\;\;|a_n-L|<\varepsilon$. Che cosa significa che $L$ è estraneo al limite?

**La negazione attraversa.** $\exists\varepsilon>0\;\forall N\;\exists n>N\;\;|a_n-L|\ge\varepsilon$.

**In parole.** C'è una tolleranza che la successione viola sempre di nuovo, per quanto lontano si vada.

**Un caso.** Per $(-1)^n$ e $L=1$: con $\varepsilon=1$ ogni $n$ dispari sta a distanza $2$, e di dispari ce ne sono oltre ogni $N$.
:::

::: esempio Ordine dei quantificatori sui naturali
Sui numeri naturali, $\forall x\,\exists y\;(y>x)$ e $\exists y\,\forall x\;(y>x)$ sono vere o false?

**La prima.** Vera: dato $x$ si prende $y=x+1$. Il testimone cambia con $x$.

**La seconda.** Falsa: chiede un numero più grande di tutti, compreso se stesso.

**Il segnale.** Quando $y$ si scrive con una formula in cui compare $x$, l'ordine giusto è $\forall x\,\exists y$.
:::

Il programma confronta coppie di formule su tutte le righe, poi legge due tabelle con `all` e `any`, i quantificatori di Python.

```python Equivalenze e quantificatori
from itertools import product

coppie = [
    ("not (p and q)", "not p or not q"),
    ("not (p or q)", "not p or not q"),
    ("p and (q or r)", "(p and q) or (p and r)"),
]
for f, g in coppie:
    diverse = [v for v in product([True, False], repeat=3)
               if eval(f, {}, dict(zip("pqr", v))) != eval(g, {}, dict(zip("pqr", v)))]
    print(f"{f:16} {g:24} {'equivalenti' if not diverse else f'righe diverse: {len(diverse)}'}")

for R in ([[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[1, 1, 0], [0, 1, 1], [0, 1, 0]]):
    print("per ogni x esiste y:", all(any(riga) for riga in R),
          "| esiste y per ogni x:", any(all(riga[y] for riga in R) for y in range(3)))
>>> uscita
not (p and q)    not p or not q           equivalenti
not (p or q)     not p or not q           righe diverse: 4
p and (q or r)   (p and q) or (p and r)   equivalenti
per ogni x esiste y: True | esiste y per ogni x: False
per ogni x esiste y: True | esiste y per ogni x: True
```

La seconda coppia è l'errore più comune: negando una «o» si dimentica di trasformarla in «e». Le righe contate sono otto perché c'è anche la lettera $r$.

## Gli errori tipici {#errori}

::: errore Negazione limitata al quantificatore
La negazione di «ogni libro ha un errore» è «c'è un libro senza errori». «Ogni libro è senza errori» è un'altra affermazione, molto più forte.
:::

::: errore Disgiunzione letta come esclusiva
«Sconto per chi ha meno di $18$ anni o è studente» vale anche per lo studente di sedici anni. L'alternativa che esclude ha un simbolo suo, $\oplus$, e va dichiarata.
:::

::: errore Scambio di quantificatori diversi
«Per ogni malattia esiste una cura» e «esiste una cura per ogni malattia» si distinguono a fatica nel parlato. Nella formula sono $\forall m\,\exists c$ e $\exists c\,\forall m$, e la seconda promette la medicina universale.
:::

## Esercizi {#esercizi}

::: esercizio Due interpretazioni di una frase ambigua [base]
Con $b$ badge valido, $n$ notte, $c$ custode, scrivi le due letture del regolamento e trova una riga in cui differiscono, diversa da quella del problema.
>>> soluzione
**Le letture.** $(b\land\lnot n)\lor c$ e $b\land(\lnot n\lor c)$.
---
**Quando differiscono.** Se $c$ è vera la prima è vera, la seconda vale $b$: differiscono con $b$ falsa. Se $c$ è falsa coincidono.
---
**La riga.** Di giorno, custode presente, badge scaduto: $b$ falsa, $n$ falsa, $c$ vera.
:::

::: esercizio Negazione di proposizioni composte [base]
Nega: «piove e fa freddo»; «se studio passo l'esame»; «c'è un volo ogni giorno della settimana»; «esiste un numero primo pari».
>>> soluzione
**Le prime due.** «È asciutto oppure fa caldo», cioè $\lnot p\lor\lnot q$. «Studio e non passo l'esame», cioè $p\land\lnot q$.
---
**Le altre.** «C'è un giorno senza voli». «Tutti i numeri primi sono dispari», che è falsa per colpa del $2$.
:::

::: esercizio Riconoscimento delle tautologie [medio]
Quali sono tautologie? $p\lor\lnot p$; $(p\to q)\lor(q\to p)$; $(p\to q)\to(q\to p)$; $\big((p\to q)\land p\big)\to q$.
>>> soluzione
**La prima e la quarta.** Tautologie: il terzo escluso e il *modus ponens* scritto in una formula sola.
---
**La seconda.** Tautologia, e sorprende. $p\to q$ è falsa solo con $p$ vera e $q$ falsa, e in quella riga $q\to p$ è vera. La freccia parla di valori di verità, e il legame fra i contenuti le è estraneo.
---
**La terza.** Falsa con $p$ falsa e $q$ vera: è il passaggio da una frase alla conversa.
:::

::: esercizio Traduzione con due quantificatori [medio]
Sia $A(x,y)$ «$x$ ammira $y$». Scrivi: «qualcuno è ammirato da tutti»; «ognuno ammira qualcuno»; «qualcuno non ammira nessuno». Poi nega la prima.
>>> soluzione
**Le prime due.** $\exists y\,\forall x\,A(x,y)$ e $\forall x\,\exists y\,A(x,y)$: colonna piena, righe mai vuote.
---
**La terza.** $\exists x\,\forall y\,\lnot A(x,y)$: una riga tutta vuota. È la negazione della seconda.
---
**La negazione della prima.** $\forall y\,\exists x\,\lnot A(x,y)$: ogni persona ha almeno qualcuno che è lontano dall'ammirarla.
:::

::: esercizio Completezza del connettivo di Sheffer [avanzato]
Poni $p\mid q\equiv\lnot(p\land q)$. Scrivi $\lnot p$, $p\land q$ e $p\lor q$ usando soltanto $\mid$.
>>> soluzione
**La negazione.** $p\mid p\equiv\lnot(p\land p)\equiv\lnot p$.
---
**La congiunzione.** Si nega $p\mid q$: $(p\mid q)\mid(p\mid q)$.
---
**La disgiunzione.** Per De Morgan $p\lor q\equiv\lnot(\lnot p\land\lnot q)\equiv\lnot p\mid\lnot q\equiv(p\mid p)\mid(q\mid q)$.
---
**La portata.** Ogni tavola si ottiene da $\lnot$, $\land$, $\lor$, quindi da $\mid$ solo.
:::

## Hai capito? {#domande}

::: domanda Negazione di una frase quantificata
«Ogni utente ha una password lunga almeno dodici caratteri.» La negazione è:
( ) Ogni utente ha una password più corta di dodici caratteri. | Troppo: per smentire «ogni» basta un caso.
(x) C'è un utente con una password più corta di dodici caratteri. | Il quantificatore si scambia e la proprietà si nega.
( ) C'è un utente con una password di almeno dodici caratteri. | Il quantificatore è cambiato, la proprietà è rimasta com'era.
:::

::: domanda Valori di verità dell'implicazione
«Se il treno è in ritardo, il biglietto è rimborsato.» Il treno arriva puntuale e il biglietto non viene rimborsato. La frase è:
( ) Falsa. | Lo sarebbe con un ritardo senza rimborso.
(x) Vera. | Con la premessa falsa la promessa è rispettata.
( ) Né vera né falsa. | Ogni proposizione ha uno dei due valori, e la tavola dice quale.
:::

::: domanda Quantificatori sui numeri reali
Sui numeri reali, quale frase è vera?
( ) $\exists y\,\forall x\;(x+y=0)$ | Servirebbe un solo opposto per tutti i numeri.
(x) $\forall x\,\exists y\;(x+y=0)$ | Ogni numero ha il suo opposto, $y=-x$.
( ) $\forall x\,\forall y\;(x+y=0)$ | Con $x=y=1$ la somma è $2$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un connettivo è la sua tavola; due formule con la stessa colonna sono intercambiabili.
- De Morgan: negando, «e» diventa «o» e «o» diventa «e».
- $p\to q\equiv\lnot p\lor q$, e la sua negazione è $p\land\lnot q$.
- Negando, $\forall$ diventa $\exists$ e viceversa. Lo stesso $y$ per tutti è più di un $y$ per ciascuno.
:::

**Prima di questa lezione**: [Proposizioni condizionali e conseguenza logica](unit:logica-1).

**Dopo questa lezione**: [Tecniche di dimostrazione](unit:logica-3); la definizione di limite è in [Limite di una successione](unit:successioni-e-serie-numeriche-2).

**Per approfondire**: D. Velleman, *How to Prove It*, i capitoli 1 e 2; G. Lolli, *Introduzione alla logica formale*.

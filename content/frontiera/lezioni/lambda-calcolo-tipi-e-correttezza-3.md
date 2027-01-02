---
unit: lambda-calcolo-tipi-e-correttezza-3
titolo: Sistemi di tipi
sottotitolo: Un'etichetta su ogni pezzo di programma, dedotta da sola, che impedisce di infilare la spina sbagliata
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Errore di tipo durante l'esecuzione
Un programma controlla le prenotazioni di un albergo da undici mesi. Una notte si ferma: in un ramo mai percorso prima, qualcuno aveva sommato il **nome** di un cliente al numero delle notti. L'errore era lì dal primo giorno, scritto in chiaro. Per trovarlo si è dovuto aspettare che succedesse. Si poteva scoprirlo **senza eseguire** il programma?
:::

Sapere che cosa **farà** un programma è impossibile in generale, come dice il [teorema di Rice](unit:indecidibilita-e-riduzioni-3). Sapere che **forma** hanno i suoi pezzi è molto più facile, e basta a escludere un'intera famiglia di guasti.

## L'idea in parole {#idea}

::: idea Spine e prese
Ogni funzione è una scatola con una presa per l'ingresso e una spina in uscita, e ogni forma ha un nome: numero, vero o falso, testo. Una scatola «numero → vero o falso», come «è pari?», accetta l'uscita di «aggiungi uno», che è «numero → numero». Il contrario non entra. Per accorgersene basta guardare le forme, prima di accendere la corrente. Il **tipo** è il nome della forma.
:::

L'analogia ha due limiti.

- Una presa ha una forma decisa in fabbrica. Una funzione come $\lambda x.\,x$ si adatta a **ogni** forma, purché entrata e uscita siano uguali: il suo tipo contiene una lettera, $a\to a$.
- Una spina che entra può portare la tensione sbagliata. Il tipo garantisce che i pezzi si incastrano, e tace sul fatto che facciano la cosa giusta.

## L'esperimento guidato {#esperimento}

::: previsione Tipo della doppia applicazione
$\lambda f\,x.\;f\,(f\,x)$ riceve una funzione e la applica due volte. Che cosa si può dire di $f$, guardando soltanto il termine?
( ) Che va da numeri a numeri.
(x) Che la sua uscita ha la stessa forma del suo ingresso.
( ) Niente, dipende da come la si usa.
( ) Che è scritta male: una funzione si applica una volta sola.
>>> esito
Ciò che esce da $f$ rientra in $f$: le due forme sono uguali. Il tipo è $(a\to a)\to a\to a$, dove $a$ è una forma qualunque. L'informazione era tutta nel termine.
:::

::: laboratorio lambda
{"vista":"tipi","scelte":[{"nome":"due volte","termine":"\\f x. f (f x)"},{"nome":"componi","termine":"\\f g x. f (g x)"},{"nome":"è pari il successivo?","termine":"\\x. pari (succ x)"},{"nome":"applicato a sé stesso","termine":"\\x. x x"}],"passo":0}
---
Risolvi le equazioni una alla volta. Nel quarto caso ne compare una impossibile: quale? Prova poi a scrivere un termine con un errore di forma.
:::

## Il formalismo {#formalismo}

I **tipi** si costruiscono da alcuni tipi di base, come Num e Bool, e dalla freccia: $A\to B$ è il tipo delle funzioni da $A$ a $B$. La freccia si raggruppa a **destra**: $A\to B\to C$ vuol dire $A\to(B\to C)$, la funzione che riceve un $A$ e aspetta un $B$.

::: definizione Regole di assegnazione dei tipi
- **Variabile.** $x$ ha il tipo che le è stato assegnato.
- **Funzione.** Se, supponendo $x:A$, il corpo ha tipo $B$, allora $\lambda x.\,t:A\to B$.
- **Applicazione.** Se $t:A\to B$ e $u:A$, allora $t\;u:B$.
:::

::: lettura Incastrare due scatole
{"w":432,"h":176,"items":[{"t":"poly","pts":[[56,20],[168,20],[168,66],[56,66]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[112,49],"s":"più uno","c":"ax","size":16},{"t":"poly","pts":[[258,20],[370,20],[370,66],[258,66]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[314,49],"s":"è pari?","c":"ax","size":16},{"t":"arrow","p":[6,43,54,43],"c":"muted","w":2.2},{"t":"text","p":[28,35],"s":"Num","c":"muted","size":13},{"t":"line","p":[170,43,208,43],"c":"force3","w":2.6,"parte":"a"},{"t":"arrow","p":[218,43,256,43],"c":"force3","w":2.6,"parte":"a"},{"t":"text","p":[188,35],"s":"Num","c":"force3","size":13,"parte":"a"},{"t":"text","p":[236,35],"s":"Num","c":"force3","size":13,"parte":"a"},{"t":"text","p":[213,72],"s":"=","c":"force3","size":20,"parte":"a"},{"t":"arrow","p":[372,43,424,43],"c":"force2","w":2.2,"parte":"b"},{"t":"text","p":[396,35],"s":"Bool","c":"force2","size":13,"parte":"b"},{"t":"poly","pts":[[56,108],[168,108],[168,154],[56,154]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[112,137],"s":"è pari?","c":"ax","size":16},{"t":"poly","pts":[[258,108],[370,108],[370,154],[258,154]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[314,137],"s":"più uno","c":"ax","size":16},{"t":"arrow","p":[6,131,54,131],"c":"muted","w":2.2},{"t":"text","p":[28,123],"s":"Num","c":"muted","size":13},{"t":"line","p":[170,131,208,131],"c":"force4","w":2.6},{"t":"arrow","p":[218,131,256,131],"c":"force4","w":2.6},{"t":"text","p":[188,123],"s":"Bool","c":"force4","size":13},{"t":"text","p":[236,123],"s":"Num","c":"force4","size":13},{"t":"text","p":[213,160],"s":"≠","c":"force4","size":20},{"t":"arrow","p":[372,131,424,131],"c":"muted","w":2.2},{"t":"text","p":[396,123],"s":"Num","c":"muted","size":13}]}
---
$$\frac{t:\parte{a}{A}\to\parte{b}{B}\qquad u:\parte{a}{A}}{t\;u:\parte{b}{B}}$$

[a] $A$ : la forma che $t$ accetta deve essere **la stessa** che $u$ offre
[b] $B$ : ciò che esce dall'applicazione
:::

Per **dedurre** un tipo si dà un'incognita a ogni pezzo, si scrive un'equazione per ogni applicazione, «ciò che accetta uguale a ciò che riceve», e si risolve il sistema per sostituzione. Se due forme diverse devono coincidere, come Num e Bool, il termine è rifiutato. Il procedimento si chiama **inferenza dei tipi**.

::: legge Proprietà dei termini con tipo
- **Si conserva.** Se $t:A$ e $t$ si riduce a $t'$, allora $t':A$.
- **Si arriva.** Un termine con un tipo, ridotto in qualunque ordine, raggiunge sempre una forma normale.
- **Si trova.** Un algoritmo dice se un termine ha un tipo, e dà il più generale.
:::

La seconda promessa ha un prezzo. Se ogni termine arriva, il [termine $Y$](unit:lambda-calcolo-tipi-e-correttezza-2) è senza tipo, e con lui la ricorsione libera. I linguaggi veri la aggiungono come ingrediente a parte, e rinunciano alla garanzia di arrivare.

::: approfondimento Corrispondenza di Curry e Howard
Leggi $A\to B$ come «se $A$ allora $B$». La regola dell'applicazione diventa: da «se $A$ allora $B$» e da $A$ si deduce $B$, il ragionamento più antico della logica. La regola della funzione è: per dimostrare «se $A$ allora $B$» supponi $A$ e ricava $B$. Haskell Curry notò la somiglianza negli anni Trenta e William Howard la completò nel $1969$. Un tipo è una frase, e un programma di quel tipo è una sua dimostrazione. Su questa idea sono costruiti gli assistenti alla dimostrazione, come Coq (oggi Rocq) e Lean, in cui verificare un teorema vuol dire controllare un tipo. Nel $1978$ Robin Milner portò la deduzione dei tipi nei linguaggi di uso comune, con uno slogan rimasto famoso: i programmi ben tipati «non possono andare storti».
:::

## Le dimostrazioni {#dimostrazione}

**$\lambda x.\,x\;x$ è senza tipo.** Sia $A$ il tipo di $x$. Nell'applicazione $x\;x$ la prima $x$ deve avere tipo $A\to B$. Quindi $A=A\to B$. A destra ci sono più simboli che a sinistra, qualunque sia $A$: l'uguaglianza è impossibile. $\square$

**Il tipo si conserva.** Basta guardare un passo, $(\lambda x.\,t)\;u\to t[x:=u]$. Se l'intero ha tipo $B$, per la regola dell'applicazione $\lambda x.\,t:A\to B$ e $u:A$. Per la regola della funzione $t$ ha tipo $B$ supponendo $x:A$. Nella deduzione di quel tipo, ogni volta che si usa «$x$ ha tipo $A$» si mette al suo posto la deduzione di «$u$ ha tipo $A$». Si ottiene una deduzione corretta di $t[x:=u]:B$. $\square$

**Perché esclude i guasti.** Un termine bloccato, come $\text{succ}\;\text{vero}$, è senza tipo: servirebbe $\text{Bool}=\text{Num}$. Se un programma parte con un tipo, lo conserva a ogni passo, quindi in quel punto non arriva mai. $\square$

## Esempi svolti {#esempi}

::: esempio Inferenza del tipo di $S$
$S=\lambda x\,y\,z.\;x\;z\;(y\;z)$.

**Le incognite.** $z:a$. Poi $y$ riceve $z$: $y:a\to b$. Infine $x$ riceve $z$ e poi $y\;z:b$, quindi $x:a\to b\to c$.

**Il tipo.** $S:(a\to b\to c)\to(a\to b)\to a\to c$.

**Come frase.** «Se da $a$ segue che $b$ implica $c$, e se da $a$ segue $b$, allora da $a$ segue $c$». È una legge della logica, e $S$ ne è la dimostrazione.
:::

Il programma deduce i tipi con il metodo delle equazioni. Le incognite sono numeri, i tipi di base testi, le frecce coppie.

```python Un piccolo deduttore di tipi
from itertools import count

def guarda(t, note):
    while isinstance(t, int) and t in note:
        t = note[t]
    return t

def contiene(t, v, note):
    t = guarda(t, note)
    return t == v or isinstance(t, tuple) and any(contiene(s, v, note) for s in t)

def uguaglia(s, t, note):
    s, t = guarda(s, note), guarda(t, note)
    if s == t:
        return
    if isinstance(s, int) or isinstance(t, int):
        v, altro = (s, t) if isinstance(s, int) else (t, s)
        if contiene(altro, v, note):
            raise TypeError("un tipo dentro sé stesso")
        note[v] = altro
    elif isinstance(s, tuple) and isinstance(t, tuple):
        uguaglia(s[0], t[0], note)
        uguaglia(s[1], t[1], note)
    else:
        raise TypeError("due forme diverse")

def tipo(t, ambiente, nuova, note):
    """t è un nome, ("λ", nome, corpo) oppure (funzione, argomento)."""
    if isinstance(t, str):
        return ambiente[t]
    if t[0] == "λ":
        a = next(nuova)
        return (a, tipo(t[2], ambiente | {t[1]: a}, nuova, note))
    f, b = tipo(t[0], ambiente, nuova, note), next(nuova)
    uguaglia(f, (tipo(t[1], ambiente, nuova, note), b), note)
    return b

def scrivi(t, note, lettere):
    t = guarda(t, note)
    if isinstance(t, int):
        return lettere.setdefault(t, "abcdefgh"[len(lettere)])
    if isinstance(t, str):
        return t
    da, a = scrivi(t[0], note, lettere), scrivi(t[1], note, lettere)
    return f"({da}) -> {a}" if isinstance(guarda(t[0], note), tuple) else f"{da} -> {a}"

NOTI = {"succ": ("Num", "Num"), "pari": ("Num", "Bool"), "zero": "Num"}
prove = {
    "\\f x. f (f x)": ("λ", "f", ("λ", "x", ("f", ("f", "x")))),
    "\\x y z. x z (y z)": ("λ", "x", ("λ", "y", ("λ", "z", (("x", "z"), ("y", "z"))))),
    "\\x. pari (succ x)": ("λ", "x", ("pari", ("succ", "x"))),
    "succ (pari zero)": ("succ", ("pari", "zero")),
    "\\x. x x": ("λ", "x", ("x", "x")),
}
for nome, t in prove.items():
    note = {}
    try:
        print(f"{nome:20} : {scrivi(tipo(t, NOTI, count(), note), note, {})}")
    except TypeError as motivo:
        print(f"{nome:20} : rifiutato, {motivo}")
>>> uscita
\f x. f (f x)        : (a -> a) -> a -> a
\x y z. x z (y z)    : (a -> b -> c) -> (a -> b) -> a -> c
\x. pari (succ x)    : Num -> Bool
succ (pari zero)     : rifiutato, due forme diverse
\x. x x              : rifiutato, un tipo dentro sé stesso
```

I primi tre tipi sono i più generali possibili: ogni uso concreto si ottiene mettendo una forma al posto delle lettere. Gli ultimi due termini sono rifiutati per i due motivi che possono capitare, una forma diversa da un'altra e una forma che dovrebbe contenere sé stessa. Nei linguaggi nati senza questo controllo lo si aggiunge spesso dopo: in Python si scrivono annotazioni come `def notti(arrivo: int, partenza: int) -> int`, e un programma separato le verifica prima dell'esecuzione. Il guasto delle tre di notte sarebbe comparso sullo schermo il primo giorno.

## Gli errori tipici {#errori}

::: errore Buona tipizzazione confusa con correttezza
Somma e sottrazione hanno lo stesso tipo, $\text{Num}\to\text{Num}\to\text{Num}$. Il tipo esclude gli incastri impossibili; per sapere che il risultato è quello voluto serve una [dimostrazione](unit:lambda-calcolo-tipi-e-correttezza-4), o almeno qualche prova.
:::

::: errore Programmi innocui rifiutati
`(1 if True else "ciao") + 2` darebbe sempre $3$, e viene rifiutato lo stesso. Il controllo guarda le forme e ignora quale ramo si percorre: per il teorema di Rice, un controllo che accetti **tutti** i programmi innocui è impossibile.
:::

::: errore Frecce associate a sinistra
$A\to B\to C$ riceve un $A$ e poi un $B$. $(A\to B)\to C$ riceve una **funzione**. La freccia si raggruppa a destra, l'applicazione a sinistra, e così vanno d'accordo.
:::

## Esercizi {#esercizi}

::: esercizio Tipo più generale di tre termini [base]
Trova il tipo più generale di: (a) $\lambda x\,y.\,x$; (b) $\lambda x\,y.\,y$; (c) $\lambda x.\,\text{succ}\,(\text{succ}\;x)$.
>>> soluzione
**(a)** $a\to b\to a$. **(b)** $a\to b\to b$.
---
**(c)** $\text{succ}$ accetta e restituisce numeri: $\text{Num}\to\text{Num}$.
:::

::: esercizio Termini tipizzabili e non tipizzabili [base]
Quali hanno un tipo? (a) $\text{pari}\,(\text{pari}\;\text{zero})$; (b) $\lambda g.\,\text{succ}\,(g\;\text{vero})$; (c) $\lambda x.\;x\;(x\;\text{zero})$.
>>> soluzione
**(a)** Rifiutato: la parte interna è un Bool, e fuori serve un Num.
---
**(b)** Accettato. $g$ riceve un Bool e deve dare un Num: $(\text{Bool}\to\text{Num})\to\text{Num}$.
---
**(c)** Accettato. $x:\text{Num}\to a$, e il risultato rientra in $x$, quindi $a=\text{Num}$: $(\text{Num}\to\text{Num})\to\text{Num}$.
:::

::: esercizio Tipo della composizione [medio]
Deduci il tipo di $\lambda f\,g\,x.\,f\,(g\,x)$ scrivendo le equazioni. Quale legge della logica esprime?
>>> soluzione
**Le equazioni.** Con $x:a$: $g:a\to b$, perché riceve $x$. $f$ riceve $g\,x:b$, quindi $f:b\to c$.
---
**Il tipo.** $(b\to c)\to(a\to b)\to a\to c$.
---
**La logica.** Se $b$ implica $c$ e $a$ implica $b$, allora $a$ implica $c$: la catena delle implicazioni.
:::

::: esercizio Tipo privo di termini [medio]
Scrivi un termine di tipo $a\to(a\to b)\to b$. Poi spiega perché nessun termine ha tipo $a\to b$ con $a$ e $b$ qualunque.
>>> soluzione
**Il termine.** $\lambda x\,f.\;f\;x$.
---
**La lettura logica.** $a\to b$ direbbe «qualunque frase implica qualunque altra», che è falso. Un termine di quel tipo la dimostrerebbe.
---
**La lettura pratica.** Si riceve qualcosa di forma ignota e si deve produrre una forma del tutto diversa, senza ingredienti: niente nel termine può avere tipo $b$. La ricorsione senza fine, invece, lo permetterebbe: ecco perché nei sistemi per dimostrare teoremi è vietata.
:::

::: esercizio Abitanti di un tipo polimorfo [avanzato]
Dimostra che le forme normali di tipo $a\to a\to a$, con $a$ qualunque e senza variabili libere, sono esattamente due. E quelle di tipo $(a\to a)\to a\to a$?
>>> soluzione
**La forma.** Una forma normale di tipo $a\to a\to a$ comincia con due lambda, $\lambda x\,y.\,t$, con $t:a$. (Una che si fermi a una lambda si completa: $\lambda x.\,s=\lambda x\,y.\,s\,y$.)
---
**Il corpo.** $t$ è in forma normale, ha tipo $a$ e può usare soltanto $x:a$ e $y:a$. Una lambda avrebbe una freccia nel tipo; un'applicazione avrebbe in testa una variabile con una freccia, e mancano. Resta $x$ oppure $y$: VERO e FALSO.
---
**Il secondo tipo.** Ora c'è $f:a\to a$. Il corpo è $x$, oppure $f$ applicata a un altro corpo: $x,\;f\,x,\;f(f\,x),\dots$ Sono i numeri di Church. Il tipo, da solo, elenca i suoi abitanti. $\square$
:::

## Hai capito? {#domande}

::: domanda Garanzie di un sistema di tipi
Un linguaggio con i tipi accetta il tuo programma. Che cosa è garantito?
( ) Che il risultato è quello che volevi. | Una somma al posto di una differenza passa il controllo.
(x) Che nessuna funzione riceverà mai un argomento della forma sbagliata. | È la famiglia di guasti esclusa dai tipi.
( ) Che il programma è veloce. | Il tipo tace sui passi.
:::

::: domanda Tipo infinito nell'autoapplicazione
Perché $\lambda x.\,x\;x$ è rifiutato?
( ) Perché usa $x$ due volte. | $\lambda x.\,\text{somma}\;x\;x$ la usa due volte e va bene.
(x) Perché $x$ dovrebbe avere un tipo che contiene sé stesso. | $A=A\to B$ è senza soluzione.
( ) Perché ridotto gira per sempre. | È già in forma normale; gira quando lo si applica a sé stesso.
:::

::: domanda Programmi e dimostrazioni
Nella lettura logica dei tipi, che cosa corrisponde a un programma di tipo $A\to B$?
(x) Una dimostrazione che da $A$ segue $B$. | Trasforma ogni prova di $A$ in una prova di $B$.
( ) La frase «$A$ è vera». | Il programma aspetta $A$ e non la fornisce.
( ) Un controesempio a $B$. | Produce $B$, quindi la sostiene.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un tipo descrive la forma di ciò che entra e di ciò che esce, e si controlla senza eseguire.
- Il tipo più generale si deduce da solo, risolvendo equazioni.
- Un termine con un tipo lo conserva riducendosi, e arriva sempre in fondo.
- Un tipo si può leggere come una frase, e un programma come la sua dimostrazione.
:::

**Prima di questa lezione**: [Sostituzione, riduzione, forma normale](unit:lambda-calcolo-tipi-e-correttezza-2), [Connettivi e quantificatori](unit:logica-2).

**Dopo questa lezione**: [Condizione più debole e verifica formale](unit:lambda-calcolo-tipi-e-correttezza-4).

**Per approfondire**: B. C. Pierce, *Types and Programming Languages*, 2002; P. Wadler, *Propositions as Types*, 2015.

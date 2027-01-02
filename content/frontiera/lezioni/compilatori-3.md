---
unit: compilatori-3
titolo: Ottimizzazione del codice
sottotitolo: Come un compilatore toglie il lavoro inutile, e perché deve prima dimostrare che è inutile
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Eliminazione di un ciclo inutile
Per sapere quanto è veloce il suo calcolatore, una studentessa scrive un ciclo che fa un miliardo di somme e misura il tempo. Il cronometro segna $0{,}000$ secondi. Riprova con dieci miliardi: $0{,}000$. Il calcolatore è buono, e nessuno è così buono. Aggiunge una riga che stampa la somma, e di colpo compare un tempo ragionevole. Che cosa è successo al suo ciclo?
:::

## L'idea in parole {#idea}

::: idea Il correttore di bozze
Un buon correttore accorcia un testo e lascia intatto ciò che dice. Toglie una ripetizione, sostituisce «sei per nove» con «cinquantaquattro», cancella la frase che annunciava qualcosa di cui poi non si parla più. Ogni taglio ne prepara un altro: tolta una frase, quella che la spiegava è diventata superflua. Un compilatore rilegge il codice molte volte allo stesso modo, e ogni rilettura cerca **una cosa sola**.
:::

L'analogia ha due limiti.

- Il correttore si accontenta che il senso resti. Il compilatore risponde per **ogni** ingresso possibile, compresi quelli che nessuno proverà, e se ha un dubbio lascia la riga dov'è.
- Un autore protegge le frasi a cui tiene. Un compilatore ignora le intenzioni: se il risultato di un miliardo di somme non viene letto da nessuno, per lui quelle somme sono rumore.

## L'esperimento guidato {#esperimento}

::: previsione Semplificazione di un tratto di codice
Il tratto di codice è: `ora = 60 * 60`, `a = x * ora`, `b = ora * x`, `t = b * 2`, `c = t + 0`, `prova = a - b`, `y = a + c`. Dopo, serve soltanto `y`. Applicando tutti i miglioramenti possibili, quante operazioni restano?
( ) Sei: si toglie soltanto `prova`.
( ) Cinque.
(x) Tre.
( ) Zero, perché tutto è costante.
>>> esito
$60\cdot60$ si calcola subito. `b` ripete `a`, e si riprende. `prova` non la legge nessuno. `t + 0` è `t`. Restano `a = x * 3600`, `t = a + a`, `y = a + t`. Il compilatore può far meno di così? Con $10\,800\,x$ basterebbe **un** prodotto: le cinque passate del laboratorio non lo vedono, una sesta potrebbe.
:::

::: laboratorio compilatore
{"vista":"passate","scelte":[{"nome":"secondi in un'ora","codice":["ora = 60 * 60","a = x * ora","b = ora * x","c = b * 2 + 0","prova = a - b","y = a + c"],"valori":{"x":3},"escono":["y"]},{"nome":"tutto per niente","codice":["k = 4 * 2","a = n * k","b = n * 8","d = a - b","y = d + n"],"valori":{"n":5},"escono":["y"]},{"nome":"una trappola","codice":["a = x * y","b = x * y + 1","x = a","c = x * y","z = b + c"],"valori":{"x":2,"y":3},"escono":["z"]}]}
---
Nel primo esempio cerca un ordine delle passate che arrivi in fondo con meno pressioni. Nel terzo il compilatore riprende $x\cdot y$ una volta e poi si rifiuta: perché?
:::

## Il formalismo {#formalismo}

Un **miglioramento** è lecito se per ogni ingresso il programma nuovo mostra al mondo ciò che mostrava il vecchio: gli stessi risultati, le stesse scritture, nello stesso ordine. Il tempo impiegato, e i valori che nessuno guarda, sono fuori dal conto.

| passata | prima | dopo |
|---|---|---|
| calcolare i numeri | `a = 60 * 60` | `a = 3600` |
| copiare i valori noti | `b = a`, `c = b + 1` | `b = a`, `c = a + 1` |
| riprendere un calcolo | `a = x * y`, `b = x * y` | `a = x * y`, `b = a` |
| usare l'algebra | `c = t + 0`, `d = t * 2` | `c = t`, `d = t + t` |
| togliere il codice morto | `c = a - 3`, mai letta | |

::: definizione Nomi vivi
Un nome è **vivo** in un punto se da lì in poi qualcuno può leggerne il valore prima che venga riscritto. Una riga che scrive un nome morto è **codice morto**.
:::

I vivi si calcolano **dal fondo**. Se $V_{\text{dopo}}$ sono i nomi vivi dopo la riga $d=a\circ b$, prima della riga sono

$$V_{\text{prima}}=\big(V_{\text{dopo}}\setminus\{d\}\big)\cup\{a,b\}.$$

::: lettura Quando un nome serve ancora
{"w":412,"h":196,"items":[{"t":"text","p":[18,52],"s":"a = x + 1","c":"ax","size":17,"a":"start"},{"t":"text","p":[18,88],"s":"b = a * x","c":"ax","size":17,"a":"start"},{"t":"text","p":[18,124],"s":"c = a − 3","c":"force4","size":17,"a":"start","parte":"m"},{"t":"text","p":[18,160],"s":"y = b + 2","c":"ax","size":17,"a":"start"},{"t":"text","p":[176,18],"s":"x","c":"force2","size":17,"parte":"v"},{"t":"line","p":[176,28,176,78],"c":"force2","w":9,"parte":"v"},{"t":"text","p":[228,18],"s":"a","c":"force2","size":17,"parte":"v"},{"t":"line","p":[228,52,228,114],"c":"force2","w":9,"parte":"v"},{"t":"text","p":[280,18],"s":"b","c":"force2","size":17,"parte":"v"},{"t":"line","p":[280,88,280,150],"c":"force2","w":9,"parte":"v"},{"t":"text","p":[332,18],"s":"y","c":"force2","size":17,"parte":"v"},{"t":"line","p":[332,160,332,186],"c":"force2","w":9,"parte":"v"},{"t":"text","p":[384,18],"s":"c","c":"force4","size":17,"parte":"m"},{"t":"line","p":[376,118,392,134],"c":"force4","w":2.4,"parte":"m"},{"t":"line","p":[392,118,376,134],"c":"force4","w":2.4,"parte":"m"}]}
---
$$\parte{v}{V_{\text{prima}}}=\big(V_{\text{dopo}}\setminus\{d\}\big)\cup\{a,b\}\qquad\quad \parte{m}{d}\notin V_{\text{dopo}}\Rightarrow\parte{m}{\text{via}}$$

[v] ▮ : ogni **barra** va dalla riga che scrive un nome all'ultima che lo legge
[m] ✕ : un nome **senza barra** è stato calcolato per nessuno
:::

**Riprendere** un calcolo vuole due condizioni: dalla prima volta nessuno dei suoi ingressi è stato riscritto, e il risultato è ancora al suo posto. È la trappola del terzo esempio: dopo `x = a` la stessa scritta `x * y` indica un altro numero.

Nei **cicli** i miglioramenti rendono di più. Un calcolo che dà lo stesso valore a ogni giro si porta fuori, e passa da mille volte a una.

::: approfondimento Frances Allen e l'ottimizzazione
La teoria di queste passate nacque all'IBM negli anni Sessanta, in gran parte per merito di Frances Allen, che insieme a John Cocke descrisse un programma come un grafo di tratti senza salti, su cui le informazioni scorrono in avanti o all'indietro. Nel $2006$ fu la prima donna a ricevere il premio Turing. Il lato oscuro sta nelle regole dei linguaggi. In C sommare $1$ all'intero più grande è vietato, e il compilatore ha il diritto di supporre che sia impossibile. Un controllo scritto come `if (x + 1 > x)` può diventare «sempre vero» e sparire. Con i numeri in virgola $(a+b)+c$ e $a+(b+c)$ possono differire, e un compilatore onesto li lascia nell'ordine scritto, a meno che qualcuno gli chieda, con un'opzione, di preferire la velocità.
:::

## Le dimostrazioni {#dimostrazione}

**Togliere il codice morto è lecito.** Confronta il tratto originale con quello senza la riga $r$: $d=a\circ b$, dove $d$ è morto dopo $r$. Mostriamo che dopo ogni riga successiva i nomi **vivi** hanno gli stessi valori nei due programmi. Subito dopo $r$ i due stati differiscono al più in $d$, che è morto: vero. Prendi una riga seguente $e=f\circ g$, vera la frase prima di lei. $f$ e $g$ sono vivi prima di lei, per definizione, quindi hanno gli stessi valori, e $e$ riceve lo stesso numero. Ogni altro nome vivo dopo di lei era vivo anche prima, e resta com'era. In fondo sono vivi i risultati: coincidono. $\square$

**Dove serve un'ipotesi in più.** La riga tolta calcolava $a\circ b$, e si è supposto che calcolarlo fosse innocuo. Se $\circ$ è una divisione e $b$ può valere zero, il programma originale si sarebbe fermato, quello nuovo prosegue. Molti linguaggi vietano al compilatore di togliere un errore; altri glielo permettono. $\square$

**Il miglioramento perfetto è impossibile.** Un compilatore che producesse sempre il programma più corto equivalente trasformerebbe ogni programma che gira per sempre senza mostrare niente in una sola riga, un salto a se stessa. Guardando il risultato si saprebbe quali programmi si fermano, e [nessun programma può saperlo](unit:indecidibilita-e-riduzioni-2). Resterà sempre qualcosa da migliorare. $\square$

## Esempi svolti {#esempi}

::: esempio Spostamento di codice fuori da un ciclo
Il ciclo, ripetuto $n=1000$ volte, contiene: `k = w * h`, `t = i * 4`, `s = s + k + t`. I nomi `w` e `h` non cambiano mai dentro il ciclo.

**Prima.** Quattro operazioni a giro, due prodotti e due somme: $4000$.

**Fuori ciò che resta uguale.** `k` si calcola una volta, prima di cominciare: $1+3\cdot1000=3001$.

**Un prodotto diventa una somma.** `i` cresce di $1$ a ogni giro, quindi `t` cresce di $4$: al posto di `t = i * 4` basta `t = t + 4`. Le operazioni restano tre a giro, e adesso sono tutte somme.

**L'attenzione da avere.** Se il ciclo potesse girare zero volte e `w * h` fosse una divisione, portarla fuori la farebbe eseguire quando prima era saltata.
:::

Il programma applica a un tratto di codice due sole passate, valori noti e codice morto, e verifica il risultato su cento ingressi.

```python Due passate in trenta righe
import operator

FA = {"+": operator.add, "-": operator.sub, "*": operator.mul}
tratto = [
    ("ora", 60, "*", 60),
    ("a", "x", "*", "ora"),
    ("t", 7, "-", 7),
    ("b", "a", "+", "t"),
    ("prova", "a", "*", "a"),
    ("y", "b", "+", "t"),
]

def noti(righe):
    vale, nuove = {}, []
    for d, a, s, b in righe:
        a, b = vale.get(a, a), vale.get(b, b)
        if isinstance(a, int) and isinstance(b, int):
            vale[d] = FA[s](a, b)
        elif s == "+" and b == 0:
            vale[d] = a
        nuove.append((d, a, s, b))
    return nuove, vale

def vive(righe, servono):
    vivi, tenute = set(servono), []
    for d, a, s, b in reversed(righe):
        if d in vivi:
            vivi = vivi - {d} | {a, b}
            tenute.append((d, a, s, b))
    return tenute[::-1]

def esegui(righe, x):
    v = {"x": x}
    for d, a, s, b in righe:
        v[d] = FA[s](v.get(a, a), v.get(b, b))
    return v

passo, vale = noti(tratto)
esce = vale.get("y", "y")
breve = vive(passo, {esce})
print(len(tratto), "->", len(breve))
for d, a, s, b in breve:
    print(f"{d} = {a} {s} {b}")
print("y =", esce)
print(all(esegui(tratto, x)["y"] == esegui(breve, x)[esce] for x in range(-50, 50)))
>>> uscita
6 -> 1
a = x * 3600
y = a
True
```

Di sei righe ne resta una. `t` valeva zero, e saperlo ha reso inutili due somme; `prova` non serviva a nessuno; `ora` era un numero travestito da nome. La stampa finale è una prova su cento casi, e la dimostrazione di sopra vale per tutti.

## Gli errori tipici {#errori}

::: errore Ottimizzazione manuale superflua
Scrivere `x + x` al posto di `x * 2` rende il codice meno chiaro e il programma identico. Al compilatore sfuggono altre cose, come scegliere un [algoritmo](unit:costo-degli-algoritmi-1) migliore o sapere che un dato è già ordinato.
:::

::: errore Misura di un risultato inutilizzato
È il ciclo da un miliardo di somme. Una misura onesta usa il risultato, per esempio stampandolo, e parte da dati che il compilatore non può conoscere in anticipo.
:::

::: errore Riuso di un'espressione modificata
Due scritte uguali hanno lo stesso valore soltanto se fra l'una e l'altra i nomi sono rimasti fermi. Se in mezzo c'è una chiamata a una funzione sconosciuta, il compilatore deve supporre che abbia toccato tutto ciò che può raggiungere.
:::

## Esercizi {#esercizi}

::: esercizio Analisi di vitalità [base]
Righe: `a = x + 1`, `b = a * x`, `c = a - 3`, `y = b + 2`. In fondo serve `y`. Calcola i nomi vivi prima di ogni riga e di' quale riga si può togliere.
>>> soluzione
**Dal fondo.** Dopo l'ultima: $\{y\}$. Prima di `y = b + 2`: $\{b\}$. La riga di `c` scrive un nome che lì è morto: si toglie, e i vivi restano $\{b\}$.
---
**Le altre.** Prima di `b = a * x`: $\{a,x\}$. Prima di `a = x + 1`: $\{x\}$, l'unico ingresso.
:::

::: esercizio Codice dopo cinque passate [base]
Semplifica con le cinque passate: `k = 4 * 2`, `a = n * k`, `b = n * 8`, `d = a - b`, `y = d + n`, se dopo serve soltanto `y`.
>>> soluzione
**I numeri.** `k` vale $8$, quindi `a = n * 8`, e `b` ripete lo stesso calcolo: `b = a`.
---
**L'algebra.** `d = a - a` è $0$, `y = 0 + n` è `n`. Le altre righe sono morte: resta `y = n`, senza alcuna operazione.
:::

::: esercizio Dipendenza dall'ordine delle passate [medio]
Righe: `a = b + 0`, `c = a * 1`, `y = c + c`. (a) Se si toglie prima il codice morto, quante righe spariscono? (b) Trova un ordine in cui alla fine resta una riga sola. (c) Perché i compilatori ripetono le stesse passate più volte?
>>> soluzione
**(a)** Nessuna: `a` è letta da `c`, `c` da `y`. Sono tutte vive.
---
**(b)** Algebra: `a = b`, `c = a`. Valori noti: `c = b`, `y = b + b`. Codice morto: resta `y = b + b`.
---
**(c)** Ogni passata crea occasioni per le altre: l'algebra ha creato copie, le copie propagate hanno creato codice morto. Un ordine buono per tutti i programmi non si conosce, e si ripete finché conviene.
:::

::: esercizio Trasformazioni ammissibili [medio]
Il compilatore può sostituire: (a) `x / 5 * 5` con `x`, per interi; (b) `f(3) + f(3)` con `2 * f(3)`; (c) `(a + 0.1) - a` con `0.1`? Rispondi con un controesempio, o con la condizione che serve.
>>> soluzione
**(a)** No: la divisione fra interi butta il resto, e con $x=7$ si ottiene $5$.
---
**(b)** Soltanto se `f` è [pura](unit:oggetti-e-funzioni-3). Se stampa, si vedrebbe una riga invece di due.
---
**(c)** No. Con $a=10^{17}$ la somma si arrotonda ad $a$, e il risultato è $0$. Per i numeri della macchina le parentesi contano.
:::

::: esercizio Vitalità in presenza di un ciclo [avanzato]
Il ciclo è: `while i < n:` con dentro `t = s + i`, `s = t`, `i = i + 1`; dopo serve `s`. (a) Perché una sola passata dal fondo è insufficiente? (b) Calcola i vivi all'inizio del ciclo ripetendo finché niente cambia. (c) Dimostra che la ripetizione finisce sempre.
>>> soluzione
**(a)** Dopo l'ultima riga del corpo si torna alla condizione: per sapere che cosa è vivo in fondo serve sapere che cosa è vivo in cima, che si calcola dopo.
---
**(b)** Si parte con insiemi vuoti. In cima: ciò che legge la condizione, $\{i,n\}$, ciò che serve all'uscita, $\{s\}$, e ciò che è vivo all'inizio del corpo. Primo giro: in fondo al corpo l'insieme è ancora vuoto; `i = i + 1` dà $\{i\}$, `s = t` dà $\{i,t\}$, `t = s + i` dà $\{i,s\}$. In cima $\{i,n,s\}$. Secondo giro: in fondo al corpo $\{i,n,s\}$; risalendo $\{i,n,s\}$, $\{i,n,t\}$, $\{i,n,s\}$. In cima ancora $\{i,n,s\}$: finito.
---
**(c)** La formula dei vivi è crescente: insiemi più grandi dopo danno insiemi più grandi prima. Partendo dal vuoto, a ogni giro ogni insieme può soltanto crescere o restare uguale, e contiene al più tutti i nomi del programma. Con $p$ punti e $m$ nomi si cresce al più $p\,m$ volte. $\square$
:::

## Hai capito? {#domande}

::: domanda Verso dell'analisi di vitalità
Perché i nomi vivi si calcolano dal fondo?
( ) Perché così si eseguono meno righe. | Qui si legge il testo, senza eseguire niente.
( ) Perché le ultime righe sono più importanti. | Contano tutte allo stesso modo.
(x) Perché dipendono da chi li leggerà dopo. | L'informazione viene dal futuro del programma.
:::

::: domanda Effetto osservabile di una stampa
Perché aggiungere una stampa ha fatto ricomparire il tempo di calcolo?
(x) Perché il risultato è diventato vivo. | Il compilatore non può più togliere chi lo calcola.
( ) Perché la stampa disattiva i miglioramenti. | Restano tutti attivi, e ne trovano meno da fare.
( ) Perché stampare è molto lento. | Una riga sola costa pochi microsecondi.
:::

::: domanda Condizione per il riuso di un'espressione
`a = x * y` compare due volte, e in mezzo c'è `y = y + 1`. Si può riprendere il primo risultato?
( ) Sì, il testo è identico. | Conta il valore, e `y` è cambiata.
(x) No: un ingresso è stato riscritto. | La stessa scritta indica ora un altro numero.
( ) Sì, se `x` vale zero. | Il compilatore dovrebbe saperlo per ogni ingresso.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un miglioramento è lecito se conserva ciò che si osserva, per ogni ingresso.
- Ogni passata cerca una cosa sola, e prepara il terreno alle altre.
- Un nome è vivo se qualcuno lo leggerà: i vivi si calcolano dal fondo, e chi scrive un nome morto si toglie.
- Il compilatore perfetto è impossibile, quello buono ripete finché conviene.
:::

**Prima di questa lezione**: [Generazione del codice](unit:compilatori-2), [Analisi del codice compilato](unit:istruzioni-e-assembly-4).

**Dopo questa lezione**: [Assegnazione dei registri e traduzione al volo](unit:compilatori-4); per i circuiti quantistici, [Ottimizzazione e instradamento dei circuiti](unit:universalita-e-compilazione-3).

**Per approfondire**: F. E. Allen, *Control Flow Analysis*, 1970; K. D. Cooper, L. Torczon, *Engineering a Compiler*, 2022.

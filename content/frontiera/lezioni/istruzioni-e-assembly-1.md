---
unit: istruzioni-e-assembly-1
titolo: Dal programma alle istruzioni
sottotitolo: Un processore conosce qualche centinaio di mosse semplici e le esegue una dopo l'altra, miliardi di volte al secondo
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Traduzione di una formula in istruzioni
In un programma c'è scritto $y=3x+z$. Il processore che lo esegue ignora le lettere, il segno di uguale e perfino la moltiplicazione scritta così. Riceve otto byte: `48 8D 04 7F 48 01 F0 C3`. Che cosa dicono? E chi li ha scritti?
:::

Li ha scritti un altro programma, il compilatore, e dicono tre cose: «calcola tre volte questo», «aggiungi quello», «torna a chi ti ha chiamato». In mezzo fra la formula e i byte c'è un linguaggio che una persona può leggere, una riga per mossa. Si chiama **assembly**, ed è il punto più basso in cui un programma ha ancora un aspetto umano.

## L'idea in parole {#idea}

::: idea Un cuoco con sedici ciotole
Un cuoco lavora su un banco piccolo, con sedici ciotole numerate. La dispensa è enorme e lontana. Sa fare poche cose, tutte semplici: portare un ingrediente dalla dispensa a una ciotola, versare una ciotola in un'altra, pesare, riporre. La ricetta è una lista di queste mosse, e un segnalibro dice a che riga è arrivato.
:::

Le ciotole sono i **registri**, la dispensa è la **memoria**, le mosse sono le **istruzioni**, il segnalibro è un registro speciale che contiene l'indirizzo della prossima istruzione. Un piatto complicato richiede più righe, mai una mossa complicata.

L'analogia ha due limiti.

- Versando una ciotola in un'altra la prima si svuota. Un'istruzione che «sposta» un valore lo **copia**: l'originale resta dov'era.
- Un cuoco si accorge se sta salando due volte. Il processore esegue la riga che trova, anche quando è assurda.

## L'esperimento guidato {#esperimento}

::: previsione Esecuzione di tre istruzioni
Il registro `rax` contiene $10$ e `rbx` contiene $3$. Si eseguono in ordine: `mov rax, rbx`, poi `add rbx, rax`, poi `sub rax, 1`. Che cosa contengono alla fine? Nella notazione di questa lezione la destinazione è scritta per prima.
( ) `rax` $=9$, `rbx` $=13$
(x) `rax` $=2$, `rbx` $=6$
( ) `rax` $=9$, `rbx` $=0$
( ) `rax` $=2$, `rbx` $=3$
>>> esito
La prima riga copia $3$ in `rax`, e il $10$ è perso. La seconda aggiunge `rax` a `rbx`: $3+3=6$. La terza toglie $1$ a `rax`: $2$. Ogni riga vede i registri come li ha lasciati la precedente.
:::

::: laboratorio processore
{"scelte":[{"nome":"3x + z","codice":["lea rax, [rdi + 2*rdi]  # tre volte x","add rax, rsi  # più z"],"registri":{"rdi":4,"rsi":5}},{"nome":"scambiare due valori","codice":["mov rax, rdi","mov rdi, rsi","mov rsi, rax"],"registri":{"rdi":7,"rsi":12}},{"nome":"da Celsius a Fahrenheit","codice":["lea rax, [rdi + 8*rdi]  # 9 c","cqo","mov rcx, 5","idiv rcx  # 9 c / 5","add rax, 32"],"registri":{"rdi":25}}]}
---
Prima di ogni passo di' quale registro cambierà e quanto varrà. Nel secondo esempio togli la prima riga e aggiusta le altre: si riesce ancora a scambiare i valori? Poi scrivi un programma che calcoli $5x-z$.
:::

Ogni istruzione cambia un registro o due, e lascia tutti gli altri come stavano. Per scambiare due valori ci vuole un posto d'appoggio, come per scambiare il contenuto di due bicchieri; nella dimostrazione si vede che con un trucco se ne può fare a meno.

## Il formalismo {#formalismo}

Usiamo i processori della famiglia **x86-64**, quelli di quasi tutti i portatili e dei server, e la notazione detta Intel. I telefoni usano la famiglia ARM: altri nomi, stesse idee.

::: definizione Stato della macchina
Lo stato è formato da sedici **registri** di $64$ bit, chiamati `rax`, `rbx`, `rcx`, `rdx`, `rsi`, `rdi`, `rbp`, `rsp` e da `r8` a `r15`; dal registro `rip`, che contiene l'indirizzo della prossima istruzione; da alcuni bit detti **segnalatori**; e dalla **memoria**, una fila di byte numerati. Un'**istruzione** è una funzione che trasforma uno stato in un altro.
:::

Il processore ripete per sempre lo stesso giro. **Legge** i byte all'indirizzo `rip`. Li **decifra**: quale operazione, su quali registri. **Esegue**. Porta `rip` all'istruzione seguente. Il giro è una macchina a stati, come quelle di [Macchine a stati finiti](unit:logica-digitale-4).

| Istruzione | Effetto |
|---|---|
| `mov a, b` | copia $b$ in $a$ |
| `add a, b` e `sub a, b` | $a\leftarrow a+b$, $\;a\leftarrow a-b$ |
| `imul a, b` | $a\leftarrow a\cdot b$, i $64$ bit bassi |
| `inc a`, `dec a`, `neg a` | $a+1$, $\;a-1$, $\;-a$ |
| `and`, `or`, `xor`, `not` | le operazioni logiche, bit per bit |
| `shl a, k`, `sar a, k` | sposta di $k$ posti: per $2^k$, diviso $2^k$ |
| `lea a, [b + 2*c + 5]` | calcola $b+2c+5$ e lo mette in $a$; il numero davanti a $c$ è $1,2,4$ o $8$ |

La divisione è un caso a parte: `idiv c` divide per $c$ il numero di $128$ bit formato da `rdx` e `rax`, e lascia il quoziente in `rax` e il resto in `rdx`. Prima si scrive `cqo`, che riempie `rdx` con il segno di `rax`.

::: lettura Dalla riga ai byte
{"w":420,"h":230,"items":[{"t":"text","p":[120,40],"s":"add","c":"force","size":26,"parte":"o"},{"t":"text","p":[192,40],"s":"rax","c":"force2","size":26,"parte":"d"},{"t":"text","p":[220,40],"s":",","c":"muted","size":26},{"t":"text","p":[258,40],"s":"rsi","c":"force3","size":26,"parte":"s"},{"t":"text","p":[120,64],"s":"che cosa","c":"force","size":13,"parte":"o"},{"t":"text","p":[192,64],"s":"dove","c":"force2","size":13,"parte":"d"},{"t":"text","p":[258,64],"s":"con che cosa","c":"force3","size":13,"parte":"s"},{"t":"arrow","p":[192,72,330,134],"c":"force2","w":1.8,"parte":"d"},{"t":"arrow","p":[258,72,282,134],"c":"force3","w":1.8,"parte":"s"},{"t":"arrow","p":[120,72,150,134],"c":"force","w":1.8,"parte":"o"},{"t":"poly","pts":[[40,138],[66,138],[66,172],[40,172]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[53.0,160.95],"s":"4","c":"muted","size":17},{"t":"poly","pts":[[66,138],[92,138],[92,172],[66,172]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[79.0,160.95],"s":"8","c":"muted","size":17},{"t":"poly","pts":[[122,138],[148,138],[148,172],[122,172]],"close":true,"c":"force","w":1.8,"parte":"o"},{"t":"text","p":[135.0,160.95],"s":"0","c":"force","size":17,"parte":"o"},{"t":"poly","pts":[[148,138],[174,138],[174,172],[148,172]],"close":true,"c":"force","w":1.8,"parte":"o"},{"t":"text","p":[161.0,160.95],"s":"1","c":"force","size":17,"parte":"o"},{"t":"poly","pts":[[212,138],[234,138],[234,172],[212,172]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[223.0,160.25],"s":"1","c":"muted","size":15},{"t":"poly","pts":[[234,138],[256,138],[256,172],[234,172]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[245.0,160.25],"s":"1","c":"muted","size":15},{"t":"poly","pts":[[256,138],[278,138],[278,172],[256,172]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[267.0,160.25],"s":"1","c":"force3","size":15,"parte":"s"},{"t":"poly","pts":[[278,138],[300,138],[300,172],[278,172]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[289.0,160.25],"s":"1","c":"force3","size":15,"parte":"s"},{"t":"poly","pts":[[300,138],[322,138],[322,172],[300,172]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[311.0,160.25],"s":"0","c":"force3","size":15,"parte":"s"},{"t":"poly","pts":[[322,138],[344,138],[344,172],[322,172]],"close":true,"c":"force2","w":1.8,"parte":"d"},{"t":"text","p":[333.0,160.25],"s":"0","c":"force2","size":15,"parte":"d"},{"t":"poly","pts":[[344,138],[366,138],[366,172],[344,172]],"close":true,"c":"force2","w":1.8,"parte":"d"},{"t":"text","p":[355.0,160.25],"s":"0","c":"force2","size":15,"parte":"d"},{"t":"poly","pts":[[366,138],[388,138],[388,172],[366,172]],"close":true,"c":"force2","w":1.8,"parte":"d"},{"t":"text","p":[377.0,160.25],"s":"0","c":"force2","size":15,"parte":"d"},{"t":"text","p":[66,194],"s":"64 bit","c":"muted","size":13},{"t":"text","p":[148,194],"s":"somma","c":"force","size":13,"parte":"o"},{"t":"text","p":[289,194],"s":"rsi = 6","c":"force3","size":13,"parte":"s"},{"t":"text","p":[355,194],"s":"rax = 0","c":"force2","size":13,"parte":"d"},{"t":"text","p":[300,218],"s":"1111 0000 = F0","c":"muted","size":14}]}
---
$$\parte{o}{\texttt{add}}\;\;\parte{d}{\texttt{rax}},\;\parte{s}{\texttt{rsi}}\quad\longrightarrow\quad\texttt{48}\;\;\parte{o}{\texttt{01}}\;\;\texttt{F0}$$

[o] $\texttt{01}$ : il codice dell'operazione: somma un registro a un registro
[s] $\texttt{rsi}$ : i registri hanno un numero: `rsi` è il $6$, $110$ in base due
[d] $\texttt{rax}$ : `rax` è lo $0$; con i primi due bit $11$, «sono due registri», si ottiene il terzo byte
:::

Il primo byte, `48`, dice che si lavora su $64$ bit. Il programma che traduce ogni riga nei suoi byte si chiama **assemblatore**. Le istruzioni x86-64 occupano da uno a quindici byte, e i valori più comuni costano meno: `mov eax, 1` ne prende cinque, `xor eax, eax`, che azzera il registro, due.

::: approfondimento Architettura e compatibilità
Nei primi anni Sessanta ogni computer nuovo aveva istruzioni nuove, e i programmi si riscrivevano a ogni acquisto. Il 7 aprile 1964 la IBM annunciò il System/360: macchine piccole e grandi, costruite in modi diversissimi, con lo **stesso** elenco di istruzioni. Un programma scritto per una girava sulle altre. L'elenco era diventato un contratto fra chi fabbrica i processori e chi scrive programmi, e si chiama **architettura**. Quella dei nostri portatili discende da un chip del 1978, l'8086, e ne conserva ancora le istruzioni. Dentro il processore tutto è cambiato molte volte; il contratto, no. Oggi esiste anche un'architettura aperta, RISC-V, nata all'università di Berkeley nel 2010: chiunque può costruire un processore che la rispetta senza chiedere permessi.
:::

## Le dimostrazioni {#dimostrazione}

**Scambiare senza appoggio.** Siano $x$ e $y$ i valori di `rdi` e `rsi`. Si esegue `xor rdi, rsi`, poi `xor rsi, rdi`, poi `xor rdi, rsi`. Dopo la prima riga `rdi` $=x\oplus y$. Dopo la seconda `rsi` $=y\oplus(x\oplus y)=x$, perché $y\oplus y=0$. Dopo la terza `rdi` $=(x\oplus y)\oplus x=y$. I valori sono scambiati. $\square$

**Ragionare su un programma.** Il metodo appena usato vale sempre. Accanto a ogni riga si scrive che cosa contengono i registri in termini dei valori iniziali, e ogni istruzione trasforma una descrizione nella seguente. Alla fine si legge il risultato, valido per **tutti** gli ingressi. Una prova al computer ne controlla uno per volta. $\square$

## Esempi svolti {#esempi}

::: esempio Decodifica di codice macchina
Decifra `48 8D 04 7F`, `48 01 F0`, `C3`, sapendo che $x$ sta in `rdi`, $z$ in `rsi` e il risultato va in `rax`.

**La prima.** `8D` è `lea`. Gli altri due byte dicono: destinazione `rax`, base `rdi`, più due volte `rdi`. In assembly `lea rax, [rdi + 2*rdi]`: $3x$.

**La seconda.** È quella della figura: `add rax, rsi`, quindi $3x+z$.

**La terza.** `C3` è `ret`, il ritorno. Il compilatore ha evitato la moltiplicazione, che è più lenta di una somma.
:::

::: esempio Media di due interi in assembly
Calcola la media di due interi in `rdi` e `rsi`, arrotondata verso il basso.

**La somma.** `lea rax, [rdi + rsi]` calcola e copia in una mossa sola, senza toccare gli ingressi.

**La metà.** `sar rax, 1` sposta di un posto a destra conservando il segno. Con $27$ e $30$: $57$, poi $28$.

**Un'attenzione.** Per $-7$ lo spostamento dà $-4$, mentre `idiv` darebbe $-3$: il primo arrotonda verso il basso, il secondo verso lo zero.
:::

Ecco il terzo esempio del laboratorio come programma intero. La prima riga dice che cosa contengono i registri all'inizio; l'uscita è il valore finale di `rax`.

```asm Da Celsius a Fahrenheit
# rdi = 25
lea rax, [rdi + 8*rdi]   # 9 c
cqo                      # il segno di rax riempie rdx
mov rcx, 5
idiv rcx                 # quoziente in rax
add rax, 32
>>> uscita
rax = 77
```

Con $c=25$ si ha $225$, poi $45$, poi $77$. Cinque istruzioni, meno di dieci miliardesimi di secondo, quasi tutti spesi nella divisione.

## Gli errori tipici {#errori}

::: errore Destinazione e sorgente scambiate
`mov rax, rbx` scrive in `rax`. Nella notazione Intel la destinazione viene prima, come in $a=b$. Esiste anche la notazione AT&T, usata da molti strumenti Unix, che la mette per ultima e scrive `%` davanti ai registri. Prima di leggere un listato si guarda quale delle due è in uso.
:::

::: errore Registro sovrascritto prima dell'uso
Per calcolare $x-z$ e $x+z$ con `sub rdi, rsi` e `add rdi, rsi`, la seconda riga lavora su $x-z$ e restituisce $x$. Il valore originale va copiato prima, oppure si usa `lea`, che scrive altrove.
:::

::: errore Divisione con `rdx` non inizializzato
`idiv` usa anche `rdx`. Se contiene qualcosa rimasto da prima, il numero da dividere è un altro, enorme, e il programma si ferma con un errore o dà un risultato assurdo. Prima della divisione va sempre `cqo`.
:::

## Esercizi {#esercizi}

::: esercizio Esecuzione manuale di una sequenza [base]
All'inizio `rax` $=5$ e `rbx` $=2$. Che cosa contengono dopo `add rax, rbx`, `imul rbx, rax`, `sub rbx, 4`, `mov rax, rbx`?
>>> soluzione
**Riga per riga.** `rax` $=7$. `rbx` $=2\cdot7=14$. `rbx` $=10$. `rax` $=10$.
---
**Alla fine.** Tutti e due valgono $10$.
:::

::: esercizio Istruzioni per $a-b+c$ [base]
Scrivi le istruzioni per $y=a-b+c$, con $a$, $b$, $c$ in `rdi`, `rsi`, `rdx` e il risultato in `rax`, lasciando intatti gli ingressi.
>>> soluzione
**Le righe.** `mov rax, rdi`, `sub rax, rsi`, `add rax, rdx`.
---
**Perché la prima.** Senza la copia il risultato distruggerebbe $a$.
:::

::: esercizio Moltiplicazione per dieci con `lea` [medio]
Con due sole istruzioni, e senza `imul`, calcola $10x$ in `rax` da $x$ in `rdi`. Poi fai $7x$.
>>> soluzione
**Dieci.** `lea rax, [rdi + 4*rdi]` dà $5x$, poi `add rax, rax` raddoppia.
---
**Sette.** `lea rax, [8*rdi]` dà $8x$, poi `sub rax, rdi`.
:::

::: esercizio Codifica dei registri [medio]
I registri `rax`, `rcx`, `rdx`, `rbx`, `rsp`, `rbp`, `rsi`, `rdi` hanno i numeri da $0$ a $7$. L'operazione `01` è la somma, `29` la sottrazione. Che istruzioni sono `48 01 D8` e `48 29 F7`? Quali byte ha `add rsi, rax`?
>>> soluzione
**La prima.** `D8` $=11\,011\,000$: sorgente $3$, `rbx`, destinazione $0$, `rax`. È `add rax, rbx`.
---
**La seconda.** `F7` $=11\,110\,111$: sorgente $6$, `rsi`, destinazione $7$, `rdi`. È `sub rdi, rsi`.
---
**L'ultima.** Sorgente `rax` $=000$, destinazione `rsi` $=110$: $11\,000\,110=$ `C6`. I byte sono `48 01 C6`.
:::

::: esercizio Registri necessari per un'espressione [avanzato]
Una formula è un albero: le foglie sono valori da caricare in un registro, i nodi operazioni fra i due rami, che lasciano il risultato in uno dei due registri. Sia $r(t)$ il minimo di registri per calcolare l'albero $t$. Dimostra che se i due rami ne richiedono $p$ e $q$ con $p\neq q$, allora $r=\max(p,q)$, e se $p=q$ ne serve uno in più. Quanti ne vuole $(a+b)\cdot(c+d)$?
>>> soluzione
**Rami diversi.** Sia $p>q$. Si calcola prima il ramo da $p$; resta occupato un registro per il risultato, e ne sono liberi $p-1\ge q$ per l'altro ramo. Bastano $p$, e meno è impossibile.
---
**Rami uguali.** Mentre si calcola il secondo, il risultato del primo occupa un registro: ne servono $q+1$. Con quelli bastano. Mescolare i due calcoli tiene occupati ancora più registri.
---
**L'esempio.** Una foglia ne vuole $1$, $a+b$ ne vuole $2$, e così $c+d$: in tutto $3$. Con sedici registri si calcolano formule con decine di migliaia di foglie, e i compilatori usano questa regola. $\square$
:::

## Hai capito? {#domande}

::: domanda Effetto di `mov` sulla sorgente
Dopo `mov rcx, rdx`, che cosa contiene `rdx`?
( ) Zero. | Spostare un valore, qui, vuol dire copiarlo.
( ) Il vecchio valore di `rcx`. | Sarebbe uno scambio, che richiede altre istruzioni.
(x) Quello che conteneva prima. | Cambia soltanto la destinazione, `rcx`.
:::

::: domanda Stabilità dell'insieme di istruzioni
Un programma compilato dieci anni fa per x86-64 gira su un processore uscito oggi della stessa famiglia. Perché?
( ) Perché i circuiti interni sono rimasti gli stessi. | Sono cambiati molte volte.
(x) Perché l'elenco delle istruzioni e il loro effetto sono rimasti validi. | È ciò che si chiama architettura.
( ) Perché il sistema operativo lo traduce di nuovo. | I suoi byte vengono eseguiti così come sono.
:::

::: domanda Funzione dell'istruzione `lea`
Che cosa fa `lea rax, [rbx + 4*rcx]`?
( ) Copia in `rax` ciò che si trova in memoria all'indirizzo $b+4c$. | Lo farebbe `mov` con le stesse parentesi.
(x) Mette in `rax` il numero $b+4c$. | Calcola l'indirizzo e si ferma lì, senza aprire la memoria.
( ) Somma `rbx` a `rax` quattro volte. | Il valore vecchio di `rax` viene ignorato.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Leggere, decifrare, eseguire, avanzare: il giro del processore.
- Un'istruzione trasforma lo stato: registri, segnalatori, memoria, `rip`.
- In notazione Intel la destinazione è la prima, e `mov` copia.
- L'architettura è il contratto fra i byte di un programma e chi li esegue.
:::

**Prima di questa lezione**: [Macchine a stati finiti](unit:logica-digitale-4), [Interi con segno e complemento a due](unit:rappresentazione-dellinformazione-2).

**Dopo questa lezione**: [Memoria, confronti, cicli](unit:istruzioni-e-assembly-2). Per scrivere programmi più lunghi c'è il laboratorio di assembly di [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/lab.html?linguaggio=assembly).

**Per approfondire**: R. Bryant e D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, capitolo 3.

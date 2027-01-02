---
unit: istruzioni-e-assembly-2
titolo: Memoria, confronti, cicli
sottotitolo: Come si raggiunge il terzo elemento di una lista, e come un salto all'indietro diventa una ripetizione
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Scansione di un vettore
Un sensore ha riempito la memoria con un milione di misure, una dopo l'altra. Bisogna sommarle. Un programma con un milione di righe `add` funzionerebbe, e occuperebbe più posto dei dati. I registri sono sedici. Come si visita una lista lunghissima con un programma corto?
:::

Servono due capacità nuove. La prima è leggere la memoria a un indirizzo **calcolato**, che cambia mentre il programma gira. La seconda è tornare indietro e rifare le stesse righe, finché una condizione dice basta.

## L'idea in parole {#idea}

::: idea Una via con i numeri civici
La memoria è una via lunghissima in cui ogni casa contiene un byte, e il numero civico è il suo **indirizzo**. Un numero di $64$ bit occupa otto case di fila, e il suo indirizzo è quello della prima. In una lista gli elementi abitano uno accanto all'altro: se il primo sta al $4096$, il secondo sta al $4104$, il terzo al $4112$. Per trovare quello di posto $i$ basta un conto, $4096+8i$.
:::

Per ripetere, il postino usa un cartello: «se hai ancora lettere, torna alla casella tre». Il segnalibro del processore si può spostare, e spostarlo all'indietro crea un ciclo.

L'analogia ha due limiti.

- Una casa ha un proprietario e una porta chiusa a chiave. In memoria chiunque abbia l'indirizzo può scrivere, dentro lo spazio del suo programma, e il vicino se ne accorge tardi.
- Il postino vede quando la via finisce. Il processore legge volentieri oltre la fine della lista e trova altri dati, che sembrano numeri come gli altri.

## L'esperimento guidato {#esperimento}

::: previsione Numero di iterazioni di un ciclo
Un ciclo parte con `rcx` $=0$. A ogni giro fa il suo lavoro, poi `inc rcx`, poi `cmp rcx, 4`, poi `jl` verso l'inizio, che salta se $rcx<4$. Quante volte si fa il lavoro?
( ) $3$
(x) $4$
( ) $5$
( ) Per sempre.
>>> esito
Il lavoro si fa con `rcx` uguale a $0,1,2,3$. Dopo il quarto giro `rcx` diventa $4$, il confronto fallisce e si prosegue. Attenzione a un dettaglio: il controllo è **in fondo**, quindi il lavoro si fa almeno una volta anche se la lista è vuota.
:::

::: laboratorio processore
{"scelte":[{"nome":"sommare una lista","codice":[".data","voti: .quad 7, 4, 9, 6",".text","lea rdi, voti","xor eax, eax  # la somma","xor ecx, ecx  # il posto","ciclo:","add rax, [rdi + 8*rcx]","inc rcx","cmp rcx, 4","jl ciclo"],"registri":{}},{"nome":"trovare il più grande","codice":[".data","voti: .quad 7, 4, 9, 6",".text","lea rdi, voti","mov rax, [rdi]","mov rcx, 1","ciclo:","mov rdx, [rdi + 8*rcx]","cmp rdx, rax","jle avanti","mov rax, rdx","avanti:","inc rcx","cmp rcx, 4","jl ciclo"],"registri":{}}]}
---
Segui `rcx` e di' ogni volta quale elemento verrà letto. Nel primo programma cambia il $4$ in un $5$: che cosa si legge dopo la fine della lista? Nel secondo, quante volte si esegue `mov rax, rdx`? Cambia i dati in modo che succeda a ogni giro.
:::

Dieci righe bastano per quattro numeri come per quattro milioni: cambia soltanto il limite del confronto. Il laboratorio trova zeri oltre la fine; su una macchina vera ci sarebbe qualunque cosa.

## Il formalismo {#formalismo}

::: definizione Operando in memoria
Le parentesi quadre indicano il contenuto della memoria a un indirizzo. La forma generale è `[base + scala*indice + scarto]`, dove base e indice sono registri, la scala è $1$, $2$, $4$ o $8$ e lo scarto è un numero fisso. L'indirizzo è $\text{base}+\text{scala}\cdot\text{indice}+\text{scarto}$.
:::

::: lettura Il terzo elemento
{"w":420,"h":196,"items":[{"t":"poly","pts":[[62,74],[134,74],[134,116],[62,116]],"close":true,"c":"muted","w":1.8,"parte":"v"},{"t":"text","p":[98.0,102.0],"s":"7","c":"muted","size":20,"parte":"v"},{"t":"text","p":[98.0,136],"s":"4096","c":"muted","size":14},{"t":"poly","pts":[[134,74],[206,74],[206,116],[134,116]],"close":true,"c":"muted","w":1.8,"parte":"v"},{"t":"text","p":[170.0,102.0],"s":"4","c":"muted","size":20,"parte":"v"},{"t":"text","p":[170.0,136],"s":"4104","c":"muted","size":14},{"t":"poly","pts":[[278,74],[350,74],[350,116],[278,116]],"close":true,"c":"muted","w":1.8,"parte":"v"},{"t":"text","p":[314.0,102.0],"s":"6","c":"muted","size":20,"parte":"v"},{"t":"text","p":[314.0,136],"s":"4120","c":"muted","size":14},{"t":"poly","pts":[[206,74],[278,74],[278,116],[206,116]],"close":true,"c":"force2","w":1.8,"parte":"e"},{"t":"text","p":[242.0,102.0],"s":"9","c":"force2","size":20,"parte":"e"},{"t":"text","p":[242.0,136],"s":"4112","c":"muted","size":14},{"t":"arrow","p":[62,34,62,70],"c":"force","w":2.4,"parte":"b"},{"t":"text","p":[62,26],"s":"rdi = 4096","c":"force","size":16,"parte":"b"},{"t":"arrow","p":[66,160,202,160],"c":"force3","w":2.4,"parte":"i"},{"t":"text","p":[134,182],"s":"rcx = 2,  2 · 8 = 16","c":"force3","size":15,"parte":"i"},{"t":"arrow","p":[242.0,34,242.0,70],"c":"force2","w":2.4,"parte":"e"},{"t":"text","p":[248.0,26],"s":"[rdi + 8*rcx] = 9","c":"force2","size":16,"parte":"e"}]}
---
$$\parte{e}{\texttt{[rdi + 8*rcx]}}\;:\;\parte{b}{4096}+\parte{i}{8\cdot2}=4112$$

[b] $4096$ : la base: l'indirizzo del primo elemento
[i] $8\cdot2$ : l'indice per la grandezza di un elemento, in byte
[e] $4112$ : l'indirizzo dell'elemento di posto $2$, cioè il terzo; leggendolo si trova $9$
[v] $7,4,9,6$ : i dati, uno accanto all'altro, ciascuno lungo otto byte
:::

Quanti byte si leggono lo dice il registro: `rax` ne chiede $8$, `eax` $4$, `ax` $2$, `al` $1$. Per portare un byte in un registro grande si usa `movzx`, che riempie di zeri, oppure `movsx`, che copia il segno. Se la grandezza resta ambigua, come in `[rdi]` $\leftarrow0$, la si scrive: `mov qword ptr [rdi], 0`.

**I segnalatori.** Le operazioni aritmetiche lasciano una traccia in quattro bit: `ZF`, risultato nullo; `SF`, primo bit acceso; `CF`, riporto senza segno; `OF`, traboccamento con il segno. L'istruzione `cmp a, b` calcola $a-b$, **butta il risultato** e tiene i segnalatori. Un salto condizionato li legge.

| Dopo `cmp a, b` | Con il segno | Senza segno |
|---|---|---|
| salta se $a=b$, se $a\neq b$ | `je`, `jne` | `je`, `jne` |
| salta se $a<b$, se $a\le b$ | `jl`, `jle` | `jb`, `jbe` |
| salta se $a>b$, se $a\ge b$ | `jg`, `jge` | `ja`, `jae` |

La `l` sta per *less*, la `b` per *below*. Come si ricava $a<b$ dai segnalatori lo dimostra l'ultimo esercizio di [Interi con segno e complemento a due](unit:rappresentazione-dellinformazione-2): con il segno $SF\neq OF$, senza segno $CF=1$.

::: legge Traduzione di scelte e cicli
- Una **scelta** salta le righe da evitare: confronto, salto con la condizione **contraria**, righe del caso vero, etichetta di uscita.
- Un **ciclo** è un'etichetta, un corpo, un confronto e un salto all'indietro. Per rispettare il caso di zero ripetizioni si salta subito al confronto, posto in fondo.
:::

::: approfondimento Istruzioni vettoriali
Molti processori hanno registri larghi, di $256$ o $512$ bit, che contengono quattro oppure otto numeri affiancati. Una sola istruzione li somma tutti, ciascuno con il suo compagno. Il ciclo che somma un milione di misure può così avanzare di otto alla volta: i giri diventano centoventicinquemila, e in fondo si sommano gli otto parziali. I compilatori lo fanno da soli quando possono dimostrare che il risultato è lo stesso. Con gli interi l'ordine delle somme è indifferente e la prova è facile. Con i numeri in virgola mobile cambiare l'ordine cambia le ultime cifre, e il compilatore chiede il permesso.
:::

## Le dimostrazioni {#dimostrazione}

**Il ciclo somma davvero tutto.** Siano $v_0,\dots,v_{n-1}$ gli elementi, $n\ge1$. Si dimostra una frase vera **ogni volta** che si passa dall'etichetta `ciclo`: «`rax` $=v_0+\dots+v_{k-1}$, dove $k$ è il valore di `rcx`». Una frase così si chiama **invariante**.

**All'inizio** $k=0$ e la somma vuota è $0$: vera. **Un giro** aggiunge $v_k$ a `rax` e porta `rcx` a $k+1$: la frase vale con $k+1$ al posto di $k$. **All'uscita** `rcx` $=n$, e l'invariante dice che `rax` $=v_0+\dots+v_{n-1}$. $\square$

**Il ciclo finisce.** La quantità $n-k$ è un intero positivo all'inizio di ogni giro e cala di uno. Prima o poi vale $0$. Le due prove insieme, invariante e quantità che cala, sono il modo generale di fidarsi di un ciclo. È l'induzione, vestita da programma. $\square$

## Esempi svolti {#esempi}

::: esempio Conteggio di un carattere in una stringa
Un testo è una fila di byte che finisce con uno zero, come si usa in C. L'indirizzo sta in `rdi`. Quante volte compare la lettera «a»?

**Leggere un byte.** `movzx ecx, byte ptr [rdi]`: un byte, allungato con zeri.

**Finire.** `test ecx, ecx` accende `ZF` se il byte è zero, e `je` porta all'uscita.

**Contare.** `cmp ecx, 'a'`, poi `jne` salta l'incremento. Infine `inc rdi`: qui a camminare è l'indirizzo stesso, e un indice è superfluo.
:::

```asm Contare una lettera
.data
frase: .asciz "banana e arancia"
.text
lea rdi, frase
xor eax, eax              # quante finora
ciclo:
movzx ecx, byte ptr [rdi]
test ecx, ecx
je fine                   # zero: il testo è finito
cmp ecx, 'a'
jne avanti
inc rax
avanti:
inc rdi
jmp ciclo
fine:
nop
>>> uscita
rax = 6
```

::: esempio Confronto con segno e senza segno
In `rdi` c'è $-1$ e in `rsi` c'è $1$. Dopo `cmp rdi, rsi`, saltano `jl` e `jb`?

**Con il segno.** $-1<1$: `jl` salta.

**Senza segno.** La stessa fila di bit vale $2^{64}-1$, il numero più grande che ci sia, e `jb` resta fermo. Il confronto è uno; a scegliere la lettura è il salto.

**Un trucco che ne nasce.** Per controllare $0\le i<n$ basta un solo `cmp rdi, rsi` seguito da `jae`: un indice negativo, letto senza segno, è gigantesco e viene respinto insieme a quelli troppo grandi.
:::

## Gli errori tipici {#errori}

::: errore Dimensione degli elementi omessa
`[rdi + rcx]` avanza di un byte alla volta. Su numeri di otto byte legge pezzi di due numeri vicini, e il risultato sembra casuale. La scala dev'essere la grandezza dell'elemento.
:::

::: errore Errore di uno nell'estremo di un ciclo
Una lista di $n$ elementi ha i posti da $0$ a $n-1$. Con `jle` al posto di `jl` si legge anche il posto $n$, che appartiene a qualcun altro. In lettura si ottiene un numero sbagliato; in scrittura si rovinano i dati del vicino, ed è la porta da cui sono entrati molti attacchi informatici.
:::

::: errore Segnalatori alterati prima del salto
Fra `cmp` e il salto che lo usa va messa cautela. Quasi tutte le operazioni aritmetiche riscrivono i segnalatori: un `add` in mezzo fa decidere il salto sulla somma. `mov` e `lea` li lasciano come sono.
:::

## Esercizi {#esercizi}

::: esercizio Indirizzo di un elemento [base]
Una lista di interi da $4$ byte comincia all'indirizzo $2000$. A che indirizzo sta l'elemento di posto $15$? Quale operando lo raggiunge, con la base in `rbx` e l'indice in `rsi`?
>>> soluzione
**L'indirizzo.** $2000+4\cdot15=2060$.
---
**L'operando.** `[rbx + 4*rsi]`, letto in un registro da quattro byte, per esempio `eax`.
:::

::: esercizio Traccia di un ciclo [base]
Con `rax` $=1$ e `rcx` $=5$ si ripete: `add rax, rax`, `dec rcx`, `jne` all'inizio. Quanto vale `rax` alla fine? Quale segnalatore guarda `jne`, e chi lo ha scritto?
>>> soluzione
**Il valore.** Cinque raddoppi: $2^5=32$.
---
**Il segnalatore.** `ZF`, scritto da `dec rcx`: contando all'indietro un `cmp` è superfluo.
:::

::: esercizio Valore assoluto in assembly [medio]
Scrivi le istruzioni che mettono in `rax` il valore assoluto di `rdi`, con un salto. Poi scrivile senza salti, usando `cmovl`, che copia soltanto se la condizione «minore» è vera.
>>> soluzione
**Con un salto.** `mov rax, rdi`, `cmp rax, 0`, `jge fine`, `neg rax`, `fine:`.
---
**Senza.** `mov rax, rdi`, `mov rdx, rdi`, `neg rdx`, `cmp rdi, 0`, `cmovl rax, rdx`.
---
**Una differenza.** La seconda versione calcola sempre l'opposto, e in cambio risparmia al processore di indovinare la strada. Quanto costi indovinare male lo racconta la quarta lezione.
:::

::: esercizio Indirizzo in una tabella bidimensionale [medio]
Una tabella ha $R$ righe e $10$ colonne di interi da $8$ byte, scritta riga dopo riga da `rdi`. L'elemento di riga $i$, in `rsi`, e colonna $j$, in `rdx`, a quale indirizzo sta? Raggiungilo con tre istruzioni.
>>> soluzione
**L'indirizzo.** Prima ci sono $i$ righe da $10$ elementi e poi $j$ elementi: $\text{base}+8(10i+j)$.
---
**Le istruzioni.** `imul rsi, 10`, `add rsi, rdx`, `mov rax, [rdi + 8*rsi]`.
---
**Un'osservazione.** Il numero di righe $R$ è scomparso: per trovare un elemento serve sapere quanto è larga una riga.
:::

::: esercizio Invariante dell'algoritmo di Euclide [avanzato]
Il programma parte con $a$ in `rax` e $b$ in `rbx`, $a,b>0$. Ripete: `cqo`, `idiv rbx`, `mov rax, rbx`, `mov rbx, rdx`, `cmp rbx, 0`, `jne` all'inizio. Trova un invariante, dimostra che il ciclo termina, e di' che cosa contiene `rax` alla fine.
>>> soluzione
**Un giro.** Se $a=qb+r$, la coppia $(a,b)$ diventa $(b,r)$.
---
**L'invariante.** $\operatorname{MCD}(\texttt{rax},\texttt{rbx})$ è sempre quello di partenza: un numero divide $a$ e $b$ se e solo se divide $b$ e $r=a-qb$.
---
**La fine.** `rbx` è un intero mai negativo e cala, perché $r<b$. Quando arriva a $0$ si esce, e $\operatorname{MCD}(\texttt{rax},0)=\texttt{rax}$. $\square$
:::

## Hai capito? {#domande}

::: domanda Effetti dell'istruzione `cmp`
Dopo `cmp rax, rbx`, dove si trova la differenza fra i due registri?
( ) In `rax`. | È l'effetto di `sub`.
(x) Da nessuna parte: ne restano soltanto i segnalatori. | Bastano per ogni confronto.
( ) In memoria, in cima alla pila. | `cmp` scrive soltanto i segnalatori.
:::

::: domanda Registro e contenuto della memoria
`rbx` contiene $5000$. Che differenza c'è fra `mov rax, rbx` e `mov rax, [rbx]`?
( ) Nessuna, le parentesi servono a chi legge. | Cambiano l'istruzione e i suoi byte.
(x) La prima mette in `rax` il numero $5000$, la seconda ciò che si trova in memoria all'indirizzo $5000$. | Le parentesi aprono la casa a quel numero civico.
( ) La seconda scrive in memoria il valore di `rax`. | Per scrivere la memoria va a sinistra: `mov [rbx], rax`.
:::

::: domanda Salto senza segno su un valore negativo
Un programma controlla `cmp rdi, 18` e poi `jb` per respingere i minorenni. Qualcuno passa $-5$. Che cosa succede?
( ) Viene respinto, perché $-5<18$. | Lo farebbe `jl`, che legge con il segno.
( ) Il processore segnala un errore. | Per lui è una fila di bit come le altre.
(x) Passa, perché senza segno $-5$ è un numero enorme. | Vale $2^{64}-5$, ben sopra $18$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Indirizzo di un elemento: base più indice per grandezza in byte.
- `cmp` scrive i segnalatori, il salto li legge; `l` e `g` con il segno, `b` e `a` senza.
- Un ciclo è un salto all'indietro con una condizione.
- Un invariante e una quantità che cala dimostrano che un ciclo è corretto.
:::

**Prima di questa lezione**: [Dal programma alle istruzioni](unit:istruzioni-e-assembly-1), [Induzione forte e principio del minimo](unit:induzione-e-ricorrenze-2).

**Dopo questa lezione**: [Pila e convenzioni di chiamata](unit:istruzioni-e-assembly-3).

**Per approfondire**: R. Bryant e D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, capitolo 3; J. Bentley, *Programming Pearls*, il capitolo sulla correttezza dei programmi.

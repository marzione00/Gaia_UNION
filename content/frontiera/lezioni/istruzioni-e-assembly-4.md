---
unit: istruzioni-e-assembly-4
titolo: Analisi del codice compilato
sottotitolo: Divisioni che spariscono, cicli che diventano formule, scelte senza salti: che cosa accade fra il programma e il processore
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Divisione sostituita da una moltiplicazione
Una funzione in C contiene una riga sola: `return x / 10;`. La si compila con le ottimizzazioni e si guarda il risultato. C'è una moltiplicazione, uno spostamento e il numero $14\,757\,395\,258\,967\,641\,293$. La divisione è scomparsa. Il risultato è giusto per ogni $x$. Come fa una moltiplicazione a dividere per dieci?
:::

Un compilatore moderno conosce molti trucchi di questo genere. Saper leggere ciò che scrive serve a capire perché un programma è veloce o lento, a scoprire che cosa fa un programma di cui manca il sorgente, a fidarsi di una macchina soltanto dopo aver visto le sue prove.

## L'idea in parole {#idea}

::: idea Un traduttore che capisce il senso
Un traduttore scrupoloso rende una frase parola per parola. Uno bravo legge il paragrafo, capisce che cosa vuole dire, e lo riscrive come lo direbbe una persona del posto. Il compilatore senza ottimizzazioni è del primo tipo: ogni variabile ha la sua casella in memoria, ogni riga diventa le sue istruzioni. Con le ottimizzazioni è del secondo: conserva il **significato** e cambia tutto il resto.
:::

Il significato di un programma è ciò che si può osservare da fuori: i valori restituiti, ciò che si scrive su disco o a video. Quante istruzioni si eseguono, e in che ordine, è affare del traduttore.

L'analogia ha due limiti.

- Un traduttore umano indovina le intenzioni. Il compilatore segue le regole del linguaggio alla lettera, e se il programma le viola può trarne conclusioni sorprendenti.
- Una traduzione più corta di solito si legge più in fretta. Un codice con meno istruzioni può essere più lento, se una di loro fa aspettare tutte le altre.

## L'esperimento guidato {#esperimento}

::: previsione Predizione dei salti e dati ordinati
Un programma somma, fra $65\,536$ numeri a caso da $0$ a $255$, quelli da $128$ in su. Poi si ordinano i numeri e si ripete la somma: stesso codice, stesse istruzioni, stesso risultato. Come cambia il tempo?
( ) Resta uguale: le istruzioni sono le stesse.
( ) Cala di qualche per cento.
(x) Diventa molte volte più piccolo.
( ) Aumenta, perché ordinare costa.
>>> esito
Su una macchina di prova si passa da $3{,}8$ a $0{,}26$ miliardesimi di secondo per numero: circa quindici volte. Il processore comincia l'istruzione successiva prima di aver finito quella in corso, e davanti a un salto **scommette** sulla strada. Con i numeri ordinati la scommessa è quasi sempre vinta: prima tutti no, poi tutti sì. Con quelli a caso si perde una volta su due, e ogni volta si butta il lavoro anticipato.
:::

::: laboratorio processore
{"scelte":[{"nome":"dividere per dieci moltiplicando","codice":["mov rax, 0xCCCCCCCCCCCCCCCD","mul rdi  # 128 bit in rdx e rax","mov rax, rdx","shr rax, 3"],"registri":{"rdi":2026}},{"nome":"il massimo senza salti","codice":["mov rax, rdi","cmp rdi, rsi","cmovl rax, rsi"],"registri":{"rdi":7,"rsi":12}},{"nome":"la somma da 1 a n, senza ciclo","codice":["lea rax, [rdi - 1]","lea rcx, [rdi - 2]","imul rax, rcx","shr rax, 1","lea rax, [rax + 2*rdi - 1]"],"registri":{"rdi":100}}]}
---
Nel primo programma guarda `rdx` dopo `mul`: quanto manca al risultato? Prova con altri valori di `rdi` cambiando i registri con una riga `mov rdi, …` in testa. Nel terzo riconosci la formula: che cosa calcola con $n=100$?
:::

Il terzo è ciò che un compilatore scrive al posto di un ciclo che somma $1+2+\dots+n$. Ha riconosciuto la struttura del ciclo e lo ha sostituito con la sua formula chiusa, $\tfrac{(n-1)(n-2)}2+2n-1=\tfrac{n(n+1)}2$.

## Il formalismo {#formalismo}

::: legge Trasformazioni del compilatore
- **Variabili nei registri.** I valori usati spesso restano nei registri, e la memoria si tocca quando serve.
- **Operazioni più economiche.** $31x$ diventa $32x-x$, uno spostamento e una sottrazione; il resto per $8$ diventa `and` con $7$; la divisione per una costante diventa una moltiplicazione.
- **Lavoro fuori dal ciclo.** Ciò che dà lo stesso valore a ogni giro si calcola una volta, prima.
- **Funzioni sciolte.** Il corpo di una funzione breve si copia al posto della chiamata, e spesso si semplifica insieme a ciò che ha intorno.
- **Scelte senza salti.** `cmovl`, `sete` e simili calcolano entrambe le possibilità e ne tengono una.
:::

**La catena di montaggio.** Eseguire un'istruzione richiede più fasi: leggerla, decifrarla, eseguirla, scriverne il risultato. Con quattro squadre al lavoro su quattro istruzioni diverse ne finisce una per colpo di orologio, anche se ciascuna ne impiega quattro. È lo stesso principio del cammino spezzato in tratti di [Memorie sincrone e segnale di orologio](unit:logica-digitale-3).

::: lettura Una scommessa persa
{"w":420,"h":248,"items":[{"t":"text","p":[134.5,28],"s":"1","c":"muted","size":14},{"t":"text","p":[167.5,28],"s":"2","c":"muted","size":14},{"t":"text","p":[200.5,28],"s":"3","c":"muted","size":14},{"t":"text","p":[233.5,28],"s":"4","c":"muted","size":14},{"t":"text","p":[266.5,28],"s":"5","c":"muted","size":14},{"t":"text","p":[299.5,28],"s":"6","c":"muted","size":14},{"t":"text","p":[332.5,28],"s":"7","c":"muted","size":14},{"t":"text","p":[365.5,28],"s":"8","c":"muted","size":14},{"t":"text","p":[398.5,28],"s":"9","c":"muted","size":14},{"t":"text","p":[14,61],"s":"cmp","c":"force","size":15,"a":"start","parte":"c"},{"t":"poly","pts":[[119,43],[150,43],[150,67],[119,67]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[134.5,60],"s":"L","c":"force","size":14,"parte":"c"},{"t":"poly","pts":[[152,43],[183,43],[183,67],[152,67]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[167.5,60],"s":"D","c":"force","size":14,"parte":"c"},{"t":"poly","pts":[[185,43],[216,43],[216,67],[185,67]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[200.5,60],"s":"E","c":"force","size":14,"parte":"c"},{"t":"poly","pts":[[218,43],[249,43],[249,67],[218,67]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[233.5,60],"s":"S","c":"force","size":14,"parte":"c"},{"t":"text","p":[14,91],"s":"jl","c":"force","size":15,"a":"start","parte":"c"},{"t":"poly","pts":[[152,73],[183,73],[183,97],[152,97]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[167.5,90],"s":"L","c":"force","size":14,"parte":"c"},{"t":"poly","pts":[[185,73],[216,73],[216,97],[185,97]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[200.5,90],"s":"D","c":"force","size":14,"parte":"c"},{"t":"poly","pts":[[218,73],[249,73],[249,97],[218,97]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[233.5,90],"s":"E","c":"force","size":14,"parte":"c"},{"t":"poly","pts":[[251,73],[282,73],[282,97],[251,97]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[266.5,90],"s":"S","c":"force","size":14,"parte":"c"},{"t":"text","p":[14,121],"s":"indovinata","c":"force4","size":15,"a":"start","parte":"x"},{"t":"poly","pts":[[185,103],[216,103],[216,127],[185,127]],"close":true,"c":"force4","w":2,"parte":"x"},{"t":"text","p":[200.5,120],"s":"L","c":"force4","size":14,"parte":"x"},{"t":"poly","pts":[[218,103],[249,103],[249,127],[218,127]],"close":true,"c":"force4","w":2,"parte":"x"},{"t":"text","p":[233.5,120],"s":"D","c":"force4","size":14,"parte":"x"},{"t":"text","p":[14,151],"s":"indovinata","c":"force4","size":15,"a":"start","parte":"x"},{"t":"poly","pts":[[218,133],[249,133],[249,157],[218,157]],"close":true,"c":"force4","w":2,"parte":"x"},{"t":"text","p":[233.5,150],"s":"L","c":"force4","size":14,"parte":"x"},{"t":"text","p":[14,181],"s":"giusta","c":"force","size":15,"a":"start","parte":"g"},{"t":"poly","pts":[[251,163],[282,163],[282,187],[251,187]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[266.5,180],"s":"L","c":"force","size":14,"parte":"g"},{"t":"poly","pts":[[284,163],[315,163],[315,187],[284,187]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[299.5,180],"s":"D","c":"force","size":14,"parte":"g"},{"t":"poly","pts":[[317,163],[348,163],[348,187],[317,187]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[332.5,180],"s":"E","c":"force","size":14,"parte":"g"},{"t":"poly","pts":[[350,163],[381,163],[381,187],[350,187]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[365.5,180],"s":"S","c":"force","size":14,"parte":"g"},{"t":"line","p":[250,34,250,196],"c":"force3","w":2,"dash":true,"parte":"s"},{"t":"text","p":[256,208],"s":"qui si sa dove andare","c":"force3","size":14,"parte":"s"},{"t":"text","p":[210,236],"s":"L = leggi  D = decifra  E = esegui  S = scrivi","c":"muted","size":14}]}
---
$$\parte{c}{\texttt{jl}:\;2\to4}\qquad\parte{s}{t=4}\qquad\parte{g}{5}-3=\parte{x}{2}\;\text{colpi persi}$$

[c] $\texttt{jl}$ : il salto entra al colpo $2$ e la sua condizione si conosce quando viene eseguito, al colpo $4$
[s] $t=4$ : la fine del colpo $4$: solo adesso si sa quale strada era giusta
[x] $2$ : le istruzioni cominciate per scommessa, da buttare
[g] $5$ : la prima istruzione giusta parte al colpo $5$, e senza errore sarebbe partita al $3$
:::

Le catene vere hanno da quindici a venti fasi, e una scommessa persa costa altrettanti colpi. Per questo i processori tengono la storia dei salti recenti e indovinano di solito più di nove volte su dieci.

**Chiedere al sistema.** Un programma da solo può soltanto fare conti e muovere dati nella sua memoria. Per scrivere a video, aprire un file o finire deve chiedere al sistema operativo: mette in `rax` il numero del servizio, negli altri registri gli argomenti, ed esegue `syscall`. Su Linux il servizio $1$ scrive e il $60$ termina.

::: approfondimento Esecuzione speculativa e canali laterali
Quando una scommessa è persa, il processore cancella i risultati anticipati dai registri. Nella memoria veloce, la cache, resta però una traccia: i dati letti per sbaglio sono ormai lì. Nel gennaio 2018 diversi gruppi di ricerca resero pubblico che misurando i tempi di lettura si può scoprire quali dati erano stati toccati, e quindi ricostruire informazioni che il programma non aveva il diritto di leggere. Chiamarono gli attacchi Spectre e Meltdown. Il contratto fra programmi e processori era rispettato alla lettera, perché del **tempo** non dice nulla. È stata una lezione su che cosa significhi «lo stesso risultato», e ha cambiato il modo di progettare processori, compilatori e sistemi operativi.
:::

## Le dimostrazioni {#dimostrazione}

**Dividere per dieci moltiplicando.** Sia $m=\dfrac{2^{67}+2}{10}=14\,757\,395\,258\,967\,641\,293$, un intero. Per $0\le x<2^{64}$ si dimostra che $\Big\lfloor\dfrac{m\,x}{2^{67}}\Big\rfloor=\Big\lfloor\dfrac x{10}\Big\rfloor$.

Si sostituisce $m$: $\dfrac{mx}{2^{67}}=\dfrac x{10}+\dfrac{2x}{10\cdot2^{67}}$. Il secondo termine è un errore, mai negativo, e minore di $\dfrac{2\cdot2^{64}}{10\cdot2^{67}}=\dfrac1{40}$. La parte frazionaria di $\tfrac x{10}$ è al più $\tfrac9{10}$. Aggiungendo meno di $\tfrac1{40}$ si resta sotto l'intero successivo, e la parte intera è la stessa. $\square$

**Perché $67$.** `mul` lascia in `rdx` i $64$ bit alti del prodotto, cioè $\lfloor mx/2^{64}\rfloor$, e lo spostamento di $3$ divide per altri $2^3$. Il numero $67=64+3$ è scelto in modo che $m$ stia in un registro e che l'errore resti abbastanza piccolo per ogni $x$. $\square$

## Esempi svolti {#esempi}

::: esempio Ricostruzione di una funzione compilata
Che cosa fa questa funzione, prodotta da un compilatore? `test rsi, rsi`; `jle vuoto`; `xor ecx, ecx`; `xor eax, eax`; `giro:` `add rax, [rdi + 8*rcx]`; `inc rcx`; `cmp rsi, rcx`; `jne giro`; `ret`; `vuoto:` `xor eax, eax`; `ret`.

**Gli argomenti.** Usa `rdi` come base e `rsi` come limite: un indirizzo e un numero, $v$ e $n$.

**Il salto all'indietro.** C'è un ciclo, con `rcx` che va da $0$ a $n-1$, e la scala $8$ dice interi da $64$ bit.

**Il risultato.** `rax` accumula: è la somma degli elementi, e vale $0$ quando $n\le0$. In C: `for (i = 0; i < n; i++) s += v[i];`.
:::

::: esempio Effetto delle ottimizzazioni del compilatore
Lo stesso ciclo compilato senza ottimizzazioni tiene $i$, $s$, $v$ e $n$ sulla pila. A ogni giro il compilatore usato per questa lezione scrive dieci istruzioni, e sette toccano la memoria. Con le ottimizzazioni sono quattro, e la tocca una sola.

**Quando serve la prima versione.** Per cercare un errore riga per riga: ogni variabile ha un indirizzo fisso e il valore si può leggere in ogni momento.

**Quando serve la seconda.** Quando il programma è finito e deve correre.
:::

Il programma seguente mette insieme quasi tutta la stazione: divide più volte per dieci con la moltiplicazione, scrive le cifre dall'ultima alla prima in memoria, e chiede al sistema di mostrarle.

```asm Scrivere un numero a video
.data
cifre: .ascii "....\n"
.text
mov rdi, 2026
lea rsi, cifre
add rsi, 4
mov r8, 0xCCCCCCCCCCCCCCCD
ciclo:
mov rax, rdi
mul r8
shr rdx, 3               # q, il quoziente per dieci
lea rax, [rdx + 4*rdx]
add rax, rax             # 10 q
sub rdi, rax             # il resto: una cifra
add rdi, '0'             # il suo carattere
dec rsi
mov byte ptr [rsi], dil
mov rdi, rdx
test rdi, rdi
jne ciclo
mov rax, 1               # servizio: scrivere
mov rdi, 1               # dove: lo schermo
lea rsi, cifre
mov rdx, 5               # quanti byte
syscall
>>> uscita
2026
rax = 5
```

La prima riga dell'uscita è il numero scritto dal programma. La seconda è `rax` dopo la chiamata al sistema: i byte scritti, cinque con l'a capo.

## Gli errori tipici {#errori}

::: errore Ottimizzazione manuale prematura
Scrivere `x << 3` al posto di `x * 8` rende il programma più oscuro e lascia il codice prodotto identico: il compilatore conosce il trucco. Lo sforzo rende altrove, nella scelta dell'algoritmo e nell'ordine in cui si visitano i dati. Prima di cambiare qualcosa si misura.
:::

::: errore Misura di un calcolo eliminato
Se il risultato di un calcolo va perduto, il compilatore ha il diritto di togliere il calcolo. Molte prove di velocità finiscono per cronometrare un programma vuoto. Il risultato va usato, per esempio stampandolo.
:::

::: errore Tempo stimato dal numero di istruzioni
Una divisione può costare come venti somme, una lettura dalla memoria lontana come duecento, un salto sbagliato come quindici. E quattro istruzioni indipendenti possono finire nello stesso colpo. Il numero di righe è un indizio debole.
:::

## Esercizi {#esercizi}

::: esercizio Dall'assembly alla formula [base]
Una funzione è `mov rax, rdi`, `shl rax, 5`, `sub rax, rdi`, `ret`. Che formula calcola? E `mov rax, rdi`, `and eax, 7`, `ret`?
>>> soluzione
**La prima.** $32x-x=31x$.
---
**La seconda.** Tiene gli ultimi tre bit: il resto di $x$ diviso $8$, per $x\ge0$.
:::

::: esercizio Costo degli errori di predizione [base]
Un ciclo ha un salto per giro. Senza errori ogni giro dura $2$ colpi; una scommessa persa ne aggiunge $16$. Quanto dura in media un giro se si sbaglia una volta su due? E una volta su cento?
>>> soluzione
**Una su due.** $2+0{,}5\cdot16=10$ colpi.
---
**Una su cento.** $2+0{,}01\cdot16=2{,}16$. Il rapporto è circa $4{,}6$: gli stessi conti, su dati più prevedibili.
:::

::: esercizio Divisione per tre con un reciproco [medio]
Per $x$ di $32$ bit senza segno i compilatori calcolano $\lfloor x/3\rfloor$ come $\lfloor mx/2^{33}\rfloor$ con $m=\tfrac{2^{33}+1}3$. Dimostra che è corretto.
>>> soluzione
**$m$ è intero.** $2\equiv-1$ modulo $3$, quindi $2^{33}\equiv-1$ e $2^{33}+1$ è multiplo di $3$.
---
**L'errore.** $\tfrac{mx}{2^{33}}=\tfrac x3+\tfrac x{3\cdot2^{33}}$, e il secondo termine è minore di $\tfrac{2^{32}}{3\cdot2^{33}}=\tfrac16$.
---
**La conclusione.** La parte frazionaria di $\tfrac x3$ è al più $\tfrac23$, e $\tfrac23+\tfrac16<1$: la parte intera resta la stessa. $\square$
:::

::: esercizio Calcolo invariante in un ciclo [medio]
Il ciclo `for (i = 0; i < strlen(s); i++)` esamina un testo di $n$ caratteri, e `strlen` lo percorre tutto per misurarlo. Quanti caratteri si leggono in tutto? Come si riscrive? Perché il compilatore a volte non può farlo da solo?
>>> soluzione
**Il conto.** La lunghezza si misura a ogni controllo, $n+1$ volte: circa $n^2$ letture più le $n$ del corpo. Con $n=10^5$ sono dieci miliardi.
---
**La riscrittura.** Si calcola prima `n = strlen(s)` e si confronta con `n`: circa $2n$ letture.
---
**Il compilatore.** Se il corpo modifica il testo, la lunghezza potrebbe cambiare. Per spostare il conto bisogna dimostrare che resta uguale, e in quel caso la prova manca.
:::

::: esercizio Sostituzione di un ciclo con una formula [avanzato]
Un compilatore sostituisce il ciclo che somma $1^2+2^2+\dots+n^2$ con una formula. Spiega come si può riconoscere che la somma è un polinomio di grado $3$ in $n$ e trovalo dai valori per $n=0,1,2,3$. Perché quattro valori bastano?
>>> soluzione
**Il riconoscimento.** A ogni giro si aggiunge un polinomio di grado $2$ nel contatore. Una successione le cui differenze sono un polinomio di grado $d$ è un polinomio di grado $d+1$.
---
**I valori.** $0,1,5,14$. Le differenze sono $1,4,9$, poi $3,5$, poi $2$.
---
**La formula.** $S(n)=0+1\binom n1+3\binom n2+2\binom n3$. Con $n=4$: $4+18+8=30=1+4+9+16$. Sviluppando si trova $\tfrac{n(n+1)(2n+1)}6$.
---
**Quattro bastano.** Due polinomi di grado al più $3$ che coincidono in quattro punti hanno differenza con quattro radici, quindi nulla. $\square$
:::

## Hai capito? {#domande}

::: domanda Comportamento osservabile
Un compilatore può cambiare l'ordine delle istruzioni di un programma?
(x) Sì, se chi guarda i risultati non può accorgersene. | È la libertà su cui si fondano le ottimizzazioni.
( ) No, l'ordine scritto dal programmatore è vincolante. | È vincolante ciò che si osserva da fuori.
( ) Sì, purché le istruzioni restino nello stesso numero. | Di solito il numero cala molto.
:::

::: domanda Salti prevedibili
Quale salto costa quasi nulla a un processore moderno?
(x) Quello in fondo a un ciclo di mille giri. | Va sempre nello stesso verso, tranne l'ultima volta.
( ) Quello che dipende da un numero estratto a caso. | È il caso peggiore: si sbaglia metà delle volte.
( ) Quello che porta lontano nel programma. | La distanza conta poco rispetto alla prevedibilità.
:::

::: domanda Funzione delle chiamate di sistema
Perché un programma non scrive a video da solo, con una serie di `mov`?
( ) Perché servirebbero troppe istruzioni. | Il numero di istruzioni sarebbe accettabile: manca il permesso.
(x) Perché i dispositivi sono gestiti dal sistema, che accetta richieste e controlla i permessi. | Il programma vede soltanto la propria memoria.
( ) Perché `mov` lavora soltanto fra registri. | `mov` scrive anche in memoria, quella del programma.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un compilatore conserva ciò che si osserva e cambia liberamente il resto.
- Dividere per una costante è moltiplicare per un numero scelto bene e buttare i bit bassi.
- I salti imprevedibili costano; a volte conviene calcolare entrambe le strade.
- Tutto ciò che esce dalla memoria del programma passa da una richiesta al sistema.
:::

**Prima di questa lezione**: [Pila e convenzioni di chiamata](unit:istruzioni-e-assembly-3).

**Dopo questa lezione**: [Principio di località](unit:memoria-e-cache-1). Per provare altri programmi: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/lab.html?linguaggio=assembly).

**Per approfondire**: R. Bryant e D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, capitoli 4 e 5; H. Warren, *Hacker's Delight*.

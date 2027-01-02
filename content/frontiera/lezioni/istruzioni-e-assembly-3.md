---
unit: istruzioni-e-assembly-3
titolo: Pila e convenzioni di chiamata
sottotitolo: La pila ricorda dove tornare, e un accordo dice a chi appartengono i registri
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Indirizzo di ritorno
Una funzione che calcola il massimo fra due numeri viene chiamata da cento punti diversi di un programma. Ogni volta, finito il lavoro, deve tornare proprio al punto da cui è stata chiamata. Come fa a saperlo? E se la funzione ne chiama un'altra, che ne chiama un'altra ancora, o se chiama se stessa?
:::

Un salto normale dimentica da dove è partito. Serve lasciare un biglietto con la via del ritorno, e i biglietti in attesa possono essere molti. Per fortuna si leggono sempre nello stesso ordine: per primo l'ultimo lasciato.

## L'idea in parole {#idea}

::: idea Un vassoio di piatti
Chi cucina due cose insieme mette in pausa la prima, comincia la seconda, la finisce e riprende la prima da dove l'aveva lasciata. Se durante la seconda ne arriva una terza, si fa lo stesso. I lavori in sospeso si impilano: l'ultimo messo in pausa è il primo ripreso. In un processore il vassoio è una zona di memoria chiamata **pila**, e un registro, `rsp`, indica il piatto in cima.
:::

Due mosse bastano per tutto: `push` posa un valore in cima, `pop` lo riprende. Chiamare una funzione vuol dire posare l'indirizzo del ritorno e saltare. Tornare vuol dire riprendere quell'indirizzo e saltarci.

L'analogia ha due limiti.

- Una pila di piatti cresce verso l'alto. Questa cresce verso gli indirizzi **bassi**: a ogni `push` il registro `rsp` diminuisce di $8$.
- I piatti in mezzo sono irraggiungibili. Qui la pila è memoria come l'altra, e una funzione legge e scrive dove vuole, per esempio a `[rsp + 16]`.

## L'esperimento guidato {#esperimento}

::: previsione Profondità della pila in una ricorsione
Una funzione calcola $n!$ chiamando se stessa con $n-1$, fino a $1$. Prima di ogni chiamata posa anche il proprio $n$. Partendo da $n=4$, quanti valori ci sono sulla pila nel momento più alto?
( ) $1$, perché la funzione è una sola.
( ) $4$
(x) $7$
( ) $24$, come il risultato.
>>> esito
Le chiamate aperte insieme sono quattro, per $n=4,3,2,1$, e ognuna ha il suo indirizzo di ritorno. Le prime tre hanno posato anche il loro $n$: $4+3=7$. Poi la pila si svuota in ordine inverso, e il prodotto si forma al ritorno.
:::

::: laboratorio processore
{"scelte":[{"nome":"una chiamata","codice":["mov rdi, 6","call quadrato","mov rbx, rax","jmp fine","quadrato:","mov rax, rdi","imul rax, rdi","ret","fine:","nop"],"registri":{}},{"nome":"il fattoriale di quattro","codice":["mov rdi, 4","call fatt","jmp fine","fatt:","cmp rdi, 1","jg altro","mov rax, 1","ret","altro:","push rdi","dec rdi","call fatt","pop rdi","imul rax, rdi","ret","fine:","nop"],"registri":{}}]}
---
Guarda la pila mentre avanzi. Nel primo esempio, che cosa vi compare al momento di `call`? E che cosa succede a `ret`? Nel secondo conta le celle nel punto più alto, poi segui `rax` durante la discesa. Togli `push rdi` e `pop rdi`: quale risultato esce, e perché?
:::

Togliendo il salvataggio il risultato è $1$. Ogni chiamata usa lo stesso registro `rdi`, e quando le funzioni ritornano vi trovano l'$1$ lasciato dall'ultima. La pila serve anche a questo: dare a ogni chiamata una copia **sua** dei valori.

## Il formalismo {#formalismo}

::: definizione Pila, chiamata, ritorno
- `push a`: `rsp` $\leftarrow$ `rsp` $-8$, poi $a$ si scrive a `[rsp]`.
- `pop a`: $a$ riceve `[rsp]`, poi `rsp` $\leftarrow$ `rsp` $+8$.
- `call f`: posa sulla pila l'indirizzo dell'istruzione **seguente** e salta a $f$.
- `ret`: toglie dalla pila un indirizzo e ci salta.
:::

Lo spazio che una chiamata occupa sulla pila è la sua **cornice**: l'indirizzo di ritorno, i registri salvati, le variabili locali. Per averne posto in più si abbassa `rsp`, con `sub rsp, 32`, e prima di tornare lo si rialza della stessa quantità.

::: lettura Una cornice che nasce e sparisce
{"w":420,"h":232,"items":[{"t":"text","p":[57,24],"s":"prima","c":"ax","size":15},{"t":"rect","p":[12,40,90,34],"c":"muted","o":0.18},{"t":"poly","pts":[[12,40],[102,40],[102,74],[12,74]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[57,62],"s":"chi chiama","c":"ax","size":13},{"t":"arrow","p":[57,104,57,77],"c":"force4","w":2,"parte":"p"},{"t":"text","p":[57,120],"s":"rsp","c":"force4","size":14,"parte":"p"},{"t":"text","p":[159,24],"s":"dopo call","c":"ax","size":15},{"t":"rect","p":[114,40,90,34],"c":"muted","o":0.18},{"t":"poly","pts":[[114,40],[204,40],[204,74],[114,74]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[159,62],"s":"chi chiama","c":"ax","size":13},{"t":"poly","pts":[[114,74],[204,74],[204,108],[114,108]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[159,96],"s":"ritorno","c":"force","size":14,"parte":"r"},{"t":"arrow","p":[159,138,159,111],"c":"force4","w":2,"parte":"p"},{"t":"text","p":[159,154],"s":"rsp","c":"force4","size":14,"parte":"p"},{"t":"text","p":[261,24],"s":"al lavoro","c":"ax","size":15},{"t":"rect","p":[216,40,90,34],"c":"muted","o":0.18},{"t":"poly","pts":[[216,40],[306,40],[306,74],[216,74]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[261,62],"s":"chi chiama","c":"ax","size":13},{"t":"poly","pts":[[216,74],[306,74],[306,108],[216,108]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[261,96],"s":"ritorno","c":"force","size":14,"parte":"r"},{"t":"poly","pts":[[216,108],[306,108],[306,142],[216,142]],"close":true,"c":"force3","w":2,"parte":"s"},{"t":"text","p":[261,130],"s":"rbx salvo","c":"force3","size":14,"parte":"s"},{"t":"poly","pts":[[216,142],[306,142],[306,176],[216,176]],"close":true,"c":"force2","w":2,"parte":"l"},{"t":"text","p":[261,164],"s":"locale","c":"force2","size":14,"parte":"l"},{"t":"arrow","p":[261,206,261,179],"c":"force4","w":2,"parte":"p"},{"t":"text","p":[261,222],"s":"rsp","c":"force4","size":14,"parte":"p"},{"t":"text","p":[363,24],"s":"dopo ret","c":"ax","size":15},{"t":"rect","p":[318,40,90,34],"c":"muted","o":0.18},{"t":"poly","pts":[[318,40],[408,40],[408,74],[318,74]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[363,62],"s":"chi chiama","c":"ax","size":13},{"t":"arrow","p":[363,104,363,77],"c":"force4","w":2,"parte":"p"},{"t":"text","p":[363,120],"s":"rsp","c":"force4","size":14,"parte":"p"}]}
---
$$\parte{p}{\texttt{rsp}}\qquad\parte{r}{\texttt{call}\leftrightarrow\texttt{ret}}\qquad\parte{s}{\texttt{push rbx}\leftrightarrow\texttt{pop rbx}}\qquad\parte{l}{\texttt{sub}\leftrightarrow\texttt{add}}$$

[p] $\texttt{rsp}$ : la cima della pila, che qui è disegnata in basso perché gli indirizzi calano scendendo
[r] $\texttt{call}\leftrightarrow\texttt{ret}$ : l'indirizzo di ritorno: `call` lo posa, `ret` lo riprende
[s] $\texttt{rbx}$ : il valore che apparteneva a chi chiama, messo al sicuro
[l] $\texttt{sub}\leftrightarrow\texttt{add}$ : posto per le variabili locali, restituito prima di uscire
:::

Resta da dividersi i registri. Una funzione scritta in un linguaggio deve poterne chiamare una scritta in un altro, e quindi l'accordo è lo stesso per tutti. Su Linux e macOS, per x86-64, dice così.

| Ruolo | Registri |
|---|---|
| i primi sei argomenti | `rdi`, `rsi`, `rdx`, `rcx`, `r8`, `r9` |
| il risultato | `rax` |
| da restituire come si sono trovati | `rbx`, `rbp`, `r12`, `r13`, `r14`, `r15`, `rsp` |
| liberi: la funzione chiamata può rovinarli | tutti gli altri |

C'è anche una regola di allineamento: al momento di ogni `call` il numero in `rsp` dev'essere multiplo di $16$. Nei nostri esempi la trascuriamo, perché nessuna delle funzioni usa istruzioni che la richiedono; in un programma vero va rispettata.

::: legge Struttura di una funzione
- **Entrata.** Si posano con `push` i registri da restituire che si vogliono usare, e si fa posto alle variabili locali.
- **Corpo.** Prima di chiamare un'altra funzione si mettono al sicuro i valori che servono dopo: in un registro da restituire, oppure sulla pila.
- **Uscita.** Il risultato va in `rax`, si toglie il posto locale, si riprendono i registri in ordine **inverso**, poi `ret`.
:::

::: approfondimento Sovrascrittura dell'indirizzo di ritorno
L'indirizzo di ritorno sta nella stessa memoria delle variabili locali. Se una funzione copia un testo in uno spazio locale di $64$ byte senza controllarne la lunghezza, un testo più lungo prosegue oltre e **riscrive il biglietto**: al momento di `ret` il programma salta dove dice il testo. Nel novembre del 1988 il primo programma che si diffuse da solo su migliaia di computer in rete sfruttava, fra gli altri, un errore di questo tipo. Le difese di oggi sono parecchie: un valore segreto posato accanto all'indirizzo e controllato prima di tornare; la pila segnata come zona da cui è vietato eseguire istruzioni; una seconda pila, custodita dal processore, con le sole vie del ritorno. La prima difesa resta controllare la lunghezza, e i linguaggi più recenti lo fanno da soli.
:::

## Le dimostrazioni {#dimostrazione}

**Il ritorno è quello giusto.** Diciamo che una funzione è **educata** se a `ret` il registro `rsp` ha lo stesso valore dell'entrata e la cella che indica è rimasta intatta. Si dimostra che, se tutte sono educate, ogni `ret` torna subito dopo la `call` corrispondente.

Per induzione sulla profondità delle chiamate annidate. Una funzione che non chiama nessuno trova a `[rsp]` ciò che la sua `call` ha posato, l'indirizzo dell'istruzione seguente, e lì salta. Se una funzione ne chiama altre, ciascuna di loro, per l'ipotesi, torna al posto giusto e lascia `rsp` com'era prima della sua `call`. Le celle più in alto, compreso l'indirizzo di ritorno della prima, restano intatte, perché ogni cornice sta più in basso. Alla fine la prima funzione si trova nel caso semplice. $\square$

**La ricorsione non è speciale.** L'argomento non chiede che le funzioni siano diverse. Una chiamata a se stessa crea una cornice nuova come ogni altra, e basta che la profondità sia finita. $\square$

## Esempi svolti {#esempi}

::: esempio Funzione che chiama un'altra funzione
Scrivi una funzione che riceve $a$ in `rdi` e $b$ in `rsi` e restituisce $a^2+b^2$, chiamando due volte `quadrato`.

**Che cosa va messo al sicuro.** Dopo la prima chiamata servono ancora $b$ e il primo risultato. `quadrato` può rovinare `rsi` e `rax`. Usiamo `rbx`, dopo averlo salvato.

**Il percorso.** $b$ in `rbx`; prima chiamata; il risultato si posa sulla pila; $b$ torna in `rdi`; seconda chiamata; si riprende il primo e si somma; si restituisce `rbx`.
:::

```asm Una funzione che ne chiama un'altra
# rdi = 3, rsi = 4, rbx = 99
call somma
sub rbx, 99              # zero se rbx è tornato com'era
add rax, rbx
jmp fine

somma:
push rbx                 # appartiene a chi chiama
mov rbx, rsi
call quadrato
push rax                 # il primo quadrato
mov rdi, rbx
call quadrato
pop rcx
add rax, rcx
pop rbx
ret

quadrato:
mov rax, rdi
imul rax, rdi
ret

fine:
nop
>>> uscita
rax = 25
```

Il risultato è $25$, e la seconda riga controlla l'educazione: se `rbx` fosse stato rovinato la somma sarebbe un'altra.

::: esempio Memoria di pila occupata
Una funzione ricorsiva occupa $48$ byte per chiamata, ritorno compreso. Lo spazio tipico per la pila di un programma è $8$ MiB. Fino a che profondità può arrivare?

**Il conto.** $8\cdot2^{20}/48\approx174\,000$ chiamate annidate.

**Che cosa succede oltre.** `rsp` esce dalla zona permessa, il processore segnala un accesso proibito e il sistema chiude il programma: è il famoso traboccamento della pila.

**Il rimedio.** Se la chiamata ricorsiva è l'ultima cosa che la funzione fa, la sua cornice ormai è inutile, e `call` seguita da `ret` si può sostituire con un `jmp`. La ricorsione diventa un ciclo e la pila resta ferma.
:::

## Gli errori tipici {#errori}

::: errore Ripristino dei registri in ordine errato
Dopo `push rbx`, `push r12` bisogna scrivere `pop r12`, `pop rbx`. Con l'ordine uguale i due valori si scambiano, la funzione dà il risultato giusto, e a sbagliare più tardi è chi l'ha chiamata.
:::

::: errore Pila sbilanciata
Un `push` senza il suo `pop` fa trovare a `ret` un dato al posto dell'indirizzo, e il programma salta in un punto qualunque. L'errore si manifesta lontano dalla sua causa: contare le entrate e le uscite è la prima verifica.
:::

::: errore Registro volatile dopo una chiamata
Un contatore tenuto in `rcx` sopravvive a `quadrato`, che lo lascia stare. Sostituendo `quadrato` con un'altra funzione il ciclo impazzisce. L'accordo vale più di ciò che si osserva: se il registro è nella lista dei liberi, dopo una chiamata va considerato perso.
:::

## Esercizi {#esercizi}

::: esercizio Esecuzione di `push` e `pop` [base]
Con `rax` $=1$ e `rbx` $=2$ si eseguono `push rax`, `push rbx`, `pop rax`, `pop rbx`. Che cosa contengono i registri? E di quanto è cambiato `rsp`?
>>> soluzione
**I registri.** Il primo `pop` riprende l'ultimo posato, $2$, e lo mette in `rax`. Il secondo mette $1$ in `rbx`: uno scambio.
---
**La pila.** Due discese e due risalite di $8$: `rsp` è tornato com'era.
:::

::: esercizio Registri preservati dal chiamato [base]
Una funzione usa `rax`, `rcx`, `r12` e `r13` e non chiama nessuno. Quali registri deve salvare? In quali trova i suoi due argomenti?
>>> soluzione
**Da salvare.** `r12` e `r13`, che vanno restituiti come si sono trovati. `rax` e `rcx` sono liberi.
---
**Gli argomenti.** In `rdi` e `rsi`.
:::

::: esercizio Massimo di tre numeri con due chiamate [medio]
La funzione `max` restituisce il più grande fra `rdi` e `rsi`. Scrivi `max3`, che riceve tre numeri in `rdi`, `rsi`, `rdx` e la chiama due volte.
>>> soluzione
**Che cosa serve dopo.** Il terzo numero: `rdx` è un registro libero e va messo al sicuro.
---
**Il codice.** `push rdx`, `call max`, `mov rdi, rax`, `pop rsi`, `call max`, `ret`. Il risultato è già in `rax`.
---
**Un risparmio.** Le ultime due righe si riducono a `jmp max`: tornerà lei a chi ha chiamato.
:::

::: esercizio Numero di chiamate di Fibonacci [medio]
La funzione $F(n)$ restituisce $n$ se $n<2$, altrimenti chiama $F(n-1)$ e $F(n-2)$ e somma. Quante chiamate servono in tutto per $F(5)$? Quante cornici sono aperte insieme, al massimo? Perché i due numeri sono così diversi?
>>> soluzione
**Le chiamate.** $C(0)=C(1)=1$ e $C(n)=1+C(n-1)+C(n-2)$: $3,5,9,15$. Quindi $15$.
---
**Le cornici.** Il ramo più lungo è $5,4,3,2,1$: cinque.
---
**Il motivo.** La pila tiene un cammino dell'albero delle chiamate, il tempo li percorre tutti. Il primo cresce come $n$, il secondo come $1{,}618^n$.
:::

::: esercizio Eliminazione della ricorsione in coda [avanzato]
La funzione $p(n,r)$ restituisce $r$ se $n=0$, altrimenti $p(n-1,\,n\cdot r)$. Dimostra che $p(n,1)=n!$, spiega perché la sua chiamata ricorsiva si può trasformare in un salto, e scrivi il ciclo con $n$ in `rdi` e $r$ in `rax`. Perché la versione $n!=n\cdot(n-1)!$ non si presta?
>>> soluzione
**Il valore.** Si dimostra $p(n,r)=n!\cdot r$ per induzione: $p(0,r)=r$, e $p(n,r)=p(n-1,nr)=(n-1)!\cdot nr=n!\,r$. Con $r=1$ si ha $n!$.
---
**Il salto.** Il risultato della chiamata interna è già quello finale: al ritorno resta soltanto un altro ritorno. La cornice si può riusare, cambiando $n$ e $r$ e tornando all'inizio.
---
**Il ciclo.** `ciclo: test rdi, rdi`, `je fine`, `imul rax, rdi`, `dec rdi`, `jmp ciclo`, `fine: ret`.
---
**L'altra versione.** Dopo la chiamata deve ancora moltiplicare per $n$, e quindi conservarlo: la cornice serve ancora. L'argomento $r$ in più porta avanti il lavoro che l'altra lascia al ritorno. $\square$
:::

## Hai capito? {#domande}

::: domanda Valore salvato da `call`
Quale indirizzo finisce sulla pila eseguendo `call f`?
(x) Quello dell'istruzione che segue `call`. | È il punto da cui riprendere.
( ) Quello della funzione $f$. | Quello serve per saltare, e sta nell'istruzione.
( ) Quello di `call` stessa. | Tornando lì la funzione verrebbe chiamata per sempre.
:::

::: domanda Motivazione della struttura a pila
Perché gli indirizzi di ritorno si tengono in una pila, e una coda sarebbe inadatta?
(x) Perché l'ultima funzione chiamata è la prima a finire. | Chi ha chiamato aspetta sempre chi è stato chiamato.
( ) Perché la pila è più veloce da leggere. | Sono la stessa memoria, con la stessa velocità.
( ) Perché le funzioni si chiamano in ordine alfabetico. | L'ordine lo decide il programma mentre gira.
:::

::: domanda Violazione della convenzione di chiamata
Una funzione usa `rbx` senza salvarlo, e i suoi risultati sono giusti. Chi se ne accorge?
( ) La funzione stessa, alla chiamata seguente. | Ricomincia da capo, e `rbx` le serve soltanto durante il lavoro.
( ) Il processore, che ferma il programma. | Il processore ignora l'accordo: vale fra chi scrive programmi.
(x) Chi l'ha chiamata, se teneva qualcosa in `rbx`. | L'accordo gli garantiva di ritrovarlo intatto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- `call` posa la via del ritorno, `ret` la riprende: una pila, perché l'ultimo chiamato finisce per primo.
- Ogni chiamata ha la sua cornice, e per questo la ricorsione funziona.
- Argomenti in `rdi`, `rsi`, `rdx`, `rcx`, `r8`, `r9`; risultato in `rax`; `rbx`, `rbp`, `r12`–`r15` da restituire.
- Una chiamata in fondo alla funzione può diventare un salto.
:::

**Prima di questa lezione**: [Memoria, confronti, cicli](unit:istruzioni-e-assembly-2), [Definizione ricorsiva di una funzione](unit:ricorsione-1).

**Dopo questa lezione**: [Analisi del codice compilato](unit:istruzioni-e-assembly-4).

**Per approfondire**: R. Bryant e D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, capitolo 3.

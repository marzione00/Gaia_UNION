---
unit: macchine-di-turing-3
titolo: Macchina universale e tesi di Church-Turing
sottotitolo: Una tabella è un testo, un testo sta su un nastro, e una macchina sola può leggere quelle delle altre
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Esistenza di una macchina universale
Un frullatore frulla, un ferro stira. Una [macchina di Turing](unit:macchine-di-turing-1) che somma sa soltanto sommare: per moltiplicare se ne costruisce un'altra, con un'altra tabella. Il telefono che hai in tasca fa la calcolatrice, la mappa, il pianoforte, e i circuiti restano gli stessi. Come può una macchina, costruita una volta sola, fare il lavoro di tutte, comprese quelle che nessuno ha ancora pensato?
:::

## L'idea in parole {#idea}

::: idea Il pianista e lo spartito
Un carillon suona una melodia: è nei denti del cilindro, e per cambiarla si cambia il cilindro. Un pianista suona qualunque melodia, purché gli diano uno **spartito**. Lo spartito è carta: si copia, si spedisce, si corregge, se ne scrive uno nuovo. Il pianista ha imparato una cosa sola, difficile e fissa: **leggere spartiti**. La macchina di questa lezione è il pianista. Lo spartito è la tabella di un'altra macchina, scritta sul nastro accanto ai dati.
:::

L'analogia ha due limiti.

- Un pianista interpreta. La macchina universale ripete passo per passo ciò che farebbe l'altra, errori compresi: se quella non si ferma, nemmeno lei.
- Uno spartito parla di note, mai di pianisti. Una tabella scritta sul nastro è un dato come gli altri: la macchina universale può ricevere **sé stessa**.

## L'esperimento guidato {#esperimento}

::: previsione Programma come dato modificabile
La macchina qui sotto è scritta come testo e somma due numeri di trattini. Nella seconda riga cambiamo soltanto il simbolo scritto al posto del $+$: da `1` a `_`. Che cosa lascia sul nastro con `111+11`?
( ) Ancora cinque trattini.
(x) Quattro trattini, con un buco in mezzo.
( ) Nulla: il testo non è più una macchina.
( ) Sei trattini.
>>> esito
Il $+$ diventa una casella vuota, la testina arriva in fondo e cancella l'ultimo trattino: restano $3$ e $1$. Un carattere diverso ha prodotto un'altra macchina, altrettanto precisa. Ogni testo scritto nella forma giusta **è** una macchina.
:::

::: laboratorio turing
{"regole":["cerca 1 : 1 > cerca","cerca + : 1 > fondo","fondo 1 : 1 > fondo","fondo _ : _ < togli","togli 1 : _ = fine"],"parola":"111+11"}
---
Fai la correzione della domanda e premi «Costruisci». Poi scrivi una macchina tua, per esempio una che scambia ogni $1$ con $0$ e ogni $0$ con $1$: bastano tre righe.
:::

Hai appena usato una macchina universale: il laboratorio è un programma solo, e ha eseguito macchine che non conosceva finché non le hai scritte.

## Il formalismo {#formalismo}

**Codificare.** Una macchina è una tabella finita. Si numerano stati e simboli, e ogni riga $\delta(q_i,a_j)=(q_k,a_l,m)$ diventa una parola su un alfabeto fissato una volta per tutte. Mettendo le righe in fila si ottiene la **codifica** $\langle M\rangle$. Con $\langle M,w\rangle$ si indica la coppia formata dalla codifica di $M$ e da un ingresso $w$.

::: legge Macchina universale
Esiste una macchina $U$ che, ricevuta $\langle M,w\rangle$, si comporta come $M$ su $w$: accetta se $M$ accetta, rifiuta se $M$ rifiuta, lavora per sempre se $M$ lavora per sempre.
:::

::: lettura Il banco di lavoro della macchina universale
{"w":478,"h":186,"items":[{"t":"poly","pts":[[16,34],[124,34],[124,130],[16,130]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[70,88],"s":"U","c":"ax","size":26},{"t":"poly","pts":[[196,20],[344,20],[344,54],[196,54]],"close":true,"c":"force2","w":2,"parte":"m"},{"t":"text","p":[270,43],"s":"A 1 : 1 > A","c":"force2","size":16,"parte":"m"},{"t":"arrow","p":[128,82,190,37],"c":"force2","w":2,"parte":"m"},{"t":"text","p":[352,43],"s":"la tabella di M","c":"force2","size":14,"a":"start","parte":"m"},{"t":"poly","pts":[[196,78],[344,78],[344,112],[196,112]],"close":true,"c":"force3","w":2,"parte":"w"},{"t":"text","p":[270,101],"s":"1 1 1 + 1 1","c":"force3","size":16,"parte":"w"},{"t":"arrow","p":[128,82,190,95],"c":"force3","w":2,"parte":"w"},{"t":"text","p":[352,101],"s":"il nastro di M","c":"force3","size":14,"a":"start","parte":"w"},{"t":"poly","pts":[[196,136],[344,136],[344,170],[196,170]],"close":true,"c":"force","w":2,"parte":"q"},{"t":"text","p":[270,159],"s":"A","c":"force","size":16,"parte":"q"},{"t":"arrow","p":[128,82,190,153],"c":"force","w":2,"parte":"q"},{"t":"text","p":[352,159],"s":"lo stato di M","c":"force","size":14,"a":"start","parte":"q"}]}
---
$$U\bigl(\langle\parte{m}{M},\parte{w}{w}\rangle\bigr)=\parte{m}{M}(\parte{w}{w})$$

[m] $M$ : la tabella, scritta come testo: $U$ la legge e la lascia com'è
[w] $w$ : i dati: $U$ li trasforma come farebbe $M$
[q] $q$ : il segnalibro: in quale stato si trova adesso $M$
:::

Il linguaggio $A=\{\langle M,w\rangle: M\text{ accetta }w\}$ è quindi [riconoscibile](unit:macchine-di-turing-2): lo riconosce $U$. Se sia decidibile è un'altra storia, che comincia nella [prossima stazione](unit:indecidibilita-e-riduzioni-1).

::: definizione Tesi di Church e Turing
Tutto ciò che si può calcolare seguendo un procedimento preciso, passo dopo passo, si può calcolare con una macchina di Turing.
:::

È una **tesi**, e resta tale: mette in rapporto un'idea intuitiva, «procedimento», con una definizione. Dimostrarla è impossibile, smentirla si potrebbe, trovando un procedimento chiaro che nessuna macchina sa seguire. In novant'anni ogni proposta seria, funzioni ricorsive, lambda calcolo, macchine a registri, linguaggi di programmazione, calcolatori quantistici, ha calcolato le stesse cose.

| Nella teoria | In un calcolatore |
|---|---|
| $\langle M\rangle$ sul nastro | programma in memoria |
| $w$ | dati |
| $U$ | processore, oppure interprete |
| cambiare $\langle M\rangle$ | installare un programma |

::: approfondimento Primo programma memorizzato
Per far cambiare lavoro ai primi calcolatori elettronici si spostavano cavi e interruttori, per giorni. Nel $1945$ John von Neumann, che conosceva l'articolo di Turing, descrisse una macchina in cui istruzioni e dati stanno nella stessa memoria; Turing ne progettò una sua pochi mesi dopo. Il $21$ giugno $1948$, a Manchester, un prototipo con una memoria di $32$ parole eseguì il primo programma mai conservato in una memoria elettronica: cercava il più grande divisore di $2^{18}$ provando tutti i numeri dall'alto in basso. Rispose $131\,072$ dopo $52$ minuti e tre milioni e mezzo di operazioni. Il programma, scritto da Tom Kilburn, era lungo diciassette istruzioni.
:::

## Le dimostrazioni {#dimostrazione}

Costruiamo $U$ con tre nastri, che si possono poi [ridurre a uno](unit:macchine-di-turing-2).

**I nastri.** Sul primo la codifica $\langle M\rangle$, che non cambia mai. Sul secondo il nastro di $M$, con ogni simbolo $a_j$ scritto come il suo numero. Sul terzo il numero dello stato attuale di $M$.

**Un passo.** $U$ scorre il primo nastro cercando la riga che comincia con lo stato scritto sul terzo e con il simbolo sotto la testina del secondo. Trovata, copia il nuovo simbolo sul secondo, sposta quella testina come dice la riga, copia il nuovo stato sul terzo. Se nessuna riga corrisponde, $M$ si è fermata: $U$ guarda lo stato e risponde.

**Perché basta una tabella finita.** Gli stati di $M$ possono essere milioni, e $U$ ne ha un numero fissato: non li ricorda, li **confronta** cifra per cifra. Sono operazioni come «confronta due numeri» e «copia fino al segno».

**L'invariante.** Dopo ogni giro il secondo e il terzo nastro contengono la configurazione di $M$ dopo un passo in più. All'inizio è vero, ogni giro lo conserva, quindi $U$ si ferma quando si ferma $M$, con la stessa risposta. $\square$

**Il costo.** Un passo di $M$ costa a $U$ una lettura della codifica: $O(\lvert\langle M\rangle\rvert)$. Per una $M$ fissata è una costante: interpretare rallenta di un fattore, e basta.

## Esempi svolti {#esempi}

::: esempio Codifica numerica di una macchina
**Le cifre.** Usiamo $1$ per dare i numeri in trattini e $0$ come separatore. Stati $q_1,q_2,\dots$; simboli $a_1=\sqcup$, $a_2=1$; mosse $m_1=\leftarrow$, $m_2=\rightarrow$, $m_3=\cdot$.

**Una riga.** $\delta(q_1,a_2)=(q_2,a_1,m_2)$ diventa $1\,0\,11\,0\,11\,0\,1\,0\,11$.

**La macchina.** Le righe si separano con $00$, e davanti si mette un $1$ per non perdere cifre iniziali. Il risultato si legge come un numero in binario: **ogni macchina è un numero naturale**, e ogni numero si può interpretare come una macchina, eventualmente senza righe.
:::

Il programma ha una funzione sola, che riceve **un testo**: la macchina, un segno `#`, i dati. Poi riceve anche un numero.

```python Un interprete in quindici righe
def universale(testo, massimo=10_000):
    macchina, dati = testo.split("#")
    nastro, testa, passi = dict(enumerate(dati)), 0, 0
    stato = macchina.split()[0][0]
    while passi < massimo:
        for riga in macchina.split():
            q, letto, scritto, mossa, nuovo = riga
            if (q, letto) == (stato, nastro.get(testa, "_")):
                nastro[testa], stato = scritto, nuovo
                testa += {"<": -1, ">": 1, "=": 0}[mossa]
                passi += 1
                break
        else:
            return "".join(nastro[k] for k in sorted(nastro)).strip("_"), passi
    return "ancora al lavoro", passi

somma = "A11>A A+1>B B11>B B__<C C1_=H"
doppio = "A1X>B B11>B BYY>B B_Y<C C11<C CYY<C CXX>A AYY>A A__=H"
scambia = "A01>A A10>A"
print(universale(somma + "#111+11"))
print(universale(doppio + "#1111"))
print(universale(scambia + "#10110"))
print(universale("A__>A#"))

numero = int.from_bytes(somma.encode(), "big")
print("la somma è il numero", numero)
riletta = numero.to_bytes((numero.bit_length() + 7) // 8, "big").decode()
print(universale(riletta + "#1+1111"))
>>> uscita
('11111', 8)
('XXXXYYYY', 41)
('01001', 5)
('ancora al lavoro', 10000)
la somma è il numero 1757577093126339310073338834460089686176975505409217492774411619482952
('11111', 8)
```

La funzione è scritta una volta, e i lavori arrivano come dati; la seconda macchina raddoppia i trattini, scrivendoli come $X$ e $Y$. Il numero lunghissimo è la macchina che somma: un programma, visto dal nastro, è un numero come un altro.

## Gli errori tipici {#errori}

::: errore Tesi di Church e Turing intesa come teorema
Il teorema è l'esistenza di $U$, e si dimostra. La tesi collega una definizione alla nostra idea di procedimento, e si sostiene con l'esperienza.
:::

::: errore Previsione attribuita alla macchina universale
$U$ esegue, un passo dopo l'altro. Se $M$ lavora per sempre, $U$ resta al lavoro insieme a lei, senza scoprirlo.
:::

::: errore Potenza di calcolo confusa con velocità
Un telefono e un supercalcolatore, con memoria sufficiente, risolvono gli stessi problemi. Cambia il tempo, a volte di un fattore di miliardi, e nella pratica conta moltissimo.
:::

## Esercizi {#esercizi}

::: esercizio Decodifica di una riga di tabella [base]
Con le convenzioni dell'esempio, quale riga di tabella è $11\,0\,1\,0\,1\,0\,11\,0\,1$?
>>> soluzione
**I cinque numeri.** $2,1,1,2,1$.
---
**La riga.** $\delta(q_2,a_1)=(q_1,a_2,m_1)$: nello stato $q_2$, su una casella vuota, scrive $1$, va a sinistra e passa a $q_1$.
:::

::: esercizio Analisi di una macchina assegnata [base]
Nel formato del programma: `A11>B B11>A A__=H`. Su quali ingressi di soli $1$ si ferma nello stato `H`? E sugli altri?
>>> soluzione
**Lunghezza pari.** Passa da `A` a `B` a ogni trattino; se ne trova un numero pari arriva in fondo nello stato `A`, e va in `H`.
---
**Lunghezza dispari.** Arriva in fondo in `B`, dove manca una riga per la casella vuota: si ferma lì. Letta così, `H` vuol dire sì e `B` no.
:::

::: esercizio Numero di programmi di lunghezza limitata [medio]
Quanti testi di al più $1000$ caratteri si possono scrivere con $100$ simboli? Quante macchine diverse, al massimo, hanno una codifica così corta? Perché ne segue che certe parole di $10\,000$ cifre binarie non sono prodotte da nessuna macchina così corta, a partire dal nastro vuoto?
>>> soluzione
**I testi.** Meno di $101^{1000}$, contando il carattere «vuoto» per le lunghezze minori: circa $10^{2004}$.
---
**Le parole.** Quelle di $10\,000$ cifre binarie sono $2^{10000}\approx10^{3010}$.
---
**Il conto.** Ogni macchina produce al più una parola: non bastano. Quasi tutte le parole lunghe sono **incomprimibili**, e nessun programma corto le genera.
:::

::: esercizio Composizione di interpreti [medio]
$U$ esegue $M$ rallentandola di un fattore $20$. Che cosa succede dando a $U$ la codifica di $U$ con la codifica di $M$ e un ingresso? Quanto costa? Dove hai già visto qualcosa di simile?
>>> soluzione
**Il risultato.** $U(\langle U,\langle M,w\rangle\rangle)=U(\langle M,w\rangle)=M(w)$: la risposta è la stessa.
---
**Il costo.** Ogni strato moltiplica per un fattore che dipende dalla codifica eseguita: con $20$ per ciascuno, $400$ volte più lento di $M$.
---
**Nella vita di ogni giorno.** Un programma Python è eseguito dall'interprete, che è un programma eseguito dal processore, a volte dentro una macchina virtuale: strati di macchine universali.
:::

::: esercizio Programma che stampa sé stesso [avanzato]
Scrivi un programma che stampi esattamente il proprio testo, senza leggere file. Suggerimento: dividi il lavoro fra una parte «dati» e una parte che usa i dati **due** volte. Che cosa dice sulle macchine di Turing?
>>> soluzione
**L'ostacolo.** Un `print("...")` dovrebbe contenere sé stesso fra le virgolette, e sarebbe senza fine.
---
**La soluzione.** In Python: `s = 's = %r; print(s %% s)'; print(s % s)`. Il testo `s` serve una volta come ricetta e una come ingrediente: `%r` lo scrive fra virgolette.
---
**Le macchine.** Lo stesso schema dà una macchina che scrive sul nastro la propria codifica. Un programma può quindi **conoscere il proprio testo** e ragionarci sopra: è ciò che servirà per mettere in crisi i giudici di programmi. $\square$
:::

## Hai capito? {#domande}

::: domanda Ingresso della macchina universale
Per eseguire la macchina $M$ sull'ingresso $w$, che cosa c'è sul nastro di $U$?
(x) La tabella di $M$ scritta come parola, e $w$. | La macchina da imitare arriva come un dato.
( ) La risposta di $M$, da controllare. | È ciò che $U$ deve ancora scoprire.
( ) Soltanto $w$: $U$ conosce già tutte le macchine. | $U$ ha una tabella finita, e le macchine sono infinite.
:::

::: domanda Simulazione di macchine con molti stati
$M$ ha un milione di stati, $U$ ne ha qualche centinaio. Come fa $U$ a seguirla?
( ) Raggruppa gli stati di $M$ in poche classi. | Perderebbe informazioni, e la risposta potrebbe cambiare.
( ) È impossibile: per questo serve una $U$ diversa per ogni taglia. | Una sola basta, ed è il punto del teorema.
(x) Tiene sul nastro il numero dello stato, e lo confronta cifra per cifra. | Ciò che cresce sta sul nastro.
:::

::: domanda Confutazione possibile della tesi
Quale scoperta metterebbe in crisi la tesi di Church e Turing?
( ) Un problema che nessuno sa risolvere. | Che manchi un metodo è compatibile con la tesi.
(x) Un procedimento chiaro e ripetibile che risolve un problema impossibile per ogni macchina di Turing. | Sarebbe un calcolo fuori dalla definizione.
( ) Un calcolatore mille volte più veloce. | La tesi parla di che cosa si calcola, il tempo resta fuori.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una macchina è una tabella finita, quindi un testo, quindi un numero.
- Una macchina universale riceve quel testo e i dati, e si comporta come la macchina descritta.
- Programma e dati nella stessa memoria: è l'architettura dei calcolatori.
- La tesi di Church e Turing dice che questa definizione cattura ogni procedimento; un programma può ricevere anche sé stesso.
:::

**Prima di questa lezione**: [Decidibilità e riconoscibilità](unit:macchine-di-turing-2), [Macchine a stati finiti](unit:logica-digitale-4).

**Dopo questa lezione**: [Automi cellulari e castoro operoso](unit:macchine-di-turing-4), [Il problema dell'arresto](unit:indecidibilita-e-riduzioni-1).

**Per approfondire**: M. Davis, *The Universal Computer: The Road from Leibniz to Turing*, 2000; A. M. Turing, *On Computable Numbers*, 1936, sezioni 6 e 7.

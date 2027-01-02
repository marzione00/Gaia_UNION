---
unit: automi-2
titolo: Definizione formale e non determinismo
sottotitolo: Cinque ingredienti, e la costruzione dei sottoinsiemi
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Condizione sul terzultimo simbolo
Vogliamo accettare le parole di $0$ e $1$ in cui il **terzultimo** simbolo è $1$, come $0100$ e $11101$. L'automa legge da sinistra a destra e scopre che la parola è finita soltanto quando è finita. Come può sapere, mentre lo legge, che un certo simbolo sarà il terzultimo?
:::

Se si potesse leggere da destra, il problema sarebbe banale: si salta il primo simbolo, si salta il secondo e si guarda il terzo. Da sinistra ogni $1$ è un candidato, e la conferma arriva solo due simboli dopo.

Questa lezione affronta il problema in due modi. Il primo consiste nel concedere all'automa la possibilità di seguire più strade contemporaneamente: la soluzione diventa brevissima, con quattro stati. Il secondo trasforma quella soluzione in un automa ordinario, deterministico, e ne misura il prezzo. Per farlo con sicurezza serve la definizione formale, che finora abbiamo usato in modo informale.

## L'idea in parole {#idea}

::: idea Seguire tutte le strade insieme
Un automa **non deterministico** può avere, per lo stesso stato e lo stesso simbolo, più frecce oppure nessuna. Quando ce n'è più di una, le percorre tutte. Alla fine la parola è accettata se **almeno una** delle strade termina in uno stato finale.
:::

Per il terzultimo simbolo la strategia è questa. Si resta nello stato iniziale leggendo qualunque cosa. A ogni $1$ si apre anche una strada laterale che scommette: «questo è il terzultimo». La strada laterale legge altri due simboli e arriva in uno stato finale. Se la parola termina proprio lì, la scommessa era giusta. Se la parola continua, la strada si interrompe e altre avranno preso il suo posto.

L'immagine utile è un gruppo di esploratori in un labirinto. A ogni bivio il gruppo si divide e ciascuna parte prosegue per la sua strada. Chi arriva in un vicolo cieco si ferma. La spedizione riesce se almeno un esploratore si trova all'uscita nel momento in cui il tempo scade.

L'analogia ha due limiti.

- In un labirinto gli esploratori aumentano senza limite. In un automa due esploratori che si trovano nello stesso stato faranno sempre le stesse scelte, quindi se ne può tenere uno solo: contano soltanto gli stati occupati, che sono in numero finito.
- Gli esploratori potrebbero scambiarsi informazioni. Le strade di un automa procedono indipendenti, e nessuna sa che cosa hanno letto le altre.

## L'esperimento guidato {#esperimento}

L'osservazione sugli stati occupati suggerisce come fare a meno del non determinismo. Basta un automa ordinario il cui stato sia **l'insieme** degli stati occupati. Con quattro stati di partenza gli insiemi possibili sono $2^4=16$.

::: previsione Numero di stati dopo la determinizzazione
L'automa del laboratorio ha quattro stati e accetta le parole con $1$ al terzultimo posto. Quanti stati avrà l'automa deterministico corrispondente, contando solo quelli che si possono raggiungere?
( ) Quattro, perché il problema è lo stesso.
( ) Cinque, con uno stato per gli errori.
(x) Otto.
( ) Sedici, uno per ogni insieme.
>>> esito
Gli stati raggiungibili sono otto. Lo stato iniziale $q_0$ è sempre occupato, quindi gli insiemi che lo escludono restano fuori. Rimangono $2^3=8$ possibilità, secondo che $q_1$, $q_2$ e $q_3$ siano occupati oppure no. Gli otto stati corrispondono agli ultimi tre simboli letti, che sono proprio ciò che un automa deterministico deve ricordare.
:::

::: laboratorio automi
{"automa":{"alfabeto":"01","finali":["q3"],"delta":{"q0":{"0":"q0","1":["q0","q1"]},"q1":{"0":"q2","1":"q2"},"q2":{"0":"q3","1":"q3"},"q3":{}}},"parola":"11101"}
---
Leggi $11101$ e osserva quanti stati sono attivi a ogni passo. Apri poi «Modifica l'automa» e premi «Rendi deterministico»: conta gli stati e controlla che le parole accettate siano le stesse.
:::

## Il formalismo {#formalismo}

::: definizione Automa finito deterministico
Un automa finito deterministico è una quintupla $M=(Q,\Sigma,\delta,q_0,F)$, dove $Q$ è un insieme finito di stati, $\Sigma$ è un alfabeto finito, $\delta:Q\times\Sigma\to Q$ è la funzione di transizione, $q_0\in Q$ è lo stato iniziale e $F\subseteq Q$ è l'insieme degli stati finali.
:::

La scrittura $\delta:Q\times\Sigma\to Q$ si legge così: $\delta$ riceve una coppia formata da uno stato e da un simbolo e restituisce uno stato, uno solo. Per parlare di parole intere si estende $\delta$ con una definizione ricorsiva. Indichiamo con $\varepsilon$ la parola vuota e con $wa$ la parola $w$ seguita dal simbolo $a$.

::: lettura La transizione su una parola
{"w":440,"h":142,"items":[{"t":"poly","pts":[[112,70.0],[115,74.6],[118,76.9],[121,75.8],[124,71.8],[127,66.9],[130,63.5],[133,63.4],[136,66.5],[139,71.4],[142,75.6],[145,77.0],[148,74.9],[151,70.5],[154,65.7],[157,63.1],[160,63.9],[163,67.8],[166,72.7],[169,76.3],[172,76.8],[175,73.9],[178,69.1],[181,64.7],[184,63.0],[187,64.7],[190,69.1],[193,73.9],[196,76.8],[199,76.3],[202,72.7]],"c":"force","w":2.4,"parte":"w"},{"t":"arrow","p":[202,70,209,70],"c":"force","w":2.4,"head":10,"parte":"w"},{"t":"text","p":[158,48],"s":"w","size":20,"i":true,"c":"force","parte":"w"},{"t":"arrow","p":[272,70,357,70],"c":"accent","w":2.4,"head":10,"parte":"a"},{"t":"text","p":[314,56],"s":"a","size":20,"i":true,"c":"accent","parte":"a"},{"t":"arrow","p":[14,70,46,70],"c":"muted","w":2,"head":10},{"t":"circle","vuoto":true,"p":[80,70,30],"c":"body"},{"t":"text","p":[80,76],"s":"q₀","size":19,"i":true,"c":"ax"},{"t":"circle","vuoto":true,"p":[240,70,30],"c":"force","parte":"w"},{"t":"text","p":[240,76],"s":"p","size":19,"i":true,"c":"force","parte":"w"},{"t":"circle","vuoto":true,"p":[390,70,30],"c":"force2","parte":"r"},{"t":"text","p":[390,76],"s":"?","size":19,"i":false,"c":"force2","parte":"r"},{"t":"text","p":[160,124],"s":"la parola già letta","size":14,"c":"force","parte":"w"},{"t":"text","p":[338,124],"s":"un simbolo in più","size":14,"c":"accent","parte":"a"}]}
---
$$\parte{r}{\hat\delta(q_0,wa)}=\delta(\parte{w}{\hat\delta(q_0,w)},\,\parte{a}{a}),\qquad \hat\delta(q_0,\varepsilon)=q_0$$

Per leggere $wa$ si legge prima $w$, poi si compie una transizione ordinaria.
[r] $\hat\delta(q_0,wa)$ : lo stato raggiunto dopo l'intera parola, quello da trovare
[w] $\hat\delta(q_0,w)$ : lo stato $p$ raggiunto dopo la parte già letta
[a] $a$ : l'ultimo simbolo
:::

La parola $w$ è accettata quando $\hat\delta(q_0,w)\in F$. Il linguaggio riconosciuto è

$$L(M)=\{w\in\Sigma^*\;:\;\hat\delta(q_0,w)\in F\},$$

dove $\Sigma^*$ è l'insieme di tutte le parole finite sull'alfabeto, compresa $\varepsilon$.

::: definizione Automa finito non deterministico
In un automa **non deterministico** la funzione di transizione ha la forma $\delta:Q\times(\Sigma\cup\{\varepsilon\})\to\mathcal P(Q)$, dove $\mathcal P(Q)$ è l'insieme di tutti i sottoinsiemi di $Q$. Una freccia con etichetta $\varepsilon$ si percorre senza leggere alcun simbolo. Una parola è accettata se esiste almeno un percorso, da $q_0$ a uno stato finale, le cui etichette formano la parola.
:::

La differenza sta tutta nel risultato di $\delta$: uno stato nel primo caso, un insieme di stati nel secondo. L'insieme può essere vuoto, e allora il percorso si interrompe.

La **costruzione dei sottoinsiemi** trasforma un automa non deterministico $N$ in uno deterministico $D$ che riconosce lo stesso linguaggio.

::: metodo Costruzione dei sottoinsiemi
1. Lo stato iniziale di $D$ è l'insieme degli stati raggiungibili da $q_0$ con sole frecce $\varepsilon$, compreso $q_0$.
2. Dall'insieme $S$, leggendo $a$, si va nell'insieme di tutti gli stati raggiungibili da qualche elemento di $S$ con una freccia $a$, seguita da eventuali frecce $\varepsilon$.
3. Si ripete per ogni insieme nuovo, finché non ne compaiono altri. L'insieme vuoto, se compare, è un pozzo.
4. Un insieme è finale se contiene almeno uno stato finale di $N$.
:::

## La dimostrazione {#dimostrazione}

::: legge Equivalenza fra automi
Ogni automa finito non deterministico con $n$ stati è equivalente a un automa deterministico con al massimo $2^n$ stati.
:::

**Dimostrazione.** Consideriamo un automa $N$ senza frecce $\varepsilon$; il caso generale si tratta allo stesso modo, aggiungendo a ogni passo gli stati raggiunti senza leggere. Sia $D$ l'automa costruito sopra, con funzione di transizione $\Delta(S,a)=\bigcup_{q\in S}\delta(q,a)$. Dimostriamo per induzione sulla lunghezza di $w$ che

$$\hat\Delta(\{q_0\},w)=\{\text{stati che } N \text{ può raggiungere leggendo } w\}.$$

*Base.* Per la parola vuota entrambi i membri valgono $\{q_0\}$.

*Passo.* Supponiamo l'uguaglianza vera per $w$ e chiamiamo $S$ l'insieme comune. Leggendo $wa$, $N$ può raggiungere uno stato $r$ esattamente quando può raggiungere un certo $q$ leggendo $w$, cioè $q\in S$, e poi $r\in\delta(q,a)$. L'insieme di questi $r$ è $\bigcup_{q\in S}\delta(q,a)=\Delta(S,a)=\hat\Delta(\{q_0\},wa)$.

*Conclusione.* $N$ accetta $w$ se l'insieme degli stati raggiungibili contiene uno stato finale, cioè se $D$ termina in uno dei suoi stati finali. Gli stati di $D$ sono sottoinsiemi di un insieme con $n$ elementi, quindi al massimo $2^n$. $\square$

Il non determinismo rende gli automi più brevi e più facili da progettare, e lascia invariato l'insieme dei linguaggi che si possono riconoscere.

## Esempi svolti {#esempi}

::: esempio Applicazione della costruzione dei sottoinsiemi
L'automa $N$ accetta le parole che finiscono con $01$. Ha gli stati $a$ (iniziale), $b$, $c$ (finale) e le frecce: da $a$ con $0$ verso $a$ e $b$; da $a$ con $1$ verso $a$; da $b$ con $1$ verso $c$. Renderlo deterministico.

**Lo stato iniziale.** $\{a\}$.

**Da $\{a\}$.** Con $0$ si raggiungono $a$ e $b$: $\{a,b\}$. Con $1$ soltanto $a$: $\{a\}$.

**Da $\{a,b\}$.** Con $0$: da $a$ si va in $a$ e $b$, da $b$ non parte alcuna freccia; risultato $\{a,b\}$. Con $1$: da $a$ si va in $a$, da $b$ in $c$; risultato $\{a,c\}$.

**Da $\{a,c\}$.** Con $0$: $\{a,b\}$. Con $1$: $\{a\}$.

**La tabella.**

| Stato | legge $0$ | legge $1$ |
|---|---|---|
| $\{a\}$ (iniziale) | $\{a,b\}$ | $\{a\}$ |
| $\{a,b\}$ | $\{a,b\}$ | $\{a,c\}$ |
| $\{a,c\}$ (finale) | $\{a,b\}$ | $\{a\}$ |

**L'interpretazione.** Tre stati su otto possibili. Dicono, nell'ordine: gli ultimi simboli non hanno ancora avviato la terminazione cercata; l'ultimo simbolo è $0$; gli ultimi due sono $01$.
:::

::: esempio Transizione con parola vuota
Costruire un automa che accetti le parole formate da un certo numero di $0$ seguiti da un certo numero di $1$, eventualmente nessuno: $\varepsilon$, $0$, $011$, $111$.

**Con $\varepsilon$.** Due stati: $p$ legge quanti $0$ si vuole; una freccia $\varepsilon$ porta da $p$ a $q$; $q$, finale, legge quanti $1$ si vuole.

**Lo stato iniziale di $D$.** Da $p$ si raggiunge $q$ senza leggere: $\{p,q\}$, che è finale.

**Le transizioni.** Da $\{p,q\}$ con $0$ si torna in $p$, e quindi in $\{p,q\}$; con $1$ si va in $\{q\}$. Da $\{q\}$ con $1$ si resta in $\{q\}$; con $0$ si va in $\varnothing$. Da $\varnothing$ è impossibile uscire.

**Il risultato.** Tre stati: «ancora $0$», «già cominciati gli $1$», «un $0$ dopo un $1$, parola irrecuperabile».
:::

::: esempio Simulazione senza determinizzazione
Un automa di questo tipo si può usare anche senza costruire tutti i sottoinsiemi. Basta aggiornare, simbolo dopo simbolo, l'insieme degli stati attivi.

```python Tutte le strade insieme
from itertools import product

terzultimo = {
    ("q0", "0"): {"q0"}, ("q0", "1"): {"q0", "q1"},
    ("q1", "0"): {"q2"}, ("q1", "1"): {"q2"},
    ("q2", "0"): {"q3"}, ("q2", "1"): {"q3"},
}

def accetta(delta, iniziale, finali, parola):
    attivi = {iniziale}
    for simbolo in parola:
        attivi = {r for q in attivi for r in delta.get((q, simbolo), set())}
    return bool(attivi & finali)

parole = ["".join(t) for n in range(11) for t in product("01", repeat=n)]
giuste = all(
    accetta(terzultimo, "q0", {"q3"}, w) == (len(w) >= 3 and w[-3] == "1")
    for w in parole
)
print(len(parole), "parole controllate:", giuste)
>>> uscita
2047 parole controllate: True
```

**Il costo.** A ogni simbolo si aggiornano al massimo $n$ stati. Si evita così di costruire un automa con $2^n$ stati, che spesso sarebbe enorme e quasi tutto inutilizzato.
:::

## Gli errori tipici {#errori}

::: errore Non determinismo confuso con casualità
Un automa non deterministico non tira a sorte. Le strade esistono tutte, e la parola è accettata quando ce n'è una che riesce. Dire «accetta con una certa probabilità» descrive un modello diverso, l'automa probabilistico.
:::

::: errore Rifiuto dopo un solo percorso fallito
Per concludere che una parola è rifiutata bisogna verificare che **tutte** le strade falliscano. Per concludere che è accettata ne basta una. Le due conclusioni richiedono controlli diversi, e un percorso fallito da solo lascia la questione aperta.
:::

::: errore Chiusura rispetto alle transizioni vuote omessa
Nella costruzione dei sottoinsiemi, dopo ogni lettura vanno aggiunti gli stati raggiungibili con frecce $\varepsilon$, e lo stesso vale per lo stato iniziale. Chi lo dimentica ottiene spesso un automa che rifiuta la parola vuota quando dovrebbe accettarla.
:::

## Esercizi {#esercizi}

::: esercizio Quintupla dell'automa di parità [base]
Scrivi la quintupla dell'automa della parità della lezione precedente, che accetta le parole con un numero pari di $1$, e calcola $\hat\delta(p,0110)$ applicando la definizione ricorsiva. Chiama $p$ e $d$ gli stati.
>>> soluzione
**La quintupla.** $Q=\{p,d\}$, $\Sigma=\{0,1\}$, $q_0=p$, $F=\{p\}$, con $\delta(p,0)=p$, $\delta(p,1)=d$, $\delta(d,0)=d$, $\delta(d,1)=p$.
---
**Il calcolo.** $\hat\delta(p,0)=p$; $\hat\delta(p,01)=\delta(p,1)=d$; $\hat\delta(p,011)=\delta(d,1)=p$; $\hat\delta(p,0110)=\delta(p,0)=p$.
---
**La conclusione.** $p\in F$, quindi la parola è accettata.
:::

::: esercizio Determinizzazione di un automa a due stati [base]
L'automa non deterministico $N$ ha gli stati $p$ (iniziale) e $q$ (finale), con $\delta(p,0)=\{p\}$, $\delta(p,1)=\{p,q\}$ e nessuna freccia da $q$. Quali parole accetta? Rendilo deterministico.
>>> soluzione
**Il linguaggio.** Si arriva in $q$ leggendo un $1$, e da $q$ è impossibile proseguire. Le parole accettate sono quelle che finiscono con $1$.
---
**La costruzione.** Da $\{p\}$: con $0$ in $\{p\}$, con $1$ in $\{p,q\}$. Da $\{p,q\}$: con $0$ in $\{p\}$, con $1$ in $\{p,q\}$.
---
**Il risultato.** Due stati, con $\{p,q\}$ finale. È l'automa dei numeri dispari in binario.
:::

::: esercizio Necessità di otto stati [medio]
Dimostra che un automa **deterministico** che riconosce le parole con $1$ al terzultimo posto ha almeno otto stati.
>>> soluzione
**L'idea.** Le parole di lunghezza $3$ sono otto. Mostriamo che portano in otto stati diversi.
---
**Due parole diverse.** Siano $u$ e $v$ due parole distinte di lunghezza $3$, che differiscono in una certa posizione $i$, contata da sinistra. In quel posto una ha $1$ e l'altra $0$.
---
**La continuazione.** Aggiungiamo a entrambe $i-1$ zeri. Il simbolo in posizione $i$ diventa il terzultimo: con $i=1$ lo è già, con $i=2$ serve uno zero, con $i=3$ ne servono due.
---
**La contraddizione.** Una delle due parole allungate va accettata e l'altra rifiutata. Se $u$ e $v$ portassero nello stesso stato, anche dopo gli stessi zeri si arriverebbe nello stesso stato, e la risposta sarebbe uguale. Gli stati sono quindi tutti diversi: almeno otto.
:::

::: esercizio Automa per l'unione di due linguaggi [medio]
Siano $N_1$ e $N_2$ due automi che riconoscono $L_1$ e $L_2$, con $m$ e $n$ stati. Costruisci un automa non deterministico per le parole che stanno in almeno uno dei due linguaggi. Quanti stati ha? Confronta con il prodotto di automi della lezione precedente.
>>> soluzione
**La costruzione.** Si aggiunge un nuovo stato iniziale, con due frecce $\varepsilon$ verso i due vecchi stati iniziali. Gli stati finali restano quelli di entrambi.
---
**Perché funziona.** Ogni percorso sceglie all'inizio uno dei due automi e prosegue in quello. Esiste un percorso che riesce se la parola è accettata dal primo oppure dal secondo.
---
**Il conto.** Gli stati sono $m+n+1$. Il prodotto ne richiede fino a $m\cdot n$. In cambio il prodotto resta deterministico e tratta anche la condizione «entrambi».
:::

::: esercizio Complemento e non determinismo [avanzato]
Per riconoscere le parole che un automa **deterministico** rifiuta basta scambiare stati finali e non finali. Spiega perché, e mostra con l'automa dell'esercizio 2 che la stessa operazione fallisce su un automa non deterministico.
>>> soluzione
**Nel caso deterministico.** Ogni parola porta in uno stato solo. Se quello stato era finale, dopo lo scambio diventa non finale, e viceversa. Ogni risposta si capovolge.
---
**L'esempio.** L'automa $N$ con gli stati $p$ e $q$ accetta le parole che finiscono con $1$. Dopo lo scambio diventa finale $p$.
---
**Il controllo.** Leggendo $1$ si possono raggiungere sia $p$ sia $q$. Poiché $p$ è ora finale, la parola $1$ è accettata; ma era accettata anche prima. Il nuovo automa accetta in realtà ogni parola, perché $p$ è sempre raggiungibile.
---
**La ragione.** «Almeno una strada riesce» ha come contrario «tutte le strade falliscono», mentre lo scambio produce «almeno una strada termina fuori dai vecchi stati finali». Per il complemento bisogna prima rendere deterministico l'automa, poi scambiare.
:::

## Hai capito? {#domande}

::: domanda Significato di una transizione vuota
In un automa non deterministico $\delta(q,a)=\varnothing$. Che cosa significa?
( ) L'automa torna allo stato iniziale. | Nessuna regola lo prevede: l'insieme vuoto dice che mancano stati di arrivo.
(x) Le strade che si trovano in $q$ e leggono $a$ si interrompono. | Le altre strade, se ce ne sono, continuano. La parola può ancora essere accettata.
( ) La parola è rifiutata. | Lo sarebbe se questa fosse l'unica strada. Altre strade possono arrivare in uno stato finale.
:::

::: domanda Potenza e concisione del non determinismo
Che cosa aggiunge il non determinismo agli automi finiti?
( ) La possibilità di riconoscere più linguaggi. | La costruzione dei sottoinsiemi dimostra che i linguaggi riconosciuti sono gli stessi.
(x) Descrizioni più brevi, a volte in misura esponenziale. | Per il simbolo in posizione $k$ dal fondo bastano $k+1$ stati; ogni automa deterministico ne richiede almeno $2^k$.
( ) Una lettura più veloce della parola. | La parola si legge in ogni caso un simbolo alla volta, e la simulazione aggiorna più stati a ogni passo.
:::

::: domanda Limite superiore agli stati
Un automa non deterministico ha $10$ stati. Che cosa si può dire dell'automa deterministico più piccolo che riconosce lo stesso linguaggio?
( ) Ha esattamente $1024$ stati. | $1024$ è il massimo. Spesso molti sottoinsiemi sono irraggiungibili o equivalenti fra loro.
( ) Ha almeno $10$ stati. | Potrebbe averne meno: un automa non deterministico può contenere stati superflui.
(x) Ha al massimo $1024$ stati. | I sottoinsiemi di un insieme di $10$ elementi sono $2^{10}=1024$, e la costruzione usa soltanto quelli.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un automa deterministico è una quintupla $(Q,\Sigma,\delta,q_0,F)$; la funzione $\hat\delta$ estende $\delta$ alle parole con una definizione ricorsiva.
- In un automa non deterministico $\delta$ restituisce un insieme di stati, e una parola è accettata se almeno un percorso riesce.
- La costruzione dei sottoinsiemi rende deterministico qualunque automa, con al massimo $2^n$ stati.
- I due modelli riconoscono gli stessi linguaggi. Il non determinismo può essere molto più breve.
- In pratica si può simulare l'automa non deterministico tenendo l'insieme degli stati attivi.
:::

**Prima di questa lezione**: [Automi finiti deterministici](unit:automi-1).

**Dopo questa lezione**: [Espressioni regolari e limiti degli automi](unit:automi-3), con le espressioni regolari e i linguaggi che nessun automa finito riconosce.

**Per provare il codice**: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/lab.html?linguaggio=python).

**Per approfondire**: J. Hopcroft, R. Motwani e J. Ullman, *Automi, linguaggi e calcolabilità*, i capitoli sugli automi finiti; M. Rabin e D. Scott, *Finite Automata and Their Decision Problems* (1959), l'articolo che introdusse il non determinismo.

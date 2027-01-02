---
unit: logica-digitale-1
titolo: Porte logiche
sottotitolo: Con pochi interruttori comandati da altri interruttori si costruisce qualunque decisione
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Comando di una luce da due punti
Una scala ha un interruttore in basso e uno in alto. Ognuno dei due deve accendere e spegnere la stessa lampada, comunque stia l'altro. Collegandoli uno dopo l'altro la lampada si accende soltanto se sono chiusi entrambi. Collegandoli affiancati si spegne soltanto se sono aperti entrambi. Come si fa?
:::

Ogni elettricista conosce la soluzione. Dietro c'è una domanda più grande: quali decisioni si possono affidare a un groviglio di fili? La risposta è «tutte quelle che si possono scrivere in una tavola», e su questa risposta poggia ogni computer.

## L'idea in parole {#idea}

::: idea Un filo è una frase, vera o falsa
Un filo in tensione vuol dire «vero», un filo a zero vuol dire «falso». Un interruttore lascia passare o ferma. Due interruttori in fila lasciano passare se è chiuso il primo **e** il secondo. Due affiancati, se è chiuso il primo **o** il secondo. Le parole della logica diventano modi di disporre i fili.
:::

Il passo che trasforma un impianto elettrico in un calcolatore è uno solo: l'interruttore viene comandato da un altro filo, al posto di una mano. Così l'uscita di un circuito può azionare gli interruttori del successivo, e le decisioni si concatenano. L'interruttore comandato di oggi si chiama **transistor**, e un processore ne contiene miliardi.

L'analogia con le frasi ha due limiti.

- Una frase è vera subito. Un filo impiega un tempo, piccolissimo, a cambiare stato, e quando le porte in fila sono molte il ritardo si sente.
- Vero e falso sono due e basta. La tensione può stare a metà strada, e un buon circuito è fatto in modo da allontanarsi in fretta dalle posizioni di mezzo.

## L'esperimento guidato {#esperimento}

::: previsione Disgiunzione esclusiva
Chiamiamo $a$ e $b$ le posizioni dei due interruttori della scala, $0$ giù e $1$ su. Muovendone uno qualsiasi la lampada deve cambiare. Con tutti e due giù è spenta. Quando è accesa?
( ) Quando almeno uno è su.
(x) Quando sono in posizioni diverse.
( ) Quando sono tutti e due su.
( ) Quando sono in posizioni uguali.
>>> esito
Da $00$, spenta, muoverne uno porta a $01$ o a $10$: accesa. Da lì muovere l'altro porta a $11$: di nuovo spenta. La lampada segue la frase «$a$ e $b$ sono diversi», che i progettisti chiamano **o esclusivo**. È diversa dalla «o» comune proprio nel caso $11$.
:::

::: laboratorio porte
{"vista":"rete","scelte":[{"nome":"la luce delle scale","rete":"nand","valori":[0,0]},{"nome":"uno dei due passa","rete":"scelta","valori":[0,1,0]},{"nome":"una lampada su quattro","rete":"decodificatore","valori":[1,0]}]}
---
Tocca gli ingressi e segui i fili accesi. Nel primo circuito le quattro porte sono tutte uguali: scopri che cosa fa ciascuna. Nel secondo, che cosa decide $s$? Nel terzo, quante uscite sono accese ogni volta, e quale?
:::

Nel primo circuito ogni porta fa la stessa cosa: si spegne soltanto se i suoi due ingressi sono entrambi accesi. Quattro copie di quell'unico pezzo realizzano la luce delle scale. Il secondo è uno scambio ferroviario, il terzo traduce un numero in una scelta: due pezzi che incontreremo in ogni processore.

## Il formalismo {#formalismo}

::: definizione Porta logica
Una **porta** è un circuito con uno o più ingressi e un'uscita, tutti con valore $0$ o $1$, in cui l'uscita dipende soltanto dagli ingressi presenti. Una **rete combinatoria** collega uscite di porte a ingressi di altre porte, senza anelli.
:::

| $a$ | $b$ | $a\land b$ | $a\lor b$ | $a\oplus b$ | $\overline{a\land b}$ | $\overline{a\lor b}$ |
|---|---|---|---|---|---|---|
| $0$ | $0$ | $0$ | $0$ | $0$ | $1$ | $1$ |
| $0$ | $1$ | $0$ | $1$ | $1$ | $1$ | $0$ |
| $1$ | $0$ | $0$ | $1$ | $1$ | $1$ | $0$ |
| $1$ | $1$ | $1$ | $1$ | $0$ | $0$ | $0$ |

In elettronica le colonne si chiamano AND, OR, XOR, NAND e NOR. La barra sopra una formula è la negazione: $\bar a=1-a$.

::: lettura Due modi di disporre due interruttori
{"w":420,"h":212,"items":[{"t":"text","p":[20,24],"s":"in fila: «e»","c":"force","size":15,"a":"start","parte":"e"},{"t":"line","p":[24,62,80,62],"c":"force","w":2,"parte":"e"},{"t":"circle","p":[88,62,3.5],"c":"force","parte":"e"},{"t":"circle","p":[116,62,3.5],"c":"force","parte":"e"},{"t":"line","p":[88,62,116,62],"c":"force","w":3,"parte":"e"},{"t":"line","p":[80,62,88,62],"c":"force","w":2,"parte":"e"},{"t":"line","p":[116,62,124,62],"c":"force","w":2,"parte":"e"},{"t":"text","p":[102,40],"s":"a","c":"force","size":16,"parte":"e"},{"t":"line","p":[124,62,180,62],"c":"force","w":2,"parte":"e"},{"t":"circle","p":[188,62,3.5],"c":"force","parte":"e"},{"t":"circle","p":[216,62,3.5],"c":"force","parte":"e"},{"t":"line","p":[188,62,213,46],"c":"force","w":3,"parte":"e"},{"t":"line","p":[180,62,188,62],"c":"force","w":2,"parte":"e"},{"t":"line","p":[216,62,224,62],"c":"force","w":2,"parte":"e"},{"t":"text","p":[202,40],"s":"b","c":"force","size":16,"parte":"e"},{"t":"line","p":[224,62,317,62],"c":"force","w":2,"parte":"e"},{"t":"circle","p":[330,62,13],"c":"body","parte":"e"},{"t":"poly","pts":[[343.0,62.0],[343.0,60.9],[342.8,59.7],[342.6,58.6],[342.2,57.6],[341.8,56.5],[341.3,55.5],[340.6,54.5],[340.0,53.6],[339.2,52.8],[338.4,52.0],[337.5,51.4],[336.5,50.7],[335.5,50.2],[334.4,49.8],[333.4,49.4],[332.3,49.2],[331.1,49.0],[330.0,49.0],[328.9,49.0],[327.7,49.2],[326.6,49.4],[325.6,49.8],[324.5,50.2],[323.5,50.7],[322.5,51.4],[321.6,52.0],[320.8,52.8],[320.0,53.6],[319.4,54.5],[318.7,55.5],[318.2,56.5],[317.8,57.6],[317.4,58.6],[317.2,59.7],[317.0,60.9],[317.0,62.0],[317.0,63.1],[317.2,64.3],[317.4,65.4],[317.8,66.4],[318.2,67.5],[318.7,68.5],[319.4,69.5],[320.0,70.4],[320.8,71.2],[321.6,72.0],[322.5,72.6],[323.5,73.3],[324.5,73.8],[325.6,74.2],[326.6,74.6],[327.7,74.8],[328.9,75.0],[330.0,75.0],[331.1,75.0],[332.3,74.8],[333.4,74.6],[334.4,74.2],[335.5,73.8],[336.5,73.3],[337.5,72.6],[338.4,72.0],[339.2,71.2],[340.0,70.4],[340.6,69.5],[341.3,68.5],[341.8,67.5],[342.2,66.4],[342.6,65.4],[342.8,64.3],[343.0,63.1],[343.0,62.0]],"close":true,"c":"force","w":2,"parte":"e"},{"t":"line","p":[320.9,52.9,339.1,71.1],"c":"force","w":1.8,"parte":"e"},{"t":"line","p":[320.9,71.1,339.1,52.9],"c":"force","w":1.8,"parte":"e"},{"t":"text","p":[382,68],"s":"a ∧ b","c":"force","size":17,"parte":"e"},{"t":"text","p":[20,116],"s":"affiancati: «o»","c":"force2","size":15,"a":"start","parte":"o"},{"t":"line","p":[24,170,90,170],"c":"force2","w":2,"parte":"o"},{"t":"poly","pts":[[90,170],[90,144],[130,144]],"c":"force2","w":2,"parte":"o"},{"t":"circle","p":[138,144,3.5],"c":"force2","parte":"o"},{"t":"circle","p":[166,144,3.5],"c":"force2","parte":"o"},{"t":"line","p":[138,144,166,144],"c":"force2","w":3,"parte":"o"},{"t":"line","p":[130,144,138,144],"c":"force2","w":2,"parte":"o"},{"t":"line","p":[166,144,174,144],"c":"force2","w":2,"parte":"o"},{"t":"text","p":[152,122],"s":"a","c":"force2","size":16,"parte":"o"},{"t":"poly","pts":[[174,144],[230,144],[230,170]],"c":"force2","w":2,"parte":"o"},{"t":"poly","pts":[[90,170],[90,196],[130,196]],"c":"force2","w":2,"parte":"o"},{"t":"circle","p":[138,196,3.5],"c":"force2","parte":"o"},{"t":"circle","p":[166,196,3.5],"c":"force2","parte":"o"},{"t":"line","p":[138,196,163,180],"c":"force2","w":3,"parte":"o"},{"t":"line","p":[130,196,138,196],"c":"force2","w":2,"parte":"o"},{"t":"line","p":[166,196,174,196],"c":"force2","w":2,"parte":"o"},{"t":"text","p":[152,174],"s":"b","c":"force2","size":16,"parte":"o"},{"t":"poly","pts":[[174,196],[230,196],[230,170]],"c":"force2","w":2,"parte":"o"},{"t":"line","p":[230,170,317,170],"c":"force2","w":2,"parte":"o"},{"t":"circle","p":[330,170,13],"c":"force2","parte":"o"},{"t":"poly","pts":[[343.0,170.0],[343.0,168.9],[342.8,167.7],[342.6,166.6],[342.2,165.6],[341.8,164.5],[341.3,163.5],[340.6,162.5],[340.0,161.6],[339.2,160.8],[338.4,160.0],[337.5,159.4],[336.5,158.7],[335.5,158.2],[334.4,157.8],[333.4,157.4],[332.3,157.2],[331.1,157.0],[330.0,157.0],[328.9,157.0],[327.7,157.2],[326.6,157.4],[325.6,157.8],[324.5,158.2],[323.5,158.7],[322.5,159.4],[321.6,160.0],[320.8,160.8],[320.0,161.6],[319.4,162.5],[318.7,163.5],[318.2,164.5],[317.8,165.6],[317.4,166.6],[317.2,167.7],[317.0,168.9],[317.0,170.0],[317.0,171.1],[317.2,172.3],[317.4,173.4],[317.8,174.4],[318.2,175.5],[318.7,176.5],[319.4,177.5],[320.0,178.4],[320.8,179.2],[321.6,180.0],[322.5,180.6],[323.5,181.3],[324.5,181.8],[325.6,182.2],[326.6,182.6],[327.7,182.8],[328.9,183.0],[330.0,183.0],[331.1,183.0],[332.3,182.8],[333.4,182.6],[334.4,182.2],[335.5,181.8],[336.5,181.3],[337.5,180.6],[338.4,180.0],[339.2,179.2],[340.0,178.4],[340.6,177.5],[341.3,176.5],[341.8,175.5],[342.2,174.4],[342.6,173.4],[342.8,172.3],[343.0,171.1],[343.0,170.0]],"close":true,"c":"force2","w":2,"parte":"o"},{"t":"line","p":[320.9,160.9,339.1,179.1],"c":"body","w":1.8,"parte":"o"},{"t":"line","p":[320.9,179.1,339.1,160.9],"c":"body","w":1.8,"parte":"o"},{"t":"text","p":[382,176],"s":"a ∨ b","c":"force2","size":17,"parte":"o"}]}
---
$$\parte{e}{a\land b}\qquad\qquad\parte{o}{a\lor b}\qquad\qquad a=1,\;b=0$$

[e] $a\land b$ : in fila: basta un interruttore aperto e la corrente si ferma
[o] $a\lor b$ : affiancati: basta un interruttore chiuso e la corrente passa
:::

::: legge Universalità della porta NAND
Con la sola porta NAND si ottengono tutte le altre:

$$\bar a=\overline{a\land a}\qquad a\land b=\overline{\overline{a\land b}}\qquad a\lor b=\overline{\bar a\land\bar b}$$
:::

La terza uguaglianza è la legge di De Morgan, già incontrata in [Connettivi e quantificatori](unit:logica-2). Detta con i fili: negare gli ingressi trasforma due interruttori in fila in due affiancati.

**Dentro la porta.** Nei circuiti moderni si usano due tipi di transistor: uno conduce quando il suo comando è acceso, l'altro quando è spento. Una NAND ne ha quattro. Due del primo tipo, **in fila**, portano l'uscita a zero quando $a$ e $b$ sono accesi. Due del secondo tipo, **affiancati**, la portano alla tensione di alimentazione quando almeno uno è spento. In ogni situazione conduce una metà sola, quindi a riposo la corrente è quasi nulla: si consuma soprattutto quando qualcosa cambia.

Tre reti piccole tornano ovunque.

- La **scelta**, o multiplexer: $y=(\bar s\land a)\lor(s\land b)$. Il segnale $s$ decide quale dei due ingressi passa.
- Il **decodificatore**: $n$ ingressi, $2^n$ uscite, e se ne accende una sola, quella con il numero scritto dagli ingressi.
- Il **confronto** di uguaglianza: un $\oplus$ negato per ogni coppia di bit, e una «e» che le raccoglie.

::: approfondimento Claude Shannon e i circuiti a relè
Nel 1937 le centraline telefoniche erano stanze piene di relè, interruttori mossi da una calamita, e si progettavano a intuito. Claude Shannon aveva ventun anni e lavorava al Massachusetts Institute of Technology. Nella sua tesi mostrò che ogni circuito di relè corrisponde a una formula dell'algebra che George Boole aveva pubblicato nel secolo precedente per studiare il ragionamento. Semplificare la formula significa risparmiare relè, e due circuiti fanno la stessa cosa se le loro formule sono equivalenti. In fondo alla tesi c'è il disegno di un circuito che somma due numeri in base due. Undici anni dopo lo stesso Shannon avrebbe fondato la teoria dell'informazione.
:::

## Le dimostrazioni {#dimostrazione}

**La luce delle scale con quattro NAND.** Sia $m=\overline{a\land b}$, poi $p=\overline{a\land m}$, $q=\overline{m\land b}$ e $y=\overline{p\land q}$. Per De Morgan $y=\bar p\lor\bar q=(a\land m)\lor(m\land b)=m\land(a\lor b)$. È vera quando almeno un ingresso è acceso, $a\lor b$, ed è falso che lo siano tutti e due, $m$. È proprio $a\oplus b$. $\square$

**Tutto con una porta sola.** Ogni tavola si scrive con $\land$, $\lor$ e la negazione: una «e» per ogni riga accesa, e una «o» che le unisce. Le tre uguaglianze della legge sostituiscono ciascuna di queste con delle NAND. Dunque ogni rete combinatoria si può costruire con copie di un pezzo solo. $\square$

**Perché «e» e «o» non bastano.** Accendendo un ingresso in più, l'uscita di una rete fatta soltanto di $\land$ e $\lor$ può accendersi e mai spegnersi: vale per ciascuna porta, e quindi per la loro composizione. La negazione si spegne quando l'ingresso si accende, e resta irraggiungibile. $\square$

## Esempi svolti {#esempi}

::: esempio Formula di un allarme
Una sirena deve suonare se il pulsante di emergenza $p$ è premuto, oppure se l'impianto è inserito, $i$, e si apre la porta $d$ o la finestra $f$. Scrivi la formula e conta le porte a due ingressi.

**La formula.** $y=p\lor\big(i\land(d\lor f)\big)$.

**Le porte.** Due «o» e una «e»: tre. Distribuendo si otterrebbe $p\lor(i\land d)\lor(i\land f)$, equivalente, con quattro porte. Raccogliere un fattore comune fa risparmiare materiale.

**Una prova.** $p=0$, $i=1$, $d=0$, $f=1$: suona. Con $i=0$ tace, a meno che si prema $p$.
:::

::: esempio Realizzazione di OR e XOR con NAND
Quante NAND servono per $a\lor b$? E per $a\oplus b$ applicando meccanicamente le sostituzioni?

**La «o».** $\bar a$ e $\bar b$ ne chiedono una ciascuna, e una terza le unisce: tre.

**L'o esclusivo.** Da $(a\land\bar b)\lor(\bar a\land b)$ si contano due negazioni, due «e» da due NAND e una «o» da tre: nove. Due negazioni di seguito si cancellano, e si scende a cinque. La soluzione con quattro richiede un'idea in più, il filo $m$ usato due volte.
:::

Il programma cerca, per ogni decisione possibile su due ingressi, il minimo numero di NAND: prova tutti i circuiti con una porta, poi con due, e così via.

```python Quante NAND per ogni funzione
nomi = {0b1100: "non a", 0b0001: "a e b", 0b0111: "a o b", 0b0110: "a diverso da b",
        0b1001: "a uguale a b", 0b1000: "né a né b", 0b1110: "nand"}
a, b = 0b0011, 0b0101
costo = {a: 0, b: 0}
circuiti = {frozenset([a, b])}
porte = 0
while len(costo) < 16:
    porte += 1
    nuovi = set()
    for fili in circuiti:
        for x in fili:
            for y in fili:
                z = 0b1111 & ~(x & y)
                nuovi.add(fili | {z})
                costo.setdefault(z, porte)
    circuiti = nuovi
for f, nome in nomi.items():
    print(format(f, "04b"), costo[f], nome)
print("funzioni:", len(costo), "massimo:", max(costo.values()))
>>> uscita
1100 1 non a
0001 2 a e b
0111 3 a o b
0110 4 a diverso da b
1001 5 a uguale a b
1000 4 né a né b
1110 1 nand
funzioni: 16 massimo: 5
```

Ogni funzione è una colonna di quattro cifre, una per riga della tavola. Le decisioni possibili su due ingressi sono sedici, e la più costosa è «uguale», con cinque porte. La ricerca conferma che per la luce delle scale quattro è il minimo.

## Gli errori tipici {#errori}

::: errore Disgiunzione inclusiva ed esclusiva
Nel linguaggio di ogni giorno «caffè o tè» di solito esclude tutti e due. La porta OR è accesa anche con entrambi gli ingressi accesi. Quando il testo vuole l'esclusione serve $\oplus$, e conviene chiederlo a chi scrive la richiesta.
:::

::: errore Negazione distribuita su una congiunzione
$\overline{a\land b}$ e $\bar a\land\bar b$ sono diverse: con $a=1$, $b=0$ la prima vale $1$ e la seconda $0$. Quando la barra si divide, il segno sotto cambia: $\overline{a\land b}=\bar a\lor\bar b$.
:::

::: errore Ingresso non collegato
Un ingresso scollegato è indeciso: assume una tensione qualunque, e il circuito funziona a giorni alterni. Due uscite collegate allo stesso filo sono il guaio opposto, perché quando dicono cose diverse creano un corto circuito. Ogni filo ha esattamente una porta che lo comanda.
:::

## Esercizi {#esercizi}

::: esercizio Analisi di una rete di porte [base]
Calcola $y=\overline{(a\lor b)}\lor(a\land b)$ per i quattro casi. Come si descrive a parole?
>>> soluzione
**I casi.** $00$: $1\lor0=1$. $\;01$: $0\lor0=0$. $\;10$: $0$. $\;11$: $0\lor1=1$.
---
**A parole.** È accesa quando $a$ e $b$ sono uguali: la negazione di $a\oplus b$.
:::

::: esercizio Consenso al funzionamento di un forno [base]
Un forno a microonde scalda se il timer è attivo, $t$, e lo sportello è chiuso, $c$. La lampada interna è accesa quando scalda oppure quando lo sportello è aperto. Scrivi le due formule e semplifica la seconda.
>>> soluzione
**Le formule.** $r=t\land c$ e $\ell=(t\land c)\lor\bar c$.
---
**La semplificazione.** Se $c=0$ vale $1$, se $c=1$ vale $t$: dunque $\ell=t\lor\bar c$. Una porta in meno, stessa tavola.
:::

::: esercizio Selettore a quattro ingressi [medio]
Con le scelte a due ingressi, $y=(\bar s\land a)\lor(s\land b)$, costruisci una scelta fra quattro ingressi $x_0,x_1,x_2,x_3$ comandata da due bit $s_1s_0$. Quante ne servono? E fra $2^n$ ingressi?
>>> soluzione
**Il torneo.** Due scelte comandate da $s_0$: una fra $x_0$ e $x_1$, una fra $x_2$ e $x_3$. Una terza, comandata da $s_1$, sceglie fra le due uscite.
---
**Quante.** Ogni scelta elimina un concorrente: ne servono $3$, e in generale $2^n-1$, disposte su $n$ livelli.
:::

::: esercizio Comando di una luce da tre punti [medio]
Una casa ha tre piani e un interruttore per piano; ognuno deve cambiare lo stato della lampada. Trova la formula. Quando è accesa la lampada con $n$ interruttori?
>>> soluzione
**La formula.** $y=a\oplus b\oplus c$. Cambiare un ingresso di un $\oplus$ ne cambia sempre l'uscita, e il cambio si trasmette fino in fondo.
---
**Con $n$.** Partendo da tutti giù e lampada spenta, ogni interruttore alzato la fa cambiare: è accesa quando quelli su sono in numero **dispari**. Lo stesso circuito controlla se un byte è arrivato con un errore: è il bit di parità.
:::

::: esercizio Universalità della porta NOR [avanzato]
Dimostra che la porta NOR, $\overline{a\lor b}$, basta da sola a costruire ogni rete. Poi dimostra che $\oplus$ da sola, anche con le costanti $0$ e $1$ a disposizione, è insufficiente.
>>> soluzione
**La NOR.** $\bar a=\overline{a\lor a}$, $\;a\lor b=\overline{\overline{a\lor b}}$, $\;a\land b=\overline{\bar a\lor\bar b}$. Con negazione, «e», «o» si scrive ogni tavola.
---
**L'o esclusivo.** Componendo $\oplus$ e costanti si ottiene sempre un $\oplus$ di alcuni ingressi, più eventualmente $1$: aggiungerne un altro lascia la forma.
---
**Che cosa manca.** Su due ingressi queste funzioni sono accese in $0$, $2$ oppure $4$ righe su quattro. La «e» è accesa in una riga sola, quindi è irraggiungibile. $\square$
:::

## Hai capito? {#domande}

::: domanda Comando a due mani
Una pressa si muove soltanto se l'operaio preme due pulsanti lontani, uno per mano. Quale porta li unisce?
(x) AND | Serve che siano premuti il primo e il secondo.
( ) OR | Con un pulsante solo la pressa partirebbe, e l'altra mano sarebbe in pericolo.
( ) XOR | Partirebbe proprio quando ne è premuto uno solo.
:::

::: domanda XOR con un ingresso costante
In una porta XOR un ingresso è collegato sempre a $1$. Che cosa fa la porta all'altro?
( ) L'uscita resta accesa. | Sarebbe il comportamento di una OR.
( ) Lo lascia com'è. | Succede con l'ingresso fisso a $0$.
(x) Lo nega. | $a\oplus1$ vale $1$ quando $a=0$ e $0$ quando $a=1$.
:::

::: domanda Significato di porta universale
Che cosa vuol dire che la NAND è universale?
(x) Che con abbastanza copie si ottiene ogni tavola di verità. | Da lei nascono negazione, «e» e «o».
( ) Che una sola NAND realizza ogni funzione. | Una sola ne realizza una; le altre vogliono più copie.
( ) Che ogni circuito fatto di NAND è il più piccolo possibile. | Con altre porte spesso ne servono meno.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- In fila è «e», affiancati è «o»; un transistor è un interruttore comandato da un filo.
- L'uscita di una rete combinatoria dipende soltanto dagli ingressi presenti.
- La NAND basta a costruire tutto; $\land$ e $\lor$ senza negazione no.
- Scelta e decodificatore sono i due pezzi con cui un processore smista i dati.
:::

**Prima di questa lezione**: [Connettivi e quantificatori](unit:logica-2), [Numerazione binaria](unit:rappresentazione-dellinformazione-1).

**Dopo questa lezione**: [Tavole di verità e sintesi dei circuiti](unit:logica-digitale-2).

**Per approfondire**: N. Nisan e S. Schocken, *The Elements of Computing Systems*, capitolo 1; C. Shannon, *A Symbolic Analysis of Relay and Switching Circuits*, 1938.

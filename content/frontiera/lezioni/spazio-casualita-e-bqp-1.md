---
unit: spazio-casualita-e-bqp-1
titolo: Complessità in spazio
sottotitolo: Il tempo passa una volta sola, la memoria si cancella e si riusa. Per questo vale molto di più
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ricerca completa di un gioco in poca memoria
Vuoi sapere se a tris chi comincia può sempre vincere. Decidi di guardare **tutte** le partite possibili: sono $255\,168$. Un amico ti offre un magazzino di fogli per scriverle. Ti servono davvero? E se il gioco fosse più grande, e le partite un miliardo di miliardi?
:::

Finora abbiamo misurato gli algoritmi in passi. Qui li misuriamo in **caselle**: quanta memoria usano, contando ogni casella una volta sola, anche se viene riscritta mille volte.

## L'idea in parole {#idea}

::: idea La lavagna e il calendario
Un giorno passato si strappa dal calendario, e quel foglio non serve più. Una lavagna si cancella e si riusa domani, per tutto l'anno. Con una lavagna piccola e molta pazienza si fanno conti lunghissimi, perché ogni riga serve tante volte. Per guardare tutte le partite di tris basta ricordare **quella in corso**, al più nove mosse: quando finisce, si cancella l'ultima mossa e si prova la seguente.
:::

L'analogia ha due limiti.

- La lavagna piccola fa perdere tempo, perché si rifanno conti già cancellati. Memoria e tempo si scambiano, e chi progetta sceglie il punto.
- Una lavagna finita ammette un numero finito di disegni. Prima o poi se ne ripete uno, e da lì il conto gira in tondo: anche la pazienza ha un limite.

## L'esperimento guidato {#esperimento}

::: previsione Ordine dei quantificatori in un gioco
Anna vuole che $x$ e $y$ siano uguali, Bruno che siano diverse. Ognuno sceglie il valore di una delle due. Chi vince?
( ) Sempre Anna.
( ) Sempre Bruno.
( ) Chi sceglie per primo.
(x) Chi sceglie per ultimo.
>>> esito
Chi arriva secondo vede il valore dell'altro e si regola. «Per ogni $y$ esiste $x$» è vero, «esiste $x$ per ogni $y$» è falso: la formula è la stessa, e cambia soltanto l'ordine dei quantificatori.
:::

::: laboratorio classi
{"vista":"gioco","scelte":[{"nome":"tre turni, vince il falso","formula":"(x | y) & (!x | z) & (y | !z)","ordine":[["E","x"],["A","y"],["E","z"]]},{"nome":"tre turni, vince il vero","formula":"(x | !y) & (y | z) & (!y | !z)","ordine":[["E","x"],["A","y"],["E","z"]]},{"nome":"per ogni y esiste x","formula":"x <-> y","ordine":[["A","y"],["E","x"]]},{"nome":"esiste x per ogni y","formula":"x <-> y","ordine":[["E","x"],["A","y"]]}],"passo":0}
---
Avanza un passo alla volta e guarda i due contatori: i finali visti crescono, i valori da ricordare restano pochi. Quanti sarebbero, con venti turni?
:::

## Il formalismo {#formalismo}

La **memoria** usata da una macchina è il numero di caselle in cui scrive. L'ingresso si può rileggere quante volte si vuole, e le sue caselle restano fuori dal conto.

::: definizione Classi PSPACE e L
**PSPACE** raccoglie i problemi che si decidono con una memoria limitata da un polinomio in $n$, senza limiti di tempo. **L** raccoglie quelli per cui bastano $c\log n$ caselle.
:::

Con $c\log n$ caselle si tiene un numero fisso di **posizioni** nell'ingresso: alcuni segnalibri, e nient'altro.

::: legge Relazioni fra tempo e spazio
In $t$ passi si scrivono al più $t$ caselle. Con $s\ge\log n$ caselle, un calcolo che si ferma dura al più $2^{cs}$ passi. Quindi

$$L\subseteq P\subseteq NP\subseteq PSPACE\subseteq EXP.$$
:::

::: lettura Quanti disegni ha una lavagna
{"w":400,"h":156,"items":[{"t":"poly","pts":[[120,60],[164,60],[164,104],[120,104]],"close":true,"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[142.0,89.7],"s":"0","c":"force2","size":22,"parte":"c"},{"t":"poly","pts":[[164,60],[208,60],[208,104],[164,104]],"close":true,"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[186.0,89.7],"s":"1","c":"force2","size":22,"parte":"c"},{"t":"poly","pts":[[208,60],[252,60],[252,104],[208,104]],"close":true,"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[230.0,89.7],"s":"1","c":"force2","size":22,"parte":"c"},{"t":"poly","pts":[[252,60],[296,60],[296,104],[252,104]],"close":true,"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[274.0,89.7],"s":"0","c":"force2","size":22,"parte":"c"},{"t":"poly","pts":[[296,60],[340,60],[340,104],[296,104]],"close":true,"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[318.0,89.7],"s":"1","c":"force2","size":22,"parte":"c"},{"t":"poly","pts":[[340,60],[384,60],[384,104],[340,104]],"close":true,"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[362.0,89.7],"s":"0","c":"force2","size":22,"parte":"c"},{"t":"arrow","p":[274,146,274,108],"c":"force","w":2.8,"parte":"p"},{"t":"text","p":[286,142],"s":"testina","c":"force","size":14,"a":"start","parte":"p"},{"t":"arrow","p":[120,44,384,44],"c":"force2","w":2},{"t":"arrow","p":[384,44,120,44],"c":"force2","w":2},{"t":"text","p":[252,32],"s":"s caselle","c":"force2","size":15,"parte":"c"},{"t":"poly","pts":[[20,58],[88,58],[88,106],[20,106]],"close":true,"c":"force3","w":2.4,"parte":"q"},{"t":"text","p":[54,90],"s":"q","c":"force3","size":22,"parte":"q"},{"t":"text","p":[54,126],"s":"stato","c":"force3","size":14,"parte":"q"}]}
---
$$\text{situazioni}=\parte{q}{|Q|}\cdot\parte{p}{s}\cdot\parte{c}{2^{s}}$$

[q] $|Q|$ : gli stati della macchina
[p] $s$ : i posti in cui può stare la testina
[c] $2^s$ : i contenuti possibili di $s$ caselle con due simboli
:::

::: definizione Formule con quantificatori
Una formula come $\exists x\,\forall y\,\exists z\;\varphi(x,y,z)$, senza variabili libere, è vera o falsa. Il problema **TQBF** chiede quale dei due casi vale.
:::

::: legge Completezza di TQBF
TQBF è **PSPACE-completo**: sta in PSPACE, e ogni problema di PSPACE vi si riduce in tempo polinomiale.
:::

Il certificato di SAT è un elenco di valori. Per un gioco serve una **strategia**, cioè una risposta a ogni mossa dell'altro, e scriverla per intero può richiedere uno spazio enorme. È la ragione per cui si pensa che PSPACE sia più grande di NP. Nessuno lo ha dimostrato: è aperto persino se sia diversa da P.

::: approfondimento Geografia generalizzata
Uno dice «Napoli», l'altro deve dire una città che cominci con I, e così via senza ripetizioni; perde chi resta senza parole. Su un atlante qualunque, sapere chi vince è un problema PSPACE-completo, come lo sono le versioni ingrandite di molti giochi da tavolo. Il legame fra tempo e memoria ha avuto una sorpresa recente. Dal $1975$ si sapeva risparmiare soltanto un pochino di memoria rispetto al tempo. Nel $2025$ Ryan Williams ha dimostrato che ogni calcolo di $t$ passi, su una macchina a più nastri, si può rifare con circa $\sqrt{t\log t}$ caselle: un conto da un milione di passi, con poche migliaia. La memoria è ancora più preziosa di quanto si credesse.
:::

## Le dimostrazioni {#dimostrazione}

**Dallo spazio al tempo.** La situazione di una macchina è descritta dallo stato, dal posto delle testine e dal contenuto delle $s$ caselle. Sono al più $|Q|\cdot n\cdot s\cdot k^{s}$, con $k$ simboli, cioè al più $2^{cs}$ se $s\ge\log n$. Se una situazione si ripete, il calcolo prosegue nello stesso modo e gira per sempre. Un calcolo che si ferma attraversa quindi situazioni tutte diverse. $\square$

**$NP\subseteq PSPACE$.** Si provano i certificati uno alla volta, nello stesso posto: si scrive il primo, si fa lavorare il verificatore, si cancella tutto, si scrive il secondo. Il tempo è esponenziale, la memoria è quella di **una** prova. $\square$

**TQBF sta in PSPACE.** Per $\exists x\,\psi$ si calcola $\psi$ con $x$ vera, si annota la risposta in un bit, si cancella il resto, e si calcola con $x$ falsa. La profondità è il numero $n$ di variabili, e a ogni livello si ricordano un valore e un bit. $\square$

**Ogni problema di PSPACE si riduce a TQBF, l'idea.** Come nel teorema di Cook e Levin, una situazione della macchina si descrive con un numero polinomiale di variabili. Sia $R_i(a,b)$ la frase «da $a$ si arriva a $b$ in al più $2^i$ passi». Passando per una situazione $m$ a metà strada si avrebbe $R_i(a,b)=\exists m\,\bigl(R_{i-1}(a,m)\land R_{i-1}(m,b)\bigr)$, che raddoppia di lunghezza a ogni livello. Un «per ogni» evita la doppia copia:

$$R_i(a,b)=\exists m\;\forall (u,v)\in\{(a,m),(m,b)\}\;\;R_{i-1}(u,v).$$

Ora ogni livello **aggiunge** una lunghezza fissa. Bastano $cs$ livelli per arrivare a $2^{cs}$ passi, e la formula resta polinomiale. $\square$

## Esempi svolti {#esempi}

::: esempio Palindromi in spazio logaritmico
**Il problema.** Decidere se una parola lunga $n$ è palindroma usando memoria logaritmica.

**La memoria.** Un contatore $i$ da $1$ a $n$, e un simbolo. Il posto simmetrico $n+1-i$ si ricava spostandosi e contando, con un secondo contatore.

**Il conto.** Per una parola di un milione di lettere ogni contatore chiede $20$ bit: una cinquantina di bit in tutto, contro il milione di lettere che servirebbe a ricopiarla.

**Il prezzo.** Per ogni $i$ si attraversa la parola: circa $n^2$ passi al posto di $n$.
:::

Il programma risolve il tris nei due modi: rifacendo ogni volta i conti, oppure segnando ogni posizione già studiata.

```python Memoria o tempo
FILE = ((0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6))

def gioca(griglia, turno, quaderno=None):
    """Chi vince se entrambi giocano bene: +1 la X, 0 nessuno, -1 la O."""
    chiave = "".join(griglia)
    if quaderno is not None and chiave in quaderno:
        return quaderno[chiave]
    conti["posizioni"] += 1
    conti["memoria"] = max(conti["memoria"], 9 - chiave.count("."))
    altro = "O" if turno == "X" else "X"
    if any(all(griglia[k] == altro for k in fila) for fila in FILE):
        esito = 1 if altro == "X" else -1
        conti["partite"] += 1
    elif "." not in griglia:
        esito = 0
        conti["partite"] += 1
    else:
        esiti = []
        for k in range(9):
            if griglia[k] == ".":
                griglia[k] = turno
                esiti.append(gioca(griglia, altro, quaderno))
                griglia[k] = "."
        esito = max(esiti) if turno == "X" else min(esiti)
    if quaderno is not None:
        quaderno[chiave] = esito
    return esito

conti = {"posizioni": 0, "partite": 0, "memoria": 0}
print("esito:", gioca(["."] * 9, "X"), conti)
conti = {"posizioni": 0, "partite": 0, "memoria": 0}
quaderno = {}
esito = gioca(["."] * 9, "X", quaderno)
print("esito:", esito, "con", len(quaderno), "posizioni annotate")
>>> uscita
esito: 0 {'posizioni': 549946, 'partite': 255168, 'memoria': 9}
esito: 0 con 5478 posizioni annotate
```

Il tris finisce pari. Senza quaderno si visitano più di mezzo milione di posizioni ricordando nove mosse; con il quaderno se ne visitano cento volte meno, e bisogna conservarle tutte.

## Gli errori tipici {#errori}

::: errore Spazio confuso con numero di scritture
Mille scritture nella stessa casella occupano una casella. Il tempo conta le scritture, lo spazio conta le caselle diverse.
:::

::: errore Scambio di quantificatori alternati
$\forall y\,\exists x$ lascia scegliere $x$ **dopo** aver visto $y$; $\exists x\,\forall y$ chiede un solo $x$ che vada bene per tutti. La seconda frase implica la prima, e il viceversa è falso.
:::

::: errore Poca memoria e tempo breve
Con $s$ bit si può contare fino a $2^s$. Venti caselle permettono un milione di passi senza mai ripetersi; cento, più passi di quanti ne farebbe qualunque calcolatore.
:::

## Esercizi {#esercizi}

::: esercizio Numero di configurazioni [base]
Una macchina ha $5$ stati, un nastro di $10$ caselle e due simboli. Dopo quanti passi, al massimo, deve fermarsi o ripetersi?
>>> soluzione
**Le situazioni.** Stato, posto della testina, contenuto: $5\cdot10\cdot2^{10}=51\,200$.
---
**La conclusione.** Dopo $51\,200$ passi, se è ancora in moto, una situazione è già comparsa due volte.
:::

::: esercizio Valore di formule quantificate [base]
Decidi: (a) $\exists x\,\forall y\,(x\lor y)$; (b) $\forall x\,\exists y\,\bigl((x\lor y)\land(\neg x\lor\neg y)\bigr)$; (c) $\exists y\,\forall x\,\bigl((x\lor y)\land(\neg x\lor\neg y)\bigr)$.
>>> soluzione
**(a)** Vera: basta $x$ vera.
---
**(b)** Vera: la formula chiede $x\ne y$, e si prende $y$ opposta a $x$.
---
**(c)** Falsa: nessun $y$ è diverso sia da vero sia da falso.
:::

::: esercizio Costo di quaranta quantificatori [medio]
Una formula ha $40$ variabili con quantificatori alternati, e valutarla per valori fissati costa un miliardesimo di secondo. Quanto dura la visita completa? E con $80$ variabili? Quanti valori si ricordano?
>>> soluzione
**Quaranta.** $2^{40}\approx1{,}1\cdot10^{12}$ finali: $1100$ secondi, circa $18$ minuti.
---
**Ottanta.** $2^{80}\approx1{,}2\cdot10^{24}$: $1{,}2\cdot10^{15}$ secondi, circa $38$ milioni di anni.
---
**La memoria.** $40$ valori e poi $80$. Raddoppia, mentre il tempo si eleva al quadrato.
:::

::: esercizio Addizione in spazio logaritmico [medio]
Due numeri di $n$ cifre stanno nell'ingresso. Descrivi una macchina che scrive la somma, una cifra alla volta su un'uscita di sola scrittura, con memoria logaritmica. Quanto occupa in memoria per $n=1000$?
>>> soluzione
**Il metodo.** Si parte dalle unità. Un contatore dice a quale cifra si è; si leggono le due cifre in quella posizione, si sommano con il riporto, si scrive la cifra e si tiene il nuovo riporto.
---
**La memoria.** Il contatore (e uno d'aiuto per raggiungere la posizione), una cifra e il riporto: per $n=1000$ circa $10+10+4+1=25$ bit.
:::

::: esercizio Arresto con memoria limitata [avanzato]
L'[arresto](unit:indecidibilita-e-riduzioni-2) è indecidibile in generale. Dimostra che è decidibile per le macchine che, su ogni ingresso lungo $n$, usano al più $n^2$ caselle.
>>> soluzione
**Il limite.** Le situazioni sono al più $T=|Q|\cdot n^2\cdot k^{n^2}$, un numero che si calcola da $M$ e da $n$.
---
**La procedura.** Si simula $M$ contando i passi. Se si ferma entro $T$, la risposta è sì. Se arriva al passo $T+1$, una situazione si è ripetuta: girerà per sempre, e la risposta è no.
---
**La morale.** L'indecidibilità nasce dalla memoria **illimitata**. Un calcolatore vero ha memoria finita, quindi in teoria il suo arresto si decide; i passi da contare però sono così tanti che la teoria non aiuta. $\square$
:::

## Hai capito? {#domande}

::: domanda Inclusione di NP in PSPACE
I certificati da provare sono un numero esponenziale. Perché la memoria resta polinomiale?
( ) Perché se ne provano soltanto alcuni. | Si provano tutti: è il tempo a crescere.
(x) Perché ogni prova riusa lo spazio della precedente. | Si cancella e si ricomincia.
( ) Perché i certificati si comprimono. | Ciascuno ha già lunghezza polinomiale, e ne basta uno per volta.
:::

::: domanda Certificati e strategie
Perché per TQBF manca un certificato breve evidente?
(x) Perché chi vince deve avere una risposta a ogni mossa dell'altro. | Le mosse possibili si moltiplicano a ogni turno.
( ) Perché il problema è indecidibile. | Si decide con poca memoria e molta pazienza.
( ) Perché la formula è più lunga. | La lunghezza è la stessa che in SAT.
:::

::: domanda Ripetizione di una configurazione
Una macchina deterministica passa due volte per la stessa situazione: stesso stato, stesse testine, stesso nastro. Che cosa succede?
( ) Sta per fermarsi. | Se si fermasse, lo avrebbe fatto già la prima volta.
( ) Dipende da quanto tempo è passato. | Il tempo trascorso è estraneo alla situazione.
(x) Girerà in tondo per sempre. | Ciò che segue dipende soltanto dalla situazione, e si ripete.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La memoria si riusa, quindi con poco spazio si possono fare calcoli lunghissimi.
- Con $s$ caselle un calcolo che si ferma dura al più $2^{cs}$ passi.
- $L\subseteq P\subseteq NP\subseteq PSPACE\subseteq EXP$.
- Dire chi vince un gioco con scelte alternate è il problema tipico di PSPACE.
:::

**Prima di questa lezione**: [Teorema di Cook e Levin](unit:p-np-e-np-completezza-3), [Connettivi e quantificatori](unit:logica-2).

**Dopo questa lezione**: [Algoritmi probabilistici e classe BPP](unit:spazio-casualita-e-bqp-2).

**Per approfondire**: S. Arora, B. Barak, *Computational Complexity: A Modern Approach*, 2009; R. Williams, *Simulating Time With Square-Root Space*, 2025.

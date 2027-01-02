---
unit: universalita-e-compilazione-4
titolo: Teorema di Gottesman-Knill e costo della porta T
sottotitolo: Perché senza T un calcolatore ordinario basta, e perché le macchine di domani le contano una per una
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Simulazione classica di circuiti di Clifford
Un circuito usa mille qubit, migliaia di $H$, $S$ e CNOT, e finisce con mille misure. Il suo stato intermedio ha $2^{1000}$ ampiezze, un numero di $302$ cifre. Eppure un portatile ne simula le misure in pochi secondi, senza approssimare nulla. Dove sono finite tutte quelle ampiezze?
:::

Nessuno le ha mai scritte. Lo stato si può descrivere in un altro modo, con mille righe di lettere, e quelle tre porte trasformano una riga in un'altra riga. Basta aggiungere qualche decina di porte $T$ perché la scorciatoia si chiuda.

## L'idea in parole {#idea}

::: idea Il cubo descritto dalle sue simmetrie
Per dire com'è messo un cubo su un tavolo si possono dare le coordinate di tutti i suoi punti, oppure dire: «si vede uguale se lo ribalto così, e così, e così». Tre frasi bastano, e se il cubo viene girato di un quarto di giro si aggiornano le tre frasi. Uno stato si può descrivere allo stesso modo: con le **misure che danno sempre lo stesso esito**.
:::

L'analogia ha due limiti.

- Tutti gli oggetti hanno coordinate, e pochi hanno simmetrie. La descrizione a righe esiste soltanto per una parte degli stati.
- Un cubo girato di un ottavo di giro resta un cubo. Dopo una $T$, che è un ottavo di giro, le righe della descrizione si spezzano in somme.

## L'esperimento guidato {#esperimento}

Nel laboratorio ogni riga è una misura di gruppo con esito certo. Una lettera per qubit: $Z$, $X$, $Y$, oppure $I$ se quel qubit non partecipa. Il segno è l'esito.

::: previsione Descrizione con generatori
Lo stato di tre qubit ha otto ampiezze. Quante righe servono per individuarlo, se una descrizione a righe esiste?
( ) Otto, una per ampiezza.
( ) Sei, due per qubit.
(x) Tre, una per qubit.
( ) Una sola.
>>> esito
Ogni riga indipendente dimezza le possibilità rimaste, come una domanda a cui si risponde sì o no. Dopo $n$ righe resta un solo stato. Per tre qubit sono dodici simboli contro otto ampiezze, e il vantaggio sembra una beffa; per cinquanta sono $2550$ contro un milione di miliardi.
:::

::: laboratorio officina
{"vista":"segni","scelte":[{"nome":"solo H, S e CNOT","qubit":3,"porte":"H 2; CNOT 2 1; CNOT 1 0; S 0; H 0"},{"nome":"con una T in mezzo","qubit":3,"porte":"H 2; CNOT 2 1; T 1; CNOT 1 0; H 0"},{"nome":"con una T sull'orlo","qubit":3,"porte":"T 2; H 2; CNOT 2 1; CNOT 1 0"}]}
---
Esegui una porta alla volta e prova a dire in anticipo quali righe cambiano. Negli altri due circuiti compare una $T$: uno dei due mantiene le righe fino in fondo. Quale, e perché?
:::

Una $T$ su un qubit che vale ancora $0$ è innocua. Conta dove si trova la porta, oltre a quante sono.

## Il formalismo {#formalismo}

Una riga come $+XXI$ **stabilizza** $\ket\psi$ se $X_2X_1\ket\psi=\ket\psi$: la misura di gruppo dà sempre $+1$. Con $n$ righe indipendenti, che si scambiano fra loro, lo stato è individuato.

Una porta $U$ porta $\ket\psi$ in $U\ket\psi$ e la riga $P$ in $UPU^\dagger$. Per tre porte il risultato è ancora una riga.

| Porta | Che cosa diventano le lettere |
|---|---|
| $H$ | $X\to Z$, $Z\to X$, $Y\to-Y$ |
| $S$ | $X\to Y$, $Y\to-X$, $Z\to Z$ |
| $\mathrm{CNOT}$ | $XI\to XX$, $IX\to IX$, $ZI\to ZI$, $IZ\to ZZ$ |
| $T$ | $X\to\tfrac1{\sqrt2}(X+Y)$, $Y\to\tfrac1{\sqrt2}(Y-X)$, $Z\to Z$ |

::: lettura Una riga che si sdoppia
{"w":440,"h":234,"items":[{"t":"circle","p":[122,116,72],"c":"body"},{"t":"poly","pts":[[194.0,116.0],[193.6,123.5],[192.4,131.0],[190.5,138.2],[187.8,145.3],[184.4,152.0],[180.2,158.3],[175.5,164.2],[170.2,169.5],[164.3,174.2],[158.0,178.4],[151.3,181.8],[144.2,184.5],[137.0,186.4],[129.5,187.6],[122.0,188.0],[114.5,187.6],[107.0,186.4],[99.8,184.5],[92.7,181.8],[86.0,178.4],[79.7,174.2],[73.8,169.5],[68.5,164.2],[63.8,158.3],[59.6,152.0],[56.2,145.3],[53.5,138.2],[51.6,131.0],[50.4,123.5],[50.0,116.0],[50.4,108.5],[51.6,101.0],[53.5,93.8],[56.2,86.7],[59.6,80.0],[63.8,73.7],[68.5,67.8],[73.8,62.5],[79.7,57.8],[86.0,53.6],[92.7,50.2],[99.8,47.5],[107.0,45.6],[114.5,44.4],[122.0,44.0],[129.5,44.4],[137.0,45.6],[144.2,47.5],[151.3,50.2],[158.0,53.6],[164.3,57.8],[170.2,62.5],[175.5,67.8],[180.2,73.7],[184.4,80.0],[187.8,86.7],[190.5,93.8],[192.4,101.0],[193.6,108.5],[194.0,116.0]],"c":"muted","w":1.4},{"t":"circle","p":[194.0,116.0,5],"c":"force","parte":"s"},{"t":"text","p":[213.44,122.0],"s":"X","size":18,"c":"force","i":true,"parte":"s"},{"t":"circle","p":[122.0,44.0,5],"c":"force","parte":"s"},{"t":"text","p":[122.0,30.560000000000002],"s":"Y","size":18,"c":"force","i":true,"parte":"s"},{"t":"circle","p":[50.0,115.99999999999999,5],"c":"force","parte":"s"},{"t":"text","p":[26.239999999999995,121.99999999999999],"s":"−X","size":18,"c":"force","i":true,"parte":"s"},{"t":"circle","p":[121.99999999999999,188.0,5],"c":"force","parte":"s"},{"t":"text","p":[121.99999999999999,213.44],"s":"−Y","size":18,"c":"force","i":true,"parte":"s"},{"t":"poly","pts":[[179.4,111.0],[178.9,107.3],[178.3,103.6],[177.3,100.0],[176.2,96.5],[174.8,93.0],[173.2,89.7],[171.4,86.4],[169.4,83.3],[167.2,80.3],[164.8,77.5],[162.2,74.8],[159.5,72.3],[156.6,69.9],[153.5,67.8],[150.4,65.9],[147.1,64.1],[143.7,62.6],[140.2,61.3],[136.6,60.3],[133.0,59.5]],"c":"force","w":2,"parte":"s"},{"t":"arrow","p":[133.0,59.5,128.02083948421685,58.71553882678746],"c":"force","w":2,"parte":"s"},{"t":"text","p":[160,107],"s":"S","size":17,"c":"force","i":true,"parte":"s"},{"t":"arrow","p":[122,116,171.3843375980685,66.61566240193153],"c":"accent","w":3.2,"parte":"t"},{"t":"text","p":[188.18519471906086,49.814805280939154],"s":"T","size":18,"c":"accent","i":true,"parte":"t"},{"t":"rect","p":[238,105.0,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[247,116.0,255,116.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[258,116.0,266,116.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[269,116.0,277,116.0],"c":"force2","w":2.4,"parte":"r"},{"t":"text","p":[262,222],"s":"nessuna T","size":14,"c":"muted","parte":"r"},{"t":"line","p":[286,116.0,306,83.0],"c":"accent","w":1.6,"parte":"r"},{"t":"rect","p":[306,72.0,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[315,83.0,323,83.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[326,83.0,334,83.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[337,83.0,345,83.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[286,116.0,306,149.0],"c":"accent","w":1.6,"parte":"r"},{"t":"rect","p":[306,138.0,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[315,149.0,323,149.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[326,149.0,334,149.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[337,149.0,345,149.0],"c":"force2","w":2.4,"parte":"r"},{"t":"text","p":[330,222],"s":"1 T","size":14,"c":"muted","parte":"r"},{"t":"line","p":[354,83.0,374,66.5],"c":"accent","w":1.6,"parte":"r"},{"t":"rect","p":[374,55.5,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[383,66.5,391,66.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[394,66.5,402,66.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[405,66.5,413,66.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[354,83.0,374,99.5],"c":"accent","w":1.6,"parte":"r"},{"t":"rect","p":[374,88.5,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[383,99.5,391,99.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[394,99.5,402,99.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[405,99.5,413,99.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[354,149.0,374,132.5],"c":"accent","w":1.6,"parte":"r"},{"t":"rect","p":[374,121.5,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[383,132.5,391,132.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[394,132.5,402,132.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[405,132.5,413,132.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[354,149.0,374,165.5],"c":"accent","w":1.6,"parte":"r"},{"t":"rect","p":[374,154.5,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[383,165.5,391,165.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[394,165.5,402,165.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[405,165.5,413,165.5],"c":"force2","w":2.4,"parte":"r"},{"t":"text","p":[398,222],"s":"2 T","size":14,"c":"muted","parte":"r"}]}
---
$$\parte{s}{S X S^\dagger=Y}\qquad\qquad\parte{t}{T X T^\dagger=\tfrac1{\sqrt2}(X+Y)}$$

[s] $S$ : un quarto di giro porta una lettera su un'altra lettera
[t] $T$ : un ottavo di giro si ferma a metà strada, dove non ci sono lettere
[r] righe : ogni $T$ può raddoppiare le righe da tenere a mente
:::

::: legge Teorema di Gottesman-Knill
Un circuito che parte da $\ket{0\cdots0}$, usa soltanto $H$, $S$ e CNOT e misura ogni qubit si simula esattamente su un calcolatore ordinario, con circa $2n^2$ bit di memoria e un tempo che cresce come una potenza di $n$.
:::

Il teorema dice qualcosa di sorprendente. Questi circuiti creano sovrapposizioni enormi e l'[entanglement](unit:sistemi-composti-ed-entanglement-2) più forte che esista. Da soli, quindi, sovrapposizione ed entanglement **non bastano** a superare un calcolatore ordinario. Manca un ingrediente, e la $T$ è il più semplice.

**Quante T prima che diventi difficile.** Nel caso peggiore ogni $T$ raddoppia le righe. I metodi migliori fanno crescere il lavoro all'incirca come $2^{0{,}4\,t}$, con $t$ porte $T$. Un circuito su cento qubit con venti $T$ resta facile. Con mille $T$ è fuori portata.

**Il conto delle T.** Ecco i costi delle porte già incontrate.

| Porta | Porte $T$ |
|---|---|
| $H$, $S$, CNOT, CZ, SWAP | $0$ |
| $S$ controllata | $3$ |
| Toffoli | $7$ |
| Toffoli, con un qubit di servizio e una misura a metà circuito | $4$ |
| giro qualunque, a meno di $10^{-10}$ | circa $100$ |

::: approfondimento Costo della porta $T$ corretta
Per proteggere un calcolo ogni qubit viene scritto su molti qubit fisici. Bryan Eastin ed Emanuel Knill hanno dimostrato nel $2009$ che nessun codice di questo tipo permette di eseguire **tutte** le porte nel modo più semplice e sicuro, agendo su ogni qubit fisico per conto suo. Nei codici più usati la porta che resta fuori è la $T$.

La si ottiene consumando uno stato preparato a parte, detto **stato magico**, che va raffinato: Sergey Bravyi e Alexei Kitaev mostrarono nel $2005$ come ricavare da $15$ copie con errore $p$ una copia con errore circa $35\,p^3$. Per anni la fabbrica degli stati magici ha occupato gran parte della macchina immaginata. Metodi più recenti la rimpiccioliscono, e per questo le stime scendono: per rompere una chiave RSA da $2048$ bit si parlava nel $2019$ di venti milioni di qubit per otto ore, e nel $2025$ di meno di un milione per meno di una settimana.
:::

## Le dimostrazioni {#dimostrazione}

**Le righe seguono lo stato.** Se $P\ket\psi=\ket\psi$, allora $(UPU^\dagger)\,U\ket\psi=UP\ket\psi=U\ket\psi$: la riga nuova stabilizza lo stato nuovo. $\square$

**La T spezza la riga.** $T$ è un giro di $45°$ attorno a $z$, e porta l'asse $x$ a metà fra $x$ e $y$: $TXT^\dagger=\cos45°\,X+\sin45°\,Y=\tfrac1{\sqrt2}(X+Y)$. $S$ gira di $90°$ e arriva esattamente su $Y$. $\square$

**Che cosa succede quando si misura.** Si misura $Z$ su un qubit $q$. Se $Z_q$ si scambia con tutte le righe, è una loro combinazione, e l'esito è già scritto. Altrimenti c'è una riga $P$ che cambia segno scambiandosi con $Z_q$. Allora

$$\langle\psi|Z_q|\psi\rangle=\langle\psi|Z_qP|\psi\rangle=-\langle\psi|PZ_q|\psi\rangle=-\langle\psi|Z_q|\psi\rangle=0,$$

e i due esiti hanno probabilità $\tfrac12$ ciascuno: si lancia una moneta, e la riga $P$ viene sostituita da $\pm Z_q$. Ogni passo chiede al più di rivedere $n$ righe di $n$ lettere. $\square$

Ne segue che in questi circuiti ogni bit letto è o certo o una moneta equa. Una probabilità come $\cos^2\tfrac\pi8\approx85\%$ rivela che da qualche parte c'era una $T$, o qualcosa di simile.

## Esempi svolti {#esempi}

::: esempio Evoluzione dei generatori di uno stato GHZ
Parti da $\ket{000}$ e applica $H_2$, $\mathrm{CNOT}_{21}$, $\mathrm{CNOT}_{10}$.

**La partenza.** $ZII$, $IZI$, $IIZ$.

**Dopo la H.** Cambia la prima: $XII$.

**Dopo il primo CNOT.** $XII\to XXI$, $IZI\to ZZI$.

**Dopo il secondo.** $XXI\to XXX$, $ZZI$ resta, $IIZ\to IZZ$.

**La lettura.** $ZZI$ e $IZZ$ dicono che i tre bit sono sempre uguali, $XXX$ che la somma dei due casi ha il segno più: è $\tfrac1{\sqrt2}(\ket{000}+\ket{111})$.
:::

::: esempio Distillazione di stati magici
Le $T$ fisiche sbagliano una volta su mille. Un calcolo ne richiede $10^{9}$, e si accetta un errore complessivo dell'$1\%$. Quanti giri di raffinazione servono? Quante copie si consumano?

**L'errore ammesso.** $\tfrac{0{,}01}{10^9}=10^{-11}$ per ogni $T$.

**Un giro.** $35\cdot(10^{-3})^3=3{,}5\cdot10^{-8}$: troppo.

**Due giri.** $35\cdot(3{,}5\cdot10^{-8})^3\approx1{,}5\cdot10^{-21}$: basta, e avanza.

**Il costo.** $15\cdot15=225$ copie per ogni $T$ buona. Si capisce perché chi scrive algoritmi le conta.
:::

::: esempio Riconoscimento di un circuito simulabile
Il circuito che crea la coppia più intrecciata, e poi la usa per trasportare uno stato, contiene $H$, CNOT e correzioni $X$ e $Z$. Si può simulare con le righe?

**Le porte.** $Z=SS$ e $X=HZH$: tutte appartengono all'elenco.

**Lo stato trasportato.** Se è uno dei sei stati sugli assi della sfera, le righe bastano. Per uno stato qualunque la partenza è già fuori elenco.

**La lettura.** Un protocollo può essere prezioso anche se si simula facilmente: qui il valore sta nello spedire uno stato, e nessun calcolo viene accelerato.
:::

```python Mille qubit con le righe
# una riga: i bit delle X, i bit delle Z, il segno; la Y li ha tutti e due
def passa(riga, porta, a, b=0):
    x, z, meno = riga
    xa, za, xb, zb = x >> a & 1, z >> a & 1, x >> b & 1, z >> b & 1
    if porta == "H":
        return x ^ (xa ^ za) << a, z ^ (xa ^ za) << a, meno ^ xa & za
    if porta == "S":
        return x, z ^ xa << a, meno ^ xa & za
    return x ^ xa << b, z ^ zb << a, meno ^ (xa & zb & (xb ^ za ^ 1))   # CNOT

def esegui(n, porte):
    righe = [(0, 1 << q, 0) for q in reversed(range(n))]
    for g in porte:
        righe = [passa(r, *g) for r in righe]
    return righe

def scritta(r, n):
    return "+-"[r[2]] + "".join("IXZY"[(r[0] >> q & 1) + 2 * (r[1] >> q & 1)] for q in reversed(range(n)))

def certa(righe, z):
    """La misura delle Z indicate ha esito certo se si scambia con tutte le righe."""
    return all((r[0] & z).bit_count() % 2 == 0 for r in righe)

righe = esegui(3, [("H", 2), ("CNOT", 2, 1), ("CNOT", 1, 0), ("S", 0), ("H", 0)])
print(" ".join(scritta(r, 3) for r in righe))

n = 1000
righe = esegui(n, [("H", n - 1)] + [("CNOT", q, q - 1) for q in range(n - 1, 0, -1)])
print("simboli da ricordare:", n * (n + 1), " cifre del numero di ampiezze:", len(str(2**n)))
print("il qubit 0 da solo è certo:", certa(righe, 1))
print("l'accordo fra 0 e 999 è certo:", certa(righe, 1 | 1 << 999))
>>> uscita
-XXY +ZZI +IZX
simboli da ricordare: 1001000  cifre del numero di ampiezze: 302
il qubit 0 da solo è certo: False
l'accordo fra 0 e 999 è certo: True
```

La prima riga è l'elenco del laboratorio. Le altre riguardano mille qubit in catena: ognuno, letto da solo, è una moneta, e tutti insieme danno sempre lo stesso risultato.

## Gli errori tipici {#errori}

::: errore Vantaggio attribuito al solo intreccio
I circuiti di $H$, $S$ e CNOT ne producono quanto se ne vuole, e si simulano facilmente. L'entanglement è necessario, e da solo è insufficiente.
:::

::: errore Porta $T$ contata come le altre
Sulle macchine di oggi, senza correzione, un giro attorno a $z$ è quasi gratuito e il costo sta nelle porte doppie. Sulle macchine corrette il conto si capovolge. Prima di accorciare un circuito bisogna sapere per quale macchina.
:::

::: errore Stime di risorse lette come previsioni
«Meno di un milione di qubit» descrive una macchina che si potrebbe costruire se ogni parte funzionasse come previsto. Le stime sono scese di molto in pochi anni, e dicono quanto è grande il problema; il giorno in cui sarà risolto resta un'altra domanda.
:::

## Esercizi {#esercizi}

::: esercizio Aggiornamento dei generatori [base]
Parti da $\ket{00}$, con le righe $ZI$ e $IZ$. Applica $H_1$, $\mathrm{CNOT}_{10}$, $S_1$. Quali righe ottieni?
>>> soluzione
**Dopo la H.** $XI$, $IZ$.
---
**Dopo il CNOT.** $XX$, $ZZ$.
---
**Dopo la S.** Sul qubit $1$ la $X$ diventa $Y$ e la $Z$ resta: $YX$, $ZZ$.
:::

::: esercizio Letture previste dai generatori [base]
Uno stato di due qubit ha le righe $-ZZ$ e $+XX$. Che cosa si legge misurando i due qubit? E il primo da solo?
>>> soluzione
**I due insieme.** $-ZZ$ dice che i bit sono sempre diversi: $01$ o $10$.
---
**Il primo da solo.** $ZI$ cambia segno scambiandosi con $XX$: è una moneta equa.
:::

::: esercizio Risorse per mille somme [medio]
Un algoritmo esegue mille somme di numeri da $64$ bit. Ogni somma usa circa $64$ Toffoli. Quante $T$ servono con la Toffoli da sette? E con quella da quattro? A una $T$ ogni microsecondo, quanto dura il calcolo nei due casi?
>>> soluzione
**Le Toffoli.** $1000\cdot64=64\,000$.
---
**Le T.** $7\cdot64\,000=448\,000$ e $4\cdot64\,000=256\,000$.
---
**Il tempo.** $0{,}45$ secondi e $0{,}26$ secondi. Il confronto con un processore ordinario, che fa mille somme in meno di un milionesimo di secondo, ricorda che il vantaggio va cercato altrove.
:::

::: esercizio Compatibilità dei generatori [medio]
Può esistere uno stato con le righe $+ZI$ e $+XI$? E uno con $+XX$ e $+ZZ$ e $+YY$?
>>> soluzione
**Il primo caso.** $X$ e $Z$ sullo stesso qubit cambiano segno scambiandosi. Se fossero vere entrambe si avrebbe $\ket\psi=XZ\ket\psi=-ZX\ket\psi=-\ket\psi$: impossibile.
---
**Il secondo.** $XX$ e $ZZ$ si scambiano, e il loro prodotto è $(XZ)(XZ)=(-iY)(-iY)=-YY$. La terza riga è quindi obbligata: deve essere $-YY$, e $+YY$ è impossibile.
:::

::: esercizio Iniezione di uno stato magico [avanzato]
Vuoi applicare $T$ a un qubit nello stato $a\ket0+b\ket1$ usando soltanto $H$, $S$, CNOT, una misura e un secondo qubit già preparato in $\ket A=\tfrac1{\sqrt2}(\ket0+e^{i\pi/4}\ket1)$. Applica un CNOT dal qubit dei dati a quello preparato, e misura quest'ultimo. Che cosa resta sul primo nei due casi? Come si rimedia?
>>> soluzione
**Dopo il CNOT.** Con $\omega=e^{i\pi/4}$: $\tfrac1{\sqrt2}\bigl(a\ket{00}+a\omega\ket{01}+b\ket{11}+b\omega\ket{10}\bigr)$.
---
**Si legge 0.** Resta $a\ket0+\omega b\ket1$: è già $T$ applicata allo stato.
---
**Si legge 1.** Resta $\omega a\ket0+b\ket1$, cioè $a\ket0+\omega^{-1}b\ket1$ a meno di una fase comune. Manca il fattore $\omega^2=i$ sul secondo termine: si applica $S$.
---
**La lettura.** Il difficile è stato spostato nella preparazione di $\ket A$, che si può rifare finché riesce bene. È lo stato magico di cui parla la lezione.
:::

## Hai capito? {#domande}

::: domanda Valutazione di un vantaggio dichiarato
Un'azienda annuncia un calcolo su mille qubit, fatto di sole porte $H$, $S$ e CNOT, e sostiene che nessun calcolatore ordinario potrebbe rifarlo. Che cosa rispondi?
(x) È falso: bastano mille righe di lettere, aggiornate porta per porta. | È il teorema di Gottesman e Knill.
( ) È vero: le ampiezze sono $2^{1000}$. | Le ampiezze sono tante, e una descrizione breve ne fa a meno.
( ) Dipende da quanto entanglement si crea. | Con queste porte si simula facilmente anche il più forte.
:::

::: domanda Probabilità incompatibili con circuiti di Clifford
Un circuito con partenza a zero legge $1$ su un qubit nel $15\%$ dei casi. Che cosa si può concludere, se la macchina è perfetta?
( ) Usa molti CNOT. | I CNOT da soli producono certezze o monete eque.
( ) Le esecuzioni sono poche. | La domanda riguarda la probabilità vera, che non dipende da quante volte si prova.
(x) Contiene porte oltre a $H$, $S$ e CNOT. | Con quelle sole le probabilità di un bit sono $0$, $\tfrac12$ e $1$.
:::

::: domanda Priorità con correzione degli errori
Un circuito per una macchina con correzione degli errori ha $400$ CNOT e $300$ $T$. Puoi scegliere fra togliere $200$ CNOT e togliere $100$ $T$. Che cosa scegli?
(x) Togliere le $T$. | Ognuna consuma uno stato magico raffinato, e i CNOT sono relativamente economici.
( ) Togliere i CNOT, che sono di più. | Il numero conta insieme al costo di ciascuna porta.
( ) È indifferente: la profondità decide tutto. | Anche la profondità, su queste macchine, è dettata soprattutto dalle $T$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Alcuni stati si descrivono con le misure che danno un esito certo: una riga di lettere per qubit.
- $H$, $S$ e CNOT trasformano righe in righe, e un calcolatore ordinario le segue senza fatica.
- Una $T$ spezza la riga in due: con molte $T$ la scorciatoia si chiude.
- Sovrapposizione ed entanglement da soli non danno un vantaggio di calcolo.
- Con la correzione degli errori la $T$ è la porta cara, e gli algoritmi si misurano contandole.
:::

**Prima di questa lezione**: [Ottimizzazione e instradamento dei circuiti](unit:universalita-e-compilazione-3); [Commutatori e indeterminazione](unit:osservabili-e-autovalori-3).

**Dopo questa lezione**: [Costruzione di circuiti in Qiskit](unit:programmazione-in-qiskit-e-q-1); [Codice di Steane e stabilizzatori](unit:correzione-degli-errori-3), per le porte protette dagli errori.

**Per approfondire**: D. Gottesman, «The Heisenberg representation of quantum computers», 1998; S. Aaronson e D. Gottesman, «Improved simulation of stabilizer circuits», 2004; C. Gidney, «How to factor 2048 bit RSA integers with less than a million noisy qubits», 2025.

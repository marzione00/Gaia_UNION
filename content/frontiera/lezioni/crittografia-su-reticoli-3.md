---
unit: crittografia-su-reticoli-3
titolo: Cifrario di Regev
sottotitolo: Un bit nascosto in mezzo giro di quadrante, sotto una maschera fatta di equazioni con errori
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Chiave pubblica da un sistema perturbato
Bruno possiede un vettore segreto $\vect s$, e ha pubblicato alcune [equazioni con errori](unit:crittografia-su-reticoli-2) che lo descrivono. Nessuno sa risalire al segreto. Ada vuole mandargli un bit, usando soltanto quelle equazioni e una linea aperta a tutti. Bruno deve poterlo leggere, e chi ascolta deve vedere numeri qualunque. Come può una tabella di relazioni **quasi** vere diventare una serratura?
:::

La risposta è di Oded Regev, nello stesso articolo del $2005$, e sta in due osservazioni. Sommare relazioni quasi vere ne dà un'altra quasi vera, che nessuno ha mai visto. E un errore piccolo è innocuo se il messaggio è grande: basta che il bit sposti il risultato di mezzo giro.

## L'idea in parole {#idea}

::: idea Mezzogiorno o le sei
Ada può comunicare soltanto con la posizione di una lancetta, e chi riceve la vede tremare. Se i messaggi sono due soli, conviene sceglierli opposti: lancetta in alto per lo zero, in basso per l'uno. Anche con un tremito di un'ora o due nessuno confonde mezzogiorno con le sei. Prima di mostrarla, però, Ada gira il quadrante di un angolo che Bruno sa calcolare e gli altri no. Chi guarda vede una lancetta puntata a caso. Bruno toglie la rotazione e legge.
:::

L'analogia ha due limiti.

- Ada ignora anche lei l'angolo esatto, perché ignora il segreto. Lo costruisce sommando equazioni di Bruno, e quindi lo applica con un errore che nessuno le ha rivelato.
- Il tremito cresce con il numero delle equazioni sommate. Se sono troppe, la lancetta attraversa il confine e il messaggio si rovescia.

## L'esperimento guidato {#esperimento}

Il cerchio ha $97$ posti. Dopo avere tolto la maschera, Bruno trova un numero: nella metà azzurra legge $0$, nella verde legge $1$. La lancetta è il messaggio di Ada, i puntini sono altri centocinquanta messaggi con lo stesso bit.

::: previsione Somma di venti errori
La chiave ha $20$ equazioni, con errori fra $-4$ e $4$. Ada ne somma circa metà. Nel caso peggiore gli errori sommati arriverebbero a $80$, e il confine è a $24$. Quante volte Bruno legge il bit sbagliato?
( ) Quasi sempre.
( ) Una volta su dieci.
( ) Una volta su mille.
(x) Meno di una volta su un milione.
>>> esito
Circa $4$ volte su dieci milioni. Gli errori hanno segni diversi e si compensano: la somma tipica vale $4{,}5$, e il confine sta a più di cinque volte quel valore. Conta la **radice** del numero di errori, e per questo c'è spazio per lavorare.
:::

::: laboratorio reticoli
{"vista":"cifra","bit":1,"scelte":[{"nome":"errori piccoli","m":20,"eta":1},{"nome":"errori ampi","m":20,"eta":5},{"nome":"molte equazioni","m":80,"eta":4}]}
---
Cifra più volte lo stesso bit: i numeri $\vect u$ e $v$ si ripetono mai? Poi allarga gli errori e aumenta le equazioni, finché qualche puntino passa il confine. Quale dei due cursori pesa di più?
:::

Ogni volta Ada sceglie un gruppo diverso, e il messaggio cifrato è nuovo. Raddoppiare le equazioni e raddoppiare $\eta$ hanno lo stesso effetto: la larghezza della nuvola cresce come $\sqrt{m\,\eta}$.

## Il formalismo {#formalismo}

::: definizione Chiavi del cifrario di Regev
La **chiave segreta** è un vettore $\vect s$ di $n$ numeri modulo $q$. La **chiave pubblica** è formata da $m$ equazioni con errori

$$(\vect a_i,\,b_i),\qquad b_i=\vect a_i\cdot\vect s+e_i\pmod q,$$

con gli $\vect a_i$ scelti a sorte e $|e_i|\le\eta$.
:::

::: metodo Cifratura e decifratura di un bit
1. Ada tira a sorte un sottoinsieme $S$ delle $m$ equazioni, e lo tiene per sé.
2. Calcola $\vect u=\sum_{i\in S}\vect a_i$ e $v=\sum_{i\in S}b_i+\beta\,\lfloor q/2\rfloor$, dove $\beta$ è il bit. Spedisce $(\vect u,v)$.
3. Bruno calcola $v-\vect u\cdot\vect s$ modulo $q$. Se il risultato è più vicino a $0$ legge $0$, se è più vicino a $\tfrac q2$ legge $1$.
:::

::: lettura Decifratura sul quadrante
{"w":420,"h":226,"items":[{"t":"poly","pts":[[212.0,116.0],[211.7,123.3],[210.7,130.6],[209.1,137.7],[206.9,144.7],[204.1,151.5],[200.7,158.0],[196.8,164.2],[192.3,170.0],[187.4,175.4],[182.0,180.3],[176.2,184.8],[170.0,188.7],[163.5,192.1],[156.7,194.9],[149.7,197.1],[142.6,198.7],[135.3,199.7],[128.0,200.0],[120.7,199.7],[113.4,198.7],[106.3,197.1],[99.3,194.9],[92.5,192.1],[86.0,188.7],[79.8,184.8],[74.0,180.3],[68.6,175.4],[63.7,170.0],[59.2,164.2],[55.3,158.0],[51.9,151.5],[49.1,144.7],[46.9,137.7],[45.3,130.6],[44.3,123.3],[44.0,116.0],[44.3,108.7],[45.3,101.4],[46.9,94.3],[49.1,87.3],[51.9,80.5],[55.3,74.0],[59.2,67.8],[63.7,62.0],[68.6,56.6],[74.0,51.7],[79.8,47.2],[86.0,43.3],[92.5,39.9],[99.3,37.1],[106.3,34.9],[113.4,33.3],[120.7,32.3],[128.0,32.0],[135.3,32.3],[142.6,33.3],[149.7,34.9],[156.7,37.1],[163.5,39.9],[170.0,43.3],[176.2,47.2],[182.0,51.7],[187.4,56.6],[192.3,62.0],[196.8,67.8],[200.7,74.0],[204.1,80.5],[206.9,87.3],[209.1,94.3],[210.7,101.4],[211.7,108.7],[212.0,116.0]],"c":"muted","w":1.8},{"t":"line","p":[34,116,222,116],"c":"muted","w":1.4,"dash":"5 4"},{"t":"poly","pts":[[78.6,48.0],[82.3,45.6],[86.0,43.3],[89.9,41.2],[93.8,39.3],[97.9,37.6],[102.0,36.1],[106.3,34.9],[110.5,33.8],[114.9,33.0],[119.2,32.5],[123.6,32.1],[128.0,32.0],[132.4,32.1],[136.8,32.5],[141.1,33.0],[145.5,33.8],[149.7,34.9],[154.0,36.1],[158.1,37.6],[162.2,39.3],[166.1,41.2],[170.0,43.3],[173.7,45.6],[177.4,48.0]],"c":"force","w":7,"parte":"z"},{"t":"poly","pts":[[177.4,184.0],[173.7,186.4],[170.0,188.7],[166.1,190.8],[162.2,192.7],[158.1,194.4],[154.0,195.9],[149.7,197.1],[145.5,198.2],[141.1,199.0],[136.8,199.5],[132.4,199.9],[128.0,200.0],[123.6,199.9],[119.2,199.5],[114.9,199.0],[110.5,198.2],[106.3,197.1],[102.0,195.9],[97.9,194.4],[93.8,192.7],[89.9,190.8],[86.0,188.7],[82.3,186.4],[78.6,184.0]],"c":"accent","w":7,"parte":"u"},{"t":"text","p":[128,60],"s":"0","size":17,"c":"force","parte":"z"},{"t":"text","p":[128,184],"s":"q/2","size":17,"c":"accent","parte":"u"},{"t":"text","p":[252,58],"s":"bit 0: soltanto","size":15,"c":"force","a":"start","parte":"z"},{"t":"text","p":[252,78],"s":"l’errore","size":15,"c":"force","a":"start","parte":"z"},{"t":"text","p":[252,160],"s":"bit 1: l’errore","size":15,"c":"accent","a":"start","parte":"u"},{"t":"text","p":[252,180],"s":"più mezzo giro","size":15,"c":"accent","a":"start","parte":"u"},{"t":"text","p":[252,121],"s":"confine: q/4 e 3q/4","size":14,"c":"muted","a":"start"}]}
---
$$v-\vect u\cdot\vect s\equiv\parte{z}{\sum_{i\in S}e_i}+\parte{u}{\beta\,\lfloor q/2\rfloor}\pmod q$$

[z] $\sum_{i\in S}e_i$ : gli errori accumulati, un tremito attorno alla posizione giusta
[u] $\beta\,\lfloor q/2\rfloor$ : il messaggio, nullo o mezzo giro
:::

::: legge Condizione di correttezza
Bruno legge il bit giusto quando $\bigl|\sum_{i\in S}e_i\bigr|<\tfrac q4$. È certo se $m\,\eta<\tfrac q4$. Se ogni errore è la differenza fra i gettoni usciti testa in due gruppi di $\eta$ monete, la somma ha deviazione standard $\tfrac12\sqrt{m\,\eta}$.
:::

**La sicurezza.** Ha due parti, e ciascuna chiude una porta.

::: legge Sicurezza del cifrario di Regev
Se distinguere le equazioni con errori da coppie casuali è difficile, e se $m$ supera di un margine $(n+1)\log_2q$, allora distinguere la cifratura di $0$ da quella di $1$ è altrettanto difficile.
:::

La prima ipotesi nasconde il segreto nella chiave pubblica. La seconda nasconde il gruppo $S$: i gruppi possibili sono $2^m$, molti più delle coppie $(\vect u,v)$, che sono $q^{n+1}$. Ogni coppia si ottiene quindi in un'infinità di modi, e vederla non dice quale gruppo l'abbia prodotta.

**Il corridoio dei parametri.** Errori piccoli rendono facile la vita a chi attacca, errori grandi la rendono impossibile a Bruno. Un modulo $q$ grande allarga lo spazio per gli errori, e insieme avvicina le equazioni a quelle esatte. La scelta è un compromesso:

| Equazioni $m$ | $\eta$ | Tremito tipico | Confine | Letture sbagliate |
|---|---|---|---|---|
| $20$ | $1$ | $2{,}2$ | $24{,}25$ | $0$ |
| $20$ | $4$ | $4{,}5$ | $24{,}25$ | $3{,}9\cdot10^{-7}$ |
| $40$ | $4$ | $6{,}3$ | $24{,}25$ | $1{,}6\cdot10^{-4}$ |
| $80$ | $6$ | $11{,}0$ | $24{,}25$ | $2{,}6\%$ |

**Il difetto.** Un bit solo costa $n+1$ numeri, e la chiave ne contiene $m(n+1)$. Con $n=512$ e $q=3329$ sono circa $770$ byte per ogni bit spedito, e più di quattro milioni per la chiave. La [prossima lezione](unit:crittografia-su-reticoli-4) riduce entrambi di oltre mille volte.

::: approfondimento Calcoli su numeri che nessuno vede
Sommando due messaggi cifrati, componente per componente, si ottiene un messaggio cifrato valido: il suo bit è la somma modulo $2$ dei due, e chi ha fatto la somma ignora tutti e tre. Nel $2009$ Craig Gentry mostrò come aggiungere il prodotto, e con somma e prodotto si calcola qualunque cosa. È la **cifratura omomorfa**: un ospedale può far analizzare i suoi dati a un servizio esterno senza mostrarglieli. A ogni operazione l'errore cresce, e il trucco centrale di Gentry è una pulizia periodica, in cui il cifrario decifra sé stesso dall'interno, mentre resta cifrato.
:::

## Le dimostrazioni {#dimostrazione}

**La correttezza.** Per la definizione di $\vect u$ e $v$,

$$v-\vect u\cdot\vect s=\sum_{i\in S}(b_i-\vect a_i\cdot\vect s)+\beta\lfloor q/2\rfloor=\sum_{i\in S}e_i+\beta\lfloor q/2\rfloor\pmod q.$$

Se la somma degli errori è in valore assoluto minore di $\tfrac q4$, il risultato è più vicino a $\beta\tfrac q2$ che all'altra posizione. $\square$

**La larghezza del tremito.** Un errore fatto con $\eta$ monete meno altre $\eta$ ha varianza $2\eta\cdot\tfrac14=\tfrac\eta2$. Ogni equazione entra con probabilità $\tfrac12$, e il suo contributo ha varianza $\tfrac\eta4$. Le $m$ equazioni sono [indipendenti](unit:variabili-discrete-2): la somma ha varianza $\tfrac{m\eta}4$. $\square$

**La sicurezza, in due sostituzioni.** Supponiamo che Eva distingua i due messaggi cifrati. Primo scambio: al posto della chiave pubblica le si dà una tabella interamente casuale, della stessa forma. Se il suo comportamento cambiasse, Eva distinguerebbe equazioni con errori da coppie casuali, e si è supposto che sia difficile. Secondo scambio: con una tabella casuale e $2^m$ molto maggiore di $q^{n+1}$, la somma di un sottoinsieme a sorte è quasi uniforme, per lo stesso principio dell'[amplificazione della riservatezza](unit:distribuzione-di-chiavi-bb84-3). Aggiungere mezzo giro a un numero uniforme lo lascia uniforme: in questo mondo il bit è sparito, ed Eva può soltanto tirare a indovinare. $\square$

## Esempi svolti {#esempi}

::: esempio Chiave di quattro equazioni
Con $q=97$ e $\vect s=(23,51)$ Bruno pubblica $(10,37;\,81)$, $(64,5;\,77)$, $(8,90;\,21)$, $(71,42;\,90)$. Quali sono gli errori?

**I prodotti.** $230+1887=2117\equiv80$; $1472+255=1727\equiv78$; $184+4590=4774\equiv21$; $1633+2142=3775\equiv89$.

**Gli errori.** $+1$, $-1$, $0$, $+1$.
:::

::: esempio Cifratura del bit 1
Ada sceglie la prima, la terza e la quarta equazione. Calcola $(\vect u,v)$ e la decifratura.

**Ada.** $\vect u=(89,\,169)\equiv(89,72)$ e $v=81+21+90+48=240\equiv46$.

**Bruno.** $\vect u\cdot\vect s=89\cdot23+72\cdot51=5719\equiv93$, e $46-93=-47\equiv50$.

**La lettura.** $50$ è vicino a $48$: il bit è $1$, e l'errore accumulato $+2$.
:::

::: esempio Somma di due messaggi cifrati
Ada cifra due volte $1$: $(74,42;\,12)$, con le prime due equazioni, e $(46,40;\,42)$, con le ultime tre. Che cosa contiene la somma?

**La somma.** $(120,82;\,54)\equiv(23,82;\,54)$.

**La decifratura.** $23\cdot23+82\cdot51=4711\equiv55$, e $54-55=-1$: vicino a $0$. Il bit è $1\oplus1=0$, e chi ha sommato non ne sa nulla.
:::

```python Quattro lettere cifrate bit per bit
import numpy as np

rng = np.random.default_rng(8)
n, q = 64, 3329
m = int(1.1 * (n + 1) * np.log2(q))
bit = np.unpackbits(np.frombuffer(b"GAIA", dtype=np.uint8)).astype(int)

def monete(quanti, eta):
    return rng.integers(0, 2, (quanti, eta)).sum(1) - rng.integers(0, 2, (quanti, eta)).sum(1)

def parola(letti):
    return bytes(c if 32 <= c < 127 else 63 for c in np.packbits(letti.astype(np.uint8))).decode()

print("equazioni:", m, " byte della chiave:", m * (n + 1) * 12 // 8, " byte per bit:", (n + 1) * 12 // 8)
for eta in (2, 200, 800, 3200):
    s = rng.integers(0, q, n)
    A = rng.integers(0, q, (m, n))
    b = (A @ s + monete(m, eta)) % q
    R = rng.integers(0, 2, (len(bit), m))                    # un gruppo di equazioni per ogni bit
    u, v = R @ A % q, (R @ b + bit * (q // 2)) % q
    resta = (v - u @ s) % q
    letti = (abs(resta - q / 2) < q / 4).astype(int)
    spia = s.copy()
    spia[0] = (spia[0] + 1) % q                            # il segreto sbagliato di uno in un posto
    visti = (abs((v - u @ spia) % q - q / 2) < q / 4).astype(int)
    print(f"eta {eta:4}: tremito tipico {np.sqrt(m * eta) / 2:6.0f} su {q // 4}, bit sbagliati {(letti != bit).sum():2}, "
          f"parola {parola(letti)!r}, con il segreto quasi giusto {(visti != bit).sum()} sbagliati")
>>> uscita
equazioni: 836  byte della chiave: 81510  byte per bit: 97
eta    2: tremito tipico     20 su 832, bit sbagliati  0, parola 'GAIA', con il segreto quasi giusto 13 sbagliati
eta  200: tremito tipico    204 su 832, bit sbagliati  0, parola 'GAIA', con il segreto quasi giusto 16 sbagliati
eta  800: tremito tipico    409 su 832, bit sbagliati  0, parola 'GAIA', con il segreto quasi giusto 16 sbagliati
eta 3200: tremito tipico    818 su 832, bit sbagliati  6, parola 'VE?E', con il segreto quasi giusto 15 sbagliati
```

Chi possiede il segreto sbagliato di un'unità in un posto solo legge come chi tira a sorte. Il tremito rovina i bit quando si avvicina al confine.

## Gli errori tipici {#errori}

::: errore Errori comunicati per correttezza
Rivelare gli $e_i$ trasforma la chiave pubblica in un sistema lineare esatto, che si risolve in un istante. Gli errori vanno distrutti dopo la creazione della chiave.
:::

::: errore Stesso gruppo per due messaggi
Con lo stesso $S$ due cifrature hanno la stessa $\vect u$, e la differenza dei $v$ è $0$ o mezzo giro: chi ascolta sa se i due bit sono uguali. Il gruppo si tira a sorte ogni volta.
:::

::: errore Risposte a messaggi fabbricati
Se Bruno decifra qualunque cosa riceva e lascia capire il risultato, un intruso gli manda coppie $(\vect u,v)$ costruite ad arte e ne ricava il segreto, un numero alla volta. I sistemi reali aggiungono un controllo: chi riceve ripete la cifratura, e rifiuta ciò che Ada non avrebbe potuto produrre.
:::

## Esercizi {#esercizi}

::: esercizio Decifratura di due messaggi [base]
Con la chiave degli esempi, $\vect s=(23,51)$ e $q=97$, decifra $(74,42;\,61)$ e $(38,47;\,22)$.
>>> soluzione
**Il primo.** $74\cdot23+42\cdot51=3844\equiv61$: resta $0$, bit $0$.
---
**Il secondo.** $38\cdot23+47\cdot51=3271\equiv70$: $22-70=-48\equiv49$, bit $1$.
:::

::: esercizio Cifrario senza letture sbagliate [base]
Con $q=97$ ed errori fra $-2$ e $2$, quante equazioni può avere la chiave perché nessun messaggio venga mai letto male? E con $q=3329$, $\eta=3$?
>>> soluzione
**Il primo.** $2m<24{,}25$: dodici.
---
**Il secondo.** $3m<832{,}25$: $277$. Per la sicurezza ne servirebbero migliaia, e allora ci si accontenta di una probabilità di errore trascurabile.
:::

::: esercizio Dimensioni della chiave [medio]
Con $n=512$ e $q=3329$, dodici bit per numero, quanto deve valere $m$ perché $2^m$ superi $q^{n+1}$? Quanti byte occupa la chiave pubblica? Quanti ne servono per cifrare una chiave di $256$ bit?
>>> soluzione
**Le equazioni.** $m>513\cdot\log_23329=513\cdot11{,}70=6003$.
---
**La chiave.** $6003\cdot513\cdot1{,}5\approx4{,}6$ milioni di byte.
---
**Il messaggio.** $256\cdot513\cdot1{,}5\approx197\,000$ byte. Un sistema vero ne impiega $768$ in tutto.
:::

::: esercizio Somme ripetute [medio]
Si sommano $k$ messaggi cifrati con una chiave di $20$ equazioni, $\eta=1$ e $q=97$. Quanto vale il tremito tipico della somma? Fino a quale $k$ il confine resta a più di quattro volte il tremito?
>>> soluzione
**Un messaggio.** $\tfrac12\sqrt{20}=2{,}24$.
---
**Molti messaggi.** Le varianze si sommano: $2{,}24\sqrt k$, trascurando che le stesse equazioni compaiono più volte.
---
**Il limite.** $2{,}24\sqrt k<6{,}06$ dà $k\le7$. Per calcoli lunghi servono moduli enormi, oppure una pulizia periodica.
:::

::: esercizio Segreto ricavato dalle risposte [avanzato]
Bruno dice a chiunque il bit che ottiene decifrando. Un intruso sceglie $\vect u=(1,0,\dots,0)$ e varia $v$ da $0$ a $q-1$. Come trova $s_1$? Quante domande bastano, scegliendole bene?
>>> soluzione
**La risposta di Bruno.** Calcola $v-s_1$ e dice $0$ quando è a meno di un quarto di giro da zero.
---
**La lettura.** Le risposte $0$ formano un arco di mezzo giro centrato in $s_1$: trovati i due estremi, il centro è il segreto.
---
**Le domande.** Un estremo si trova dimezzando l'intervallo: circa $\log_2q$ domande. In tutto $n\log_2q$, seimila per $n=512$. Per questo la decifratura va sempre accompagnata da un controllo. $\square$
:::

## Hai capito? {#domande}

::: domanda Posizione del messaggio
Perché il bit sposta il risultato di $\lfloor q/2\rfloor$, invece che di $1$?
( ) Per rendere il messaggio più difficile da indovinare. | La segretezza viene dalla maschera.
( ) Perché $q$ è dispari. | La parità di $q$ è indifferente.
(x) Mezzo giro è la distanza massima fra due posizioni: nessuno spostamento tollera errori più grandi. | Uno spostamento di $1$ sarebbe sommerso dagli errori.
:::

::: domanda Aumento delle equazioni
Una chiave passa da $m$ a $4m$ equazioni, con gli stessi errori. Che cosa succede?
( ) Il tremito quadruplica. | Crescerebbe così se gli errori avessero tutti lo stesso segno.
(x) Il gruppo scelto da Ada è nascosto meglio, e il tremito raddoppia. | La radice di quattro è due.
( ) Il messaggio cifrato si allunga di quattro volte. | $(\vect u,v)$ ha sempre $n+1$ numeri: cresce la chiave.
:::

::: domanda Due cifrature dello stesso bit
Ada cifra due volte il bit $0$ con la stessa chiave pubblica. Che cosa vede Eva?
( ) Due coppie con la stessa $\vect u$. | Anche $\vect u$ dipende dal gruppo.
(x) Due coppie diverse, senza relazione visibile. | Cifrare è un atto casuale: serve proprio a questo.
( ) Due coppie uguali, e capisce che il bit è lo stesso. | I gruppi scelti sono diversi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La chiave pubblica è un elenco di equazioni con errori, quella segreta il vettore che le spiega.
- Si cifra sommando un gruppo a sorte di equazioni e aggiungendo mezzo giro se il bit è $1$.
- Chi ha il segreto toglie la maschera e trova gli errori accumulati: legge giusto se restano sotto $\tfrac q4$.
- Il tremito cresce come la radice di $m\,\eta$, e fissa il corridoio dei parametri.
- Chiavi e messaggi sono enormi: per ridurli serve una struttura.
:::

**Prima di questa lezione**: [Apprendimento con errori](unit:crittografia-su-reticoli-2); [Varianza e principali leggi discrete](unit:variabili-discrete-2).

**Dopo questa lezione**: [Reticoli a moduli e ML-KEM](unit:crittografia-su-reticoli-4).

**Per approfondire**: O. Regev, «On lattices, learning with errors, random linear codes, and cryptography», *Journal of the ACM*, 2009; C. Gentry, «Fully homomorphic encryption using ideal lattices», *ACM Symposium on Theory of Computing*, 2009; J. Katz, Y. Lindell, *Introduction to Modern Cryptography*, CRC Press, 2020, capitolo 14.

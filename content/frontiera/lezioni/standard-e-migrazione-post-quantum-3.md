---
unit: standard-e-migrazione-post-quantum-3
titolo: Firme basate su impronte
sottotitolo: Firmare con una sola funzione a senso unico, senza numeri primi, curve o reticoli
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Firma senza problemi algebrici
Una firma digitale prova che un messaggio viene da chi possiede una certa chiave, e che nessuno lo ha cambiato. RSA e le curve ellittiche la ricavano da un problema di aritmetica, e [Shor](unit:algoritmo-di-shor-4) li abbatte. I reticoli ne offrono un'altra, appoggiata a un problema più giovane. Per firmare il programma di avvio di un satellite, che nessuno potrà correggere per vent'anni, si vorrebbe qualcosa di più antico e più semplice. Qual è il minimo indispensabile per firmare?
:::

Una funzione che si calcola facilmente in un verso e non si sa percorrere nell'altro. Nient'altro. Leslie Lamport lo mostrò negli anni settanta, Ralph Merkle ne fece un sistema completo, e nel $2024$ quel sistema è diventato uno standard.

## L'idea in parole {#idea}

::: idea Un sentiero percorribile soltanto in discesa
Da una cima segreta parte un sentiero ripido, con otto cartelli numerati da $0$ a $7$. Lo si può scendere, risalirlo è impossibile. L'ultimo cartello sta nella piazza del paese, e tutti sanno che quel sentiero è di Bruno. Per «firmare» la cifra $5$ Bruno svela dove si trova il cartello $5$. Chiunque può raggiungerlo, scendere di due cartelli e arrivare in piazza: è la prova che il punto stava su quel sentiero, e solo chi conosce la cima poteva indicarlo.
:::

Il difetto si vede subito. Chi ha ricevuto il cartello $5$ può scendere al $6$, e dire che Bruno aveva firmato $6$. Si rimedia con un secondo sentiero, su cui Bruno firma la cifra **complementare**, $2$: chi vuole aumentare la prima deve diminuire la seconda, cioè risalire.

L'analogia ha due limiti.

- Un sentiero si può ripercorrere mille volte. Qui, dopo una firma, metà dei cartelli è pubblica: ogni sentiero serve per un messaggio solo.
- Che un pendio sia invalicabile si vede a occhio. Che una funzione sia a senso unico è una convinzione, sostenuta da decenni di tentativi falliti.

## L'esperimento guidato {#esperimento}

Ogni riga è un sentiero, dal segreto a sinistra al valore pubblico a destra. L'anello verde è il punto rivelato dalla firma. Toccando un numero nelle prime tre righe si diventa falsari: le frecce azzurre sono passi che chiunque può fare, le gialle quelli da fare all'indietro.

::: previsione Messaggi falsificabili senza controllo
Bruno firma il messaggio $6\,1\,4$ con tre catene da otto posti e **senza** cifre di controllo. Quanti dei $512$ messaggi possibili può firmare ora un falsario, compreso l'originale?
( ) Uno soltanto, l'originale.
(x) $56$.
( ) $256$, la metà.
( ) Tutti.
>>> esito
$56$: sono i messaggi con ogni cifra maggiore o uguale a quella firmata, $2\cdot7\cdot4$. Con le cifre di controllo scendono a uno. Chi alza una cifra abbassa la somma dei complementi, e almeno una catena va percorsa al contrario.
:::

::: laboratorio migrazione
{"vista":"firme","scelte":[{"nome":"6 1 4, con controllo","firmato":[6,1,4],"falso":[6,1,4],"controllo":true},{"nome":"6 1 4, senza controllo","firmato":[6,1,4],"falso":[6,1,4],"controllo":false},{"nome":"0 0 0, con controllo","firmato":[0,0,0],"falso":[0,0,0],"controllo":true}]}
---
Con il controllo prova a trasformare il messaggio toccando cifre più grandi: quale riga diventa gialla? Togli il controllo e ripeti. Perché il messaggio $0\,0\,0$ sarebbe il regalo peggiore, senza controllo?
:::

Con il controllo le frecce gialle compaiono sempre, qualunque cifra si tocchi. Firmare $0\,0\,0$ senza controllo svela le tre cime, e da quelle si raggiunge ogni messaggio.

## Il formalismo {#formalismo}

::: definizione Funzione d'impronta a senso unico
Una **funzione d'impronta** $H$ trasforma un testo qualunque in una sequenza di $n$ byte. È **a senso unico** se, data un'impronta scelta a sorte, nessuno sa trovare un testo che la produca con meno di circa $2^{8n}$ tentativi.
:::

Una macchina quantistica scende a circa $2^{4n}$ giri, con i limiti visti nella [lezione precedente](unit:standard-e-migrazione-post-quantum-2). Con $n=32$, come per SHA-256, restano $2^{128}$ giri in fila.

::: definizione Catena di impronte
Da un segreto casuale $x_0$ si calcola $x_{i+1}=H(x_i)$ fino a $x_{w-1}$, che si pubblica. Il numero $w$ è il parametro di **Winternitz**.
:::

::: lettura Percorribilità di una catena
{"w":424,"h":140,"items":[{"t":"rect","p":[16,64,48,40],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[40,90],"s":"x₀","size":17,"c":"muted","i":true},{"t":"arrow","p":[67,84,98,84],"c":"muted","w":2.2},{"t":"text","p":[82,74],"s":"H","size":14,"c":"muted","i":true},{"t":"rect","p":[102,64,48,40],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[126,90],"s":"x₁","size":17,"c":"muted","i":true},{"t":"arrow","p":[153,84,184,84],"c":"muted","w":2.2},{"t":"text","p":[168,74],"s":"H","size":14,"c":"muted","i":true},{"t":"rect","p":[188,64,48,40],"c":"force","r":6,"vuoto":true,"parte":"f"},{"t":"text","p":[212,90],"s":"x₂","size":17,"c":"force","i":true,"parte":"f"},{"t":"arrow","p":[239,84,270,84],"c":"muted","w":2.2},{"t":"text","p":[254,74],"s":"H","size":14,"c":"muted","i":true},{"t":"rect","p":[274,64,48,40],"c":"force2","r":6,"vuoto":true,"parte":"v"},{"t":"text","p":[298,90],"s":"x₃","size":17,"c":"force2","i":true,"parte":"v"},{"t":"arrow","p":[325,84,356,84],"c":"muted","w":2.2},{"t":"text","p":[340,74],"s":"H","size":14,"c":"muted","i":true},{"t":"rect","p":[360,64,48,40],"c":"force2","r":6,"vuoto":true,"parte":"v"},{"t":"text","p":[384,90],"s":"x₄","size":17,"c":"force2","i":true,"parte":"v"},{"t":"text","p":[40,128],"s":"segreto","size":14.5,"c":"muted"},{"t":"text","p":[212,128],"s":"firma","size":15,"c":"force","parte":"f"},{"t":"text","p":[384,128],"s":"pubblico","size":15,"c":"force2","parte":"v"},{"t":"arrow","p":[222,46,370,46],"c":"force2","w":2.4,"parte":"v"},{"t":"text","p":[298,36],"s":"chiunque","size":14.5,"c":"force2","parte":"v"},{"t":"arrow","p":[198,46,60,46],"c":"accent","w":2.4,"dash":"6 4","parte":"n"},{"t":"text","p":[126,36],"s":"nessuno","size":14.5,"c":"accent","parte":"n"}]}
---
$$x_0\to x_1\to\parte{f}{x_2}\to\parte{v}{x_3\to x_4},\qquad\parte{n}{x_2\not\to x_1}$$

[f] $x_2$ : la firma della cifra $2$
[v] $H(H(x_2))=x_4$ : la verifica, che chiunque può fare
[n] all'indietro : firmare $1$ richiederebbe di invertire $H$
:::

::: metodo Firma di Winternitz
1. Si calcola l'impronta del messaggio e la si scrive in base $w$: $\ell_1$ cifre $m_1,\dots,m_{\ell_1}$.
2. Si calcola la somma di controllo $C=\sum_i(w-1-m_i)$ e la si scrive in base $w$: altre $\ell_2$ cifre.
3. Per ogni cifra $d$, sulla sua catena, si pubblica il valore di posto $d$.
4. Chi verifica applica $H$ ancora $w-1-d$ volte a ciascun valore, e confronta con la chiave pubblica.
:::

::: legge Infalsificabilità con controllo
Se due messaggi hanno cifre diverse, almeno una delle $\ell_1+\ell_2$ cifre del secondo è **minore** di quella del primo. Falsificare richiede di invertire $H$ su almeno una catena.
:::

Con impronte di $32$ byte e $w=16$ servono $64+3=67$ catene, cioè una firma di $2144$ byte. Una base più grande accorcia la firma e allunga i calcoli.

**Da una firma a molte.** Ogni insieme di catene serve una volta. Per firmarne mille bisognerebbe pubblicare mille chiavi. Merkle trovò il modo di riassumerle in una.

::: definizione Albero di Merkle
Si mettono le impronte di $2^h$ chiavi pubbliche sulle foglie di un [albero binario](unit:strutture-dati-3). Ogni nodo è l'impronta dei suoi due figli uniti. La **radice** è la sola chiave pubblica. Chi usa la foglia $k$ allega le impronte dei $h$ nodi fratelli lungo il cammino, e con quelle chiunque ricalcola la radice.
:::

::: lettura Cammino di autenticazione
{"w":424,"h":216,"items":[{"t":"line","p":[212.0,34,122.0,82],"c":"force","w":2.6,"parte":"c"},{"t":"line","p":[212.0,34,302.0,82],"c":"muted","w":1.3},{"t":"line","p":[122.0,82,77.0,130],"c":"muted","w":1.3},{"t":"line","p":[122.0,82,167.0,130],"c":"force","w":2.6,"parte":"c"},{"t":"line","p":[302.0,82,257.0,130],"c":"muted","w":1.3},{"t":"line","p":[302.0,82,347.0,130],"c":"muted","w":1.3},{"t":"line","p":[77.0,130,54.5,178],"c":"muted","w":1.3},{"t":"line","p":[77.0,130,99.5,178],"c":"muted","w":1.3},{"t":"line","p":[167.0,130,144.5,178],"c":"force","w":2.6,"parte":"c"},{"t":"line","p":[167.0,130,189.5,178],"c":"muted","w":1.3},{"t":"line","p":[257.0,130,234.5,178],"c":"muted","w":1.3},{"t":"line","p":[257.0,130,279.5,178],"c":"muted","w":1.3},{"t":"line","p":[347.0,130,324.5,178],"c":"muted","w":1.3},{"t":"line","p":[347.0,130,369.5,178],"c":"muted","w":1.3},{"t":"circle","p":[212.0,34,9],"c":"force","parte":"c"},{"t":"circle","p":[122.0,82,9],"c":"force","parte":"c"},{"t":"circle","p":[302.0,82,9],"c":"accent","parte":"s"},{"t":"circle","p":[77.0,130,9],"c":"accent","parte":"s"},{"t":"circle","p":[167.0,130,9],"c":"force","parte":"c"},{"t":"circle","p":[257.0,130,9],"c":"muted"},{"t":"circle","p":[347.0,130,9],"c":"muted"},{"t":"circle","p":[54.5,178,9],"c":"muted"},{"t":"circle","p":[99.5,178,9],"c":"muted"},{"t":"circle","p":[144.5,178,9],"c":"force","parte":"c"},{"t":"circle","p":[189.5,178,9],"c":"accent","parte":"s"},{"t":"circle","p":[234.5,178,9],"c":"muted"},{"t":"circle","p":[279.5,178,9],"c":"muted"},{"t":"circle","p":[324.5,178,9],"c":"muted"},{"t":"circle","p":[369.5,178,9],"c":"muted"},{"t":"text","p":[230.0,32],"s":"radice pubblica","size":15,"c":"force","a":"start","parte":"c"},{"t":"text","p":[144.5,204],"s":"chiave usata","size":14.5,"c":"force","parte":"c"},{"t":"text","p":[392,204],"s":"impronte allegate","size":14.5,"c":"accent","a":"end","parte":"s"}]}
---
$$\parte{c}{\text{radice}}=H\bigl(H(\parte{s}{a_2},H(\parte{c}{k},\parte{s}{a_1})),\parte{s}{a_3}\bigr)$$

[c] cammino : dalla chiave usata alla radice, ricalcolato da chi verifica
[s] $a_1,a_2,a_3$ : una sola impronta per livello, allegata alla firma
:::

::: legge Costo di un albero
Un albero alto $h$ serve $2^h$ firme, ha una chiave pubblica di una sola impronta e aggiunge $h$ impronte a ogni firma.
:::

**Il contatore.** Usare due volte la stessa foglia è fatale. Chi firma deve ricordare quante ne ha consumate, anche dopo un guasto, anche se un archivio viene ripristinato. Gli schemi di questo tipo, come XMSS e LMS, sono ammessi dove il contatore si può custodire. Lo standard **SLH-DSA**, FIPS 205, lo elimina: usa un insieme di alberi alto più di sessanta livelli, sceglie la foglia a sorte, e all'ultimo piano mette chiavi che tollerano qualche riuso. Il prezzo è la lunghezza.

| Firma | Fondamento | Chiave pubblica, byte | Firma, byte |
|---|---|---|---|
| Ed25519 | curva ellittica, cade con Shor | $32$ | $64$ |
| ML-DSA-44 | reticoli | $1312$ | $2420$ |
| ML-DSA-65 | reticoli | $1952$ | $3309$ |
| SLH-DSA-128s | funzione d'impronta | $32$ | $7856$ |
| SLH-DSA-128f | funzione d'impronta | $32$ | $17\,088$ |

Le lettere `s` e `f` indicano la variante corta e quella veloce. Per l'uso quotidiano si sceglie ML-DSA. SLH-DSA è la riserva, e la scelta naturale per ciò che deve durare.

::: approfondimento Origine della firma di Lamport
Lamport ha raccontato che verso il $1975$, in un caffè di Berkeley, Whitfield Diffie gli espose un problema aperto: trovare una firma digitale. Lamport rispose subito, scrivendo la soluzione su un tovagliolo. Diffie la giudicò poco pratica, perché ogni chiave serviva una volta sola e occupava molto. Era vero, e per trent'anni vinse RSA, più compatto. Oggi l'idea del tovagliolo è lo standard che si sceglie quando si vuole dormire tranquilli: il suo solo presupposto è che le impronte non si invertano, e senza quello crollerebbero comunque tutte le altre firme.
:::

## Le dimostrazioni {#dimostrazione}

**Il controllo costringe a risalire.** Siano $m$ e $m'$ due sequenze di cifre diverse, con somme di controllo $C$ e $C'$. Se qualche cifra di $m'$ è minore di quella di $m$, la tesi è vera. Altrimenti tutte sono maggiori o uguali, e almeno una è maggiore: allora $C'<C$. Scritti in base $w$ con lo stesso numero di cifre, il primo posto in cui $C$ e $C'$ differiscono ha una cifra minore in $C'$. In ogni caso una catena va percorsa verso il segreto. $\square$

**L'albero non si può ritoccare.** Supponiamo che un falsario presenti una foglia diversa, con impronte allegate che portano alla stessa radice. Confrontiamo il suo cammino con quello vero, dalla radice in giù: la radice coincide, la foglia no. C'è quindi un livello in cui due coppie diverse di figli hanno la stessa impronta. Il falsario ha trovato due testi con la stessa impronta, e si è supposto che nessuno sappia farlo. $\square$

## Esempi svolti {#esempi}

::: esempio Cifre di controllo di un messaggio
In base $8$, calcola il controllo per $6\,1\,4$ e per $7\,1\,4$. Quale catena dovrebbe invertire un falsario?

**Il primo.** $1+6+3=10$, in base $8$ si scrive $1\,2$.

**Il secondo.** $0+6+3=9$, cioè $1\,1$.

**La catena.** L'ultima, da $2$ a $1$: un passo solo all'indietro, e nessuno sa farlo.
:::

::: esempio Firma di Lamport
Lamport firmava bit per bit: due segreti per ogni bit dell'impronta, di cui si svela quello corrispondente. Con impronte di $32$ byte, quanto occupano chiave pubblica e firma? Confronta con Winternitz.

**Lamport.** $256$ bit: chiave $2\cdot256\cdot32=16\,384$ byte, firma $256\cdot32=8192$.

**Winternitz.** Con $w=16$ la firma è di $2144$ byte, e la chiave si ricalcola dalla firma stessa: basta pubblicarne l'impronta. Quasi quattro volte meno, in cambio di circa mille impronte da calcolare.
:::

::: esempio Albero per un milione di firme
Un albero ha $h=20$, con firme di Winternitz da $2144$ byte. Quanto è lunga ogni firma completa? Quante impronte servono per costruire la radice?

**La firma.** $2144+20\cdot32=2784$ byte, più il numero della foglia.

**La costruzione.** Per ogni foglia $67\cdot15=1005$ impronte: $1005\cdot2^{20}\approx10^9$, pochi minuti su un calcolatore comune. Con $h=60$ servirebbero milioni di anni, e per questo SLH-DSA costruisce l'albero a piani, soltanto dove serve.
:::

```python Una firma completa in trenta righe
from hashlib import sha256

W, N = 16, 32
H = lambda *x: sha256(b"".join(x)).digest()

def catena(x, passi):
    for _ in range(passi):
        x = H(x)
    return x

def cifre(testo, controllo=True):
    d = [int(c, 16) for c in H(testo).hex()]
    s = sum(W - 1 - c for c in d)
    return d + ([s >> 8, s >> 4 & 15, s & 15] if controllo else [])

segreto = lambda foglia, i: H(b"seme segreto", bytes([foglia, i]))
pubblica = lambda foglia: H(*(catena(segreto(foglia, i), W - 1) for i in range(67)))

livelli = [[pubblica(k) for k in range(16)]]               # albero di Merkle con sedici chiavi
while len(livelli[-1]) > 1:
    a = livelli[-1]
    livelli.append([H(a[k], a[k + 1]) for k in range(0, len(a), 2)])
radice = livelli[-1][0]

def firma(testo, k):
    valori = [catena(segreto(k, i), d) for i, d in enumerate(cifre(testo))]
    return k, valori, [livelli[h][(k >> h) ^ 1] for h in range(4)]

def verifica(testo, firmata):
    k, valori, fratelli = firmata
    x = H(*(catena(v, W - 1 - d) for v, d in zip(valori, cifre(testo))))
    for h, f in enumerate(fratelli):
        x = H(f, x) if k >> h & 1 else H(x, f)
    return x == radice

f = firma(b"apri la valvola 7", 5)
print("chiave pubblica:", len(radice), "byte   firma:", N * (len(f[1]) + len(f[2])), "byte")
print("messaggio giusto:", verifica(b"apri la valvola 7", f))
print("messaggio cambiato:", verifica(b"apri la valvola 8", f))
a, b = cifre(b"apri la valvola 7"), cifre(b"apri la valvola 8")
print("catene da risalire per falsificare:", sum(y < x for x, y in zip(a, b)), "su", len(a))
>>> uscita
chiave pubblica: 32 byte   firma: 2272 byte
messaggio giusto: True
messaggio cambiato: False
catene da risalire per falsificare: 31 su 67
```

Una funzione d'impronta della libreria di base, e nessun'altra matematica. Lo standard aggiunge cautele: ogni impronta riceve un indirizzo diverso, così che un attacco non valga per tutte insieme.

## Gli errori tipici {#errori}

::: errore Due messaggi con le stesse catene
Dopo due firme il falsario conosce, per ogni catena, il punto più arretrato dei due. Basta che un terzo messaggio stia sopra entrambi in ogni cifra, controllo compreso, e la firma è sua.
:::

::: errore Archivio ripristinato
Un sistema con contatore viene salvato, firma altre dieci volte, si guasta e viene ripristinato dal salvataggio. Il contatore è tornato indietro, e le prossime dieci firme riuseranno chiavi già spese. Per questo lo standard vieta di esportare quelle chiavi dagli apparecchi che le custodiscono.
:::

::: errore Firma usata per cifrare
Una funzione d'impronta basta per firmare, e si conosce un argomento per cui da sola non basta a scambiare chiavi con chi non si è mai incontrato. Per quel compito serve una struttura in più, come i [reticoli](unit:crittografia-su-reticoli-4).
:::

## Esercizi {#esercizi}

::: esercizio Controllo in base sedici [base]
Con $w=16$ il messaggio ha le cifre $3\,15\,0\,9$. Calcola le cifre di controllo. Quante volte deve applicare $H$ chi verifica, in tutto?
>>> soluzione
**Il controllo.** $12+0+15+6=33$, cioè $2\,1$ in base $16$.
---
**La verifica.** Sulle quattro cifre $33$ applicazioni, sulle due di controllo $13+14=27$: sessanta.
:::

::: esercizio Lunghezza del cammino [base]
Quante firme offre un albero alto $10$? Di quanti byte allunga ogni firma, con impronte da $32$ byte? E un albero alto $30$?
>>> soluzione
**Il primo.** $1024$ firme, $320$ byte.
---
**Il secondo.** Oltre un miliardo di firme, $960$ byte. Il cammino cresce come il logaritmo; la costruzione cresce con il numero delle foglie.
:::

::: esercizio Riuso di una chiave monouso [medio]
In base $8$ Bruno firma con le stesse catene $6\,1\,4$ e $2\,5\,4$, controllo compreso. Quali punti conosce il falsario? Mostra che può firmare $2\,1\,4$.
>>> soluzione
**I controlli.** $6\,1\,4$ ha somma $10$, cioè $1\,2$. $2\,5\,4$ ha somma $5+2+3=10$, di nuovo $1\,2$.
---
**I punti.** Per ogni catena il minore: $2\,1\,4$ e $1\,2$.
---
**Il falso.** $2\,1\,4$ ha controllo $5+6+3=14$, cioè $1\,6$. Le prime quattro cifre sono già note, e l'ultima si raggiunge in avanti da $2$ a $6$. La firma è valida, e Bruno non l'ha mai fatta.
:::

::: esercizio Scelta della base [medio]
Con impronte da $32$ byte confronta $w=4$, $16$ e $256$: catene, byte e impronte da calcolare per creare la chiave. Quale conviene a un sensore che trasmette via radio, e quale a un servizio che verifica milioni di firme?
>>> soluzione
**I conti.** $w=4$: $128+5=133$ catene, $4256$ byte, $399$ impronte. $w=16$: $67$, $2144$, $1005$. $w=256$: $32+2=34$, $1088$, $8670$.
---
**La scelta.** Al sensore la radio costa più del calcolo: $w=256$. Al servizio conviene $w=4$ o $16$. Da $16$ a $256$ i byte si dimezzano e il lavoro cresce di quasi nove volte: lo standard si ferma a $16$.
:::

::: esercizio Foglia scelta a sorte [avanzato]
Per evitare il contatore si sceglie la foglia a sorte fra $2^h$. Con $h=20$, quale probabilità c'è di riusarne una entro mille firme? Quanto deve valere $h$ perché dopo $2^{40}$ firme la probabilità resti sotto $2^{-20}$? Perché SLH-DSA può accontentarsi di $h$ fra $63$ e $68$?
>>> soluzione
**Mille firme.** Con la formula delle [collisioni](unit:variabili-discrete-4), $1-e^{-k^2/2^{h+1}}=1-e^{-10^6/2^{21}}=38\%$.
---
**L'altezza.** $\tfrac{2^{80}}{2^{h+1}}\le2^{-20}$ dà $h\ge99$: firme troppo lunghe.
---
**Il compromesso.** All'ultimo piano SLH-DSA mette chiavi che svelano una piccola parte dei propri segreti a ogni firma, e restano sicure dopo alcuni riusi. Le collisioni accadono e fanno poco danno, e bastano una sessantina di livelli per $2^{64}$ firme. $\square$
:::

## Hai capito? {#domande}

::: domanda Funzione delle cifre di controllo
Che cosa impediscono le cifre di controllo?
(x) Di aumentare le cifre del messaggio calcolando impronte in avanti. | Aumentare una cifra ne abbassa una di controllo.
( ) Gli errori di trasmissione della firma. | Li rivela già la verifica.
( ) Di usare due volte la stessa chiave. | Per questo serve un contatore, o una scelta a sorte.
:::

::: domanda Chiave pubblica di un albero
Un albero di Merkle riassume un milione di chiavi. Che cosa si pubblica?
( ) Le impronte di un livello intermedio. | Sarebbe possibile, e più ingombrante.
(x) La sola radice, $32$ byte. | Ogni firma porta con sé le impronte per risalirvi.
( ) Il milione di chiavi, in ordine. | L'albero serve a evitarlo.
:::

::: domanda Scelta fra due standard
Una pagina web si apre verificando cinque firme. Il programma di avvio di un apparecchio medico ne verifica una, e resterà in uso vent'anni. Quali firme conviene usare?
( ) SLH-DSA per la pagina, ML-DSA per l'apparecchio. | Cinque firme da otto chilobyte rallenterebbero la pagina.
( ) Ed25519 per entrambi, perché è la più breve. | Cade con la macchina quantistica.
(x) ML-DSA per la pagina, SLH-DSA per l'apparecchio. | La prima pesa meno, la seconda ha il fondamento più solido.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per firmare basta una funzione a senso unico: la firma è un punto di una catena, la verifica percorre il resto.
- Le cifre di controllo obbligano il falsario a invertire almeno un'impronta.
- Ogni chiave di catene vale per un messaggio; un albero di Merkle ne riassume molte in una radice.
- SLH-DSA elimina il contatore e firma con $7856$ byte o più; ML-DSA, sui reticoli, con circa un terzo.
- È il fondamento più prudente, adatto a ciò che deve durare decenni.
:::

**Prima di questa lezione**: [Livelli di sicurezza e costo degli attacchi](unit:standard-e-migrazione-post-quantum-2); [Codici di controllo e sistema RSA](unit:aritmetica-modulare-4).

**Dopo questa lezione**: [Scambi ibridi e piano di migrazione](unit:standard-e-migrazione-post-quantum-4).

**Per approfondire**: L. Lamport, «Constructing digital signatures from a one way function», SRI, 1979; R. C. Merkle, «A certified digital signature», *Crypto*, 1989; NIST, *Stateless Hash-Based Digital Signature Standard*, FIPS 205, 2024.

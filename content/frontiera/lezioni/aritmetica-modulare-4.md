---
unit: aritmetica-modulare-4
titolo: Codici di controllo e sistema RSA
sottotitolo: Resti che scoprono errori di battitura, resti che nascondono messaggi, resti che dicono il giorno della settimana
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Cifre di controllo dell'IBAN
Un codice IBAN italiano ha $27$ caratteri. Chi lo ricopia scambiando due cifre vicine, o sbagliandone una, riceve subito un avviso: il codice è inesistente. La banca non ha ancora cercato il conto in nessun archivio. Come fa a saperlo?
:::

Le due cifre dopo la sigla del paese sono calcolate in modo che il numero intero, letto in un certo ordine, dia resto $1$ nella divisione per $97$. Un errore cambia il resto, e il controllo fallisce. La stessa aritmetica protegge libri, carte di credito e codici fiscali dagli errori involontari. Con numeri molto più grandi protegge i messaggi da chi vuole leggerli. E con un $7$ al posto del $97$ dice in che giorno della settimana si è nati.

## L'idea in parole {#idea}

::: idea Un vincolo che gli errori rompono
Si aggiunge a un numero un poco di informazione superflua, scelta in modo che un resto valga sempre lo stesso. Chi riceve il numero ricalcola il resto. Se è diverso, c'è stato un errore. La scelta del modulo decide **quali** errori si vedono: conta che gli spostamenti prodotti dagli errori frequenti siano diversi da zero modulo $n$.
:::

Un commesso conta la merce in uscita e scrive in fondo alla bolla il numero dei pezzi. Chi riceve riconta. Se i totali differiscono, qualcosa è andato perso; se coincidono, quasi sempre è tutto a posto.

L'analogia ha due limiti.

- Un totale lascia passare gli scambi: due pezzi invertiti danno la stessa somma. I codici veri danno a ogni posto un **peso** diverso, e così vedono anche gli scambi.
- Il controllo difende dalle distrazioni. Chi vuole ingannare ricalcola le cifre di controllo, che sono pubbliche. Contro un avversario servono i metodi della crittografia.

## L'esperimento guidato {#esperimento}

::: previsione Errori non rilevati dall'ISBN
Il codice dei libri, l'ISBN di $13$ cifre, usa pesi alternati $1$ e $3$ e chiede che la somma sia un multiplo di $10$. Quale errore può passare inosservato?
( ) Una cifra sbagliata.
(x) Lo scambio di due cifre vicine come $1$ e $6$.
( ) Lo scambio di due cifre vicine qualsiasi.
( ) Nessuno.
>>> esito
Scambiando $a$ e $b$ la somma cambia di $2(a-b)$. Se le cifre differiscono di $5$ il cambiamento è $10$, e modulo $10$ è zero. $9781623456788$ e $9786123456788$ passano entrambi il controllo. Le altre coppie si vedono tutte.
:::

::: laboratorio orologio
{"vista":"giri","n":10,"a":3,"operazione":"per","scelte":[{"nome":"peso 3, resto per 10","n":10,"a":3,"operazione":"per"},{"nome":"peso 2, resto per 10","n":10,"a":2,"operazione":"per"},{"nome":"peso 2, resto per 11","n":11,"a":2,"operazione":"per"}]}
---
Una cifra $x$ con peso $a$ contribuisce al controllo con $ax$. Se due cifre diverse arrivano nello stesso punto, uno sbaglio fra loro è invisibile. Con quali pesi, modulo $10$, ogni cifra sbagliata si vede? E modulo $11$?
:::

Il peso deve essere invertibile: modulo $10$ vanno bene $1,3,7,9$, modulo $11$ tutti quelli da $1$ a $10$. Perché si vedano anche gli scambi serve che la **differenza** fra pesi vicini sia invertibile. Modulo $10$ i pesi buoni sono dispari, la loro differenza è pari, e le due richieste si contraddicono. Con un modulo primo il conflitto sparisce, ed è la ragione di $11$ e di $97$.

## Il formalismo {#formalismo}

::: legge Errori rilevati da un codice di controllo
Sia $\sum w_ix_i\equiv c\pmod n$. Un errore $x_i\to x_i'$ si vede sempre se $w_i(x_i-x_i')\not\equiv0$ per ogni coppia di cifre diverse. Uno scambio di $x_i$ e $x_j$ si vede se $(w_i-w_j)(x_i-x_j)\not\equiv0$.
:::

| Codice | Modulo | Pesi | Errori singoli | Scambi vicini |
|---|---|---|---|---|
| ISBN di $13$ cifre, codici a barre | $10$ | $1,3,1,3,\dots$ | tutti | tutti tranne le differenze di $5$ |
| vecchio ISBN di $10$ cifre | $11$ | $10,9,\dots,1$ | tutti | tutti |
| IBAN | $97$ | potenze di $10$ | tutti | tutti |

Il vecchio ISBN pagava la sua forza con una stranezza: il resto poteva valere $10$, e lo si scriveva con la lettera X.

**Chiavi pubbliche.** Nel 1977 Ron Rivest, Adi Shamir e Leonard Adleman trovarono un modo di cifrare in cui la chiave per chiudere è diversa da quella per aprire, e la prima si può pubblicare.

::: legge Sistema crittografico RSA
Si scelgono due primi $p,q$ e si pone $n=pq$, $\varphi=(p-1)(q-1)$. Si sceglie $e$ primo con $\varphi$, e si calcola $d\equiv e^{-1}\pmod\varphi$. La coppia $(n,e)$ è pubblica, $d$ è segreto. Per $0\le m<n$: si cifra con $c\equiv m^e$, si decifra con $m\equiv c^d\pmod n$.
:::

::: lettura Andata pubblica, ritorno segreto
{"w":420,"h":204,"items":[{"t":"poly","pts":[[28,74],[112,74],[112,130],[28,130]],"close":true,"c":"force","w":2.8,"parte":"m"},{"t":"text","p":[70,110],"s":"42","c":"force","size":24,"parte":"m"},{"t":"poly","pts":[[168,74],[252,74],[252,130],[168,130]],"close":true,"c":"force4","w":2.8,"parte":"c"},{"t":"text","p":[210,110],"s":"189","c":"force4","size":24,"parte":"c"},{"t":"poly","pts":[[308,74],[392,74],[392,130],[308,130]],"close":true,"c":"force","w":2.8,"parte":"m"},{"t":"text","p":[350,110],"s":"42","c":"force","size":24,"parte":"m"},{"t":"arrow","p":[116,102,164,102],"c":"force3","w":3.4,"parte":"e"},{"t":"arrow","p":[256,102,304,102],"c":"force2","w":3.4,"parte":"d"},{"t":"text","p":[140,60],"s":"e = 3","c":"force3","size":18,"parte":"e"},{"t":"text","p":[280,60],"s":"d = 235","c":"force2","size":18,"parte":"d"},{"t":"text","p":[140,38],"s":"pubblica","c":"force3","size":15,"parte":"e"},{"t":"text","p":[280,38],"s":"segreta","c":"force2","size":15,"parte":"d"},{"t":"text","p":[70,154],"s":"messaggio","c":"force","size":14,"parte":"m"},{"t":"text","p":[210,154],"s":"in viaggio","c":"force4","size":14,"parte":"c"},{"t":"text","p":[350,154],"s":"messaggio","c":"force","size":14,"parte":"m"},{"t":"text","p":[210,188],"s":"n = 17 · 23 = 391","c":"muted","size":16}]}
---
$$\parte{m}{m}\;\xrightarrow{\;\parte{e}{x\,\mapsto\,x^{3}}\;}\;\parte{c}{c}\;\xrightarrow{\;\parte{d}{x\,\mapsto\,x^{235}}\;}\;\parte{m}{m}\pmod{391}$$

[m] $42$ : il messaggio, un numero minore di $n$
[e] $e=3$ : la chiave pubblica: chiunque può cifrare
[c] $189$ : ciò che viaggia sulla rete, sotto gli occhi di tutti
[d] $d=235$ : la chiave segreta: si calcola soltanto conoscendo $\varphi=16\cdot22=352$
:::

Trovare $d$ conoscendo $p$ e $q$ è un attimo, con Euclide. Conoscendo soltanto $n$ bisogna prima scomporlo, e per numeri di $600$ cifre nessuno sa farlo in tempi ragionevoli con i calcolatori di oggi. La sicurezza riposa su questa differenza, che è un'esperienza accumulata, e un teorema che la garantisca manca. Un calcolatore quantistico abbastanza grande la cancellerebbe, e per questo si stanno adottando metodi nuovi.

**Calendari.** Un anno comune ha $365\equiv1\pmod7$ giorni: la stessa data avanza di un giorno della settimana, e di due se in mezzo c'è un $29$ febbraio. Nel calendario gregoriano sono bisestili gli anni divisibili per $4$, esclusi quelli divisibili per $100$ e non per $400$.

::: approfondimento Distribuzione dei venerdì tredici
In quattrocento anni gregoriani ci sono $97$ anni bisestili, quindi $400\cdot365+97=146\,097$ giorni. Questo numero è divisibile per $7$: dopo quattro secoli il calendario ricomincia identico, giorni della settimana compresi. La conseguenza è curiosa. I mesi di quattro secoli sono $4800$, e $4800$ diviso $7$ dà resto. I giorni $13$ sono quindi impossibili da distribuire in parti uguali fra i sette giorni della settimana, e contandoli si trova che il più frequente è il venerdì: $688$ volte, contro le $684$ del giovedì e del sabato. Per la stessa ragione il $1^\circ$ gennaio di un anno che chiude un secolo cade sempre negli stessi quattro giorni della settimana, e mai negli altri tre. Un calendario sembra un oggetto irregolare, ed è una costruzione aritmetica precisa.
:::

## Le dimostrazioni {#dimostrazione}

**RSA decifra.** Per costruzione $ed=1+k\varphi=1+k(p-1)(q-1)$. Si lavora modulo $p$. Se $p$ non divide $m$, per il teorema di Fermat $m^{ed}=m\cdot\big(m^{p-1}\big)^{k(q-1)}\equiv m$. Se $p$ divide $m$, entrambi i membri sono $0$. Quindi $m^{ed}\equiv m\pmod p$ in ogni caso, e lo stesso modulo $q$. La differenza $m^{ed}-m$ è multiplo di $p$ e di $q$, che sono primi diversi, e perciò di $n$. $\square$

**L'IBAN vede errori singoli e scambi.** Un errore in una cifra cambia il numero di $\delta\cdot10^k$, con $1\le|\delta|\le9$. Uno scambio fra cifre vicine lo cambia di $9(a-b)10^k$, con $1\le|a-b|\le9$. Il numero $97$ è primo, più grande di $81$, e primo con $10$: in nessun caso divide il cambiamento. $\square$

## Esempi svolti {#esempi}

::: esempio Cifra di controllo di un ISBN
Le prime dodici cifre di un ISBN sono $978162345678$. Trovare l'ultima.

**La somma pesata.** $9+3\cdot7+8+3\cdot1+6+3\cdot2+3+3\cdot4+5+3\cdot6+7+3\cdot8=122$.

**Il complemento.** Serve un multiplo di $10$: $130-122=8$.

**Il codice.** $9781623456788$.
:::

::: esempio Cifratura RSA con numeri piccoli
$p=5$, $q=11$, $e=3$, messaggio $m=7$.

**Le chiavi.** $n=55$, $\varphi=40$. Da $3d\equiv1\pmod{40}$: $d=27$, perché $81=2\cdot40+1$.

**Si cifra.** $7^3=343=6\cdot55+13$: $c=13$.

**Si decifra.** $13^{27}$, con $27=16+8+2+1$: $13^2\equiv4$, $13^4\equiv16$, $13^8\equiv36$, $13^{16}\equiv31$. Il prodotto $31\cdot36\cdot4\cdot13\equiv7$.

**Attenzione.** Con numeri così piccoli chiunque scompone $55$. L'esempio mostra il meccanismo, e la sicurezza richiede primi di centinaia di cifre, oltre a regole precise per preparare il messaggio.
:::

::: esempio Calcolo di una data futura
Il $25$ dicembre $2026$ è venerdì. Che giorno sarà il $25$ dicembre $2030$? E in quale anno sarà di nuovo venerdì?

**Gli scatti.** Da un Natale al successivo si avanza di $1$, o di $2$ se il febbraio compreso ha $29$ giorni, come nel $2028$.

**Fino al $2030$.** $1+2+1+1=5$ giorni dopo venerdì: mercoledì.

**Il ritorno.** Le somme successive sono $6,8,9,10,11,13,14$: si arriva a un multiplo di $7$ nel $2037$.
:::

Il programma controlla un IBAN inventato, prova tutti gli errori possibili, e usa RSA con numeri piccoli.

```python Controllare e cifrare
def iban(s):
    return int("".join(str(int(c, 36)) for c in s[4:] + s[:4])) % 97

conto = "IT17X0123412345000001234567"
print("resto:", iban(conto))

sviste = 0
for i, c in enumerate(conto):
    if c.isdigit():
        for z in "0123456789".replace(c, ""):
            sviste += iban(conto[:i] + z + conto[i + 1:]) == 1
    if i > 4:
        t = conto[:i - 1] + c + conto[i - 1] + conto[i + 1:]
        sviste += t != conto and iban(t) == 1
print("sviste che sfuggono:", sviste)

p, q, e = 17, 23, 3
n, d = p * q, pow(e, -1, (p - 1) * (q - 1))
for m in (42, 7, 100):
    c = pow(m, e, n)
    print(m, "->", c, "->", pow(c, d, n))
>>> uscita
resto: 1
sviste che sfuggono: 0
42 -> 189 -> 42
7 -> 343 -> 7
100 -> 213 -> 100
```

La funzione `iban` sposta in fondo i primi quattro caratteri e traduce le lettere in numeri da $10$ a $35$, come prescrive la norma.

## Gli errori tipici {#errori}

::: errore Validità formale di un codice
Il controllo dice che il numero è scritto in modo coerente. L'IBAN del programma lo supera, ed è inventato.
:::

::: errore RSA privo di riempimento casuale
Cifrare lo stesso messaggio due volte darebbe lo stesso risultato, e chi intercetta potrebbe provare i messaggi probabili uno per uno. Nella pratica si aggiungono bit casuali secondo schemi studiati, e si usano librerie controllate da molti.
:::

::: errore Regola incompleta degli anni bisestili
Il $1900$ era un anno comune, il $2000$ bisestile. Un programma che divide soltanto per $4$ funziona dal $1901$ al $2099$, abbastanza a lungo da nascondere l'errore.
:::

## Esercizi {#esercizi}

::: esercizio Verifica di due codici [base]
Il codice $9788806219451$ rispetta la regola dei libri? E lo stesso codice con le ultime due cifre scambiate?
>>> soluzione
**La somma pesata.** Posti dispari: $9+8+8+6+1+4+1=37$. Posti pari: $7+8+0+2+9+5=31$, per $3$ fa $93$.
---
**Il verdetto.** $130$, multiplo di $10$: valido.
---
**Con lo scambio.** La somma cambia di $2(5-1)=8$: l'errore si vede.
:::

::: esercizio Chiavi RSA e decifratura [base]
Con $p=3$, $q=11$, $e=7$ trova $n$, $\varphi$, $d$, poi cifra e decifra $m=5$.
>>> soluzione
**Le chiavi.** $n=33$, $\varphi=20$, $d=3$ perché $7\cdot3=21\equiv1$.
---
**Si cifra.** $5^7$: $5^2=25$, $5^4=625\equiv31$, $5^7\equiv31\cdot25\cdot5\equiv14$.
---
**Si decifra.** $14^3=2744=83\cdot33+5$.
:::

::: esercizio Scelta dei pesi di un codice [medio]
Un codice usa cifre $x_1,\dots,x_6$ con pesi $1,2,3,4,5,6$ e modulo $11$. Vede tutti gli errori singoli? Tutti gli scambi, anche fra posti lontani? Con modulo $10$ che cosa cambierebbe?
>>> soluzione
**Errori singoli.** Peso e differenza stanno fra $1$ e $9$ in valore assoluto, e $11$ è primo: il prodotto è diverso da zero.
---
**Scambi.** Anche la differenza dei pesi sta fra $1$ e $5$: tutti visibili.
---
**Con $10$.** Il peso $5$ confonde due cifre che differiscono di un numero pari, i pesi pari quelle che differiscono di $5$.
:::

::: esercizio Giorno della settimana di una data storica [medio]
Il $1^\circ$ gennaio $2000$ era sabato. In che giorno cadeva il $1^\circ$ gennaio $2100$? Mostra che nel calendario gregoriano il $1^\circ$ gennaio di un anno $400k$ è sempre sabato.
>>> soluzione
**I cento anni.** Dal $2000$ al $2099$ gli anni bisestili sono $25$, compreso il $2000$. I giorni sono $36\,500+25=36\,525$.
---
**Il resto.** $36\,525=5217\cdot7+6$: sei giorni dopo sabato, venerdì.
---
**I quattro secoli.** $146\,097=7\cdot20\,871$: si torna allo stesso giorno.
:::

::: esercizio Fattorizzazione da $\varphi(n)$ [avanzato]
Dimostra che chi conosce $n=pq$ e $\varphi(n)$ ricava subito $p$ e $q$. Applicalo a $n=391$, $\varphi=352$. Che cosa ne segue sulla segretezza di $\varphi$?
>>> soluzione
**La somma.** $\varphi=(p-1)(q-1)=n-(p+q)+1$, quindi $p+q=n+1-\varphi$.
---
**Somma e prodotto.** $p$ e $q$ sono le radici di $x^2-(p+q)x+n=0$.
---
**Il caso.** $p+q=40$: $x^2-40x+391=0$, $x=20\pm\sqrt{9}$: $17$ e $23$.
---
**La conseguenza.** Conoscere $\varphi$ equivale a scomporre $n$. Dopo aver calcolato $d$ conviene cancellare $\varphi$, e proteggere $p$ e $q$ quanto $d$.
:::

## Hai capito? {#domande}

::: domanda Vantaggi di un modulo primo
Un modulo primo come $97$ è comodo per i codici di controllo perché:
( ) I numeri primi sono segreti. | Il modulo è pubblico e uguale per tutti.
(x) Un prodotto di numeri diversi da zero resta diverso da zero. | Così peso ed errore, moltiplicati, sono sempre visibili.
( ) I conti sono più veloci. | La velocità è la stessa con $96$ o con $100$.
:::

::: domanda Uso della chiave pubblica e della chiave privata
In RSA, Bruno pubblica $(n,e)$ e tiene segreto $d$. Ada vuole mandargli un messaggio. Quale chiave usa?
(x) Quella pubblica di Bruno. | Così soltanto lui può aprirlo, con $d$.
( ) La propria chiave segreta. | Chiunque potrebbe aprirlo con la chiave pubblica di Ada: è il principio della firma.
( ) La chiave segreta di Bruno. | Soltanto Bruno la conosce.
:::

::: domanda Ciclo di ventotto anni
Una persona è nata di mercoledì. Al compimento dei $28$ anni, senza anni secolari in mezzo, il compleanno cade:
( ) Di giovedì. | Sarebbe così dopo un anno comune.
(x) Di mercoledì. | $28$ anni con $7$ bisestili danno $28+7=35\equiv0$.
( ) Dipende dal mese di nascita. | In $28$ anni consecutivi i $29$ febbraio attraversati sono sempre sette.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un codice di controllo fissa un resto: vede gli errori che lo cambiano.
- Pesi e differenze fra pesi devono essere invertibili; un modulo primo lo rende facile.
- RSA: $c\equiv m^e$, $m\equiv c^d$, con $ed\equiv1\pmod{(p-1)(q-1)}$.
- Il giorno della settimana avanza di $1$ per anno, di $2$ se si attraversa un $29$ febbraio.
:::

**Prima di questa lezione**: [Potenze modulari e teorema cinese dei resti](unit:aritmetica-modulare-3).

**Dopo questa lezione**: [Gruppi di simmetria](unit:gruppi-anelli-e-campi-finiti-1), [Codici di Reed-Solomon e scambio di chiavi](unit:gruppi-anelli-e-campi-finiti-4). Per il modo in cui una macchina quantistica attaccherebbe RSA: [Fattorizzazione e ricerca del periodo](unit:algoritmo-di-shor-1).

**Per approfondire**: S. Singh, *Codici e segreti*; E. Reingold e N. Dershowitz, *Calendrical Calculations*.

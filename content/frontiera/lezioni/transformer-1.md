---
unit: transformer-1
titolo: Token e vettori delle parole
sottotitolo: Pezzi di parola, righe di una tabella, e un segno per ogni posto
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Parole assenti dal vocabolario
Una rete lavora con i numeri. Per farle leggere un testo si può dare un numero a ogni parola: «casa» è la $1$, «gatto» la $2$. Poi arriva «gattini», che nel dizionario manca. E anche se ci fosse, perché il $2$ dovrebbe somigliare più al $3$ che al $4817$?
:::

Sono due problemi. Il primo: con quali **mattoni** scrivere qualunque testo, compresi nomi, errori e parole nuove. Il secondo: come rappresentare un mattone in modo che significati vicini diano numeri vicini.

## L'idea in parole {#idea}

::: idea Il tipografo pigro
Un tipografo compone i testi una lettera alla volta. Dopo qualche giorno nota che «c» e «h» gli servono quasi sempre insieme, e si fa fondere un blocchetto «ch». Poi uno per «che», poi uno per «zione». Ogni volta sceglie la coppia che gli capita più spesso. Dopo qualche centinaio di blocchetti compone le parole comuni con un gesto solo, e quelle rare ancora a pezzi: nessuna gli è impossibile.
:::

I blocchetti sono i **pezzi**, in inglese *token*. Ogni pezzo ha una scheda con qualche centinaio di numeri, e la rete impara da sola che cosa scriverci.

L'analogia ha due limiti.

- Il tipografo sa leggere. Le fusioni si scelgono contando, e i pezzi che ne escono ignorano sillabe e radici: a volte tagliano una parola in punti assurdi.
- Un blocchetto pesa sempre uguale. Il numero dei pezzi cambia molto da una lingua all'altra: chi scrive in una lingua poco presente nei testi di partenza spende più pezzi per dire la stessa cosa.

## L'esperimento guidato {#esperimento}

::: previsione Fusioni successive di coppie
Le fusioni si imparano sul testo di ventiquattro lezioni di questo sito, circa quindicimila parole. Si parte dalle lettere: in un testo nuovo servono più di cinque pezzi per parola, contando il segno che la chiude. Dopo le prime $60$ fusioni, quanti ne servono?
( ) Quasi cinque: sessanta coppie sono poche rispetto a migliaia di parole.
(x) Poco più di tre.
( ) Circa due e mezzo.
( ) Uno: ogni parola diventa un pezzo.
>>> esito
Si scende da 5,4 a 3,2 pezzi per parola. Le prime coppie valgono molto più delle altre: la più frequente compare più di tremila volte, la sessantesima meno di duecento. Per arrivare a 2,1 servono $400$ fusioni.
:::

::: laboratorio attenzione
{"vista":"pezzi","fusioni":0}
---
Scrivi una parola comune e una inventata, poi aumenta le fusioni. Quale delle due diventa un pezzo solo?
:::

Con $400$ fusioni «mediana» è un pezzo solo, perché in quelle lezioni si ripete spesso. «Zebra», assente da quelle pagine, resta in quattro pezzi: si scrive lo stesso.

## Il formalismo {#formalismo}

**Le fusioni.** Si parte dal testo scritto in lettere, con un segno che chiude ogni parola. Si contano le coppie di vicini, si fonde la più frequente in un pezzo nuovo, e si ricomincia, per un numero di giri deciso in anticipo. Il **vocabolario** è formato dalle lettere e dalle fusioni. Una parola nuova si taglia ripetendo le stesse fusioni nello stesso ordine.

::: lettura L'ingresso della rete
{"w":424,"h":208,"items":[{"t":"rect","p":[26,24,68,32],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[60,46],"s":"cam","size":16,"c":"muted"},{"t":"text","p":[60,16],"s":"1","size":13.5,"c":"muted"},{"t":"rect","p":[100,24,68,32],"c":"force","r":6,"vuoto":true,"parte":"e"},{"t":"text","p":[134,46],"s":"pion","size":16,"c":"force","parte":"e"},{"t":"text","p":[134,16],"s":"2","size":13.5,"c":"force2","parte":"p"},{"t":"rect","p":[174,24,68,32],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[208,46],"s":"ato_","size":16,"c":"muted"},{"t":"text","p":[208,16],"s":"3","size":13.5,"c":"muted"},{"t":"arrow","p":[134,58,134,84],"c":"force","w":2.2,"parte":"e"},{"t":"rect","p":[62,88,23,30],"c":"force","r":2,"vuoto":true,"parte":"e"},{"t":"rect","p":[66,99.3,15,14.7],"c":"force","r":1,"parte":"e"},{"t":"rect","p":[86,88,23,30],"c":"force","r":2,"vuoto":true,"parte":"e"},{"t":"rect","p":[90,109.8,15,4.2],"c":"force","r":1,"parte":"e"},{"t":"rect","p":[110,88,23,30],"c":"force","r":2,"vuoto":true,"parte":"e"},{"t":"rect","p":[114,95.1,15,18.900000000000002],"c":"force","r":1,"parte":"e"},{"t":"rect","p":[134,88,23,30],"c":"force","r":2,"vuoto":true,"parte":"e"},{"t":"rect","p":[138,105.6,15,8.4],"c":"force","r":1,"parte":"e"},{"t":"rect","p":[158,88,23,30],"c":"force","r":2,"vuoto":true,"parte":"e"},{"t":"rect","p":[162,101.4,15,12.6],"c":"force","r":1,"parte":"e"},{"t":"rect","p":[182,88,23,30],"c":"force","r":2,"vuoto":true,"parte":"e"},{"t":"rect","p":[186,111.9,15,2.1],"c":"force","r":1,"parte":"e"},{"t":"text","p":[134,142],"s":"+","size":20,"c":"ax"},{"t":"rect","p":[62,152,23,30],"c":"force2","r":2,"vuoto":true,"parte":"p"},{"t":"rect","p":[66,171.7,15,6.3],"c":"force2","r":1,"parte":"p"},{"t":"rect","p":[86,152,23,30],"c":"force2","r":2,"vuoto":true,"parte":"p"},{"t":"rect","p":[90,161.2,15,16.8],"c":"force2","r":1,"parte":"p"},{"t":"rect","p":[110,152,23,30],"c":"force2","r":2,"vuoto":true,"parte":"p"},{"t":"rect","p":[114,167.5,15,10.5],"c":"force2","r":1,"parte":"p"},{"t":"rect","p":[134,152,23,30],"c":"force2","r":2,"vuoto":true,"parte":"p"},{"t":"rect","p":[138,165.4,15,12.6],"c":"force2","r":1,"parte":"p"},{"t":"rect","p":[158,152,23,30],"c":"force2","r":2,"vuoto":true,"parte":"p"},{"t":"rect","p":[162,173.8,15,4.2],"c":"force2","r":1,"parte":"p"},{"t":"rect","p":[182,152,23,30],"c":"force2","r":2,"vuoto":true,"parte":"p"},{"t":"rect","p":[186,159.1,15,18.900000000000002],"c":"force2","r":1,"parte":"p"},{"t":"arrow","p":[212,135,252,135],"c":"ax","w":2.4},{"t":"rect","p":[260,120,23,30],"c":"accent","r":2,"vuoto":true,"parte":"s"},{"t":"rect","p":[264,135.5,15,10.5],"c":"accent","r":1,"parte":"s"},{"t":"rect","p":[284,120,23,30],"c":"accent","r":2,"vuoto":true,"parte":"s"},{"t":"rect","p":[288,135.5,15,10.5],"c":"accent","r":1,"parte":"s"},{"t":"rect","p":[308,120,23,30],"c":"accent","r":2,"vuoto":true,"parte":"s"},{"t":"rect","p":[312,131.3,15,14.7],"c":"accent","r":1,"parte":"s"},{"t":"rect","p":[332,120,23,30],"c":"accent","r":2,"vuoto":true,"parte":"s"},{"t":"rect","p":[336,135.5,15,10.5],"c":"accent","r":1,"parte":"s"},{"t":"rect","p":[356,120,23,30],"c":"accent","r":2,"vuoto":true,"parte":"s"},{"t":"rect","p":[360,137.6,15,8.4],"c":"accent","r":1,"parte":"s"},{"t":"rect","p":[380,120,23,30],"c":"accent","r":2,"vuoto":true,"parte":"s"},{"t":"rect","p":[384,135.5,15,10.5],"c":"accent","r":1,"parte":"s"},{"t":"text","p":[332,106],"s":"ingresso della rete","size":15,"c":"accent","parte":"s"},{"t":"text","p":[230,84],"s":"riga del pezzo","size":15,"c":"force","a":"start","parte":"e"},{"t":"text","p":[230,196],"s":"segno del posto","size":15,"c":"force2","a":"start","parte":"p"}]}
---
Ogni pezzo $t$ pesca la sua riga da una tabella $E$ con $V$ righe e $d$ colonne. Il posto $i$ aggiunge il suo segno.

$$\parte{s}{x_i}=\parte{e}{E_{t_i}}+\parte{p}{P_i}$$

[e] riga del pezzo : $d$ numeri imparati insieme al resto della rete, uguali ovunque il pezzo compaia
[p] segno del posto : senza di lui «il cane morde l'uomo» e «l'uomo morde il cane» sarebbero lo stesso mucchio di pezzi
[s] ingresso : una riga per posto; un testo di $n$ pezzi diventa una tabella $n\times d$
:::

Prendere una riga equivale a moltiplicare $E$ per un vettore con un solo $1$: la tabella è un normale strato denso senza attivazione, e i suoi pesi ricevono il gradiente come tutti gli altri.

**Vicini nel significato.** Le righe si imparano mentre la rete prova a indovinare parole. Due pezzi che compaiono in contesti simili ricevono correzioni simili e finiscono vicini. La vicinanza si misura con l'angolo:

$$\cos(u,v)=\frac{u\cdot v}{\lVert u\rVert\,\lVert v\rVert}.$$

Vale $1$ se le righe hanno la stessa direzione, $0$ se sono perpendicolari.

**Il segno del posto.** Può essere un'altra tabella da imparare, con una riga per posto. Oppure una formula fissa, fatta di onde sempre più lunghe:

$$P_{i,2k}=\sin\frac{i}{10000^{2k/d}},\qquad P_{i,2k+1}=\cos\frac{i}{10000^{2k/d}}.$$

Le prime colonne oscillano in fretta e distinguono posti vicini, le ultime variano lentamente e dicono in che parte del testo ci si trova: come le lancette di un orologio.

::: legge Ipotesi distribuzionale
Il significato di una parola si ricava in buona parte dalle parole che le stanno attorno. È l'**ipotesi distribuzionale**, su cui poggiano tutte le tabelle imparate dai testi.
:::

::: approfondimento Origine della codifica a coppie di byte
Le fusioni successive nacquero nel $1994$ per tutt'altro: Philip Gage le propose per **comprimere** i file, sostituendo la coppia di byte più frequente con un byte libero. Nel $2015$ Rico Sennrich, Barry Haddow e Alexandra Birch le usarono per tradurre le parole rare. L'idea del significato dalle compagnie è dei linguisti: «conoscerai una parola dalla compagnia che tiene», scrisse John Firth nel $1957$. Nel $2013$ Tomas Mikolov e colleghi impararono tabelle da miliardi di parole, e videro che alcune differenze fra righe si ripetono: da «Parigi» a «Francia» si va quasi nella stessa direzione che da «Roma» a «Italia».
:::

## Le dimostrazioni {#dimostrazione}

**Prendere una riga è un prodotto.** Sia $u_t$ il vettore riga con $1$ al posto $t$ e zero altrove. Allora $(u_tE)_j=\sum_s(u_t)_sE_{sj}=E_{tj}$. Il gradiente della perdita rispetto a $E$ è nullo in tutte le righe dei pezzi assenti dal lotto: un pezzo raro si corregge di rado, e la sua riga resta vicina al caso da cui è partita. $\square$

**Le onde e le distanze.** Per una coppia di colonne con frequenza $\omega$ il segno del posto $i$ è $(\sin\omega i,\cos\omega i)$. Dalle formule di addizione

$$\begin{pmatrix}\sin\omega(i+h)\\\cos\omega(i+h)\end{pmatrix}=\begin{pmatrix}\cos\omega h&\sin\omega h\\-\sin\omega h&\cos\omega h\end{pmatrix}\begin{pmatrix}\sin\omega i\\\cos\omega i\end{pmatrix}.$$

Spostarsi di $h$ posti è una rotazione, sempre la stessa qualunque sia $i$: con una matrice sola la rete può imparare «guarda $h$ posti indietro». Inoltre $P_i\cdot P_{i+h}=\sum_\omega\cos\omega h$ dipende soltanto dalla distanza. $\square$

**Ogni fusione accorcia il testo.** Se la coppia scelta compare $q$ volte senza sovrapporsi, il testo perde esattamente $q$ pezzi e il vocabolario ne guadagna uno. Le frequenze delle coppie scelte possono soltanto calare o restare uguali. Una coppia nuova contiene il pezzo appena nato, e compare al massimo quante volte compare lui. $\square$

## Esempi svolti {#esempi}

::: esempio Esecuzione di tre fusioni
Il testo contiene «oro» cinque volte, «ora» tre, «orso» due. Il segno _ chiude ogni parola. Trova le prime tre fusioni.

**La prima.** La coppia o+r compare $5+3+2=10$ volte: è la più frequente, e nasce «or».

**La seconda.** Ora le parole sono or·o·_, or·a·_, or·s·o·_. La coppia o+_ compare $5+2=7$ volte: nasce «o_».

**La terza.** or+o_ compare $5$ volte: nasce «oro_», un pezzo per la parola intera.

**La lettura.** In tutto si passa da $42$ pezzi a $42-10-7-5=20$.
:::

::: esempio Similarità coseno fra vettori
Tre pezzi hanno righe $u=(2,1,0)$, $v=(4,2,0{,}5)$, $w=(-1,2,3)$. Quali sono più simili?

**Gli angoli.** $\cos(u,v)=\tfrac{10}{\sqrt5\,\sqrt{20{,}25}}\approx 0{,}994$. $\cos(u,w)=\tfrac{0}{\sqrt5\,\sqrt{14}}=0$.

**La lettura.** $u$ e $v$ hanno quasi la stessa direzione e lunghezze diverse. La lunghezza dipende spesso da quanto un pezzo è frequente, la direzione dal suo uso.
:::

::: esempio Parametri della tabella dei vettori
Un modello ha $50\,257$ pezzi e righe di $768$ numeri. Quanti pesi stanno nella tabella? Quanti in quella dei posti, se il testo può arrivare a $1024$ pezzi?

**La tabella dei pezzi.** $50\,257\cdot768=38\,597\,376$.

**Quella dei posti.** $1024\cdot768=786\,432$.

**La lettura.** Sono le misure del modello GPT-2 più piccolo, del $2019$. Quasi un terzo dei suoi $124$ milioni di pesi serve a dare un volto ai pezzi.
:::

```python Le fusioni, contate davvero
from collections import Counter

testo = ("la casa della zia e la casa della nonna sono case di sasso "
         "la nonna passa dalla zia e la zia passa dalla nonna")
parole = Counter(testo.split())
pezzi = {p: [*p, "_"] for p in parole}

def unisci(v, a, b):
    o, k = [], 0
    while k < len(v):
        if v[k:k + 2] == [a, b]:
            o.append(a + b)
            k += 2
        else:
            o.append(v[k])
            k += 1
    return o

for giro in range(8):
    conta = Counter()
    for p, n in parole.items():
        for a, b in zip(pezzi[p], pezzi[p][1:]):
            conta[a, b] += n
    (a, b), q = max(conta.items(), key=lambda x: (x[1], x[0]))
    pezzi = {p: unisci(v, a, b) for p, v in pezzi.items()}
    totale = sum(n * len(pezzi[p]) for p, n in parole.items())
    print(f"{a}+{b}", q, totale)
print(pezzi["dalla"], pezzi["sasso"])
>>> uscita
a+_ 18 93
l+a_ 8 85
a+s 6 79
o+n 4 75
l+la_ 4 71
z+i 3 68
zi+a_ 3 65
on+n 3 62
['d', 'a', 'lla_'] ['s', 'as', 's', 'o', '_']
```

A ogni giro il programma scrive la coppia, quante volte compare e quanti pezzi restano in tutto il testo. L'ultima riga mostra come vengono tagliate due parole.

## Gli errori tipici {#errori}

::: errore Lettere non visibili al modello
Se «gatto» è un pezzo solo, la rete riceve la riga numero $8213$, e nessuno le ha detto che contiene due t. Per questo un modello che scrive bene può sbagliare a contare le lettere di una parola.
:::

::: errore Codifica della posizione omessa
La somma delle righe di un insieme di pezzi è la stessa in qualunque ordine. Un modello che confronta soltanto i pezzi, senza segno del posto, tratta una frase come un sacchetto di parole.
:::

::: errore Pregiudizi contenuti nei vettori
Le righe riflettono i testi, compresi i loro pregiudizi: se nei testi «infermiera» è quasi sempre femminile e «chirurgo» maschile, le righe lo registrano, e chi le usa per scegliere fra due candidati lo ripete.
:::

## Esercizi {#esercizi}

::: esercizio Conteggio delle coppie [base]
Il testo contiene «rana» quattro volte e «tana» sei. Quante volte compare ogni coppia di lettere, contando il segno di fine? Quali fusioni sono possibili al primo giro?
>>> soluzione
**Le coppie.** r+a: $4$; t+a: $6$; a+n: $10$; n+a: $10$; a+_: $10$.
---
**La scelta.** Tre coppie sono alla pari con $10$: serve una regola fissa, per esempio l'ordine alfabetico, sempre la stessa per imparare e per tagliare.
:::

::: esercizio Dimensioni della tabella dei vettori [base]
Un vocabolario di $8000$ pezzi ha righe di $256$ numeri. Quanti pesi ha la tabella? Un testo di $500$ pezzi in quale tabella si trasforma?
>>> soluzione
**I pesi.** $8000\cdot256=2\,048\,000$.
---
**Il testo** diventa una tabella $500\times256$. Se un pezzo compare dieci volte, dieci righe partono uguali e il segno del posto le distingue.
:::

::: esercizio Dimensione del vocabolario e lunghezza del testo [medio]
Un modello può leggere $2000$ pezzi alla volta. Con un vocabolario piccolo servono $2{,}5$ pezzi per parola, con uno grande $1{,}25$. Quante parole vede nei due casi? Che cosa si paga con quello grande?
>>> soluzione
**Le parole.** $\tfrac{2000}{2{,}5}=800$ e $\tfrac{2000}{1{,}25}=1600$.
---
**Il prezzo.** Una tabella più grande all'ingresso e all'uscita, e molti pezzi rari, con righe corrette poche volte. Oltre un certo punto le parole rare peggiorano.
:::

::: esercizio Analogia fra vettori di parole [medio]
In una tabella con due colonne Roma è $(3,1)$, Italia $(4,4)$, Parigi $(6,2)$. Dove ti aspetti Francia, se il passaggio da capitale a paese è lo stesso? Quale di queste righe sceglieresti con l'angolo: $(7,5)$, $(8,1)$, $(2,6)$? Che cosa può andare storto?
>>> soluzione
**La previsione.** $(6,2)+(4,4)-(3,1)=(7,5)$.
---
**La scelta.** $(7,5)$ ha coseno $1$; le altre $\tfrac{61}{\sqrt{74}\sqrt{65}}\approx 0{,}88$ e $\tfrac{44}{\sqrt{74}\sqrt{40}}\approx 0{,}81$.
---
**I rischi.** Nelle tabelle vere la differenza è solo approssimata, e la riga più vicina è spesso quella di partenza: di solito la si esclude dal confronto, e il risultato sembra più bello di quanto sia.
:::

::: esercizio Prodotto scalare delle codifiche di posizione [avanzato]
Con $d=4$ e due frequenze $\omega_1=1$, $\omega_2=0{,}1$, calcola $P_i\cdot P_{i+h}$ per $h=0,1,3$. Dipende da $i$? Con la sola $\omega_1$, quali distanze si confonderebbero?
>>> soluzione
**La formula.** $\cos h+\cos0{,}1h$, senza $i$.
---
**I valori.** $h=0$: $2$. $h=1$: $0{,}540+0{,}995=1{,}535$. $h=3$: $-0{,}990+0{,}955\approx -0{,}035$.
---
**Con $\omega_1$ sola** il periodo è $2\pi\approx 6{,}28$: due posti a distanza $44$ sono quasi indistinguibili, perché $44\approx 7\cdot2\pi$. La seconda onda, dieci volte più lunga, li separa.
:::

## Hai capito? {#domande}

::: domanda Rappresentazione di un cognome nuovo
Un modello incontra un cognome che non era nei suoi testi. Che cosa succede?
( ) Lo salta. | Nessun carattere conosciuto si perde: la parola si scrive con pezzi più corti.
( ) Crea una riga nuova nella tabella. | La tabella è fissa dopo l'addestramento.
(x) Lo taglia in pezzi più piccoli, fino alle singole lettere se occorre. | Le lettere stanno nel vocabolario, quindi qualunque parola è scrivibile.
:::

::: domanda Funzione della codifica di posizione
Che cosa perderebbe un modello a cui si toglie il segno del posto?
( ) Il significato delle parole. | Quello sta nella riga del pezzo.
(x) L'ordine delle parole. | Le stesse righe in un altro ordine sarebbero lo stesso insieme.
( ) La lunghezza del testo. | Si può ancora contare quante righe arrivano.
:::

::: domanda Vettori quasi uguali
Dopo l'addestramento le righe di «lunedì» e «martedì» sono quasi uguali. Come mai?
( ) Perché si scrivono in modo simile. | La rete vede due numeri di riga; la grafia resta fuori.
( ) Perché qualcuno le ha messe vicine a mano. | Le righe partono a caso e si correggono da sole con i testi.
(x) Perché compaiono nelle stesse frasi, e ricevono le stesse correzioni. | Contesti simili danno gradienti simili.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un testo si taglia in pezzi: parole comuni intere, parole rare a frammenti, nessuna impossibile.
- Ogni pezzo ha una riga di numeri, imparata; usi simili danno righe vicine.
- Al pezzo si somma il segno del suo posto, altrimenti l'ordine si perde.
- La rete vede numeri di riga: lettere e pregiudizi le arrivano solo attraverso i testi.
:::

**Prima di questa lezione**: [Neurone artificiale e approssimazione universale](unit:gradiente-e-retropropagazione-1); [Codifica senza perdite](unit:entropia-e-informazione-3).

**Dopo questa lezione**: [Meccanismo di attenzione](unit:transformer-2).

**Per approfondire**: R. Sennrich, B. Haddow, A. Birch, «Neural Machine Translation of Rare Words with Subword Units», 2015; T. Mikolov e altri, «Efficient Estimation of Word Representations in Vector Space», 2013; D. Jurafsky, J. Martin, *Speech and Language Processing*, capitoli 2 e 6.

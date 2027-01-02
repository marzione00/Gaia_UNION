---
unit: distribuzione-di-chiavi-bb84-1
titolo: Protocollo BB84
sottotitolo: Due persone lontane costruiscono una chiave segreta con fotoni preparati in due basi e una telefonata pubblica
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Consegna di una chiave segreta
Un messaggio si nasconde perfettamente sommandogli una sequenza di cifre casuali, lunga quanto lui e usata una volta sola. Chi la possiede la toglie e legge, chi ne è privo vede rumore. Il metodo è noto da un secolo, e ha un solo difetto: bisogna consegnare la sequenza. Un corriere può essere corrotto, una linea può essere ascoltata, e chi ha copiato la chiave non lascia tracce. Come si consegna un segreto a chi è lontano?
:::

Gli [scambi di chiavi](unit:gruppi-anelli-e-campi-finiti-4) in uso affidano il segreto a un problema di calcolo difficile, e una [macchina quantistica](unit:algoritmo-di-shor-4) abbastanza grande lo risolverà. Charles Bennett e Gilles Brassard proposero nel $1984$ un'altra garanzia: una linea in cui ascoltare **guasta** ciò che passa. Il nome unisce le loro iniziali e l'anno.

## L'idea in parole {#idea}

::: idea Una scatola con due sportelli
Una scatola ha due sportelli, uno davanti e uno di lato. Ada scrive una cifra dietro uno dei due, scelto a sorte, e la spedisce. Chi apre lo sportello giusto legge la cifra. Chi apre l'altro trova una cifra a caso, e aprendolo cancella quella vera. Dall'esterno le scatole sono tutte uguali. Bruno apre uno sportello a sorte per ciascuna; poi telefona ad Ada e le dice soltanto **quale** ha aperto. Tengono le scatole in cui le scelte coincidono, e buttano le altre.
:::

Alla telefonata le scatole sono già aperte. Chi la ascolta viene a sapere quale sportello andava aperto quando è troppo tardi per farlo.

L'analogia ha due limiti.

- Una scatola si può passare ai raggi X. Per un fotone la [non clonazione](unit:misura-e-regola-di-born-4) garantisce che nessun apparecchio, presente o futuro, legga la cifra senza sapere la base.
- Nella scatola la seconda cifra è nascosta da qualche parte. In un fotone polarizzato lungo una base la cifra dell'altra base **manca**.

## L'esperimento guidato {#esperimento}

Ogni colonna è un fotone. Dall'alto: la cifra e la base scelte da Ada, la polarizzazione spedita, la base e la lettura di Bruno. Le colonne verdi sono quelle in cui le basi coincidono.

::: previsione Cifre discordi prima del confronto delle basi
Mille fotoni, linea perfetta, nessuno in ascolto. Prima di confrontare le basi, in quante posizioni la lettura di Bruno è diversa dalla cifra di Ada?
( ) Nessuna: la linea è perfetta.
(x) Circa $250$.
( ) Circa $500$.
( ) Circa $750$.
>>> esito
Circa $250$. Metà delle volte le basi coincidono, e le cifre sono uguali. Nell'altra metà Bruno legge una moneta, che cade dalla parte giusta una volta su due. Tre quarti di cifre giuste mescolate a un quarto di sbagliate, senza sapere quali: ecco perché serve la telefonata.
:::

::: laboratorio chiavi
{"vista":"scambio","scelte":[{"nome":"nessuno in ascolto","eva":0},{"nome":"Eva ferma un fotone su due","eva":0.5},{"nome":"Eva li ferma tutti","eva":1}]}
---
Togli la spunta alle basi annunciate e prova a dire quali letture di Bruno sono affidabili. Poi rimettila: quante colonne restano, su sedici? Cambia fotoni qualche volta. Infine lascia entrare Eva, e cerca le colonne arancioni.
:::

Le colonne verdi sono in media otto. Con Eva compaiono colonne arancioni, in cui la base è la stessa e la cifra è diversa: di loro si occupa la [prossima lezione](unit:distribuzione-di-chiavi-bb84-2).

## Il formalismo {#formalismo}

::: definizione Cifrario a uso unico
Dati un messaggio $m$ e una chiave $k$, due sequenze di bit della stessa lunghezza, il testo cifrato è $c=m\oplus k$, somma modulo $2$ posizione per posizione. Chi ha la chiave calcola $c\oplus k=m$. La chiave è scelta a sorte fra tutte le sequenze possibili, e si usa una volta sola.
:::

Claude Shannon dimostrò nel $1949$ che questo cifrario è perfetto: chi vede $c$ sa del messaggio quanto sapeva prima. Dimostrò anche che una sicurezza simile **richiede** una chiave lunga quanto il messaggio. Il problema di comunicare in segreto si riduce per intero a quello di distribuire chiavi.

::: definizione Basi coniugate
Due basi di un qubit sono **coniugate** quando ogni stato dell'una, misurato nell'altra, dà le due risposte con probabilità $\tfrac12$. BB84 usa

| Cifra | Base $+$ | Base $\times$ |
|---|---|---|
| $0$ | $\ket0$, polarizzazione a $0°$ | $\ket+$, polarizzazione a $45°$ |
| $1$ | $\ket1$, polarizzazione a $90°$ | $\ket-$, polarizzazione a $135°$ |
:::

::: lettura Quattro stati, due basi
{"w":420,"h":190,"items":[{"t":"rect","p":[22,42,198,60],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[46,80],"s":"+","size":24,"c":"force","parte":"p"},{"t":"arrow","p":[104,72,121.0,72.0],"c":"force","w":2.6,"parte":"p"},{"t":"arrow","p":[104,72,87.0,72.0],"c":"force","w":2.6,"parte":"p"},{"t":"arrow","p":[180,72,180.0,55.0],"c":"force","w":2.6,"parte":"p"},{"t":"arrow","p":[180,72,180.0,89.0],"c":"force","w":2.6,"parte":"p"},{"t":"rect","p":[22,116,198,60],"c":"force2","r":6,"vuoto":true,"parte":"x"},{"t":"text","p":[46,154],"s":"×","size":24,"c":"force2","parte":"x"},{"t":"arrow","p":[104,146,116.0208152801713,133.97918471982868],"c":"force2","w":2.6,"parte":"x"},{"t":"arrow","p":[104,146,91.9791847198287,158.02081528017132],"c":"force2","w":2.6,"parte":"x"},{"t":"arrow","p":[180,146,167.97918471982868,133.97918471982868],"c":"force2","w":2.6,"parte":"x"},{"t":"arrow","p":[180,146,192.02081528017132,158.02081528017132],"c":"force2","w":2.6,"parte":"x"},{"t":"text","p":[104,24],"s":"cifra 0","size":15,"c":"muted"},{"t":"text","p":[180,24],"s":"cifra 1","size":15,"c":"muted"},{"t":"arrow","p":[234,72,300,72],"c":"muted","w":2,"parte":"g"},{"t":"arrow","p":[234,88,300,132],"c":"muted","w":2,"dash":"5 4","parte":"s"},{"t":"text","p":[310,62],"s":"stessa base:","size":15,"c":"ax","a":"start","parte":"g"},{"t":"text","p":[310,82],"s":"cifra giusta","size":15,"c":"ax","a":"start","parte":"g"},{"t":"text","p":[310,136],"s":"base diversa:","size":15,"c":"muted","a":"start","parte":"s"},{"t":"text","p":[310,156],"s":"una moneta","size":15,"c":"muted","a":"start","parte":"s"}]}
---
$$|\braket{0}{1}|^2=0,\qquad\parte{s}{|\braket{0}{+}|^2=\tfrac12}$$

[p] base $+$ : orizzontale vale $0$, verticale vale $1$
[x] base $\times$ : le due diagonali
[g] stessa base : stati ortogonali, e Bruno legge la cifra di Ada con certezza
[s] base diversa : la lettura è casuale, e lo stato di partenza va perso
:::

::: metodo Protocollo BB84
1. Per ogni fotone Ada sceglie a sorte una cifra e una base, e spedisce lo stato corrispondente.
2. Bruno sceglie a sorte una base e misura. Annota base e lettura.
3. A fotoni arrivati, su una linea pubblica, i due annunciano le **basi**. Tengono le posizioni in cui coincidono: la **chiave vagliata**.
4. Scelgono a sorte alcune di quelle posizioni, ne confrontano le cifre e poi le buttano. Se gli errori sono troppi, ricominciano da capo.
5. [Correggono gli errori rimasti e accorciano la chiave](unit:distribuzione-di-chiavi-bb84-3) fino a cancellare ciò che un intruso può saperne.
:::

La cifra annunciata in pubblico è una sola, quella della base. L'altra resta fra Ada e Bruno.

::: legge Invisibilità della base
Un fotone che porta una cifra casuale ha la stessa matrice densità in entrambe le basi:

$$\tfrac12\ket0\!\bra0+\tfrac12\ket1\!\bra1=\tfrac12\ket+\!\bra++\tfrac12\ket-\!\bra-=\tfrac12I.$$

Nessuna misura su di esso può rivelare quale base Ada abbia scelto.
:::

Chi intercetta un fotone deve quindi indovinare. Se aspetta la telefonata per conoscere la base, il fotone è già dovuto arrivare a Bruno; se lo trattiene, Bruno ne nota la mancanza e quella posizione cade.

**La firma sulla telefonata.** La linea pubblica può essere ascoltata da tutti, purché nessuno la **modifichi**. Un intruso che tagliasse la fibra e il telefono potrebbe recitare la parte di Bruno con Ada e quella di Ada con Bruno. Occorre un controllo di autenticità, e per quello una piccola chiave condivisa in anticipo. Una parte di ogni chiave nuova serve ad autenticare la telefonata seguente: il protocollo **allunga** un segreto, e per cominciare ne vuole uno breve.

::: approfondimento Prima realizzazione sperimentale, 1989
L'idea fu presentata a un convegno a Bangalore e per anni quasi nessuno la prese sul serio. Nell'autunno del $1989$ Bennett, Brassard e alcuni studenti costruirono il primo apparecchio: i fotoni attraversavano trentadue centimetri d'aria. Brassard raccontò più tardi che gli alimentatori emettevano un ronzio diverso secondo la polarizzazione preparata: la trasmissione era inviolabile, a patto che la spia fosse sorda. La battuta contiene una lezione seria. Le dimostrazioni riguardano gli stati, e gli apparecchi hanno altre voci.
:::

## Le dimostrazioni {#dimostrazione}

**Il cifrario a uso unico è perfetto.** Fissiamo il testo cifrato $c$. Per ogni messaggio $m$ esiste una e una sola chiave che lo trasforma in $c$, cioè $k=m\oplus c$, e ha probabilità $2^{-n}$. Quindi $P(c\mid m)=2^{-n}$ per ogni $m$. Per il [teorema di Bayes](unit:probabilita-e-teorema-di-bayes-1) $P(m\mid c)=P(m)$: vedere $c$ lascia le probabilità dei messaggi com'erano. $\square$

**La chiave deve essere lunga quanto il messaggio.** Con meno chiavi che messaggi, da un dato $c$ si potrebbe tornare soltanto ad alcuni $m$: gli altri avrebbero $P(m\mid c)=0$, e chi intercetta avrebbe imparato qualcosa. $\square$

**La base è invisibile.** Nella base $0,1$ si ha $\ket\pm\!\bra\pm=\tfrac12\begin{pmatrix}1&\pm1\\\pm1&1\end{pmatrix}$. La media delle due matrici cancella i termini fuori dalla diagonale e lascia $\tfrac12I$, come la media di $\ket0\!\bra0$ e $\ket1\!\bra1$. $\square$

## Esempi svolti {#esempi}

::: esempio Scambio di otto fotoni
Ada sceglie le cifre $0\,1\,1\,0\,1\,0\,0\,1$ e le basi $+\times\times++\times+\times$. Bruno misura con $+\,+\times\times+\times\times\,\times$. Qual è la chiave vagliata?

**Le posizioni.** Le basi coincidono nella prima, terza, quinta, sesta e ottava.

**La chiave.** Le cifre di Ada in quei posti: $0\,1\,1\,0\,1$. Bruno ha letto le stesse.
:::

::: esempio Uso della chiave
Con la chiave $01101$ cifra $10011$ e poi decifra.

**Ada.** $10011\oplus01101=11110$.

**Bruno.** $11110\oplus01101=10011$.

**La lettura.** Ogni cifra del messaggio consuma una cifra di chiave, e quasi due fotoni arrivati e misurati.
:::

::: esempio Fotoni per una chiave di 256 cifre
Su una linea arriva un fotone su dieci. Ada e Bruno sacrificano al controllo un quinto delle posizioni tenute. Quanti fotoni deve spedire Ada, in media?

**Le quote.** Arrivano $\tfrac1{10}$, le basi coincidono in $\tfrac12$, dopo il controllo resta $\tfrac45$: in tutto $0{,}04$.

**Il numero.** $\tfrac{256}{0{,}04}=6400$, senza contare l'accorciamento finale.
:::

```python Una parola cifrata con fotoni simulati
import random

rng = random.Random(84)
moneta = lambda: rng.getrandbits(1)
vagliata_a, vagliata_b, spediti = [], [], 0
while len(vagliata_a) < 48:
    spediti += 1
    cifra, base_a, base_b = moneta(), moneta(), moneta()
    letta = cifra if base_a == base_b else moneta()
    if base_a == base_b:                       # la telefonata
        vagliata_a.append(cifra)
        vagliata_b.append(letta)
errori = sum(a != b for a, b in zip(vagliata_a[:16], vagliata_b[:16]))
print("fotoni:", spediti, " errori su 16 cifre confrontate:", errori)

def byte(bit):
    return bytes(int("".join(map(str, bit[k : k + 8])), 2) for k in range(0, len(bit), 8))

chiave_a, chiave_b = byte(vagliata_a[16:]), byte(vagliata_b[16:])
cifrato = bytes(x ^ k for x, k in zip(b"GAIA", chiave_a))
print("chiave :", chiave_a.hex(), "\nspedito:", cifrato.hex())
print("Bruno legge:", bytes(x ^ k for x, k in zip(cifrato, chiave_b)).decode())
>>> uscita
fotoni: 100  errori su 16 cifre confrontate: 0
chiave : 365b302e 
spedito: 711a796f
Bruno legge: GAIA
```

Quattro lettere sono trentadue bit. Con le sedici cifre spese nel controllo servono circa cento fotoni, su una linea senza perdite.

## Gli errori tipici {#errori}

::: errore Messaggio trasportato dai fotoni
I fotoni portano cifre tirate a sorte, e nessuno sa in anticipo quali diventeranno la chiave. Il messaggio viaggia dopo, cifrato, su una linea qualunque. Se un intruso disturba lo scambio si butta una sequenza casuale, e nessun segreto è andato perso.
:::

::: errore Annuncio prematuro delle basi
Se Ada annuncia le basi prima che Bruno abbia misurato, chi sta sulla linea misura in quella giusta, legge ogni cifra e rispedisce un fotone identico. Nessun errore lo tradisce. L'ordine dei passi è la sicurezza.
:::

::: errore Cifre scelte con un metodo prevedibile
Un generatore pseudocasuale produce sequenze che chi conosce il seme sa ricostruire. Cifre e basi vanno tirate a sorte davvero, per esempio misurando un altro qubit.
:::

## Esercizi {#esercizi}

::: esercizio Chiave vagliata di dieci fotoni [base]
Ada: cifre $1\,0\,0\,1\,1\,0\,1\,0\,1\,1$, basi $\times++\times++\times\times+\times$. Bruno: basi $\times\times+++\times\times++\times$. Scrivi la chiave. Che cosa si può dire delle altre letture di Bruno?
>>> soluzione
**Le posizioni.** Coincidono la prima, la terza, la quinta, la settima, la nona e la decima: $1\,0\,1\,1\,1\,1$.
---
**Le altre.** Sono quattro monete, indipendenti dalle cifre di Ada: in media due giuste per caso.
:::

::: esercizio Cifratura e decifratura [base]
Con la chiave dell'esercizio precedente cifra il messaggio $010010$. Che cosa legge chi intercetta e prova la chiave $000000$?
>>> soluzione
**Il testo cifrato.** $010010\oplus101111=111101$.
---
**Il tentativo.** Legge $111101$, e nulla gli dice se sia giusto: ogni messaggio di sei cifre è ottenibile con qualche chiave, tutte ugualmente probabili.
:::

::: esercizio Chiave usata due volte [medio]
Ada cifra due messaggi con la stessa chiave: $c_1=m_1\oplus k$ e $c_2=m_2\oplus k$. Che cosa ottiene chi somma i due testi cifrati? Se sa che $m_1$ è la parola «SI», che cosa ricava?
>>> soluzione
**La somma.** $c_1\oplus c_2=m_1\oplus m_2$: la chiave è sparita.
---
**La parola nota.** Sommando $m_1$ si legge $m_2$ per intero, e da $c_1$ si ricava $k$. Negli anni quaranta alcune chiavi sovietiche furono stampate due volte, e una parte di quei messaggi fu letta per questa via.
:::

::: esercizio Velocità di generazione della chiave [medio]
Una sorgente emette $10^8$ fotoni al secondo, ne arriva e se ne rivela l'$1\%$, e un quarto delle posizioni tenute va nel controllo. Quante cifre di chiave si ottengono al secondo? Bastano per una telefonata da $10$ chilobit al secondo? E per un film da $5$ megabit al secondo?
>>> soluzione
**Le cifre.** $10^8\cdot0{,}01\cdot\tfrac12\cdot\tfrac34=3{,}75\cdot10^5$ al secondo.
---
**Gli usi.** La telefonata sì, il film no: ne servirebbe tredici volte tanto. Per questo spesso la chiave quantistica alimenta un cifrario ordinario, cambiandogli di frequente una chiave di $256$ bit, e la sicurezza torna a dipendere da quel cifrario.
:::

::: esercizio Basi scelte con frequenze diverse [avanzato]
Ada e Bruno scelgono la base $+$ con probabilità $0{,}9$. Quale quota delle posizioni si tiene? Un intruso misura sempre nella base $+$: quale quota di errori lascia in tutto, fra le posizioni tenute? Come va modificato il controllo?
>>> soluzione
**La quota.** $0{,}81+0{,}01=0{,}82$, invece di $0{,}5$.
---
**Gli errori.** L'intruso disturba soltanto la base $\times$, e lì sbaglia una volta su due: $\tfrac{0{,}01\cdot0{,}5}{0{,}82}=0{,}6\%$. Sembra rumore innocuo, mentre lui ha letto quasi tutto.
---
**Il rimedio.** Gli errori si contano **separatamente** nelle due basi: nella $\times$ saltano fuori al $50\%$. Con questa cautela la scelta sbilanciata è sicura, e quasi raddoppia la resa. $\square$
:::

## Hai capito? {#domande}

::: domanda Contenuto della comunicazione pubblica
Ada e Bruno annunciano in pubblico tutte le basi. Perché chi ascolta non conosce la chiave?
(x) La base dice quale domanda fare al fotone, e il fotone è già stato misurato da Bruno. | La risposta è rimasta fra Ada e Bruno.
( ) Le basi annunciate sono false. | Sono vere, altrimenti la chiave verrebbe diversa.
( ) Le basi sono cifrate. | Viaggiano in chiaro.
:::

::: domanda Fotone misurato nell'altra base
Ada spedisce la cifra $0$ nella base $\times$. Bruno misura nella base $+$ e legge $0$. Che cosa ha imparato?
(x) Nulla, finché Ada non annuncia la sua base; e allora scarterà la posizione. | La sua lettura è una moneta.
( ) La cifra di Ada. | La coincidenza è casuale: avrebbe letto $1$ metà delle volte.
( ) Che la base era giusta. | La lettura $0$ esce con entrambe le basi.
:::

::: domanda Canale pubblico non autenticato
Un intruso controlla sia la fibra sia la linea pubblica, e può modificarle entrambe. Che cosa può fare?
( ) Copiare i fotoni e rispedirli intatti. | La copia è vietata comunque.
( ) Nulla: la meccanica quantistica protegge anche la telefonata. | Protegge i fotoni. La telefonata è una comunicazione ordinaria.
(x) Due scambi separati, uno con Ada e uno con Bruno, senza errori in nessuno dei due. | Ada e Bruno credono di parlarsi: serve una chiave iniziale per riconoscersi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un cifrario perfetto richiede una chiave casuale, lunga quanto il messaggio e usata una volta.
- BB84 la costruisce spedendo cifre casuali in due basi coniugate, $+$ e $\times$.
- Le basi si annunciano dopo le misure; restano le posizioni in cui coincidono, circa la metà.
- Un fotone in viaggio ha matrice densità $\tfrac12I$, e nasconde la propria base.
- La telefonata può essere pubblica, e deve essere autentica: serve un breve segreto iniziale.
:::

**Prima di questa lezione**: [Teorema di non clonazione](unit:misura-e-regola-di-born-4); [Codici di Reed-Solomon e scambio di chiavi](unit:gruppi-anelli-e-campi-finiti-4).

**Dopo questa lezione**: [Intercettazione e tasso di errore](unit:distribuzione-di-chiavi-bb84-2).

**Per approfondire**: C. H. Bennett, G. Brassard, «Quantum cryptography: public key distribution and coin tossing», *Proceedings of the IEEE International Conference on Computers, Systems and Signal Processing*, Bangalore, 1984; G. Brassard, «Brief history of quantum cryptography: a personal perspective», 2005; C. E. Shannon, «Communication theory of secrecy systems», *Bell System Technical Journal*, 1949.

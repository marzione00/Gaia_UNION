---
unit: distribuzione-di-chiavi-bb84-2
titolo: Intercettazione e tasso di errore
sottotitolo: Chi misura i fotoni lascia errori, e contandoli si stabilisce quanto può avere saputo
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Errori nella chiave vagliata
Ada e Bruno hanno seguito il [protocollo BB84](unit:distribuzione-di-chiavi-bb84-1) e confrontano in pubblico cento cifre della chiave vagliata. Undici sono diverse. Su una linea ideale sarebbero tutte uguali. È stata la fibra, che ruota un poco la polarizzazione, oppure qualcuno che ascolta? E quanto sa, nel caso peggiore?
:::

Alla prima domanda è impossibile rispondere, e poco importa. La forza del metodo sta nella seconda: gli errori pongono un **tetto** a ciò che un intruso ha potuto sapere, chiunque sia e qualunque apparecchio possieda.

## L'idea in parole {#idea}

::: idea Un prato di neve fresca
Un tesoro sta al centro di un prato coperto di neve. Chi ci arriva lascia orme, e più si carica più affonda. Al mattino il padrone guarda la neve. Ci sono segni di lepri, rami caduti, solchi del vento. Invece di indagare sull'origine di ciascuno, li attribuisce **tutti** al ladro, calcola quanto avrebbe potuto portare via chi avesse lasciato tutte quelle tracce, e si comporta come se fosse sparito.
:::

L'analogia ha due limiti.

- Sulla neve ogni orma si vede. Gli errori di una chiave si scoprono soltanto nelle posizioni confrontate, e su quelle si fa una [stima](unit:intervalli-di-confidenza-1).
- Un ladro leggerissimo lascerebbe orme quasi invisibili. Per i fotoni il legame fra sapere e disturbare è una legge: a tracce nulle corrisponde conoscenza nulla.

## L'esperimento guidato {#esperimento}

Eva ferma i fotoni, li misura con un filtro a un certo angolo, e spedisce a Bruno ciò che ha letto. Con il filtro a $0°$ interroga la base $+$, a $45°$ la base $\times$. Le curve azzurra e gialla dicono quanti errori lascia nelle due basi, quella verde quante volte indovina la cifra di Ada.

::: previsione Angolo di intercettazione meno rilevabile
Eva misura tutti i fotoni. A quale angolo del filtro lascia meno errori, in media fra le due basi?
( ) A $0°$ o a $45°$: almeno una base resta intatta.
( ) A $22{,}5°$, a metà strada.
(x) È indifferente: sempre un quarto.
( ) A $0°$ e $45°$ alternati, perché gli errori si compensano.
>>> esito
Sempre un quarto. Gli errori sono $\tfrac12\sin^22t$ in una base e $\tfrac12\cos^22t$ nell'altra, e la loro media è $\tfrac14$ per qualunque angolo $t$. Cambia ciò che Eva ricava, e a metà strada indovina più spesso: l'$85\%$ delle volte contro il $75\%$.
:::

::: laboratorio chiavi
{"vista":"intruso","confronti":20,"scelte":[{"nome":"una delle due basi","angolo":0,"quota":1},{"nome":"a metà strada","angolo":22.5,"quota":1},{"nome":"un fotone su dieci","angolo":0,"quota":0.1}]}
---
Muovi l'angolo e segui il tratteggio. Poi abbassa la quota dei fotoni fermati al $10\%$: quante cifre bisogna confrontare perché la barra in basso superi il $99\%$? E quanti bit ha ricavato Eva per ogni cifra?
:::

Con un fotone su dieci servono circa $180$ confronti, ed Eva conosce un ventesimo di bit per cifra. Chi si accontenta di poco viene scoperto tardi, e possiede poco.

## Il formalismo {#formalismo}

::: definizione Tasso di errore quantistico
Il **tasso di errore** $Q$ è la probabilità che Ada e Bruno abbiano cifre diverse in una posizione in cui le basi coincidono. Si stima confrontandone in pubblico un campione scelto a sorte, che poi si butta.
:::

L'attacco più semplice si chiama **intercetta e rispedisci**. Eva sceglie una delle due basi a sorte, misura, e prepara un fotone nuovo nello stato che ha letto.

::: lettura Origine di un errore
{"w":420,"h":216,"items":[{"t":"line","p":[60,104,144,52],"c":"muted","w":1.8},{"t":"text","p":[102.0,69.0],"s":"1/2","size":15,"c":"muted"},{"t":"line","p":[60,104,144,156],"c":"force","w":2.6,"parte":"e"},{"t":"text","p":[102.0,121.0],"s":"1/2","size":15,"c":"force","parte":"e"},{"t":"line","p":[184,52,280,52],"c":"muted","w":1.8},{"t":"text","p":[232.0,43.0],"s":"1","size":15,"c":"muted"},{"t":"line","p":[184,156,280,124],"c":"muted","w":1.8},{"t":"text","p":[232.0,131.0],"s":"1/2","size":15,"c":"muted"},{"t":"line","p":[184,156,280,188],"c":"accent","w":2.6,"parte":"q"},{"t":"text","p":[232.0,163.0],"s":"1/2","size":15,"c":"accent","parte":"q"},{"t":"arrow","p":[40,104,54.0,104.0],"c":"ax","w":2.6},{"t":"arrow","p":[40,104,26.0,104.0],"c":"ax","w":2.6},{"t":"arrow","p":[164,52,178.0,52.0],"c":"muted","w":2.6},{"t":"arrow","p":[164,52,150.0,52.0],"c":"muted","w":2.6},{"t":"arrow","p":[164,156,173.89949493661166,146.10050506338834],"c":"force","w":2.6,"parte":"e"},{"t":"arrow","p":[164,156,154.10050506338834,165.89949493661166],"c":"force","w":2.6,"parte":"e"},{"t":"arrow","p":[300,52,314.0,52.0],"c":"muted","w":2.6},{"t":"arrow","p":[300,52,286.0,52.0],"c":"muted","w":2.6},{"t":"arrow","p":[300,124,314.0,124.0],"c":"muted","w":2.6},{"t":"arrow","p":[300,124,286.0,124.0],"c":"muted","w":2.6},{"t":"arrow","p":[300,188,300.0,174.0],"c":"accent","w":2.6,"parte":"q"},{"t":"arrow","p":[300,188,300.0,202.0],"c":"accent","w":2.6,"parte":"q"},{"t":"text","p":[40,22],"s":"Ada","size":15,"c":"muted"},{"t":"text","p":[164,22],"s":"Eva","size":15,"c":"muted"},{"t":"text","p":[300,22],"s":"Bruno","size":15,"c":"muted"},{"t":"text","p":[332,92],"s":"giusto","size":15,"c":"muted","a":"start"},{"t":"text","p":[332,193],"s":"errore","size":15,"c":"accent","a":"start","parte":"q"}]}
---
$$Q=\parte{e}{\tfrac12}\cdot\parte{q}{\tfrac12}=\tfrac14$$

[e] $\tfrac12$ : Eva sceglie la base sbagliata, e il fotone che rispedisce è obliquo
[q] $\tfrac12$ : Bruno, con la base di Ada, lo legge a sorte
:::

::: legge Errore prodotto da un intercettatore
Se Eva misura una quota $f$ dei fotoni, con un filtro a un angolo qualunque, e rispedisce ciò che ha letto, la media degli errori nelle due basi è

$$Q=\frac f4.$$

Confrontando $k$ cifre, sfugge con probabilità $(1-Q)^k$.
:::

Se misura tutto, venti confronti la lasciano passare tre volte su mille, settantadue una volta su un miliardo.

**Che cosa ottiene in cambio.** Dopo la telefonata Eva conosce le basi. Conta allora quanti bit di informazione possiede, in media, su ogni cifra tenuta.

| Strategia | Errori | Indovina | Bit per cifra |
|---|---|---|---|
| una delle due basi | $25\%$ | $75\%$ | $0{,}50$ |
| filtro a metà strada | $25\%$ | $85\%$ | $0{,}40$ |
| attacco ottimo, fotone per fotone | $25\%$ | $93\%$ | $0{,}65$ |
| attacco ottimo, leggero | $5\%$ | $72\%$ | $0{,}14$ |

L'attacco ottimo lega a ogni fotone un qubit di Eva con una porta debole, e lo misura dopo la telefonata. È la migliore strategia che tratti i fotoni uno alla volta, e fu trovata nel $1997$.

::: legge Informazione e disturbo
Un'interazione che lascia intatti tutti e quattro gli stati di BB84 non dà alcuna informazione. In generale, se il tasso di errore è $Q$ in entrambe le basi, l'informazione di un intruso su ogni cifra è al più

$$h(Q)=-Q\log_2Q-(1-Q)\log_2(1-Q),$$

l'[entropia](unit:entropia-e-informazione-1) di una moneta che cade su un lato con probabilità $Q$.
:::

Questo tetto vale per **qualunque** attacco che la fisica ammetta: anche se Eva conserva i suoi qubit in una memoria perfetta e li misura tutti insieme, mesi dopo. È la base del calcolo della [prossima lezione](unit:distribuzione-di-chiavi-bb84-3). Con $Q=1\%$ il tetto è $0{,}081$ bit per cifra, con $Q=5\%$ è $0{,}286$.

::: metodo Controllo della linea
1. Si scelgono a sorte $k$ posizioni della chiave vagliata, dopo che tutti i fotoni sono arrivati.
2. Si confrontano le cifre in pubblico e si contano gli errori, separatamente nelle due basi.
3. Si calcola un limite superiore prudente per $Q$: la quota osservata più alcune volte $\sqrt{\tfrac{Q(1-Q)}k}$.
4. Tutti gli errori si attribuiscono a Eva. Se il limite supera l'$11\%$, la chiave si butta.
:::

::: approfondimento Errori della linea attribuiti all'intercettatore
Perché attribuire a Eva anche gli errori della fibra? Perché Eva potrebbe averla sostituita. Immaginiamo una linea che sbaglia da sola il $3\%$ delle cifre, e lo ha sempre fatto. Di notte qualcuno la cambia con una perfetta, e usa quel $3\%$ per ascoltare. Ada e Bruno vedono gli stessi errori di ieri. La sola difesa è una regola che ignori la storia della linea: conta ciò che si osserva, e si suppone il peggio compatibile con l'osservazione.
:::

## Le dimostrazioni {#dimostrazione}

**La media è un quarto.** Ada spedisce un fotone polarizzato a $0°$, Eva ha il filtro ad angolo $t$. Con probabilità $p=\cos^2t$ il fotone passa, e quello rispedito è polarizzato ad angolo $t$: Bruno legge giusto con probabilità $p$. Con probabilità $1-p$ è assorbito, e quello rispedito è perpendicolare al filtro: Bruno legge giusto con probabilità $1-p$. L'errore è

$$1-p^2-(1-p)^2=2p(1-p)=\tfrac12\sin^22t.$$

Per l'altra cifra il conto è identico. Nella base $\times$ l'angolo fra fotone e filtro è $45°-t$, e l'errore diventa $\tfrac12\cos^22t$. La media è $\tfrac14(\sin^22t+\cos^22t)=\tfrac14$. $\square$

**Nessun disturbo, nessuna informazione.** Eva affianca al fotone un suo apparecchio nello stato $\ket E$ e applica una trasformazione unitaria qualunque. Supponiamo che lasci intatti $\ket0$ e $\ket+$:

$$U\ket0\ket E=\ket0\ket{E_0},\qquad U\ket+\ket E=\ket+\ket{E_+}.$$

Una trasformazione unitaria conserva i prodotti scalari: $\braket{0}{+}=\braket{0}{+}\braket{E_0}{E_+}$. Poiché $\braket{0}{+}\ne0$, deve essere $\braket{E_0}{E_+}=1$, cioè $\ket{E_0}=\ket{E_+}$. Lo stesso argomento, ripetuto per le altre coppie di stati non ortogonali, porta l'apparecchio nello stesso stato in tutti e quattro i casi: guardandolo Eva non impara nulla. $\square$

È lo stesso ragionamento del [teorema di non clonazione](unit:misura-e-regola-di-born-4), spinto un passo più in là: oltre a copiare, è vietato anche sbirciare.

## Esempi svolti {#esempi}

::: esempio Lettura di undici errori su cento
Torna alla domanda iniziale. Quale quota di fotoni spiegherebbe l'osservazione, se fosse tutta colpa di Eva? Quanto è precisa la stima?

**La quota.** $f=4\cdot0{,}11=0{,}44$.

**La precisione.** La deviazione standard è $\sqrt{\tfrac{0{,}11\cdot0{,}89}{100}}=0{,}031$: il tasso vero sta ragionevolmente fra il $5\%$ e il $17\%$. Una parte di quell'intervallo sta oltre la soglia dell'$11\%$, e la chiave si butta.
:::

::: esempio Intercettatore prudente
Eva ferma un fotone su cinque. Quale tasso di errore produce? Con quale probabilità sfugge a cento confronti? Quanti bit conosce su mille cifre tenute?

**Il tasso.** $Q=\tfrac{0{,}2}4=5\%$.

**La fuga.** $0{,}95^{100}=0{,}6\%$.

**I bit.** Mezzo bit sui fotoni fermati: $1000\cdot0{,}2\cdot0{,}5=100$.
:::

::: esempio Dimensione del controllo
Quante cifre bisogna confrontare perché un'Eva che misura tutto sfugga meno di una volta su un milione?

**Il conto.** $0{,}75^k<10^{-6}$ dà $k>\tfrac{6}{\log_{10}\frac43}=48{,}02$: quarantanove cifre.
:::

```python Tre strategie di ascolto
import random
from math import cos, pi

def legge_uno(fotone, filtro, rng):
    """1 se il fotone, polarizzato in gradi, risulta perpendicolare al filtro."""
    return int(rng.random() > cos((fotone - filtro) * pi / 180) ** 2)

def scambio(scegli, f, n=200_000, seme=7):
    rng = random.Random(seme)
    tenute, errori, indovinate = [0, 0], [0, 0], 0
    for _ in range(n):
        cifra, base = rng.getrandbits(1), rng.getrandbits(1)
        fotone = 45 * base + 90 * cifra
        if rng.random() < f:
            filtro = scegli(rng)
            e = legge_uno(fotone, filtro, rng)
            fotone = filtro + 90 * e
        else:
            e = rng.getrandbits(1)                      # Eva tira a indovinare
        if rng.getrandbits(1) == base:                  # Bruno ha scelto la stessa base
            tenute[base] += 1
            errori[base] += legge_uno(fotone, 45 * base, rng) != cifra
            indovinate += e == cifra
    return *(100 * errori[b] / tenute[b] for b in (0, 1)), 100 * indovinate / sum(tenute)

print("                      errori +   errori x   Eva indovina")
for nome, scegli, f in (
    ("base a sorte", lambda r: r.choice((0, 45)), 1),
    ("filtro a metà", lambda r: 22.5, 1),
    ("sempre base +", lambda r: 0, 1),
    ("uno su cinque", lambda r: r.choice((0, 45)), 0.2),
):
    a, b, c = scambio(scegli, f)
    print(f"{nome:18} {a:10.1f}% {b:9.1f}% {c:13.1f}%")
>>> uscita
                      errori +   errori x   Eva indovina
base a sorte             25.0%      25.4%          74.7%
filtro a metà            24.8%      25.1%          85.4%
sempre base +             0.0%      50.0%          75.0%
uno su cinque             5.0%       5.2%          54.8%
```

Chi usa sempre la stessa base lascia intatta quella e distrugge l'altra. Per questo il controllo si fa separatamente nelle due.

## Gli errori tipici {#errori}

::: errore Origine degli errori attribuita con certezza
«Gli errori sono pochi e vengono dalla fibra, quindi la chiave è sicura.» Nessuna osservazione può provare l'innocenza della fibra. Anche un $2\%$ di errori chiede di accorciare la chiave.
:::

::: errore Zero errori su venti confronti
Un campione pulito esclude l'Eva che misura tutto. Una che ferma un fotone su venti lascia $Q=1{,}25\%$, e passa venti confronti quasi otto volte su dieci. La quantità di confronti decide quali intrusi si possono escludere.
:::

::: errore Rilevazione confusa con impedimento
Il protocollo lascia che chiunque ascolti, e permette di accorgersene. Un intruso testardo può bloccare la linea per sempre, tagliando la fibra: la riservatezza regge, la comunicazione si ferma.
:::

## Esercizi {#esercizi}

::: esercizio Quota e probabilità di scoperta [base]
Eva ferma il $40\%$ dei fotoni. Quale tasso di errore produce? Con quale probabilità cinquanta confronti la scoprono?
>>> soluzione
**Il tasso.** $Q=0{,}10$.
---
**La scoperta.** $1-0{,}9^{50}=99{,}5\%$.
:::

::: esercizio Nove errori su trecento [base]
Nel controllo si contano $9$ errori su $300$ cifre. Stima $Q$ e la sua incertezza. Se fosse tutta opera di un'Eva che usa le due basi a sorte, quanti fotoni avrebbe fermato, e quanti bit per cifra avrebbe?
>>> soluzione
**La stima.** $Q=3\%$, con deviazione standard $\sqrt{\tfrac{0{,}03\cdot0{,}97}{300}}=1\%$.
---
**Eva.** $f=12\%$, e $0{,}06$ bit per cifra. Il tetto $h(0{,}03)=0{,}194$ è tre volte più alto: la regola prudente guarda a quello.
:::

::: esercizio Sostituzione dei fotoni [medio]
Eva trattiene tutti i fotoni in una memoria perfetta e spedisce a Bruno fotoni preparati a sorte. Dopo la telefonata misura i suoi nella base giusta. Quanto sa? Quale tasso di errore lascia?
>>> soluzione
**La conoscenza.** Tutto: ogni cifra di Ada, con certezza.
---
**Gli errori.** Le letture di Bruno sono monete: $Q=50\%$. In realtà Bruno non ha nessuna chiave in comune con Ada, e dieci confronti bastano ad accorgersene.
:::

::: esercizio Filtro ad angolo intermedio [medio]
Con il filtro a $22{,}5°$ Eva indovina l'$85{,}4\%$ delle cifre, contro il $75\%$ di chi sceglie una base. Eppure ricava meno informazione, $0{,}40$ bit contro $0{,}50$. Verifica i due numeri e spiega la differenza.
>>> soluzione
**A metà strada.** Ogni lettura è giusta con probabilità $0{,}854$: l'informazione è $1-h(0{,}146)=1-0{,}601=0{,}399$.
---
**Con una base.** Metà delle volte la lettura è certa, un bit, e metà è rumore, zero bit: in media $0{,}5$.
---
**La differenza.** Dopo la telefonata il secondo intruso **sa quali** letture valgono. Il primo ha soltanto cifre probabili, tutte ugualmente dubbie. Sapere dove si è certi è informazione anch'esso.
:::

::: esercizio Porta CNOT al posto del filtro [avanzato]
Eva applica una CNOT con il fotone come controllo e un suo qubit, in $\ket0$, come bersaglio. Conserva il qubit e lo legge dopo la telefonata. Calcola gli errori nelle due basi e l'informazione. Ha guadagnato qualcosa rispetto a una misura nella base $+$?
>>> soluzione
**La base $+$.** $\ket0\ket0\to\ket0\ket0$ e $\ket1\ket0\to\ket1\ket1$: nessun errore, e una copia perfetta della cifra.
---
**La base $\times$.** $\ket+\ket0\to\tfrac{\ket{00}+\ket{11}}{\sqrt2}$: il fotone da solo è in $\tfrac12I$, e Bruno sbaglia una volta su due. Il qubit di Eva, per $\ket+$ e per $\ket-$, è in $\tfrac12I$: nessuna informazione.
---
**Il confronto.** In media errori $25\%$ e $0{,}5$ bit: identico alla misura nella base $+$. Legare un qubit e guardarlo più tardi equivale a misurare subito. Per fare meglio servono porte **deboli**, che leghino poco. $\square$
:::

## Hai capito? {#domande}

::: domanda Origine degli errori
Una linea installata da anni mostra da sempre il $3\%$ di errori. Come va trattata oggi la stessa quota?
(x) Come opera di Eva, per intero. | Potrebbe avere sostituito la fibra con una migliore.
( ) Come rumore noto, da sottrarre. | La storia della linea si può imitare.
( ) Come prova che nessuno ascolta. | Nessun tasso di errore lo prova, tranne zero.
:::

::: domanda Intercettazione di metà dei fotoni
Eva passa dal fermare tutti i fotoni a fermarne la metà. Che cosa cambia?
(x) Si dimezzano sia gli errori sia i bit che ricava. | Le due grandezze sono legate.
( ) Diventa invisibile. | Lascia il $12{,}5\%$ di errori, ben visibili.
( ) Gli errori restano al $25\%$. | I fotoni lasciati passare non ne portano.
:::

::: domanda Misura rimandata
Eva possiede una memoria quantistica e misura i suoi qubit un anno dopo lo scambio. Il tetto $h(Q)$ vale ancora?
(x) Sì: riguarda qualunque operazione permessa dalla fisica, in qualunque momento. | È la differenza rispetto a un problema di calcolo difficile.
( ) No, fra un anno avrà apparecchi migliori. | Il tetto dipende dagli errori già osservati, qualunque apparecchio usi poi.
( ) Sì, purché non conosca le basi. | Le basi sono pubbliche dal giorno dello scambio.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Chi misura e rispedisce una quota $f$ dei fotoni lascia in media $\tfrac f4$ di errori, a qualunque angolo.
- $k$ confronti la scoprono con probabilità $1-(1-Q)^k$.
- Conoscere senza disturbare è vietato dalla stessa legge che vieta di copiare.
- Con tasso di errore $Q$ un intruso sa al più $h(Q)$ bit per cifra, con qualunque attacco.
- Tutti gli errori si attribuiscono a Eva, compresi quelli della fibra.
:::

**Prima di questa lezione**: [Protocollo BB84](unit:distribuzione-di-chiavi-bb84-1); [Distinguibilità di stati e limite di Helstrom](unit:misura-e-regola-di-born-3); [Sorpresa ed entropia](unit:entropia-e-informazione-1).

**Dopo questa lezione**: [Riconciliazione e amplificazione della riservatezza](unit:distribuzione-di-chiavi-bb84-3).

**Per approfondire**: C. A. Fuchs, N. Gisin, R. B. Griffiths, C.-S. Niu, A. Peres, «Optimal eavesdropping in quantum cryptography. I», *Physical Review A*, 1997; N. Gisin, G. Ribordy, W. Tittel, H. Zbinden, «Quantum cryptography», *Reviews of Modern Physics*, 2002.

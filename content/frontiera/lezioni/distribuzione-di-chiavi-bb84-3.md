---
unit: distribuzione-di-chiavi-bb84-3
titolo: Riconciliazione e amplificazione della riservatezza
sottotitolo: Da due chiavi quasi uguali e quasi segrete a una chiave sola, più corta, uguale e segreta
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Chiave imperfetta per due ragioni
Ada e Bruno hanno mille cifre ciascuno. Quaranta sono diverse, e ignorano quali. Un intruso può conoscere fino a $242$ bit sull'insieme, e anche qui ignorano quali. Con una chiave simile un messaggio arriverebbe guasto, e in parte letto. Buttare tutto? Oppure c'è un modo di ricavarne qualche centinaio di cifre uguali per entrambi e ignote a chiunque altro, parlando soltanto su una linea pubblica?
:::

Il modo c'è, e consiste di due calcoli ordinari. Il primo **corregge**, e paga con parità dette ad alta voce. Il secondo **comprime**, e cancella ciò che Eva sapeva da prima insieme a ciò che ha appena sentito.

## L'idea in parole {#idea}

::: idea Una somma con un addendo mancante
Su un foglio ci sono dieci cifre, e una macchia ne copre una. Chi guarda conosce le altre nove. Gli si chiede l'ultima cifra della loro somma. Nove decimi dell'informazione sono davanti ai suoi occhi, e la risposta gli è **completamente** ignota: secondo la cifra nascosta può essere qualunque numero da $0$ a $9$, con la stessa probabilità.
:::

Sommare concentra l'ignoranza. Chi sa quasi tutto di molte cifre sa quasi nulla della loro somma, e Ada e Bruno, che le conoscono tutte, la calcolano senza dirsela.

L'analogia ha due limiti.

- La macchia copre una cifra precisa. Eva ha notizie sparse e probabili su ogni posizione, e serve una regola che funzioni comunque siano distribuite.
- Le somme concentrano anche gli errori. Una sola cifra diversa fra Ada e Bruno cambia ogni somma che la contiene: prima si corregge, poi si comprime.

## L'esperimento guidato {#esperimento}

Le caselle sono $256$ cifre vagliate; quelle arancioni sono diverse, e Ada e Bruno non vedono il colore. A ogni passo confrontano la parità di un blocco. Dove non torna la dimezzano, finché resta una cifra sola. Sotto, la parte di chiave che si salva al variare degli errori.

::: previsione Parità di venti cifre
Eva indovina ogni cifra della chiave nove volte su dieci. Ada e Bruno sostituiscono ogni gruppo di venti cifre con la loro parità, cioè $0$ se la somma è pari e $1$ se è dispari. Quante volte Eva indovina la parità?
( ) Il $90\%$, come per le cifre singole.
( ) Il $12\%$: deve indovinarle tutte.
( ) Il $72\%$.
(x) Il $50{,}6\%$.
>>> esito
Il $50{,}6\%$. Un numero pari di sbagli si compensa, uno dispari rovina tutto, e con venti cifre i due casi sono quasi alla pari: $\tfrac12(1+0{,}8^{20})$. Una conoscenza del $90\%$ si è ridotta a una moneta appena truccata.
:::

::: laboratorio chiavi
{"vista":"riconcilia","Q":0.04,"blocco":16,"seme":3,"scelte":[{"nome":"sei errori","seme":3},{"nome":"altre chiavi","seme":8}]}
---
Avanza blocco per blocco: quante parità costa trovare un errore in un blocco da $16$? Arriva in fondo e leggi quante cifre segrete restano. Poi prova blocchi da $8$ e da $32$. Infine alza gli errori: a quale valore non resta nulla?
:::

Blocchi piccoli trovano tutto e parlano molto; blocchi grandi parlano poco e nascondono errori a coppie. Oltre l'$11\%$ la curva tocca lo zero, qualunque blocco si scelga.

## Il formalismo {#formalismo}

::: definizione Parità di un blocco
La **parità** di un gruppo di bit è la loro somma modulo $2$: $x_1\oplus x_2\oplus\dots\oplus x_m$. Due blocchi con parità diverse differiscono in un numero dispari di posizioni.
:::

::: metodo Riconciliazione con parità
1. Si dividono le chiavi in blocchi, e si annuncia la parità di ciascuno.
2. In un blocco con parità diverse si confronta la prima metà, poi la metà della metà discorde, fino a una cifra: Bruno la rovescia.
3. Gli errori in numero pari sono sfuggiti. Si rimescolano le posizioni con un ordine comune, si fanno blocchi più grandi, e si ripete.
4. Alla fine si confronta un'impronta breve delle due chiavi, per essere certi che siano uguali.
:::

Trovare un errore in un blocco di $m$ cifre costa $1+\log_2m$ parità. La ricetta completa, che torna sui blocchi già visti ogni volta che ne corregge uno, si chiama Cascade e fu pubblicata nel $1994$.

::: legge Costo minimo della correzione
Per correggere $n$ cifre con tasso di errore $Q$ bisogna annunciare in media almeno $n\,h(Q)$ bit, con $h(Q)=-Q\log_2Q-(1-Q)\log_2(1-Q)$.
:::

È il [teorema di Shannon](unit:entropia-e-informazione-3) in un'altra veste: la sequenza degli errori è un messaggio che Bruno ignora, e va descritta. I metodi reali spendono fra il $5$ e il $20\%$ in più.

::: definizione Amplificazione della riservatezza
La chiave corretta $x$, di $n$ cifre, si sostituisce con $y=Mx$ modulo $2$, dove $M$ è una tabella casuale di zeri e uni con $\ell$ righe, scelta **dopo** lo scambio e annunciata in pubblico. Ogni cifra di $y$ è la parità di circa metà delle cifre di $x$.
:::

::: legge Lunghezza della chiave segreta
Se Eva possiede al più $t$ bit sulla chiave corretta, e si tengono $\ell=n-t-s$ cifre, la probabilità che sappia qualcosa della chiave finale è al più $2^{-s}$.
:::

Cento cifre di margine bastano per $2^{-100}$. Il margine è lo stesso per chiavi lunghe e corte, e per chiavi lunghe non pesa.

::: lettura Resa di BB84
{"w":420,"h":214,"items":[{"t":"rect","p":[20,34,380,24],"c":"muted","r":6,"vuoto":true},{"t":"rect","p":[20,34,380.0,24],"c":"muted"},{"t":"text","p":[20,26],"s":"cifre tenute","size":15,"c":"muted","a":"start"},{"t":"rect","p":[20,96,380,24],"c":"muted","r":6,"vuoto":true},{"t":"rect","p":[20,96,287.9,24],"c":"force","parte":"c"},{"t":"text","p":[20,88],"s":"meno le parità dette","size":15,"c":"force","a":"start","parte":"c"},{"t":"line","p":[307.926,58,307.926,73],"c":"force","w":1.6,"parte":"c"},{"t":"text","p":[353.963,113],"s":"h(Q)","size":15,"c":"force","i":true,"parte":"c"},{"t":"rect","p":[20,158,380,24],"c":"muted","r":6,"vuoto":true},{"t":"rect","p":[20,158,195.9,24],"c":"accent","parte":"e"},{"t":"text","p":[20,150],"s":"meno ciò che Eva può sapere","size":15,"c":"accent","a":"start","parte":"e"},{"t":"line","p":[215.85200000000003,120,215.85200000000003,135],"c":"accent","w":1.6,"parte":"e"},{"t":"text","p":[261.889,175],"s":"h(Q)","size":15,"c":"accent","i":true,"parte":"e"},{"t":"text","p":[117.92599999999999,202],"s":"chiave segreta","size":15,"c":"ax","parte":"r"}]}
---
$$r=1-\parte{c}{h(Q)}-\parte{e}{h(Q)}$$

[c] $h(Q)$ : le parità annunciate per correggere, che Eva ha sentito
[e] $h(Q)$ : ciò che Eva [può avere ricavato dai fotoni](unit:distribuzione-di-chiavi-bb84-2)
[r] $r$ : cifre segrete per ogni cifra vagliata; qui $Q=4\%$ e $r=0{,}515$
:::

| $Q$ | $1\%$ | $3\%$ | $5\%$ | $8\%$ | $10\%$ | $11\%$ |
|---|---|---|---|---|---|---|
| $1-2h(Q)$ | $0{,}838$ | $0{,}611$ | $0{,}427$ | $0{,}196$ | $0{,}062$ | $0$ |

::: legge Soglia di sicurezza di BB84
Con annunci in una sola direzione BB84 produce chiave segreta finché $h(Q)<\tfrac12$, cioè per $Q<11{,}0\%$.
:::

::: approfondimento Significato delle due entropie
Perché $h(Q)$ compare due volte? Peter Shor e John Preskill ne diedero nel $2000$ una ragione profonda. Immaginiamo che Ada, invece di spedire fotoni preparati, spedisca metà di coppie di Bell e misuri dopo. Nessuno, guardando, noterebbe la differenza. Con le coppie in mano lei e Bruno potrebbero [distillarle](unit:teletrasporto-e-codifica-superdensa-3), correggendo prima gli scambi di cifre e poi i segni: ciascuna correzione costa $h(Q)$. Le coppie perfette danno cifre uguali e, essendo perfette, sciolte da chiunque altro. Correggere i segni di coppie mai esistite diventa, sulla carta, comprimere la chiave. L'amplificazione della riservatezza è l'ombra di una correzione quantistica.
:::

## Le dimostrazioni {#dimostrazione}

**Il costo della correzione.** In $n$ cifre con tasso $Q$ gli errori sono quasi sempre circa $nQ$, e le sequenze di errori plausibili sono circa $\binom n{nQ}\approx2^{n\,h(Q)}$, tutte quasi ugualmente probabili. Ogni bit annunciato ne esclude al più metà: per restare con una sola ne servono $n\,h(Q)$. $\square$

**La parità di cifre quasi note.** Eva indovina ogni cifra con probabilità $p$. Sia $P_m$ la probabilità di indovinare la parità di $m$ cifre. Con una in più, $P_{m+1}=P_mp+(1-P_m)(1-p)$, perché due sbagli si compensano. Ponendo $d_m=2P_m-1$ si trova $d_{m+1}=d_m(2p-1)$, quindi

$$P_m=\tfrac12\bigl(1+(2p-1)^m\bigr).\qquad\square$$

**La compressione cancella.** Supponiamo che Eva conosca $t$ parità di $x$, a sua scelta. Può ricavare qualcosa di $y$ soltanto se una somma di righe di $M$ è una combinazione delle sue $t$. Ogni somma di righe casuali è una riga casuale, e cade fra le $2^t$ combinazioni note con probabilità $2^{t-n}$. Le somme possibili di $\ell$ righe sono meno di $2^\ell$. La probabilità che almeno una cada lì è minore di

$$2^\ell\cdot2^{t-n}=2^{-s}.\qquad\square$$

Per notizie più sfumate delle parità vale lo stesso risultato, con $t$ contato attraverso l'entropia: si chiama lemma dell'impronta residua.

## Esempi svolti {#esempi}

::: esempio Ricerca di un errore in otto cifre
Ada ha $10110010$, Bruno $10110110$. Segui il confronto.

**Il blocco.** Le parità sono $0$ e $1$: diverse.

**Le metà.** Prime quattro cifre: $1$ e $1$, uguali. L'errore sta fra la quinta e l'ottava. Quinta e sesta: $0$ e $1$, diverse. La quinta da sola: $0$ e $0$, uguale.

**La correzione.** È la sesta. Quattro parità annunciate: $1+\log_28$.
:::

::: esempio Chiave finale da diecimila cifre
Con $n=10\,000$, $Q=3\%$, una correzione che spende il $16\%$ più del minimo e un margine di $100$ cifre, quante cifre segrete restano?

**Le spese.** $n\,h(Q)=1944$. Parità annunciate: $1{,}16\cdot1944=2255$. Conoscenza attribuita a Eva: $1944$.

**Il resto.** $10\,000-2255-1944-100=5701$.
:::

::: esempio Chiave corta
Le stesse condizioni con $n=300$. Conviene?

**Il conto.** $58$ e $68$ cifre per le due entropie, $100$ di margine: ne restano $74$.

**La lettura.** Il margine fisso e l'incertezza sulla stima di $Q$ penalizzano i blocchi piccoli. Nelle reti si accumulano milioni di cifre prima di trattarle.
:::

```python Diecimila cifre, dalla correzione alla compressione
import numpy as np

rng = np.random.default_rng(5)
n, Q = 10_000, 0.03
ada = rng.integers(0, 2, n)
bruno = ada ^ (rng.random(n) < Q)
h = -Q * np.log2(Q) - (1 - Q) * np.log2(1 - Q)
dette = 0
discordi = lambda posti: (ada[posti].sum() - bruno[posti].sum()) % 2 == 1

def cerca(posti):
    """Si dimezza il blocco finché resta una cifra: ogni volta una parità detta."""
    global dette
    while len(posti) > 1:
        meta = posti[: len(posti) // 2]
        dette += 1
        posti = meta if discordi(meta) else posti[len(meta) :]
    return posti[0]

print("prima: cifre diverse", int((ada != bruno).sum()))
giri = []                                            # per ogni giro i blocchi, e in quale sta ogni cifra
for lungo in (25, 50, 100, 200, 400):
    blocchi = np.split(rng.permutation(n), range(lungo, n, lungo))
    dove = np.empty(n, int)
    for k, b in enumerate(blocchi):
        dove[b] = k
    giri.append((blocchi, dove))
    dette += len(blocchi)
    coda = list(blocchi)
    while coda:
        b = coda.pop()
        if discordi(b):
            i = cerca(b)
            bruno[i] ^= 1                               # l'errore corretto ne svela altri nei giri precedenti
            coda += [c[w[i]] for c, w in giri]
    print(f"blocchi da {lungo:3}: diverse {int((ada != bruno).sum()):3}, parità dette {dette}")

finale = int(n - dette - n * h - 100)
M = rng.integers(0, 2, (finale, n), dtype=np.uint8)
chiave = lambda x: M @ x % 2
print("minimo teorico per correggere:", round(n * h), " chiave finale:", finale)
print("chiavi uguali:", bool((chiave(ada) == chiave(bruno)).all()))
bruno[0] ^= 1
print("con un solo errore rimasto, cifre finali diverse:", f"{(chiave(ada) != chiave(bruno)).mean():.0%}")
>>> uscita
prima: cifre diverse 297
blocchi da  25: diverse 146, parità dette 1121
blocchi da  50: diverse   4, parità dette 2066
blocchi da 100: diverse   0, parità dette 2192
blocchi da 200: diverse   0, parità dette 2242
blocchi da 400: diverse   0, parità dette 2267
minimo teorico per correggere: 1944  chiave finale: 5689
chiavi uguali: True
con un solo errore rimasto, cifre finali diverse: 50%
```

L'ultima riga mostra l'altra faccia della compressione: una cifra sbagliata su diecimila rovescia metà della chiave finale. Vale per Bruno come per Eva.

## Gli errori tipici {#errori}

::: errore Tabella annunciata in anticipo
Se $M$ è nota prima dello scambio, Eva può scegliere quali fotoni attaccare per colpire proprio le parità che le interessano. La tabella si tira a sorte quando i fotoni sono già stati misurati.
:::

::: errore Parità considerate gratuite
Ogni parità annunciata è un bit che Eva possiede. Chi corregge con molte domande e dimentica di accorciare la chiave di altrettante cifre consegna una parte del segreto.
:::

::: errore Impronte ordinarie al posto della tabella casuale
Una funzione come SHA-256 mescola bene, e la sua sicurezza si appoggia a un problema di calcolo. La tabella casuale è più lenta, e la garanzia è un teorema: vale contro chiunque, con qualunque macchina.
:::

## Esercizi {#esercizi}

::: esercizio Parità e numero di errori [base]
Ada ha $11010010$, Bruno $11000110$. Le parità dei blocchi coincidono? Quanti errori ci sono? Che cosa succede al giro seguente?
>>> soluzione
**Le parità.** Entrambe $0$: il blocco sembra corretto.
---
**Gli errori.** Due, nella quarta e nella sesta posizione.
---
**Il giro seguente.** Le posizioni vengono rimescolate, e con ogni probabilità i due errori finiscono in blocchi diversi, dove ciascuno, da solo, si vede.
:::

::: esercizio Resa a due tassi di errore [base]
Calcola $1-2h(Q)$ per $Q=2\%$ e $Q=6\%$. Da un milione di cifre vagliate, quante segrete si ottengono nei due casi?
>>> soluzione
**Le entropie.** $h(0{,}02)=0{,}1414$ e $h(0{,}06)=0{,}3274$.
---
**Le rese.** $0{,}717$ e $0{,}345$: circa $717\,000$ e $345\,000$ cifre. Triplicare gli errori dimezza la chiave.
:::

::: esercizio Errori nascosti in un blocco [medio]
Un blocco ha $16$ cifre e $Q=4\%$. Con quale probabilità è privo di errori? Con quale probabilità la parità è diversa? E con quale ci sono errori che la parità nasconde?
>>> soluzione
**Nessun errore.** $0{,}96^{16}=0{,}520$.
---
**Parità diversa.** Un numero dispari di errori ha probabilità $\tfrac{1-(1-2Q)^{16}}2=\tfrac{1-0{,}92^{16}}2=0{,}368$.
---
**Errori nascosti.** $1-0{,}520-0{,}368=0{,}111$: un blocco su nove. Il secondo giro serve a loro.
:::

::: esercizio Scelta delle parità finali [medio]
Eva conosce le prime sei cifre di una chiave di otto, $x_1\dots x_6$. Ada e Bruno vogliono due cifre segrete. Sono sicure $y_1=x_1\oplus x_7$ e $y_2=x_2\oplus x_8$? E $y_1=x_1\oplus x_7$ e $y_2=x_3\oplus x_7$?
>>> soluzione
**La prima scelta.** Ogni combinazione di $y_1$ e $y_2$ contiene $x_7$ o $x_8$: per Eva le quattro coppie sono ugualmente probabili. Sicura.
---
**La seconda.** Ciascuna da sola è ignota, ma $y_1\oplus y_2=x_1\oplus x_3$ è nota a Eva. Le coppie possibili sono due su quattro: metà del segreto è perduta.
---
**La lettura.** Contano tutte le somme di righe, e di questo si occupa la tabella casuale.
:::

::: esercizio Parità minime per un bit imprevedibile [avanzato]
Eva indovina ogni cifra con probabilità $0{,}9$. Quante cifre bisogna sommare perché il suo vantaggio sulla parità, $P_m-\tfrac12$, scenda sotto $10^{-6}$? Confronta con la resa teorica, sapendo che Eva possiede $1-h(0{,}1)$ bit per cifra.
>>> soluzione
**Le cifre.** $\tfrac12\cdot0{,}8^m<10^{-6}$ dà $m>\tfrac{\ln(5\cdot10^5)}{-\ln0{,}8}=58{,}8$: cinquantanove cifre per una.
---
**La teoria.** L'ignoranza di Eva è $h(0{,}1)=0{,}469$ bit per cifra: da blocchi molto lunghi se ne può estrarre quasi una segreta ogni due.
---
**Il motivo.** Sommare gruppi separati spreca: ogni gruppo paga il margine per conto suo. La tabella casuale usa tutte le cifre in tutte le somme, e lo paga una volta sola. $\square$
:::

## Hai capito? {#domande}

::: domanda Ordine delle due operazioni
Perché si corregge prima di comprimere?
( ) Perché una chiave corta contiene più parità. | Ne contiene meno.
( ) Perché Eva conosce meglio le cifre sbagliate. | Su quelle sa quanto sulle altre.
(x) Una cifra diversa cambierebbe metà delle cifre finali. | La compressione amplifica anche gli errori.
:::

::: domanda Tasso di errore del 12 per cento
Una linea ha $Q=12\%$. Che cosa devono fare Ada e Bruno, con annunci in una sola direzione?
(x) Buttare la chiave. | $1-2h(0{,}12)$ è negativo.
( ) Correggere con più cura, e accettare una chiave corta. | Le due entropie superano l'intera chiave.
( ) Comprimere dieci volte di più. | Non c'è nulla di segreto da concentrare.
:::

::: domanda Garanzia della compressione
Ada e Bruno tengono $100$ cifre in meno di quante il calcolo consentirebbe. Che cosa comprano?
( ) Una chiave cento volte più difficile da indovinare. | Il numero delle chiavi possibili, anzi, diminuisce.
( ) La correzione di altri cento errori. | La correzione è già finita.
(x) Una probabilità minore di $2^{-100}$ che Eva sappia qualcosa della chiave finale. | Il margine entra nell'esponente.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La riconciliazione confronta parità di blocchi e trova gli errori dimezzando; costa almeno $n\,h(Q)$ bit annunciati.
- La parità di molte cifre è ignota a chi ne conosce male anche poche.
- Comprimendo con una tabella casuale di $s$ cifre più corta del necessario, Eva sa qualcosa con probabilità minore di $2^{-s}$.
- La resa di BB84 è $1-2h(Q)$, e si annulla all'$11{,}0\%$ di errori.
- Le due entropie corrispondono ai due difetti di una coppia di Bell: cifre scambiate e segni sbagliati.
:::

**Prima di questa lezione**: [Intercettazione e tasso di errore](unit:distribuzione-di-chiavi-bb84-2); [Codifica senza perdite](unit:entropia-e-informazione-3).

**Dopo questa lezione**: [Impulsi deboli, perdite e stati esca](unit:distribuzione-di-chiavi-bb84-4).

**Per approfondire**: G. Brassard, L. Salvail, «Secret-key reconciliation by public discussion», *Eurocrypt*, 1993; C. H. Bennett, G. Brassard, C. Crépeau, U. Maurer, «Generalized privacy amplification», *IEEE Transactions on Information Theory*, 1995; P. W. Shor, J. Preskill, «Simple proof of security of the BB84 quantum key distribution protocol», *Physical Review Letters*, 2000.

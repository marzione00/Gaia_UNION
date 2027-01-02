---
unit: misura-e-regola-di-born-3
titolo: Distinguibilità di stati e limite di Helstrom
sottotitolo: Quanto si può sbagliare di meno, e quanto costa essere sicuri
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Codifica di un bit in stati non ortogonali
Qualcuno ti manda un bit dentro un solo fotone. Se è $0$, il fotone è polarizzato a $0°$. Se è $1$, a $45°$. I due casi sono ugualmente frequenti. Puoi usare qualunque strumento, una volta sola. Quante volte indovinerai? E se ti fosse vietato sbagliare, ma potessi rispondere «non so»?
:::

Con due direzioni perpendicolari la risposta sarebbe sempre giusta. Con due direzioni uguali si tirerebbe a caso. In mezzo c'è un limite preciso, che nessuna tecnologia può superare. È il motivo per cui un messaggio quantistico si può proteggere, ed è il motivo per cui un calcolatore quantistico deve portare le sue risposte su stati perpendicolari prima di leggerle.

## L'idea in parole {#idea}

::: idea Una croce fra due aghi
Due aghi partono dallo stesso punto e formano un angolo stretto. Tu hai una croce rigida, con i due bracci perpendicolari, e puoi solo girarla. Un braccio è la risposta «primo», l'altro la risposta «secondo». Vorresti il primo braccio sul primo ago e il secondo sul secondo, ma la croce è troppo aperta. Il compromesso migliore la mette **a cavallo** degli aghi, con ogni braccio un poco fuori dal suo, della stessa quantità.
:::

Gli stati di una stessa domanda sono sempre perpendicolari: è la croce. Gli stati che qualcuno ha preparato possono formare qualunque angolo. L'errore nasce da questa differenza di forma.

L'analogia ha due limiti.

- Gli aghi si vedono e la croce si aggiusta guardandoli. Qui i due stati possibili sono noti in anticipo, e quale dei due sia arrivato si scopre solo con la risposta.
- Con gli aghi si può riprovare. Dopo una misura il fotone sta su un braccio della croce, e il suo angolo di partenza è perduto.

## L'esperimento guidato {#esperimento}

Il primo tentativo che viene in mente è mettere il braccio «primo» esattamente sul primo stato. Se esce l'altra risposta, il fotone era certamente il secondo.

::: previsione Errore con la base allineata a uno stato
Con quella scelta, quanto spesso si sbaglia in media?
( ) Mai: una delle due risposte è sicura.
( ) $50\%$
(x) $25\%$
( ) $14{,}6\%$
>>> esito
Il primo stato dà sempre la risposta giusta. Il secondo, a $45°$, dà la risposta «primo» metà delle volte, ed è un errore. In media $\tfrac12\cdot0+\tfrac12\cdot\tfrac12=\tfrac14$. Il $14{,}6\%$ è il meglio che si può fare, con un altro asse.
:::

::: laboratorio misura
{"vista":"distingui","apertura":45,"asse":-22.5}
---
L'asse parte allineato con il primo stato. Giralo finché l'errore è minimo: come sta la croce rispetto ai due stati? Poi stringi l'angolo a $20°$ e confronta il minimo con chi tira a indovinare.
:::

La posizione migliore è simmetrica: ogni braccio sta a $22{,}5°$ dal suo stato, all'esterno. Le due risposte sono allora ugualmente affidabili, e nessuna delle due è sicura.

## Il formalismo {#formalismo}

Chiamiamo $\ket{\psi_1}$ e $\ket{\psi_2}$ i due stati possibili, e $c=|\braket{\psi_1}{\psi_2}|=\cos\vartheta$ il loro **ricoprimento**, dove $\vartheta$ è l'angolo fra i due vettori.

::: legge Limite di Helstrom
Se i due stati arrivano con probabilità $q_1$ e $q_2$, l'errore più piccolo possibile è

$$E=\frac{1-\sqrt{1-4q_1q_2\,c^2}}2.$$

Con $q_1=q_2=\tfrac12$ diventa $E=\tfrac{1-\sin\vartheta}2$.
:::

::: lettura La croce a cavallo
{"w":430,"h":196,"items":[{"t":"line","p":[210,176,153.4,39.3],"c":"muted","w":1.8,"dash":true,"parte":"m"},{"t":"line","p":[210,176,346.7,119.4],"c":"muted","w":1.8,"dash":true,"parte":"m"},{"t":"arrow","p":[210,176,210.0,48.0],"c":"accent","w":3.4,"parte":"a"},{"t":"arrow","p":[210,176,300.5,85.5],"c":"force","w":3.4,"parte":"b"},{"t":"poly","pts":[[210.0,130.0],[211.2,130.0],[212.4,130.1],[213.6,130.1],[214.8,130.3],[216.0,130.4],[217.2,130.6],[218.4,130.8],[219.6,131.0],[220.7,131.3],[221.9,131.6],[223.1,131.9],[224.2,132.3],[225.4,132.6],[226.5,133.1],[227.6,133.5],[228.7,134.0],[229.8,134.5],[230.9,135.0],[231.9,135.6],[233.0,136.2],[234.0,136.8],[235.1,137.4],[236.1,138.1],[237.0,138.8],[238.0,139.5],[238.9,140.3],[239.9,141.0],[240.8,141.8],[241.7,142.6],[242.5,143.5]],"c":"force2","w":2.2,"parte":"t"},{"t":"text","p":[234.0,112.7],"s":"ϑ","size":17,"c":"force2","i":true,"parte":"t"},{"t":"text","p":[214,36],"s":"primo","size":15,"c":"accent","parte":"a"},{"t":"text","p":[328,80],"s":"secondo","size":15,"c":"force","parte":"b"},{"t":"text","p":[118,30],"s":"risposta 1","size":14,"c":"muted","parte":"m"},{"t":"text","p":[386,110],"s":"risposta 2","size":14,"c":"muted","parte":"m"}]}
---
$$E=\frac{1-\sin\parte{t}{\vartheta}}2=\sin^2\!\Bigl(45°-\frac{\parte{t}{\vartheta}}2\Bigr)$$

[a] primo : uno dei due stati che possono arrivare
[b] secondo : l'altro
[t] $\vartheta$ : l'angolo fra i due vettori: $90°$ per stati perpendicolari
[m] le due risposte : bracci perpendicolari, ciascuno a $45°-\tfrac\vartheta2$ dal suo stato
:::

**Rispondere «non so».** Chi preferisce tacere invece di sbagliare può usare uno strumento con **tre** risposte: «primo», «secondo», «non so». Le prime due sono sempre vere. Il prezzo è la frequenza della terza.

::: legge Discriminazione senza errore
Con stati ugualmente probabili, la quota più alta di risposte sicure è $1-c$. Il «non so» capita con frequenza $c=\cos\vartheta$.
:::

| $\vartheta$ | errore minimo | risposte sicure |
|---|---|---|
| $20°$ | $32{,}9\%$ | $6{,}0\%$ |
| $45°$ | $14{,}6\%$ | $29{,}3\%$ |
| $60°$ | $6{,}7\%$ | $50\%$ |
| $90°$ | $0$ | $100\%$ |

Uno strumento a tre risposte per un qubit solo sembra impossibile, perché una base del piano ha due vettori. Si aggiunge un qubit ausiliario in $\ket0$, si fa agire una porta su entrambi, e si misura la coppia, che di risposte ne ha quattro.

**Avere più copie.** Se lo stesso stato arriva $n$ volte, lo stato complessivo è un prodotto tensoriale, e il ricoprimento diventa $c^n$: tende a zero, e i due casi diventano perpendicolari a tutti gli effetti. L'errore cala in modo esponenziale. Per questo le proprietà di uno stato si imparano da molte copie, e mai da una sola.

::: approfondimento Applicazione alla distribuzione di chiavi
Nella distribuzione di chiavi segrete chi intercetta un fotone deve capire in quale di quattro stati si trova. Con l'asse a $22{,}5°$ fra le due basi usate indovina il bit $85$ volte su $100$, come in questa lezione. E dopo averlo misurato deve spedirne uno nuovo, che porta i segni del suo asse. Chi riceve se ne accorge dagli errori. La sicurezza poggia su un teorema di geometria; nei sistemi consueti poggia su un calcolo difficile da eseguire.
:::

## Le dimostrazioni {#dimostrazione}

**L'errore al variare dell'asse.** Due stati qualunque stanno in un piano, e scegliendo le fasi si possono disegnare come due vettori reali a distanza $\vartheta$. Sia $x$ l'angolo fra il braccio «primo» e il primo stato, all'esterno. Il primo stato sbaglia con probabilità $\sin^2x$. Il secondo forma con il braccio «primo» l'angolo $\vartheta+x$, e sbaglia con probabilità $\cos^2(\vartheta+x)$. Con casi alla pari

$$E(x)=\tfrac12\bigl(\sin^2x+\cos^2(\vartheta+x)\bigr)=\tfrac12\bigl(1-\sin\vartheta\,\sin(\vartheta+2x)\bigr).$$

Il minimo si ha per $\vartheta+2x=90°$, cioè $x=45°-\tfrac\vartheta2$, e vale $\tfrac{1-\sin\vartheta}2$. $\square$

**Perché uno strumento più complicato non aiuta.** Aggiungere qubit ausiliari e porte significa misurare in uno spazio più grande. I due stati, lì, sono ancora due vettori con lo stesso prodotto interno, perché le porte lo conservano. Le risposte si raggruppano in «primo» e «secondo», cioè in due proiettori $P$ e $I-P$. La probabilità di indovinare è $\tfrac12\bigl(1+\bra{\psi_1}P\ket{\psi_1}-\bra{\psi_2}P\ket{\psi_2}\bigr)$, e per qualunque proiettore quella differenza è al più $\sin\vartheta$. $\square$

**La certezza ha un limite.** Una porta con un ausiliario porta $\ket{\psi_1}$ in $\sqrt s\,\ket{\text{1}}+\sqrt{1-s}\,\ket{\text{0}}$ e $\ket{\psi_2}$ in $\sqrt s\,\ket{\text{2}}+\sqrt{1-s}\,\ket{\text{0}}$, dove $\ket{\text{0}}$ è l'esito «non so». Il prodotto interno deve restare $c$, e qui vale $1-s$. Quindi $s=1-c$. $\square$

## Esempi svolti {#esempi}

::: esempio Tre strategie di discriminazione
Per i due stati a $45°$ del problema, confronta tre comportamenti su $1000$ fotoni: croce allineata, croce migliore, tre risposte.

**Allineata.** $750$ risposte giuste e $250$ sbagliate. Un quarto delle risposte, quelle «secondo», è sicuro.

**Migliore.** $\tfrac{1-\sin45°}2\approx 0{,}146$: $854$ giuste e $146$ sbagliate, senza sapere quali.

**Tre risposte.** $1-\cos45°\approx 0{,}293$: $293$ risposte certe, $707$ «non so», nessun errore.

**La lettura.** Quale conviene dipende da quanto costa un errore e quanto costa un silenzio.
:::

::: esempio Misure individuali e misure collettive
Dello stesso bit arrivano cinque fotoni uguali. Li si può misurare uno per uno, ciascuno con la croce migliore, e votare a maggioranza. Oppure si fa una misura sola sull'insieme. Quanto si sbaglia nei due casi?

**A maggioranza.** Servono almeno tre errori su cinque, ognuno con probabilità $0{,}146$: la somma fa circa $2{,}5\%$.

**Tutti insieme.** $c=\cos^545°\approx 0{,}177$, e $E=\tfrac{1-\sqrt{1-0{,}177^2}}2\approx 0{,}8\%$.

**La lettura.** La misura collettiva sbaglia tre volte meno. Richiede porte fra i cinque fotoni, e interroga il gruppo su una proprietà che nessuno di loro possiede da solo.
:::

::: esempio Stati con probabilità a priori diverse
Con gli stessi stati, il primo arriva l'$80\%$ delle volte. Quanto si sbaglia al minimo? E rispondendo sempre «primo»?

**Il minimo.** $4q_1q_2c^2=4\cdot0{,}8\cdot0{,}2\cdot0{,}5=0{,}32$, quindi $E=\tfrac{1-\sqrt{0{,}68}}2\approx 8{,}8\%$.

**Senza misurare.** $20\%$.

**La lettura.** L'asse migliore si avvicina allo stato più frequente. È la stessa logica con cui un medico tiene conto di quanto è rara una malattia.
:::

```python Cercare l'asse migliore
from math import cos, pi, sin, sqrt

def errore(apre, x, q=0.5):
    # x: angolo fra il braccio «primo» e il primo stato, all'esterno
    return q * sin(x) ** 2 + (1 - q) * cos(apre + x) ** 2

assi = [k * pi / 3600 for k in range(1801)]
print("angolo  asse   errore   formula")
for gradi in (10, 30, 45, 60, 80):
    a = gradi * pi / 180
    x = min(assi, key=lambda x: errore(a, x))
    print(f"{gradi:6} {x * 180 / pi:5.1f} {errore(a, x):8.4f} {(1 - sin(a)) / 2:9.4f}")

print("copie   errore")
for n in (1, 2, 5, 10, 20):
    print(f"{n:5} {(1 - sqrt(1 - cos(pi / 4) ** (2 * n))) / 2:8.4f}")
>>> uscita
angolo  asse   errore   formula
    10  40.0   0.4132    0.4132
    30  30.0   0.2500    0.2500
    45  22.5   0.1464    0.1464
    60  15.0   0.0670    0.0670
    80   5.0   0.0076    0.0076
copie   errore
    1   0.1464
    2   0.0670
    5   0.0079
   10   0.0002
   20   0.0000
```

La ricerca prova $1801$ assi e ritrova la formula. L'asse è sempre a metà fra «allineato» e «a $45°$»: $45°-\tfrac\vartheta2$. Con venti copie l'errore è sotto uno su un milione, e si arrotonda a zero.

## Gli errori tipici {#errori}

::: errore Limite attribuito all'imperfezione del rivelatore
Il limite di Helstrom vale per strumenti perfetti. Un rivelatore reale fa peggio, uno ideale lo raggiunge, e nessuno lo supera. L'incertezza sta negli stati, ed è la stessa per chiunque.
:::

::: errore Misure ripetute sullo stesso fotone
Dopo la prima misura il fotone sta sull'asse scelto, e ogni altra domanda riguarda quell'asse. Per guadagnare informazione servono altre copie preparate da capo.
:::

::: errore Stati diversi creduti distinguibili
Due stati a $1°$ sono diversi, e su miliardi di copie danno frequenze diverse. Con una copia sola la probabilità di indovinare è il $50{,}9\%$. Distinguibili con certezza sono soltanto gli stati perpendicolari.
:::

## Esercizi {#esercizi}

::: esercizio Errore minimo per stati a 30 gradi [base]
Due stati ugualmente probabili formano un angolo di $30°$. Quanto vale l'errore minimo? Quante risposte sicure, al massimo, con lo strumento a tre risposte?
>>> soluzione
**L'errore.** $\tfrac{1-\sin30°}2=\tfrac{1-0{,}5}2=25\%$.
---
**Le risposte sicure.** $1-\cos30°\approx 13{,}4\%$.
:::

::: esercizio Orientazione della misura ottimale [base]
Due stati sono a $0°$ e a $60°$. A quali angoli vanno messi i due bracci della misura migliore? Con quale probabilità ciascuno stato dà la risposta giusta?
>>> soluzione
**I bracci.** Ognuno a $45°-30°=15°$ dal suo stato, all'esterno: $-15°$ e $75°$, che sono perpendicolari.
---
**La probabilità.** $\cos^215°\approx 93{,}3\%$ per entrambi.
:::

::: esercizio Angolo minimo per un errore assegnato [medio]
Vuoi scrivere un bit in un fotone in modo che chi legge sbagli meno di una volta su cento, con due casi alla pari. Quanto deve essere grande almeno l'angolo? Perché allora non usare sempre $90°$?
>>> soluzione
**L'angolo.** $\tfrac{1-\sin\vartheta}2<0{,}01$ dà $\sin\vartheta>0{,}98$, cioè $\vartheta>78{,}5°$.
---
**Perché no.** A $90°$ legge senza errori anche chi intercetta, e può rispedire una copia perfetta. Due stati vicini rendono difficile la vita a chi legge e a chi spia.
:::

::: esercizio Numero di copie per un errore assegnato [medio]
Due stati formano un angolo di $20°$. Quante copie servono, misurate insieme, perché l'errore scenda sotto l'$1\%$?
>>> soluzione
**La condizione.** $\sqrt{1-c^{2n}}>0{,}98$, cioè $c^{2n}<1-0{,}9604=0{,}0396$, con $c=\cos20°\approx0{,}9397$.
---
**Il numero.** $n>\tfrac{\ln0{,}0396}{2\ln0{,}9397}\approx 26$.
---
**Il confronto.** Con una copia l'errore era il $32{,}9\%$.
:::

::: esercizio Limite di Helstrom con probabilità generiche [avanzato]
Con probabilità $q_1$ e $q_2$ l'errore è $E(x)=q_1\sin^2x+q_2\cos^2(\vartheta+x)$. Riscrivilo con gli angoli doppi e trova il minimo. Controlla che per $q_1=1$ sia zero. Quanto vale $x$ quando $q_1$ è molto maggiore di $q_2$?
>>> soluzione
**Angoli doppi.** $E=\tfrac12\bigl(1-[q_1\cos2x-q_2\cos(2x+2\vartheta)]\bigr)$.
---
**Il minimo.** La parentesi quadra è una sola oscillazione in $2x$, di ampiezza $\sqrt{q_1^2+q_2^2-2q_1q_2\cos2\vartheta}$. Con $q_1+q_2=1$ e $\cos2\vartheta=2c^2-1$ diventa $\sqrt{1-4q_1q_2c^2}$: è il limite di Helstrom.
---
**I casi estremi.** Con $q_1=1$ e $q_2=0$ si ha $E=0$. Se $q_1$ è molto maggiore il massimo di $\cos2x$ domina, e $x$ va a zero: il braccio si allinea con lo stato frequente.
:::

## Hai capito? {#domande}

::: domanda Impossibilità di una discriminazione certa
Un collega dice di avere uno strumento che distingue $\ket0$ da $\ket+$ senza errori e senza «non so», su un solo qubit. Che cosa pensi?
(x) Che è impossibile, perché i due stati hanno prodotto interno diverso da zero. | Solo stati perpendicolari danno risposte sempre diverse.
( ) Che è costoso. | Nessuna spesa supera un vincolo geometrico.
( ) Che funziona solo a bassa temperatura. | Il limite vale per strumenti ideali.
:::

::: domanda Invarianza dell'angolo sotto porte unitarie
Prima di misurare si applica ai due stati la stessa porta unitaria, scelta bene. L'errore minimo può scendere?
( ) Sì, ma solo con una porta su più qubit. | Anche con un ausiliario il prodotto interno resta uguale.
(x) No: la porta gira i due stati insieme. | Conviene per comodità, perché si può scegliere quale asse misurare.
( ) Sì, se la porta li allontana. | Una porta conserva i prodotti interni, quindi gli angoli.
:::

::: domanda Discriminazione senza ambiguità
Con due stati a $60°$, su $1000$ fotoni lo strumento a tre risposte dà $500$ «non so». Le altre $500$ risposte come sono?
( ) Giuste a metà. | Chi tira a caso avrebbe questa quota.
( ) Giuste al $93\%$. | È la quota della misura migliore a due risposte.
(x) Tutte giuste. | È lo scopo dello strumento: tace in ogni caso dubbio.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Due stati si distinguono con certezza soltanto se sono perpendicolari.
- Con casi alla pari l'errore minimo è $\tfrac{1-\sin\vartheta}2$, e si ottiene mettendo la croce a cavallo dei due stati.
- Accettando il «non so», si hanno risposte sempre vere con frequenza $1-\cos\vartheta$.
- Più copie rendono gli stati quasi perpendicolari: il ricoprimento diventa $c^n$.
- Nessuna porta, e nessun rivelatore, può allontanare due stati fra loro.
:::

**Prima di questa lezione**: [La regola di Born](unit:misura-e-regola-di-born-2); [Alberi, tabelle, rapporti di verosimiglianza](unit:probabilita-e-teorema-di-bayes-3).

**Dopo questa lezione**: [Teorema di non clonazione](unit:misura-e-regola-di-born-4); [Scelta della soglia e curva ROC](unit:classificazione-3).

**Per approfondire**: C. W. Helstrom, *Quantum Detection and Estimation Theory*, 1976; S. M. Barnett, S. Croke, «Quantum state discrimination», 2009; M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, sezione 2.2.

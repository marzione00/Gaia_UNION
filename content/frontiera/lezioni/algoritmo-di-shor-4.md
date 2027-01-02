---
unit: algoritmo-di-shor-4
titolo: Stima delle risorse per RSA
sottotitolo: Dal circuito sulla carta alla macchina che servirebbe, e che cosa si fa nel frattempo
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Dimostrazioni sperimentali e loro limiti
L'algoritmo di Shor è del 1994. Nel 2001 una macchina ha scomposto $15$, nel 2012 un'altra ha scomposto $21$, con circuiti accorciati apposta per quei numeri. Le chiavi RSA in uso hanno $2048$ bit, cioè $617$ cifre. C'è da preoccuparsi?
:::

Il numero scomposto è una pessima misura del progresso. Un circuito per $15$ con qubit imperfetti si può fare con poche porte; uno per $2048$ bit richiede miliardi di porte **senza errori**, e quindi una macchina di tipo diverso, che corregge i propri guasti mentre calcola. Fra le due manca una scala da salire un gradino alla volta. Senza la correzione degli errori ci si ferma poco oltre $21$; quando funzionerà bene, i numeri grandi arriveranno in fretta.

La domanda utile è un'altra: quanto deve essere grande quella macchina? E quanto tempo richiede cambiare le serrature?

## L'idea in parole {#idea}

::: idea Il ponte e il fiume
Per attraversare un fiume largo servono campate, piloni, cemento. Con metà del cemento si ottiene un moncone sull'acqua, e nessuno attraversa. Il giorno in cui il ponte è finito passano tutti, e chi abita sull'altra riva dovrebbe averci pensato prima.
:::

La costruzione di una macchina che rompe chiavi si misura quindi in qubit corretti, porte eseguite e ore di funzionamento. Il numero più grande già scomposto non dice nulla, come la lunghezza del moncone.

L'analogia ha due limiti.

- Un ponte in costruzione si vede. Una macchina potrebbe essere finita senza che nessuno lo annunci.
- Chi attraversa domani non cambia il passato. Un messaggio registrato oggi, invece, si potrà leggere quando la macchina esisterà.

## L'esperimento guidato {#esperimento}

Il laboratorio confronta il lavoro necessario per una chiave RSA con il miglior metodo ordinario e con l'algoritmo di Shor. Le durate quantistiche contano porte Toffoli eseguite una dopo l'altra su qubit già corretti.

::: previsione Effetto del raddoppio della chiave
Un amministratore propone di difendersi passando da chiavi di $2048$ bit a chiavi di $4096$. Di quanto si allunga il lavoro di chi usa l'algoritmo di Shor?
( ) Di miliardi di volte.
( ) Di $2048$ volte.
(x) Di otto volte circa.
( ) Per nulla.
>>> esito
Le porte crescono come il cubo dei bit: $2^3=8$. Contro i metodi ordinari la stessa mossa vale un fattore di quasi mille miliardi. Allungare le chiavi RSA, davanti a una macchina quantistica, compra qualche giorno.
:::

::: laboratorio periodo
{"vista":"chiave","bit":2048,"ritmo":5}
---
Con quale velocità in porte Toffoli una chiave da $2048$ bit richiede un giorno? E un anno? Poi porta la chiave a $8192$ bit: quanto crescono qubit, porte e durata? Confronta con la crescita del metodo ordinario.
:::

La curva ordinaria è una stima grossolana, ricavata dalla crescita del metodo e da un caso noto: $2700$ anni di processore per una chiave di $829$ bit, scomposta nel 2020.

## Il formalismo {#formalismo}

Craig Gidney e Martin Ekerå hanno contato nel 2019 le risorse per un numero di $b$ bit, con un circuito ottimizzato. Le formule contano qubit **logici**, cioè già corretti, e porte Toffoli.

::: legge Risorse per una chiave RSA
Per $b$ bit bastano circa $3b$ qubit logici e circa $0{,}3\,b^3$ porte Toffoli. Il miglior metodo ordinario, il crivello del campo numerico, richiede un lavoro proporzionale a $\exp\bigl(1{,}92\,(\ln n)^{1/3}(\ln\ln n)^{2/3}\bigr)$.
:::

::: lettura Due crescite diverse
{"w":460,"h":232,"items":[{"t":"line","p":[52.0,178.0,447.6,178.0],"c":"muted","w":1.4},{"t":"line","p":[52.0,178.0,52.0,29.8],"c":"muted","w":1.4},{"t":"poly","pts":[[103.5,163.8],[109.1,160.1],[114.7,156.7],[120.3,153.4],[125.8,150.3],[131.4,147.4],[137.0,144.5],[142.6,141.8],[148.2,139.1],[153.8,136.6],[159.3,134.1],[164.9,131.7],[170.5,129.4],[176.1,127.1],[181.7,125.0],[187.2,122.8],[192.8,120.7],[198.4,118.7],[204.0,116.7],[209.6,114.8],[215.1,112.9],[220.7,111.0],[226.3,109.2],[231.9,107.4],[237.5,105.6],[243.1,103.9],[248.6,102.2],[254.2,100.5],[259.8,98.9],[265.4,97.2],[271.0,95.7],[276.5,94.1],[282.1,92.5],[287.7,91.0],[293.3,89.5],[298.9,88.0],[304.4,86.6],[310.0,85.2],[315.6,83.7],[321.2,82.3],[326.8,80.9],[332.4,79.6],[337.9,78.2],[343.5,76.9],[349.1,75.6],[354.7,74.3],[360.3,73.0],[365.8,71.7],[371.4,70.4],[377.0,69.2],[382.6,68.0],[388.2,66.7],[393.7,65.5],[399.3,64.3],[404.9,63.1],[410.5,62.0],[416.1,60.8],[421.7,59.6],[427.2,58.5],[432.8,57.4],[438.4,56.2]],"c":"force2","w":3.2,"parte":"o"},{"t":"poly","pts":[[116.4,172.1],[121.8,171.7],[127.1,171.3],[132.5,171.0],[137.9,170.6],[143.2,170.3],[148.6,170.0],[154.0,169.8],[159.3,169.5],[164.7,169.3],[170.1,169.0],[175.4,168.8],[180.8,168.6],[186.2,168.4],[191.5,168.2],[196.9,168.0],[202.3,167.8],[207.6,167.6],[213.0,167.4],[218.4,167.3],[223.7,167.1],[229.1,167.0],[234.5,166.8],[239.8,166.7],[245.2,166.5],[250.6,166.4],[255.9,166.2],[261.3,166.1],[266.7,166.0],[272.0,165.9],[277.4,165.7],[282.8,165.6],[288.1,165.5],[293.5,165.4],[298.9,165.3],[304.2,165.2],[309.6,165.1],[315.0,164.9],[320.3,164.8],[325.7,164.7],[331.1,164.6],[336.4,164.6],[341.8,164.5],[347.2,164.4],[352.5,164.3],[357.9,164.2],[363.3,164.1],[368.6,164.0],[374.0,163.9],[379.4,163.8],[384.7,163.8],[390.1,163.7],[395.5,163.6],[400.8,163.5],[406.2,163.4],[411.6,163.4],[416.9,163.3],[422.3,163.2],[427.7,163.1],[433.0,163.1],[438.4,163.0]],"c":"force","w":3.2,"parte":"q"},{"t":"text","p":[232.3,57.1],"s":"metodo ordinario","size":15,"c":"force2","a":"end","parte":"o"},{"t":"text","p":[438.4,146.0],"s":"periodo quantistico","size":15,"c":"force","a":"end","parte":"q"},{"t":"line","p":[240.4,178.0,240.4,37.6],"c":"accent","w":1.6,"dash":true,"parte":"c"},{"t":"text","p":[240.4,200],"s":"2048","size":14.5,"c":"accent","parte":"c"},{"t":"text","p":[146.2,200],"s":"1024","size":13.5,"c":"muted"},{"t":"text","p":[428.8,200],"s":"4096","size":13.5,"c":"muted"},{"t":"text","p":[16,18],"s":"anni di lavoro","size":14,"c":"muted","a":"start"},{"t":"text","p":[245.2,222],"s":"bit della chiave","size":14,"c":"muted"}]}
---
$$\parte{o}{e^{1{,}92\,(\ln n)^{1/3}(\ln\ln n)^{2/3}}}\qquad\text{contro}\qquad\parte{q}{0{,}3\,b^3}$$

[o] ordinario : da $2048$ a $4096$ bit cresce di quasi mille miliardi di volte
[q] quantistico : da $2048$ a $4096$ bit cresce di otto volte
[c] $2048$ : la lunghezza più comune oggi
:::

**Dai qubit logici a quelli veri.** Un calcolo con $2{,}6$ miliardi di porte su seimila qubit va a buon fine soltanto se ogni passo di ogni qubit sbaglia meno di una volta su diecimila miliardi. I qubit reali sbagliano una volta su mille. La correzione colma la distanza facendo lavorare molti qubit reali per ciascuno logico, e i numeri che si leggono sui giornali sono quelli:

| Stima | Bersaglio | Qubit logici | Porte Toffoli | Qubit reali | Durata |
|---|---|---|---|---|---|
| Gidney, Ekerå, 2019 | RSA $2048$ | $6200$ | $2{,}6\cdot10^9$ | $20$ milioni | $8$ ore |
| Gidney, 2025 | RSA $2048$ | $1400$ | $6{,}5\cdot10^9$ | meno di un milione | meno di una settimana |
| Babbush e altri, 2026 | curva ellittica $256$ | $1200$ | $9\cdot10^7$ | meno di mezzo milione | minuti |

Sono stime su macchine che non esistono, con ipotesi precise sulla qualità dei qubit. In sei anni il numero di qubit reali per RSA è sceso di venti volte, senza che nessuno costruisse nulla: sono migliorati gli algoritmi e i codici. Chi legge questa tabella fra qualche tempo cerchi una riga più recente.

**Il logaritmo discreto.** Le firme digitali e gli scambi di chiavi usano spesso un altro problema: dati $g$ e $y=g^x$, trovare $x$. Anche questo è un periodo. La funzione $f(s,t)=g^sy^{-t}$ resta uguale quando si aggiunge $x$ a $s$ e $1$ a $t$: il passo è una coppia di numeri, e due registri trasformati lo rivelano. Sulle **curve ellittiche** le chiavi sono più corte, $256$ bit, e proprio per questo cadono con una macchina più piccola di quella che serve per RSA.

::: legge Condizione temporale per la migrazione
Se i dati devono restare segreti per $s$ anni, cambiare i sistemi richiede $m$ anni, e la macchina arriva fra $q$ anni, allora con $s+m>q$ è già tardi: una parte dei messaggi registrati oggi verrà letta quando è ancora importante.
:::

::: approfondimento Crittografia post-quantum
I cifrari a chiave segreta reggono, perché contro di loro resta soltanto [la ricerca](unit:algoritmo-di-grover-4). Quelli a chiave pubblica vanno sostituiti con problemi in cui nessuno ha trovato un periodo nascosto, come certi [reticoli di punti](unit:crittografia-su-reticoli-1) in molte dimensioni. Nell'agosto del 2024 il NIST ha pubblicato i primi tre standard, uno per scambiare chiavi e due per firmare. Il 30 dicembre del 2026 ha anticipato il calendario: le curve ellittiche più comuni vietate nei suoi standard dopo il 2027, RSA sconsigliato dopo il 2028, ogni sistema vulnerabile da abbandonare entro il 2032. Una [lezione più avanti](unit:standard-e-migrazione-post-quantum-1) spiega come si fanno questi conti. I nuovi sistemi girano sui calcolatori di oggi, senza nessuna macchina quantistica.
:::

## Le dimostrazioni {#dimostrazione}

**Da dove viene il cubo.** Un esponente di $2b$ bit comanda $2b$ [moltiplicazioni modulari](unit:algoritmo-di-shor-2). Ogni moltiplicazione, fatta come a scuola, somma $b$ volte un numero di $b$ bit. Una somma reversibile costa circa $b$ Toffoli per il calcolo dei riporti. In tutto $2b\cdot b\cdot b$, a meno di un fattore costante, che le ottimizzazioni riducono: esponenti più corti, più bit elaborati insieme leggendo da tabelle, riporti approssimati. Arrivano a $0{,}3\,b^3$. $\square$

**Il periodo del logaritmo.** Sia $y=g^x$, e $f(s,t)=g^sy^{-t}=g^{s-xt}$. Allora $f(s+x,t+1)=g^{s+x-xt-x}=f(s,t)$. Viceversa $f(s,t)=f(s',t')$ richiede che $s-xt$ e $s'-xt'$ siano uguali modulo il periodo $r$ di $g$. Le coppie con lo stesso valore formano quindi un reticolo di passo $(x,1)$, più i multipli di $r$ in ogni direzione. Trasformando entrambi i registri si leggono coppie $(k,l)$ legate da $kx+l\equiv0\pmod r$: da una sola, se $k$ è invertibile, si ricava $x\equiv-l\,k^{-1}$. $\square$

## Esempi svolti {#esempi}

::: esempio Risorse per una chiave di $2048$ bit
Con le formule del 2019, quanti qubit logici e quante Toffoli? Quanto dura a centomila Toffoli al secondo?

**I qubit.** $3\cdot2048=6144$, circa $6200$ con le correzioni piccole.

**Le porte.** $0{,}3\cdot2048^3\approx2{,}6\cdot10^9$.

**La durata.** $2{,}6\cdot10^4$ secondi, poco più di sette ore. Centomila al secondo è la velocità che si immagina per macchine a superconduttori; con ioni o atomi sarebbero centinaia di volte più lente, e le ore diventerebbero mesi.
:::

::: esempio Riservatezza a lungo termine
Un ospedale tiene cartelle che devono restare riservate per $30$ anni, e impiega $8$ anni a cambiare i sistemi. Quando dovrebbe cominciare, se la macchina arrivasse fra $20$ anni?

**Il conto.** $s+m=38$, più grande di $20$: con quella previsione avrebbe dovuto cominciare $18$ anni fa.

**Che cosa si salva.** Tutto ciò che viene trasmesso dopo il cambio. I dati già intercettati restano esposti, e nessun aggiornamento può richiamarli.

**La lettura.** La data della macchina è incerta. La durata del segreto e quella del cambio si conoscono, e bastano a decidere.
:::

::: esempio Logaritmo discreto modulo $23$
Modulo $23$, con $g=5$ di periodo $22$, è $y=8$. La macchina dà la coppia $k=3$, $l=4$. Quanto vale $x$?

**L'equazione.** $3x+4\equiv0\pmod{22}$, cioè $3x\equiv18$.

**L'inverso.** $3\cdot15=45\equiv1$: $x\equiv15\cdot18=270\equiv6$.

**Il controllo.** $5^6=15\,625=679\cdot23+8$. Giusto.
:::

```python Risorse per una chiave, e quando muoversi
from math import exp, log, log2

def quantistico(b):
    """Qubit logici e porte Toffoli secondo Gidney ed Ekerå, 2019."""
    return 3 * b + 0.002 * b * log2(b), 0.3 * b**3 + 0.0005 * b**3 * log2(b)

def ordinario(b):
    """Anni di processore, in proporzione ai 2700 spesi per 829 bit."""
    def L(b):
        x = b * log(2)
        return (64 / 9 * x) ** (1 / 3) * log(x) ** (2 / 3)
    return 2700 * exp(L(b) - L(829))

print("  bit    qubit   Toffoli     ore   anni ordinari")
for b in (1024, 2048, 3072, 4096):
    q, t = quantistico(b)
    print(f"{b:6} {q:8.0f}  {t:8.2g}  {t / 1e5 / 3600:6.1f}   {ordinario(b):.1g}")

_, t = quantistico(2048)
for nome, ritmo in (("superconduttori", 1e5), ("ioni o atomi", 1e3)):
    print(f"{nome:16} {ritmo:8.0f} Toffoli al secondo: {t / ritmo / 86400:6.1f} giorni")

for segreto, cambio, macchina in ((30, 8, 20), (1, 5, 10), (10, 5, 15)):
    margine = macchina - segreto - cambio
    print(f"segreto {segreto:2} + cambio {cambio} contro {macchina}: margine {margine:+} anni")
>>> uscita
  bit    qubit   Toffoli     ore   anni ordinari
  1024     3092   3.3e+08     0.9   5e+05
  2048     6189   2.6e+09     7.3   6e+14
  3072     9287   8.9e+09    24.6   2e+21
  4096    12386   2.1e+10    58.4   5e+26
superconduttori    100000 Toffoli al secondo:    0.3 giorni
ioni o atomi         1000 Toffoli al secondo:   30.4 giorni
segreto 30 + cambio 8 contro 20: margine -18 anni
segreto  1 + cambio 5 contro 10: margine +4 anni
segreto 10 + cambio 5 contro 15: margine +0 anni
```

Le due velocità nella tabella sono ordini di grandezza plausibili, e cambiano la durata da ore a mesi. Le due colonne delle risorse restano le stesse per qualunque tecnologia.

## Gli errori tipici {#errori}

::: errore Progresso misurato dal numero scomposto
Le dimostrazioni su $15$ e $21$ usavano circuiti semplificati, spesso conoscendo già il periodo. Con quel trucco si può «scomporre» qualunque numero, anche di migliaia di cifre. Contano i qubit corretti e le porte affidabili.
:::

::: errore Confusione fra qubit fisici e logici
Una macchina con seimila qubit reali è lontanissima dal rompere una chiave. Ne servono centinaia o migliaia per ogni qubit logico, e devono sbagliare meno di una certa soglia.
:::

::: errore Rinvio della migrazione
I messaggi si possono registrare oggi e leggere domani. Per i segreti di lunga durata la data che conta è quella dell'intercettazione.
:::

## Esercizi {#esercizi}

::: esercizio Risorse per $3072$ e $4096$ bit [base]
Con le formule approssimate, quante Toffoli servono per $3072$ bit? Quante volte più che per $2048$?
>>> soluzione
**Le porte.** $0{,}3\cdot3072^3\approx8{,}7\cdot10^9$.
---
**Il rapporto.** $1{,}5^3=3{,}375$. I qubit logici crescono di metà: $9216$.
:::

::: esercizio Durata e velocità delle porte di Toffoli [base]
La stima del 2025 usa $6{,}5\cdot10^9$ Toffoli. A quante al secondo corrisponde una durata di cinque giorni?
>>> soluzione
**I secondi.** $5\cdot86\,400=432\,000$.
---
**Il ritmo.** $\tfrac{6{,}5\cdot10^9}{432\,000}\approx15\,000$ al secondo. Meno qubit, più porte, più tempo: è uno scambio voluto.
:::

::: esercizio Tasso di errore logico richiesto [medio]
Un calcolo usa $1400$ qubit logici per $6{,}5\cdot10^9$ passi. Quanto deve valere al più l'errore di un qubit logico per passo, perché la probabilità di arrivare in fondo senza guasti sia almeno $\tfrac12$?
>>> soluzione
**Le occasioni di errore.** $1400\cdot6{,}5\cdot10^9=9{,}1\cdot10^{12}$.
---
**La condizione.** $(1-p)^{9{,}1\cdot10^{12}}\ge\tfrac12$ dà $p\le\tfrac{\ln2}{9{,}1\cdot10^{12}}\approx7{,}6\cdot10^{-14}$.
---
**La distanza.** I qubit reali migliori sbagliano intorno a $10^{-3}$: la correzione deve guadagnare dieci ordini di grandezza.
:::

::: esercizio Margine temporale per la migrazione [medio]
Un'azienda firma aggiornamenti per automobili che circolano $15$ anni, e impiega $4$ anni a cambiare il sistema di firma. Che cosa succede se la macchina arriva fra $12$ anni? Il rischio è lo stesso di chi protegge un segreto?
>>> soluzione
**Il conto.** $15+4=19>12$: le automobili vendute fra $4$ anni e prima incontrerebbero la macchina mentre circolano ancora.
---
**La differenza.** Una firma non si può «registrare e leggere dopo». Il pericolo comincia quando qualcuno può falsificare aggiornamenti nuovi, e si ferma cambiando la chiave nelle automobili.
---
**La domanda giusta.** È possibile aggiornare le automobili già vendute? Se la chiave è scritta in un componente fisso, il conto è lo stesso dei segreti.
:::

::: esercizio Periodo bidimensionale del logaritmo discreto [avanzato]
Modulo $11$, $g=2$ ha periodo $10$, e $y=9$. Trova $x$ con $f(s,t)=2^s9^{-t}$ cercando due coppie con lo stesso valore. Perché una macchina ordinaria non può farlo con numeri grandi?
>>> soluzione
**I valori.** $9^{-1}\equiv5$, perché $9\cdot5=45\equiv1$. $f(0,0)=1$, e $f(s,1)=2^s\cdot5$: serve $2^s\equiv9$.
---
**La ricerca.** $2,4,8,5,10,9$: $s=6$. Quindi $f(6,1)=f(0,0)$, il passo è $(6,1)$ e $x=6$.
---
**I numeri grandi.** Trovare due coppie con lo stesso valore, senza altri indizi, richiede circa $\sqrt r$ tentativi, come nel [problema di Simon](unit:deutsch-jozsa-e-bernstein-vazirani-4). Per una curva di $256$ bit sono $2^{128}$. $\square$
:::

## Hai capito? {#domande}

::: domanda Indicatori di progresso
Quale notizia avvicinerebbe di più il giorno in cui una chiave RSA può essere rotta?
( ) Una macchina con diecimila qubit reali senza correzione. | Dopo poche migliaia di porte il risultato è rumore.
( ) Un esperimento che scompone un numero di cento cifre con un circuito semplificato. | Con il periodo già noto si può fare con pochi qubit.
(x) Cento qubit logici che lavorano a lungo con errori rarissimi. | Dimostrerebbe che la correzione funziona, ed è la parte che manca.
:::

::: domanda Priorità di sostituzione
Quale di questi sistemi va sostituito per primo pensando a una macchina quantistica?
( ) Un sistema di password lunghe. | Anche lì resta soltanto la ricerca.
(x) Uno scambio di chiavi su curva ellittica che protegge segreti di lunga durata. | Il logaritmo discreto cade con Shor, e il traffico si può registrare oggi.
( ) Un cifrario a chiave segreta di $256$ bit. | La ricerca di Grover lo lascia al sicuro.
:::

::: domanda Curve ellittiche e RSA a confronto
Una chiave su curva ellittica da $256$ bit e una RSA da $3072$ sono considerate equivalenti contro le macchine ordinarie. E contro una macchina quantistica?
( ) Sono equivalenti anche lì. | L'equivalenza vale per i metodi ordinari, che crescono in modo diverso.
( ) RSA cade prima, perché è più antico. | L'età del sistema è indifferente.
(x) La curva ellittica cade prima. | Il lavoro cresce con la lunghezza della chiave, che è dodici volte più corta.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per una chiave di $b$ bit servono circa $3b$ qubit logici e $0{,}3\,b^3$ Toffoli, e le stime continuano a scendere.
- Allungare le chiavi RSA rallenta la macchina quantistica di poco.
- Anche il logaritmo discreto è un periodo: le curve ellittiche cadono con una macchina più piccola.
- Conta la somma fra durata del segreto e durata del cambio; gli standard nuovi esistono dal 2024.
:::

**Prima di questa lezione**: [Frazioni continue ed estrazione del periodo](unit:algoritmo-di-shor-3); [Teorema di Gottesman-Knill e costo della porta T](unit:universalita-e-compilazione-4).

**Dopo questa lezione**: [La classe BQP](unit:spazio-casualita-e-bqp-4), per il posto della fattorizzazione nella mappa delle classi; [Codici di superficie](unit:correzione-degli-errori-4), per la macchina che corregge i propri guasti; [Reticoli e basi](unit:crittografia-su-reticoli-1), per le serrature che prendono il posto di RSA.

**Per approfondire**: C. Gidney, M. Ekerå, «How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits», 2021; C. Gidney, «How to factor 2048 bit RSA integers with less than a million noisy qubits», 2025; R. Babbush e altri, «Securing elliptic curve cryptocurrencies against quantum vulnerabilities», 2026; J. A. Smolin, G. Smith, A. Vargo, «Oversimplifying quantum factoring», 2013; NIST, *Transition to Post-Quantum Cryptography Standards*, IR 8547, 2026.

---
unit: distribuzione-di-chiavi-bb84-4
titolo: Impulsi deboli, perdite e stati esca
sottotitolo: La distribuzione di chiavi con i laser e le fibre che esistono, e i limiti che ne seguono
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Impulsi con più di un fotone
Il [protocollo BB84](unit:distribuzione-di-chiavi-bb84-1) chiede un fotone alla volta. Le sorgenti commerciali usano un laser attenuato fino a mezzo fotone per impulso, in media. In media, appunto: molti impulsi sono vuoti, alcuni portano un fotone, qualcuno ne porta due, **uguali**. Eva può tenersene uno e lasciare passare l'altro. Aspetta la telefonata, misura il suo nella base giusta, senza lasciare un solo errore. La sicurezza dimostrata nelle lezioni precedenti è svanita?
:::

Fra il $2000$ e il $2003$ si pensò che il danno fosse quasi irreparabile: le distanze sicure si riducevano a poche decine di chilometri. Il rimedio arrivò nel giro di due anni, e costò una riga di programma.

## L'idea in parole {#idea}

::: idea Il corriere dei gioielli
Un gioielliere spedisce pacchi sigillati. Molti contengono una gemma, qualcuno ne contiene due. Il corriere pesa i pacchi, ruba una gemma da quelli doppi, butta via i semplici e dà la colpa alle strade. Il gioielliere vede arrivare una quota plausibile di pacchi, tutti con una gemma dentro.
:::

Allora il gioielliere mescola alle spedizioni normali alcune spedizioni **esca**, in cui i pacchi doppi sono rarissimi. Il corriere distingue un pacco doppio da uno semplice, e ignora da quale spedizione provenga. Se la colpa fosse delle strade, normali ed esche si perderebbero nella stessa misura. Se ruba, le esche arrivano molto meno.

L'analogia ha due limiti.

- Il gioielliere sa quante gemme mette in ogni pacco. Ada regola soltanto l'intensità media del laser, e il numero di fotoni di ciascun impulso le resta ignoto.
- Una gemma rubata si può fotografare. Un fotone trattenuto va conservato intatto fino alla telefonata, in una memoria quantistica: una difficoltà per Eva, che la prudenza suppone risolta.

## L'esperimento guidato {#esperimento}

Il laboratorio calcola la resa di una linea realistica: fibra da $0{,}2$ decibel per chilometro, rivelatori che colgono un fotone su cinque e ogni tanto scattano al buio. La curva azzurra usa gli stati esca, la gialla no. La grigia è il massimo consentito a qualunque collegamento diretto.

::: previsione Impulsi doppi
Un laser attenuato emette in media mezzo fotone per impulso. Fra gli impulsi **non vuoti**, quanti contengono più di un fotone?
( ) Nessuno: la media è minore di uno.
( ) Circa uno su cinquanta.
(x) Circa uno su quattro.
( ) Circa la metà.
>>> esito
Il $23\%$. I fotoni di un laser escono indipendenti, e il loro numero segue la [legge di Poisson](unit:variabili-discrete-2): vuoti il $61\%$ degli impulsi, con un fotone il $30\%$, con due o più il $9\%$.
:::

::: laboratorio chiavi
{"vista":"fibra","km":50,"scelte":[{"nome":"a diodo, a temperatura ambiente","buio":0.000001},{"nome":"superconduttori","buio":0.0000000001}]}
---
A $50$ chilometri leggi di quante volte gli stati esca migliorano la resa. Poi allontanati: a quale distanza la curva gialla muore, e a quale l'azzurra? Cambia i rivelatori: quale delle due curve ci guadagna di più? Quanto tempo serve per una chiave di $256$ cifre a $300$ chilometri?
:::

Con rivelatori comuni la gialla si ferma vicino a $88$ chilometri, l'azzurra a $207$. I rivelatori superconduttori, quasi muti al buio, portano la seconda oltre i $400$.

## Il formalismo {#formalismo}

::: definizione Impulso debole
Un impulso laser attenuato di **intensità** $\mu$ contiene $n$ fotoni con probabilità

$$P_n=e^{-\mu}\frac{\mu^n}{n!}.$$

La **resa** $Y_n$ è la probabilità che Bruno riveli qualcosa quando l'impulso contiene $n$ fotoni.
:::

Su una linea onesta con trasmissione $\eta$, comprensiva dei rivelatori, $Y_n=1-(1-\eta)^n$. Se in mezzo c'è Eva le $Y_n$ le decide lei, perché sa contare i fotoni senza toccarne la polarizzazione.

::: legge Attacco per separazione dei fotoni
Da ogni impulso con due o più fotoni Eva trattiene una copia, e dopo la telefonata ne legge la cifra senza errori. Ogni posizione nata da un impulso multiplo è interamente nota a Eva.
:::

Soltanto gli impulsi da un fotone producono segreto. Ada e Bruno devono sapere **quanti** dei segnali rivelati vengono da loro. Senza altre informazioni suppongono il peggio: tutti gli impulsi multipli sono arrivati, e le perdite hanno colpito solo i singoli. Per restare al sicuro devono abbassare $\mu$ fin quasi a $\eta$, e la resa cala come $\eta^2$.

::: metodo Stati esca
1. Per ogni impulso Ada sceglie a sorte l'intensità: segnale $\mu$, esca più debole $\nu$, oppure nessuna luce.
2. A trasmissione finita annuncia quali impulsi erano esche.
3. Bruno dice quale quota $Q_\mu$, $Q_\nu$, $Y_0$ ha rivelato in ciascun gruppo.
4. Dalle tre quote si ricava un limite inferiore a $Y_1$, la resa dei fotoni soli.
:::

Eva vede un impulso con due fotoni e ignora se appartenga al segnale o a un'esca: deve trattarli allo stesso modo. Le $Y_n$ sono dunque comuni ai gruppi, e cambiano soltanto i pesi $P_n$.

::: legge Resa dei fotoni soli
Con intensità $\mu>\nu$ e resa a vuoto $Y_0$ trascurabile,

$$Y_1\ge\frac{\mu}{\mu\nu-\nu^2}\Bigl(Q_\nu e^\nu-Q_\mu e^\mu\,\frac{\nu^2}{\mu^2}\Bigr).$$

La resa in cifre segrete per impulso è

$$r=\tfrac12\Bigl\{P_1Y_1\bigl[1-h(e_1)\bigr]-f\,Q_\mu\,h(E_\mu)\Bigr\},$$

con $E_\mu$ il tasso di errore osservato, $e_1$ quello dei fotoni soli, $f$ il costo della [correzione](unit:distribuzione-di-chiavi-bb84-3) rispetto al minimo.
:::

Ora $\mu$ può restare vicina a $0{,}5$ a ogni distanza, e la resa cala come $\eta$ invece che come $\eta^2$.

::: lettura Tre rese a confronto
{"w":432,"h":222,"items":[{"t":"line","p":[58,20,58,191],"c":"muted","w":1.4},{"t":"line","p":[58,191,400,191],"c":"muted","w":1.4},{"t":"poly","pts":[[80.7,22.6],[92.0,27.2],[103.3,31.5],[114.7,35.5],[126.0,39.5],[137.3,43.4],[148.7,47.3],[160.0,51.1],[171.3,54.9],[182.7,58.7],[194.0,62.6],[205.3,66.4],[216.7,70.2],[228.0,74.0],[239.3,77.8],[250.7,81.6],[262.0,85.4],[273.3,89.2],[284.7,93.0],[296.0,96.8],[307.3,100.6],[318.7,104.4],[330.0,108.2],[341.3,112.0],[352.7,115.8],[364.0,119.6],[375.3,123.4],[386.7,127.2],[398.0,131.0]],"c":"muted","w":2.2,"parte":"m"},{"t":"poly","pts":[[58.0,50.1],[114.7,69.2],[171.3,88.3],[228.0,108.0],[262.0,122.0],[284.7,137.4],[292.6,156.8]],"c":"force","w":3,"parte":"e"},{"t":"poly","pts":[[58.0,60.3],[80.7,75.7],[103.3,91.4],[126.0,108.0],[143.0,122.6],[153.2,139.7],[156.6,156.8]],"c":"accent","w":3,"parte":"s"},{"t":"text","p":[58.0,210],"s":"0","size":14,"c":"muted"},{"t":"text","p":[171.3,210],"s":"100 km","size":14,"c":"muted"},{"t":"text","p":[284.7,210],"s":"200 km","size":14,"c":"muted"},{"t":"text","p":[398.0,210],"s":"300 km","size":14,"c":"muted"},{"t":"text","p":[50,25],"s":"1","size":14,"c":"muted","a":"end"},{"t":"text","p":[50,82],"s":"10⁻³","size":14,"c":"muted","a":"end"},{"t":"text","p":[50,139],"s":"10⁻⁶","size":14,"c":"muted","a":"end"},{"t":"text","p":[50,196],"s":"10⁻⁹","size":14,"c":"muted","a":"end"},{"t":"text","p":[330,84],"s":"limite della fibra","size":14,"c":"muted","parte":"m"},{"t":"text","p":[300,156],"s":"stati esca","size":15,"c":"force","a":"start","parte":"e"},{"t":"text","p":[138,172],"s":"senza","size":15,"c":"accent","a":"end","parte":"s"}]}
---
$$\parte{s}{r\sim\eta^2},\qquad\parte{e}{r\sim\eta},\qquad\parte{m}{r\le-\log_2(1-\eta)\approx1{,}44\,\eta}$$

[s] senza esche : il sospetto costa quanto la luce perduta, al quadrato
[e] con le esche : stessa pendenza del limite, finché i rivelatori restano silenziosi
[m] limite : il massimo di un collegamento diretto, qualunque protocollo si usi
:::

::: legge Limite di un collegamento senza ripetitori
Su una linea con trasmissione $\eta$, nessun protocollo fra due soli estremi supera $-\log_2(1-\eta)$ cifre segrete per impulso.
:::

Lo dimostrarono nel $2017$ Stefano Pirandola e colleghi. A cinquecento chilometri, con un miliardo di impulsi al secondo, il tetto è una cifra ogni sette secondi.

**Oltre il limite.** Serve qualcosa a metà strada. I [ripetitori](unit:teletrasporto-e-codifica-superdensa-4) lo faranno, un giorno. Dal $2018$ esiste uno schema più semplice, a **campi gemelli**: Ada e Bruno spediscono entrambi luce verso una stazione centrale, che la fa interferire e annuncia l'esito senza conoscere le cifre. Ogni fotone percorre metà della strada, e la resa cala come $\sqrt\eta$. Così si sono superati gli $800$ chilometri di fibra nel $2022$ e i $1000$ nel $2023$, con rivelatori quasi a zero assoluto e rese di laboratorio.

::: approfondimento Sicurezza indipendente dai dispositivi
Una dimostrazione riguarda un modello. Nel $2010$ il gruppo di Vadim Makarov abbagliò con una luce intensa i rivelatori di due sistemi in commercio, e li fece scattare a comando: la chiave passava intera nelle sue mani, senza errori. La falla fu chiusa, e ne restò una domanda: come fidarsi di una scatola? Esiste una risposta estrema, in cui la sicurezza si legge dalla violazione della [disuguaglianza CHSH](unit:sistemi-composti-ed-entanglement-4) e gli apparecchi possono essere stati costruiti da Eva. All'inizio del $2026$ un gruppo cinese l'ha realizzata con singoli atomi legati da fibre, fino a cento chilometri in condizioni ideali di conteggio. Per l'uso quotidiano, le agenzie di sicurezza francese, tedesca, olandese e svedese raccomandavano nel $2024$ di dare la precedenza alla [crittografia post-quantum](unit:crittografia-su-reticoli-1), che gira sulle reti esistenti: la distribuzione quantistica richiede linee dedicate, stazioni intermedie fidate, e un modo di autenticare la telefonata.
:::

## Le dimostrazioni {#dimostrazione}

**Il limite inferiore a $Y_1$.** Le quote rivelate sono $Q_\mu e^\mu=\sum_nY_n\tfrac{\mu^n}{n!}$, e la stessa con $\nu$. Trascuriamo $Y_0$. Moltiplichiamo la prima per $\tfrac{\nu^2}{\mu^2}$ e sottraiamola dalla seconda:

$$Q_\nu e^\nu-\tfrac{\nu^2}{\mu^2}Q_\mu e^\mu=Y_1\Bigl(\nu-\tfrac{\nu^2}\mu\Bigr)+\sum_{n\ge2}\frac{Y_n}{n!}\Bigl(\nu^n-\nu^2\mu^{n-2}\Bigr).$$

Per $n=2$ la parentesi è zero, per $n>2$ è negativa perché $\nu<\mu$. Quindi il primo termine a destra è maggiore o uguale a tutto il lato sinistro, e dividendo per $\nu-\tfrac{\nu^2}\mu=\tfrac{\mu\nu-\nu^2}\mu$ si ha la formula. $\square$

**Perché senza esche la resa va come $\eta^2$.** Bruno rivela una quota $Q_\mu\approx\eta\mu$. Gli impulsi multipli emessi sono circa $\tfrac{\mu^2}2$, e nel caso peggiore sono tutti fra i rivelati. Di sicuro vengono da un fotone solo $\eta\mu-\tfrac{\mu^2}2$. Il massimo si ha per $\mu=\eta$ e vale $\tfrac{\eta^2}2$. $\square$

## Esempi svolti {#esempi}

::: esempio Esche su una linea onesta
Cinquanta chilometri e rivelatori al $20\%$: $\eta=0{,}1\cdot0{,}2=0{,}02$. Con $\mu=0{,}5$ e $\nu=0{,}1$, quali quote rivela Bruno? Quale limite si ricava per $Y_1$?

**Le quote.** $Q_\mu=1-e^{-0{,}01}=0{,}00995$ e $Q_\nu=1-e^{-0{,}002}=0{,}00200$.

**Il limite.** $12{,}5\,(0{,}002208-0{,}000656)=0{,}0194$. Il valore vero è $0{,}0200$: il limite ne perde il $3\%$.
:::

::: esempio Esche su una linea con Eva
Eva blocca tutti gli impulsi con un fotone e lascia passare gli altri, nella misura che mantiene $Q_\mu=0{,}00995$. Che cosa succede alle esche?

**La resa dei multipli.** Con $\mu=0{,}5$ sono $0{,}0902$: ne lascia passare $\tfrac{0{,}00995}{0{,}0902}=11\%$.

**Le esche.** Con $\nu=0{,}1$ gli impulsi multipli sono $0{,}00468$, e ne arrivano $0{,}00052$ invece di $0{,}00200$: quasi quattro volte meno. Il limite per $Y_1$ diventa negativo, cioè nessun segreto.
:::

::: esempio Cifre al secondo a cento chilometri
Con le esche la resa a cento chilometri è $2{,}5\cdot10^{-4}$ cifre per impulso. Quanto dura la produzione di un megabyte di chiave, con un miliardo di impulsi al secondo?

**Il ritmo.** $2{,}5\cdot10^5$ cifre al secondo.

**La durata.** $\tfrac{8\cdot10^6}{2{,}5\cdot10^5}=32$ secondi. Un disco da un terabyte ne chiederebbe un anno.
:::

```python Le esche smascherano il corriere
from math import exp, factorial

def quota(mu, Y):
    """Quota di impulsi rivelati, se quelli con n fotoni sono rivelati con probabilità Y(n)."""
    return sum(exp(-mu) * mu**n / factorial(n) * Y(n) for n in range(30))

def limite_y1(mu, nu, Qm, Qn):
    return mu / (mu * nu - nu**2) * (Qn * exp(nu) - Qm * exp(mu) * nu**2 / mu**2)

mu, nu = 0.5, 0.1
print("   km    linea     segnale     esche     Y1 almeno   da fotoni soli")
for km in (25, 50, 100):
    eta = 10 ** (-0.02 * km) * 0.2
    onesta = lambda n: 1 - (1 - eta) ** n
    Q = quota(mu, onesta)
    multipli = quota(mu, lambda n: n >= 2)
    for nome, Y in (("onesta", onesta), ("Eva", lambda n: (n >= 2) * Q / multipli)):
        Qm, Qn = quota(mu, Y), quota(nu, Y)
        y1 = max(0, limite_y1(mu, nu, Qm, Qn))
        print(f"  {km:3}    {nome:6}   {Qm:.6f}   {Qn:.6f}    {y1:.5f}       {mu * exp(-mu) * y1 / Qm:6.1%}")
>>> uscita
   km    linea     segnale     esche     Y1 almeno   da fotoni soli
   25    onesta   0.031128   0.006305    0.06144        59.9%
   25    Eva      0.031128   0.001615    0.00000         0.0%
   50    onesta   0.009950   0.001998    0.01940        59.1%
   50    Eva      0.009950   0.000516    0.00000         0.0%
  100    onesta   0.001000   0.000200    0.00194        58.8%
  100    Eva      0.001000   0.000052    0.00000         0.0%
```

Le colonne del segnale sono identiche, per costruzione: guardando solo quelle l'attacco è invisibile. Le esche lo tradiscono.

## Gli errori tipici {#errori}

::: errore Errori nulli scambiati per sicurezza
Le lezioni precedenti legano sapere e disturbare. Quel legame vale per un fotone solo: se ne viaggiano due copie, leggerne una lascia l'altra intatta. Il tasso di errore va accompagnato dal conteggio dei fotoni soli.
:::

::: errore Fotoni perduti considerati sospetti
Un fotone che non arriva non entra nella chiave, chiunque l'abbia preso. Le perdite rallentano, e diventano pericolose soltanto quando possono nascondere una **scelta**: quella degli impulsi da lasciar passare.
:::

::: errore Stazioni intermedie ritenute innocue
Le reti quantistiche posate finora, lunghe migliaia di chilometri, sono catene di tratti brevi. A ogni nodo la chiave viene decifrata e cifrata di nuovo: chi controlla un nodo la legge. La sicurezza da un capo all'altro aspetta i ripetitori veri.
:::

## Esercizi {#esercizi}

::: esercizio Laser molto attenuato [base]
Con $\mu=0{,}1$, quali sono le probabilità di zero, uno e più fotoni? Fra gli impulsi non vuoti, quanti sono multipli?
>>> soluzione
**Le probabilità.** $e^{-0{,}1}=0{,}9048$, $0{,}1\,e^{-0{,}1}=0{,}0905$, e il resto $0{,}0047$.
---
**La quota.** $\tfrac{0{,}0047}{0{,}0952}=4{,}9\%$: circa $\tfrac\mu2$. Attenuare ancora la riduce in proporzione, e svuota quasi tutti gli impulsi.
:::

::: esercizio Rivelazioni al secondo [base]
Ottanta chilometri di fibra, rivelatori al $20\%$, $\mu=0{,}5$, un miliardo di impulsi al secondo. Quante rivelazioni al secondo registra Bruno? Quante posizioni vagliate?
>>> soluzione
**La fibra.** $10^{-1{,}6}=0{,}0251$.
---
**Le rivelazioni.** $10^9\cdot0{,}5\cdot0{,}0251\cdot0{,}2=2{,}5\cdot10^6$ al secondo, e metà restano dopo il confronto delle basi: $1{,}26\cdot10^6$.
:::

::: esercizio Distanza massima e conteggi di buio [medio]
Un rivelatore scatta al buio una volta su un milione di impulsi, e quello scatto è giusto metà delle volte. Con $\mu=0{,}5$ e rivelatori al $20\%$, a quale distanza il buio da solo porta gli errori all'$11\%$?
>>> soluzione
**La condizione.** Con segnale $s$ e buio $d=10^{-6}$ l'errore è $\tfrac{d/2}{d+s}$. Vale $0{,}11$ quando $s=3{,}55\,d$.
---
**La distanza.** $s=0{,}1\cdot10^{-0{,}02L}=3{,}55\cdot10^{-6}$ dà $L=\tfrac{4{,}45}{0{,}02}\approx222$ chilometri. Gli altri difetti la accorciano a $207$.
---
**Il rimedio.** Un buio diecimila volte più raro aggiunge $\tfrac4{0{,}02}=200$ chilometri.
:::

::: esercizio Vantaggio delle esche [medio]
Con $\eta=0{,}02$ confronta la parte di segnale che viene di sicuro da fotoni soli nei due casi: senza esche, scegliendo $\mu$ nel modo migliore, e con esche ideali. Trascura errori e buio.
>>> soluzione
**Senza.** $\mu=\eta$, e resta $\tfrac{\eta^2}2=2\cdot10^{-4}$.
---
**Con.** $P_1Y_1=\mu e^{-\mu}\eta$, massimo per $\mu=1$: $0{,}368\cdot0{,}02=7{,}4\cdot10^{-3}$.
---
**Il rapporto.** $37$, e cresce con la distanza come $\tfrac1\eta$.
:::

::: esercizio Limite a cinquecento chilometri [avanzato]
A $500$ chilometri, con un miliardo di impulsi al secondo e rivelatori perfetti, quanto dura al minimo la produzione di $256$ cifre segrete su un collegamento diretto? E con i campi gemelli, se la resa è $0{,}01\sqrt\eta$? Perché il limite non è violato?
>>> soluzione
**Diretto.** $\eta=10^{-10}$, al più $1{,}44\cdot10^{-10}$ cifre per impulso: $0{,}144$ al secondo, e $256$ cifre in $1775$ secondi, mezz'ora.
---
**Campi gemelli.** $0{,}01\cdot10^{-5}=10^{-7}$ per impulso: cento cifre al secondo, meno di tre secondi.
---
**Il motivo.** Il limite riguarda due estremi soltanto. Qui c'è una stazione a metà, e ogni ramo ha trasmissione $\sqrt\eta$: il limite di ciascun ramo è rispettato. $\square$
:::

## Hai capito? {#domande}

::: domanda Invisibilità dell'attacco
Perché l'attacco sugli impulsi doppi non lascia errori?
( ) Eva misura nella base giusta prima di rispedire. | Al momento della spedizione la base è segreta.
(x) Il fotone che arriva a Bruno non è mai stato toccato. | Eva ha tenuto l'altra copia.
( ) Gli errori ci sono, troppo piccoli per vederli. | Sono esattamente zero.
:::

::: domanda Efficacia delle esche
Che cosa impedisce a Eva di trattare le esche in modo diverso dai segnali?
( ) Le esche sono sempre vuote. | Sarebbero inutili per contare i fotoni soli.
(x) Un impulso con due fotoni è identico nei due gruppi, e l'annuncio arriva dopo. | Cambiano soltanto le frequenze.
( ) Le esche hanno una polarizzazione speciale. | Hanno le stesse quattro polarizzazioni.
:::

::: domanda Raddoppio della distanza
Una linea con stati esca passa da $100$ a $200$ chilometri, con rivelatori silenziosi. Come cambia la resa?
(x) Diventa cento volte più piccola. | Cento chilometri in più sono venti decibel in più.
( ) Diventa quattro volte più piccola. | Varrebbe per la luce che si allarga nel vuoto.
( ) Si dimezza. | La fibra perde in modo esponenziale.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un laser attenuato emette a volte due fotoni uguali, e uno basta a Eva per leggere la cifra senza errori.
- Gli stati esca variano l'intensità a sorte, e misurano quanti segnali vengono da fotoni soli.
- Con le esche la resa cala come la luce, senza di esse come il suo quadrato.
- Un collegamento diretto non supera $1{,}44\,\eta$ cifre per impulso; oltre servono stazioni a metà strada.
- Restano fuori dalla dimostrazione gli apparecchi veri, le stazioni intermedie e l'autenticità della telefonata.
:::

**Prima di questa lezione**: [Riconciliazione e amplificazione della riservatezza](unit:distribuzione-di-chiavi-bb84-3); [Scambio di entanglement e ripetitori](unit:teletrasporto-e-codifica-superdensa-4).

**Dopo questa lezione**: [Reticoli e basi](unit:crittografia-su-reticoli-1).

**Per approfondire**: H.-K. Lo, X. Ma, K. Chen, «Decoy state quantum key distribution», *Physical Review Letters*, 2005; S. Pirandola e altri, «Fundamental limits of repeaterless quantum communications», *Nature Communications*, 2017; M. Lucamarini e altri, «Overcoming the rate–distance limit of quantum key distribution without quantum repeaters», *Nature*, 2018; L. Lydersen e altri, «Hacking commercial quantum cryptography systems by tailored bright illumination», *Nature Photonics*, 2010.

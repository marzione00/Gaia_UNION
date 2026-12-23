---
id: m20
titolo: Quattordici problemi su mutazioni e soglia
sottotitolo: Dai tassi per nucleotide alla dose di raddoppio
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: tasso di mutazione; soglia d'errore; distribuzione di Poisson; regolarità di Drake; rottura del doppio filamento; catastrofe d'errore
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §12.3-12.4; M. Eigen, Naturwissenschaften 58, 465 (1971); Libro della galassia, capitolo «Mutazioni e soglia d'errore», sezione Esercizi
c-gr: g/9.81
c-fluxp: 100*flux
c-albp: 100*albedo
---

Il relitto del primo modulo di discesa, rimasto a un chilometro dalla trincea, serve da deposito ai dosimetri di scorta, e la paratia interna porta scritti i problemi usati per l'addestramento.

## Dati di riferimento {#dati}

| Grandezza | Valore su {{pianeta}} |
|---|---|
| gravità superficiale | {{g|2}} m/s², pari a {{gr|3}} volte quella terrestre |
| pressione atmosferica | {{pBar|3}} bar |
| luce ricevuta | {{fluxp|0}} % di quella terrestre |
| temperatura media | {{Tc|1}} °C |
| frazione di luce riflessa | {{albp|0}} % |
| durata dell'anno | {{year|1}} giorni terrestri |

| Costante o parametro | Valore |
|---|---|
| dose superficiale | 0,42 mGy al giorno |
| spessore che dimezza la dose | 50 cm di regolite |
| rotture del doppio filamento per gray | 0,04 per genoma |
| dose di raddoppio del ceppo di controllo | 1,96 mGy |
| mutazioni per genoma nei microrganismi a DNA | 0,003 per replicazione |
| genoma di riferimento | 4,6×10⁶ coppie |

## Come affrontarli {#metodo}

| Relazione | Quando si usa |
|---|---|
| probabilità di almeno una mutazione, pari a 1 meno l'esponenziale di meno nμ | si chiede una probabilità |
| numero di eventi da colture senza mutanti, pari a meno il logaritmo della frazione | si parte da un conteggio di colture |
| soglia d'errore, lunghezza minore del logaritmo del vantaggio diviso il tasso | si chiede una lunghezza massima |
| frazione funzionale all'equilibrio | si chiede quanta popolazione resta corretta |
| dose a profondità, dimezzamento ogni 50 cm | si parla di pozzi |
| rotture da dose, pari a 0,04 per gray | si converte una dose in danno |

**Primo passaggio.** Riconoscere se la grandezza richiesta riguarda la mutazione spontanea, quella indotta, oppure la soglia, perché le tre famiglie di formule non si mescolano.

**Secondo passaggio.** Controllare le unità, in particolare milligray contro gray e giorni locali contro terrestri, sapendo che l'anno locale conta {{year|1}} giorni terrestri.

**Terzo passaggio.** Verificare gli ordini di grandezza: una probabilità resta fra zero e uno, un numero di eventi per coltura è dell'ordine dell'unità, e una lunghezza di soglia è dell'ordine delle centinaia o delle migliaia.

## Errori ricorrenti {#ricorrenti}

Il quaderno delle sostituzioni elenca gli errori che compaiono più spesso nelle correzioni, con il controllo che li intercetta.

| Errore | Come accorgersene |
|---|---|
| moltiplicare il tasso per le generazioni e per le cellule finali | il risultato eccede di un fattore pari alle generazioni |
| confondere milligray e gray | il risultato differisce di mille |
| usare la media dei mutanti invece della frazione di colture senza | il valore risulta molto maggiore e variabile fra ripetizioni |
| applicare la soglia a una popolazione piccola | il meccanismo pertinente è il cliquet |
| sommare le precisioni dei tre controlli | l'errore finale risulta maggiore di ciascuno |

La terza riga è l'errore storico corretto da Luria e Delbrück, e il quaderno annota che continua a comparire perché la media è la statistica che viene in mente per prima.

La quinta riga riguarda il calcolo della precisione a più livelli: tre controlli con errori di $10^{-5}$, $10^{-2}$ e $10^{-2}$ danno $10^{-9}$, perché le probabilità si moltiplicano.

| Controllo finale | Che cosa verifica |
|---|---|
| ordine di grandezza | il risultato è plausibile |
| unità | la grandezza è quella richiesta |
| caso limite | la formula si comporta bene agli estremi |
| segno dell'effetto | un aumento di dose fa crescere le mutazioni |

La terza riga è richiesta nei problemi di livello avanzato: la formula della soglia deve dare lunghezza illimitata per tasso nullo e lunghezza nulla per vantaggio unitario, e verificarlo intercetta gli errori di inversione.

La quarta riga sembra ovvia e intercetta l'errore più frequente nei problemi con differenze fra pozzi, dove un segno sbagliato produce una resa negativa.

## Problemi {#esercizi}

::: esercizio La probabilità su un gene [base]
Con μ = 2×10⁻⁷ per nucleotide, quale probabilità che un gene di 1 200 basi subisca almeno una mutazione?
>>> soluzione
$n\mu = 2{,}4\times10^{-4}$, quindi $P \simeq 2{,}4\times10^{-4}$, cioè due decimillesimi.
:::

::: esercizio Le mutazioni per genoma [base]
Con un tasso di 5×10⁻¹⁰ e un genoma di 4,6×10⁶ coppie, quante mutazioni per replicazione?
>>> soluzione
$5\times10^{-10} \times 4{,}6\times10^{6} = 2{,}3\times10^{-3}$, in accordo con la regolarità di Drake.
:::

::: esercizio La dose a tre metri [base]
Quale dose giornaliera a tre metri di profondità?
>>> soluzione
Sei dimezzamenti, quindi $0{,}42/2^{6} = 6{,}6$ µGy al giorno.
:::

::: esercizio Le rotture in un anno [base]
Quante rotture del doppio filamento per genoma in un anno locale in superficie?
>>> soluzione
La dose vale $0{,}42 \times 340{,}7 = 143$ mGy, quindi $0{,}143 \times 0{,}04 = 5{,}7\times10^{-3}$ rotture per genoma.
:::

::: esercizio La soglia [base]
Con tasso 10⁻³ e vantaggio 20, quale lunghezza massima?
>>> soluzione
$L < \ln 20/10^{-3} = 3\,000$ nucleotidi.
:::

::: esercizio Dalle colture al numero di eventi [medio]
Su 40 colture parallele, 11 non contengono mutanti. Quanti eventi mutazionali per coltura?
>>> soluzione
$P_0 = 11/40 = 0{,}275$, quindi $m = -\ln 0{,}275 = 1{,}29$.
:::

::: esercizio La frazione funzionale [medio]
Con σ = 5 e μL = 1,2, quale frazione funzionale all'equilibrio?
>>> soluzione
$Q = \mathrm e^{-1{,}2} = 0{,}301$, quindi $x = (5 \times 0{,}301 - 1)/4 = 0{,}126$, cioè il tredici per cento.
:::

::: esercizio La dose di raddoppio [medio]
Un ceppo ha dose di raddoppio di 0,55 mGy. Di quanto cresce il suo tasso dopo 30 giorni in superficie?
>>> soluzione
La dose vale $0{,}42 \times 30 = 12{,}6$ mGy, cioè $12{,}6/0{,}55 = 22{,}9$ dosi di raddoppio, quindi il tasso cresce di un fattore 23,9 contando il contributo spontaneo.
:::

::: esercizio La profondità necessaria [medio]
A quale profondità la dose scende a un millesimo di quella superficiale?
>>> soluzione
Serve $2^{n} = 1\,000$, cioè $n = 9{,}97$ dimezzamenti, quindi $9{,}97 \times 50 = 499$ cm, circa cinque metri.
:::

::: esercizio Poisson e colture [medio]
Con m = 1,29 eventi per coltura, quale frazione di colture contiene esattamente due eventi?
>>> soluzione
$P(2) = \mathrm e^{-1{,}29} \times 1{,}29^{2}/2 = 0{,}229$, cioè il ventitré per cento.
:::

::: esercizio Il vantaggio necessario [avanzato]
Un genoma di 30 000 nucleotidi ha un tasso di 5×10⁻⁵. Quale vantaggio selettivo serve, e che cosa implica?
>>> soluzione
Il prodotto vale $\mu L = 1{,}5$, quindi serve $\ln\sigma > 1{,}5$, cioè $\sigma > 4{,}48$. La popolazione deve produrre almeno quattro volte e mezzo più discendenti delle varianti difettose. Il caso corrisponde ai coronavirus, che hanno genomi di quell'ordine e un enzima di correzione che porta il tasso sotto i valori tipici dei virus a RNA: senza quella correzione il prodotto supererebbe tre e nessun vantaggio ragionevole basterebbe.
:::

::: esercizio L'estrapolazione nel tempo [avanzato]
Quanti anni locali servono perché un organismo dormiente in superficie accumuli 500 rotture per genoma?
>>> soluzione
Servono $500/0{,}04 = 12\,500$ Gy. Alla dose di 0,42 mGy al giorno occorrono $12\,500/4{,}2\times10^{-4} = 2{,}98\times10^{7}$ giorni, cioè 87 000 anni locali. Il calcolo assume accumulo integrale senza riparazione, quindi vale per una spora completamente inattiva e sottostima il tempo per qualunque organismo con metabolismo residuo.
:::

::: esercizio La catastrofe indotta [avanzato]
Un virus ha genoma di 12 000 nucleotidi, tasso 8×10⁻⁵ e vantaggio 12. Di quanto va aumentato il tasso perché la popolazione si estingua?
>>> soluzione
Il prodotto attuale vale $\mu L = 0{,}96$, mentre la soglia richiede $\mu L < \ln 12 = 2{,}48$. Il tasso può quindi crescere di un fattore $2{,}48/0{,}96 = 2{,}6$ prima che la popolazione superi la soglia. Un mutageno deve più che raddoppiare il tasso per avere effetto terapeutico, e un aumento minore lascerebbe la popolazione vitale e più variabile.
:::

::: esercizio Dal pozzo al tasso [avanzato]
In un pozzo a 1 m, 29 colture su 40 non contengono mutanti dopo 30 giorni, mentre nel pozzo di controllo ne sono 33 su 40. Quale contributo della radiazione?
>>> soluzione
Nel pozzo a un metro $m = -\ln(29/40) = 0{,}322$, nel controllo $m = -\ln(33/40) = 0{,}192$. La differenza vale 0,130 eventi per coltura, attribuibile alla radiazione. La dose a un metro in trenta giorni vale $0{,}42/4 \times 30 = 3{,}15$ mGy, quindi la resa è $0{,}130/3{,}15 = 0{,}041$ eventi per coltura per milligray.
:::

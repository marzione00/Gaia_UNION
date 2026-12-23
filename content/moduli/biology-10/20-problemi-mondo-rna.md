---
id: m20
titolo: Quattordici problemi sul mondo a RNA
sottotitolo: Dalla frazione di copie esatte alla soglia d'errore
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: soglia d'errore; precisione di copiatura; spazio delle sequenze; crescita geometrica; copiatura su stampo
fonti: M. Eigen, Naturwissenschaften 58, 465 (1971); J. Attwater et al., Nature Chemistry 5, 1011 (2013); Libro della galassia, capitolo «Il mondo a RNA», sezione Esercizi
c-gr: g/9.81
c-co2p: 100*co2
---

Il relitto del modulo di atterraggio sulla piana orientale serve da deposito ai campioni della stagione in corso, e la parete interna porta scritti i problemi che il laboratorio usa per l'addestramento.

I quattordici problemi coprono l'intero capitolo in ordine di livello crescente.

## Dati di riferimento {#dati}

| Grandezza | Valore su {{pianeta}} |
|---|---|
| gravità superficiale | {{g|2}} m/s², pari a {{gr|3}} volte quella terrestre |
| pressione atmosferica | {{pBar|3}} bar |
| anidride carbonica | {{co2p|1}} % |
| temperatura media globale | {{Tc|1}} °C |
| durata del giorno | {{dayH|1}} h |
| durata dell'anno | {{year|1}} giorni |

| Costante o parametro | Valore |
|---|---|
| massa molare media di un nucleotide nell'RNA | 320 g/mol |
| precisione nel ghiaccio eutettico | 0,972 |
| precisione del ribozima polimerasi | 0,989 |
| frequenza dei ribozimi nello spazio delle sequenze | 10⁻¹³ |
| costante di Avogadro | 6,022×10²³ mol⁻¹ |

## Come affrontarli {#metodo}

I problemi di questa raccolta si risolvono tutti con cinque relazioni, e riconoscere quale serve è metà del lavoro.

| Relazione | Quando si usa |
|---|---|
| frazione di copie esatte uguale alla precisione elevata alla lunghezza | si chiede quante copie sono corrette |
| soglia d'errore | si chiede quale lunghezza si conserva |
| fattore di concentrazione uguale a cento diviso la frazione liquida percentuale | si parla di congelamento parziale |
| numero di sequenze uguale a quattro elevato alla lunghezza | si parla di spazio delle sequenze |
| prodotto fra frequenza dei funzionali e dimensione della libreria | si chiede quante molecole attive emergeranno |

**Primo passaggio.** Identificare la grandezza richiesta, perché molte formule contengono le stesse lettere con significati diversi: la lettera che indica la lunghezza compare sia nella frazione di copie esatte sia nella soglia, con ruoli opposti.

**Secondo passaggio.** Controllare le unità. Le velocità di copiatura si danno in nucleotidi al giorno, le durate in giorni locali oppure terrestri, e il pianeta ha un anno di {{year|1}} giorni terrestri.

**Terzo passaggio.** Verificare l'ordine di grandezza prima di scrivere il risultato. Una frazione di copie esatte è sempre compresa fra zero e uno, una lunghezza di soglia è dell'ordine delle decine o delle centinaia, e una massa di libreria completa cresce talmente in fretta che a ottanta nucleotidi supera la massa di questo pianeta.

**Quarto passaggio.** Nei problemi di livello avanzato, dichiarare le assunzioni. Il problema sulla lunghezza raggiungibile dalle vene richiede di assumere per quanti tempi di dimezzamento la reazione resti utile, e il risultato dipende da quella scelta.

Il registro delle copie annota che gli errori più frequenti nelle correzioni sono due: confondere la precisione per nucleotide con la frazione di copie esatte, e dimenticare che la soglia fissa un limite superiore invece di una previsione.

## Problemi {#esercizi}

::: esercizio Copie esatte [base]
Con precisione 0,98, quale frazione di copie di una molecola di 50 nucleotidi è esatta?
>>> soluzione
$0{,}98^{50} = 0{,}364$, cioè il trentasei per cento.
:::

::: esercizio Massa di una molecola [base]
Quale massa ha una molecola di RNA di 200 nucleotidi?
>>> soluzione
$200 \times 320/(6{,}022\times10^{23}) = 1{,}06\times10^{-19}$ g.
:::

::: esercizio Lo spazio delle sequenze [base]
Quante sequenze diverse di 25 nucleotidi esistono?
>>> soluzione
$4^{25} = 1{,}13\times10^{15}$.
:::

::: esercizio Velocità di copiatura [base]
Una copiatura aggiunge 36 nucleotidi in 274 giorni. Quanti ne aggiungerebbe in un anno terrestre?
>>> soluzione
$36 \times 365/274 = 48$ nucleotidi.
:::

::: esercizio La soglia [base]
Con vantaggio selettivo 10 e precisione 0,98, quale lunghezza massima?
>>> soluzione
$L < \ln 10/0{,}02 = 2{,}303/0{,}02 = 115$ nucleotidi.
:::

::: esercizio Concentrazione per congelamento [medio]
Una salamoia gela fino a lasciare lo 0,8 per cento di liquido. Un soluto inizialmente a 2×10⁻⁶ mol/L a quale concentrazione arriva?
>>> soluzione
Il fattore di concentrazione vale $100/0{,}8 = 125$, quindi la concentrazione finale è $2{,}5\times10^{-4}$ mol/L.
:::

::: esercizio Crescita parabolica [medio]
A tempi lunghi un replicatore parabolico cresce come il quadrato del tempo. Se dopo 4 unità di tempo ha 20 molecole, quante ne ha dopo 25 unità?
>>> soluzione
Il rapporto dei quadrati vale $(25/4)^2 = 39$, quindi $20 \times 39 = 780$ molecole.
:::

::: esercizio Funzionali attesi [medio]
Una libreria di 5×10¹⁴ molecole viene selezionata per un ribozima di frequenza 10⁻¹³. Quante molecole funzionali ci si attende?
>>> soluzione
$5\times10^{14} \times 10^{-13} = 50$ molecole.
:::

::: esercizio Due regimi a confronto [medio]
Nelle vene restano il 31 per cento degli stampi dopo un anno, nelle fratture il 4. Dopo quanti anni le vene scenderebbero al 4 per cento, assumendo decadimento esponenziale?
>>> soluzione
Da $0{,}31^{n} = 0{,}04$ segue $n = \ln 0{,}04/\ln 0{,}31 = 2{,}75$ anni locali.
:::

::: esercizio Il peso della selezione [medio]
Quanto deve valere il vantaggio selettivo perché una molecola di 100 nucleotidi si conservi con precisione 0,97?
>>> soluzione
Serve $s > 1/0{,}97^{100} = 1/0{,}0476 = 21$.
:::

::: esercizio Precisione necessaria [avanzato]
Un ribozima polimerasi di 200 nucleotidi deve copiare se stesso con vantaggio selettivo 5. Quale precisione per nucleotide serve, e quale tasso di errore corrisponde?
>>> soluzione
Dalla soglia $L < \ln s/(1-q)$ segue $1-q < \ln 5/200 = 8{,}05\times10^{-3}$, quindi $q > 0{,}992$. Il tasso di errore massimo è di circa otto errori ogni mille nucleotidi, migliore della precisione 0,989 del ribozima del 2013.
:::

::: esercizio Dalla velocità alla lunghezza [avanzato]
Nelle vene la copiatura procede a 0,13 nucleotidi al giorno e gli stampi decadono con tempo di dimezzamento di 160 giorni. Stimare la lunghezza massima raggiungibile.
>>> soluzione
La copiatura si arresta quando gli stampi si esauriscono. Assumendo che la reazione utile duri circa tre tempi di dimezzamento, cioè 480 giorni, dopo i quali resta un ottavo degli stampi, la lunghezza raggiungibile vale $0{,}13 \times 480 = 62$ nucleotidi.
:::

::: esercizio Il confronto fra ambienti [avanzato]
Le vene danno 36 nucleotidi in un anno con precisione 0,972, le fratture 26 con precisione 0,975. Quale ambiente conserva più informazione, assumendo vantaggio selettivo 5?
>>> soluzione
La soglia nelle vene vale $\ln 5/0{,}028 = 57$ nucleotidi, nelle fratture $\ln 5/0{,}025 = 64$. Entrambe le lunghezze osservate sono sotto la rispettiva soglia, quindi in entrambi i casi l'informazione si conserva. Il confronto utile è fra lunghezza osservata e soglia: nelle vene il rapporto vale $36/57 = 0{,}63$, nelle fratture $26/64 = 0{,}41$.
:::

::: esercizio Dalla libreria al pianeta [avanzato]
Quale massa di RNA servirebbe per contenere una copia di ogni sequenza di 60 nucleotidi, e come si confronta con la massa dell'atmosfera di questo pianeta, pari a 9,5×10¹⁶ kg?
>>> soluzione
Le sequenze sono $4^{60} = 1{,}33\times10^{36}$. Ciascuna molecola ha massa $60 \times 320/(6{,}022\times10^{23}) = 3{,}19\times10^{-20}$ g, quindi la massa totale vale $1{,}33\times10^{36} \times 3{,}19\times10^{-20} = 4{,}2\times10^{16}$ g, cioè $4{,}2\times10^{13}$ kg. Il rapporto con la massa atmosferica vale $4{,}2\times10^{13}/9{,}5\times10^{16} = 4{,}4\times10^{-4}$, quindi una libreria completa di sessanta nucleotidi peserebbe meno di mezzo millesimo dell'atmosfera, cioè quarantadue miliardi di tonnellate. Il caso dei cento nucleotidi è fuori scala: la libreria completa peserebbe più di quaranta milioni di Soli.
:::

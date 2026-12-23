---
id: m20
titolo: Problemi del pianeta
sottotitolo: Diciotto esercizi su perturbazioni, pressione, temperatura e condizioni di lavoro
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: principio di Le Chatelier; variazione di volume; gas inerte a volume costante; gas inerte a pressione costante; equazione di van 't Hoff; entalpia standard di reazione; sottrazione continua del prodotto; compromesso fra resa e velocità; condizioni di lavoro
fonti: R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 15-6 e 15-7; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 6B; M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998; M. Appl, Ammonia, Wiley-VCH, 1999, capitolo 3; Libro della galassia, capitolo «Perturbazioni dell’equilibrio», sezione «Esercizi»
c-patm: pBar
c-pco2: pBar*co2
---

## Come usare questi problemi {#uso}

I primi sei chiedono di prevedere un verso, i successivi sette chiedono calcoli con van 't Hoff e con la tabella delle quantità, gli ultimi cinque chiedono di ragionare su condizioni di lavoro e su casi reali.

## I dati che ricorrono {#dati}

| Grandezza | Valore |
|---|---|
| Pressione atmosferica del pianeta | {{patm|1}} bar |
| Temperatura media della superficie | {{Tc|1}} °C |
| Sintesi dell'ammoniaca a 450 °C | $K_p = 6{,}4\times10^{-5}$ bar⁻² |
| Entalpia della sintesi dell'ammoniaca | −92,2 kJ/mol |
| Ossidazione dell'anidride solforosa a 400 °C | $K_p = 397$ bar^−1/2 |
| Entalpia dell'ossidazione, per mole di SO₃ | −98,9 kJ/mol |
| Dimerizzazione del biossido di azoto | $\Delta H^\circ = -57{,}2$ kJ/mol |
| Decomposizione del carbonato di calcio | $\Delta H^\circ = +178{,}3$ kJ/mol |
| Costante dei gas | 8,314 J/(mol·K) oppure 0,08314 L·bar/(mol·K) |

## Come si presenta una soluzione {#presentare}

Il quaderno delle perturbazioni chiede che ogni previsione depositata contenga quattro elementi, e la stessa struttura vale per i problemi che seguono.

La reazione bilanciata con la doppia freccia, e il valore di $\Delta n$ contando le sole specie gassose.

La dichiarazione di che cosa resta costante durante la perturbazione.

L'espressione del quoziente, scritta prima e dopo la perturbazione.

Il confronto con la costante, e, dove richiesto, il calcolo della nuova composizione.

## Domande {#esercizi}

::: esercizio Tre versi [base]
Per $\mathrm{CO} + 2\,\mathrm{H_2} \rightleftharpoons \mathrm{CH_3OH}$, prevedi l'effetto di: comprimere a metà volume; aggiungere idrogeno a volume costante; scaldare, sapendo che la reazione è esotermica.
>>> soluzione
La compressione sposta verso il metanolo, perché $\Delta n = -2$; l'aggiunta di idrogeno sposta verso il metanolo; il riscaldamento sposta verso i reagenti e abbassa la costante.
:::

::: esercizio L'argon [base]
A un reattore chiuso di volume fisso, all'equilibrio, si aggiunge argon fino a triplicare la pressione totale. Che cosa succede?
>>> soluzione
Nulla. Le concentrazioni dei partecipanti restano invariate, quindi il quoziente resta uguale alla costante. L'aumento di pressione è dovuto al solo argon.
:::

::: esercizio Il delta n nullo [base]
Perché comprimere non sposta $\mathrm{CO} + \mathrm{H_2O} \rightleftharpoons \mathrm{CO_2} + \mathrm{H_2}$?
>>> soluzione
Perché due moli di gas diventano due, cioè $\Delta n = 0$, e il quoziente si moltiplica per $f^0 = 1$.
:::

::: esercizio Il solido [base]
Nella decomposizione del carbonato di calcio, che cosa succede aggiungendo altro carbonato solido a volume e temperatura costanti?
>>> soluzione
Nulla. Il solido puro ha attività unitaria, quindi la sua quantità non compare nel quoziente e l'equilibrio resta dov'è, purché ne fosse già presente.
:::

::: esercizio Il verso della temperatura [base]
La dimerizzazione del biossido di azoto libera 57,2 kilojoule per mole. Raffreddando, la miscela schiarisce o scurisce?
>>> soluzione
Schiarisce, perché il sistema si sposta verso il dimero incolore: la reazione è esotermica, quindi raffreddando la costante aumenta.
:::

::: esercizio La sottrazione [base]
In un'esterificazione all'equilibrio si distilla via l'acqua. In quale verso si sposta il sistema e dove si ferma?
>>> soluzione
Verso i prodotti, perché il numeratore del quoziente cala. Se la sottrazione continua, il sistema non raggiunge mai l'equilibrio e la conversione tende al cento per cento.
:::

::: esercizio Van 't Hoff diretta [medio]
La costante della sintesi dell'ammoniaca vale $6{,}4\times10^{-5}$ bar⁻² a 723 kelvin. Quanto vale a 673 kelvin, con $\Delta H^\circ = -92{,}2$ kJ/mol?
>>> soluzione
$\ln(K_2/K_1) = (92\,200/8{,}314)(1/673 - 1/723) = 11\,090 \times 1{,}0276\times10^{-4} = 1{,}140$, quindi $K_2 = 6{,}4\times10^{-5} \times 3{,}13 = 2{,}0\times10^{-4}$ bar⁻².
:::

::: esercizio Il forno sul pianeta [medio]
Con $\Delta H^\circ = +178{,}3$ kJ/mol e $\Delta S^\circ = +160{,}6$ J/(mol·K), a quale temperatura la pressione di equilibrio del carbonato di calcio eguaglia la pressione atmosferica del pianeta?
>>> soluzione
Serve $K_p = {{patm|1}}$, cioè $\Delta G^\circ = -RT\ln(44{,}1) = -31{,}48\,T$. Uguagliando a $178\,300 - 160{,}6\,T$: $T(160{,}6 - 31{,}48) = 178\,300$, da cui $T = 1381$ kelvin, pari a 1108 gradi.
:::

::: esercizio La compressione con tabella [medio]
Per $\mathrm{N_2O_4} \rightleftharpoons 2\,\mathrm{NO_2}$ con $K_p = 0{,}66$ bar a 46 °C, calcola il grado di dissociazione a 1 bar e a 4 bar.
>>> soluzione
Con grado $\alpha$, $K_p = 4\alpha^2 p/(1-\alpha^2)$. A 1 bar: $4\alpha^2/(1-\alpha^2) = 0{,}66$, da cui $\alpha = 0{,}376$. A 4 bar: $16\alpha^2/(1-\alpha^2) = 0{,}66$, da cui $\alpha = 0{,}199$. La compressione riduce la dissociazione.
:::

::: esercizio L'entalpia da due costanti [medio]
Una costante vale 4,0 a 300 kelvin e 1,2 a 350 kelvin. Quanto vale l'entalpia di reazione?
>>> soluzione
$\ln(1{,}2/4{,}0) = -1{,}204 = -(\Delta H^\circ/8{,}314)(1/350 - 1/300)$, e $1/350 - 1/300 = -4{,}762\times10^{-4}$, quindi $\Delta H^\circ = -1{,}204 \times 8{,}314/4{,}762\times10^{-4} = -21{,}0$ kJ/mol.
:::

::: esercizio Il raffreddamento fra i letti [medio]
Un gas esce da un letto catalitico a 600 °C con una conversione del 69 per cento, all'equilibrio. Viene raffreddato a 440 °C senza reagire. Che cosa è cambiato, e che cosa accade nel letto successivo?
>>> soluzione
La composizione è la stessa, quindi il quoziente non è cambiato; la costante di equilibrio è cresciuta di un fattore diciassette circa. Il quoziente è ora molto minore della costante, e nel letto successivo la reazione riparte verso i prodotti.
:::

::: esercizio Il lavoro di compressione [medio]
Quanto lavoro isotermo serve per portare una mole di gas da {{patm|1}} a 120 bar a 400 kelvin, e quanto ne servirebbe partendo da 1 bar?
>>> soluzione
$W = RT\ln(p_2/p_1) = 8{,}314 \times 400 \times \ln(2{,}72) = 3{,}33$ kilojoule. Partendo da 1 bar: $8{,}314 \times 400 \times \ln(120) = 15{,}9$ kilojoule, cioè quasi cinque volte tanto.
:::

::: esercizio La selettività e la temperatura [medio]
Due reazioni competono per lo stesso reagente, con barriere di 50 e 90 kilojoule per mole. Scaldando da 300 a 350 kelvin, quale delle due accelera di più, e che cosa succede alla selettività verso il prodotto della prima?
>>> soluzione
La seconda, perché la barriera maggiore rende la velocità più sensibile alla temperatura: i fattori valgono 17,5 contro 173. La selettività verso il prodotto della prima peggiora, quindi conviene lavorare freddi.
:::

::: esercizio Il reattore in continuo [avanzato]
Un reattore ha una conversione all'equilibrio del 20 per cento e un tempo di contatto pari a tre volte il tempo di rilassamento. Si aggiunge un reagente che porta la conversione di equilibrio al 21 per cento e dimezza il tempo di contatto. La conversione effettiva migliora?
>>> soluzione
Prima: $1 - e^{-3} = 0{,}950$ del percorso, cioè il 19,0 per cento. Dopo: $1 - e^{-1{,}5} = 0{,}777$, cioè il 16,3 per cento. La conversione effettiva peggiora, nonostante l'equilibrio sia migliorato.
:::

::: esercizio Il compromesso quantificato [avanzato]
Per una reazione esotermica con $\Delta H^\circ = -92$ kJ/mol ed energia di attivazione di 160 kJ/mol, scaldando di cinquanta gradi attorno a 700 kelvin, di quanto cambiano la costante di equilibrio e la costante cinetica diretta?
>>> soluzione
La costante di equilibrio si moltiplica per $\exp[(92\,000/8{,}314)(1/750 - 1/700)] = \exp(-1{,}054) = 0{,}349$; la costante cinetica per $\exp[-(160\,000/8{,}314)(1/750 - 1/700)] = \exp(1{,}833) = 6{,}25$. La costante di equilibrio cala di quasi tre volte, la velocità cresce di sei.
:::

::: esercizio Le quattro condizioni [avanzato]
Un tecnico propone di aggiungere vapore a un reattore in continuo per spostare un equilibrio. Quali quattro verifiche la procedura richiede prima di accettare la proposta?
>>> soluzione
Dichiarare che cosa resta costante; verificare se il vapore partecipa alla reazione o agisce da inerte; calcolare l'effetto sul tempo di contatto oltre che sull'equilibrio; verificare che nessuna fase compaia, cioè che il vapore non condensi alle condizioni di uscita.
:::

::: esercizio La velocità della perturbazione [avanzato]
Perché una procedura che prescrive un raffreddamento deve indicare anche la velocità massima?
>>> soluzione
Perché una discesa rapida può attraversare una regione di sovrasaturazione o di instabilità che una discesa lenta evita, portando il sistema a cristallizzare, a ebollire o a reagire in modo diverso da quello previsto.
:::

::: esercizio Il progetto da zero [avanzato]
Scrivi in cinque righe come si scelgono le condizioni di lavoro per una reazione esotermica che riduce il numero di moli gassose.
>>> soluzione
Si calcola la costante in funzione della temperatura con van 't Hoff; si sceglie la pressione più alta che i materiali consentono, perché favorisce la resa; si cerca il catalizzatore con la temperatura di accensione più bassa; si fissa la temperatura al minimo compatibile con quel catalizzatore e con il tempo di contatto disponibile; si valuta la sottrazione del prodotto, per riciclo o assorbimento, per superare il limite dell'equilibrio.
:::

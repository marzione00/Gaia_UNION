---
id: m16
titolo: Sintesi di esponenziali e logaritmi
sottotitolo: Formule, definizioni, mappa dei concetti e trappole in una pagina
tipo: sintesi
livello: base
minuti: 15
luogo: base
concetti: proprietà delle potenze; funzione esponenziale e suo grafico; definizione di logaritmo; proprietà dei logaritmi; cambiamento di base; tempo di raddoppio; numero e e crescita continua; scale logaritmiche (decibel, magnitudini, pH)
fonti: Matematica di base, dispensa del corso; Unità «Esponenziali e logaritmi» del percorso guidato
c-Mm: 0.387*0.044+0.613*0.028
c-H: 8.314*T/(Mm*g)
c-q3: 1.3
c-m7: 40*q3^7
c-n5: ln(5000/40)/ln(q3)
c-hp: H*ln(2)
---
## Le formule {#formule}

| Argomento | Formula |
|---|---|
| Prodotto e quoziente di potenze | $a^m a^n = a^{m+n}$, $\;a^m/a^n = a^{m-n}$ |
| Potenza di potenza | $(a^m)^n = a^{mn}$ |
| Esponente nullo, negativo, frazionario | $a^0 = 1$, $\;a^{-n} = 1/a^n$, $\;a^{m/n} = \sqrt[n]{a^m}$ |
| Crescita esponenziale | $N(t) = N_0 q^t = N_0 e^{kt}$, $\;q = 1 + r$, $\;k = \ln q$ |
| Definizione di logaritmo | $\log_a b = x \iff a^x = b$ |
| Proprietà dei logaritmi | $\log(xy) = \log x + \log y$, $\;\log(x/y) = \log x - \log y$, $\;\log x^k = k\log x$ |
| Cambiamento di base | $\log_a b = \log_c b/\log_c a$ |
| Tempo di raddoppio | $t_2 = \ln 2/\ln q \approx 70/r\%$ |
| Tempo di dimezzamento | $t_{1/2} = \ln 2/\ln(1/q)$ |
| Numero $e$ | $e = \lim_{n\to\infty}(1 + 1/n)^n \approx 2{,}71828$ |
| Atmosfera isoterma | $p = p_0 e^{-h/H}$, $\;H = RT/(Mg)$ |
| Legge di Beer e Lambert | $I = I_0 e^{-\tau}$ |
| Modello logistico | $N(t) = K/\left(1 + \frac{K - N_0}{N_0}e^{-rt}\right)$ |

## Le idee in poche righe {#idee}

Nella crescita lineare si aggiunge la stessa quantità a intervalli uguali; in quella esponenziale si moltiplica per lo stesso fattore. Un fenomeno è esponenziale quando la sua variazione è proporzionale alla quantità presente: alghe, nuclei radioattivi, pressione dell'aria in quota, luce nella polvere. Il logaritmo risponde alla domanda inversa della potenza, cioè quale esponente dà un certo risultato, e trasforma i prodotti in somme. Il numero $e$ è la base naturale della crescita continua. Nessuna crescita è esponenziale per sempre: risorse, piccoli numeri e cambiamenti delle condizioni la frenano.

## I numeri di {{pianeta}} {#numeri}

- Pressione alla superficie: circa {{pPa|0}} Pa; altezza di scala dell'atmosfera: circa {{H|0}} m.
- Alghe delle serre: crescita del 30% al giorno, tempo di raddoppio di circa 2,6 giorni.
- Stella vista dal pianeta: flusso {{flux|2}} volte quello del Sole sulla Terra, magnitudine più brillante di circa 0,7.

## Tre domande e il metodo per ciascuna {#domande}

Quasi tutti i problemi di questo pianeta si riducono a una di tre domande. Riconoscere quale si sta ponendo permette di scegliere subito lo strumento.

**Quanto diventa?** Si conoscono la quantità iniziale, il fattore per intervallo e il numero di intervalli; si cerca la quantità finale. Basta una potenza. Quaranta grammi di alghe che crescono del 30% al giorno diventano, dopo una settimana, $40 \cdot 1{,}3^7 \approx {{m7|0}}$ grammi. Nessun logaritmo è necessario.

**Quando arriva?** Si conoscono la quantità iniziale, il fattore e la quantità finale; si cerca il tempo. L'incognita è all'esponente e serve il logaritmo. Le stesse alghe superano i cinque chilogrammi quando $1{,}3^n = 125$, cioè dopo $n = \ln 125/\ln 1{,}3 \approx {{n5|1}}$ giorni. Lo stesso schema risponde a domande come «a quale quota la pressione si dimezza?»: con l'altezza di scala di {{pianeta}} la risposta è $H\ln 2 \approx {{hp|0}}$ metri.

**Con che ritmo?** Si conoscono due misure e l'intervallo che le separa; si cercano il fattore o il tempo di raddoppio. Si calcola il rapporto, se ne prende la radice con indice uguale al numero di intervalli per avere il fattore unitario, e il logaritmo del fattore dà il ritmo continuo. È il calcolo del diario della vasca, dove due pesate a due giorni di distanza bastano per una prima previsione.

Una quarta domanda, meno frequente, riguarda il confronto: quando una crescita supera un'altra? Si scrive la disuguaglianza fra le due espressioni, si dividono i due membri per raccogliere i fattori in una sola potenza e si applica il logaritmo, ricordando di invertire il verso se la base è minore di 1.

## La mappa dei concetti {#mappa}

1. **Potenze ed esponenti** (capitolo «Crescere per moltiplicazione»): dal prodotto ripetuto agli esponenti reali.
2. **Funzione esponenziale**: a passi uguali, fattori uguali; tempo di raddoppio costante.
3. **Logaritmo** (capitolo «Il logaritmo, l'esponente che si cerca»; dimostrazioni): definizione, proprietà, cambiamento di base, equazioni.
4. **Numero e e crescita continua** (capitolo sul numero $e$): interesse composto, pendenza, atmosfera, luce.
5. **Dati e grafici** (registro della serra, dadi radioattivi, diario): rapporti costanti, grafici semilogaritmici.
6. **Scale logaritmiche** (dialogo): magnitudini, decibel, pH.
7. **Storia e strumenti** (tavole di Napier e Briggs, regolo calcolatore).
8. **Applicazioni e limiti** (perdita della cupola, scorte della colonia, ponte fra discipline, limiti del modello).

## Le trappole {#trappole}

- Sommare percentuali successive invece di moltiplicare i fattori.
- Credere che dopo due tempi di dimezzamento non resti nulla.
- Scrivere $\log(x + y) = \log x + \log y$.
- Calcolare il logaritmo di zero o di un numero negativo.
- Leggere un asse logaritmico come un asse lineare.
- Estrapolare una crescita esponenziale oltre i limiti delle risorse.

## Domanda di controllo {#controllo}

::: esercizio Una riga per riconoscere [base]
Come si riconosce, da una tabella di misure fatte a intervalli uguali, se una crescita è lineare o esponenziale?
>>> soluzione
Si calcolano le differenze e i rapporti fra misure successive: se le differenze sono costanti la crescita è lineare, se lo sono i rapporti è esponenziale.
:::

::: esercizio Quale domanda? [base]
Per ciascun problema indica se chiede «quanto diventa», «quando arriva» o «con che ritmo»: a) dopo quanti anni resta un quarto del potassio 40 di una lava; b) quanta luce attraversa uno strato di polvere di spessore ottico 2; c) qual è il tasso di crescita di una coltura che passa da 12 a 30 grammi in tre giorni.
>>> soluzione
a) «Quando arriva»: due tempi di dimezzamento, ricavati con il logaritmo. b) «Quanto diventa»: la frazione trasmessa è $e^{-2} \approx 0{,}14$. c) «Con che ritmo»: il fattore giornaliero è $(30/12)^{1/3} \approx 1{,}36$, cioè una crescita di circa il 36% al giorno.
:::

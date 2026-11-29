---
id: m08
titolo: Il rivelatore che ignorava la lampada
sottotitolo: Errore discusso nel relitto di Orava, davanti al rivelatore di fiamma del suo vano motori, sull'idea che una luce più intensa debba strappare a un metallo elettroni più energetici, sulla lampada rossa potentissima che il rivelatore ignora e sulla piccola lampada ultravioletta che lo fa scattare, sull'energia che secondo la fisica classica dovrebbe accumularsi con il tempo e sul ritardo che nessuno ha mai misurato
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: effetto fotoelettrico; energia e quantità di moto del fotone; radiazione di corpo nero e ipotesi di Planck
fonti: Libro della galassia, capitolo «Fotoni ed energia quantizzata», paragrafo «La crisi della fisica classica e la nascita dei quanti», sezione «Effetto fotoelettrico: energia discreta della radiazione»
---
## Il vano motori {#vano}

Il relitto di Orava è un vecchio veicolo da carico che i coloni di {{colonia}} smontano pezzo per pezzo per recuperarne i ricambi. Nel vano motori c'è ancora il rivelatore di fiamma, un piccolo tubo di vetro speciale con dentro un catodo metallico e un anodo, collegato a un circuito che fa scattare l'allarme quando nel tubo passa corrente. Hye-jin Yoon vuole sapere se funziona ancora, e Ottavia Carrara propone di provarlo con la lampada da lavoro più potente del relitto, un faro rosso da cento watt. Lo puntano sul tubo da pochi centimetri. Il rivelatore resta muto.

Hye-jin prende allora dalla cassetta degli attrezzi una piccola lampada ultravioletta per controllare le guarnizioni, da pochi watt, e la accende a un metro di distanza. L'allarme scatta subito.

## L'errore {#errore}

Ottavia pensava che una luce più intensa portasse più energia a ogni elettrone del catodo, e che quindi prima o poi qualcuno sarebbe stato strappato via. È il ragionamento della fisica classica, in cui la luce è un'onda e l'intensità misura l'ampiezza del campo elettrico che scuote gli elettroni: un campo più forte li scuote di più. L'esperimento del relitto lo smentisce in due modi: il faro rosso intensissimo non estrae nessun elettrone, mentre la lampada ultravioletta debole ne estrae subito.

## La spiegazione {#spiegazione}

Nel 1905 Einstein propose che la luce trasferisca la sua energia in pacchetti, i fotoni, ciascuno con energia $h\nu$, e che ogni elettrone del metallo assorba un solo fotone alla volta. Per uscire dal metallo, l'elettrone deve spendere un'energia minima, il lavoro di estrazione $\phi$, e l'energia che gli resta diventa energia cinetica:

$$K_{\max} = h\nu - \phi.$$

Il catodo del rivelatore ha un lavoro di estrazione di circa 4,5 elettronvolt. Un fotone rosso da 650 nanometri porta soltanto $1240/650 \approx 1{,}9$ eV, troppo poco: nessun elettrone esce, per quanti fotoni rossi arrivino. Un fotone ultravioletto da 254 nanometri porta circa 4,9 eV, più del lavoro di estrazione, e l'elettrone esce con un'energia cinetica massima di circa 0,4 eV. L'intensità della luce decide quanti fotoni arrivano ogni secondo, e quindi quanti elettroni escono; la frequenza decide l'energia di ciascun fotone, e quindi se un elettrone può uscire e con quale energia.

## Un secondo equivoco {#secondo}

Ottavia obietta che forse il faro rosso, lasciato acceso più a lungo, avrebbe alla fine estratto qualche elettrone, perché l'energia avrebbe avuto il tempo di accumularsi. Anche questo è un ragionamento classico, e i conti mostrano dove porta. Con una luce debole, che porta un centesimo di watt per metro quadrato, un singolo atomo del catodo, che occupa una superficie di circa $10^{-19}$ metri quadrati, riceverebbe $10^{-21}$ watt; per accumulare 4,5 eV, cioè $7{,}2 \times 10^{-19}$ joule, gli servirebbero circa 720 secondi, una dozzina di minuti. Le misure mostrano invece che, sopra la soglia, gli elettroni escono entro pochi miliardesimi di secondo anche con luce debolissima: il primo fotone che arriva può estrarre subito un elettrone. Sotto la soglia, nessuna attesa fa uscire elettroni.

## L'eccezione dei laser {#laser}

Hye-jin precisa che la regola di un fotone per elettrone ha un'eccezione. Con i laser a impulsi più intensi, i fotoni sono così fitti che un elettrone può assorbirne due o più quasi nello stesso istante e sommarne le energie. Questo assorbimento a più fotoni richiede intensità miliardi di volte maggiori di quelle di un faro da lavoro, ed è un fenomeno ben diverso dall'accumulo lento immaginato da Ottavia, perché i fotoni vanno assorbiti insieme, entro un tempo brevissimo.

## La curva del tubo {#curva}

Per convincere Ottavia, Hye-jin collega il tubo a un alimentatore regolabile e misura la corrente mentre cambia la tensione dell'anodo, con la lampada ultravioletta accesa. Con l'anodo positivo la corrente sale e poi si stabilizza: tutti gli elettroni estratti vengono raccolti, e la corrente di saturazione misura quanti ne escono ogni secondo. Rendendo l'anodo negativo, la corrente cala, perché gli elettroni più lenti vengono respinti, e si annulla a circa $-0{,}4$ V, quando anche i più veloci tornano indietro.

Hye-jin ripete la misura allontanando la lampada fino a dimezzarne l'intensità sul tubo. La corrente di saturazione si dimezza, mentre il punto in cui la corrente si annulla resta esattamente lo stesso. Poi sostituisce il filtro della lampada con uno che lascia passare una riga a lunghezza d'onda più corta, e il punto d'annullamento si sposta verso tensioni più negative. Il grafico che ne risulta, con curve di altezze diverse che si annullano nello stesso punto per lo stesso colore, è la firma dell'effetto fotoelettrico: l'altezza dipende dall'intensità, il punto d'arresto dalla frequenza.

## Perché il rivelatore era stato scollegato {#scollegato}

Sul registro di bordo del relitto Hye-jin trova una nota: il rivelatore era stato scollegato poco dopo l'atterraggio perché dava falsi allarmi nelle ore di luce. Ora la ragione è chiara. Sulla Terra i rivelatori di questo tipo sono ciechi alla luce del Sole, perché l'ozono dell'alta atmosfera assorbe quasi tutto l'ultravioletto più energetico, e i soli fotoni capaci di attivarli vengono dalle fiamme. Su {{pianeta}} l'aria d'anidride carbonica è priva di ozono e lascia arrivare al suolo una parte dell'ultravioletto della stella, e la luce del giorno basta a far scattare il rivelatore.

## Riassunto {#riassunto}

Nell'effetto fotoelettrico ogni elettrone assorbe un fotone, e può uscire dal metallo soltanto se l'energia del fotone supera il lavoro di estrazione; l'energia cinetica massima è $h\nu - \phi$. L'intensità della luce decide il numero degli elettroni estratti, la frequenza decide se escono e con quale energia. Per questo un faro rosso da cento watt lascia muto un rivelatore che una piccola lampada ultravioletta fa scattare subito. Gli elettroni escono senza ritardo misurabile, contro la previsione classica di un accumulo lento. L'assorbimento di più fotoni insieme richiede le intensità dei laser a impulsi. Un rivelatore di fiamma progettato per la Terra dà falsi allarmi su un pianeta senza ozono.

## Domande di controllo {#controllo}

::: esercizio La soglia del catodo [base]
Qual è la lunghezza d'onda massima che può estrarre elettroni da un catodo con lavoro di estrazione 4,5 eV?
>>> soluzione
$\lambda_{\max} = 1240/4{,}5 \approx 276$ nm, nell'ultravioletto.
:::

::: esercizio Il doppio dell'intensità [base]
Se si raddoppia l'intensità della lampada ultravioletta, che cosa cambia nella corrente del rivelatore e nell'energia massima degli elettroni?
>>> soluzione
La corrente raddoppia, perché arrivano il doppio dei fotoni; l'energia massima resta 0,4 eV, perché ogni fotone ha la stessa energia.
:::

::: esercizio La velocità degli elettroni [medio]
Con quale velocità massima escono gli elettroni estratti dalla luce a 254 nm?
>>> soluzione
$K = 0{,}4$ eV $= 6{,}4 \times 10^{-20}$ J, e $v = \sqrt{2K/m} = \sqrt{2 \times 6{,}4 \times 10^{-20}/9{,}11 \times 10^{-31}} \approx 3{,}7 \times 10^{5}$ m/s.
:::

::: esercizio La tensione d'arresto [medio]
Quale tensione negativa applicata all'anodo fermerebbe anche gli elettroni più veloci?
>>> soluzione
Serve $eV_a = K_{\max}$, quindi $V_a \approx 0{,}4$ V: il valore della tensione d'arresto in volt coincide con l'energia cinetica massima in elettronvolt.
:::

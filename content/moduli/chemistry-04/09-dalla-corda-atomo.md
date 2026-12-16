---
id: m09
titolo: Dalla corda all'atomo
sottotitolo: Ricavare i livelli di una particella in una scatola e quelli dell'atomo di Bohr dall'ipotesi di de Broglie, e mettere alla prova il risultato con le molecole colorate
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: sito:abbandonato
concetti: particella in una scatola; lunghezza d'onda di de Broglie; modello di Bohr; livelli energetici e transizioni; energia di ionizzazione
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 7, esempio sul beta-carotene; H. Kuhn, A quantum-mechanical theory of light absorption of organic dyes and similar compounds, Journal of Chemical Physics 17 (1949) 1198-1212; E. Tiesinga e altri, CODATA recommended values of the fundamental physical constants 2018, Reviews of Modern Physics 93 (2021) 025010; Libro della galassia, capitolo «Livelli atomici e spettri», riquadro «Il calcolo di Bohr»
---
## Che cosa si vuole dimostrare {#obiettivo}

Nell'officina abbandonata della prima base di {{pianeta}}, che la scuola usa come aula per le lezioni all'aperto, una lavagna di ardesia è sopravvissuta a tutto. Raffaele Gentile vi scrive tre obiettivi. Ricavare i livelli di energia di una particella chiusa in una scatola usando soltanto l'ipotesi di de Broglie e l'idea di onda stazionaria. Ricavare con lo stesso ragionamento i raggi e le energie dell'atomo di Bohr, fino al valore numerico della costante di Rydberg. Mettere alla prova il primo risultato su molecole reali, per vedere dove funziona e dove no. La dimostrazione richiede soltanto l'algebra e qualche nozione di meccanica; il suo pregio è mostrare da dove vengono i numeri interi della spettroscopia.

## Primo passo: le onde stazionarie {#onde}

Si considera una particella che può muoversi lungo un segmento di lunghezza $L$, con pareti che non può oltrepassare, e nessuna forza all'interno. Se alla particella è associata un'onda, l'onda deve annullarsi sulle pareti, come una corda fissata ai due estremi. Le onde che rispettano questa condizione contengono un numero intero di mezze lunghezze d'onda:

$$L = n\,\frac{\lambda_n}{2}\qquad\Longrightarrow\qquad \lambda_n = \frac{2L}{n},\qquad n = 1, 2, 3, \dots$$

Il caso $n = 0$ è escluso, perché corrisponderebbe a un'onda identicamente nulla, cioè all'assenza della particella.

## Secondo passo: dalla lunghezza d'onda all'energia {#energia}

Per de Broglie la quantità di moto vale $p = h/\lambda$, quindi $p_n = nh/(2L)$. All'interno della scatola l'energia è tutta cinetica, $E = p^2/(2m)$:

$$E_n = \frac{p_n^2}{2m} = \frac{n^2h^2}{8mL^2}.$$

Il risultato coincide con la soluzione esatta dell'equazione di Schrödinger per lo stesso problema. Contiene tre conseguenze. I livelli crescono come $n^2$. Sono tanto più distanti quanto più la particella è leggera e la scatola stretta. Il livello più basso ha energia diversa da zero, l'energia di punto zero: una particella confinata non può essere ferma. Per un elettrone in una scatola di un nanometro il primo livello vale circa 0,376 elettronvolt; in una scatola di mezzo nanometro, quattro volte di più.

## Terzo passo: l'orbita come onda chiusa {#bohr}

Per l'atomo di idrogeno si suppone, con Bohr, che l'elettrone percorra un'orbita circolare di raggio $r$ attorno al protone. L'onda associata deve richiudersi dopo un giro, e la circonferenza deve contenere un numero intero di lunghezze d'onda:

$$2\pi r = n\lambda = \frac{nh}{m_ev}\qquad\Longrightarrow\qquad m_evr = n\hbar.$$

La seconda condizione viene dalla meccanica: l'attrazione elettrica fornisce la forza centripeta,

$$\frac{e^2}{4\pi\varepsilon_0r^2} = \frac{m_ev^2}{r}.$$

Ricavando $v = n\hbar/(m_er)$ dalla prima e sostituendo nella seconda si ottiene

$$r_n = n^2\,\frac{4\pi\varepsilon_0\hbar^2}{m_ee^2} = n^2a_0.$$

L'energia totale è la somma della cinetica e della potenziale. Dall'equilibrio delle forze la cinetica vale metà del valore assoluto della potenziale, e la somma è

$$E_n = -\frac{e^2}{8\pi\varepsilon_0r_n} = -\frac{m_ee^4}{8\varepsilon_0^2h^2}\cdot\frac{1}{n^2}.$$

## Quarto passo: i numeri {#numeri}

Con i valori delle costanti fondamentali il raggio di Bohr vale $a_0 \simeq 5{,}2918\cdot10^{-11}$ metri e l'energia dello stato fondamentale $E_1 \simeq -2{,}1799\cdot10^{-18}$ joule, cioè $-13{,}606$ elettronvolt. Dividendo il valore assoluto per $hc$ si ottiene la costante di Rydberg per un nucleo infinitamente pesante, $R_\infty \simeq 1{,}09737\cdot10^{7}$ per metro.

Il protone non è infinitamente pesante, e l'elettrone e il protone ruotano attorno al loro centro di massa. La correzione si fa sostituendo la massa dell'elettrone con la massa ridotta del sistema, cioè dividendo per $1 + m_e/m_p$: si ottiene $R_\mathrm{H} \simeq 1{,}09678\cdot10^{7}$ per metro, il valore che le righe della stella hanno dato nel modulo sui dati dell'osservatorio. Una costante misurata dagli spettroscopisti con sei cifre esce da un calcolo che usa soltanto la massa e la carica dell'elettrone, la massa del protone, la costante di Planck, la velocità della luce e la costante dielettrica del vuoto.

## Che cosa la dimostrazione lascia aperto {#aperto}

Il secondo risultato va letto con cautela. Il ragionamento usa orbite circolari, una velocità e un raggio definiti nello stesso istante, cioè proprio ciò che il principio di indeterminazione esclude. Che le energie risultino esatte è in parte una fortuna del potenziale coulombiano: l'equazione di Schrödinger, risolta senza orbite, dà le stesse energie con una descrizione completamente diversa dello stato, in cui lo stato fondamentale ha momento angolare nullo e non $\hbar$. La dimostrazione rende plausibili i livelli e la costante di Rydberg; non rende vera l'immagine dell'elettrone che gira.

## Una prova con le molecole colorate {#coloranti}

Il primo risultato si può mettere alla prova sulle molecole con una catena di atomi di carbonio legati alternativamente da legami singoli e doppi. In queste molecole alcuni elettroni, detti elettroni pi greco, si muovono lungo tutta la catena, e il modello più semplice li tratta come particelle in una scatola lunga quanto la catena. Con $N$ elettroni pi greco, sistemati due per livello, l'ultimo livello occupato è $n = N/2$, e il primo salto permesso porta un elettrone al livello successivo:

$$\Delta E = \frac{(N+1)\,h^2}{8m_eL^2}.$$

Per il butadiene, con quattro elettroni pi greco e una scatola di circa 0,56 nanometri, il modello prevede un assorbimento intorno a 207 nanometri; il valore misurato è di circa 217. Per l'esatriene, con sei elettroni e una scatola di 0,84 nanometri, prevede circa 330 nanometri, contro circa 260 misurati. Per il beta-carotene, con ventidue elettroni, prevede oltre 1300 nanometri, mentre la molecola assorbe nel blu, intorno a 450.

Il modello coglie dunque la tendenza, perché catene più lunghe assorbono a lunghezze d'onda maggiori, e sbaglia sempre di più al crescere della catena. La ragione è chimica: nelle catene lunghe i legami singoli e doppi restano di lunghezza diversa, e gli elettroni incontrano lungo la catena una successione di piccole barriere invece di un fondo piatto. Hans Kuhn mostrò alla fine degli anni quaranta che il modello funziona molto meglio per una famiglia di coloranti, le cianine, in cui i legami della catena hanno tutti la stessa lunghezza. È una lezione generale sulle dimostrazioni: un risultato esatto per un modello è una previsione per la natura soltanto nella misura in cui il modello le somiglia.

## Domande {#esercizi}

::: esercizio Una scatola più stretta [base]
Calcola l'energia del primo livello e del salto dal primo al secondo per un elettrone in una scatola di 0,5 nanometri. A quale lunghezza d'onda corrisponde il salto?
>>> soluzione
$E_1 = 0{,}376 \times 4 \approx 1{,}50$ elettronvolt; il salto vale $3E_1 \approx 4{,}51$ elettronvolt, cioè circa 275 nanometri, nell'ultravioletto.
:::

::: esercizio La velocità nella prima orbita [medio]
Usa $m_evr = \hbar$ con $r = a_0$ per calcolare la velocità dell'elettrone nella prima orbita di Bohr. Quale frazione della velocità della luce rappresenta?
>>> soluzione
$v = \hbar/(m_ea_0) \approx 1{,}055\cdot10^{-34}/(9{,}109\cdot10^{-31} \times 5{,}29\cdot10^{-11}) \approx 2{,}19\cdot10^{6}$ metri al secondo, circa 1/137 della velocità della luce.
:::

::: esercizio Lo ione elio [medio]
Ripeti il calcolo di Bohr per lo ione $\mathrm{He^+}$, in cui il nucleo ha carica $2e$. Come cambiano il raggio della prima orbita e l'energia dello stato fondamentale?
>>> soluzione
Sostituendo $e^2$ con $2e^2$ nell'attrazione, il raggio diventa $a_0/2$, circa 26,5 picometri, e l'energia quattro volte più negativa, circa $-54{,}4$ elettronvolt.
:::

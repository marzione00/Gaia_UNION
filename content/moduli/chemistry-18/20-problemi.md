---
id: m20
titolo: Problemi
sottotitolo: Diciassette problemi su tre livelli, dalla frazione di molecole attive ai grafici di Arrhenius, dai confronti fra due temperature alla regola dei dieci gradi, dai catalizzatori alle prove di stabilità, con i numeri degli impianti di {{colonia}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: barriera di energia; energia di attivazione; distribuzione delle energie molecolari; equazione di Arrhenius; fattore preesponenziale; grafico di Arrhenius; confronto fra due temperature; regola dei dieci gradi; catalizzatori; catalisi eterogenea; enzimi; ordini di grandezza
fonti: problemi originali scritti per questo pianeta; relazioni fra costanti, temperature ed energie di attivazione da P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17D; Libro della galassia, capitolo «Temperatura e attivazione», esercizi
---
## I dati {#dati}

Nei problemi si usa il valore 8,314 joule per mole e per kelvin della costante dei gas. L'energia termica molare $RT$ vale 2,44 kilojoule per mole a 293 kelvin. La temperatura, nell'equazione di Arrhenius, è sempre in kelvin. Dove non è detto altro, il fattore preesponenziale si considera indipendente dalla temperatura nell'intervallo considerato.

## Come affrontarli {#metodo}

Conviene stabilire se si cerca un rapporto fra velocità, un'energia di attivazione o una temperatura. Per i rapporti si usa la forma a due temperature; per le energie di attivazione, la pendenza di un grafico o due punti; per le temperature, la stessa formula risolta rispetto all'incognita. Il controllo finale è sempre lo stesso: un esponente oltre cinquanta in valore assoluto indica un errore di unità.

## Livello base {#base}

::: esercizio La frazione attiva [base]
Quale frazione di molecole supera una barriera di 45 kilojoule per mole a 298 kelvin?
>>> soluzione
$e^{-45\,000/(8{,}314 \times 298)} = e^{-18{,}2} \approx 1{,}3 \times 10^{-8}$, cioè una su settantasette milioni.
:::

::: esercizio Le due barriere [base]
Una reazione ha energia di attivazione diretta di 55 e inversa di 88 kilojoule per mole. Quanto vale l'entalpia di reazione?
>>> soluzione
$55 - 88 = -33$ kilojoule per mole: la reazione è esotermica.
:::

::: esercizio L'energia dalla pendenza [base]
Un grafico di Arrhenius ha pendenza $-6000$ kelvin. Quanto vale l'energia di attivazione?
>>> soluzione
$6000 \times 8{,}314 = 49\,900$ joule per mole, cioè circa 50 kilojoule per mole.
:::

::: esercizio Il fattore per dieci gradi [base]
Con $E_a = 40$ kilojoule per mole, di quanto accelera una reazione fra 293 e 303 kelvin?
>>> soluzione
$\exp[(40\,000/8{,}314)(1/293 - 1/303)] = e^{0{,}542} = 1{,}72$ volte.
:::

::: esercizio Il catalizzatore e l'equilibrio [base]
Un catalizzatore accelera la reazione diretta di cinquanta volte. Che cosa fa alla reazione inversa e alla costante di equilibrio?
>>> soluzione
Accelera anche l'inversa di cinquanta volte; la costante di equilibrio, che è il loro rapporto, resta invariata.
:::

## Livello medio {#medio}

::: esercizio Il salto di temperatura [medio]
Con $E_a = 60$ kilojoule per mole, a quale temperatura una reazione va cinque volte più in fretta che a 293 kelvin?
>>> soluzione
$1/T = 1/293 - (8{,}314 \times 1{,}609)/60\,000 = 3{,}190 \times 10^{-3}$, cioè $T = 313$ kelvin, venti gradi in più.
:::

::: esercizio Il raffreddamento della scorta [medio]
Con $E_a = 75$ kilojoule per mole, di quante volte rallenta una reazione passando da 350 a 330 kelvin?
>>> soluzione
$\exp[(75\,000/8{,}314)(1/350 - 1/330)] = e^{-1{,}56} = 0{,}21$: rallenta di 4,8 volte.
:::

::: esercizio L'energia da due punti [medio]
Una costante vale $2{,}0 \times 10^{-3}$ al secondo a 290 kelvin e $6{,}0 \times 10^{-3}$ a 300. Quanto vale l'energia di attivazione?
>>> soluzione
$E_a = R\ln 3/(1/290 - 1/300) = 8{,}314 \times 1{,}099/(1{,}149 \times 10^{-4}) \approx 79{,}5$ kilojoule per mole.
:::

::: esercizio Il guadagno del catalizzatore [medio]
Un catalizzatore abbassa la barriera di 20 kilojoule per mole. Di quante volte accelera la reazione a 300 kelvin?
>>> soluzione
$e^{20\,000/(8{,}314 \times 300)} = e^{8{,}02} \approx 3000$ volte.
:::

::: esercizio La superficie del pianeta [medio]
Con $E_a = 55$ kilojoule per mole, di quante volte è più lenta una reazione a 250 kelvin rispetto a 300?
>>> soluzione
$\exp[(55\,000/8{,}314)(1/250 - 1/300)] = e^{4{,}41} = 82$: ottantadue volte più lenta.
:::

::: esercizio La regola che sbaglia [medio]
Con $E_a = 100$ kilojoule per mole a 293 kelvin, di quanto accelera la reazione in dieci gradi? La regola del raddoppio è adeguata?
>>> soluzione
$\exp[(100\,000/8{,}314)(1/293 - 1/303)] = e^{1{,}354} = 3{,}9$ volte: la regola del raddoppio sottostima di un fattore due.
:::

::: esercizio La sensibilità per grado [medio]
Con $E_a = 70$ kilojoule per mole a 320 kelvin, di che percentuale cambia la costante per ogni grado?
>>> soluzione
$\Delta k/k \approx E_a/(RT^2) = 70\,000/(8{,}314 \times 320^2) = 0{,}082$: dell'otto per cento circa.
:::

::: esercizio Il tempo di ciclo [medio]
Un ciclo dura dodici ore a 310 kelvin, con $E_a = 65$ kilojoule per mole. Quanto dura a 325 kelvin?
>>> soluzione
$\exp[(65\,000/8{,}314)(1/310 - 1/325)] = e^{1{,}164} = 3{,}2$: il ciclo scende a 3,7 ore.
:::

## Livello avanzato {#avanzato}

::: esercizio La prova accelerata [avanzato]
Un prodotto perde il dieci per cento in tre mesi a 45 gradi. Con $E_a = 85$ kilojoule per mole, quanto impiega a perdere il dieci per cento a 5 gradi?
>>> soluzione
$\ln(k_5/k_{45}) = (85\,000/8{,}314)(1/318 - 1/278) = -4{,}62$, rapporto 0,0099: impiega cento volte tanto, cioè circa venticinque anni.
:::

::: esercizio Due reazioni in competizione [avanzato]
La reazione voluta ha $E_a = 60$ e la secondaria $E_a = 95$ kilojoule per mole. Passando da 320 a 340 kelvin, come cambia il rapporto fra le due velocità?
>>> soluzione
La voluta accelera di $e^{1{,}325} = 3{,}76$, la secondaria di $e^{2{,}098} = 8{,}15$: il rapporto peggiora di 2,2 volte, cioè la selettività cala.
:::

::: esercizio Catalizzatore o riscaldamento [avanzato]
Un catalizzatore abbassa la barriera di 18 kilojoule per mole. Partendo da 300 kelvin con $E_a = 80$ kilojoule per mole, quanti gradi di riscaldamento darebbero lo stesso guadagno?
>>> soluzione
Il catalizzatore dà $e^{18\,000/(8{,}314 \times 300)} = e^{7{,}22} = 1370$. Per lo stesso fattore: $1/T = 1/300 - (8{,}314 \times 7{,}22)/80\,000 = 2{,}583 \times 10^{-3}$, cioè $T = 387$ kelvin, ottantasette gradi in più.
:::

::: esercizio La media che inganna [avanzato]
Un materiale è esposto metà del tempo a 280 e metà a 320 kelvin, con $E_a = 70$ kilojoule per mole. La velocità media è maggiore o minore di quella calcolata alla temperatura media di 300 kelvin? Di quante volte?
>>> soluzione
Rispetto a 300 kelvin, la costante vale 0,13 a 280 e 5,8 a 320: la media è 3,0, contro 1 a temperatura media. La velocità media è quindi tre volte maggiore di quella calcolata alla media delle temperature.
:::

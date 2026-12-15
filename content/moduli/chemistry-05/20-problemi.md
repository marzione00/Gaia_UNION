---
id: m20
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dalla legge di Moseley alle configurazioni di atomi e ioni, dalla carica efficace agli andamenti di raggi, energie ed elettronegatività
tipo: problemi
livello: applica
minuti: 85
luogo: base
concetti: numero atomico e legge di Moseley; carica nucleare efficace e regole di Slater; principio di Aufbau e regola di Madelung; regola di Hund; configurazioni elettroniche degli atomi; configurazioni degli ioni; paramagnetismo e diamagnetismo; raggio atomico; raggio ionico e serie isoelettroniche; contrazione dei lantanoidi; energia di ionizzazione; energie di ionizzazione successive; affinità elettronica; elettronegatività; ordini di grandezza
fonti: problemi originali scritti per questo pianeta; energie di ionizzazione e affinità elettroniche da A. Kramida, Yu. Ralchenko, J. Reader e NIST ASD Team, NIST Atomic Spectra Database, versione 5; raggi ionici da R. D. Shannon, Acta Crystallographica A 32 (1976) 751-767; Libro della galassia, capitolo «Periodicità e carica efficace», esercizi
---
## I dati {#dati}

Legge di Moseley per la riga $\mathrm{K}\alpha$: $E \simeq 10{,}2\un{eV}\,(Z-1)^2$. Energia di un elettrone in un orbitale idrogenoide: $E = -13{,}6\un{eV}\,Z_\mathrm{eff}^2/n^2$. Regole di Slater: 0,35 per ogni altro elettrone dello stesso gruppo, 0,30 nel gruppo $(1s)$; 0,85 per ogni elettrone del guscio $n - 1$; 1,00 per ogni elettrone più interno; per gli elettroni $d$ e $f$, 1,00 per tutti gli elettroni dei gruppi precedenti. Momento di solo spin: $\mu = \sqrt{n(n+2)}\,\mu_\mathrm{B}$. Un elettronvolt per atomo corrisponde a 96,485 kilojoule per mole; un hartree vale 27,211 elettronvolt.

## Come lavorare {#metodo}

I problemi di questo pianeta chiedono quasi sempre di passare dalla posizione di un elemento nella tavola alla sua configurazione, e dalla configurazione alle proprietà. Conviene scrivere sempre la configurazione completa prima di rispondere, con il nocciolo del gas nobile precedente, e indicare quali elettroni sono di valenza. Per gli ioni dei metalli di transizione, si tolgono prima gli elettroni del guscio con $n$ più alto. Quando un problema chiede un confronto, conviene chiedersi se gli elementi stanno nello stesso periodo, nello stesso gruppo o in una serie isoelettronica: ciascun caso ha la sua regola.

Due controlli aiutano. Una carica efficace per un elettrone esterno è sempre compresa fra uno e qualche unità; un valore maggiore della carica del nucleo o minore di uno segnala un errore di conteggio. Nelle energie di ionizzazione successive il salto più grande è sempre uno solo, e il suo posto dice il numero di elettroni di valenza.

## Livello base {#base}

::: esercizio Un elemento dai raggi X [base]
Un campione emette una riga $\mathrm{K}\alpha$ di 6,93 keV. Di quale elemento si tratta?
>>> soluzione
$Z - 1 \approx \sqrt{6930/10{,}2} \approx 26{,}1$, quindi $Z = 27$: il cobalto.
:::

::: esercizio Tre configurazioni [base]
Scrivi la configurazione del fosforo, del titanio e del bromo, e conta gli elettroni spaiati.
>>> soluzione
Fosforo $[\mathrm{Ne}]\,3s^2\,3p^3$, tre spaiati. Titanio $[\mathrm{Ar}]\,3d^2\,4s^2$, due spaiati. Bromo $[\mathrm{Ar}]\,3d^{10}\,4s^2\,4p^5$, uno spaiato.
:::

::: esercizio Slater per lo zolfo [base]
Calcola con le regole di Slater la carica efficace di un elettrone $3p$ dello zolfo.
>>> soluzione
Gli altri cinque elettroni del terzo guscio danno 1,75, gli otto del secondo 6,80, i due del primo 2,00: $S = 10{,}55$ e $Z_\mathrm{eff} = 16 - 10{,}55 = 5{,}45$.
:::

::: esercizio Quattro raggi [base]
Ordina per raggio atomico crescente sodio, magnesio, potassio e cloro.
>>> soluzione
Cloro < magnesio < sodio < potassio: nel terzo periodo il raggio diminuisce verso destra, e il potassio ha un guscio in più.
:::

::: esercizio Lo ione nichel [base]
Scrivi la configurazione dello ione $\mathrm{Ni^{2+}}$ e prevedi il suo momento magnetico di solo spin.
>>> soluzione
Il nichel è $[\mathrm{Ar}]\,3d^8\,4s^2$; lo ione perde i due elettroni $4s$ ed è $[\mathrm{Ar}]\,3d^8$, con due elettroni spaiati e un momento di circa 2,83 magnetoni di Bohr.
:::

## Livello medio {#medio}

::: esercizio La carica del potassio [medio]
La prima energia di ionizzazione del potassio vale 4,34 elettronvolt. Ricava la carica efficace dell'elettrone $4s$ con la formula idrogenoide e confrontala con la stima di Slater, 2,20.
>>> soluzione
$Z_\mathrm{eff} = 4\sqrt{4{,}34/13{,}6} \approx 2{,}26$, vicina alla stima di Slater.
:::

::: esercizio Un elemento del terzo periodo [medio]
Un elemento del terzo periodo ha energie di ionizzazione 738, 1451, 7733 e 10 543 kilojoule per mole. Quale elemento è? Quale ione forma?
>>> soluzione
Il salto cade fra la seconda e la terza energia: due elettroni di valenza, gruppo 2. È il magnesio, che forma $\mathrm{Mg^{2+}}$.
:::

::: esercizio La serie del neon [medio]
Ordina per raggio decrescente gli ioni $\mathrm{N^{3-}}$, $\mathrm{O^{2-}}$, $\mathrm{F^-}$, $\mathrm{Na^+}$ e $\mathrm{Mg^{2+}}$, e spiega perché hanno tutti la configurazione del neon.
>>> soluzione
Hanno tutti dieci elettroni, $1s^2\,2s^2\,2p^6$. Il raggio diminuisce al crescere della carica nucleare: $\mathrm{N^{3-}} > \mathrm{O^{2-}} > \mathrm{F^-} > \mathrm{Na^+} > \mathrm{Mg^{2+}}$.
:::

::: esercizio Due momenti magnetici [medio]
Prevedi il momento magnetico di solo spin degli ioni $\mathrm{Mn^{3+}}$ e $\mathrm{Zn^{2+}}$. Quale dei due è diamagnetico?
>>> soluzione
$\mathrm{Mn^{3+}}$ è $[\mathrm{Ar}]\,3d^4$, con quattro elettroni spaiati e circa 4,90 magnetoni di Bohr. $\mathrm{Zn^{2+}}$ è $[\mathrm{Ar}]\,3d^{10}$, con tutti gli elettroni appaiati: è diamagnetico.
:::

::: esercizio Ioni gassosi [medio]
Calcola l'energia necessaria per trasformare una mole di atomi di potassio e una di fluoro, gassosi, in ioni $\mathrm{K^+}$ e $\mathrm{F^-}$ gassosi e lontani, sapendo che l'energia di ionizzazione del potassio vale 419 kilojoule per mole e l'affinità elettronica del fluoro 328. Confrontala con quella della coppia sodio e cloro, 147.
>>> soluzione
$419 - 328 = 91$ kilojoule per mole: meno della coppia sodio e cloro, perché il potassio cede l'elettrone più facilmente del sodio, anche se il fluoro lo accoglie meno volentieri del cloro.
:::

## Livello avanzato {#avanzato}

::: esercizio Mulliken per l'ossigeno [avanzato]
L'ossigeno ha energia di ionizzazione 13,62 elettronvolt e affinità elettronica 1,46. Calcola l'elettronegatività di Mulliken e confrontala con quella del fluoro, 10,41.
>>> soluzione
$(13{,}62 + 1{,}46)/2 \approx 7{,}54$ elettronvolt, meno del fluoro, nello stesso ordine della scala di Pauling, 3,44 contro 3,98.
:::

::: esercizio La ionizzazione dello ione litio [avanzato]
Con la stima variazionale, lo ione $\mathrm{Li^+}$ ha energia $-(3 - 5/16)^2$ hartree. Lo ione $\mathrm{Li^{2+}}$, con un solo elettrone, ha energia $-13{,}6 \times 9$ elettronvolt. Stima la seconda energia di ionizzazione del litio e confrontala con il valore misurato, 75,64 elettronvolt.
>>> soluzione
$\mathrm{Li^+}$: $-7{,}223$ hartree, cioè circa $-196{,}5$ elettronvolt; $\mathrm{Li^{2+}}$: $-122{,}4$ elettronvolt. La differenza vale circa 74,1 elettronvolt, il 2 per cento in meno del valore misurato.
:::

::: esercizio Moseley per il molibdeno [avanzato]
Calcola con la legge di Moseley l'energia della riga $\mathrm{K}\alpha$ del molibdeno, $Z = 42$, e confrontala con il valore misurato, 17,48 keV. Come cambia lo scarto rispetto al rame, dove vale lo 0,6 per cento?
>>> soluzione
$10{,}2 \times 41^2 \approx 17{,}15$ keV, l'1,9 per cento in meno del valore misurato. Lo scarto cresce con $Z$, perché la schermatura reale e gli effetti relativistici si allontanano dalle ipotesi del modello.
:::

::: esercizio La contrazione [avanzato]
Supponi che il raggio degli ioni trivalenti diminuisca in modo uniforme dal lantanio, 103 picometri, al lutezio, 86, in quattordici passi. Stima il raggio dello ione gadolinio, sette passi dopo il lantanio, e confrontalo con il valore tabulato, 93,8.
>>> soluzione
Ogni passo riduce il raggio di circa 1,21 picometri; dopo sette passi $103 - 8{,}5 \approx 94{,}5$ picometri, vicino al valore tabulato.
:::

::: esercizio Il platino [avanzato]
Stima la velocità di un elettrone $1s$ del platino, $Z = 78$, in frazione della velocità della luce, e il fattore relativistico $\gamma$. Di quanto si contrae, in proporzione, il raggio del suo orbitale?
>>> soluzione
$v/c \approx 78/137 \approx 0{,}57$; $\gamma \approx 1{,}22$; il raggio si riduce del fattore $1/\gamma$, cioè di circa il 18 per cento.
:::

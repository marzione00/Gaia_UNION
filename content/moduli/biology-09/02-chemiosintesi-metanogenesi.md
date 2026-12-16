---
id: m02
titolo: Energia chimica nel buio
sottotitolo: Donatori, accettori e il conto della metanogenesi fuori dallo standard
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: chemiosintesi; chemioautotrofi; donatore di elettroni; accettore di elettroni; metanogenesi; acetogenesi; energia di Gibbs in condizioni non standard; legge di Henry; soglia energetica minima; sintrofia
fonti: A. M. Shaw, Astrochemistry, §8.8; B. Schink, Microbiology and Molecular Biology Reviews 61, 262 (1997); Libro della galassia, capitolo «Sorgenti idrotermali e metabolismo primordiale», sezioni Energia chimica nel buio, La metanogenesi fuori dallo standard e Temperatura e favore termodinamico
c-gr: g/9.81
---

La base delle stazioni di {{pianeta}} ospita il laboratorio di geochimica, dove Gunnar Eliasson tiene appesa una sola curva: l'energia della metanogenesi in funzione della pressione di idrogeno.

Il modulo spiega come quella curva si costruisce e perché decide quali organismi vivono dove.

## Donatori e accettori {#donatori}

Ogni reazione che fornisce energia a un chemioautotrofo è un'ossidoriduzione.

Una sostanza, il **donatore di elettroni**, si ossida cedendo elettroni; un'altra, l'**accettore**, si riduce accettandoli.

La differenza fra i potenziali di riduzione stabilisce quanta energia la reazione può fornire:

$$\Delta G = -nF(E_{\text{accettore}} - E_{\text{donatore}}) ,$$

con la costante di Faraday pari a 96 485 coulomb per mole.

| Metabolismo | Donatore | Accettore | Richiede ossigeno |
|---|---|---|---|
| ossidazione dell'idrogeno | H₂ | O₂ | sì |
| ossidazione dei solfuri | H₂S | O₂ oppure nitrato | sì o quasi |
| ossidazione del ferro | Fe²⁺ | O₂ | sì |
| riduzione del solfato | H₂ | solfato | no |
| metanogenesi | H₂ | CO₂ | no |
| acetogenesi | H₂ | CO₂ | no |

Le ultime tre righe sono le sole possibili su un pianeta senza ossigeno libero, e fra queste la metanogenesi e l'acetogenesi usano i due gas che la geologia fornisce in abbondanza.

Il confronto quantitativo chiarisce perché i metanogeni vivano soltanto dove l'ossigeno manca.

A pH 7 i potenziali standard valgono circa meno 0,41 volt per la coppia dell'idrogeno, meno 0,24 per quella fra anidride carbonica e metano, più 0,82 per quella dell'ossigeno.

La metanogenesi trasferisce otto elettroni per molecola di metano:

$$\Delta G = -8 \times 96\,485 \times 0{,}17 = -131 \ \text{kJ/mol} .$$

Le stesse quattro molecole di idrogeno ossidate dall'ossigeno trasferiscono otto elettroni con una differenza di 1,23 volt, cioè circa meno 950 chilojoule per mole, più di sette volte tanto.

## La metanogenesi fuori dallo standard {#fuori}

La reazione dei metanogeni idrogenotrofi si scrive

$$\mathrm{CO_2} + 4\,\mathrm{H_2} \longrightarrow \mathrm{CH_4} + 2\,\mathrm{H_2O} ,$$

e con le energie di Gibbs standard di formazione dà meno 130,6 chilojoule per mole a venticinque gradi.

Il valore standard si riferisce a gas a un bar, condizione lontanissima da qualunque ambiente naturale, dove l'idrogeno è scarso.

Il quoziente di reazione si scrive con le pressioni parziali, e l'attività dell'acqua liquida vale uno:

$$Q = \frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}} \, p_{\mathrm{H_2}}^4} .$$

Per un gas disciolto la pressione da usare è quella con cui la soluzione sarebbe in equilibrio, legata alla concentrazione dalla legge di Henry: a venticinque gradi un litro d'acqua in equilibrio con idrogeno a un bar ne contiene circa 0,78 millimoli.

::: legge Energia di Gibbs della metanogenesi
$$\Delta G = \Delta G^\circ + RT\ln 10 \, \log_{10}\frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}}} - 4RT\ln 10 \, \log_{10} p_{\mathrm{H_2}}$$
A venticinque gradi il fattore $RT\ln 10$ vale 5,71 chilojoule per mole, quindi ogni riduzione di un fattore dieci dell'idrogeno rende l'energia meno negativa di 22,8 chilojoule per mole.
:::

La dipendenza dall'idrogeno è forte perché ne servono quattro molecole, quindi compare alla quarta potenza.

| pH₂ (bar) | ΔG (kJ/mol), con metano e anidride carbonica alla stessa pressione |
|---|---|
| 1 | −130,6 |
| 10⁻² | −85,0 |
| 10⁻³ | −62,1 |
| 10⁻⁴ | −39,3 |
| 10⁻⁵ | −16,5 |
| 10⁻⁶ | +6,4 |

La penultima riga è già sotto la soglia utile, e l'ultima mostra l'inversione: sotto circa due milionesimi di bar la reazione procede al contrario, e il metano tende a reagire con l'acqua producendo idrogeno e anidride carbonica.

## La soglia energetica minima {#soglia}

Una reazione esoergonica è utile a una cellula solo se libera abbastanza energia da essere accoppiata alla sintesi dell'ATP.

Nelle cellule quella sintesi richiede fra cinquanta e settanta chilojoule per mole, e l'ATP sintasi usa il passaggio di tre o quattro protoni.

L'energia minima utilizzabile corrisponde quindi a un protone, cioè circa un terzo di quella necessaria per un ATP: Bernhard Schink, nel 1997, la stimò in circa venti chilojoule per mole, e in alcuni sedimenti sono stati osservati organismi attivi attorno a dieci.

Con metano e anidride carbonica alla stessa pressione, il limite di venti chilojoule per mole si raggiunge per

$$\log_{10} p_{\mathrm{H_2}} = \frac{-130{,}6 + 20}{22{,}83} = -4{,}84 ,$$

cioè una pressione di $1{,}4\times10^{-5}$ bar, corrispondente a una concentrazione disciolta di circa undici nanomoli per litro.

Nei sedimenti terrestri in cui prevale la metanogenesi l'idrogeno disciolto si mantiene proprio attorno a una decina di nanomoli per litro.

Dove c'è solfato, i batteri che lo riducono ricavano più energia da ogni molecola di idrogeno e lo abbassano a uno o due nanomoli per litro, sotto la soglia dei metanogeni.

La competizione per l'idrogeno è quindi una competizione termodinamica, e la vincono gli organismi che riescono a lavorare con la concentrazione più bassa.

## Le sintrofie {#sintrofie}

Il quoziente di reazione lavora per la cellula.

Il metano prodotto si allontana e l'anidride carbonica è spesso abbondante: entrambe le cose rendono il quoziente piccolo e aiutano la reazione.

Lo stesso principio permette ai metanogeni di aiutare altri organismi.

Un batterio che fermenta acidi grassi e libera idrogeno ricava energia solo se l'idrogeno resta scarsissimo; un metanogeno vicino, che lo consuma, rende possibile la sua reazione e ne ricava il proprio nutrimento.

Queste collaborazioni si chiamano **sintrofie**, e il registro dei camini ne riporta due misurate nei biofilm locali.

| Coppia sintrofica | Reazione del donatore | Soglia di idrogeno |
|---|---|---|
| fermentatore di propionato con metanogeno | propionato in acetato, anidride carbonica e idrogeno | sotto 10 Pa |
| ossidatore di acetato con metanogeno | acetato in anidride carbonica e idrogeno | sotto 1 Pa |

La seconda riga è notevole perché inverte il verso abituale: l'acetato, di solito prodotto, viene qui ossidato, e la reazione è possibile solo perché il metanogeno tiene l'idrogeno al di sotto di un pascal.

## L'effetto della temperatura {#temperatura}

La metanogenesi trasforma cinque molecole di gas in una di gas e due di liquido, quindi riduce molto l'entropia.

Con le entalpie e le entropie standard si trova meno 253,0 chilojoule per mole e meno 410,4 joule per mole e per kelvin.

Il termine entropico è positivo e cresce con la temperatura, quindi scaldare rende la reazione meno favorevole.

A cento gradi, trascurando la variazione dei due parametri con la temperatura:

$$\Delta G^\circ = -253{,}0 + 373{,}15 \times 0{,}4104 = -99{,}9 \ \text{kJ/mol} ,$$

e il valore si annulla attorno a

$$T = \frac{\Delta H^\circ}{\Delta S^\circ} = \frac{253\,000}{410{,}4} = 616 \ \text{K} ,$$

cioè 343 gradi.

Quando la pressione di idrogeno è bassa, i due effetti si sommano, perché anche il termine logaritmico cresce con la temperatura.

| pH₂ (bar) | Temperatura oltre cui la reazione smette di rendere |
|---|---|
| 1 | 343 °C |
| 10⁻² | 176 °C |
| 10⁻⁴ | 80 °C |

Un metanogeno ipertermofilo che vive a cento gradi ha bisogno di molto più idrogeno di uno dei sedimenti freddi, e lo trova soltanto vicino a fluidi ricchi di gas.

Il registro dei camini annota la conseguenza locale: nel campo di Pagus Urtalha, a 54 gradi e con 6,1 millimoli per chilogrammo di idrogeno, la metanogenesi rende circa ottanta chilojoule per mole, cioè quattro volte la soglia.

## Dalla concentrazione alla pressione {#henry}

Il passaggio che le classi sbagliano più spesso riguarda l'uso della legge di Henry.

Le misure sul campo danno concentrazioni disciolte, in millimoli per chilogrammo di fluido; il quoziente di reazione richiede pressioni parziali in bar.

::: legge Legge di Henry
$$c = k_H \, p$$
dove $k_H$ è la costante di Henry del gas nel solvente, dipendente dalla temperatura.
:::

| Gas | kH a 25 °C (mmol/(L·bar)) | kH a 60 °C | kH a 90 °C |
|---|---|---|---|
| idrogeno | 0,78 | 0,71 | 0,70 |
| metano | 1,4 | 0,88 | 0,74 |
| anidride carbonica | 34 | 15 | 9,4 |

La riga dell'anidride carbonica mostra la dipendenza più forte: la sua solubilità cala di un fattore tre e mezzo fra venticinque e novanta gradi, mentre quella dell'idrogeno resta quasi costante.

Per i fluidi del campo di Pagus Urtalha, a 54 gradi, il calcolo dà:

| Specie | Concentrazione misurata (mmol/kg) | Pressione parziale (bar) |
|---|---|---|
| idrogeno | 6,1 | 8,4 |
| metano | 1,3 | 1,4 |
| anidride carbonica | 0,42 | 0,025 |

La pressione parziale dell'idrogeno supera gli otto bar, un valore enorme rispetto alle pressioni dei sedimenti, e questo spiega l'energia disponibile calcolata nella sezione precedente.

Il quoziente di reazione vale

$$Q = \frac{1{,}4}{0{,}025 \times 8{,}4^4} = 1{,}1\times10^{-2} ,$$

e il termine logaritmico, a 327 kelvin,

$$RT\ln Q = 8{,}314\times10^{-3} \times 327 \times \ln(1{,}1\times10^{-2}) = -12{,}2 \ \text{kJ/mol} .$$

Sommato al valore standard alla stessa temperatura, meno 118,8 chilojoule per mole, dà meno 131 chilojoule per mole.

Il valore è maggiore di quello riportato nella sezione precedente, ottanta chilojoule per mole, perché quel numero si riferisce alla zona di mescolamento, dove il fluido si diluisce con l'acqua di mare e la pressione di idrogeno scende di due ordini di grandezza.

Il registro dei camini annota la lezione: l'energia disponibile dipende da dove si misura, e un valore riferito alla bocca del camino sovrastima quello che un organismo trova nel poro dove vive.

## Domande {#esercizi}

::: esercizio L'effetto di un fattore dieci [base]
Di quanto cambia l'energia della metanogenesi se la pressione di idrogeno scende di un fattore cento, a 25 gradi?
>>> soluzione
Due fattori dieci, quindi $2 \times 22{,}8 = 45{,}6$ chilojoule per mole in meno di favore.
:::

::: esercizio La soglia dei solfato-riduttori [medio]
Perché i riduttori del solfato escludono i metanogeni dove il solfato è abbondante?
>>> soluzione
Perché ricavano più energia da ogni molecola di idrogeno, quindi restano attivi a concentrazioni più basse e abbassano l'idrogeno disciolto a uno o due nanomoli per litro, sotto la soglia che i metanogeni richiedono.
:::

::: esercizio Temperatura e idrogeno insieme [avanzato]
Un metanogeno vive a 90 gradi con idrogeno a 10⁻³ bar. La reazione gli rende abbastanza?
>>> soluzione
Il termine entalpico ed entropico a 363 kelvin dà $-253{,}0 + 363 \times 0{,}4104 = -104{,}0$ chilojoule per mole. Il termine logaritmico vale $-4RT\ln 10 \log_{10}(10^{-3}) = 12 \times 8{,}314\times10^{-3} \times 363 \times 2{,}303 = 83{,}4$ chilojoule per mole, quindi l'energia complessiva vale meno 20,6 chilojoule per mole.
:::

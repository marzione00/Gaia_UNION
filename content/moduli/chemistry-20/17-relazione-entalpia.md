---
id: m17
titolo: Relazione sulla misura di un'entalpia di reazione
sottotitolo: Come si ricava un'entalpia da misure di equilibrio
tipo: relazione
livello: approfondisci
minuti: 45
luogo: sito:spedizione
concetti: equazione di van 't Hoff; entalpia standard di reazione; costante di equilibrio; costante in pressione; condizioni di lavoro
fonti: J. H. van 't Hoff, Études de dynamique chimique, Frederik Muller, Amsterdam, 1884; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 6B; M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998, voci «NO2» e «N2O4»; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitolo 23; Libro della galassia, capitolo «Perturbazioni dell’equilibrio», sezione «L’equazione di van 't Hoff»
---

## Scopo {#scopo}

Si determina l'entalpia standard della dimerizzazione del biossido di azoto misurando la costante di equilibrio a cinque temperature, e si confronta il risultato con il valore calorimetrico tabulato.

La relazione è quella depositata da Ingrid Solberg nel quaderno, e serve in classe come modello perché il confronto con un valore indipendente permette di giudicare il metodo.

## Metodo {#metodo}

Le misure sono state eseguite in un'autoclave da duecentocinquanta millilitri con finestre di zaffiro, che permette la lettura spettrofotometrica in cella.

Per ciascuna temperatura si carica una quantità nota di biossido, si attendono quaranta minuti, si legge l'assorbanza a 420 nanometri e si registra la pressione. Dalla pressione e dalla temperatura si ricava la concentrazione totale di molecole; dall'assorbanza, con il coefficiente di estinzione, la concentrazione di biossido; per differenza, quella del dimero.

Il coefficiente di estinzione è stato determinato a parte, a 150 gradi, dove la dimerizzazione è trascurabile e tutto l'azoto si trova come biossido.

## Dati {#dati}

| T (°C) | T (K) | $1/T$ (10⁻³ K⁻¹) | $K_c$ (L/mol) | $\ln K_c$ |
|---|---|---|---|---|
| 40 | 313,15 | 3,194 | $6{,}27\times10^{4}$ | 11,046 |
| 60 | 333,15 | 3,002 | $1{,}58\times10^{4}$ | 9,668 |
| 80 | 353,15 | 2,832 | $4{,}80\times10^{3}$ | 8,476 |
| 100 | 373,15 | 2,680 | $1{,}68\times10^{3}$ | 7,427 |
| 120 | 393,15 | 2,544 | $6{,}66\times10^{2}$ | 6,501 |

Ogni valore è la media di tre determinazioni, con uno scarto tipo del cinque per cento sulla costante, corrispondente a 0,05 sul logaritmo.

## Elaborazione {#elaborazione}

La regressione lineare di $\ln K_c$ contro $1/T$ dà una pendenza di $6{,}99\times10^{3}$ kelvin, con un coefficiente di determinazione di 0,9999.

Dalla relazione di van 't Hoff, la pendenza vale $-\Delta H^\circ/R$ quando la costante è espressa in pressioni. La costante misurata è in concentrazioni, quindi la pendenza dà l'energia interna di reazione invece dell'entalpia, e la conversione richiede un termine:

$$\Delta H^\circ = \Delta U^\circ + \Delta n\,RT ,$$

con $\Delta n = -1$ per questa reazione.

Dalla pendenza si ricava $\Delta U^\circ = -8{,}314 \times 6{,}99\times10^{3} = -58{,}1$ kilojoule per mole. Alla temperatura media dell'intervallo, 353 kelvin, il termine correttivo vale $-1 \times 8{,}314 \times 353 = -2{,}9$ kilojoule per mole, quindi

$$\Delta H^\circ = -58{,}1 - 2{,}9 = -61{,}0 \ \text{kJ/mol} .$$

## Confronto {#confronto}

Il valore tabulato, ricavato dalle entalpie di formazione, vale meno 57,2 kilojoule per mole a 298 kelvin.

Lo scarto è di 3,8 kilojoule per mole, cioè del sei e mezzo per cento, e supera l'incertezza statistica della regressione, che vale 0,4 kilojoule per mole.

Lo scarto richiede quindi una spiegazione, e la relazione ne propone tre, in ordine di plausibilità.

La prima è la dipendenza dell'entalpia dalla temperatura. Il valore tabulato vale a 298 kelvin, quello misurato è una media sull'intervallo 313-393. Con una differenza di capacità termica di meno 10 joule per mole e per kelvin, la correzione vale meno 0,6 kilojoule per mole: spiega un sesto dello scarto.

La seconda è la non idealità del gas. A pressioni di qualche bar il biossido di azoto si discosta dal comportamento ideale, e il calcolo della concentrazione totale dalla pressione introduce un errore sistematico. La correzione con il secondo coefficiente del viriale è stata stimata e vale circa 1,1 kilojoule per mole nel verso giusto.

La terza è il coefficiente di estinzione, determinato a 150 gradi e usato a temperature inferiori. Il coefficiente dipende leggermente dalla temperatura, e un errore sistematico del due per cento su di esso sposta l'entalpia di 1,8 kilojoule per mole.

## Conclusioni {#conclusioni}

Il metodo di van 't Hoff dà, su questo sistema, un'entalpia accurata entro il sette per cento senza calorimetro, e le tre correzioni identificate ne spiegano insieme l'intero scarto.

La misura successiva proposta consiste nel determinare il coefficiente di estinzione a tre temperature invece che a una, che è la correzione più facile da eseguire e la seconda per entità.

Ingrid annota che la relazione vale soprattutto come esercizio di confronto: una misura che concorda con il valore tabulato entro l'incertezza non insegna nulla sul metodo, mentre una che se ne discosta di poco costringe a elencare tutte le approssimazioni e a stimarle una per una.

## Perché questo metodo invece del calorimetro {#perche}

La relazione include una sezione di giustificazione del metodo, che il quaderno richiede per ogni misura eseguita in modo indiretto.

Il calorimetro misura direttamente il calore scambiato, e richiede che la reazione sia rapida, completa e isolabile. Per la dimerizzazione del biossido di azoto nessuna delle tre condizioni è comoda: la reazione è rapidissima, quindi il calore si libera prima che il calorimetro si stabilizzi; è incompleta per definizione, perché è un equilibrio; e il reagente è un gas tossico che richiede un calorimetro a tenuta.

Il metodo di van 't Hoff aggira tutte e tre. Non richiede di misurare il calore, richiede di misurare composizioni, e l'incompletezza della reazione è ciò che rende la misura possibile invece di ostacolarla.

Il prezzo sta nell'accuratezza e nelle approssimazioni, che la sezione sulle correzioni ha elencato. Su {{pianeta}}, dove il calorimetro dell'avamposto è uno solo e condiviso fra tre reparti, il metodo indiretto è anche quello disponibile.

## Che cosa serve per rifarla {#rifare}

La relazione si chiude con l'elenco di ciò che serve a chi volesse ripetere la misura, perché una relazione che non permette di essere ripetuta vale poco.

L'autoclave con finestre di zaffiro e il suo numero di matricola, perché i coefficienti di estinzione sono stati determinati su quella cella.

Lo spettrofotometro con la lampada al deuterio e il filtro a 420 nanometri, con la data dell'ultima taratura in lunghezza d'onda.

Il biossido di azoto certificato, con il certificato di analisi, perché le tracce di acido nitrico alterano l'assorbanza.

I cinque bagni termostatati, con i certificati di taratura dei termometri.

Il foglio di calcolo con la regressione, depositato insieme alla relazione, perché il risultato dipende dalla scelta dei punti inclusi e quella scelta va documentata.

Ingrid annota che l'ultimo punto è quello che le relazioni omettono più spesso, e che una regressione senza i dati grezzi è un risultato che nessuno può controllare.

## Domande {#esercizi}

::: esercizio Energia interna o entalpia [medio]
Perché la pendenza del grafico con $K_c$ dà l'energia interna invece dell'entalpia?
>>> soluzione
Perché la relazione di van 't Hoff nella forma con l'entalpia vale per la costante espressa in pressioni. Con le concentrazioni si ottiene l'energia interna, e la conversione richiede il termine $\Delta n\,RT$.
:::

::: esercizio Lo scarto significativo [medio]
Perché uno scarto di 3,8 kilojoule per mole richiede una spiegazione, mentre uno di 0,3 non la richiederebbe?
>>> soluzione
Perché l'incertezza statistica della regressione vale 0,4 kilojoule per mole: uno scarto dieci volte maggiore indica un errore sistematico, mentre uno confrontabile con l'incertezza rientra nella dispersione.
:::

::: esercizio Le tre correzioni [avanzato]
Elenca le tre cause dello scarto e stima quanta parte ciascuna ne spiega.
>>> soluzione
La dipendenza dell'entalpia dalla temperatura, 0,6 kilojoule per mole; la non idealità del gas, 1,1; l'errore sul coefficiente di estinzione, fino a 1,8. Insieme coprono i 3,8 dello scarto.
:::

---
id: m20
titolo: Problemi
sottotitolo: Esercizi su bilanci, transitori, diffusione e biosegnature
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: serbatoio di ossigeno; sorgente e pozzo; tempo di residenza; stato stazionario; fotosintesi ossigenica; respirazione aerobica; limite di diffusione; pluricellularità; biosegnatura; falso positivo; grande ossidazione; endosimbiosi
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §23.1-23.6, esercizi; Libro della galassia, capitolo «Ossigeno, endosimbiosi e cellule complesse», sezione Esercizi
c-gr: g/9.81
c-dayh: dayH
---

Il relitto del modulo di atterraggio, a tre chilometri dall'insediamento, ospita la postazione pressurizzata in cui il programma fa svolgere gli esercizi di fine capitolo.

## I dati di riferimento {#dati}

| Grandezza | Valore |
|---|---|
| serbatoio dei moduli | 312 chilogrammi |
| produzione dei reattori | 18,0 chilogrammi al giorno locale |
| consumo complessivo | 16,8 chilogrammi al giorno locale |
| tempo di residenza | 18,6 giorni locali |
| giorno locale | {{dayh|1}} ore |

La quarta riga discende dal rapporto fra la prima e la terza, e gli esercizi la usano come valore di riferimento per i transitori.

| Formula | Espressione |
|---|---|
| bilancio | $\mathrm dO/\mathrm dt=S-O/\tau$ |
| transitorio da serbatoio vuoto | $O(t)=S\tau(1-\mathrm e^{-t/\tau})$ |
| equilibrio | $O_\infty=S\tau$ |
| con pozzo indipendente | $O_\infty=(S-R)\tau$ |
| raggio massimo per diffusione | $R_\text{max}=\sqrt{6DC_0/q}$ |
| tempo di diffusione | $t\approx L^2/(2D)$ |

L'ultima riga fornisce un ordine di grandezza invece di un valore esatto, e gli esercizi la usano soltanto per confronti.

## Le tabelle degli esercizi {#tabelle}

| Sistema | Sorgente | Tempo di residenza |
|---|---|---|
| A | 25 unità al giorno | 18 giorni |
| B | 40 unità al giorno | 1,0 giorno |
| C | 10 unità al giorno | 50 giorni |

I tre sistemi hanno equilibri e tempi di risposta diversi, e gli esercizi chiedono di confrontarli.

| Grandezza per la diffusione | Valore |
|---|---|
| coefficiente di diffusione in acqua | 2,0×10⁻⁹ metri quadrati al secondo |
| concentrazione in acqua satura d'aria | 0,28 moli per metro cubo |
| consumo di un tessuto attivo | 1,24×10⁻³ moli per metro cubo al secondo |
| consumo di un tessuto poco attivo | 3,1×10⁻⁴ moli per metro cubo al secondo |

Le ultime due righe differiscono di un fattore quattro, e il confronto fra i raggi che ne derivano è oggetto di un esercizio.

| Composizione atmosferica osservata | Pianeta X | Pianeta Y |
|---|---|---|
| ossigeno | 15 per cento | 18 per cento |
| metano | sotto 0,01 parti per milione | 1,6 parti per milione |
| anidride carbonica | 2 per cento | 0,04 per cento |
| stella | nana rossa attiva | simile al Sole |

I due casi sono costruiti per l'esercizio finale sulle biosegnature, e differiscono nei tre elementi che il capitolo considera rilevanti.

## Avvertenze {#avvertenze}

| Avvertenza | Contenuto |
|---|---|
| unità sempre indicate | serbatoi in massa, flussi in massa su tempo |
| cifre significative | due o tre |
| transitori | indicare se il serbatoio parte vuoto o da un valore |
| conclusioni sulle biosegnature | elencare le ipotesi abiotiche considerate |

L'ultima riga è la regola che il programma applica anche agli esercizi, perché una conclusione priva dell'elenco delle alternative è incompleta quale che sia il contesto.

| Controllo finale | Domanda |
|---|---|
| coerenza dimensionale | le unità tornano |
| ordine di grandezza | il risultato è plausibile |
| limite | il valore rispetta i casi estremi noti |

La terza riga è il controllo che gli esercizi fanno fallire più spesso, perché un errore di segno nel bilancio produce serbatoi negativi che a una lettura rapida sembrano risultati.

## Come si presenta una risposta {#risposta}

| Elemento richiesto | Contenuto |
|---|---|
| valore con unità | massa, flusso o lunghezza secondo il caso |
| indicazione della formula usata | una riga |
| verifica dell'ordine di grandezza | confronto con un valore noto |
| per le biosegnature, ipotesi abiotiche | elencate |

La quarta riga è l'elemento che distingue una risposta completa da un calcolo corretto, e il programma lo richiede fin dai primi esercizi.

| Errore ricorrente | Frequenza su 58 svolgimenti |
|---|---|
| serbatoio e flusso confusi | 24 |
| transitorio applicato con serbatoio iniziale diverso da zero | 19 |
| radice dimenticata nel limite di diffusione | 15 |
| conclusione sulle biosegnature senza alternative | 31 |

L'ultima riga è la più frequente, e il registro la attribuisce all'abitudine di trattare l'ossigeno come prova invece che come indizio, che il capitolo corregge esplicitamente in tre moduli diversi.

## Problemi {#esercizi}

::: esercizio Equilibrio del sistema A [base]
Calcola il serbatoio di equilibrio del sistema A.
>>> soluzione
$O_\infty=S\tau=25\cdot 18=450$ unità.
:::

::: esercizio Tre sistemi a confronto [medio]
Ordina i tre sistemi per serbatoio di equilibrio e per rapidità di risposta.
>>> soluzione
Equilibri: A 450, C 500, B 40 unità. Rapidità: B risponde in un giorno, A in diciotto, C in cinquanta.
:::

::: esercizio Transitorio [medio]
Quanto vale il serbatoio del sistema B dopo 1,5 giorni, partendo da vuoto?
>>> soluzione
$O=40(1-\mathrm e^{-1{,}5})=40\cdot 0{,}777=31$ unità, pari al 78 per cento dell'equilibrio.
:::

::: esercizio Il novanta per cento [medio]
Dopo quanti tempi di residenza il serbatoio raggiunge il novanta per cento dell'equilibrio?
>>> soluzione
Da $1-\mathrm e^{-t/\tau}=0{,}9$ segue $t/\tau=\ln 10=2{,}3$ tempi di residenza.
:::

::: esercizio Pozzo indipendente [medio]
Con $S=25$, $R=28$ e $\tau=18$, quanto vale il serbatoio all'equilibrio?
>>> soluzione
Zero: la sorgente è inferiore al pozzo indipendente, quindi tutto l'ossigeno prodotto viene consumato e il serbatoio resta vuoto.
:::

::: esercizio Il margine dei moduli [base]
Quanti giorni locali occorrono perché il serbatoio dei moduli cali del dieci per cento con un deficit di 3,2 chilogrammi al giorno?
>>> soluzione
Il dieci per cento di 312 è 31,2 chilogrammi, quindi circa 10 giorni locali.
:::

::: esercizio Raggio massimo [medio]
Calcola il raggio massimo per un tessuto poco attivo.
>>> soluzione
$R_\text{max}=\sqrt{6\cdot 2{,}0\times10^{-9}\cdot 0{,}28/3{,}1\times10^{-4}}=3{,}3$ millimetri, il doppio del tessuto attivo.
:::

::: esercizio Ossigeno ridotto [medio]
Se la concentrazione esterna scende a un quarto, come cambia il raggio massimo?
>>> soluzione
Si dimezza, perché dipende dalla radice quadrata della concentrazione: da 1,6 a 0,8 millimetri per il tessuto attivo.
:::

::: esercizio Tempo di diffusione [base]
Quanto tempo impiega l'ossigeno a diffondere per mezzo millimetro in acqua?
>>> soluzione
$t\approx L^2/(2D)=(5\times10^{-4})^2/(4\times10^{-9})=62$ secondi.
:::

::: esercizio Resa della respirazione [base]
Di quante volte la respirazione aerobica supera la fermentazione come resa?
>>> soluzione
Di circa quindici volte: una trentina di unità energetiche per molecola di glucosio contro due.
:::

::: esercizio Ossigeno da ossidare [avanzato]
Quanto ossigeno serve per ossidare 1,0×10¹⁵ chilogrammi di ossido ferroso?
>>> soluzione
Servono 16 grammi di ossigeno ogni 144 di ossido, cioè un fattore 0,111: la risposta è 1,1×10¹⁴ chilogrammi.
:::

::: esercizio Il pianeta X [avanzato]
Valuta l'ossigeno del pianeta X come biosegnatura.
>>> soluzione
Indizio debole: l'ossigeno è abbondante ma il metano è assente, quindi manca lo squilibrio; l'anidride carbonica elevata e la stella attiva nell'ultravioletto rendono plausibile la fotolisi come sorgente abiotica.
:::

::: esercizio Il pianeta Y [avanzato]
Valuta l'ossigeno del pianeta Y come biosegnatura.
>>> soluzione
Indizio forte: ossigeno e metano coesistono pur reagendo fra loro in tempi brevi, quindi entrambi richiedono sorgenti attive; la stella simile al Sole rende la fotolisi una sorgente abiotica meno efficace.
:::

::: esercizio Assenza di ossigeno [medio]
Un pianeta privo di ossigeno è privo di vita?
>>> soluzione
No: i pozzi possono consumare tutto l'ossigeno prodotto, come sulla Terra prima di 2,45 miliardi di anni fa, oppure la biosfera può essere interamente anaerobica.
:::

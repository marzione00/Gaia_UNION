---
id: m02
titolo: Quanto ci si può fidare di un numero
sottotitolo: Errori casuali e sistematici, media, deviazione standard e compatibilità con dieci cadute cronometrate
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:stazione
concetti: errori casuali ed errori sistematici; risoluzione, sensibilità e taratura; media, deviazione standard e incertezza della media; compatibilità fra misure; cifre significative
fonti: JCGM 100:2008, Evaluation of measurement data. Guide to the expression of uncertainty in measurement (GUM); J. R. Taylor, An introduction to error analysis, 2ª edizione, University Science Books (1997); Libro della galassia, capitolo «Misure, unità e incertezza», paragrafo su probabilità, statistica e incertezza di misura
c-hh: 5.00
c-tv: sqrt(2*hh/g)
c-sum: 1.12+1.05+1.18+1.09+1.14+1.02+1.11+1.20+1.07+1.10
c-mt: sum/10
c-ss: (1.12-mt)^2+(1.05-mt)^2+(1.18-mt)^2+(1.09-mt)^2+(1.14-mt)^2+(1.02-mt)^2+(1.11-mt)^2+(1.20-mt)^2+(1.07-mt)^2+(1.10-mt)^2
c-sd: sqrt(ss/9)
c-se: sd/sqrt(10)
c-gm: 2*hh/mt^2
c-ug: gm*2*se/mt
c-dg: abs(gm-g)
c-ur: 0.01/sqrt(12)
c-ug2: 2*ug
---
## Dieci cadute dal tetto della stazione {#cadute}

Sul tetto piatto della stazione meteorologica, a cinque metri dal suolo, Ivo Marchetti tiene in mano un sasso e un cronometro. Vuole verificare, prima di un lavoro di montaggio, il valore della gravità del pianeta che ha letto nelle schede: {{g|3}} metri al secondo quadrato. Lascia cadere il sasso dieci volte, avviando il cronometro quando apre la mano e fermandolo quando vede il sasso toccare il suolo. Sul pianeta manca l'aria, e dal punto d'impatto nessun suono può raggiungerlo.

Le dieci durate, in secondi, sono: 1,12; 1,05; 1,18; 1,09; 1,14; 1,02; 1,11; 1,20; 1,07; 1,10. Nessuna è uguale alle altre. Quale numero va scritto nel registro, e con quale fiducia?

## Due famiglie di errori {#errori}

Ogni misura differisce dal valore della grandezza per effetto di molte cause, che i metrologi dividono in due famiglie. Gli errori casuali cambiano da una misura all'altra in modo imprevedibile, ora in più ora in meno: nel caso di Ivo, il ritardo variabile con cui il dito preme il pulsante all'avvio e all'arresto. Gli errori sistematici agiscono sempre nello stesso verso e della stessa quantità in tutte le misure di una serie: un cronometro che va un po' più veloce del dovuto, un'altezza del tetto misurata male, un'abitudine di Ivo di fermare il tempo sempre con un poco di ritardo.

La distinzione ha una conseguenza pratica. Gli errori casuali si riducono ripetendo la misura e facendo la media, perché quelli in più e quelli in meno tendono a compensarsi. Gli errori sistematici restano tali e quali anche dopo mille ripetizioni: si scoprono soltanto cambiando metodo o strumento, o confrontando lo strumento con un riferimento. Una misura può quindi essere precisa, con dati poco dispersi, e insieme poco accurata, lontana dal valore vero; l'analogia del bersaglio, in un altro modulo, aiuta a fissare la differenza.

## La media e la dispersione {#media}

La miglior stima del tempo di caduta, in presenza di soli errori casuali, è la media aritmetica delle misure:

$$\bar t = \frac{1}{N}\sum_{i=1}^{N} t_i \approx {{mt|3}}\ \mathrm{s}.$$

La dispersione dei dati intorno alla media si misura con la deviazione standard campionaria,

$$s = \sqrt{\frac{1}{N - 1}\sum_{i=1}^{N} (t_i - \bar t)^2} \approx {{sd|3}}\ \mathrm{s},$$

che dice quanto, tipicamente, una singola misura si scosta dalla media. Il denominatore $N - 1$ invece di $N$ tiene conto del fatto che la media è stata calcolata dagli stessi dati, e che quindi le deviazioni sono un po' più piccole di quelle dal valore vero.

La media è più affidabile di una singola misura. La sua incertezza, detta anche errore standard della media, vale

$$u(\bar t) = \frac{s}{\sqrt{N}} \approx {{se|3}}\ \mathrm{s}.$$

La radice di $N$ al denominatore è una legge importante: per dimezzare l'incertezza della media bisogna quadruplicare il numero di misure. Dieci cadute danno un'incertezza tre volte più piccola di quella di una sola caduta; cento cadute la ridurrebbero di dieci volte, ma richiederebbero a Ivo un pomeriggio intero.

## Scrivere il risultato {#scrivere}

Il risultato si scrive nella forma valore più o meno incertezza, con l'unità e con un numero di cifre coerente. L'incertezza si arrotonda di solito a una o due cifre significative, e il valore alla stessa posizione decimale:

$$t = ({{mt|3}} \pm {{se|3}})\ \mathrm{s}.$$

Scrivere $t = 1{,}108000 \pm 0{,}017563$ s sarebbe sbagliato, perché suggerirebbe una conoscenza dei milionesimi di secondo che il cronometro di Ivo non ha mai avuto.

Dal tempo medio si ricava la gravità, con $g = 2h/t^2$: circa {{gm|2}} metri al secondo quadrato. Il terzo capitolo di questo pianeta mostra come l'incertezza del tempo si trasmette alla gravità: qui basta anticipare che, poiché il tempo compare al quadrato, l'incertezza relativa della gravità è doppia di quella del tempo, e vale circa {{ug|2}} metri al secondo quadrato.

## L'incertezza che lo strumento porta con sé {#risoluzione}

Accanto alla dispersione delle misure, che si stima con la statistica, esistono incertezze che si stimano in altro modo. Il cronometro di Ivo legge i centesimi di secondo: la sua risoluzione, cioè la più piccola variazione che può mostrare, è di 0,01 secondi. Un valore letto come 1,12 può corrispondere a qualunque durata fra 1,115 e 1,125. Se si suppone che ogni valore dell'intervallo sia ugualmente probabile, la guida internazionale all'espressione dell'incertezza attribuisce alla lettura un'incertezza pari all'ampiezza dell'intervallo divisa per la radice di 12, circa {{ur|4}} secondi.

La guida chiama di categoria A le incertezze stimate con la statistica di misure ripetute, e di categoria B quelle stimate in altro modo: dalla risoluzione, dal certificato di taratura, dall'esperienza. Le due categorie si combinano allo stesso modo nel bilancio finale. Nel caso di Ivo l'incertezza dovuta alla risoluzione è circa sei volte più piccola dell'incertezza della media dovuta ai riflessi: combinate in quadratura, cambiano il totale di poco più dell'1%, e la prima si può trascurare. Con un cronometro elettronico comandato da fotocellule la situazione si rovescerebbe, e la risoluzione diventerebbe il limite.

## Due misure in accordo {#compatibilita}

La gravità calcolata da Ivo, circa {{gm|2}}, differisce di circa {{dg|2}} metri al secondo quadrato dal valore della scheda, {{g|3}}. Ivo ha sbagliato? La domanda giusta è un'altra: la differenza è grande o piccola rispetto all'incertezza?

Due misure si dicono compatibili quando la loro differenza è minore di una certa soglia, di solito due volte l'incertezza combinata della differenza. Il valore della scheda viene da misure molto più accurate, e la sua incertezza è trascurabile; l'incertezza della differenza è quindi quella di Ivo. Due volte quell'incertezza vale circa {{ug2|2}}, più della differenza osservata. Le due misure sono compatibili: il sasso, il tetto e il cronometro confermano la scheda, entro la precisione che un cronometro a mano può dare.

Il criterio del fattore due non è una regola arbitraria. Se gli errori casuali seguono la distribuzione a campana descritta nel paragrafo [Probabilità, statistica e incertezza di misura](unit:physics-01#s-0-36) del libro, una misura cade entro due incertezze dal valore vero circa 95 volte su 100. Una differenza più grande di due incertezze capita per caso meno di una volta su venti, e suggerisce un errore sistematico o un valore di riferimento sbagliato.

## Ripetere e riprodurre {#riprodurre}

Il vocabolario internazionale della metrologia distingue due modi di ripetere una misura. La ripetibilità è l'accordo fra misure fatte nelle stesse condizioni: stesso operatore, stesso strumento, stesso luogo, a breve distanza di tempo, come le dieci cadute di Ivo. La riproducibilità è l'accordo fra misure fatte in condizioni diverse: operatori diversi, strumenti diversi, luoghi o giorni diversi. Una misura ripetibile può essere poco riproducibile, se dipende da un'abitudine dell'operatore o da una caratteristica dello strumento, cioè da un errore sistematico che la ripetizione non mostra.

Per questo il laboratorio di Nora organizza ogni tanto un confronto. Tre colonie dello stesso settore misurano la stessa grandezza con i propri strumenti e i propri metodi, e confrontano i risultati con le rispettive incertezze. Se i risultati sono compatibili, ciascun laboratorio acquista fiducia nel proprio bilancio delle incertezze; se uno si discosta, deve cercare la causa. Sulla Terra i grandi istituti di metrologia fanno lo stesso con confronti internazionali, e sono questi confronti, più che la precisione di un singolo strumento, a rendere credibili le misure.

Il registro del laboratorio conserva per ogni misura i dati grezzi, la procedura, gli strumenti con le loro tarature e il nome di chi ha misurato. Un risultato senza questa traccia è impossibile da ricontrollare, e una misura che non si può ricontrollare perde gran parte del suo valore. Ivo ha copiato nel registro anche le sue dieci durate, oltre alla media: chi verrà dopo potrà rifare i calcoli con un metodo migliore.

::: sintesi Che cosa portarsi via
- Gli errori casuali si riducono facendo la media di molte misure; gli errori sistematici no.
- La deviazione standard descrive la dispersione delle singole misure; l'incertezza della media è $s/\sqrt{N}$.
- Il risultato si scrive come valore ± incertezza, con l'unità e con cifre coerenti.
- La risoluzione di uno strumento dà un'incertezza di categoria B, pari all'intervallo diviso per $\sqrt{12}$ se ogni valore è ugualmente probabile.
- Due misure sono compatibili se la loro differenza è minore di circa due volte l'incertezza della differenza.
:::

## Domande di controllo {#controllo}

::: esercizio Quante cadute [base]
Quante cadute dovrebbe cronometrare Ivo per ridurre a un terzo l'incertezza della media, se la dispersione delle singole misure resta la stessa?
>>> soluzione
L'incertezza della media scala come $1/\sqrt{N}$: per ridurla di tre volte bisogna moltiplicare $N$ per nove, cioè passare da 10 a 90 cadute.
:::

::: esercizio Un cronometro che anticipa [medio]
Si scopre che il cronometro di Ivo, confrontato con l'orologio atomico del laboratorio, va più veloce del 2%. Che tipo di errore è? Ripetere le cadute lo riduce? Come si corregge?
>>> soluzione
È un errore sistematico: tutte le durate risultano più lunghe del 2%. Ripetere le cadute riduce soltanto gli errori casuali e lascia intatto questo. Si corregge dividendo i tempi per 1,02 e aggiungendo al bilancio l'incertezza della correzione, nota dal confronto con l'orologio di riferimento.
:::

::: esercizio La differenza sospetta [medio]
Un secondo colono misura $g = (7{,}6 \pm 0{,}1)$ m/s² sullo stesso tetto. Il suo risultato è compatibile con il valore della scheda? Che cosa conviene controllare?
>>> soluzione
La differenza con {{g|3}} è circa 0,6 m/s², sei volte l'incertezza dichiarata: le misure sono incompatibili. Conviene cercare un errore sistematico, per esempio l'altezza del tetto, il modo di avviare e fermare il cronometro, oppure un'incertezza sottostimata.
:::

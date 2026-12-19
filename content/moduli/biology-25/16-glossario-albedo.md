---
id: m16
titolo: Glossario della regolazione
sottotitolo: I termini del capitolo e le relazioni che li legano
tipo: glossario
livello: base
minuti: 40
luogo: minore:cippo
concetti: albedo; retroazione negativa; retroazione positiva; punto di equilibrio; ipotesi Gaia; modello Daisyworld; parametro di controllo
fonti: quaderno dell'albedo di {{colonia}}, glossario di programma; Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Glossario
c-albp: 100*albedo
---

Il cippo di confine presso il sentiero del villaggio porta inciso l'anno della prima campagna, e il programma vi ha affisso la tavola dei termini che usa nelle relazioni.

## I termini {#termini}

| Termine | Definizione |
|---|---|
| albedo | frazione della radiazione incidente che una superficie riflette |
| albedo planetario | frazione riflessa dall'intero pianeta, nubi comprese |
| temperatura di equilibrio | temperatura che bilancia radiazione assorbita ed emessa |
| effetto serra | differenza fra temperatura al suolo e temperatura di equilibrio |
| retroazione | effetto di una grandezza su se stessa attraverso un'altra |
| retroazione negativa | retroazione che si oppone alla perturbazione |
| retroazione positiva | retroazione che la amplifica |
| punto di equilibrio | stato in cui le grandezze del sistema restano costanti |
| stabilità | proprietà per cui una perturbazione piccola rientra |
| parametro di controllo | grandezza esterna fatta variare, qui la luminosità |

La sesta e la settima riga differiscono per il solo segno dell'effetto, e il quaderno dell'albedo insiste che il segno va determinato invece che assunto.

| Termine | Definizione |
|---|---|
| modello Daisyworld | modello a due coperture di Watson e Lovelock, 1983 |
| ipotesi Gaia | insieme di affermazioni sulla regolazione biotica dell'ambiente |
| versione omeostatica | le retroazioni biotiche stabilizzano l'ambiente |
| versione teleologica | la biosfera agisce allo scopo di mantenersi |
| unità di selezione | entità su cui agisce la selezione naturale |
| coevoluzione | modificazione reciproca fra organismi e ambiente |
| termostato geologico | retroazione negativa per alterazione delle rocce silicatiche |
| capacità portante | area massima che una copertura può occupare |

La quarta riga è l'unica versione che il programma respinge, e la terza è quella su cui concentra le misure.

## Le relazioni {#relazioni}

| Relazione | Espressione | Dove si usa |
|---|---|---|
| temperatura di equilibrio | $T_{eq}=(S(1-A)/(4\sigma))^{1/4}$ | bilancio radiativo |
| sensibilità all'albedo | $dT_{eq}/dA=-T_{eq}/(4(1-A))$ | stime di effetto |
| albedo medio | media delle riflettanze pesata sulle aree | passaggio dal suolo al pianeta |
| temperatura locale | $T_i^4=q(A_p-A_i)+T_{eq}^4$ | modello a due coperture |
| curva di crescita | $\beta=1-k(T_{opt}-T)^2$ | modello a due coperture |
| variazione dell'area | $d\alpha_i/dt=\alpha_i(x\beta_i-\gamma)$ | modello a due coperture |
| indice di vegetazione | $(R_{NIR}-R_{rosso})/(R_{NIR}+R_{rosso})$ | immagini in tre bande |

La seconda riga vale 0,898 kelvin per centesimo di albedo su {{pianeta}}, ed è la grandezza che compare in quasi tutte le stime del programma.

| Grandezza | Valore su {{pianeta}} |
|---|---|
| flusso ricevuto | {{S|1}} watt al metro quadrato |
| albedo planetario | {{albedo|4}} |
| temperatura di equilibrio | {{Teq|2}} kelvin |
| effetto serra | {{greenhouse|1}} kelvin |
| temperatura media | {{Tc|2}} gradi |
| sensibilità all'albedo | 89,8 kelvin per unità |

L'ultima riga è la derivata calcolata nei dati di questo pianeta, e va ricalcolata per ciascun pianeta perché dipende sia dalla temperatura sia dall'albedo.

## Termini da non confondere {#confusioni}

| Primo termine | Secondo | Differenza |
|---|---|---|
| albedo di superficie | albedo planetario | il secondo comprende le nubi |
| retroazione | correlazione | la prima richiede un meccanismo |
| stabilità | costanza | un sistema stabile oscilla attorno all'equilibrio |
| regolazione | finalità | la prima è un effetto, la seconda uno scopo |
| modello | pianeta | il primo ha due specie, il secondo molte |

La quarta riga è la confusione che il capitolo sugli errori esamina per esteso, e il glossario la ripete perché ricorre a ogni stagione.

## Le grandezze del modello {#grandezze}

| Simbolo | Significato | Valore adottato |
|---|---|---|
| $A_p$ | albedo planetario | {{albedo|4}} per il suolo nudo |
| $A_i$ | albedo della copertura | 0,16 oppure 0,42 |
| $q$ | parametro di trasporto del calore | $2{,}0\times10^{9}$ kelvin alla quarta |
| $k$ | coefficiente della curva di crescita | 0,003265 per grado al quadrato |
| $T_{opt}$ | temperatura ottimale di crescita | 14 gradi |
| $\gamma$ | tasso di scomparsa | 0,3 per unità di tempo |
| $\alpha_i$ | area occupata dalla copertura | variabile |
| $x$ | frazione di suolo libero | variabile |

La sesta riga è il parametro che fissa la frazione di suolo libero all'equilibrio, e con il valore adottato ne resta scoperto circa il trenta per cento.

| Parametro | Effetto di un aumento |
|---|---|
| $q$ | competizione più forte, intervallo regolato più ampio |
| $k$ | intervallo di crescita più stretto |
| $\gamma$ | aree di equilibrio minori |
| differenza fra le albedo | regolazione di maggiore ampiezza |

L'ultima riga è il parametro su cui il programma possiede misure, perché le riflettanze delle coperture si misurano con gli albedometri.

## Come leggere una relazione del programma {#leggere}

| Elemento della relazione | Che cosa cercare |
|---|---|
| ogni affermazione | la misura o il calcolo a sostegno |
| ogni correlazione | il numero di punti su cui è calcolata |
| ogni stima | se usi la derivata oppure il calcolo diretto |
| ogni conclusione | quale versione dell'ipotesi presuppone |

La quarta riga è il controllo introdotto dopo l'errore della terza stagione, e il glossario lo riporta perché vale per qualunque relazione di questo campo.

| Espressione nelle relazioni | Significato convenuto |
|---|---|
| misurato | con strumenti, con incertezza dichiarata |
| calcolato | da una relazione, con i dati indicati |
| stimato | con ipotesi dichiarate |
| atteso | previsto da un modello, senza misura |

La quarta riga è la più debole delle quattro, e il programma la usa soltanto dove nessuna misura esista.

## Le unità e le convenzioni {#unita}

| Grandezza | Unità adottata |
|---|---|
| albedo | numero puro fra zero e uno |
| flusso | watt al metro quadrato |
| temperatura nelle relazioni | gradi per le medie, kelvin nei calcoli |
| area delle coperture | frazione della superficie del pianeta |
| tempo nel modello | unità arbitrarie |
| anomalia termica | kelvin |

La terza riga è la convenzione che genera più errori nelle verifiche, e il glossario prescrive di indicare sempre l'unità accanto al numero.

| Convenzione | Contenuto |
|---|---|
| valore dell'albedo riportato | a stella alta, entro due ore dal mezzogiorno |
| media stagionale | su trentasei passaggi del sensore |
| incertezza riportata | una deviazione standard |
| differenza dichiarata nulla | sotto l'incertezza combinata |

L'ultima riga spiega l'espressione «nessuna differenza» che compare nelle tabelle del controllo di chiusura, e il glossario la definisce perché il quaderno la usa in quasi tutte le relazioni.

## Domande {#esercizi}

::: esercizio Il segno della retroazione [base]
Come si distingue una retroazione negativa da una positiva?
>>> soluzione
Dal verso dell'effetto finale: una retroazione negativa produce una variazione opposta alla perturbazione iniziale, una positiva la amplifica.
:::

::: esercizio Retroazione e correlazione [medio]
Perché una correlazione non basta a stabilire una retroazione?
>>> soluzione
Perché una correlazione mostra che due grandezze variano insieme senza indicare quale agisca sull'altra né attraverso quale meccanismo. Su {{pianeta}} la correlazione fra albedo planetario e temperatura vale meno 0,93, e la retroazione richiede in più che la temperatura agisca sulla copertura: proprio l'anello che il programma deve ancora misurare.
:::

::: esercizio La sensibilità di un altro pianeta [avanzato]
Perché la sensibilità di 89,8 kelvin per unità di albedo non vale per gli altri pianeti del volume?
>>> soluzione
Perché l'espressione $T_{eq}/(4(1-A))$ dipende da entrambe le grandezze del pianeta. Su {{pianeta}}, con temperatura di equilibrio {{Teq|2}} kelvin e albedo {{albedo|4}}, vale 89,8. Su un pianeta più caldo la stessa variazione di albedo produce un effetto maggiore in proporzione alla temperatura, e su un pianeta con albedo più alto l'effetto cresce ancora perché il denominatore si riduce: un pianeta a 320 kelvin con albedo 0,56 avrebbe sensibilità 182 kelvin per unità, cioè il doppio. La derivata va quindi ricalcolata ogni volta invece di essere trasferita da un pianeta all'altro.
:::

## Fonti {#fonti}

Quaderno dell'albedo di {{colonia}}, glossario di programma, edizione della sesta stagione. Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Glossario.

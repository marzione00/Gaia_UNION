---
id: m16
titolo: Glossario della ricerca dei mondi
sottotitolo: Termini, relazioni e confusioni da evitare
tipo: glossario
livello: base
minuti: 45
luogo: minore:attrezzatura
concetti: velocità radiale; massa minima; transito; profondità del transito; oscuramento al bordo; falso positivo; gioviano caldo; valle dei raggi
fonti: quaderno della specola di {{colonia}}, glossario di programma; Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Glossario
c-albp: 100*albedo
---

Il deposito di attrezzatura accanto alla cupola conserva la tavola dei termini, affissa sopra il banco degli strumenti.

## I termini dei metodi {#metodi}

| Termine | Definizione |
|---|---|
| velocità radiale | componente della velocità di una stella lungo la linea di vista |
| semiampiezza | metà dell'escursione della velocità radiale lungo un periodo |
| massa minima | il prodotto della massa del pianeta per il seno dell'inclinazione |
| transito | passaggio di un pianeta davanti al disco della sua stella |
| profondità del transito | frazione di luce stellare bloccata dal pianeta |
| curva di luce | andamento della luminosità di una stella nel tempo |
| microlente gravitazionale | amplificazione temporanea della luce di una stella di sfondo per effetto della gravità di una stella interposta |
| astrometria | misura precisa delle posizioni delle stelle sul piano del cielo |
| coronografo | dispositivo che sopprime la luce della stella nel piano focale |
| astrosismologia | studio delle oscillazioni stellari per ricavarne raggio, massa ed età |

La terza riga designa il limite strutturale delle velocità radiali, e il modulo sugli errori ne spiega la frequenza fra le confusioni.

## I termini delle popolazioni {#popolazioni}

| Termine | Definizione |
|---|---|
| gioviano caldo | pianeta gigante con periodo orbitale di pochi giorni |
| super-Terra | pianeta con raggio fra uno e circa due raggi terrestri |
| sub-Nettuno | pianeta con raggio fra circa due e quattro raggi terrestri |
| valle dei raggi | scarsità di pianeti con raggi fra circa 1,5 e 2 raggi terrestri |
| zona abitabile | intervallo di distanze in cui un pianeta con un'atmosfera adatta potrebbe avere acqua liquida in superficie |
| densità media | massa divisa per il volume, indicativa della composizione |

Le righe seconda e terza designano categorie assenti nel sistema solare, e insieme costituiscono la popolazione più comune fra i pianeti con periodi brevi.

## I termini della verifica {#verifica}

| Termine | Definizione |
|---|---|
| falso positivo | segnale che imita un transito ed è prodotto da altre cause |
| validazione statistica | accettazione di un candidato in base alla probabilità degli scenari alternativi |
| oscuramento al bordo | diminuzione della brillanza di una stella dal centro del disco verso il bordo |
| parametro di impatto | distanza fra il centro del percorso del pianeta e il centro del disco stellare |
| diluizione | riduzione della profondità misurata per effetto della luce di stelle estranee |

L'ultima riga descrive la causa più frequente di falsi positivi nelle ricerche con pixel larghi, e il modulo sui transiti la discute.

## Le relazioni {#relazioni}

| Relazione | Espressione | Dove si usa |
|---|---|---|
| semiampiezza | $K=(2\pi G/P)^{1/3}\,m\sin i/M^{2/3}$ | massa minima |
| profondità del transito | $\delta=(R_p/R_s)^2$ | raggio del pianeta |
| durata di un transito centrale | $T\approx(P/\pi)(R_s/a)$ | densità della stella |
| probabilità di transito | circa $R_s/a$ | numero di stelle da osservare |
| terza legge di Keplero | $a=(GMP^2/4\pi^2)^{1/3}$ | raggio dell'orbita dal periodo |

La quinta riga serve in tutte le altre, perché il raggio dell'orbita non si misura direttamente e si ricava dal periodo.

## I numeri da ricordare {#numeri}

| Grandezza | Terra e Sole | {{pianeta}} e {{stella}} |
|---|---|---|
| profondità del transito | 84 parti per milione | 2 641 |
| durata del transito | circa 13 ore | 54 minuti |
| probabilità di allineamento | 0,47 per cento | 4,47 |
| semiampiezza | 9 centimetri al secondo | 2,07 metri al secondo |
| separazione angolare a dieci parsec | 0,1 secondi d'arco | 2,04 millesimi |

Le cinque righe riassumono il confronto che il programma usa in ogni modulo, e mostrano che quattro grandezze su cinque favoriscono il sistema locale.

## Termini da non confondere {#confusioni}

| Primo termine | Secondo | Differenza |
|---|---|---|
| massa | massa minima | la seconda contiene il seno dell'inclinazione |
| profondità | raggio | la prima cresce con il quadrato del secondo |
| candidato | confermato | il secondo ha una massa misurata |
| validato | confermato | il primo poggia su una probabilità |
| zona abitabile | abitabilità | la prima è una condizione fra molte |
| contrasto | risoluzione | il primo limita l'osservazione diretta dei pianeti |

Le righe terza e quarta corrispondono alle due colonne che il programma mantiene nei propri registri, e la loro confusione produce conteggi incoerenti.

## Come la tavola è stata costruita {#costruzione}

La tavola dei termini è stata compilata nella seconda stagione, quando le relazioni cominciarono a usare il vocabolario della disciplina in modo incoerente. La scelta di organizzarla per aree, metodi, popolazioni e verifica, invece che alfabeticamente, segue l'ordine in cui il programma affronta i moduli, e un indice alfabetico separato serve per la consultazione rapida. La sezione delle confusioni è stata aggiunta nella terza stagione, costruita dagli errori effettivamente raccolti nelle relazioni.

La sezione delle relazioni ha una storia particolare. Nelle prime due stagioni ogni squadra usava la propria forma delle formule, con esponenti scritti in modi diversi e unità non dichiarate, e il confronto fra calcoli indipendenti richiedeva una traduzione. La tavola fissa una forma unica per ciascuna relazione, con le grandezze indicate con i simboli adottati dal Libro della galassia, e la colonna di destra indica in quale modulo ciascuna venga usata.

| Scelta di organizzazione | Ragione |
|---|---|
| ordine tematico invece che alfabetico | segue la successione dei moduli |
| indice alfabetico separato | per la consultazione rapida |
| sezione delle confusioni dagli errori raccolti | invece che da una classificazione a priori |
| forma unica delle relazioni | rende confrontabili calcoli indipendenti |
| tavola dei numeri di riferimento | ancora quantitativa per i ragionamenti |

L'ultima riga è stata la più discussa, perché alcune squadre proponevano di includere molti più valori: la scelta di limitarsi a cinque grandezze per due sistemi nasce dall'osservazione che una tavola lunga smette di essere memorizzata e diventa una fonte da consultare, funzione che l'archivio già svolge.

Ileana Scordato aggiunge una raccomandazione sull'uso delle definizioni. Ciascuna è formulata per essere compatibile con quella del Libro della galassia, e in alcuni casi la letteratura usa accezioni più strette: super-Terra, per esempio, designa talvolta soltanto i pianeti con densità rocciosa accertata, invece di tutti quelli nell'intervallo di raggi. Il programma segue l'accezione ampia e la dichiara, perché una definizione implicita produce conteggi incoerenti fra relazioni diverse.

## Le unità di misura del campo {#unita}

La disciplina usa unità eterogenee, scelte per rendere i numeri maneggevoli, e la tavola le raccoglie perché la loro conversione è fonte frequente di errori. I raggi planetari si esprimono in raggi terrestri per i pianeti piccoli e in raggi di Giove per i giganti, con un rapporto di 11,22 fra le due unità; le masse seguono la stessa logica, con un rapporto di 317,8. Le distanze orbitali si esprimono in unità astronomiche, i periodi in giorni o in anni, le semiampiezze in metri al secondo e le profondità dei transiti in parti per milione oppure in percentuale.

| Grandezza | Unità consueta | Equivalenza utile |
|---|---|---|
| raggio planetario | raggi terrestri o di Giove | un raggio di Giove vale 11,22 raggi terrestri |
| massa planetaria | masse terrestri o di Giove | una massa di Giove vale 317,8 masse terrestri |
| profondità del transito | parti per milione | diecimila parti per milione valgono l'uno per cento |
| semiampiezza | metri al secondo | un metro al secondo sposta una riga a 500 nanometri di 1,7 femtometri |
| separazione angolare | secondi d'arco o millesimi | un'unità astronomica a dieci parsec sottende 0,1 secondi d'arco |

La terza riga serve di continuo, perché la letteratura alterna le due convenzioni e un fattore diecimila sfugge con facilità.

Una seconda fonte di errori riguarda i raggi e le masse stellari, espressi in unità solari, e la loro combinazione con unità planetarie nella stessa formula. La profondità del transito, per esempio, richiede che il raggio del pianeta e quello della stella siano nelle stesse unità: esprimere il primo in raggi terrestri e il secondo in raggi solari produce un risultato sbagliato di un fattore pari al quadrato di 109,2, cioè quasi dodicimila. Il programma impone per questo di convertire tutto in chilometri prima di qualunque rapporto, e di riportare l'unità accanto a ogni numero nelle relazioni.

| Conversione | Fattore |
|---|---|
| raggio solare in raggi terrestri | 109,2 |
| massa solare in masse terrestri | 333 000 |
| unità astronomica in raggi solari | 215,0 |
| giorno in secondi | 86 400 |

L'ultima riga serve nella relazione della semiampiezza, dove il periodo va espresso in secondi, e la sua omissione produce un risultato sbagliato di un fattore pari alla radice cubica di 86 400, cioè quarantaquattro.

## Domande {#esercizi}

::: esercizio Candidato e confermato [base]
Che differenza passa fra un candidato e un pianeta confermato?
>>> soluzione
Un candidato mostra un segnale di transito senza verifica completa; un pianeta confermato ha una massa misurata, con le velocità radiali oppure con le variazioni dei tempi di transito.
:::

::: esercizio Le due categorie assenti [medio]
Perché super-Terre e sub-Nettuni sono categorie particolari?
>>> soluzione
Perché hanno raggi fra una e quattro volte quello terrestre, intervallo in cui il sistema solare non contiene alcun pianeta, e costituiscono la popolazione più comune fra i pianeti con periodi brevi.
:::

::: esercizio Perché la tavola dei numeri conta [avanzato]
Perché il programma affianca sempre i valori locali a quelli terrestri?
>>> soluzione
Perché le grandezze della ricerca di esopianeti sono rapporti, e un rapporto acquista significato soltanto accanto a un termine di confronto. La profondità di 2 641 parti per milione dice poco da sola, e dice molto accanto alle 84 della Terra davanti al Sole, perché il fattore trentuno rende immediato il vantaggio delle stelle piccole. Lo stesso vale per la semiampiezza, per la probabilità e per la separazione angolare, che insieme mostrano che le nane rosse favoriscono tutti i metodi indiretti e penalizzano l'osservazione diretta. La tavola serve quindi da ancora quantitativa per i ragionamenti qualitativi degli altri moduli.
:::

## Fonti {#fonti}

Quaderno della specola di {{colonia}}, glossario di programma. Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Glossario.

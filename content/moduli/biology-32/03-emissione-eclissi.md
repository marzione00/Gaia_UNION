---
id: m03
titolo: Emissione, eclissi secondarie e curve di fase
sottotitolo: La luce che il pianeta emette, e che cosa racconta
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: base
concetti: eclissi secondaria; curva di fase; legge di Planck; temperatura di brillanza; inversione termica; linea costiera cosmica
fonti: registro delle occultazioni di {{colonia}}, modulo dell'emissione; Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione Emissione, eclissi secondarie e curve di fase
c-albp: 100*albedo
c-co2p: 100*co2
---

La seconda base strumentale ospita i rivelatori per l'infrarosso medio, mantenuti a quaranta kelvin, e vi si tiene la sessione sull'emissione termica.

## L'eclissi secondaria {#eclissi}

Quando il pianeta passa dietro la stella la sua luce scompare per qualche ora, e la diminuzione della luce totale uguaglia il rapporto fra la luce del pianeta e quella della stella. Nell'infrarosso il pianeta brilla soprattutto della propria radiazione termica, quindi la profondità dell'eclissi fornisce la temperatura dell'emisfero diurno.

$$\delta_{\text{ecl}}\approx\left(\frac{R_p}{R_s}\right)^2\frac{B_\lambda(T_p)}{B_\lambda(T_s)},\qquad \frac{B_\lambda(T_p)}{B_\lambda(T_s)}=\frac{\mathrm e^{x_s}-1}{\mathrm e^{x_p}-1}$$

con $x=hc/(\lambda kT)$, che per lunghezze d'onda in micrometri e temperature in kelvin vale $14\,388/(\lambda T)$.

| Grandezza | Valore per {{pianeta}} a quindici micrometri |
|---|---|
| rapporto fra le aree dei dischi | 3 449 parti per milione |
| esponente per il pianeta a {{T|1}} kelvin | 3,15 |
| esponente per la stella a {{teff|0}} kelvin | 0,313 |
| rapporto fra le radianze | 0,0165 |
| profondità dell'eclissi | 57 parti per milione |

L'ultima riga vale per la temperatura superficiale attuale; per una roccia nuda e scura, con l'emisfero diurno a circa duecentoquarantatré kelvin, la profondità scenderebbe a venticinque parti per milione.

## Che cosa la profondità distingue {#distingue}

| Condizione del pianeta | Temperatura dell'emisfero diurno | Profondità a quindici micrometri |
|---|---|---|
| atmosfera che ridistribuisce il calore | vicina alla temperatura di equilibrio | minore |
| roccia nuda e scura | la più alta possibile | maggiore |
| atmosfera con anidride carbonica | ridotta anche dall'assorbimento a quindici micrometri | minore ancora |

Le tre righe mostrano perché la misura a quindici micrometri sia diventata il metodo preferito per cercare atmosfere sui pianeti rocciosi: un'atmosfera agisce in due modi concordi, raffreddando l'emisfero diurno e assorbendo proprio alla lunghezza d'onda osservata.

Un pianeta privo di atmosfera irraggia tutta l'energia assorbita dal solo emisfero illuminato, quindi la sua temperatura diurna raggiunge il valore massimo compatibile con il bilancio radiativo. Un'atmosfera trasporta calore verso l'emisfero notturno e abbassa quella temperatura; se contiene anidride carbonica, assorbe inoltre nella banda a quindici micrometri e riduce ulteriormente l'emissione misurata. La differenza fra i due casi raggiunge un fattore due sulla profondità dell'eclissi, come i numeri locali mostrano.

## Lo spettro di emissione {#spettro}

Lo spettro di emissione fornisce l'andamento della temperatura con la quota, perché ogni lunghezza d'onda sonda la quota in cui l'atmosfera diventa opaca a quella lunghezza d'onda.

| Struttura termica | Aspetto delle bande |
|---|---|
| temperatura che diminuisce salendo | bande in assorbimento |
| inversione termica negli strati alti | bande in emissione |
| atmosfera isoterma | spettro di corpo nero, bande assenti |

La seconda riga corrisponde alla situazione della stratosfera terrestre, dove l'ozono assorbe la radiazione solare e scalda gli strati alti.

Il meccanismo è lo stesso in entrambi i casi: nelle bande assorbite la radiazione che esce proviene da quote alte, mentre nelle finestre trasparenti proviene da quote basse. Se gli strati alti sono più freddi, le bande appaiono come depressioni; se sono più caldi, come picchi. Lo spettro di emissione fornisce quindi un'informazione che la trasmissione non dà, perché riguarda la struttura verticale della temperatura invece della sola composizione.

## Le curve di fase {#fase}

Osservando il sistema lungo tutta l'orbita si misura la curva di fase: la luce totale cresce mentre il pianeta mostra all'osservatore una frazione crescente del proprio emisfero diurno, e diminuisce dopo l'eclissi secondaria.

| Caratteristica della curva | Grandezza che fornisce |
|---|---|
| ampiezza della variazione | differenza di temperatura fra i due emisferi |
| posizione del massimo | spostamento del punto più caldo rispetto al punto sotto la stella |
| profondità dell'eclissi | temperatura dell'emisfero diurno |
| livello durante il transito | contributo dell'emisfero notturno |

La seconda riga fornisce la misura più diretta dei venti, perché un punto caldo spostato verso est indica un trasporto atmosferico nella direzione della rotazione.

Nel 2007 Heather Knutson e collaboratori osservarono il pianeta HD 189733 b per trentatré ore consecutive con il telescopio Spitzer a otto micrometri e ricavarono la prima mappa rudimentale di un esopianeta, con temperature di brillanza fra circa novecentosettanta e milleduecentodieci kelvin e un punto caldo spostato verso est. La differenza modesta fra i due emisferi indicava una ridistribuzione efficiente del calore, quindi venti intensi.

## I pianeti rocciosi {#rocciosi}

| Pianeta | Risultato | Anno |
|---|---|---|
| TRAPPIST-1b e TRAPPIST-1c | compatibili con rocce nude o atmosfere sottili | dal 2023 |
| LHS 3844b | roccia nuda | prima di JWST |
| GJ 3929 b | roccia nuda e scura, esclusa anidride carbonica oltre un decimo di bar | 2025 |
| LTT 1445 A b | temperatura di brillanza di circa 530 kelvin, nessuna atmosfera consistente | 2026 |
| 55 Cancri e | atmosfera di gas volatili sopra un oceano di magma | 2024 |

Le prime quattro righe compongono un quadro negativo, e la quinta costituisce l'eccezione più solida, riferita nel 2024 da Renyu Hu e collaboratori.

Un programma dedicato, approvato nel 2024, impiega cinquecento ore di tempo discrezionale per misurare a quindici micrometri le eclissi secondarie di pianeti rocciosi attorno a nane rosse. I risultati si leggono nel quadro della linea costiera cosmica, cioè l'idea che i pianeti piccoli esposti a molta radiazione di alta energia perdano l'atmosfera: la posizione di quella linea è la domanda principale a cui gli strumenti attuali cercano di rispondere.

## Il confronto locale {#locale}

| Grandezza | {{pianeta}} con l'atmosfera attuale | {{pianeta}} come roccia nuda |
|---|---|---|
| temperatura dell'emisfero diurno | {{T|1}} kelvin | circa 243 |
| profondità dell'eclissi a quindici micrometri | 57 parti per milione | 25 |
| rapporto fra le due | 2,3 | riferimento |

La terza riga misura la sensibilità del metodo: un'atmosfera come quella locale, con il {{co2p|1}} per cento di anidride carbonica, raddoppierebbe il segnale rispetto a una roccia nuda, e la differenza rientra nelle capacità degli strumenti spaziali per stelle vicine.

Ilario Bevilacqua osserva che la misura richiederebbe comunque la somma di molte eclissi, perché venticinque parti per milione di differenza su una stella debole restano sotto il rumore di una singola osservazione. Il programma usa il caso locale come esercizio di dimensionamento, e il modulo sulla stima svolge il conto delle ore necessarie.

## La temperatura di brillanza {#brillanza}

La grandezza che una misura di emissione fornisce direttamente è la temperatura di brillanza, cioè la temperatura che un corpo nero dovrebbe avere per emettere, a quella lunghezza d'onda, la radianza osservata. La temperatura di brillanza coincide con la temperatura fisica soltanto se il corpo emette come un corpo nero perfetto a quella lunghezza d'onda, condizione che una superficie rocciosa approssima bene e che un'atmosfera approssima male, perché emette molto nelle bande e poco nelle finestre.

Ne segue una regola di lettura. Se le temperature di brillanza misurate a lunghezze d'onda diverse coincidono, l'oggetto si comporta come un corpo nero, quindi probabilmente una superficie: è il caso dei pianeti rocciosi privi di atmosfera. Se differiscono, l'emissione proviene da quote diverse con temperature diverse, quindi esiste un'atmosfera strutturata. Il confronto fra due o tre lunghezze d'onda fornisce perciò una diagnosi qualitativa prima di qualunque modello dettagliato.

| Osservazione | Lettura |
|---|---|
| temperature di brillanza uguali a più lunghezze d'onda | superficie, emissione di corpo nero |
| temperatura minore nelle bande | atmosfera con strati alti più freddi |
| temperatura maggiore nelle bande | inversione termica |
| temperatura diurna vicina al valore di equilibrio | ridistribuzione efficiente del calore |

L'ultima riga vale per {{pianeta}}, la cui atmosfera di {{pBar|3}} bar trasporta calore con efficienza elevata, e la differenza fra i due emisferi resta di poche decine di kelvin.

Un secondo elemento di cautela riguarda la stella. La relazione fra la profondità dell'eclissi e le temperature assume che anche la stella emetta come un corpo nero, e lo spettro reale di una nana rossa nell'infrarosso medio se ne discosta per via delle bande molecolari della sua atmosfera. I valori calcolati con la legge di Planck restano quindi indicativi, e le analisi accurate usano uno spettro stellare modellato invece di un corpo nero. Il programma di {{colonia}} dispone di spettri di {{stella}} misurati dalla stazione delle occultazioni, e li usa proprio per quantificare lo scarto rispetto al corpo nero.

## Perché il contrasto cresce con la lunghezza d'onda {#contrasto}

La profondità di un'eclissi secondaria contiene il rapporto fra le radianze del pianeta e della stella, e quel rapporto dipende fortemente dalla lunghezza d'onda. Nella parte della curva di Planck in cui l'esponente è grande, cioè a lunghezze d'onda corte rispetto al massimo di emissione, la radianza cresce in modo esponenziale con la temperatura: un pianeta a trecento kelvin e una stella a tremila emettono quindi in rapporti enormemente sfavorevoli. A lunghezze d'onda lunghe, dove l'esponente diventa piccolo, la radianza diventa proporzionale alla temperatura, e il rapporto si avvicina al rapporto fra le temperature.

| Lunghezza d'onda | Esponente per il pianeta | Rapporto delle radianze |
|---|---|---|
| 2 micrometri | 23,6 | circa $5\times10^{-10}$ |
| 5 | 9,45 | $1{,}2\times10^{-4}$ |
| 15 | 3,15 | 0,0165 |
| 25 | 1,89 | 0,0368 |

Le quattro righe coprono otto ordini di grandezza, e spiegano perché le ricerche di atmosfere su pianeti temperati si concentrino oltre i dieci micrometri.

Il limite superiore utile dipende dallo strumento invece che dalla fisica: oltre i venticinque o trenta micrometri l'emissione termica dello strumento stesso e la rarefazione dei fotoni rendono le misure impraticabili. L'intervallo utile per i pianeti temperati si colloca perciò fra dieci e venticinque micrometri, e la banda dell'anidride carbonica a quindici vi cade nel mezzo, circostanza che il programma osservativo dedicato ai mondi rocciosi sfrutta.

Per {{pianeta}} il calcolo dà 57 parti per milione a quindici micrometri e 127 a venticinque, quindi un segnale più che doppio alla lunghezza d'onda più lunga. La scelta di misurare a quindici invece che a venticinque dipende da due ragioni: la banda dell'anidride carbonica vi cade, quindi la misura è diagnostica rispetto alla composizione, e la sensibilità degli strumenti decresce verso l'infrarosso lontano.

## Domande {#esercizi}

::: esercizio Perché quindici micrometri [base]
Perché le ricerche di atmosfere sui pianeti rocciosi misurano l'eclissi a quindici micrometri?
>>> soluzione
Perché un'atmosfera agisce in due modi concordi: raffredda l'emisfero diurno trasportando calore verso la notte e, se contiene anidride carbonica, assorbe proprio in quella banda.
:::

::: esercizio Bande in emissione [medio]
Quando le bande di uno spettro di emissione appaiono come picchi invece che come depressioni?
>>> soluzione
Quando gli strati alti sono più caldi di quelli bassi, cioè in presenza di un'inversione termica: nelle bande assorbite la radiazione proviene dalle quote alte, che in quel caso emettono di più.
:::

::: esercizio Il punto caldo spostato [avanzato]
Perché un punto caldo spostato verso est indica venti intensi?
>>> soluzione
Perché su un pianeta in rotazione sincrona il punto più caldo coinciderebbe con il punto sotto la stella se il calore non venisse trasportato. Un'atmosfera che circola porta il gas scaldato verso est, nella direzione della rotazione, e il massimo dell'emissione si sposta di conseguenza: l'entità dello spostamento misura il rapporto fra il tempo di trasporto e il tempo di raffreddamento radiativo. La curva di fase lo rivela perché il massimo della luce totale cade prima dell'eclissi secondaria invece che in coincidenza con essa, e la misura di Knutson e collaboratori del 2007 fu la prima a mostrarlo.
:::

## Fonti {#fonti}

Registro delle occultazioni di {{colonia}}, modulo dell'emissione. Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione Emissione, eclissi secondarie e curve di fase.

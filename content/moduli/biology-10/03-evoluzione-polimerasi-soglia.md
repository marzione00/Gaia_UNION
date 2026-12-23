---
id: m03
titolo: Evoluzione in provetta e ribozimi polimerasi
sottotitolo: Selezione, aptameri, copiatrici di RNA, soglia d'errore e problemi aperti
tipo: capitolo
livello: approfondisci
minuti: 65
luogo: base
concetti: evoluzione in provetta; aptamero; ligasi di classe I; ribozima polimerasi; soglia d'errore; precisione di copiatura; TNA; PNA
fonti: S. Spiegelman, Quarterly Reviews of Biophysics 4, 213 (1971); D. P. Bartel, J. W. Szostak, Science 261, 1411 (1993); N. Papastavrou et al., PNAS 121, e2321592121 (2024); Libro della galassia, capitolo «Il mondo a RNA», sezioni L'evoluzione in provetta, Ribozimi che copiano l'RNA, Da dove viene l'RNA? e Dall'RNA alle proteine e al DNA
c-gr: g/9.81
---

Yevgenia Sorokina tiene il laboratorio di evoluzione in provetta nella seconda base, e misura il lavoro in cicli invece che in giorni: un ciclo di selezione e amplificazione richiede dodici ore, e un esperimento ne conta fra dieci e cinquanta.

## La prima evoluzione in provetta {#spiegelman}

Nel 1967 Sol Spiegelman mise l'RNA di un batteriofago, lungo oltre quattromila nucleotidi, in una soluzione con l'enzima che lo copia e i nucleotidi.

Dopo un breve intervallo trasferiva una goccia in una provetta fresca, e così via.

In quelle condizioni conta soltanto la velocità di copiatura: al settantaquattresimo trasferimento la molecola dominante aveva perso oltre quattro quinti della sequenza originale, conservando le parti riconosciute dall'enzima.

| Grandezza | Valore |
|---|---|
| lunghezza iniziale | 4 220 nucleotidi |
| lunghezza finale | circa 550 nucleotidi |
| trasferimenti | 74 |
| aumento della velocità di copiatura | circa 15 volte |

L'esperimento dimostrò che una popolazione di molecole evolve per selezione in assenza di qualunque cellula, e che l'evoluzione ottimizza quello che l'ambiente premia, in questo caso la sola velocità.

## La tecnica moderna {#tecnica}

Negli anni novanta l'idea è diventata una tecnica di laboratorio, la selezione in vitro.

1. Si parte da una miscela enorme di RNA con sequenze casuali, prodotta con sintesi chimica del DNA e trascrizione.
2. Si sottopone la miscela a una prova funzionale, per esempio legarsi a un bersaglio fissato su una colonna.
3. Si conservano le poche molecole che la superano.
4. Si moltiplicano, introducendo di proposito qualche errore.
5. Si ripete.

Dopo alcune decine di cicli la miscela è dominata da molecole efficienti nella funzione richiesta.

Nel 1990 i gruppi di Larry Gold e di Jack Szostak ottennero così i primi **aptameri**, RNA che legano in modo specifico una molecola bersaglio.

| Prova funzionale | Prodotto ottenuto |
|---|---|
| legame a un colorante | aptamero, 1990 |
| legame a un amminoacido | aptamero selettivo per l'enantiomero |
| unione di due catene di RNA | ligasi, 1993 |
| taglio di un legame peptidico | ribozima proteasi |
| formazione di un legame carbonio-carbonio | ribozima Diels-Alder |
| aggiunta di nucleotidi su stampo | polimerasi, dal 2001 |

::: figura libro-selezione
{"w":680,"h":240,"items":[{"t":"rect","p":[30,30,220,46],"c":"body","r":4},{"t":"poly","pts":[[30,30],[250,30],[250,76],[30,76]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[140.0,50.0],"s":"miscela di 10¹⁵","c":"force2","size":11},{"t":"text","p":[140.0,64.0],"s":"sequenze casuali","c":"force2","size":11},{"t":"rect","p":[430,30,220,46],"c":"body","r":4},{"t":"poly","pts":[[430,30],[650,30],[650,76],[430,76]],"close":true,"c":"force","w":1.6},{"t":"text","p":[540.0,50.0],"s":"prova funzionale:","c":"force","size":11},{"t":"text","p":[540.0,64.0],"s":"legame o reazione","c":"force","size":11},{"t":"rect","p":[430,170,220,46],"c":"body","r":4},{"t":"poly","pts":[[430,170],[650,170],[650,216],[430,216]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[540.0,190.0],"s":"si conservano","c":"force4","size":11},{"t":"text","p":[540.0,204.0],"s":"le molecole riuscite","c":"force4","size":11},{"t":"rect","p":[30,170,220,46],"c":"body","r":4},{"t":"poly","pts":[[30,170],[250,170],[250,216],[30,216]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[140.0,190.0],"s":"moltiplicazione","c":"force3","size":11},{"t":"text","p":[140.0,204.0],"s":"con qualche errore","c":"force3","size":11},{"t":"arrow","p":[252,53,428,53],"c":"ax","w":1.8,"head":9},{"t":"arrow","p":[540,78,540,168],"c":"ax","w":1.8,"head":9},{"t":"arrow","p":[428,193,252,193],"c":"ax","w":1.8,"head":9},{"t":"arrow","p":[140,168,140,78],"c":"ax","w":1.8,"head":9},{"t":"text","p":[340,118],"s":"si ripete per","c":"muted","size":11},{"t":"text","p":[340,134],"s":"una decina di cicli","c":"muted","size":11}]}
---
Il ciclo dell'evoluzione in provetta. Una miscela di sequenze casuali viene sottoposta a una prova funzionale; le molecole che la superano vengono moltiplicate con qualche errore, che introduce nuove varianti, e la miscela arricchita viene messa di nuovo alla prova. Variazione, selezione ed ereditarietà sono gli stessi ingredienti dell'evoluzione naturale.
:::

## La ligasi di classe I {#ligasi}

Nel 1993 David Bartel e Jack Szostak cercarono, in una miscela di circa $10^{15}$ molecole diverse con duecentoventi nucleotidi casuali, RNA capaci di unire due catene con un legame fosfodiesterico.

Ne trovarono diverse famiglie, e la più attiva, la ligasi di classe I, accelera la reazione di milioni di volte rispetto a quella non catalizzata.

Il suo nucleo catalitico conta circa novanta nucleotidi, cioè una struttura complessa emersa da sequenze casuali in una decina di cicli.

Il conto sullo spazio delle sequenze rende il risultato notevole: le sequenze possibili di duecentoventi nucleotidi sono $4^{220} = 3\times10^{132}$, e la miscela ne conteneva una frazione inconcepibilmente piccola.

Se nonostante questo la ricerca ha avuto successo, le molecole con una data funzione devono essere relativamente frequenti nello spazio delle sequenze, e il modulo sulla stima sviluppa il conto.

## I ribozimi polimerasi {#polimerasi}

Il cuore dell'ipotesi è una molecola mai trovata in natura: un ribozima capace di copiare qualunque RNA, compreso se stesso.

| Anno | Gruppo | Risultato | Lunghezza copiata |
|---|---|---|---|
| 2001 | Bartel | polimerasi dalla ligasi di classe I | 14 nucleotidi |
| 2011 | Holliger | polimerasi migliorata | 95 nucleotidi |
| 2013 | Holliger | evoluzione nel ghiaccio | 206 nucleotidi |
| 2016 | Joyce e Horning | amplificazione dei due filamenti | ciclica |
| 2024 | Papastavrou e Joyce | evoluzione di un ribozima catalizzata da RNA | 8 cicli |

La riga del 2001 contiene il problema in forma cruda: il ribozima era lungo circa duecento nucleotidi e ne copiava quattordici.

La precisione era alta: dei 1 100 nucleotidi aggiunti e sequenziati in un esperimento, 1 088 corrispondevano allo stampo, cioè una precisione del 98,9 per cento.

La riga del 2013 interessa questo pianeta in modo particolare, perché la polimerasi fu fatta evolvere nel ghiaccio, nelle vene di salamoia fra i cristalli, le stesse condizioni che le piane poligonali locali offrono.

Il risultato del 2024 è il più vicino all'obiettivo: una polimerasi con precisione migliorata copiò ripetutamente un ribozima a testa di martello e il suo complementare, le copie furono selezionate per la capacità di tagliare un bersaglio, e in otto cicli di evoluzione catalizzata soltanto da RNA comparvero varianti più facili da copiare e ancora attive.

Con una polimerasi meno precisa, nello stesso esperimento, le sequenze accumulavano errori e perdevano la funzione.

Nessun ribozima noto copia per intero una molecola lunga quanto se stesso.

::: figura libro-tappe
{"w":760,"h":340,"items":[{"t":"arrow","p":[40,170,735,170],"c":"ax","w":1.6,"head":8},{"t":"line","p":[112.0,166,112.0,174],"c":"muted","w":1.2},{"t":"line","p":[216.0,166,216.0,174],"c":"muted","w":1.2},{"t":"line","p":[320.0,166,320.0,174],"c":"muted","w":1.2},{"t":"line","p":[424.0,166,424.0,174],"c":"muted","w":1.2},{"t":"line","p":[528.0,166,528.0,174],"c":"muted","w":1.2},{"t":"line","p":[632.0,166,632.0,174],"c":"muted","w":1.2},{"t":"line","p":[80.8,170,80.8,130],"c":"force2","w":1.2},{"t":"circle","p":[80.8,170,4],"c":"force2"},{"t":"text","p":[80.8,94],"s":"1967","c":"force2","size":11},{"t":"text","p":[80.8,108],"s":"Spiegelman:","c":"ax","size":10},{"t":"text","p":[80.8,122],"s":"evoluzione in provetta","c":"ax","size":10},{"t":"line","p":[91.2,170,91.2,210],"c":"force2","w":1.2},{"t":"circle","p":[91.2,170,4],"c":"force2"},{"t":"text","p":[91.2,226],"s":"1968","c":"force2","size":11},{"t":"text","p":[91.2,240],"s":"Crick e Orgel:","c":"ax","size":10},{"t":"text","p":[91.2,254],"s":"prima l’RNA","c":"ax","size":10},{"t":"line","p":[236.8,170,236.8,130],"c":"force","w":1.2},{"t":"circle","p":[236.8,170,4],"c":"force"},{"t":"text","p":[236.8,94],"s":"1982","c":"force","size":11},{"t":"text","p":[236.8,108],"s":"Cech e Altman:","c":"ax","size":10},{"t":"text","p":[236.8,122],"s":"i ribozimi","c":"ax","size":10},{"t":"line","p":[278.4,170,278.4,210],"c":"force","w":1.2},{"t":"circle","p":[278.4,170,4],"c":"force"},{"t":"text","p":[278.4,226],"s":"1986","c":"force","size":11},{"t":"text","p":[278.4,240],"s":"Gilbert: «mondo","c":"ax","size":10},{"t":"text","p":[278.4,254],"s":"a RNA»","c":"ax","size":10},{"t":"line","p":[351.2,170,351.2,78],"c":"force2","w":1.2},{"t":"circle","p":[351.2,170,4],"c":"force2"},{"t":"text","p":[351.2,42],"s":"1993","c":"force2","size":11},{"t":"text","p":[351.2,56],"s":"ligasi da sequenze","c":"ax","size":10},{"t":"text","p":[351.2,70],"s":"casuali","c":"ax","size":10},{"t":"line","p":[424.0,170,424.0,262],"c":"force","w":1.2},{"t":"circle","p":[424.0,170,4],"c":"force"},{"t":"text","p":[424.0,278],"s":"2000","c":"force","size":11},{"t":"text","p":[424.0,292],"s":"il ribosoma","c":"ax","size":10},{"t":"text","p":[424.0,306],"s":"è un ribozima","c":"ax","size":10},{"t":"line","p":[434.4,170,434.4,130],"c":"force3","w":1.2},{"t":"circle","p":[434.4,170,4],"c":"force3"},{"t":"text","p":[434.4,94],"s":"2001","c":"force3","size":11},{"t":"text","p":[434.4,108],"s":"polimerasi:","c":"ax","size":10},{"t":"text","p":[434.4,122],"s":"14 nucleotidi","c":"ax","size":10},{"t":"line","p":[517.6,170,517.6,210],"c":"force4","w":1.2},{"t":"circle","p":[517.6,170,4],"c":"force4"},{"t":"text","p":[517.6,226],"s":"2009","c":"force4","size":11},{"t":"text","p":[517.6,240],"s":"replicazione","c":"ax","size":10},{"t":"text","p":[517.6,254],"s":"autosostenuta","c":"ax","size":10},{"t":"line","p":[559.2,170,559.2,78],"c":"force3","w":1.2},{"t":"circle","p":[559.2,170,4],"c":"force3"},{"t":"text","p":[559.2,42],"s":"2013","c":"force3","size":11},{"t":"text","p":[559.2,56],"s":"nel ghiaccio:","c":"ax","size":10},{"t":"text","p":[559.2,70],"s":"206 nucleotidi","c":"ax","size":10},{"t":"line","p":[673.6,170,673.6,262],"c":"force4","w":1.2},{"t":"circle","p":[673.6,170,4],"c":"force4"},{"t":"text","p":[673.6,278],"s":"2024","c":"force4","size":11},{"t":"text","p":[673.6,292],"s":"evoluzione","c":"ax","size":10},{"t":"text","p":[673.6,306],"s":"catalizzata da RNA","c":"ax","size":10}]}
---
Alcune tappe della ricerca sul mondo a RNA, dalla prima evoluzione in provetta del 1967 all'evoluzione di un ribozima catalizzata soltanto da RNA, nel 2024. Le date si riferiscono alla pubblicazione dei risultati.
:::

## La soglia d'errore {#soglia}

Perché la precisione conta tanto si vede con un conto.

Se le copie corrette di un ribozima funzionale hanno un vantaggio $s$ nella moltiplicazione rispetto alle varianti difettose, la sequenza si mantiene nella popolazione quando il vantaggio compensa le perdite per errore, cioè quando $sQ > 1$ con $Q = q^L$.

Prendendo i logaritmi:

$$L < \frac{\ln s}{-\ln q} \simeq \frac{\ln s}{1 - q} ,$$

valida per precisione vicina a uno.

| Precisione q | Vantaggio s | Lunghezza massima |
|---|---|---|
| 0,99 | 10 | 229 |
| 0,99 | 100 | 458 |
| 0,999 | 10 | 2 301 |
| 0,95 | 10 | 45 |
| 0,90 | 10 | 22 |

Manfred Eigen formulò nel 1971 questa relazione, che lega la precisione della copiatura alla quantità di informazione conservabile.

La prima riga è la trappola dell'ipotesi: con la precisione dei migliori ribozimi, circa 0,99, la lunghezza conservabile è di duecentotrenta nucleotidi, e un ribozima polimerasi ne richiede almeno altrettanti.

Il sistema è quindi al limite, e il risultato del 2024 mostra che migliorare la precisione sposta il limite nella direzione giusta.

## Da dove viene l'RNA {#origine}

L'ipotesi sposta il problema dell'origine più indietro invece di risolverlo.

| Difficoltà | Stato |
|---|---|
| il ribosio si forma insieme a decine di zuccheri e si decompone | attenuata, vie che lo evitano |
| i nucleotidi richiedono che base, zucchero e fosfato si uniscano | attenuata, sintesi di Sutherland |
| servono nucleotidi di una sola forma speculare | irrisolta |
| le catene devono superare qualche decina di nucleotidi | parziale, argille e cicli |
| serve una polimerasi primordiale | irrisolta |

Gerald Joyce e Leslie Orgel chiamarono il ribozima polimerasi primordiale «il sogno del biologo molecolare», perché la sua esistenza è richiesta e la sua comparsa da una miscela prebiotica resta inspiegata.

Un'alternativa è che l'RNA sia stato preceduto da un polimero più semplice, capace di appaiarsi con esso e trasmettergli l'informazione.

| Candidato | Differenza dall'RNA | Prove |
|---|---|---|
| TNA | treosio, zucchero a quattro carboni, invece del ribosio | forma doppie eliche con l'RNA, evolve aptameri e qualche catalizzatore |
| PNA | scheletro peptidico invece di zuccheri e fosfati | forma doppie eliche con l'RNA |
| GNA | glicerolo invece del ribosio | forma doppie eliche fra sé |

Nessuna traccia di questi polimeri sopravvive nelle cellule, quindi la loro esistenza passata resta un'ipotesi senza testimoni.

## Il passaggio alle proteine e al DNA {#transizione}

Se il mondo a RNA è esistito, è stato superato, e il passaggio avrebbe lasciato due tracce: il ribosoma, ancora fatto in gran parte di RNA, e il codice genetico, che usa RNA di trasporto per associare triplette a amminoacidi.

Una proposta è che gli amminoacidi siano entrati nel mondo a RNA come cofattori: molecole simili agli RNA di trasporto, cariche di un amminoacido, avrebbero aiutato i ribozimi, e due amminoacidi tenuti vicini su uno stampo avrebbero potuto unirsi.

Brevi peptidi capaci di stabilizzare i ribozimi sarebbero stati favoriti, e col tempo le catene di amminoacidi, più versatili, avrebbero sostituito l'RNA come catalizzatore.

Il passaggio al DNA ha vantaggi evidenti.

**Primo vantaggio.** Senza l'ossidrile in posizione due primo la catena è molto più stabile, quindi genomi lunghi diventano possibili.

**Secondo vantaggio.** La timina al posto dell'uracile permette di riparare un danno frequente: la citosina perde spontaneamente un gruppo amminico e diventa uracile, e in un genoma a DNA ogni uracile è riconoscibile come errore, cosa impossibile in un genoma a RNA.

Gli enzimi che producono DNA da RNA, come la trascrittasi inversa dei retrovirus, mostrano che il passaggio è chimicamente possibile, e la sintesi dei desossiribonucleotidi dai ribonucleotidi ne è probabilmente il ricordo.

## La discendenza della ligasi {#discendenza}

Le polimerasi a RNA hanno tutte la stessa origine, la ligasi di classe I ottenuta nel 1993 da una libreria casuale, e ne derivano attraverso una successione di modifiche documentate.

| Passaggio | Intervento | Risultato |
|---|---|---|
| ligasi di classe I, 1993 | selezione da libreria casuale | unisce due frammenti appaiati |
| aggiunta di un secondo dominio, 2001 | progetto e selezione | estende uno stampo di 14 nucleotidi |
| selezione di varianti, 2007 | mutazione e selezione | 20 nucleotidi |
| selezione su microsfere, 2011 | nuovo metodo di selezione | 95 nucleotidi |
| selezione nel ghiaccio, 2013 | cambio dell'ambiente di selezione | 206 nucleotidi |

L'ultima riga merita attenzione perché l'intervento riguarda l'ambiente invece della molecola: selezionando nel ghiaccio eutettico, dove i reagenti si concentrano e la degradazione rallenta, sono emerse varianti che in soluzione non si sarebbero mai affermate.

Il fatto che un cambio di ambiente abbia più che raddoppiato la lunghezza copiata è il risultato che ha orientato il programma di questa colonia.

| Grandezza | Ligasi del 1993 | Polimerasi del 2013 |
|---|---|---|
| lunghezza | 186 nucleotidi | circa 200 |
| modifiche rispetto all'origine | nessuna | un dominio in più e una decina di sostituzioni |
| nucleotidi copiati | 0 | 206 |
| precisione | non applicabile | 0,989 |

La seconda riga è quella che sorprende: un dominio accessorio e una decina di sostituzioni separano una ligasi che unisce due frammenti da una polimerasi che copia duecento nucleotidi.

La vicinanza nello spazio delle sequenze fra due funzioni così diverse sostiene l'immagine delle isole funzionali connesse da creste, discussa nel modulo sulla stima, e indica che l'evoluzione di una polimerasi primordiale non richiedeva di attraversare un deserto di molecole inattive.

Habib Rahimi osserva però che la ligasi di partenza era stata selezionata da una libreria di $10^{15}$ molecole, cioè con risorse che nessuno stagno primordiale avrebbe avuto, e che il passaggio resta quindi plausibile senza essere dimostrato.

## Domande {#esercizi}

::: esercizio La lunghezza massima [base]
Con precisione 0,98 e vantaggio 10, quale lunghezza massima conservabile?
>>> soluzione
$L < \ln 10/(1 - 0{,}98) = 2{,}303/0{,}02 = 115$ nucleotidi.
:::

::: esercizio Il problema del 2001 [medio]
Perché un ribozima di 200 nucleotidi che ne copia 14 è lontano dall'obiettivo?
>>> soluzione
Perché per copiare se stesso dovrebbe sintetizzare almeno duecento nucleotidi, cioè quattordici volte quello che riesce a fare. Il divario fra lunghezza propria e lunghezza copiata è la misura della distanza dall'autoreplicazione.
:::

::: esercizio La trappola della soglia [avanzato]
La soglia d'errore pone un problema circolare all'ipotesi del mondo a RNA. Spiegarlo e indicare le vie d'uscita proposte.
>>> soluzione
Il problema è che un ribozima polimerasi abbastanza preciso da conservare la propria sequenza deve essere lungo, perché la precisione richiede una struttura complessa, e una molecola lunga richiede una precisione alta per essere conservata: la soglia lega le due grandezze in modo circolare.
:::

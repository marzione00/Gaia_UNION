---
id: m15
titolo: La settimana delle alghe
sottotitolo: Dal diario di bordo della prima spedizione, giorni 12-18
tipo: diario
livello: applica
minuti: 20
luogo: sito:abbandonato, sito:avamposto
concetti: tempo di raddoppio; equazioni esponenziali; grafici semilogaritmici; fattore di crescita e tasso percentuale; logaritmo naturale
fonti: Matematica di base, dispensa del corso; il diario e l'equipaggio sono di fantasia
c-N1: 5
c-N2: 8.4
c-td: 2*ln(2)/ln(N2/N1)
c-q: (N2/N1)^(1/2)
c-target: 200
c-tt: ln(target/N1)/ln(q)
c-m17: N1*q^5
c-m17b: 0.52*m17
c-m22: m17b*q^5
c-tn: ln(target/m22)/ln(q)
c-dn: 22+tn
c-q25: 1.19
c-t25: ln(2)/ln(q25)
---
## Giorno 12 {#g12}

L'avamposto è finalmente pressurizzato e la temperatura interna è stabile. Oggi abbiamo aperto la provetta delle alghe arrivata con la navetta e ne abbiamo versato il contenuto nella vasca di prova: {{N1}} grammi, pesati con la bilancia di precisione. Il programma prevede di arrivare a duecento grammi, la quantità necessaria per avviare la prima vasca della serra grande. Nadia vuole sapere quando potremo farlo, per organizzare il trasferimento. Le ho risposto che lo sapremo dopo due giorni di misure.

## Giorno 14 {#g14}

Pesata delle alghe dopo due giorni: {{N2|1}} grammi. In due giorni la massa è stata moltiplicata per {{N2|1}}/{{N1}}, cioè per circa 1,68. Se il fattore resta costante, il fattore giornaliero è la radice quadrata di 1,68, circa {{q|2}}. Il tempo di raddoppio si ricava dalla relazione $q^{t} = 2$ con il fattore di due giorni:

$$t_d = 2\,\frac{\ln 2}{\ln({{N2|1}}/{{N1}})} \approx {{td|1}} \text{ giorni}.$$

Per arrivare a duecento grammi occorre un fattore 40 rispetto alla partenza, cioè circa cinque raddoppi e un terzo. La previsione è di circa {{tt|0}} giorni dall'inizio. Nadia ha segnato sul calendario il giorno 26.

Paolo, che non si fida delle previsioni, ha fatto notare che due misure sono poche per sapere se la crescita è davvero esponenziale. Ha ragione. Abbiamo deciso di pesare ogni giorno e di riportare i valori su un grafico con l'asse verticale logaritmico: se i punti si allineano, la previsione regge.

## Giorno 16 {#g16}

I punti dei giorni 12, 13, 14, 15 e 16 stanno quasi su una retta sul grafico semilogaritmico. La pendenza è quella prevista. Paolo ha però osservato una cosa: sul grafico con l'asse normale, che avevamo disegnato prima, i punti sembravano «accelerare», e qualcuno aveva proposto di ridurre la luce per non far crescere troppo le alghe. Sul grafico semilogaritmico si vede che il ritmo è costante: la crescita sembra accelerare soltanto perché la quantità aggiunta ogni giorno cresce con la massa. Abbiamo lasciato la luce com'era.

## Giorno 17 {#g17}

Problema. Nella vasca è comparsa una schiuma grigiastra: un batterio portato da qualcuno di noi, probabilmente. La biologa ha prelevato un campione. Se il batterio raddoppia ogni ora, come molti batteri in condizioni favorevoli, in un giorno può moltiplicarsi per più di sedici milioni. Abbiamo trattato la vasca e filtrato l'acqua; abbiamo perso una parte delle alghe, che ora pesano poco più della metà di ieri.

Il calcolo di Nadia: perdere metà della massa equivale a tornare indietro di un tempo di raddoppio, circa {{td|1}} giorni. Il trasferimento slitta di quel tanto. Nessuna tragedia, ma una lezione sulla pulizia.

## Giorno 18 {#g18}

La crescita è ripresa con lo stesso ritmo. Abbiamo aggiornato la previsione e Nadia ha spostato il segno sul calendario. Annoto per chi verrà dopo tre regole che abbiamo imparato questa settimana.

1. Due misure bastano per una prima stima del tempo di raddoppio, ma servono molte misure per sapere se il modello esponenziale vale.
2. Il grafico con l'asse logaritmico mostra se il ritmo di crescita è costante; quello con l'asse normale inganna.
3. Una perdita di metà della massa costa un tempo di raddoppio, qualunque sia la massa: in una crescita esponenziale, gli incidenti si misurano in raddoppi persi.

## Giorno 22 {#g22}

Pesata di controllo: {{m22|1}} grammi. Dopo la contaminazione le alghe pesavano {{m17b|1}} grammi, e in cinque giorni la massa è stata moltiplicata per circa {{q|2}} alla quinta, come prima dell'incidente. Ho rifatto la previsione partendo da oggi: per passare da {{m22|1}} a duecento grammi servono

$$t = \frac{\ln(200/{{m22|1}})}{\ln {{q|2}}} \approx {{tn|1}} \text{ giorni},$$

quindi il trasferimento cadrebbe intorno al giorno {{dn|0}}. La differenza con la prima previsione è di circa due giorni e mezzo, poco meno di un tempo di raddoppio, perché dopo la contaminazione restava un po' più della metà delle alghe: la regola del giorno 18 ha funzionato. Nadia ha osservato che si poteva arrivare allo stesso numero senza logaritmi, aggiungendo un tempo di raddoppio alla data vecchia. Ho risposto che è vero, ed è proprio questa la comodità del modello esponenziale: un incidente che dimezza la massa sposta tutta la curva di un intervallo fisso.

## Giorno 25 {#g25}

Il rapporto fra le pesate di due giorni consecutivi è sceso a {{q25|2}}. Fino a ieri era stabile intorno a {{q|2}}. Con un fattore di {{q25|2}} al giorno il tempo di raddoppio salirebbe a {{t25|1}} giorni. Paolo ha guardato la vasca controluce: l'acqua è diventata di un verde così scuro che le alghe del fondo ricevono poca luce. Le alghe della superficie fanno ombra alle altre, e la crescita rallenta perché la risorsa che manca adesso è la luce.

Abbiamo diviso la coltura in due vasche di prova, ciascuna con metà della massa. Il giorno dopo il rapporto è tornato vicino al valore iniziale. Nel grafico semilogaritmico il rallentamento si vede bene: gli ultimi punti stanno sotto la retta, e la distanza dalla retta cresce ogni giorno. Sul grafico con l'asse normale lo stesso rallentamento era quasi invisibile.

## Giorno 28 {#g28}

Le due vasche insieme superano i duecento grammi. Il trasferimento nella serra grande è avvenuto stamattina, con un giorno di anticipo sulla previsione del giorno 22, perché la divisione delle vasche ha recuperato una parte del tempo perduto. Aggiungo una quarta regola alle tre del giorno 18.

4. Quando il rapporto fra misure successive comincia a scendere, la crescita ha incontrato un limite. Prima di correggere il modello conviene cercare la risorsa che manca: luce, nutrimento, spazio. Togliere il limite fa tornare la crescita esponenziale; ignorarlo rende sbagliata ogni previsione successiva.

## Commento per lo studente {#commento}

Il diario è inventato, ma ogni episodio corrisponde a un'idea dei moduli di questo pianeta. Il calcolo del tempo di raddoppio da due misure usa il logaritmo del rapporto; la previsione risolve un'equazione esponenziale; il grafico semilogaritmico distingue una crescita a ritmo costante da una che accelera davvero; la contaminazione batterica mostra quanto possa essere rapida una crescita con tempo di raddoppio breve. La terza regola del diario è la più generale: in una crescita esponenziale perdere una frazione della quantità equivale a perdere un tempo fisso, indipendente dalla quantità. Le ultime pagine aggiungono il punto in cui il modello esponenziale smette di valere: la coltura troppo densa si fa ombra da sola, il rapporto fra misure successive scende e la crescita prende la forma logistica studiata nel registro della serra abbandonata.

## Domanda di controllo {#controllo}

::: esercizio Un terzo perduto [medio]
Se la contaminazione avesse distrutto un terzo delle alghe invece della metà, quanto tempo avrebbe fatto perdere?
>>> soluzione
Restano i due terzi della massa: per recuperarli serve il tempo in cui la massa si moltiplica per $3/2$, cioè $t_d\,\ln 1{,}5/\ln 2 \approx 0{,}58\,t_d$, poco più di metà di un tempo di raddoppio.
:::

::: esercizio La previsione del giorno 22 [medio]
Il giorno 22 le alghe pesano {{m22|1}} grammi e il fattore giornaliero è {{q|2}}. Calcola il giorno del trasferimento a duecento grammi e confrontalo con la previsione fatta il giorno 14. Perché la differenza è vicina a un tempo di raddoppio?
>>> soluzione
Servono $\ln(200/{{m22|1}})/\ln {{q|2}} \approx {{tn|1}}$ giorni, quindi il trasferimento cade intorno al giorno {{dn|0}}, contro il giorno 26 previsto all'inizio. Dimezzare la quantità in una crescita esponenziale equivale a tornare indietro di un tempo di raddoppio, circa {{td|1}} giorni, qualunque sia la massa in quel momento; la contaminazione ha lasciato un po' più della metà delle alghe, e il ritardo è di conseguenza un po' minore.
:::

::: esercizio Il rapporto che scende [base]
Il giorno 25 il fattore giornaliero passa da {{q|2}} a {{q25|2}}. Di quanto si allunga il tempo di raddoppio? Che cosa suggerisce il cambiamento?
>>> soluzione
Il tempo di raddoppio passa da circa {{td|1}} a $\ln 2/\ln {{q25|2}} \approx {{t25|1}}$ giorni. Un fattore che scende indica che una risorsa comincia a mancare: in questo caso la luce, perché la coltura è diventata troppo densa.
:::

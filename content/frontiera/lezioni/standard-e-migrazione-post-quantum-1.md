---
unit: standard-e-migrazione-post-quantum-1
titolo: Minaccia quantistica e tempi di migrazione
sottotitolo: Quali dati sono già esposti, quali protezioni reggono, e perché il calendario si decide prima della macchina
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Registrazioni conservate per il futuro
Una macchina capace di eseguire l'[algoritmo di Shor](unit:algoritmo-di-shor-4) sulle chiavi in uso ancora manca. Nessuno, però, ne ha bisogno oggi per attaccare i messaggi di oggi. Chi controlla un cavo può copiare il traffico cifrato, conservarlo per anni a poche decine di euro per terabyte, e aspettare. Quali dati, fra quelli spediti questa mattina, saranno ancora importanti quando la macchina arriverà?
:::

La domanda rovescia il modo abituale di pensare a un pericolo. Di solito ci si difende quando la minaccia compare. Qui la minaccia futura agisce sul presente, e la data che conta è quella in cui si **smette** di usare le serrature vecchie.

## L'idea in parole {#idea}

::: idea Inchiostro che svanirà in un anno ignoto
Un archivio conserva milioni di lettere, ciascuna coperta da una striscia d'inchiostro nero. L'inchiostro è ottimo, e si sa che un giorno diventerà trasparente, tutto insieme. L'anno è ignoto. Le lettere sono già in mano a chi vorrebbe leggerle, che può solo attendere. Una lettera che perde interesse fra sei mesi è al sicuro. Una che deve restare segreta trent'anni è una scommessa. E ogni giorno se ne aggiungono altre, finché qualcuno non cambia inchiostro.
:::

Cambiare inchiostro protegge le lettere future. Per quelle già consegnate non c'è rimedio.

L'analogia ha due limiti.

- L'inchiostro svanisce per tutte insieme. Una macchina quantistica decifrerebbe una chiave alla volta, con ore o giorni di lavoro ciascuna, e comincerebbe dalle più preziose.
- Le lettere d'archivio sono soltanto da leggere. In rete si **firma** anche, e una firma falsificata danneggia il futuro: il passato resta com'era.

## L'esperimento guidato {#esperimento}

Due strisce su una linea del tempo: gli anni in cui i sistemi vecchi vengono sostituiti, e quelli in cui l'ultimo dato spedito con essi deve restare segreto. La curva verde è una **supposizione** su quando la macchina esisterà, e la si sposta con l'ultimo cursore.

::: previsione Migrazione finita prima della macchina
Supponiamo che la macchina arrivi nel $2040$, e che tutti i sistemi siano cambiati entro il $2035$. I dati vanno tenuti segreti per dieci anni. Quali sono al sicuro?
( ) Tutti: si è finito cinque anni prima.
( ) Nessuno di quelli spediti con i sistemi vecchi.
(x) Quelli spediti fino al $2030$, e quelli spediti con i sistemi nuovi.
( ) Soltanto quelli spediti dopo il $2035$.
>>> esito
Un dato spedito nel $2033$ con la serratura vecchia scade nel $2043$, e dal $2040$ è leggibile. Il confine cade dieci anni prima della macchina, nel $2030$. Arrivare in anticipo sulla macchina è insufficiente: bisogna anticipare la macchina **e** la durata del segreto.
:::

::: laboratorio migrazione
{"vista":"orologi","migra":8,"mediana":2040,"scelte":[{"nome":"contratti, 10 anni","segreto":10},{"nome":"cartelle cliniche, 30 anni","segreto":30},{"nome":"numeri di carte, 3 anni","segreto":3}]}
---
Per i contratti accorcia la migrazione da otto a quattro anni: quanto cala la parte esposta? Poi prova con le cartelle cliniche. E se la macchina tardasse fino al $2050$, quale dei tre casi cambierebbe di più?
:::

I numeri di carte sono quasi al riparo in ogni scenario. Le cartelle cliniche sono già in ritardo, e per loro ogni mese di anticipo vale.

## Il formalismo {#formalismo}

**Che cosa cade e che cosa regge.** Una macchina adatta a minacciare la crittografia avrebbe [migliaia di qubit logici](unit:algoritmo-di-shor-4) e miliardi di porte. Con quella:

| Compito | In uso | Effetto | Rimedio |
|---|---|---|---|
| scambiare chiavi | RSA, X25519, ECDH | cade, anche per i dati registrati prima | ML-KEM |
| firmare | RSA, ECDSA, Ed25519 | cade, da quel giorno in poi | ML-DSA, SLH-DSA |
| cifrare i dati | AES | regge | nessuno |
| calcolare impronte | SHA-2, SHA-3 | regge | nessuno |

La colonna centrale segue da due fatti. Shor trova periodi, e i primi due compiti ne nascondono uno. Contro gli altri resta soltanto la [ricerca di Grover](unit:standard-e-migrazione-post-quantum-2), che in pratica guadagna poco.

::: definizione Attacco retroattivo
Si dice **retroattivo** un attacco in cui il messaggio cifrato viene registrato oggi e decifrato quando la tecnica sarà disponibile. Colpisce la riservatezza. L'autenticità invece si verifica sul momento: una firma falsa fabbricata nel $2040$ non altera una verifica fatta nel $2030$.
:::

Ne segue un ordine dei lavori: prima gli scambi di chiavi, poi le firme. Fanno eccezione le firme destinate a durare, come quelle sul programma di avvio di un'automobile o di un satellite, che nessuno potrà più cambiare.

::: lettura Tre durate su una linea
{"w":440,"h":188,"items":[{"t":"arrow","p":[30.0,150,409.04,150],"c":"muted","w":2},{"t":"rect","p":[30.0,42,147.2,22],"c":"force","parte":"m"},{"t":"text","p":[30.0,34],"s":"migrazione","size":15,"c":"force","a":"start","parte":"m"},{"t":"rect","p":[177.2,82,184.0,22],"c":"force2","parte":"s"},{"t":"text","p":[177.2,74],"s":"segreto","size":15,"c":"force2","a":"start","parte":"s"},{"t":"line","p":[269.2,24,269.2,158],"c":"accent","w":2.4,"dash":"6 4","parte":"q"},{"t":"text","p":[277.2,34],"s":"arriva la macchina","size":15,"c":"accent","a":"start","parte":"q"},{"t":"rect","p":[269.2,122,92.0,14],"c":"accent","parte":"e"},{"t":"text","p":[367.2,134],"s":"esposto","size":14.5,"c":"accent","a":"start","parte":"e"},{"t":"line","p":[30.0,145,30.0,155],"c":"muted","w":1.6},{"t":"text","p":[30.0,174],"s":"oggi","size":14.5,"c":"muted","i":false},{"t":"line","p":[177.2,145,177.2,155],"c":"muted","w":1.6},{"t":"text","p":[177.2,174],"s":"m","size":14.5,"c":"muted","i":true},{"t":"line","p":[269.2,145,269.2,155],"c":"muted","w":1.6},{"t":"text","p":[269.2,174],"s":"q","size":14.5,"c":"muted","i":true},{"t":"line","p":[361.2,145,361.2,155],"c":"muted","w":1.6},{"t":"text","p":[361.2,174],"s":"m + s","size":14.5,"c":"muted","i":true}]}
---
$$\parte{m}{m}+\parte{s}{s}>\parte{q}{q}\quad\Longrightarrow\quad\parte{e}{\text{una parte è esposta}}$$

[m] $m$ : gli anni per cambiare tutti i sistemi
[s] $s$ : gli anni in cui un dato deve restare segreto
[q] $q$ : gli anni che mancano alla macchina, la sola grandezza che nessuno controlla
[e] esposto : il periodo in cui l'ultimo dato è leggibile e conta ancora
:::

È la [condizione temporale](unit:algoritmo-di-shor-4) già incontrata con Shor, dovuta a Michele Mosca. Dice se c'è un problema. Per decidere le priorità serve sapere **quanto** è grande.

::: legge Quota dei dati esposti
Se l'uso dei sistemi vecchi cala in linea retta fino a zero in $m$ anni, e $0\le q-s\le m$, la parte esposta di tutti i dati spediti con quei sistemi è

$$E=\Bigl(\frac{m+s-q}m\Bigr)^2.$$

Vale $0$ se $q-s>m$, e $1$ se $s>q$.
:::

Il quadrato è una buona notizia: la parte finale della migrazione riguarda pochi sistemi. Cominciare dai dati più longevi migliora ancora.

::: metodo Ordine delle priorità
1. Si fa l'inventario: dove si usano RSA e curve ellittiche, in quali programmi, apparecchi, contratti.
2. Per ogni uso si stima $s$, quanto a lungo il dato conta, e $m$, quanto serve per cambiarlo.
3. Si ordinano gli usi per $s+m$ decrescente. Gli scambi di chiavi precedono le firme ordinarie.
4. Si cambia in modo da poter cambiare ancora: l'algoritmo in un punto solo, sostituibile.
:::

**I calendari ufficiali.** Chi amministra le reti di uno Stato precede la macchina, e fissa una data. Alla fine del $2026$ il quadro era questo.

| Chi | Quando | Che cosa |
|---|---|---|
| NIST, Stati Uniti | fine 2027 | vietate le curve ellittiche sotto i 384 bit |
| NIST | fine 2028 | sconsigliate RSA e le curve più grandi |
| NIST | fine 2032 | previsto il divieto generale degli algoritmi vulnerabili |
| Unione Europea | fine 2026 | ogni Stato membro ha cominciato |
| Unione Europea | fine 2030 | infrastrutture critiche e usi ad alto rischio |
| Unione Europea | 2035 | tutto il resto, per quanto possibile |

Le date del NIST sono del $30$ dicembre $2026$, e ne anticipano altre fissate appena due mesi prima. Verificare firme vecchie e aprire dati già protetti resta permesso. Questi calendari cambiano: prima di usarli conviene controllare l'originale.

::: approfondimento Durata storica della sostituzione di un algoritmo
Cambiare un algoritmo sembra questione di un aggiornamento. L'esperienza dice altro. La funzione d'impronta MD5 fu dichiarata debole nel $1996$, rotta nel $2004$, e nel $2012$ il programma spia Flame ne sfruttò un residuo, dimenticato nei certificati di un servizio, per fingersi un aggiornamento legittimo. SHA-1, rotta sulla carta nel $2005$, fu abbandonata dai programmi di navigazione nel $2017$. Gli algoritmi vivono nei distributori di biglietti, nei passaporti, nelle centraline, nei contratti firmati. Il ritardo viene da lì.
:::

## Le dimostrazioni {#dimostrazione}

**La formula della quota.** Contiamo gli anni da oggi. All'anno $t$ la parte di traffico ancora affidata ai sistemi vecchi è $1-\tfrac tm$, per $0\le t\le m$. In tutto, l'area di un triangolo: $\tfrac m2$. Un dato spedito all'anno $t$ scade in $t+s$, ed è esposto se $t+s>q$, cioè $t>q-s$. I dati esposti formano il triangolo finale, di base $m-(q-s)$ e altezza $\tfrac{m-(q-s)}m$. Il rapporto fra le aree di due triangoli simili è il quadrato del rapporto fra le basi:

$$E=\Bigl(\frac{m-(q-s)}m\Bigr)^2.\qquad\square$$

**Con una data incerta.** Se della macchina si conosce soltanto la probabilità $P(x)$ che esista entro l'anno $x$, un dato spedito in $t$ viene letto in tempo con probabilità $P(t+s)$. La quota media si ottiene pesando questa probabilità con il traffico:

$$E=\frac2m\int_0^m\Bigl(1-\frac tm\Bigr)P(t+s)\,dt.$$

È ciò che calcola il laboratorio, con una curva a S per $P$. $\square$

## Esempi svolti {#esempi}

::: esempio Contratti da tenere riservati dieci anni
Otto anni per migrare, dieci di segreto, macchina fra tredici anni. Quale quota è esposta? E se la migrazione durasse quattro anni?

**Con otto anni.** $E=\bigl(\tfrac{8+10-13}8\bigr)^2=0{,}39$.

**Con quattro.** $E=\bigl(\tfrac{4+10-13}4\bigr)^2=0{,}06$.

**La lettura.** Dimezzare il tempo riduce la quota di sei volte, e i dati in gioco sono anche la metà: dodici volte meno in quantità.
:::

::: esempio Cartelle cliniche
Segreto per trent'anni, macchina fra tredici. Che cosa si può ancora fare?

**La quota.** $s>q$: $E=1$. Ogni cartella spedita oggi con la serratura vecchia, se qualcuno la registra, verrà letta quando conta ancora.

**La conseguenza.** La quota è fissa, la quantità no: ogni giorno di ritardo aggiunge cartelle. Si cambia lo scambio di chiavi subito, su quel servizio prima degli altri.
:::

::: esempio Firma sul programma di un'automobile
Un'auto venduta oggi accetta aggiornamenti firmati con una chiave scritta in un componente immutabile, e resterà in strada quindici anni. L'attacco retroattivo non la riguarda. È al sicuro?

**Il rischio.** Se la macchina arriva fra tredici anni, per due anni chi la possiede può firmare aggiornamenti falsi.

**La lettura.** Una firma che vive a lungo si comporta come un segreto che vive a lungo. Queste si cambiano fra le prime, di solito con [firme basate su impronte](unit:standard-e-migrazione-post-quantum-3).
:::

```python Priorità di cinque archivi
from math import exp

OGGI = 2027

def esiste_entro(anno, mediana, larghezza=3.0):
    """Supposizione: probabilità che la macchina esista entro l'anno dato."""
    return 1 / (1 + exp(-(anno - mediana) / larghezza))

def esposta(m, s, mediana, passi=1000):
    tutti = letti = 0.0
    for k in range(passi):
        t = (k + 0.5) / passi
        tutti += 1 - t
        letti += (1 - t) * esiste_entro(OGGI + t * m + s, mediana)
    return letti / tutti

archivi = (
    ("sessioni di navigazione", 2, 0),
    ("numeri di carte", 4, 3),
    ("contratti", 8, 10),
    ("progetti industriali", 6, 15),
    ("cartelle cliniche", 8, 30),
)
print(f"{'dati':26} m + s   " + "   ".join(f"macchina verso il {a}" for a in (2035, 2040, 2050)))
for nome, m, s in sorted(archivi, key=lambda a: -(a[1] + a[2])):
    print(f"{nome:26} {m + s:4}    " + "   ".join(f"{esposta(m, s, a):22.0%}" for a in (2035, 2040, 2050)))
>>> uscita
dati                       m + s   macchina verso il 2035   macchina verso il 2040   macchina verso il 2050
cartelle cliniche            38                      100%                     100%                      96%
progetti industriali         21                       95%                      78%                      13%
contratti                    18                       81%                      47%                       4%
numeri di carte               7                       23%                       6%                       0%
sessioni di navigazione       2                        8%                       2%                       0%
```

L'ordine delle righe è lo stesso in ogni colonna. La data della macchina cambia i numeri, e lascia intatta la lista delle cose da fare per prime.

## Gli errori tipici {#errori}

::: errore Rinvio della migrazione
«Cambieremo quando la macchina sarà vicina.» Con $s$ e $m$ di anni, il momento utile è già passato quando i giornali ne parlano. E chi possiede la prima macchina potrebbe tacere.
:::

::: errore Raddoppio delle chiavi RSA
Una chiave più lunga costa moltissimo a un attacco ordinario. Per Shor il lavoro cresce con il cubo della lunghezza: raddoppiarla lo moltiplica per otto, e rallenta otto volte anche chi la usa.
:::

::: errore Previsioni sulla data prese per certe
Le stime degli esperti sulla data vanno da pochi anni a molti decenni, e le [risorse necessarie](unit:algoritmo-di-shor-4) sono scese di venti volte in sei anni senza costruire nulla. Una decisione solida regge in tutte le colonne della tabella, e fa a meno della data giusta.
:::

## Esercizi {#esercizi}

::: esercizio Calcolo di una quota [base]
Migrazione in sei anni, segreto di otto, macchina fra undici. Quale quota dei dati è esposta? Fino a quale anno, da oggi, i dati spediti con i sistemi vecchi restano al sicuro?
>>> soluzione
**La quota.** $\bigl(\tfrac{6+8-11}6\bigr)^2=0{,}25$.
---
**Il confine.** $q-s=3$: i dati spediti nei primi tre anni scadono prima della macchina.
:::

::: esercizio Classificazione di quattro usi [base]
Per ciascun uso di' se l'attacco retroattivo lo riguarda: posta di uno studio legale; firma su un pagamento con carta; disco di un portatile cifrato con AES-256; collegamento fra due ambasciate.
>>> soluzione
**Riguardati.** La posta e il collegamento fra le ambasciate: dati riservati, lunghi da proteggere, con chiavi scambiate in rete.
---
**Esclusi.** La firma sul pagamento si verifica subito. Il disco usa soltanto AES, che regge, purché la sua chiave non sia stata trasmessa con RSA.
:::

::: esercizio Tempo massimo per migrare [medio]
Una banca vuole che al più l'$1\%$ dei suoi dati resti esposto, con $s=7$ e $q=12$. In quanti anni deve finire la migrazione?
>>> soluzione
**La condizione.** $\tfrac{m+7-12}m\le0{,}1$, cioè $m-5\le0{,}1\,m$.
---
**Il tempo.** $m\le5{,}56$ anni: circa mezzo anno oltre il limite che darebbe esposizione nulla, $q-s=5$.
:::

::: esercizio Due archivi e una squadra sola [medio]
Un'azienda deve migrare due archivi, e ne può trattare uno per volta: tre anni ciascuno. Il primo ha $s=2$, il secondo $s=12$, e si suppone $q=10$. In quale ordine conviene procedere? Per semplicità ogni archivio usa la serratura vecchia fino al termine del suo turno.
>>> soluzione
**Il primo archivio.** I suoi dati sono esposti se spediti dopo l'anno $q-s=8$. Anche migrando per secondo finisce al sesto anno: nessun rischio.
---
**Il secondo.** Tutti i suoi dati sono esposti, qualunque sia l'anno: conta soltanto quanti se ne aggiungono. Per primo ne espone tre anni, per secondo sei.
---
**L'ordine.** Prima il secondo archivio: il danno si dimezza senza costare nulla al primo.
:::

::: esercizio Traffico che cala lentamente [avanzato]
L'uso dei sistemi vecchi cala in modo esponenziale, $e^{-t/\tau}$, senza finire mai del tutto. Trova la quota esposta in funzione di $q-s$ e di $\tau$. Confronta con il caso lineare per $q-s=3$, con $\tau=4$ e $m=8$, che hanno lo stesso traffico totale.
>>> soluzione
**La quota.** $\tfrac{\int_{q-s}^\infty e^{-t/\tau}dt}{\int_0^\infty e^{-t/\tau}dt}=e^{-(q-s)/\tau}$.
---
**I totali.** $\tau=4$ e $\tfrac m2=4$: uguali.
---
**Il confronto.** $e^{-0{,}75}=0{,}47$ contro $\bigl(\tfrac58\bigr)^2=0{,}39$. La coda di sistemi dimenticati pesa: una data finale imposta a tutti vale più di un buon avvio. $\square$
:::

## Hai capito? {#domande}

::: domanda Firme e messaggi
Perché di solito si cambiano prima gli scambi di chiavi e poi le firme?
( ) Gli scambi di chiavi sono più lenti. | La velocità è indifferente a questa scelta.
( ) Le firme resistono all'algoritmo di Shor. | RSA ed ECDSA cadono entrambe.
(x) Un messaggio registrato oggi si potrà leggere domani, una firma si verifica sul momento. | Falsificarla anni dopo non cambia la verifica già fatta.
:::

::: domanda Archivio cifrato con AES
Un archivio è cifrato con AES-256, e la sua chiave è stata consegnata anni fa con RSA-2048. Chi ha registrato tutto, che cosa potrà fare con la macchina?
(x) Ricavare la chiave dalla consegna con RSA, e aprire l'archivio. | Basta fattorizzare un numero.
( ) Nulla: AES-256 regge. | La catena cede nell'anello più debole.
( ) Provare tutte le chiavi con Grover. | Serve molto meno.
:::

::: domanda Uso della stima sulla data
Due esperti prevedono la macchina nel $2035$ e nel $2055$. Come cambia l'ordine delle priorità di un'azienda?
( ) Si rovescia. | La data si sottrae in modo uguale a tutti gli archivi.
(x) Resta lo stesso: dipende da $s+m$. | La data cambia l'urgenza complessiva.
( ) Con il $2055$ si può aspettare vent'anni. | Per segreti di trent'anni si è comunque in ritardo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il traffico cifrato registrato oggi si potrà leggere quando la macchina esisterà.
- Cadono gli scambi di chiavi e le firme basati su RSA e curve ellittiche; AES e le funzioni d'impronta reggono.
- Con $m+s>q$ una parte dei dati è esposta, e la quota è $\bigl(\tfrac{m+s-q}m\bigr)^2$.
- Le priorità si ordinano secondo $s+m$, e valgono qualunque sia la data della macchina.
- I calendari ufficiali fissano le scadenze fra il $2027$ e il $2035$, e vengono rivisti.
:::

**Prima di questa lezione**: [Stima delle risorse per RSA](unit:algoritmo-di-shor-4); [Reticoli a moduli e ML-KEM](unit:crittografia-su-reticoli-4).

**Dopo questa lezione**: [Livelli di sicurezza e costo degli attacchi](unit:standard-e-migrazione-post-quantum-2).

**Per approfondire**: M. Mosca, «Cybersecurity in an era with quantum computers: will we be ready?», *IEEE Security & Privacy*, 2018; NIST, «Accelerating Cryptographic Algorithm Transition», 30 dicembre 2026; NIS Cooperation Group, *A Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography*, 2025.

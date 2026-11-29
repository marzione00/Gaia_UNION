---
id: m05
titolo: Il bidone alla sorgente
sottotitolo: Esperimento al bordo della sorgente calda, dove uno studente fora un bidone a cinque altezze, misura la gittata dei getti e la portata di un foro, verifica la legge di Torricelli e scopre che un getto porta meno acqua di quanta ne prevede la teoria
tipo: esperimento
livello: applica
minuti: 45
luogo: raro:sorgente
concetti: velocità di efflusso; equazione di Bernoulli; portata ed equazione di continuità; legge di Stevino; limiti del fluido ideale
fonti: Libro della galassia, capitolo «Fluidi e pressione», paragrafo «Fluidi in moto: applicazioni dell'equazione di Bernoulli», esempio sulla velocità di efflusso da un serbatoio; E. Torricelli, De motu gravium naturaliter descendentium (Firenze, 1644); misure di Jonah Petrakis, dati di fantasia costruiti per l'esercizio
c-v5: sqrt(2*g*0.5)
c-qi: pi*0.005^2*sqrt(2*g*0.5)*1000
c-ti: 2/(pi*0.005^2*sqrt(2*g*0.5)*1000)
c-cd: 2/(pi*0.005^2*sqrt(2*g*0.5)*1000)/14.0
c-ve: sqrt(2*9.81*0.5)
c-rt: 100*(sqrt(9.81/g)-1)
c-te: 2/(pi*0.005^2*sqrt(2*9.81*0.5)*1000)/0.62
---
## La sorgente {#sorgente}

La sorgente calda a monte di {{colonia}} è una pozza d'acqua limpida, larga una ventina di metri, al centro di una conca di depositi minerali colorati. Al centro l'acqua arriva vicina all'ebollizione; verso il bordo si raffredda, e dove esce dalla conca in un piccolo ruscello è soltanto tiepida. Jonah Petrakis sceglie quel ruscello per il suo esperimento, perché gli offre ciò che serve: un getto d'acqua continuo, abbondante e gratuito.

Porta con sé un bidone di plastica alto un metro, una punta da trapano da un centimetro, un metro a nastro, un cronometro e una bottiglia graduata da due litri. La domanda è quella di Torricelli: con quale velocità esce l'acqua da un foro, e da che cosa dipende?

## Il dispositivo {#dispositivo}

Jonah appoggia il bidone sul terreno piatto accanto al ruscello e pratica cinque fori sulla stessa verticale, a 20, 40, 50, 60 e 80 centimetri sotto l'orlo. Poi incanala il ruscello nel bidone con una grondaia, in modo che l'acqua entri più in fretta di quanto ne esca dai fori: il bidone resta pieno fino all'orlo, e l'acqua in eccesso trabocca. Così il livello resta costante, e con lui la pressione a ogni foro. Infine tappa tutti i fori con dei tappi di sughero, e li apre uno alla volta.

Per ogni foro misura due grandezze: la gittata, la distanza orizzontale dalla parete del bidone al punto in cui il getto tocca il terreno; e, per il foro a 50 centimetri, la portata, il tempo che il getto impiega a riempire la bottiglia da due litri.

## La previsione {#previsione}

Per la legge di Torricelli, che si ricava dall'equazione di Bernoulli, l'acqua esce da un foro a profondità $h$ sotto la superficie con velocità $v = \sqrt{2gh}$. Uscita dal foro, l'acqua si muove come un proiettile lanciato orizzontalmente da un'altezza $y$, l'altezza del foro sopra il terreno, e tocca terra dopo un tempo $\sqrt{2y/g}$. La gittata vale quindi

$$x = v\sqrt{\frac{2y}{g}} = 2\sqrt{h\,y}.$$

La formula contiene due sorprese. La prima: la gravità è sparita. Sulla Terra, con un bidone identico, i getti arriverebbero esattamente alla stessa distanza; la gravità più forte fa uscire l'acqua più veloce, ma la fa anche cadere prima. La seconda: poiché $h + y$ è l'altezza del bidone, un metro, i fori a 20 e a 80 centimetri dovrebbero avere la stessa gittata, e così quelli a 40 e a 60; il foro a metà altezza dovrebbe arrivare più lontano di tutti, a un metro esatto.

## Le misure {#misure}

| foro, profondità $h$ (cm) | altezza $y$ (cm) | gittata prevista (cm) | gittata misurata (cm) |
|---:|---:|---:|---:|
| 20 | 80 | 80 | 77 |
| 40 | 60 | 98 | 94 |
| 50 | 50 | 100 | 96 |
| 60 | 40 | 98 | 95 |
| 80 | 20 | 80 | 76 |

La bottiglia da due litri, sotto il getto del foro a 50 centimetri, si riempie in 14,0 secondi, media di cinque prove.

## L'analisi {#analisi}

Le gittate misurate seguono la previsione nell'andamento: sono simmetriche rispetto al foro centrale, che arriva più lontano di tutti, e le coppie di fori a 20 e 80, a 40 e 60 centimetri arrivano quasi alla stessa distanza. Ma sono tutte più corte, di circa il quattro per cento. La differenza è sistematica, e suggerisce che l'acqua esca un poco più lenta di $\sqrt{2gh}$: il rapporto fra la velocità reale e quella ideale, che gli ingegneri chiamano coefficiente di velocità, vale qui circa 0,96. La perdita viene dall'attrito dell'acqua contro il bordo del foro, che la viscosità rende inevitabile.

La portata riserva una sorpresa più grande. Dal foro a 50 centimetri l'acqua dovrebbe uscire a $\sqrt{2 \times {{g|2}} \times 0{,}5} \approx {{v5|2}}$ m/s. Con un foro di un centimetro di diametro, la portata ideale vale circa {{qi|3}} litri al secondo, e la bottiglia dovrebbe riempirsi in circa {{ti|1}} secondi. Ne impiega invece 14,0: la portata reale è soltanto circa {{cd|2}} volte quella ideale.

La perdita di velocità, il quattro per cento, spiega una parte minima della differenza. Il resto viene dalla forma del getto. Jonah lo guarda da vicino con una lente e vede che, appena uscito dal foro, il getto si restringe, e qualche millimetro più in là la sua sezione è visibilmente più piccola di quella del foro. L'acqua che arriva al foro dall'interno del bidone converge da tutte le direzioni, anche lungo la parete, e fatica a girare di colpo l'angolo: il getto continua a stringersi anche dopo l'uscita. È la vena contratta, studiata già da Newton, e per un foro dal bordo netto riduce la sezione utile a circa il sessanta per cento di quella del foro. Il coefficiente di efflusso, il prodotto della contrazione per il coefficiente di velocità, vale per fori come questo circa 0,6, in buon accordo con la misura di Jonah.

## Il confronto con la Terra {#terra}

Jonah conclude con un confronto. Sulla Terra la gittata dei getti sarebbe la stessa, ma la portata no: dal foro a 50 centimetri l'acqua uscirebbe a circa {{ve|2}} m/s, e la bottiglia si riempirebbe in circa {{te|1}} secondi, perché la velocità di efflusso cresce con la radice della gravità. Il tempo per svuotare un serbatoio, un dato che interessa molto gli ingegneri della colonia, sul pianeta è più lungo di circa il {{rt|0}} per cento rispetto alla Terra.

## Le fonti d'errore {#errori}

Nel quaderno Jonah elenca i limiti della misura. Il punto d'impatto dei getti è sfrangiato, e la sua posizione ha un'incertezza di un paio di centimetri; per questo ha ripetuto ogni misura tre volte. Il livello del bidone oscilla di qualche millimetro per le onde prodotte dalla grondaia. L'acqua tiepida è meno viscosa di quella fredda, e il coefficiente di velocità dipende un poco dalla temperatura. Infine il vento, ancora debole nella conca, piega i getti più lunghi. Nessuno di questi effetti spiega la portata ridotta, che si ripete identica a ogni prova: la vena contratta è una proprietà del foro, e per misurare una portata con un foro bisogna conoscere il suo coefficiente, oppure tararlo.

## Domande di controllo {#controllo}

::: esercizio Il foro più lontano [base]
Perché il getto del foro a metà altezza arriva più lontano di tutti?
>>> soluzione
La gittata vale $2\sqrt{hy}$, con $h + y$ costante. Il prodotto di due numeri con somma fissata è massimo quando sono uguali, cioè per $h = y$, a metà altezza.
:::

::: esercizio Un bidone più alto [medio]
Se il bidone fosse alto due metri, a quale profondità andrebbe forato per ottenere la gittata massima, e quanto varrebbe, nel modello ideale?
>>> soluzione
A un metro, metà dell'altezza, con una gittata di $2\sqrt{1 \times 1} = 2$ m.
:::

::: esercizio La portata con il coefficiente [medio]
Un foro di 2 cm di diametro si apre 1,8 m sotto la superficie di una cisterna. Con un coefficiente di efflusso di 0,6, quanta acqua esce in un minuto sul pianeta?
>>> soluzione
$Q = 0{,}6 \times \pi (0{,}01)^2 \sqrt{2 \times {{g|2}} \times 1{,}8} \approx 1{,}06 \times 10^{-3}$ m³/s, circa 63 litri al minuto.
:::

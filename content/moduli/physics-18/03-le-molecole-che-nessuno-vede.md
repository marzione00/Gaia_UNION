---
id: m03
titolo: Le molecole che nessuno vede
sottotitolo: Capitolo di campo all'avamposto vicino ai geyser, dove un manometro a membrana diventa la porta d'ingresso della teoria cinetica, sulla pressione come effetto degli urti, sulla velocità quadratica media, sull'equipartizione dell'energia, sulla distribuzione di Maxwell e Boltzmann, sul cammino libero medio, sulla diffusione e sulla fuga dei gas leggeri nello spazio
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: teoria cinetica della pressione; equipartizione dell'energia; velocità quadratica media; distribuzione di Maxwell-Boltzmann; cammino libero medio; diffusione; equazione del gas ideale
fonti: Libro della galassia, capitolo «Gas ideali», paragrafo «Teoria cinetica dei gas»; J. C. Maxwell, «Illustrations of the dynamical theory of gases», Philosophical Magazine 19 (1860); R. C. Miller e P. Kusch, «Velocity distributions in potassium and thallium atomic beams», Physical Review 99 (1955)
c-ek: 1.5*1.381e-23*T*1e21
c-vco: sqrt(3*8.314*T/0.044)
c-vn: sqrt(3*8.314*293/0.028)
c-vp: sqrt(2*8.314*T/0.044)
c-vm: sqrt(8*8.314*T/(pi*0.044))
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-lam: 1.381e-23*T/(sqrt(2)*pi*(0.4e-9)^2*pPa)*1e6
c-lm: 1.381e-23*293/(sqrt(2)*pi*(0.37e-9)^2*100000)*1e9
c-nu: vm/(lam*1e-6)/1e8
c-D: lam*1e-6*vm/3*1e4
c-tD: 1/(2*D*1e-4)/60
c-vh: sqrt(3*8.314*T/0.001)/1000
c-vhe: sqrt(3*8.314*T/0.004)/1000
c-rh: vesc/vh
c-rhe: vesc/vhe
c-rco: vesc/(vco/1000)
---
## Una membrana che trema {#membrana}

L'Excubitorium Marca è un modulo isolato sulla banchisa, a qualche chilometro dalla zona dei geyser, dove la colonia tiene una piccola stazione di misura. Defne Kaya vi porta Oluwaseun Adeyemi per una verifica di routine: controllare che il manometro della camera stagna segni la pressione giusta. Il manometro è una scatoletta metallica con una membrana sottile, che si flette sotto la spinta del gas e muove un indice.

Oluwaseun chiede che cosa spinga davvero la membrana. Il gas è privo di una superficie e di una forma propria, eppure preme. La risposta che la fisica ha trovato nell'Ottocento è che il gas è fatto di un numero enorme di molecole in moto disordinato, e che la pressione è l'effetto medio dei loro urti contro le pareti. Ogni urto è una spinta minuscola; miliardi di miliardi di urti al secondo, su ogni centimetro quadrato, sommano una forza che si misura.

Questo capitolo costruisce il modello che sta dietro a quell'idea, la teoria cinetica dei gas, e lo usa per capire alcune cose dell'aria del pianeta: quanto corrono le sue molecole, quanta strada fanno fra un urto e l'altro, quanto in fretta un gas si mescola con un altro e perché il pianeta ha conservato la sua anidride carbonica.

## Il modello delle palline {#modello}

La teoria cinetica tratta un gas rarefatto come un insieme di palline. Le molecole sono molto piccole rispetto alla distanza media fra loro, si muovono in linea retta fra un urto e l'altro, senza attrarsi, e si urtano in modo elastico, fra loro e con le pareti. Il numero di molecole è così grande che si possono fare medie su di esse.

Da queste ipotesi si ricava, con un ragionamento che il modulo dimostrativo svolge per intero, la relazione fondamentale fra la pressione e il moto delle molecole:

$$p = \frac{1}{3}\,\frac{N}{V}\,m\,\langle v^2 \rangle,$$

dove $N/V$ è il numero di molecole per unità di volume, $m$ la massa di una molecola e $\langle v^2 \rangle$ la media dei quadrati delle velocità. La pressione cresce con la densità delle molecole, con la loro massa e con il quadrato della loro velocità: più molecole, più pesanti o più veloci urtano più spesso e più forte.

## La temperatura delle molecole {#temperatura}

Confrontando la relazione cinetica con l'equazione del gas ideale, $pV = Nk_BT$, si ottiene un risultato notevole:

$$\left\langle \tfrac{1}{2}mv^2 \right\rangle = \tfrac{3}{2}\,k_B T.$$

L'energia cinetica media di traslazione di una molecola è proporzionale alla temperatura assoluta, e la costante di proporzionalità è la stessa per tutti i gas. La [temperatura](unit:physics-18#s-6-6), che il termometro misura dall'esterno, è dal punto di vista microscopico una misura dell'energia del moto disordinato delle molecole. Nell'aria del pianeta, a {{T|0}} K, ogni molecola ha in media un'energia cinetica di circa {{ek|2}} × 10⁻²¹ joule.

Dalla stessa relazione si ricava la velocità quadratica media, la radice della media dei quadrati delle velocità:

$$v_{\text{qm}} = \sqrt{\frac{3k_BT}{m}} = \sqrt{\frac{3RT}{M}},$$

dove $M$ è la massa molare. Le molecole di anidride carbonica dell'aria esterna hanno una velocità quadratica media di circa {{vco|0}} metri al secondo. Nei moduli, a 293 K, le molecole d'azoto corrono a circa {{vn|0}} metri al secondo. La velocità del suono nell'aria esterna, circa {{cs|0}} metri al secondo, è dello stesso ordine: il suono viaggia trasportato dagli urti fra molecole, e la sua velocità resta un poco sotto quella media delle molecole stesse.

## L'equipartizione {#equipartizione}

Una molecola può immagazzinare energia in modi diversi. Può traslare lungo tre direzioni, e può ruotare; se è fatta di più atomi, gli atomi possono vibrare l'uno rispetto all'altro. Il teorema di equipartizione afferma che, in un gas all'equilibrio a temperatura $T$, ogni modo che contribuisce all'energia con un termine quadratico, come $\tfrac{1}{2}mv_x^2$ o $\tfrac{1}{2}I\omega^2$, riceve in media un'energia $\tfrac{1}{2}k_BT$.

Un gas di atomi singoli, come l'elio, ha tre modi di traslazione, e l'energia interna di una mole vale $\tfrac{3}{2}RT$; il suo calore specifico molare a volume costante è $\tfrac{3}{2}R$. Una molecola biatomica, come l'azoto, ha in più due modi di rotazione, e il calore specifico sale a $\tfrac{5}{2}R$. Anche l'anidride carbonica, molecola lineare, ha tre modi di traslazione e due di rotazione, ma il suo calore specifico misurato è più alto di $\tfrac{5}{2}R$: a temperatura ambiente vale circa $3{,}5\,R$. La differenza viene dalle vibrazioni di piegamento della molecola, che a queste temperature cominciano a ricevere energia.

Qui il modello classico mostra il suo primo limite. Secondo l'equipartizione, ogni vibrazione dovrebbe contribuire sempre con un'energia $k_BT$, a qualsiasi temperatura; in realtà le vibrazioni si attivano gradualmente salendo di temperatura. Nel freddo del pianeta il calore specifico dell'anidride carbonica scende verso $3\,R$. La spiegazione richiede la meccanica quantistica, che il modulo sui limiti del modello riprende.

## La distribuzione delle velocità {#maxwell}

Le molecole di un gas hanno velocità molto diverse fra loro: alcune quasi ferme, altre molto rapide. Nel 1860 James Clerk Maxwell ricavò la distribuzione delle velocità in un gas all'equilibrio, e Ludwig Boltzmann la generalizzò negli anni seguenti. La [distribuzione di Maxwell e Boltzmann](unit:physics-18#s-6-6) è una curva che parte da zero, sale fino a un massimo e scende con una lunga coda verso le velocità alte.

Tre velocità caratterizzano la curva. La più probabile, dove la curva ha il massimo, vale $\sqrt{2RT/M}$, circa {{vp|0}} metri al secondo per l'anidride carbonica a {{T|0}} K. La velocità media vale $\sqrt{8RT/(\pi M)}$, circa {{vm|0}} metri al secondo. La velocità quadratica media, la più alta delle tre, vale circa {{vco|0}} metri al secondo. Al crescere della temperatura la curva si allarga e si sposta verso destra; per molecole più leggere, alla stessa temperatura, si sposta ancora di più.

La distribuzione fu verificata direttamente nel Novecento con fasci di atomi che escono da un forno attraverso un forellino e passano per un selettore di velocità, fatto di dischi rotanti con fenditure sfalsate. Nel 1955 Robert Miller e Polykarp Kusch, alla Columbia University, misurarono con un selettore di questo tipo le velocità degli atomi di potassio e di tallio, trovando un accordo eccellente con la previsione di Maxwell.

## Il cammino libero medio {#cammino}

Una molecola non va lontano prima di urtarne un'altra. La distanza media fra due urti successivi si chiama cammino libero medio, e per molecole di diametro $d$ vale

$$\lambda = \frac{k_BT}{\sqrt{2}\,\pi d^2\,p}.$$

Il cammino libero medio cresce con la temperatura e diminuisce con la pressione e con la taglia delle molecole. Nell'aria dei moduli, a 100 kPa e 293 K, con un diametro di circa 0,37 nanometri, vale circa {{lm|0}} nanometri. Nell'aria esterna, con un diametro di circa 0,4 nanometri per l'anidride carbonica, vale circa {{lam|1}} micrometri, più di dieci volte di più, perché la pressione è quasi trenta volte più bassa. Dividendo la velocità media per il cammino libero medio si ottiene il numero di urti che ogni molecola subisce al secondo: fuori, circa {{nu|1}} × 10⁸.

Anche così, il cammino libero medio è enormemente più piccolo di qualunque oggetto che i coloni maneggiano. L'aria del pianeta, per quanto sottile, si comporta come un fluido continuo intorno a un pallone, a un'antenna o a una tuta. Diventa rarefatta nel senso pieno soltanto molto in alto, dove il cammino libero medio raggiunge i chilometri.

## La diffusione {#diffusione}

Se Defne apre una bombola di un gas tracciante in un angolo del modulo, il gas non raggiunge subito l'angolo opposto. Ogni molecola procede a zig-zag, cambiando direzione a ogni urto, e si allontana dal punto di partenza molto più lentamente di quanto la sua velocità farebbe pensare. Il fenomeno si chiama diffusione.

Una molecola che fa $N$ passi casuali di lunghezza $\lambda$ si allontana in media di una distanza proporzionale a $\sqrt{N}\,\lambda$, molto minore di $N\lambda$. Il risultato si esprime con il coefficiente di diffusione $D$, che per un gas vale circa $\tfrac{1}{3}\lambda\bar{v}$: il tempo per diffondere di una distanza $x$ è dell'ordine di $x^2/(2D)$. Nell'aria esterna, con i valori trovati sopra, $D$ è circa {{D|1}} × 10⁻⁴ metri quadrati al secondo, e un gas impiega circa {{tD|0}} minuti a diffondere per un metro.

Nei moduli, con un cammino libero medio venti volte più corto, la diffusione è molto più lenta: per un metro servono ore. È la ragione per cui nei locali chiusi l'anidride carbonica espirata ristagna intorno a chi dorme, se l'aria non viene mossa, e per cui Defne non spegne mai i ventilatori delle cuccette. La diffusione da sola rimescola l'aria su distanze di centimetri; per i metri servono le correnti.

## La fuga nello spazio {#fuga}

La lunga coda della distribuzione di Maxwell e Boltzmann ha una conseguenza per l'intera atmosfera. Nell'alta atmosfera, dove gli urti sono rari, una molecola che si muove verso l'alto con una velocità superiore alla velocità di fuga, {{vesc|2}} km/s sul pianeta, può lasciare il pianeta per sempre. Il fenomeno si chiama fuga di Jeans, dal fisico inglese James Jeans che lo studiò all'inizio del Novecento.

Per gli atomi d'idrogeno a {{T|0}} K la velocità quadratica media è circa {{vh|2}} km/s, e la velocità di fuga è appena {{rh|1}} volte più grande; per l'elio, {{vhe|2}} km/s, con un rapporto di circa {{rhe|1}}. Per l'anidride carbonica il rapporto è circa {{rco|0}}. Una regola empirica usata nei testi di scienze planetarie dice che un gas resta legato a un pianeta per miliardi di anni se la velocità di fuga supera di circa sei volte la sua velocità quadratica media, alla temperatura dell'alta atmosfera, che di solito è più calda del suolo. Con questa regola l'idrogeno sfugge, l'elio è al limite, e l'anidride carbonica resta. Il pianeta ha perso nel tempo i gas leggeri e ha conservato quello pesante che oggi preme sulle tute dei coloni.

## Riassunto {#riassunto}

La teoria cinetica tratta il gas come un insieme di molecole in moto disordinato, e spiega la pressione con gli urti contro le pareti: $p = \tfrac{1}{3}(N/V)m\langle v^2 \rangle$. L'energia cinetica media di traslazione di una molecola vale $\tfrac{3}{2}k_BT$, e la velocità quadratica media vale $\sqrt{3RT/M}$. L'equipartizione assegna $\tfrac{1}{2}k_BT$ a ogni modo quadratico, e spiega i calori specifici dei gas semplici; le vibrazioni che si attivano gradualmente mostrano i limiti del modello classico. Le velocità seguono la distribuzione di Maxwell e Boltzmann. Il cammino libero medio cresce al calare della pressione, e la diffusione rimescola un gas lentamente, con distanze che crescono come la radice del tempo. Le molecole più rapide della coda della distribuzione possono sfuggire dall'alta atmosfera, e i pianeti piccoli perdono per primi i gas leggeri.

## Domande di controllo {#controllo}

::: esercizio Due gas alla stessa temperatura [base]
Nei moduli, a 293 K, l'azoto e l'ossigeno hanno la stessa energia cinetica media per molecola? E la stessa velocità quadratica media?
>>> soluzione
La stessa energia cinetica media, $\tfrac{3}{2}k_BT$. La velocità quadratica media è più alta per l'azoto, più leggero: il rapporto vale $\sqrt{32/28} \approx 1{,}07$.
:::

::: esercizio Raddoppiare la temperatura [base]
Di quanto cresce la velocità quadratica media di un gas se la sua temperatura assoluta raddoppia?
>>> soluzione
Cresce come la radice della temperatura: di un fattore $\sqrt{2} \approx 1{,}41$.
:::

::: esercizio Il cammino libero medio in quota [medio]
Salendo di un'altezza di scala, la pressione dell'aria si riduce di un fattore $e$. Se la temperatura resta la stessa, come cambia il cammino libero medio?
>>> soluzione
Cresce di un fattore $e \approx 2{,}7$, perché è inversamente proporzionale alla pressione.
:::

::: esercizio La diffusione su dieci metri [avanzato]
Se un gas impiega un certo tempo $t$ a diffondere per un metro, quanto impiega a diffondere per dieci metri?
>>> soluzione
Il tempo cresce con il quadrato della distanza: cento volte di più, $100\,t$. Per questo la diffusione è efficace soltanto su distanze piccole.
:::

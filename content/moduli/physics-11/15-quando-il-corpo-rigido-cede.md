---
id: m15
titolo: Quando il corpo rigido cede
sottotitolo: I limiti della statica dei corpi rigidi, studiati sul relitto di una sonda atterrata male: tavoli a quattro gambe che traballano, gambe che si piegano di colpo sotto un carico inferiore alla resistenza del metallo, attriti che non hanno un valore fisso e carichi che arrivano all'improvviso
tipo: limiti
livello: approfondisci
minuti: 45
luogo: sito:sonda
concetti: condizioni di equilibrio del corpo rigido; reazioni vincolari; travi e mensole; attrito nell'equilibrio; stabilità e ribaltamento; equilibrio stabile, instabile e indifferente
fonti: Libro della galassia, capitolo «Momenti, leve ed equilibrio», paragrafo «Le condizioni di equilibrio del corpo rigido»; S. P. Timoshenko, J. M. Gere, Theory of Elastic Stability (McGraw-Hill, 1961), sul carico critico di Eulero; J. E. Gordon, Structures, or Why Things Don't Fall Down (Penguin, 1978); la sonda e i suoi dati sono di fantasia
c-ws: 400*g/4
c-pc: pi^2*70e9*(pi/64*(0.04^4-0.036^4))/1.2^2
c-fi: 400*(90+g)
c-p2: pi^2*70e9*(pi/64*(0.04^4-0.036^4))/2.4^2
---
## La sonda inclinata {#sonda}

Nel deserto di lava a sud di {{colonia}} giace una sonda di superficie, un modulo di 400 kg posato su quattro gambe di alluminio, lanciato dalla nave madre negli anni della fondazione per studiare i geyser. La sonda è inclinata: una delle gambe è piegata a metà, come una cannuccia schiacciata, e le altre tre sono intatte. Marta Kovač vi porta Kofi Asante per mostrargli che cosa la statica dei moduli precedenti sa spiegare e che cosa invece le sfugge. I conti dei progettisti, conservati nel registro della sonda, dicevano che ogni gamba avrebbe dovuto sopportare molte volte il peso del modulo.

## Il modello e le sue ipotesi {#ipotesi}

La statica dei corpi rigidi, quella usata per le travi, le leve, le scale e le gru, si regge su alcune ipotesi. I corpi non si deformano. Le forze sono applicate in punti o si possono sostituire con la loro risultante. Gli attriti hanno un massimo noto. I carichi sono applicati lentamente, senza urti. Le reazioni vincolari sono tante quante le equazioni bastano a determinare. Ciascuna ipotesi ha un dominio di validità, e la sonda le ha violate quasi tutte.

## Quattro gambe e tre equazioni {#gambe}

Per un corpo appoggiato su gambe verticali, le equazioni di equilibrio utili sono tre: la somma delle forze verticali e i momenti rispetto a due assi orizzontali. Con tre gambe le reazioni sono tre, e le equazioni le determinano. Con quattro gambe le reazioni sono quattro, e le equazioni smettono di bastare. La statica dei corpi rigidi dice che le quattro reazioni devono sostenere il peso e annullare i momenti, ma lascia indeterminato come se lo dividano. È per questo che un tavolo a quattro gambe su un pavimento irregolare traballa: una gamba resta sollevata, e il tavolo si appoggia ora su tre gambe, ora sulle altre tre. Uno sgabello a tre gambe, invece, poggia sempre su tutte e tre, perché per tre punti passa sempre un piano.

Nella realtà la ripartizione del carico fra quattro gambe dipende dalla loro deformazione: le gambe, un poco elastiche, si accorciano sotto il carico, e quelle che toccano per prime si accorciano di più e portano di più. Sul terreno irregolare di una colata di lava, i progettisti della sonda contavano su un carico statico di circa {{ws|0}} N per gamba, un quarto del peso; ma una gamba posata su una sporgenza poteva portarne da sola molto di più, fino a metà del peso se la sonda si appoggiava soltanto su due gambe opposte.

## La gamba che si piega {#eulero}

Il metallo della gamba piegata è intatto, senza crepe né schiacciamenti: l'alluminio ha retto la compressione. La gamba si è inflessa di lato, all'improvviso, come un'asta sottile premuta alle estremità. È il fenomeno dell'instabilità a carico di punta, studiato da Leonhard Euler nel Settecento. Un'asta snella, compressa lungo il proprio asse, resta diritta finché il carico non raggiunge un valore critico; a quel punto la posizione diritta diventa un equilibrio instabile, e qualsiasi piccola imperfezione fa crescere un'inflessione laterale che la piega.

Per un'asta incernierata alle estremità, il carico critico vale

$$ P_\text{cr} = \frac{\pi^2 E I}{L^2} , $$

dove $E$ è il modulo di elasticità del materiale, $L$ la lunghezza dell'asta e $I$ una grandezza geometrica, il momento d'inerzia della sezione, che misura quanto il materiale è lontano dall'asse della sezione. Per le gambe della sonda, tubi di alluminio lunghi 1,2 m, di 4 cm di diametro e 2 mm di spessore, il carico critico vale circa {{pc|0}} N. È molto meno del carico che servirebbe a schiacciare il tubo comprimendone il metallo, e dipende dalla rigidezza dell'alluminio e dalla forma dell'asta, a prescindere dalla resistenza del materiale.

Il carico critico supera di molte volte il carico statico di una gamba, ed è per questo che i progettisti erano tranquilli. L'atterraggio, però, era rimasto fuori dai loro conti.

## Il carico improvviso {#improvviso}

La sonda toccò il suolo a circa 3 m/s e si fermò in pochi centimetri, mentre le gambe e il terreno si deformavano. Arrestarsi da 3 m/s in 5 cm richiede una decelerazione media di circa 90 m/s², e la forza totale sulle gambe, a cui si aggiunge il peso, sale a circa {{fi|0}} N, più di dieci volte il peso. Se quella forza si fosse divisa su quattro gambe, ciascuna ne avrebbe portato meno della metà del carico critico. Ma la sonda atterrò un poco inclinata su una colata irregolare, e per un istante una sola gamba ricevette quasi tutta la forza dell'urto. Il carico superò quello critico, e la gamba si inflesse.

C'è un'altra conseguenza dei carichi improvvisi che la statica non vede. Un carico appoggiato di colpo su una struttura elastica, anche senza velocità, produce una deformazione massima doppia di quella che produrrebbe lo stesso carico appoggiato lentamente, perché la struttura, accelerata dal carico, supera la posizione di equilibrio prima di fermarsi. La statica descrive la posizione finale; per i momenti di passaggio serve la dinamica.

## L'attrito senza un valore fisso {#attrito}

Marta aggiunge un terzo limite, che riguarda la scala dell'avamposto e la lastra sotto l'arco. Il coefficiente d'attrito statico è un numero comodo, ma dipende dalle superfici, dalla loro pulizia, dalla temperatura, dalla presenza di polvere o di umidità, e perfino dal tempo per cui le superfici sono rimaste a contatto. Le tabelle danno intervalli invece di valori, e una scala che regge su ghiaia asciutta può scivolare sulla stessa ghiaia coperta dalla condensa dei geyser. Per questo i progetti di Marta prevedono sempre un vincolo che renda inutile l'attrito: un fermo al piede della scala, una staffa sotto la lastra.

## Che cosa resta valido {#valido}

Le due condizioni di equilibrio restano vere in tutti i casi: ogni corpo fermo ha risultante e momento nulli. Quello che cambia, fuori dal modello dei corpi rigidi, è la possibilità di risolvere il problema con quelle sole condizioni. Quando le reazioni sono più delle equazioni, servono le deformazioni dei materiali; quando l'equilibrio può diventare instabile, serve studiarne la stabilità; quando i carichi arrivano di colpo, serve la dinamica. Kofi riassume la lezione in una frase: la statica dice se un corpo è in equilibrio, l'elasticità dice come i carichi si distribuiscono, la stabilità dice se l'equilibrio resiste a un piccolo disturbo.

## Domande di controllo {#controllo}

::: esercizio Lo sgabello [base]
Perché uno sgabello a tre gambe non traballa mai, anche su un pavimento irregolare?
>>> soluzione
Perché per tre punti passa sempre un piano: le tre gambe toccano sempre il pavimento, e le tre reazioni sono determinate dalle tre equazioni dell'equilibrio.
:::

::: esercizio La gamba più lunga [medio]
Se le gambe della sonda fossero lunghe il doppio, con lo stesso tubo, come cambierebbe il carico critico?
>>> soluzione
Il carico critico è inversamente proporzionale al quadrato della lunghezza: si ridurrebbe a un quarto, circa {{p2|0}} N.
:::

::: esercizio Il carico improvviso [medio]
Una cassa di 50 kg viene lasciata cadere da ferma, da un'altezza trascurabile, su una mensola elastica che sotto la stessa cassa appoggiata con cura si abbassa di 4 mm. Di quanto si abbassa al massimo?
>>> soluzione
Di circa 8 mm, il doppio dell'abbassamento statico, prima di oscillare attorno alla posizione di equilibrio a 4 mm.
:::

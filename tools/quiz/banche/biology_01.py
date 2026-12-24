# Banca di biology-01 «Che cos'è la vita» (2.6.0).
# La relazione di Clausius-Clapeyron e il fattore di Boltzmann, con logaritmi ed esponenziali, sono avanzati.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-01')
k = lambda *p: cerca(C, *p)
B = Banca('biology-01', 75, 'Biologia', 'base', "Che cos'è la vita · modelli parametrici")
m = B.modello

m(
    'pb01-fiamma',
    'proprietà dei viventi',
    [k('proprietà dei viventi'), k('casi limite')],
    'base',
    70,
    [v('d', 1, 30)],
    ['abs(d)'],
    '1',
    '0',
    'Una fiamma consuma combustibile, cresce e, con una scintilla, accende un nuovo fuoco a \\({{d}}\\ \\mathrm m\\) di distanza. Perché non la si considera viva?',
    'La fiamma ha qualcosa che somiglia a un metabolismo e sembra riprodursi, ma ogni nuovo fuoco riparte da zero: manca un’informazione ereditaria che si copia, varia e viene selezionata.',
    choices=[
        ('manca un’informazione ereditaria che si copia, varia e viene selezionata', None),
        ('perché non trasforma energia', 'La fiamma trasforma energia chimica in calore e luce, come un metabolismo.'),
        ('perché non cresce', 'La fiamma cresce finché trova combustibile e ossigeno.'),
        (
            'perché è troppo calda per la chimica della vita',
            'La temperatura da sola decide poco: alcuni archei crescono oltre 100 °C.',
        ),
        ('perché non contiene carbonio', 'Il combustibile e i prodotti della fiamma contengono carbonio.'),
    ],
)

m(
    'pb01-mulo',
    'riproduzione e casi limite',
    [k('riproduzione'), k('casi limite')],
    'base',
    70,
    [v('a', 2, 30)],
    ['abs(a)'],
    '1',
    '0',
    'Un mulo di \\({{a}}\\) anni respira, mangia e mantiene costante la temperatura del corpo, ma è sterile. Che cosa insegna il suo caso?',
    'Il mulo è certamente vivo eppure è sterile. Ciascuna proprietà dei viventi, presa da sola, lascia fuori qualche organismo o fa entrare qualcosa privo di vita.',
    choices=[
        ('una proprietà presa da sola lascia fuori organismi certamente vivi', None),
        (
            'che il mulo va considerato un oggetto inanimato',
            'Il mulo ha metabolismo e omeostasi, e nessuno lo considera privo di vita.',
        ),
        (
            'che la riproduzione basta a definire la vita',
            'Il caso mostra proprio che la riproduzione da sola lascia fuori un vivente.',
        ),
        ('che il mulo si riproduce per frammentazione', 'Il mulo non si moltiplica in alcun modo.'),
        (
            'che la sterilità è un caso di criptobiosi',
            'La criptobiosi è una sospensione del metabolismo, che nel mulo resta attivo.',
        ),
    ],
)

m(
    'pb01-nasa',
    'definizione operativa',
    [k('definizione operativa della NASA'), k('evoluzione per selezione naturale')],
    'base',
    70,
    [v('T', 0, 90, 2)],
    ['abs(T)+1'],
    '1',
    '0',
    'Una sonda trova in un lago a \\({{T}}\\ ^\\circ\\mathrm C\\) un sistema chimico che consuma sostanze e ne produce altre. Secondo la definizione operativa della NASA, che cosa resterebbe da mostrare per chiamarlo vita?',
    'La definizione operativa della NASA parla di un sistema chimico autosostenuto capace di evoluzione darwiniana: oltre a mantenersi da sé, il sistema deve trasmettere variazioni ereditarie su cui agisce la selezione.',
    choices=[
        ('che si mantiene da sé ed è capace di evoluzione darwiniana', None),
        ('che contiene molecole di carbonio', 'Il carbonio compare in moltissimi processi non viventi.'),
        ('che si muove nel lago', 'Il movimento è assente in molti viventi e presente in molti sistemi non viventi.'),
        (
            'che è fatto di cellule con DNA',
            'La definizione è chimica e generale: lascia aperta una vita diversa da quella terrestre.',
        ),
        ('che produce ossigeno', 'Molti organismi non producono ossigeno, e la fotosintesi non è richiesta.'),
    ],
)

m(
    'pb01-virus',
    'virus',
    [k('virus'), k('metabolismo')],
    'base',
    70,
    [v('g', 1, 30)],
    ['abs(g)'],
    '1',
    '0',
    'Un virus resta per \\({{g}}\\) giorni in una goccia d’acqua lontano da qualunque cellula. Che cosa fa nel frattempo?',
    'Fuori da una cellula un virus è privo di metabolismo: non produce energia e non costruisce molecole. Si moltiplica soltanto dentro una cellula ospite, usandone ribosomi ed enzimi.',
    choices=[
        ('nessuna attività: senza una cellula ospite non ha metabolismo', None),
        ('si moltiplica lentamente', 'Un virus si moltiplica soltanto dentro una cellula ospite.'),
        (
            'costruisce proteine con i propri ribosomi',
            'Un virus è privo di ribosomi e usa quelli della cellula che infetta.',
        ),
        ('produce energia con la fotosintesi', 'Un virus non trasforma energia in alcun modo.'),
        ('accumula mutazioni copiando il genoma', 'Il genoma si copia, e muta, soltanto dentro una cellula.'),
    ],
)

m(
    'pb01-genoma',
    'virus giganti e cellula minima',
    [k('virus')],
    'media',
    90,
    [v('a', 600, 2500, 50)],
    ['abs(a)'],
    'a*1000/531560',
    'risposta-a*1000/531560',
    'Un virus gigante ha un genoma di \\({{a}}\\) migliaia di coppie di basi; la cellula sintetica minima JCVI-syn3.0 ne ha \\(531\\,560\\). Quante volte è più lungo il genoma del virus?',
    'Il rapporto è \\({{a*1000}}/531\\,560\\simeq{{risposta|2}}\\). La lunghezza del genoma lascia aperta l’autosufficienza: al virus mancano ribosomi e metabolismo, che la cellula minima possiede.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('531560/(a*1000)', 'Il rapporto è rovesciato: il genoma del virus va al numeratore.'),
        ('a*1e6/531560', 'Le migliaia di coppie di basi si moltiplicano per mille, una volta sola.'),
        ('(a*1000-531560)/1000', 'Quella è la differenza in migliaia di coppie, e si chiede un rapporto.'),
        ('2*a*1000/531560', 'Ogni coppia di basi si conta una volta sola.'),
    ],
)

m(
    'pb01-omeostasi',
    'omeostasi',
    [k('omeostasi')],
    'base',
    70,
    [v('a', 4.0, 6.0, 0.5), v('b', 8.0, 10.0, 0.5)],
    ['abs(a)'],
    '1',
    '0',
    'Un batterio vive in acque il cui pH oscilla fra \\({{a}}\\) e \\({{b}}\\), ma il suo citoplasma resta vicino a pH 7,5. Quale proprietà dei viventi mostra?',
    'Mantenere stabile l’ambiente interno mentre quello esterno cambia è l’omeostasi; la cellula la ottiene pompando ioni attraverso la membrana, con un costo in energia.',
    choices=[
        ('l’omeostasi', None),
        ('la riproduzione', 'La riproduzione riguarda la nascita di nuovi individui.'),
        ('l’evoluzione per selezione naturale', 'L’evoluzione cambia le popolazioni attraverso le generazioni.'),
        ('la criptobiosi', 'Nella criptobiosi il metabolismo si sospende, mentre qui la cellula lavora.'),
        ('la crescita', 'Le dimensioni della cellula restano le stesse: varia l’ambiente esterno.'),
    ],
)

m(
    'pb01-ordine',
    'metabolismo e termodinamica',
    [k('metabolismo'), k('fonti di energia')],
    'media',
    80,
    [v('T', 5, 45)],
    ['abs(T)'],
    '1',
    '0',
    'Una cellula a \\({{T}}\\ ^\\circ\\mathrm C\\) mantiene un alto grado di ordine interno, mentre l’entropia dell’universo tende ad aumentare. Come ci riesce?',
    'Come osservò Schrödinger, la cellula è un sistema aperto: importa energia di alta qualità, luce o molecole ricche di energia, e cede all’ambiente calore e scarti, così l’entropia complessiva cresce.',
    choices=[
        ('è un sistema aperto: importa energia e cede calore e scarti all’ambiente', None),
        (
            'diminuisce l’entropia dell’universo',
            'L’entropia complessiva cresce sempre: diminuisce soltanto quella interna.',
        ),
        ('è un sistema isolato che conserva l’ordine iniziale', 'Un sistema isolato perde ordine col tempo.'),
        ('lavora senza consumare energia', 'Mantenere l’ordine richiede un flusso continuo di energia.'),
        (
            'sfugge al secondo principio della termodinamica',
            'I viventi rispettano il secondo principio come ogni altro sistema.',
        ),
    ],
)

m(
    'pb01-arricchimento',
    'arricchimento degli elementi',
    [k('elementi della vita'), k('carbonio')],
    'media',
    90,
    [v('b', 1.0, 20.0, 0.5), vs('c', [0.0019, 0.005, 0.01, 0.02, 0.05, 0.14])],
    ['abs(b)'],
    'b/c',
    'risposta-b/c',
    'Un elemento è il \\({{b}}\\%\\) della massa del corpo umano e lo \\({{c}}\\%\\) della crosta terrestre. Di quante volte è arricchito nel corpo rispetto alla crosta?',
    'Il fattore di arricchimento è il rapporto delle due frazioni in massa: \\({{b}}/{{c}}\\simeq{{risposta|0}}\\). Il carbonio, con \\(18{,}5\\%\\) contro \\(0{,}02\\%\\), è arricchito di circa 925 volte.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('b/c/10', 'Le due percentuali sono già nella stessa scala: il rapporto si fa senza altri fattori.'),
        ('b/c*100', 'Le due percentuali sono già nella stessa scala: il rapporto si fa senza moltiplicare per cento.'),
        ('100/c', 'Al numeratore va la percentuale nel corpo.'),
        ('b-c', 'Il fattore di arricchimento è un rapporto, la differenza misura un’altra cosa.'),
    ],
)

m(
    'pb01-legami',
    'carbonio e silicio',
    [k('carbonio'), k('silicio')],
    'media',
    90,
    [v('xx', 200, 360, 2), v('xo', 340, 470, 2)],
    ['max(0,xo-xx)'],
    'xo-xx',
    'risposta-xo+xx',
    'Un elemento forma legami con se stesso da \\({{xx}}\\ \\mathrm{kJ/mol}\\) e legami con l’ossigeno da \\({{xo}}\\ \\mathrm{kJ/mol}\\). Quanta energia si libera, per legame, sostituendo un legame con se stesso con uno con l’ossigeno?',
    'Si guadagna la differenza delle energie di legame, \\({{xo}}-{{xx}}={{risposta}}\\ \\mathrm{kJ/mol}\\). Per il carbonio la differenza è piccola, circa 10, e le catene resistono; per il silicio è circa 226, e le catene si ossidano.',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('xo+xx', 'Le due energie si sottraggono: una si spende, l’altra si guadagna.'),
        ('xx-xo', 'Il legame con l’ossigeno è il più forte: la sostituzione libera energia.'),
        ('2*(xo-xx)', 'La domanda riguarda un solo legame.'),
        ('xo', 'Va sottratta l’energia del legame che si rompe.'),
    ],
)

m(
    'pb01-silicio',
    'il silicio come alternativa',
    [k('silicio')],
    'base',
    70,
    [v('T', -50, 50, 5)],
    ['abs(T)+1'],
    '1',
    '0',
    'Su un pianeta a \\({{T}}\\ ^\\circ\\mathrm C\\), con acqua e ossigeno, si cerca una vita basata sul silicio invece che sul carbonio. Che cosa la rende poco plausibile?',
    'Il legame Si–Si, circa 226 kJ/mol, è molto più debole del legame Si–O, e il silicio ossidato forma la silice, un solido insolubile: il silicio legato all’ossigeno finisce nei minerali invece di circolare come il diossido di carbonio.',
    choices=[
        ('il legame Si–O è molto più forte di Si–Si e la silice è un solido insolubile', None),
        (
            'il silicio ha meno elettroni di valenza del carbonio',
            'Silicio e carbonio hanno entrambi quattro elettroni di valenza.',
        ),
        ('il silicio è raro nella crosta terrestre', 'Il silicio è il secondo elemento della crosta, il 28% in massa.'),
        ('il silicio forma soltanto legami ionici', 'Il silicio forma legami covalenti, come il carbonio.'),
        ('il silicio è un gas a temperatura ambiente', 'Il silicio è un solido.'),
    ],
)

m(
    'pb01-solvente',
    'acqua come solvente',
    [k('acqua come solvente'), k('legame a idrogeno')],
    'base',
    70,
    [v('g', 1, 40)],
    ['abs(g)'],
    '1',
    '0',
    'Si mettono \\({{g}}\\ \\mathrm g\\) di sale in acqua e altrettanti in metano liquido. Il sale si scioglie soltanto nell’acqua. Perché?',
    'L’acqua è polare, con una costante dielettrica di circa 78 che riduce di quasi ottanta volte l’attrazione fra ioni opposti, e le sue molecole circondano gli ioni; il metano è apolare e non può farlo.',
    choices=[
        ('l’acqua è polare e la sua alta costante dielettrica separa gli ioni', None),
        ('il metano liquido è troppo caldo', 'Il metano è liquido sotto i 112 K, cioè molto freddo.'),
        ('il sale reagisce con l’acqua formando nuovi composti', 'Il sale si separa in ioni, che restano gli stessi.'),
        (
            'il metano è più denso dell’acqua',
            'La solubilità dipende dalla polarità del solvente più che dalla densità.',
        ),
        ('l’acqua è apolare come il sale', 'L’acqua è polare, e il sale è un composto ionico.'),
    ],
)

m(
    'pb01-vaporizzazione',
    'calore di vaporizzazione',
    [k('legame a idrogeno')],
    'media',
    100,
    [v('g', 50, 2000, 50)],
    ['abs(g)'],
    'g/18.015*40.7',
    'risposta-g/18.015*40.7',
    'Quanta energia serve per vaporizzare \\({{g}}\\ \\mathrm g\\) d’acqua a \\(100\\ ^\\circ\\mathrm C\\), con \\(\\Delta H_\\mathrm{vap}=40{,}7\\ \\mathrm{kJ/mol}\\) e \\(M=18{,}015\\ \\mathrm{g/mol}\\)?',
    'Le moli sono \\({{g}}/18{,}015\\), e ciascuna richiede \\(40{,}7\\ \\mathrm{kJ}\\): \\({{risposta|0}}\\ \\mathrm{kJ}\\). Il valore è alto perché ogni molecola deve rompere i suoi legami a idrogeno.',
    format='\\({{valore|0}}\\ \\mathrm{kJ}\\)',
    distractors=[
        ('g*4.18*80/1000', 'Quella è l’energia per scaldare l’acqua da 20 a 100 °C.'),
        ('g*40.7', 'Il calore molare si moltiplica per le moli d’acqua.'),
        ('g*2.44', 'Il valore di 2,44 kJ per grammo vale a 25 °C, quando il calore è più alto.'),
        ('g/18.015*40.7/2', 'Ogni mole richiede il calore molare intero.'),
    ],
)

m(
    'pb01-iceberg',
    'densità del ghiaccio',
    [k('densità del ghiaccio')],
    'media',
    90,
    [v('V', 100, 5000, 100), vs('r', [0.99984, 1.005, 1.010, 1.015, 1.020, 1.025, 1.028])],
    ['abs(V)'],
    'V*(1-0.9167/r)',
    'risposta-V*(1-0.9167/r)',
    'Un blocco di ghiaccio di \\({{V}}\\ \\mathrm{m^3}\\) (densità \\(0{,}9167\\ \\mathrm{g/cm^3}\\)) galleggia in un’acqua di densità \\({{r}}\\ \\mathrm{g/cm^3}\\). Quanti metri cubi restano fuori dall’acqua?',
    'La frazione immersa è il rapporto delle densità, \\(0{,}9167/{{r}}\\); fuori resta il resto: \\({{V}}\\cdot(1-0{,}9167/{{r}})\\simeq{{risposta|1}}\\ \\mathrm{m^3}\\).',
    format='\\({{valore|1}}\\ \\mathrm{m^3}\\)',
    distractors=[
        ('V*0.9167/r', 'Quello è il volume immerso.'),
        ('V/2', 'La frazione emersa dipende dal rapporto delle densità.'),
        ('V*(1-r/0.9167)', 'Il rapporto delle densità va preso con il ghiaccio al numeratore.'),
        ('V*r/0.9167', 'Il rapporto delle densità è rovesciato.'),
    ],
)

m(
    'pb01-titano',
    'solventi alternativi',
    [k('solventi alternativi')],
    'base',
    70,
    [v('T', 91, 110)],
    ['abs(T)'],
    '1',
    '0',
    'Sulla superficie di Titano la temperatura è di circa \\({{T}}\\ \\mathrm K\\). Quale sostanza può farvi da solvente liquido?',
    'Alla pressione di un’atmosfera il metano è liquido fra 90,7 e 111,7 K e l’etano fra 90,4 e 184,6 K: a quella temperatura entrambi possono essere liquidi, e infatti formano i laghi di Titano.',
    choices=[
        ('metano ed etano', None),
        ('acqua', 'L’acqua a quella temperatura è un ghiaccio duro come la roccia.'),
        ('ammoniaca', 'L’ammoniaca è liquida soltanto fra circa 195 e 240 K.'),
        ('acido solforico concentrato', 'L’acido solforico gela molto sopra quella temperatura.'),
        ('azoto liquido', 'Alla pressione di Titano l’azoto bolle intorno agli 80 K.'),
    ],
)

m(
    'pb01-intervallo',
    'intervallo di liquido',
    [k('solventi alternativi')],
    'base',
    70,
    [v('tf', -120, 0, 5), v('te', 20, 200, 10)],
    ['abs(te-tf)'],
    'te-tf',
    'risposta-te+tf',
    'A pressione atmosferica un solvente fonde a \\({{tf}}\\ ^\\circ\\mathrm C\\) e bolle a \\({{te}}\\ ^\\circ\\mathrm C\\). Quanti kelvin è largo l’intervallo in cui è liquido?',
    'L’intervallo va dalla fusione all’ebollizione, \\({{te}}-({{tf}})={{risposta}}\\) gradi; una differenza di temperatura vale lo stesso in kelvin e in gradi Celsius.',
    format='\\({{valore}}\\ \\mathrm K\\)',
    distractors=[
        ('te+tf', 'Si sottrae la temperatura di fusione, con il suo segno.'),
        ('te-tf+273', 'Una differenza di temperature vale lo stesso in kelvin e in gradi Celsius.'),
        ('te', 'L’intervallo parte dalla temperatura di fusione.'),
        ('abs(tf)', 'L’intervallo arriva alla temperatura di ebollizione.'),
    ],
)

L10 = 'ea*1000/8.314*(1/T-1/300)/2.302585'
m(
    'pb01-rallentamento',
    'reazioni al freddo',
    [k('solventi alternativi')],
    'alta',
    110,
    [v('ea', 20, 80, 5), vs('T', [90, 94, 100, 110, 120])],
    [f'max(0,abs({L10}-round({L10}))-0.05)'],
    f'floor({L10})',
    f'risposta-floor({L10})',
    'Una reazione ha energia di attivazione \\({{ea}}\\ \\mathrm{kJ/mol}\\). Con la legge di Arrhenius, di quale ordine di grandezza rallenta passando da \\(300\\ \\mathrm K\\) a \\({{T}}\\ \\mathrm K\\), come in un lago di Titano?',
    'Il rapporto delle velocità è \\(\\mathrm e^{E_a/R\\,(1/T-1/300)}\\), e in base dieci l’esponente vale \\({{'
    + L10
    + '|1}}\\): il rallentamento è dell’ordine di \\(10^{{{risposta}}}\\).',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        (
            'floor(ea*1000/8.314*(1/T-1/300))',
            'L’esponenziale è in base e: in base dieci l’esponente si divide per ln 10.',
        ),
        ('floor(ea*1000/8.314/T/2.302585)', 'Conta la differenza dei reciproci delle due temperature.'),
        ('floor(log10(300/T))', 'La temperatura entra nell’esponente, attraverso il fattore di Boltzmann.'),
        (f'floor({L10}/2)', 'L’energia di attivazione entra per intero nell’esponente.'),
    ],
    avanzato=True,
)

m(
    'pb01-triplo',
    'punto triplo',
    [k('punto triplo'), k('diagramma di fase')],
    'base',
    80,
    [v('p', 0.2, 12.0, 0.2)],
    ['abs(p)'],
    'p/0.611657',
    'risposta-p/0.611657',
    'Su un pianeta la pressione della superficie è \\({{p}}\\ \\mathrm{kPa}\\). Quante volte è quella del punto triplo dell’acqua, \\(0{,}611657\\ \\mathrm{kPa}\\)?',
    'Il rapporto è \\({{p}}/0{,}611657\\simeq{{risposta|2}}\\). Sotto la pressione del punto triplo l’acqua liquida è instabile a ogni temperatura, e il ghiaccio scaldato sublima.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('0.611657/p', 'Il rapporto è rovesciato: la pressione del pianeta va al numeratore.'),
        ('p/6.11657', 'La pressione del punto triplo vale \\(0{,}611657\\ \\mathrm{kPa}\\).'),
        ('p-0.611657', 'Si chiede un rapporto, e la differenza misura un’altra cosa.'),
        ('p*0.611657', 'Le due pressioni si dividono.'),
    ],
)

m(
    'pb01-sublimazione',
    'sublimazione',
    [k('sublimazione'), k('diagramma di fase')],
    'base',
    70,
    [v('p', 0.30, 0.60, 0.02), v('T', 5, 20)],
    ['abs(p)'],
    '1',
    '0',
    'Un blocco di ghiaccio su una pianura dove la pressione è \\({{p}}\\ \\mathrm{kPa}\\) viene scaldato da \\(-30\\) a \\({{T}}\\ ^\\circ\\mathrm C\\). Che cosa accade?',
    'La pressione è sotto quella del punto triplo, \\(0{,}611657\\ \\mathrm{kPa}\\): l’acqua liquida è instabile a ogni temperatura, e il ghiaccio passa direttamente a vapore.',
    choices=[
        ('sublima, passando direttamente a vapore', None),
        ('fonde e resta liquido', 'Sotto la pressione del punto triplo l’acqua liquida non è stabile.'),
        ('fonde e poi bolle a 100 °C', 'La temperatura di ebollizione dipende dalla pressione, qui bassissima.'),
        ('resta ghiaccio a qualunque temperatura', 'Scaldato abbastanza, il ghiaccio passa a vapore.'),
        ('diventa un fluido supercritico', 'Il punto critico sta a 647 K e 22 MPa.'),
    ],
)

m(
    'pb01-ebollizione',
    'relazione di Clausius-Clapeyron',
    [k('Clausius'), k('pressione di vapore')],
    'alta',
    120,
    [v('p', 20, 300, 5)],
    ['abs(p-101)'],
    '1/(1/373.15-8.314/40700*ln(p/101.325))-273.15',
    'risposta-1/(1/373.15-8.314/40700*ln(p/101.325))+273.15',
    'Con la relazione di Clausius-Clapeyron, \\(\\Delta H_\\mathrm{vap}=40{,}7\\ \\mathrm{kJ/mol}\\) e riferimento \\(100\\ ^\\circ\\mathrm C\\) a \\(101{,}325\\ \\mathrm{kPa}\\), a che temperatura bolle l’acqua sotto \\({{p}}\\ \\mathrm{kPa}\\)?',
    'Da \\(1/T=1/T_0-(R/\\Delta H_\\mathrm{vap})\\ln(p/p_0)\\) si ottiene \\(T\\simeq{{risposta+273.15|1}}\\ \\mathrm K\\), cioè \\({{risposta|1}}\\ ^\\circ\\mathrm C\\).',
    format='\\({{valore|1}}\\ ^\\circ\\mathrm C\\)',
    distractors=[
        (
            '1/(1/373.15+8.314/40700*ln(p/101.325))-273.15',
            'Una pressione più bassa abbassa la temperatura di ebollizione.',
        ),
        ('100*p/101.325', 'La temperatura di ebollizione cresce con il logaritmo della pressione.'),
        ('1/(1/373.15-8.314/40700*ln(p/101.325))', 'Il risultato va riportato in gradi Celsius.'),
        ('1/(1/373.15-8.314/40700*log10(p/101.325))-273.15', 'La relazione usa il logaritmo naturale.'),
    ],
    avanzato=True,
)

m(
    'pb01-bolle',
    'pressione di vapore',
    [k('pressione di vapore')],
    'base',
    70,
    [v('p', 30, 200, 5)],
    ['abs(p)'],
    '1',
    '0',
    'Una pentola d’acqua si scalda in una camera dove la pressione è \\({{p}}\\ \\mathrm{kPa}\\). Quando comincia a bollire?',
    'L’acqua bolle quando la sua pressione di vapore, che cresce con la temperatura, eguaglia la pressione esterna: con una pressione più bassa basta una temperatura più bassa.',
    choices=[
        ('quando la sua pressione di vapore eguaglia la pressione esterna', None),
        ('sempre a 100 °C', 'I 100 °C valgono soltanto a 101,3 kPa.'),
        ('quando la pressione di vapore si annulla', 'La pressione di vapore cresce scaldando.'),
        ('quando tutta l’acqua ha raggiunto 0 °C', 'Lo zero è la temperatura di fusione a pressione atmosferica.'),
        (
            'soltanto se la pressione supera quella atmosferica',
            'L’acqua bolle a ogni pressione sopra quella del punto triplo.',
        ),
    ],
)

m(
    'pb01-profondita',
    'acqua liquida in profondità',
    [k('acqua liquida in profondità')],
    'media',
    90,
    [v('h', 100, 4000, 100)],
    ['abs(h)'],
    '(101325+1025*9.81*h)/1e6',
    'risposta-(101325+1025*9.81*h)/1e6',
    'Quale pressione si trova a \\({{h}}\\ \\mathrm m\\) di profondità nell’oceano, con densità \\(1025\\ \\mathrm{kg/m^3}\\) e \\(g=9{,}81\\ \\mathrm{m/s^2}\\)?',
    'La pressione è \\(p=p_\\mathrm{atm}+\\rho gh\\simeq{{risposta|2}}\\ \\mathrm{MPa}\\): circa un megapascal ogni cento metri, e l’acqua bolle a temperature molto più alte che in superficie.',
    format='\\({{valore|2}}\\ \\mathrm{MPa}\\)',
    distractors=[
        ('1025*9.81*h/1e6+1', 'La pressione dell’aria in superficie vale circa 0,1 MPa.'),
        ('(101325+1025*9.81*h/2)/1e6', 'Conta tutta la colonna d’acqua sopra il punto.'),
        ('(101325+1025*9.81*h)/1e5', 'Un megapascal vale un milione di pascal.'),
        ('1025*h/1e6', 'La pressione idrostatica contiene l’accelerazione di gravità.'),
    ],
)

m(
    'pb01-attivita',
    'attività dell’acqua',
    [k('attività dell')],
    'media',
    100,
    [v('n', 0.5, 3.0, 0.25), v('w', 5, 20)],
    ['abs(n)'],
    'w/(w+2*n)',
    'risposta-w/(w+2*n)',
    'Una salamoia contiene \\({{n}}\\) moli di cloruro di sodio, del tutto dissociato, in \\({{w}}\\) moli d’acqua. Con la legge di Raoult, quanto vale l’attività dell’acqua?',
    'L’attività eguaglia la frazione molare dell’acqua, e ogni unità di cloruro di sodio dà due ioni: \\({{w}}/({{w}}+2\\cdot{{n}})\\simeq{{risposta|3}}\\). Sotto circa 0,61 nessuna crescita è documentata.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('w/(w+n)', 'Il cloruro di sodio si dissocia in due ioni.'),
        ('2*n/(w+2*n)', 'Quella è la frazione delle particelle di soluto.'),
        ('w/(w+3*n)', 'Il cloruro di sodio dà due ioni, sodio e cloruro.'),
        ('(w-2*n)/(w+2*n)', 'La frazione molare è il numero di moli d’acqua diviso per il totale delle particelle.'),
    ],
)

m(
    'pb01-soglia',
    'soglia di attività dell’acqua',
    [k('attività dell'), k('ambiente abitabile')],
    'base',
    70,
    [v('a', 0.30, 0.58, 0.02), vs('T', [5, 10, 15, 20, 25])],
    ['abs(a)'],
    '1',
    '0',
    'Una salamoia trovata in una frattura ha attività dell’acqua \\({{a}}\\) a \\({{T}}\\ ^\\circ\\mathrm C\\). Può ospitare la crescita di organismi conosciuti?',
    'L’acqua c’è, ma legata ai soluti: sotto un’attività di circa 0,61, il limite del fungo Xeromyces bisporus, nessuna crescita è documentata.',
    choices=[
        ('no: l’attività è sotto la soglia di circa 0,61', None),
        (
            'sì, perché contiene acqua liquida',
            'Conta l’acqua disponibile, misurata dall’attività, più dell’acqua presente.',
        ),
        ('sì, ma soltanto per i batteri', 'I batteri richiedono di solito un’attività sopra 0,9.'),
        ('dipende soltanto dalla temperatura', 'Temperatura e attività dell’acqua devono andare bene insieme.'),
        ('sì, se la salamoia è molto salata', 'Più sale abbassa ancora l’attività dell’acqua.'),
    ],
)

m(
    'pb01-abitato',
    'abitabile e abitato',
    [k('ambiente abitabile'), k('ambiente abitato')],
    'base',
    70,
    [v('n', 3, 40)],
    ['abs(n)'],
    '1',
    '0',
    'Un lago sotto il ghiaccio ha acqua liquida, una sorgente di energia chimica e gli elementi della vita, ma \\({{n}}\\) campioni analizzati non mostrano alcuna cellula. Come lo si classifica?',
    'Le condizioni lo rendono abitabile; dire che è abitato richiederebbe la prova di organismi presenti. Un ambiente può restare abitabile senza essere abitato.',
    choices=[
        ('abitabile, senza prove che sia abitato', None),
        (
            'abitato, perché ha tutto ciò che serve',
            'Abitato significa che la vita c’è davvero, e i campioni non la mostrano.',
        ),
        ('inabitabile, perché non contiene vita', 'L’assenza di vita non toglie le condizioni per ospitarla.'),
        ('morto, per definizione', 'La classificazione guarda alle condizioni e alle prove, separatamente.'),
        ('abitabile soltanto per i virus', 'I virus hanno bisogno di cellule ospiti per moltiplicarsi.'),
    ],
)

m(
    'pb01-energia',
    'fonti di energia per la vita',
    [k('fonti di energia')],
    'base',
    70,
    [v('d', 2, 30)],
    ['abs(d)'],
    '1',
    '0',
    'In un oceano coperto da \\({{d}}\\ \\mathrm{km}\\) di ghiaccio non arriva la luce del Sole. Quale fonte di energia potrebbe sostenervi la vita?',
    'Senza luce resta il disequilibrio chimico: sostanze riducenti come l’idrogeno che esce dalle rocce reagiscono con ossidanti come il diossido di carbonio, e gli organismi ne ricavano energia, come presso le sorgenti idrotermali terrestri.',
    choices=[
        ('un disequilibrio chimico fra sostanze riducenti e ossidanti', None),
        ('la fotosintesi', 'Sotto il ghiaccio la luce del Sole non arriva.'),
        ('il peso del ghiaccio sovrastante', 'La pressione da sola non fornisce energia utilizzabile dalle cellule.'),
        (
            'nessuna: senza luce la vita è impossibile',
            'Sulla Terra intere comunità vivono al buio presso le sorgenti idrotermali.',
        ),
        ('il freddo dell’acqua', 'Un ambiente freddo rallenta le reazioni senza fornire energia.'),
    ],
)

m(
    'pb01-selezione',
    'evoluzione per selezione naturale',
    [k('evoluzione per selezione naturale')],
    'base',
    70,
    [v('n', 2, 40)],
    ['abs(n)'],
    '1',
    '0',
    'In una coltura di \\({{n}}\\) milioni di batteri trattata con un antibiotico sopravvivono le poche cellule con una mutazione di resistenza, e la coltura successiva è quasi tutta resistente. Che cosa ha reso possibile il cambiamento?',
    'La popolazione conteneva variazioni ereditarie che influivano sulla sopravvivenza e sulla riproduzione: l’antibiotico ha selezionato le varianti resistenti, che hanno trasmesso la mutazione ai discendenti.',
    choices=[
        ('variazioni ereditarie che cambiano il successo riproduttivo', None),
        (
            'l’antibiotico ha prodotto la mutazione nelle cellule che ne avevano bisogno',
            'Le mutazioni nascono a caso; l’antibiotico seleziona quelle già presenti.',
        ),
        ('ogni cellula si è abituata all’antibiotico', 'L’adattamento di un individuo non passa ai discendenti.'),
        (
            'la crescita più lenta della coltura',
            'La velocità di crescita da sola non cambia la composizione della coltura.',
        ),
        (
            'l’omeostasi delle singole cellule',
            'L’omeostasi mantiene costante l’ambiente interno, senza cambiare la popolazione.',
        ),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-01')

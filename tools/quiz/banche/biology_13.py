# Banca di biology-13 «Ereditarietà e selezione naturale» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-13')
k = lambda *p: cerca(C, *p)
B = Banca('biology-13', 87, 'Biologia', 'base', 'Ereditarietà e selezione naturale · modelli parametrici')
m = B.modello

ODD = '(p0/(1-p0))'


m(
    'pb13-monoibrido',
    'il quadrato di Punnett',
    [k('quadrato di Punnett'), k('legge della segregazione'), k('recessività')],
    'base',
    80,
    [v('N', 40, 2000, 4)],
    ['abs(N)'],
    'N/4',
    'risposta-N/4',
    'Due piante di pisello eterozigoti \\(Rr\\), con l’allele \\(R\\) dei semi lisci dominante, vengono incrociate e producono \\({{N}}\\) semi. Quanti semi rugosi ci si aspetta?',
    'Il quadrato di Punnett dà \\(RR\\), \\(Rr\\), \\(rR\\) e \\(rr\\) con la stessa probabilità: soltanto \\(rr\\), un quarto, mostra il carattere recessivo. Su \\({{N}}\\) semi: \\({{risposta}}\\) rugosi e \\({{3*N/4}}\\) lisci.',
    format='\\({{valore}}\\)',
    distractors=[
        ('3*N/4', 'Quelli sono i semi lisci.'),
        ('N/2', 'Quella sarebbe la proporzione di un incrocio con un omozigote recessivo.'),
        ('N/3', 'Il rapporto è tre a uno: i rugosi sono un quarto del totale.'),
        ('N/16', 'Con un solo carattere i casi del quadrato sono quattro.'),
    ],
)

m(
    'pb13-reincrocio',
    'omozigote ed eterozigote',
    [k('omozigote'), k('eterozigote')],
    'base',
    80,
    [v('N', 40, 2000, 2)],
    ['abs(N)'],
    'N/2',
    'risposta-N/2',
    'Una pianta a semi lisci di genotipo ignoto viene incrociata con un omozigote recessivo \\(rr\\) e produce \\({{N}}\\) semi. Se la pianta è eterozigote \\(Rr\\), quanti semi rugosi ci si aspetta?',
    'L’eterozigote produce gameti \\(R\\) e \\(r\\) in parti uguali, l’omozigote soltanto \\(r\\): metà dei discendenti è \\(Rr\\) e metà \\(rr\\), cioè \\({{risposta}}\\) rugosi. Un omozigote \\(RR\\) darebbe soltanto semi lisci: l’incrocio rivela il genotipo.',
    format='\\({{valore}}\\)',
    distractors=[
        ('N/4', 'Un quarto vale per l’incrocio fra due eterozigoti.'),
        ('0', 'Questo accadrebbe se la pianta fosse omozigote \\(RR\\).'),
        ('3*N/4', 'L’omozigote recessivo produce soltanto gameti \\(r\\).'),
        ('N', 'L’eterozigote produce anche gameti \\(R\\).'),
    ],
)

m(
    'pb13-rapporto',
    'la legge della segregazione',
    [k('carattere'), k('legge della segregazione')],
    'base',
    80,
    [v('a', 3000, 7000, 2), v('b', 900, 2400, 1)],
    ['max(0,a/b-2.4)*max(0,3.6-a/b)'],
    'a/b',
    'risposta-a/b',
    'Nella seconda generazione di un incrocio, un carattere compare in \\({{a}}\\) individui nella forma dominante e in \\({{b}}\\) nella forma recessiva. Quanto vale il rapporto fra le due forme?',
    'Il rapporto è \\({{a}}/{{b}}\\simeq{{risposta|2}}\\), vicino al valore 3 previsto dalla legge della segregazione per un carattere dominante su uno recessivo. Mendel trovò 2,96 per la forma dei semi.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('b/a', 'Il rapporto richiesto è dominanti su recessivi.'),
        ('a/(a+b)', 'Quella è la frazione dei dominanti sul totale.'),
        ('b/(a+b)', 'Quella è la frazione dei recessivi sul totale.'),
        ('a/b/3', 'Il rapporto è un dato osservato, da confrontare con 3.'),
    ],
)

m(
    'pb13-diibrido',
    'l’assortimento indipendente',
    [k('assortimento indipendente')],
    'media',
    90,
    [v('N', 160, 3200, 16), vs('c', [9, 3, 1])],
    ['abs(N)'],
    'N*c/16',
    'risposta-N*c/16',
    'Due piante eterozigoti per due caratteri indipendenti, \\(RrYy\\times RrYy\\), producono \\({{N}}\\) semi. Quanti semi ci si aspetta nella classe che ha frequenza \\({{c}}/16\\) nel rapporto \\(9:3:3:1\\)?',
    'Per l’assortimento indipendente i due rapporti \\(3:1\\) si moltiplicano, e le classi sono \\(9:3:3:1\\) su 16: \\({{N}}\\cdot{{c}}/16={{risposta}}\\) semi.',
    format='\\({{valore}}\\)',
    distractors=[
        ('N*c/4', 'Le classi del diibrido si contano su sedici.'),
        ('N/4', 'Le quattro classi hanno frequenze diverse.'),
        ('N*c/9', 'Il totale delle parti è \\(9+3+3+1=16\\).'),
        ('N*(16-c)/16', 'Quella è la somma delle altre classi.'),
    ],
)

m(
    'pb13-chi',
    'il test del chi quadro',
    [k('test del chi quadro')],
    'alta',
    120,
    [v('N', 100, 800, 4), v('d', -30, 30)],
    ['max(0,pow(d,2)/(3*N/4)+pow(d,2)/(N/4)-0.1)'],
    'pow(d,2)/(3*N/4)+pow(d,2)/(N/4)',
    'risposta-(pow(d,2)/(3*N/4)+pow(d,2)/(N/4))',
    'In un incrocio con rapporto atteso \\(3:1\\) su \\({{N}}\\) individui si contano \\({{3*N/4+d}}\\) dominanti e \\({{N/4-d}}\\) recessivi. Quanto vale \\(\\chi^2=\\sum(O-E)^2/E\\)?',
    'Gli attesi sono \\({{3*N/4}}\\) e \\({{N/4}}\\), e gli scarti \\(\\pm{{abs(d)}}\\): \\(\\chi^2\\simeq{{risposta|2}}\\). Con un grado di libertà il valore critico al 5% è 3,84: sopra quel valore il modello va respinto.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('pow(d,2)/(3*N/4)', 'Vanno sommati i contributi delle due classi.'),
        ('2*abs(d)/(N/4)', 'Gli scarti vanno elevati al quadrato.'),
        ('pow(d,2)/N', 'Ogni scarto si divide per il proprio valore atteso.'),
        ('pow(d,2)/(3*N/4)+pow(d,2)/(N/4)*4', 'Ogni contributo è \\((O-E)^2/E\\).'),
    ],
    avanzato=True,
)

m(
    'pb13-frequenze',
    'frequenza allelica',
    [k('frequenza allelica'), k('genotipo')],
    'media',
    90,
    [v('AA', 50, 600, 10), v('Aa', 50, 500, 10), v('aa', 10, 400, 10)],
    ['abs(AA)'],
    '(2*AA+Aa)/(2*(AA+Aa+aa))',
    'risposta-(2*AA+Aa)/(2*(AA+Aa+aa))',
    'Una popolazione conta \\({{AA}}\\) individui \\(AA\\), \\({{Aa}}\\) eterozigoti \\(Aa\\) e \\({{aa}}\\) omozigoti \\(aa\\). Quanto vale la frequenza dell’allele \\(A\\)?',
    'Gli alleli \\(A\\) sono \\(2\\cdot{{AA}}+{{Aa}}={{2*AA+Aa}}\\) su \\({{2*(AA+Aa+aa)}}\\): \\(p\\simeq{{risposta|3}}\\). Ogni individuo diploide porta due alleli.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('AA/(AA+Aa+aa)', 'Quella è la frequenza del genotipo \\(AA\\).'),
        ('(AA+Aa)/(AA+Aa+aa)', 'Ogni individuo porta due alleli, e l’eterozigote ne porta uno solo \\(A\\).'),
        ('(AA+Aa/2)/(2*(AA+Aa+aa))', 'Gli alleli \\(A\\) sono \\(2AA+Aa\\).'),
        ('(2*aa+Aa)/(2*(AA+Aa+aa))', 'Quella è la frequenza dell’allele \\(a\\).'),
    ],
)

m(
    'pb13-portatori',
    'portatori sani',
    [k('equilibrio di Hardy-Weinberg'), k('eterozigote')],
    'media',
    90,
    [v('n', 100, 20000, 100)],
    ['abs(n)'],
    '2*(1-1/sqrt(n))/sqrt(n)*100',
    'risposta-2*(1-1/sqrt(n))/sqrt(n)*100',
    'Un carattere recessivo compare in un neonato su \\({{n}}\\). In equilibrio di Hardy-Weinberg, quale percentuale della popolazione porta l’allele senza manifestarlo?',
    'Si ha \\(q^2=1/{{n}}\\), \\(q\\simeq{{1/sqrt(n)|4}}\\), e i portatori eterozigoti sono \\(2pq\\simeq{{risposta|2}}\\%\\): molto più numerosi degli individui che mostrano il carattere.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('100/n', 'Quella è la frequenza degli omozigoti recessivi.'),
        ('100/sqrt(n)', 'Quella è la frequenza dell’allele, \\(q\\).'),
        ('2*100/n', 'I portatori sono \\(2pq\\), con \\(q=\\sqrt{1/n}\\).'),
        ('pow(1-1/sqrt(n),2)*100', 'Quelli sono gli omozigoti dominanti, \\(p^2\\).'),
    ],
)

m(
    'pb13-hw',
    'l’equilibrio di Hardy-Weinberg',
    [k('equilibrio di Hardy-Weinberg')],
    'media',
    90,
    [v('p', 0.10, 0.90, 0.01), v('N', 200, 5000, 100)],
    ['abs(p-0.5)'],
    '2*p*(1-p)*N',
    'risposta-2*p*(1-p)*N',
    'In una popolazione di \\({{N}}\\) individui in equilibrio di Hardy-Weinberg l’allele \\(A\\) ha frequenza \\(p={{p|2}}\\). Quanti eterozigoti ci si aspetta?',
    'Le frequenze dei genotipi sono \\(p^2\\), \\(2pq\\) e \\(q^2\\): gli eterozigoti sono \\(2\\cdot{{p|2}}\\cdot{{1-p|2}}\\cdot{{N}}\\simeq{{risposta|0}}\\).',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('p*(1-p)*N', 'Gli eterozigoti sono \\(2pq\\): \\(Aa\\) e \\(aA\\).'),
        ('p*p*N', 'Quelli sono gli omozigoti \\(AA\\).'),
        ('(1-p)*(1-p)*N', 'Quelli sono gli omozigoti \\(aa\\).'),
        ('2*p*N', 'La frequenza è \\(2pq\\).'),
    ],
)

m(
    'pb13-fenotipo',
    'genotipo e fenotipo',
    [k('fenotipo'), k('allele'), k('dominanza')],
    'base',
    70,
    [v('n', 2, 60)],
    ['abs(n)'],
    '1',
    '0',
    'Fra \\({{n}}\\) piante a semi lisci alcune sono \\(RR\\) e altre \\(Rr\\). Che cosa hanno in comune e che cosa le distingue?',
    'Hanno lo stesso fenotipo, il carattere osservabile, perché l’allele \\(R\\) è dominante; differiscono nel genotipo, la coppia di alleli che portano. Soltanto le \\(Rr\\) trasmettono l’allele recessivo.',
    choices=[
        ('lo stesso fenotipo, genotipi diversi', None),
        ('lo stesso genotipo, fenotipi diversi', 'Gli alleli sono diversi, e l’aspetto è lo stesso.'),
        ('sono tutte omozigoti', 'Le \\(Rr\\) sono eterozigoti.'),
        ('l’allele \\(r\\) è dominante', 'Il seme liscio prevale: \\(R\\) è dominante.'),
        (
            'le \\(Rr\\) hanno semi metà lisci e metà rugosi',
            'Con la dominanza l’eterozigote mostra il carattere dominante.',
        ),
    ],
)

m(
    'pb13-selezione',
    'fitness e coefficiente di selezione',
    [k('fitness'), k('coefficiente di selezione')],
    'media',
    90,
    [v('p', 0.05, 0.95, 0.01), v('s', -0.5, 0.9, 0.05)],
    ['max(0,abs(s)-0.04)', 'max(0,abs(s*p)-0.04)'],
    'p*(1+s)/(1+s*p)',
    'risposta-p*(1+s)/(1+s*p)',
    'Una variante aploide ha frequenza \\(p={{p|2}}\\) e fitness relativa \\(1+s\\), con \\(s={{s|2}}\\). Quale frequenza ha nella generazione successiva?',
    'Con \\(p^\\prime=p(1+s)/(1+sp)\\): \\({{p|2}}\\cdot{{1+s|2}}/{{1+s*p|3}}\\simeq{{risposta|3}}\\). Il denominatore è la fitness media della popolazione.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('p*(1+s)', 'Va divisa per la fitness media \\(1+sp\\).'),
        ('p+s', 'La selezione agisce in modo moltiplicativo.'),
        ('1-p*(1+s)/(1+s*p)', 'Quella è la frequenza dell’altra variante.'),
        ('p*(1-s)', 'La fitness della variante è \\(1+s\\).'),
    ],
)

m(
    'pb13-stima',
    'stimare il coefficiente di selezione',
    [k('coefficiente di selezione')],
    'media',
    100,
    [v('p0', 0.05, 0.80, 0.01), v('p1', 0.06, 0.95, 0.01)],
    ['max(0,p1-p0-0.02)', 'max(0,6-(p1/(1-p1))/' + ODD + ')'],
    '(p1/(1-p1))/' + ODD + '-1',
    'risposta-((p1/(1-p1))/' + ODD + '-1)',
    'In una coltura la frequenza di una variante passa da \\({{p0|2}}\\) a \\({{p1|2}}\\) in una generazione. Quanto vale il coefficiente di selezione \\(s\\)?',
    'Il rapporto \\(p/(1-p)\\) passa da \\({{p0/(1-p0)|3}}\\) a \\({{p1/(1-p1)|3}}\\), cioè viene moltiplicato per \\(1+s\\): \\(s\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('p1-p0', 'La selezione moltiplica il rapporto \\(p/(1-p)\\).'),
        ('p1/p0-1', 'Va considerato il rapporto \\(p/(1-p)\\), che tiene conto anche dell’altra variante.'),
        ('(p1/(1-p1))/' + ODD, 'Quel rapporto è \\(1+s\\): il coefficiente vale una unità in meno.'),
        (ODD + '/(p1/(1-p1))-1', 'Il rapporto è rovesciato.'),
    ],
)

m(
    'pb13-tempo',
    'selezione direzionale',
    [k('selezione direzionale')],
    'alta',
    110,
    [vs('p0', [0.001, 0.01, 0.05, 0.1]), vs('p1', [0.5, 0.9, 0.99]), v('s', 0.01, 0.50, 0.01)],
    ['abs(s)'],
    '(ln(p1/(1-p1))-ln(' + ODD + '))/ln(1+s)',
    'risposta-(ln(p1/(1-p1))-ln(' + ODD + '))/ln(1+s)',
    'Una variante aploide con \\(s={{s|2}}\\) parte dalla frequenza \\({{p0}}\\). Quante generazioni servono per arrivare a \\({{p1}}\\)?',
    'Il logaritmo di \\(p/(1-p)\\) cresce di \\(\\ln(1+s)\\) a ogni generazione: \\([\\ln({{p1/(1-p1)|3}})-\\ln({{p0/(1-p0)|4}})]/\\ln{{1+s|2}}\\simeq{{risposta|0}}\\) generazioni.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('(p1-p0)/s', 'La crescita è logistica: si usano i logaritmi del rapporto.'),
        ('(ln(p1)-ln(p0))/ln(1+s)', 'Va usato il rapporto \\(p/(1-p)\\).'),
        ('(ln(p1/(1-p1))-ln(' + ODD + '))/s/2', 'Il denominatore è \\(\\ln(1+s)\\).'),
        ('(log10(p1/(1-p1))-log10(' + ODD + '))/ln(1+s)', 'Numeratore e denominatore vanno nella stessa base.'),
    ],
    avanzato=True,
)

m(
    'pb13-dopo',
    'dieci generazioni di selezione',
    [k('selezione direzionale'), k('fitness')],
    'alta',
    100,
    [v('p0', 0.01, 0.50, 0.01), v('s', -0.3, 0.6, 0.05), v('n', 5, 30)],
    [
        'max(0,abs(s)-0.04)',
        'max(0,'
        + ODD
        + '*pow(1+s,n)/(1+'
        + ODD
        + '*pow(1+s,n))-0.03)*max(0,0.95-'
        + ODD
        + '*pow(1+s,n)/(1+'
        + ODD
        + '*pow(1+s,n)))',
        'max(0,abs(min(p0*pow(1+s,n),0.999)-' + ODD + '*pow(1+s,n)/(1+' + ODD + '*pow(1+s,n)))-0.02)',
    ],
    ODD + '*pow(1+s,n)/(1+' + ODD + '*pow(1+s,n))',
    'risposta-' + ODD + '*pow(1+s,n)/(1+' + ODD + '*pow(1+s,n))',
    'Una variante aploide parte da \\(p_0={{p0|2}}\\), con \\(s={{s|2}}\\). Quale frequenza ha dopo \\({{n}}\\) generazioni?',
    'Il rapporto \\(p/(1-p)\\), inizialmente \\({{p0/(1-p0)|3}}\\), viene moltiplicato per \\({{1+s|2}}^{ {{n}} }\\) e diventa \\(r\\simeq{{'
    + ODD
    + '*pow(1+s,n)|3}}\\); la frequenza è \\(r/(1+r)\\simeq{{risposta|3}}\\).',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('min(p0*pow(1+s,n),0.999)', 'Si moltiplica il rapporto \\(p/(1-p)\\), e la frequenza resta sotto uno.'),
        (ODD + '*pow(1+s,n)', 'Quello è il rapporto \\(p/(1-p)\\): la frequenza è \\(r/(1+r)\\).'),
        ('1-' + ODD + '*pow(1+s,n)/(1+' + ODD + '*pow(1+s,n))', 'Quella è la frequenza dell’altra variante.'),
        (ODD + '*pow(1+s,n-1)/(1+' + ODD + '*pow(1+s,n-1))', 'Le generazioni sono \\(n\\).'),
    ],
    avanzato=True,
)

m(
    'pb13-stabilizzante',
    'selezione stabilizzante',
    [k('selezione stabilizzante')],
    'base',
    70,
    [v('m', 2.5, 4.0, 0.05)],
    ['abs(m)'],
    '1',
    '0',
    'Fra i neonati di una specie quelli di circa \\({{m|2}}\\ \\mathrm{kg}\\) sopravvivono meglio, e sia i molto piccoli sia i molto grandi muoiono più spesso. Che tipo di selezione agisce?',
    'La selezione stabilizzante elimina entrambi gli estremi e conserva la media, riducendo la varianza del carattere. La selezione direzionale, invece, favorisce un estremo e sposta la media.',
    choices=[
        ('stabilizzante', None),
        ('direzionale', 'La media resta la stessa: vengono sfavoriti entrambi gli estremi.'),
        ('artificiale', 'Nessuno sceglie i genitori: agisce la sopravvivenza.'),
        ('deriva genetica', 'L’effetto dipende dal peso, ed è sistematico.'),
        ('vantaggio dell’eterozigote', 'Il carattere varia in modo continuo, senza due omozigoti distinti.'),
    ],
)

m(
    'pb13-becchi',
    'la selezione osservata',
    [k('selezione direzionale')],
    'base',
    70,
    [v('a', 1977, 2030)],
    ['abs(a)'],
    '1',
    '0',
    'Nel \\({{a}}\\) un corso ricorda la siccità del 1977 a Daphne Major: i fringuelli sopravvissuti avevano becchi più grandi, e la differenza passò ai figli. Che tipo di selezione osservarono i Grant?',
    'La siccità lasciò soprattutto semi duri, che soltanto i becchi grandi aprivano: la selezione favorì un estremo e spostò la media della generazione successiva. È selezione direzionale, osservata in pochi anni.',
    choices=[
        ('direzionale', None),
        ('stabilizzante', 'La media del becco cambiò.'),
        ('artificiale', 'La scelta fu fatta dall’ambiente.'),
        ('nessuna, era soltanto deriva', 'L’effetto seguiva la durezza dei semi.'),
        ('vantaggio dell’eterozigote', 'Il carattere è continuo.'),
    ],
)

m(
    'pb13-falciforme',
    'vantaggio dell’eterozigote',
    [k('vantaggio dell'), k('polimorfismo equilibrato')],
    'alta',
    110,
    [v('s1', 0.02, 0.30, 0.01), v('s2', 0.30, 1.00, 0.05)],
    ['abs(s1)'],
    's1/(s1+s2)',
    'risposta-s1/(s1+s2)',
    'In una regione con malaria i genotipi \\(AA\\), \\(AS\\) e \\(SS\\) hanno fitness \\(1-{{s1|2}}\\), \\(1\\) e \\(1-{{s2|2}}\\). Quale frequenza di equilibrio raggiunge l’allele \\(S\\)?',
    'L’eterozigote ha la fitness più alta, e i due alleli si mantengono: all’equilibrio le loro fitness medie si eguagliano, \\(ps_1=qs_2\\), da cui \\(q^\\ast=s_1/(s_1+s_2)\\simeq{{risposta|3}}\\). È un polimorfismo equilibrato.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('s2/(s1+s2)', 'Quella è la frequenza di equilibrio dell’allele \\(A\\).'),
        ('s1/s2', 'Al denominatore va la somma dei due coefficienti.'),
        ('1-s2', 'Quella è la fitness di \\(SS\\).'),
        ('s1*s2/(s1+s2)', 'Quello è il carico, la perdita di fitness media.'),
    ],
    avanzato=True,
)

m(
    'pb13-carico',
    'il prezzo del polimorfismo',
    [k('polimorfismo equilibrato')],
    'alta',
    110,
    [v('s1', 0.02, 0.30, 0.01), v('s2', 0.30, 0.90, 0.05)],
    ['abs(s1)'],
    's1*s2/(s1+s2)*100',
    'risposta-s1*s2/(s1+s2)*100',
    'Con fitness \\(1-{{s1|2}}\\), \\(1\\) e \\(1-{{s2|2}}\\) per \\(AA\\), \\(AS\\) e \\(SS\\), all’equilibrio la fitness media vale \\(1-s_1s_2/(s_1+s_2)\\). Quale percentuale dei concepimenti va persa?',
    'La perdita è \\(s_1s_2/(s_1+s_2)\\simeq{{risposta|1}}\\%\\): il polimorfismo equilibrato ha un costo, pagato dagli omozigoti, per la malaria o per l’anemia.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('(s1+s2)/2*100', 'La perdita è \\(s_1s_2/(s_1+s_2)\\).'),
        ('s1/(s1+s2)*100', 'Quella è la frequenza di equilibrio di \\(S\\), in percento.'),
        ('s1*s2*100', 'Va divisa per \\(s_1+s_2\\).'),
        ('(1-s1*s2/(s1+s2))*100', 'Quella è la fitness media.'),
    ],
    avanzato=True,
)

m(
    'pb13-recessivo',
    'la lentezza dei recessivi',
    [k('recessività')],
    'media',
    90,
    [v('q', 0.001, 0.2, 0.001)],
    ['abs(q)'],
    '1/q',
    'risposta-1/q',
    'Un allele recessivo vantaggioso ha frequenza \\(q={{q|3}}\\). Per \\(s\\) piccolo cresce come \\(\\Delta q\\simeq sq^2(1-q)\\), mentre una variante aploide crescerebbe come \\(sq(1-q)\\). Quante volte più lentamente cresce il recessivo?',
    'Il rapporto fra le due velocità è \\(q\\): il recessivo cresce \\(1/q\\simeq{{risposta|0}}\\) volte più lentamente, perché quando è raro si trova quasi sempre negli eterozigoti, dove non si manifesta.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('1/(q*q)', 'Le due formule differiscono per un solo fattore \\(q\\).'),
        ('q*100', 'Il fattore è \\(1/q\\).'),
        ('2/q', 'Le due formule differiscono per il solo fattore \\(q\\).'),
        ('1/(1-q)', 'Il fattore in più è \\(q\\).'),
    ],
)

m(
    'pb13-deriva',
    'deriva genetica',
    [k('deriva genetica')],
    'base',
    70,
    [v('N', 5, 40)],
    ['abs(N)'],
    '1',
    '0',
    'In un’isola vivono \\({{N}}\\) individui, e la frequenza di un allele neutro sale e scende da una generazione all’altra senza alcun vantaggio. Che cosa la fa cambiare?',
    'È la deriva genetica: le fluttuazioni casuali dovute al numero finito di individui che si riproducono. È tanto più forte quanto più la popolazione è piccola.',
    choices=[
        ('la deriva genetica, più forte nelle popolazioni piccole', None),
        ('la selezione direzionale', 'L’allele è neutro, senza vantaggi da selezionare.'),
        ('la mutazione a ogni generazione', 'Le mutazioni sono troppo rare per cambiamenti così rapidi.'),
        ('l’equilibrio di Hardy-Weinberg', 'L’equilibrio vale proprio in assenza di queste fluttuazioni.'),
        ('la dominanza', 'La dominanza riguarda il fenotipo degli eterozigoti.'),
    ],
)

m(
    'pb13-efficace',
    'la popolazione efficace',
    [k('popolazione efficace')],
    'media',
    100,
    [v('a', 50, 2000, 50), v('b', 5, 100, 5), v('c', 100, 3000, 50)],
    ['max(0,a-b)'],
    '3/(1/a+1/b+1/c)',
    'risposta-3/(1/a+1/b+1/c)',
    'Una popolazione conta \\({{a}}\\), \\({{b}}\\) e \\({{c}}\\) individui in tre generazioni successive. Quanto vale la sua dimensione efficace, vicina alla media armonica?',
    'La media armonica è \\(3/(1/{{a}}+1/{{b}}+1/{{c}})\\simeq{{risposta|0}}\\), molto più vicina al valore più piccolo che alla media aritmetica, \\({{(a+b+c)/3|0}}\\): una sola generazione ridotta pesa per tutte.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('(a+b+c)/3', 'Quella è la media aritmetica.'),
        ('b', 'Il valore minimo pesa molto, senza esaurire il conto.'),
        ('1/(1/a+1/b+1/c)', 'La media armonica di tre valori ha 3 al numeratore.'),
        ('pow(a*b*c,1/3)', 'Quella è la media geometrica.'),
    ],
)

m(
    'pb13-risposta',
    'la risposta alla selezione',
    [k('risposta alla selezione'), k('ereditabilità')],
    'media',
    90,
    [v('h', 0.05, 0.90, 0.01), v('S', 1.0, 30.0, 0.5)],
    ['abs(h)'],
    'h*S',
    'risposta-h*S',
    'In un programma di selezione i genitori scelti superano di \\({{S|1}}\\ \\mathrm{cm}\\) la media della popolazione, e il carattere ha ereditabilità \\(h^2={{h|2}}\\). Di quanto ci si aspetta che la progenie superi la generazione precedente?',
    'Con \\(R=h^2S\\): \\({{h|2}}\\cdot{{S|1}}\\simeq{{risposta|2}}\\ \\mathrm{cm}\\). Il differenziale \\(S\\) è una scelta; la risposta \\(R\\) è il risultato, ridotto dalla parte non ereditabile della variazione.',
    format='\\({{valore|2}}\\ \\mathrm{cm}\\)',
    distractors=[
        ('S', 'Soltanto la parte ereditabile della differenza passa ai figli.'),
        ('S/h', 'La risposta è il prodotto, \\(R=h^2S\\).'),
        ('h*h*S', 'L’ereditabilità \\(h^2\\) è già data.'),
        ('(1-h)*S', 'Passa ai figli la parte ereditabile, \\(h^2\\).'),
    ],
)

m(
    'pb13-ereditabilita',
    'l’ereditabilità',
    [k('ereditabilità')],
    'media',
    90,
    [v('G', 0.1, 5.0, 0.1), v('E', 0.1, 5.0, 0.1)],
    ['abs(G-E)'],
    'G/(G+E)',
    'risposta-G/(G+E)',
    'Un carattere ha varianza genetica \\({{G|1}}\\) e varianza ambientale \\({{E|1}}\\), nelle stesse unità. Quanto vale la sua ereditabilità?',
    'L’ereditabilità è la frazione della varianza dovuta ai geni: \\(h^2={{G|1}}/({{G|1}}+{{E|1}})\\simeq{{risposta|2}}\\). Vale per quella popolazione e quell’ambiente: un ambiente più vario la abbassa.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('G/E', 'Al denominatore va la varianza totale.'),
        ('E/(G+E)', 'Quella è la frazione ambientale.'),
        ('G/(G+E)*2', 'L’ereditabilità è una frazione, al massimo uno.'),
        ('sqrt(G/(G+E))', 'L’ereditabilità è già \\(h^2\\).'),
    ],
)

m(
    'pb13-artificiale',
    'selezione artificiale',
    [k('selezione artificiale')],
    'alta',
    100,
    [v('g', 15, 60, 5), vs('F', [10, 50, 100, 1000])],
    ['abs(ln(F)/ln(1+g/100)-round(ln(F)/ln(1+g/100)))'],
    'ceil(ln(F)/ln(1+g/100))',
    'risposta-ceil(ln(F)/ln(1+g/100))',
    'In un esperimento di evoluzione diretta ogni ciclo di selezione aumenta l’attività di un enzima del \\({{g}}\\%\\). Quanti cicli servono per aumentarla di \\({{F}}\\) volte?',
    'Serve \\({{1+g/100|2}}^n\\ge{{F}}\\), cioè \\(n\\ge\\ln{{F}}/\\ln{{1+g/100|2}}\\simeq{{ln(F)/ln(1+g/100)|2}}\\): \\({{risposta}}\\) cicli. Miglioramenti piccoli e ripetuti producono cambiamenti grandi.',
    format='\\({{valore}}\\)',
    distractors=[
        ('ceil(F/(g))', 'I miglioramenti si moltiplicano ciclo dopo ciclo.'),
        ('floor(ln(F)/ln(1+g/100))', 'Con un ciclo in meno il traguardo non è raggiunto.'),
        ('ceil(ln(F)/(g/100))', 'Il fattore per ciclo è \\(1+g/100\\), e serve il suo logaritmo.'),
        ('ceil(log10(F)/ln(1+g/100))', 'Numeratore e denominatore vanno nella stessa base.'),
    ],
    avanzato=True,
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-13')

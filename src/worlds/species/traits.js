/** What the pigment, the form, the gravity and the climate say of a species. */
import { comma } from './names.js';

/** Leaf colour explained by the star type (after Kiang et al., 2007, on pigments under other stars). */
export const PIGMENT_TRAIT = {
    M: 'Foglie quasi nere. Una nana rossa emette soprattutto luce rossa e infrarossa e poca luce visibile: un pigmento scuro ne assorbe la parte più ampia possibile.',
    K: 'Foglie rosso-brune, colorate da pigmenti accessori simili agli antociani terrestri, che proteggono i tessuti dalla luce in eccesso.',
    G: 'Foglie verdi come sulla Terra: la luce della stella è simile a quella del Sole.',
    F: 'Foglie dorate. Sotto una stella più calda del Sole i fotoni blu sono abbondanti: un pigmento che assorbe il blu riflette il giallo.',
    A: 'Foglie verde-azzurre e lucide. La stella, molto calda, emette molto ultravioletto e la superficie riflettente protegge i tessuti.'
};

export const FORM_TRAIT = {
    ciuffo: 'Cresce dalla base delle foglie, così sopravvive al pascolo e al calpestio.',
    felce: 'Foglie a rosetta che si aprono dal centro; si riproduce con spore portate dal vento.',
    albero: 'Chioma a ombrello: le foglie stanno in un solo strato largo e catturano la luce senza farsi ombra a vicenda.',
    colonna: 'Fusto a colonna con coste: accumula acqua nei tessuti ed espone al sole poca superficie, come i cactus.',
    cuscino: 'Forma bassa e compatta: l’aria ferma fra i rametti trattiene calore e umidità.',
    calice: 'Vive vicino alle zone calde: batteri simbionti ricavano energia dai composti dello zolfo (chemiosintesi), come intorno alle sorgenti idrotermali terrestri.',
    crosta: 'Strato sottile di microrganismi e licheni che trattiene il suolo e l’acqua, come le croste biologiche dei deserti terrestri.',
    pascolatore:
        'Bruca le piante e vive in branchi: in gruppo il rischio di essere predato si divide fra molti individui.',
    esapode: 'Sei zampe: ne tiene sempre tre a terra, in un treppiede stabile, come gli insetti.',
    volatore:
        'Ali ampie. La portanza di un’ala è proporzionale alla densità dell’aria: in un’atmosfera densa come questa il volo costa meno energia.',
    medusa: 'Galleggia con una camera di gas e una vela, e si lascia spingere dal vento come la caravella portoghese terrestre.',
    arbusto:
        'Arbusto con molti fusti legnosi bassi: se un fusto secca o viene brucato, gli altri continuano a crescere.',
    canneto:
        'Canne cave e flessibili lungo le rive: le radici trattengono il fango e i fusti piegati dal vento si raddrizzano.',
    fungo: 'Il micelio, una rete di filamenti sottili nel suolo, scompone foglie e resti animali e restituisce al terreno azoto e fosforo.',
    saltatore:
        'Si sposta a balzi sulle zampe posteriori: i tendini elastici restituiscono a ogni salto parte dell’energia, come nei canguri.',
    cacciatore:
        'Quattro zampe e occhi rivolti in avanti: la visione binoculare permette di stimare la distanza della preda, come nei felini terrestri.',
    bipede: 'Corre su due zampe e tiene la coda tesa all’indietro come contrappeso, secondo lo schema dei teropodi terrestri.',
    ottopode:
        'Otto zampe sottili e un corpo piccolo: tende agguati fra le rocce della riva, come molti ragni terrestri.'
};

/** Traits of the shapes that change within a form (1.63.0): the crown of trees, the legs of crawlers. */
export const CROWN = {
    ombrello: ['albero a ombrello', FORM_TRAIT.albero],
    cono: [
        'albero a cono',
        'Chioma a cono, come quella degli abeti: la neve scivola lungo i rami e la luce radente raggiunge anche i rami bassi.'
    ],
    sfere: [
        'albero a chioma divisa',
        'Chioma divisa in ciuffi tondi su rami brevi: ogni ciuffo riceve luce da più lati.'
    ],
    salice: [
        'albero a rami pendenti',
        'Rami sottili e pendenti, come quelli del salice piangente: si piegano al vento senza spezzarsi.'
    ],
    palma: [
        'albero a palma',
        'Fusto senza rami con un ciuffo di grandi foglie in cima, come le palme: la pianta cresce da un’unica gemma all’apice.'
    ]
};

const CRAWL = {
    false: 'Corpo allungato senza zampe: avanza con onde laterali che spingono contro le irregolarità del suolo, come i serpenti.',
    true: 'Corpo lungo a segmenti con molte zampe corte, come i millepiedi: il peso si distribuisce su molti punti d’appoggio.'
};

export const formTrait = (form, plan) =>
    form === 'albero' ? CROWN[plan.crown][1] : form === 'serpentino' ? CRAWL[plan.legs] : FORM_TRAIT[form];

export function gravityTrait(form, kind, g) {
    const v = comma(g);
    if (form === 'crosta') return null;
    if (kind === 'fungus')
        return g < 0.9
            ? `Gravità di ${v} g: il gambo regge facilmente il cappello e il fungo cresce più alto.`
            : g > 1.1
              ? `Gravità di ${v} g: gambo corto e grosso, cappello basso.`
              : `Gravità di ${v} g, vicina a quella terrestre: proporzioni simili a quelle dei funghi della Terra.`;
    if (form === 'serpentino' && g > 1.1)
        return `Gravità di ${v} g: il corpo resta aderente al suolo e avanza con onde basse.`;
    if (form === 'serpentino' && g < 0.9)
        return `Gravità di ${v} g: il corpo è leggero e può sollevare la parte anteriore per guardarsi intorno.`;
    if (form === 'medusa')
        return `Gravità di ${v} g: per chi galleggia conta poco, perché anche la spinta di Archimede cresce con la gravità.`;
    if (form === 'volatore')
        return g < 0.9
            ? `Gravità di ${v} g: il peso da sostenere in volo è minore e bastano ali più strette.`
            : g > 1.1
              ? `Gravità di ${v} g: il peso da sostenere in volo è maggiore e servono ali più ampie e muscoli più forti.`
              : `Gravità di ${v} g, vicina a quella terrestre.`;
    if (form === 'cuscino' && g < 0.9)
        return `Gravità di ${v} g: i rametti crescono più lunghi e il cuscino è più alto.`;
    if (g < 0.9)
        return kind === 'plant'
            ? `Gravità di ${v} g: il fusto regge più facilmente il proprio peso e la pianta cresce più alta.`
            : `Gravità di ${v} g: corpo slanciato e zampe sottili.`;
    if (g > 1.1)
        return kind === 'plant'
            ? `Gravità di ${v} g: forma bassa e robusta, che sostiene meglio il proprio peso.`
            : `Gravità di ${v} g: zampe corte e grosse. Se un animale raddoppia le dimensioni, la massa cresce di otto volte e la sezione delle ossa solo di quattro.`;
    return `Gravità di ${v} g, vicina a quella terrestre: proporzioni simili a quelle di una forma analoga sulla Terra.`;
}

export function climateTrait(kind, g) {
    if (g.family === 'arctic')
        return 'Freddo intenso: zuccheri e proteine antigelo nei tessuti impediscono la formazione di cristalli di ghiaccio.';
    if (g.atmosphere.density < 0.3)
        return kind !== 'animal'
            ? 'Atmosfera sottile: alla bassa pressione l’acqua evapora in fretta e un rivestimento spesso la trattiene.'
            : 'Atmosfera sottile: un guscio spesso limita la perdita d’acqua.';
    return null;
}

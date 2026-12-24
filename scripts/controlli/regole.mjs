/** Le regole di leggibilità del progetto, in forma di estensione per ESLint (eslint.config.js):
 *
 * - `testata`: ogni modulo comincia con un commento che dice a che cosa serve;
 * - `righe-funzione`: una funzione resta entro un numero di righe proprie. Le funzioni con un nome scritte al suo interno
 *   si contano per conto loro, quindi una funzione che ne raccoglie molte, ciascuna breve, è accettata. */

/** Il nome di una funzione: quello suo, quello della costante o quello della proprietà che la contiene. */
function nomeDi(nodo) {
    if (nodo.id) return nodo.id.name;
    const p = nodo.parent;
    if (p.type === 'VariableDeclarator' && p.id.type === 'Identifier') return p.id.name;
    if ((p.type === 'Property' || p.type === 'MethodDefinition') && !p.computed) return p.key.name ?? p.key.value;
    return null;
}

const righeFunzione = {
    meta: {
        type: 'suggestion',
        schema: [{ type: 'integer', minimum: 1 }],
        messages: {
            lunga: '«{{nome}}» ha {{righe}} righe proprie, il massimo è {{massimo}}: dividila in parti con un nome.'
        }
    },
    create(contesto) {
        const massimo = contesto.options[0] ?? 150,
            aperte = [];
        return {
            ':function'(nodo) {
                aperte.push({ nodo, nome: nomeDi(nodo), interne: 0 });
            },
            ':function:exit'() {
                const { nodo, nome, interne } = aperte.pop(),
                    totale = nodo.loc.end.line - nodo.loc.start.line + 1,
                    righe = totale - interne;
                if (righe > massimo)
                    contesto.report({
                        node: nodo,
                        messageId: 'lunga',
                        data: { nome: nome ?? 'funzione', righe, massimo }
                    });
                const fuori = aperte.at(-1);
                if (fuori) fuori.interne += nome && totale > 3 ? totale - 1 : interne;
            }
        };
    }
};

const testata = {
    meta: {
        type: 'suggestion',
        schema: [],
        messages: { manca: 'Manca il commento iniziale: una riga che dice a che cosa serve il modulo.' }
    },
    create(contesto) {
        return {
            Program(nodo) {
                const [primo] = contesto.sourceCode.getAllComments();
                if (!primo || (nodo.body.length && primo.range[0] > nodo.body[0].range[0]))
                    contesto.report({ loc: { line: 1, column: 0 }, messageId: 'manca' });
            }
        };
    }
};

export default { rules: { 'righe-funzione': righeFunzione, testata } };

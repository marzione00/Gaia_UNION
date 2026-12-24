/** Consistency checks for generated lessons and executable models, without network access. */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { validateBundle } from '../../src/education/course-engine.js';
import { descriptor, value, defaults } from '../../src/models/curriculum.js';
export function checkCurriculum(root) {
    let checks = 0;
    const errors = [],
        verify = (name, pass) => {
            checks++;
            if (!pass) errors.push(name);
        },
        json = p => JSON.parse(readFileSync(join(root, p), 'utf8'));
    try {
        const b = json('content/curriculum/bundle.json');
        validateBundle(b);
        verify('Schema curriculum', true);
        const cat = json('content/catalogue.json'),
            idx = json('content/curriculum/index.json');
        for (const d of b.courses) {
            const m = cat.modules.find(m => m.id === d.id),
                p = 'content/curriculum/' + d.id + '.json';
            verify(d.id + ' file', existsSync(join(root, p)));
            verify(d.id + ' bundle synchronised', JSON.stringify(json(p)) === JSON.stringify(d));
            verify(d.id + ' catalogue', m?.curriculum?.path === p);
            verify(
                d.id + ' index',
                idx.courses.some(c => c.id === d.id && c.path === p)
            );
            const model = descriptor(d.id),
                actual = value(d.id, model.fixture[0], defaults(d.id));
            verify(
                d.id + ' fixture',
                Number.isFinite(actual) &&
                    Math.abs(actual - model.fixture[1]) <=
                        (model.fixture[1] === 0 ? 1e-12 : 1e-8 * Math.abs(model.fixture[1]))
            );
            for (const q of d.questions)
                verify(
                    q.id + ' feedback',
                    q.options.every(o => typeof o.feedback === 'string' && o.feedback.length > 25)
                );
        }
        verify('7 study paths', b.paths.length === 7);
        verify('No raster references', !/<img|data:image|\.(png|webp|jpe?g)\b/i.test(JSON.stringify(b)));
        verify(
            'Path index synchronised',
            JSON.stringify(b.paths) === JSON.stringify(json('content/curriculum/paths.json').paths)
        );
    } catch (e) {
        verify('Curriculum: ' + e.message, false);
    }
    return { checks, errors };
}

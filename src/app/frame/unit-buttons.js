/** The buttons that open the chapter, the course and the source of a unit. */
import { book, ui } from '../core/context.js';
import { openChapter, openCourse, openTheory, route } from '../navigation/routes.js';

export function buttonsModule(m, x, y, w) {
    // Units with a book chapter: the chapter comes first, unit and card share the second row.
    if (book?.has(m.id)) {
        ui.button('read-chapter', 'LEGGI IL CAPITOLO', x, y, w, 42, () => openChapter(m.id), { active: true });
        ui.button(
            'read-unit',
            'APRI L’UNITÀ',
            x,
            y + 51,
            (w - 8) / 2,
            42,
            () => (m.curriculum ? openCourse(m.id) : openTheory(m.id)),
            { disabled: m.status === 'planned' }
        );
        ui.button('briefing', 'SCHEDA', x + (w + 8) / 2, y + 51, (w - 8) / 2, 42, () => route('briefing'));
        return;
    }
    ui.button(
        'read-unit',
        m.curriculum ? 'APRI L’UNITÀ' : m.lesson ? 'LEGGI LA TEORIA' : 'CONSULTA LA FONTE',
        x,
        y,
        w,
        42,
        () => (m.curriculum ? openCourse(m.id) : openTheory(m.id)),
        { active: true, disabled: m.status === 'planned' }
    );
    ui.button('briefing', 'SCHEDA DELL’UNITÀ', x, y + 51, w, 42, () => route('briefing'));
}

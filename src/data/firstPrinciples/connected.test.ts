import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CHAPTERS } from '../chapters';
import { CONNECTIONS, HANDOFFS } from '../courseConnections';
import { COURSE, PHASE_GROUPS } from '../course';
import { ACTIVE_LESSONS, ORIGINAL_LESSON_COUNT } from '../curriculum';
import { FirstPrinciplesCard } from '../../components/engine/FirstPrinciplesCard';

test('Each lesson has a unique opening and a worked explanation before the formal notation', () => {
  assert.deepEqual(Object.keys(CHAPTERS).map(Number), ACTIVE_LESSONS.map(l=>l.id));
  const titles = new Set<string>();
  for (const {id} of ACTIVE_LESSONS) {
    const [title, opening, ...explanation] = CHAPTERS[id];
    assert.ok(title && opening && explanation.length && explanation.every(p=>p.trim()), String(id));
    assert.ok(!titles.has(title), title);
    titles.add(title);
    const html = renderToStaticMarkup(createElement(FirstPrinciplesCard, {
      guided:true, lessonId:id, practiceInSidebar:id>ORIGINAL_LESSON_COUNT, onSelectLesson:()=>{},
    }));
    const end = html.indexOf('</article>');
    assert.ok(end>0 && html.indexOf('katex')>end, title);
    assert.match(html, /Where does this rule come from/);
    assert.match(html, /Work through the arithmetic on paper/);
    assert.match(html, /Before coding/);
    assert.doesNotMatch(html, /katex-error|Start with the problem/);
  }
});

test('Every intervening activity and phase change has its own reason to continue', () => {
  const activities = COURSE.filter(s=>s.kind!=='lesson' && s.kind!=='intro');
  assert.deepEqual(Object.keys(CONNECTIONS).sort(), activities.map(s=>s.key).sort());
  assert.equal(new Set(Object.values(CONNECTIONS)).size, activities.length);
  assert.deepEqual(Object.keys(HANDOFFS).map(Number), PHASE_GROUPS.slice(0,-1).map(p=>p.id));
  for (const line of [...Object.values(CONNECTIONS), ...Object.values(HANDOFFS)]) assert.ok(line.trim());
});

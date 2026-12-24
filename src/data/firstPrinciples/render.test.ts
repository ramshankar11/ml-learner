import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { FirstPrinciplesCard } from '../../components/engine/FirstPrinciplesCard';
import { AdvancedPractice } from '../../components/engine/AdvancedPractice';
import { CurriculumRoadmap } from '../../components/shell/CurriculumRoadmap';
import { ACTIVE_LESSONS, ORIGINAL_LESSON_COUNT } from '../curriculum';

const noop=()=>{};

test('all lesson guides and new practice screens can render; worked answers require reveal',()=>{
  for (const l of ACTIVE_LESSONS) {
    const advanced = l.id>ORIGINAL_LESSON_COUNT;
    const markup=renderToStaticMarkup(createElement(FirstPrinciplesCard,{lessonId:l.id,onSelectLesson:noop,practiceInSidebar:advanced}));
    assert.match(markup,/Start with the problem/);
    assert.match(markup,/Calculate it by hand/);
    assert.match(markup,/Where AI uses it/);
    assert.doesNotMatch(markup,/katex-error/);
    if (advanced) {
      const lab=renderToStaticMarkup(createElement(AdvancedPractice,{lessonId:l.id,isReviewed:false,onReview:noop}));
      assert.match(lab,/Change one variable/);
      assert.match(lab,/Solve it yourself/);
      assert.match(lab,/Reveal worked answer/);
      assert.doesNotMatch(lab,/Compare your reasoning/);
      assert.doesNotMatch(lab,/Mark practice reviewed/);
    }
  }
});

test('study roadmap shows all phases and capstones with original progress retained',()=>{
  const html=renderToStaticMarkup(createElement(CurriculumRoadmap,{onOpenLesson:noop,completedLessons:[1,2,56]}));
  assert.match(html,/3\/132/);
  assert.match(html,/End-to-End Mastery/);
  assert.match(html,/Capstone: Forward Pass to Parameter Update/);
  assert.match(html,/Continue next unfinished lesson/);
});

// Install independent maps so locales using English fallbacks never mutate English.
for (const [lang, copy] of Object.entries(travelStories)) {
  const {ui, stories} = copy;
  Object.assign(translations[lang], ui, {
    prev: copy.prev,
    reset: copy.reset,
    retakeTest: copy.reset,
    backToTop: copy.home,
    backToTopButton: copy.home,
    questionProgress: copy.question + ' {current} / {total}',
    results: copy.results,
    mbtiResult: copy.types,
    tabMBTI: 'MBTI',
    typeCharacteristics: copy.types,
    strengths: copy.strengths,
    growthTips: copy.growthTips
  });
  const byType = fn => Object.fromEntries(
    Object.entries(stories).map(([code, story]) => [code, fn(story, code)])
  );
  const original = resultTranslations[lang].mbti;
  resultTranslations[lang].mbti = {
    ...original,
    typeDescriptions: byType(s => '“' + s.quote + '” ' + s.scene),
    typeGrowthTips: byType(s => s.tip),
    trademark: ui.trademark
  };
  // Indonesian already has localized names, strengths and long-form advice.
  if (lang !== 'id') {
    Object.assign(resultTranslations[lang].mbti, {
      typeNames: byType(s => s.strength),
      typeStrengths: byType(s => s.strength),
      typeCareerAdvice: byType((s, code) => code.endsWith('J') ? ui.plan : ui.prototype),
      typeRelationships: byType((s, code) => code[2] === 'T' ? ui.listen : ui.express)
    });
  }
}

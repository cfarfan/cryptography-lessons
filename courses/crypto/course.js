/* Course: Cryptography. Files in this folder:
 *   course.js          this file: settings for the engine
 *   ui.js              tab title, sidebar subtitle and course-home copy, per language
 *   roadmap.js         the 14 steps, their intros and reading lists (adapted from Practical Cryptography for Developers, MIT)
 *   lessons/stepNN.js  the lessons for step NN (English, the source; original)
 *   i18n/<lang>/       translations: roadmap.js and stepNN.js
 */
window.COURSE = {
  id: 'crypto',
  stepFiles: 14,                                  // lessons/step00.js .. step13.js
  translations: ['es', 'pt-BR', 'de', 'fr', 'it', 'nl', 'pl', 'tr', 'id', 'vi', 'el', 'uk', 'ru', 'ja'],                               // folders in i18n/; other languages fall back to English text
  color: '#b9a2f5',                               // the course's color: course home stripe, sidebar mark, its card on the hub
  stepIcons: ['shield', 'tag', 'usercheck', 'lock', 'dice', 'network', 'box', 'check', 'key', 'trend', 'edit', 'globe', 'usercheck', 'chip'],
};

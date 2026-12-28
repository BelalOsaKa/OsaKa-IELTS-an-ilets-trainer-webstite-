// Teaching content for the four skill pages. Written for this site; methods come from the study guide it is based on.
const SKILL = {L:'Listening',R:'Reading',W:'Writing',S:'Speaking'};

// Raw marks out of 40 needed for each band. Bands 5-8 are published averages; half bands are the usual approximations.
const RAW = {
  L:[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[11,4]],
  RA:[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4]],
  RG:[[40,9],[39,8.5],[37,8],[36,7.5],[34,7],[32,6.5],[30,6],[27,5.5],[23,5],[19,4.5],[15,4]]
};

// What changes at each whole band, in plain words (from the public descriptors).
const CLIMB = {
  W:{5:'Cover every part of the question and give your essay clear paragraphs. Mistakes may show, but they must not hide your meaning.',
     6:'Answer all main parts with a clear position. In Task 1, write an overview. Mix simple and complex sentences.',
     7:'Keep one clear position and develop each idea. In Task 1, make the overview obvious. Many of your sentences must have no errors at all.',
     8:'Support every idea well and choose words precisely. Most sentences are error-free, and your linking feels effortless.',
     9:'Full, deep answers in natural, exact English. Slips are extremely rare.'},
  S:{5:'Keep going, even slowly. Use basic sentences correctly and try some longer ones.',
     6:'Give long answers without being pushed. Hesitation is fine; short answers are not.',
     7:'Speak at length with little effort, use some idiomatic phrases, and produce error-free sentences often.',
     8:'Pause to think of ideas, not words. Paraphrase easily, and use stress and intonation to carry meaning.',
     9:'Speak precisely and naturally on any topic, with only the slips a native speaker makes.'}
};

const PAGES = {
L:{
  title:'Listening: hear it once, get it once',
  lead:'You hear each recording one time. High scorers win the marks before the audio starts, by reading the questions and predicting the answer.',
  time:[['Part 1',10,'Everyday conversation'],['Part 2',10,'Everyday talk'],['Part 3',10,'Study discussion'],['Part 4',10,'Lecture']],
  facts:'About 30 minutes, 40 questions, one mark each. On computer you type answers as you listen and get about 2 minutes at the end to check. The old 10-minute transfer time belonged to the paper test.',
  loopTitle:'Use the same routine in every part',
  loop:['<b>Read ahead.</b> In the quiet seconds before each part, underline the word that makes each question different.',
        '<b>Predict the type.</b> Decide what fits the gap: a name, a price, a plural noun, a verb. Say it to yourself.',
        '<b>Expect other words.</b> The speaker will paraphrase. If the question says <i>cost</i>, listen for <i>fee</i>, <i>charge</i> or a price.',
        '<b>Wait for the correction.</b> The first number or day you hear is often changed a second later. Write when the speaker settles.',
        '<b>Let go.</b> Missed one? Leave it and move to the next question. One lost answer must not become three.',
        '<b>Check form.</b> Spelling, singular or plural, and the word limit. A misspelled answer is a wrong answer.'],
  typesTitle:'How to handle each question type',
  types:[
    ['Notes, forms and tables','The most common type, and one of the two that trip people up most. Headings tell you where you are in the talk. Tables are read left to right, row by row. Copy the word you hear; do not change its form.'],
    ['Maps and plans','The other common stumbling block. Before the audio, find the starting point and three landmarks. Follow with your cursor or finger, and turn the map in your head: <i>on your left</i> means the walker\'s left.'],
    ['Multiple choice','All the options are usually mentioned. Listen for the reason two of them are wrong. Watch for <i>not</i>, <i>only</i> and <i>used to</i>.'],
    ['Matching','The questions follow the recording, but the options do not. Read the option list several times first, so you recognise the ideas in any order.'],
    ['Sentences and summaries','Check the grammar on both sides of the gap. If it needs a plural noun, a singular one is wrong even when you heard the right word.'],
    ['Short answers','Respect the limit. NO MORE THAN TWO WORDS means a third word costs you the mark. A hyphenated word counts as one.']],
  trapsTitle:'Where the marks leak away',
  traps:[['The early answer','“Let\'s say Tuesday. Oh wait, I have a class, so Thursday.” The answer is Thursday.'],
    ['Number pairs','15 and 50, 13 and 30. Listen to the stress: fif<b>TEEN</b>, <b>FIF</b>ty.'],
    ['Spelled names','Learn the English names of all 26 letters. A/E/I and G/J cause the most trouble.'],
    ['Missing the s','“Bring some gloves” is not “glove”.'],
    ['Technical words','Do not panic. A strange term in Part 4 is normally explained in the next sentence.']],
  weekTitle:'What to do each week',
  week:['Three single parts at real speed, without pausing.','One session of only maps or only note completion.','One full 30-minute test, once you are past the first two weeks.',
    'After each one, listen again to every wrong answer and write the cause in your <a href="#progress">mistake log</a>: distractor, missed synonym, or lost place.',
    'Ten minutes a day of British, Australian, New Zealand, Canadian and American voices. National radio stations are ideal.']
},
R:{
  title:'Reading: find the line, then read it closely',
  lead:'Three long passages, 40 questions, 60 minutes and no extra time. You need a map of the passage, then careful reading of the few lines that hold each answer.',
  time:[['Passage 1',20,'About 17 min'],['Passage 2',20,'About 20 min'],['Passage 3',20,'About 23 min']],
  facts:'Academic passages get harder as you go, so finish the first one a little early. General Training has several short everyday and work texts, then one long one, and needs more correct answers for the same band.',
  loopTitle:'Should you skim or not?',
  loopIntro:'Advice on this conflicts, because skimming is good for one job and terrible for another. Skim to learn where things are. Never skim to answer.',
  loop:['<b>Map (2 minutes).</b> Read the title, the first lines of each paragraph and any names or dates. Aim for about 100 words in 30 seconds. Note one word per paragraph.',
        '<b>Read one question.</b> Pick the word that will be easy to find: a name, a number, a technical term.',
        '<b>Go to the place.</b> Use your map. Most question types follow the order of the text.',
        '<b>Read slowly.</b> Read the sentence before, the sentence itself and the one after. Match meaning, not words.',
        '<b>Prove it.</b> Put your finger on the words that make the answer right. No proof means you are guessing.',
        '<b>Move on at 90 seconds.</b> Flag it, put a sensible guess, return later. There is no penalty for a wrong answer.'],
  typesTitle:'How to handle each question type',
  types:[
    ['True, False, Not Given','<b>True</b>: the text says the same thing. <b>False</b>: the text says the opposite. <b>Not Given</b>: the text does not tell you. Forget what you know about the topic. Follows the text order.'],
    ['Yes, No, Not Given','The same logic, but about the writer\'s opinions and claims. Look for attitude words such as <i>unfortunately</i>, <i>remarkably</i>, <i>so-called</i>.'],
    ['Matching headings','Read the headings first. For each paragraph, ask “what is this whole paragraph doing?” A heading that fits one detail is a trap.'],
    ['Matching information','Not in text order, so do it last. You are looking for a kind of thing: a reason, a comparison, a reaction, a method.'],
    ['Matching people or features','Find every place each name appears and mark it. The views are paraphrased, sometimes without quotation marks.'],
    ['Sentence endings','Use grammar to remove impossible endings, then prove the rest from the passage.'],
    ['Multiple choice','Answer in your own words before you look at A to D. Wrong options often use exact words from the text.'],
    ['Summary, notes, diagrams','Decide the word type for each gap first. Copy words exactly, keep to the limit, and use the title to find the right section.'],
    ['Short answers','Use only words from the passage. You do not need full sentences.']],
  trapsTitle:'Three traps to recognise',
  traps:[['The borrowed word','An option repeats a word from the text but changes the meaning. Matching words is a warning sign, not proof.'],
    ['The strong word','<i>All, only, always, never</i> in a statement often turn a true idea into a false one.'],
    ['Not Given or False?','Ask: “Could I correct this sentence using the passage?” If yes, it is False. If you cannot, it is Not Given.']],
  weekTitle:'What to do each week',
  week:['Four timed passages, 20 minutes each, always with a clock.','One full 60-minute test each week in the second half of your plan.',
    'Spend as long reviewing as you spent reading. For each wrong answer, choose a cause: read too fast, unknown word, or fooled by a paraphrase.',
    'Collect paraphrase pairs from the text and the question. They are the real vocabulary list for this paper.',
    'Read one long article a day on science, education or health for pleasure. It builds the stamina for three passages in a row.']
},
S:{
  title:'Speaking: extend every answer',
  lead:'A short answer with perfect grammar still scores low, because it gives the examiner nothing to mark. Your job is to show how much English you can use, naturally.',
  time:[['Part 1',4.5,'Questions about you'],['Part 2',3.5,'Your 2-minute talk'],['Part 3',4.5,'Discussion of ideas']],
  facts:'11 to 14 minutes with an examiner, recorded. Four things count equally: fluency and coherence, vocabulary, grammar, and pronunciation. Your accent does not lower your score if you are easy to understand.',
  weekTitle:'What to do each week',
  week:['Record four Part 1 answers and listen back. Did you give two pieces of information each time?','Two full cue cards with a timer: one minute of notes, two minutes of talk.',
    'One Part 3 discussion with a partner, a tutor or an AI voice chat. Watching videos is not enough; speaking needs output.',
    'Shadow a two-minute clip: play it quietly and speak along, copying the rhythm.','Watch one Band 9 interview and write down how the speaker extends an answer, plus two phrases you would really use.']
}};

const GRAMMAR = [
 {t:'Say it carefully',h:'Tentative language',p:'Academic writers rarely claim that something is always true. Use <i>may, might, can, tends to, appears to, is likely to</i>. Two or three in an essay is enough.',
  a:'Social media destroys concentration.',b:'Social media can weaken concentration, particularly among teenagers.'},
 {t:'Imagine the result',h:'If + past, would + verb',p:'When you propose a solution that does not exist yet, use the second conditional. Some books call it the third; the form is what matters.',
  a:'If governments make buses free, traffic will disappear.',b:'If governments made buses free, traffic would probably fall in city centres.'},
 {t:'Move the focus',h:'The passive',p:'Use it when the action matters more than who did it. It is essential for processes and maps in Task 1, and useful once or twice in an essay. Do not force it into every sentence.',
  a:'People built a new road through the farmland.',b:'A new road has been built through the farmland.'},
 {t:'Give the other side its turn',h:'Concession',p:'In an agree or disagree essay, admit one good point against you, then answer it: <i>Admittedly… Nevertheless…</i> or <i>While it is true that…</i>',
  a:'Zoos are cruel and should close.',b:'While it is true that some zoos protect rare species, the majority keep animals that are in no danger at all.'},
 {t:'Tie sentences together',h:'This + noun',p:'Begin a sentence with <i>this</i> plus a summary word (<i>this shift, this approach, this problem</i>) to carry the last idea forward. It links better than another <i>Moreover</i>.',
  a:'Rents have risen. Young people live with their parents.',b:'Rents have risen sharply. This pressure forces many young people to stay with their parents.'},
 {t:'Build a longer sentence safely',h:'…, which / …, leading to',p:'Add a result to a complete sentence: <i>which means that…, leading to…, making it…</i>. One main idea plus one result is plenty.',
  a:'Factories closed. Unemployment rose. People left.',b:'The factories closed, leading to higher unemployment and a steady loss of population.'},
 {t:'Report other people\'s views',h:'Supporters argue that…',p:'In a discussion essay, make clear whose opinion each paragraph holds: <i>supporters claim, critics point out, opponents maintain</i>.',
  a:'School uniforms are good because everyone is equal.',b:'Supporters of school uniforms argue that they hide differences in family income.'},
 {t:'Say strong things calmly',h:'No emotional words',p:'Replace <i>terrible, disgusting, wonderful</i> with measured words such as <i>unacceptable, harmful, valuable</i>. In speaking, the everyday words are fine.',
  a:'It is a terrible idea to cut art lessons.',b:'Cutting art lessons would be a short-sighted decision.'},
 {t:'Name people by role',h:'Precise nouns for people',p:'<i>People</i> is vague. Try <i>residents, commuters, taxpayers, employers, patients, policymakers, those who oppose…</i>',
  a:'People who travel to work every day are tired.',b:'Commuters arrive at work already tired.'},
 {t:'Pack the adjective',h:'Hyphenated adjectives',p:'<i>Long-term, well-paid, widely-held, ever-growing, low-income</i>. One or two add precision.',
  a:'They need homes that do not cost much and jobs that pay well.',b:'They need low-cost homes and well-paid jobs.'},
 {t:'Choose natural partners',h:'Collocation',p:'Learn words in pairs: <i>raise awareness, pose a threat, widespread concern, a viable option, tackle a problem</i>. Examiners notice wrong partners quickly.',
  a:'Pollution makes a big danger to health.',b:'Pollution poses a serious threat to health.'},
 {t:'End with balance',h:'Provided that / as long as',p:'A good conclusion restates your position in new words and may set one condition. No new ideas, two or three sentences.',
  a:'In conclusion, tourism is good.',b:'To conclude, tourism benefits small towns, provided that part of the income is reinvested locally.'}
];

const GQUIZ = [
 {q:'If cities ___ more trees, summer temperatures would fall.',o:['plant','planted','will plant'],a:1,w:'A proposal that is not real yet: if + past, would + verb.'},
 {q:'Which is best in a Task 2 essay?',o:['Remote work is brilliant.','Remote work always makes staff happier.','Remote work tends to improve job satisfaction.'],a:2,w:'“Tends to” is careful and unemotional. The others are too emotional or too absolute.'},
 {q:'Choose the natural partner: Obesity ___ a serious threat to public health.',o:['makes','poses','does'],a:1,w:'We say pose a threat.'},
 {q:'The old market ___ by a car park. (map task, 1990 to now)',o:['has been replaced','has replaced','replaced'],a:0,w:'Passive, present perfect: the change happened between then and now.'},
 {q:'Fuel prices doubled last year. ___ pushed many families towards public transport.',o:['Which','This increase','It is'],a:1,w:'“This + noun” links back clearly. “Which” cannot start a new sentence like this.'},
 {q:'___ online courses are cheaper, many students miss direct contact with teachers.',o:['Despite','Although','However'],a:1,w:'Although + subject + verb. Despite needs a noun or -ing form.'},
 {q:'Which sentence reports a view?',o:['Taxes should rise.','Critics maintain that higher taxes discourage investment.','I hate higher taxes.'],a:1,w:'“Critics maintain that” tells the reader whose opinion it is.'},
 {q:'The number of cyclists ___ since 2015.',o:['have risen','has risen','rises'],a:1,w:'“The number of” takes a singular verb.'},
 {q:'The city invested in trams, ___ less congestion.',o:['leading to','lead to','which leading to'],a:0,w:'Comma + -ing form adds a result.'},
 {q:'Which one belongs in formal writing?',o:["We can't ignore this.",'We cannot ignore this.','We gotta deal with this.'],a:1,w:'No contractions in Academic writing. In Speaking they are natural.'}
];

const MYTHS = [
 ['“IELTS is a handwritten exam.”','That was true in 2014. From mid-2026 IELTS is taken on computer, with a Writing on Paper option in some places. Practise typing.'],
 ['“The examiner stops reading after 350 words.”','Nothing in the public descriptors says so. Long essays still lose marks for repetition, errors and poor focus. Aim for 260 to 300 words.'],
 ['“Never use a personal example in Task 2.”','You may use one if it is relevant, because the question itself allows your own experience. A general example is usually easier to develop.'],
 ['“You can\'t pass Band 7 without passives.”','The descriptors ask for a variety of complex structures, not one special structure. Range and accuracy decide the score.'],
 ['“Give no opinion in a cause or solution essay.”','Follow the question. If it asks “what is the best solution?” or “to what extent”, you must give your view.'],
 ['“Learn model answers by heart.”','A fully memorised answer can be given Band 0, and memorised phrases limit your score. Learn methods and vocabulary instead.'],
 ['“You need a British accent.”','You need to be easy to understand. Clear sounds, stress and rhythm matter; accent does not.'],
 ['“Shake the examiner\'s hand and smile a lot.”','Being polite and looking at the examiner helps you relax, but only your English is marked.']
];

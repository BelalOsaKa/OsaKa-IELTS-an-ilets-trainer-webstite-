// Original practice material. People, towns and figures in the texts are invented unless they are general knowledge.
const READINGS = [
{id:'verges',title:'Letting the verges grow',mins:14,kind:'True, False, Not Given and completion',
 text:[['A','For most of the last century, a well-kept road verge was a short one. Councils cut the grass beside roads up to twelve times a year, partly so that drivers could see clearly at junctions and partly because residents expected neatness. In the town of Harlow Fen, this changed by accident. When a budget cut in 2011 reduced mowing to twice a year, the council prepared for complaints. They arrived, but so did something else: orchids that nobody had recorded in the area for forty years.'],
 ['B','Ecologist Dr Mina Talbot, who had been surveying farmland nearby, began counting species on the verges instead. Over six summers her team identified 97 kinds of flowering plant on land that had previously supported about 30. The seeds, she explains, had not blown in from elsewhere. Most had been lying in the soil, and frequent cutting had simply prevented the plants from flowering. Insects followed the flowers, although Talbot is careful to point out that beetle numbers hardly changed.'],
 ['C','The financial case turned out to be less simple than the council had hoped. Fewer cuts meant lower fuel and labour costs, but long grass cannot be left where it falls, since rotting cuttings feed the soil and encourage coarse grasses that crowd out wild flowers. The town therefore had to buy a machine that collects what it cuts. It was only in the fourth year that the scheme began to save money.'],
 ['D','Other towns have since copied the idea, with mixed results. Where residents were not told what was happening, many assumed that the council had stopped doing its job, and two towns returned to regular mowing within a year. Talbot believes the most useful tool is also the cheapest. A narrow strip mown along the edge of a wild verge, she argues, signals that the untidiness is deliberate, and people are far more willing to accept it.']],
 qs:[
 {q:'Councils traditionally cut verges only for reasons of safety.',o:['True','False','Not Given'],a:1,w:'Paragraph A gives two reasons: visibility and neatness. The word “only” makes the statement False.'},
 {q:'Harlow Fen reduced mowing in order to help wild plants.',o:['True','False','Not Given'],a:1,w:'It was “by accident”, caused by a budget cut. You can correct the statement, so it is False.'},
 {q:'Talbot\'s team found more than three times as many plant species as before.',o:['True','False','Not Given'],a:0,w:'97 compared with about 30 is more than three times.'},
 {q:'Beetles benefited more than other insects.',o:['True','False','Not Given'],a:1,w:'Insects followed the flowers, but beetle numbers “hardly changed”.'},
 {q:'The collecting machine cost more than the council had expected.',o:['True','False','Not Given'],a:2,w:'The text says they had to buy it, but never compares the price with expectations.'},
 {q:'Most of the seeds were already present in the ____. (ONE WORD)',t:['soil'],w:'“Most had been lying in the soil.”'},
 {q:'Cuttings that are left to rot encourage ____ grasses. (ONE WORD)',t:['coarse'],w:'Paragraph C: “encourage coarse grasses”.'},
 {q:'The scheme first saved money in its ____ year. (ONE WORD)',t:['fourth','4th'],w:'“It was only in the fourth year…”'},
 {q:'A mown ____ along the edge shows that the long grass is intentional. (ONE WORD)',t:['strip'],w:'“A narrow strip mown along the edge… signals that the untidiness is deliberate.” Intentional = deliberate.'},
 {q:'Which paragraph describes the reaction of people who were not informed?',o:['A','B','C','D'],a:3,w:'Paragraph D: residents “were not told what was happening”.'}]},
{id:'bored',title:'In defence of the dull moment',mins:14,kind:'Headings, the writer\'s views and multiple choice',
 text:[['A','Few states of mind have a worse reputation than boredom. We speak of it as something to be killed, and the modern phone has become an extremely efficient weapon. Yet the speed with which we now escape boredom should make us a little suspicious. A feeling that appears in every culture and at every age is unlikely to be a simple fault.'],
 ['B','Psychologists often describe boredom as a signal. Just as hunger tells us to look for food, boredom tells us that what we are doing is not worth our attention and that we should look for something better. In some experiments, volunteers who were first given a dull task, such as copying numbers, went on to produce more ideas in a creative exercise than volunteers who went straight to it.'],
 ['C','It would be a mistake, however, to turn this into advice. The same signal that sends one person to a piano sends another to a casino, and people who say they are bored most of the time also tend to report lower well-being. Boredom does not supply the better activity; it merely asks for one. Those who recommend an hour of boredom a day, as if it were a vitamin, have in my view misunderstood what the feeling is for.'],
 ['D','What seems worth defending is something more modest: the gap between noticing that we are bored and doing something about it. That gap used to be filled with staring out of windows. Nowadays it lasts about as long as it takes to unlock a screen. Nobody needs to go looking for boredom, but we might stop treating its first second as an emergency.']],
 qs:[
 {q:'Best heading for paragraph A',o:['How technology cured boredom','Why an unpopular feeling deserves a second look','Boredom in different cultures'],a:1,w:'The phone and the cultures are details. The whole paragraph asks us to reconsider boredom.'},
 {q:'Best heading for paragraph B',o:['A message that pushes us towards something else','The link between hunger and boredom','Why creative people get bored'],a:0,w:'Hunger is only a comparison. The main idea is that boredom is a signal.'},
 {q:'Best heading for paragraph C',o:['The dangers of gambling','A warning against a popular recommendation','How to use boredom every day'],a:1,w:'The writer argues against prescribing boredom. The casino is one detail.'},
 {q:'Best heading for paragraph D',o:['Protecting a brief pause','The need to seek out boredom','Better ways to use a phone'],a:0,w:'“The gap” is what the writer wants to defend.'},
 {q:'Boredom is probably a defect in the human mind.',o:['Yes','No','Not Given'],a:1,w:'The writer says it is “unlikely to be a simple fault”.'},
 {q:'People who are often bored perform worse at work.',o:['Yes','No','Not Given'],a:2,w:'The text mentions well-being, not performance at work.'},
 {q:'Setting aside time each day to be bored is misguided.',o:['Yes','No','Not Given'],a:0,w:'Those who recommend it “have in my view misunderstood” the feeling.'},
 {q:'The writer mentions hunger in order to show that boredom',o:['is unpleasant','can damage health','prompts us to search','is felt by everyone'],a:2,w:'Both feelings tell us to look for something. The comparison explains the function.'}]}
];

const LISTENINGS = [
{id:'course',title:'Booking a course',kind:'Part 1 style: form completion',note:'Write ONE WORD AND/OR A NUMBER for each answer.',
 lines:[['airy','Good morning, Riverside Workshop. How can I help?'],['buttery','Hi. I\'d like to book a place on the bicycle repair course, please.'],
 ['airy','Of course. Can I take your surname?'],['buttery','It\'s Hartley. That\'s H, A, R, T, L, E, Y.'],
 ['airy','Thank you. We run it on Tuesdays and Thursdays. Which would suit you?'],['buttery','I was going to say Tuesday, but I\'ve got a class then, so let\'s make it Thursday.'],
 ['airy','Thursday it is. It starts at half past six, though we ask people to arrive at quarter past, to collect an apron.'],['buttery','Fine. And how much is it? The website said forty-five pounds.'],
 ['airy','That was last year, I\'m afraid. It\'s fifty pounds now, but students pay thirty-eight.'],['buttery','Oh good, I am a student.'],
 ['airy','Then please bring your student card. You don\'t need tools, we have those. But do bring some gloves, because the oil gets everywhere.'],['buttery','OK. And where exactly are you?'],
 ['airy','We\'re behind the old market, on Mill Lane. Don\'t use the main door, that\'s the café. Come in through the green gate.']],
 qs:[{q:'Surname: ____',t:['hartley'],w:'Spelled once: H-A-R-T-L-E-Y.'},{q:'Day of course: ____',t:['thursday','thursdays'],w:'Tuesday was the distractor. He changed his mind.'},
 {q:'Arrive at: ____ (time)',t:['6.15','6:15','615','6.15pm','6:15pm','18:15','18.15','quarter past six','quarterpastsix'],w:'It starts at 6.30, but you should arrive at quarter past.'},
 {q:'Price for this customer: £____',t:['38','£38','thirty-eight','thirty eight'],w:'£45 was last year, £50 is the full price, and £38 is the student price.'},
 {q:'Bring a student card and some ____',t:['gloves'],w:'Plural. “Glove” would be wrong.'},{q:'Address: ____ Lane',t:['mill'],w:'“Behind the old market, on Mill Lane.”'},{q:'Enter through the green ____',t:['gate'],w:'Not the main door, which leads to the café.'}]},
{id:'map',title:'Open day map',kind:'Part 2 style: map labelling',note:'Look at the map first. Choose the correct letter, A to G, for each place.',map:1,
 lines:[['rounded','Welcome to our open day. You\'re standing at the main entrance, at the bottom of your map.'],
 ['rounded','The registration desk is very close. As you come in, it\'s the first building on your right.'],
 ['rounded','Most of you will want the lecture theatre. Walk straight up the main path, past the fountain, and keep going until the path ends. It\'s right in front of you.'],
 ['rounded','For the science labs, go up to the fountain and turn left. Follow that path to the end. The labs are on your right-hand side, just before the path stops.'],
 ['rounded','And finally, the student café has moved this year. It used to be next to registration, but you\'ll now find it just past the fountain, on the right of the main path.']],
 qs:[{q:'Registration desk',o:[...'ABCDEFG'],a:3,w:'First building on the right as you come in from the bottom: D.'},{q:'Lecture theatre',o:[...'ABCDEFG'],a:6,w:'At the top end of the main path: G.'},
 {q:'Science labs',o:[...'ABCDEFG'],a:1,w:'Turn left at the fountain. Walking left, your right-hand side is the upper side of the path: B.'},{q:'Student café',o:[...'ABCDEFG'],a:4,w:'Just past the fountain, on the right: E. “Next to registration” was the old place.'}]},
{id:'pencil',title:'A short history of the pencil',kind:'Part 4 style: lecture notes',note:'Complete the notes. Write ONE WORD ONLY for each answer.',
 lines:[['glassy','Today I\'d like to look at an object you have all used: the pencil. The story begins in the fifteen sixties, in the north of England, where a large deposit of graphite was found.'],
 ['glassy','Local people didn\'t write with it at first. Farmers used it to mark their sheep. At the time, it was believed to be a type of lead, and that mistake is the reason we still talk about pencil leads, although graphite is really a form of carbon.'],
 ['glassy','Graphite was soft and dirty to hold, so early users wrapped it in string. Only later was it placed inside wood.'],
 ['glassy','The next big step came from France in seventeen ninety-five. The country was at war and could not import English graphite, so an inventor called Conté mixed graphite powder with clay and baked it in an oven.'],
 ['glassy','This solved the supply problem, but it had a second benefit. By adding more clay, makers could produce a harder pencil, and that is the system we still use today.'],
 ['glassy','Finally, colour. You might think pencils are painted yellow so that they are easy to find. The usual explanation is different. In the eighteen nineties, one company chose yellow to suggest luxury, because the best graphite then came from Asia, and yellow was associated with China.']],
 qs:[{q:'Farmers first used graphite to mark their ____',t:['sheep'],w:'“Farmers used it to mark their sheep.”'},{q:'Graphite was wrongly believed to be a kind of ____',t:['lead'],w:'That is why we still say “pencil lead”.'},
 {q:'Before wood was used, it was wrapped in ____',t:['string'],w:'“Early users wrapped it in string. Only later was it placed inside wood.”'},{q:'1795: graphite powder was mixed with ____ and baked',t:['clay'],w:'Conté\'s method.'},
 {q:'More of this material produces a ____ pencil',t:['harder','hard'],w:'More clay, harder pencil.'},{q:'Yellow paint was chosen to suggest ____',t:['luxury'],w:'“Easy to find” was the distractor.'}]}
];

const DRILLS = {
type:{t:'Which essay is it?',s:'W',d:'Read the question and name the essay type before you plan. Choosing wrongly costs more than any grammar mistake.',qs:[
 {q:'Some people think museums should be free. Others believe visitors should pay. Discuss both views and give your opinion.',o:['Discuss both sides','Your viewpoint','Problem and solution','Cause and effect'],a:0,w:'“Discuss both views” means both sides get a paragraph, plus your opinion.'},
 {q:'Every student should spend a year doing community work. To what extent do you agree?',o:['Discuss both sides','Your viewpoint','Problem and solution','Cause and effect'],a:1,w:'“To what extent do you agree” asks for a position from the introduction onwards.'},
 {q:'Many city residents do not know their neighbours. What problems does this cause, and how could they be reduced?',o:['Discuss both sides','Your viewpoint','Problem and solution','Cause and effect'],a:2,w:'Problems, then ways to reduce them.'},
 {q:'Fewer young people are choosing to study science. Why is this happening, and what are the effects on society?',o:['Discuss both sides','Your viewpoint','Problem and solution','Cause and effect'],a:3,w:'“Why” asks for causes, then effects. No solutions are requested.'},
 {q:'Governments should spend money on railways rather than roads. How far do you share this view?',o:['Discuss both sides','Your viewpoint','Problem and solution','Cause and effect'],a:1,w:'Different words, same task: how far do you agree?'},
 {q:'More people are living alone. Is this a positive or a negative development?',o:['Discuss both sides','Your viewpoint','Problem and solution','Cause and effect'],a:1,w:'You must judge it. Decide first, then defend the decision.'}]},
part3:{t:'Opinion or ideas?',s:'S',d:'Part 3 questions come in two kinds. Opinion: weigh two sides, then judge. Ideas: give two or three points with examples.',qs:[
 {q:'Do you think children should learn to cook at school?',o:['Opinion','Ideas'],a:0,w:'“Do you think… should” asks for your judgement.'},
 {q:'How can towns encourage people to walk more?',o:['Opinion','Ideas'],a:1,w:'“How can” wants methods.'},
 {q:'Why do some people prefer to shop in small stores?',o:['Opinion','Ideas'],a:1,w:'“Why do” wants reasons.'},
 {q:'Is it better to work for a large company or a small one?',o:['Opinion','Ideas'],a:0,w:'Compare both, then choose.'},
 {q:'What qualities does a good leader need?',o:['Opinion','Ideas'],a:1,w:'List two or three and explain each.'},
 {q:'Should governments limit tourism in historic cities?',o:['Opinion','Ideas'],a:0,w:'“Should” asks for a balanced judgement.'}]},
data:{t:'Describe the data',s:'W',d:'Small mistakes with numbers cost marks in Task 1. Choose the accurate sentence.',qs:[
 {q:'Sales went from 100 to 210 units.',o:['Sales more than doubled.','Sales rose by 210.','Sales doubled to 100.'],a:0,w:'210 is a little over twice 100. The rise was 110, not 210.'},
 {q:'The ____ of students who cycle rose from 12% to 18%.',o:['number','amount','proportion'],a:2,w:'The data are percentages, so use proportion or percentage. The actual number of students is unknown.'},
 {q:'The ____ of water used fell by a third.',o:['number','amount','quantity of numbers'],a:1,w:'Water is uncountable: the amount of water.'},
 {q:'Visitors: 2010 = 50, 2015 = 48, 2020 = 51.',o:['Numbers remained fairly stable.','Numbers soared.','Numbers plunged and recovered.'],a:0,w:'Changes of 2 or 3 are too small for strong verbs.'},
 {q:'Unemployment rose from 4% to 6%.',o:['It rose by 2%.','It rose by 2 percentage points.','It rose to 2%.'],a:1,w:'The gap between two percentages is measured in percentage points.'},
 {q:'Which is an overview, not a detail?',o:['In 2010, 42% of staff drove to work.','Overall, driving became less common while cycling gained ground.','The figure for buses was 18% in 2025.'],a:1,w:'An overview states the main pattern without exact figures.'},
 {q:'A pie chart for one year only. Which verb form?',o:['Coal has produced 40%.','Coal produced 40% in 2020.','Coal is producing 40%.'],a:1,w:'A finished past year needs the past simple.'}]},
formal:{t:'Make it academic',s:'W',d:'Swap everyday words for precise ones. Use only words you fully control.',qs:[
 {q:'A <b>big</b> number of residents objected.',o:['significant','huge','massive big'],a:0,w:'“A significant number of” is neutral and formal.'},
 {q:'The plan will <b>get rid of</b> old buses.',o:['kick out','phase out','throw'],a:1,w:'To phase out means to remove gradually.'},
 {q:'Noise is <b>really bad</b> for children\'s learning.',o:['awful','detrimental to','super harmful'],a:1,w:'Detrimental to: note the preposition when you use it.'},
 {q:'Prices <b>went up a lot</b>.',o:['rose considerably','went crazy','got bigger'],a:0,w:'Verb + adverb is exact and short.'},
 {q:'The council should <b>look into</b> the problem.',o:['see about','check out','investigate'],a:2,w:'One precise verb replaces the phrasal verb.'},
 {q:'<b>Kids</b> need more exercise.',o:['Youngsters guys','Children','Little ones'],a:1,w:'“Children” is simple and correct. Formal does not mean complicated.'}]},
spell:{t:'Fix the spelling',s:'W',d:'Words IELTS candidates often misspell. Type the correct form.',qs:[
 ['goverment','government'],['enviroment','environment'],['neccessary','necessary'],['accomodation','accommodation'],['beleive','believe'],['wich','which'],['oportunity','opportunity'],['knowlege','knowledge'],['seperate','separate'],['begining','beginning'],['developement','development'],['recieve','receive']
 ].map(([b,g])=>({q:b,t:[g],w:g}))},
num:{t:'Stress and numbers',s:'L',d:'Play each number and choose what you heard. Teens are stressed at the end, tens at the start.',audio:1,qs:[
 {q:'Price',say:'fifteen pounds',o:['£15','£50'],a:0,w:'fifTEEN'},{q:'Room',say:'room three thirty',o:['313','330'],a:1,w:'THIRty'},{q:'Bus',say:'the number eighteen bus',o:['18','80'],a:0,w:'eighTEEN'},
 {q:'Date',say:'the thirty-first of May',o:['1 May','31 May','21 May'],a:1,w:'thirty-first'},{q:'Code',say:'the code is G, E, 7, 4, J',o:['JE74G','GE74J','GA74J'],a:1,w:'G sounds like “jee”, J like “jay”, E like “ee”.'},{q:'Population',say:'about sixty thousand people',o:['16,000','60,000','66,000'],a:1,w:'SIXty'}]}
};

const C3 = ['#38d6ff','#ff6a7b','#46e08d'];
const TASK1 = [
 {id:'line',t:'Line graph: town facilities',p:'The graph below shows the number of monthly visits to three public facilities in one town between 2010 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  fig:{k:'line',x:['2010','2015','2020','2025'],unit:'thousand visits a month',s:[['Library',[42,38,21,25]],['Swimming pool',[15,18,12,27]],['Museum',[8,9,6,10]]]},
  f:['The library fell overall and lost first place.','The pool grew and overtook the library by 2025.','The museum was lowest throughout and changed little.','All three dipped in 2020.']},
 {id:'bar',t:'Bar chart: travel to work',p:'The chart below shows how the employees of one company travelled to work in 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  fig:{k:'bar',x:['Car','Bus','Train','Bicycle','On foot'],unit:'% of employees',s:[['2005',[58,20,12,6,4]],['2025',[34,18,16,21,11]]]},
  f:['Driving fell sharply but stayed in first place.','Cycling grew most, to more than three times its 2005 share.','Bus use hardly changed.','In 2005 over half drove; by 2025 the pattern was far more even.']},
 {id:'pie',t:'Pie charts: water at home',p:'The charts below compare how water is used in an average home in two towns. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  fig:{k:'pie',l:['Bathing','Toilets','Laundry','Kitchen','Garden'],s:[['Westbridge',[35,27,18,12,8]],['Sandford',[22,19,12,9,38]]]},
  f:['Gardens take the largest share in Sandford but the smallest in Westbridge.','Bathing leads in Westbridge, at just over a third.','Every indoor use has a larger share in Westbridge.','Kitchen use is the most similar between the two.']},
 {id:'table',t:'Table: language courses',p:'The table below gives information about four language courses at one college in 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  fig:{k:'table',h:['Course','Students','Average age','Hours a week','Completed'],r:[['English','480','24','12','88%'],['Spanish','210','31','6','81%'],['Mandarin','95','27','8','64%'],['Arabic','60','35','4','72%']]},
  f:['English leads in students, hours and completion, and has the youngest learners.','Arabic is smallest, with the oldest learners and fewest hours.','Mandarin has the lowest completion rate despite the second-highest hours.','Do not list all 16 figures. Group and compare.']},
 {id:'process',t:'Process: olive oil',p:'The diagram below shows how olive oil is produced. Summarise the information by selecting and reporting the main features.',
  fig:{k:'process',r:['Olives picked from trees','Leaves removed, olives washed','Crushed into a paste','Paste mixed slowly for 30 minutes','Spun to separate oil, water and solids','Oil stored in steel tanks','Bottled in dark glass']},
  f:['Say how many stages there are, and where the process begins and ends.','Group it: preparation, extraction, storage.','Use the present passive: is crushed, is then mixed.','Link with sequence words, but vary them.']},
 {id:'map',t:'Maps: a harbour village',p:'The maps below show a harbour village in 1990 and today. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  fig:{k:'map'},
  f:['Overall: from a fishing village to a tourist and residential place.','The fish market became restaurants; the farmland became houses.','A car park and a hotel were added; the road was extended east.','The church and the harbour wall are unchanged.']}
];
const LETTERS = [
 {id:'g1',t:'Letter: a delayed parcel (formal)',p:'You ordered a gift online for a family event, but it arrived after the event. Write a letter to the company. In your letter: give details of the order; explain why the delay caused a problem; say what you would like the company to do.'},
 {id:'g2',t:'Letter: borrowing a flat (informal)',p:'An English-speaking friend lent you their flat for a week. Write a letter to your friend. In your letter: thank your friend; describe something you enjoyed about the area; explain a small thing that broke and what you did about it.'},
 {id:'g3',t:'Letter: changing your hours (semi-formal)',p:'You want to change your working hours for three months. Write a letter to your manager. In your letter: explain the change you want; give the reason; suggest how your work can be covered.'}
];
const TASK2 = [
 ['disc','Some people think university lectures should be given entirely online. Others believe students need to attend in person. Discuss both views and give your own opinion.'],
 ['view','All workers should be allowed to choose their own working hours. To what extent do you agree or disagree?'],
 ['prob','In many cities, older people have little contact with others. What problems does this cause, and what could be done to solve them?'],
 ['cause','People are keeping their clothes for a shorter time than in the past. What are the causes of this, and what effects does it have?'],
 ['disc','Some believe that famous old buildings should be protected at any cost. Others say the land should be used for modern homes. Discuss both views and give your own opinion.'],
 ['view','Primary schools should not give children any homework. How far do you agree with this statement?'],
 ['view','Many people now get their news only from social media. Is this a positive or a negative development?'],
 ['prob','Many farmers\' children do not want to become farmers. What problems might this create for a country, and how could farming be made more attractive?'],
 ['cause','In some countries, fewer people are reading books for pleasure. Why is this happening, and how does it affect society?'],
 ['disc','Some people feel that prison is the best response to crime. Others think there are better alternatives. Discuss both views and give your own opinion.'],
 ['view','Governments should spend more on preventing illness than on treating it. To what extent do you agree or disagree?'],
 ['prob','Traffic around schools is getting worse. What problems does this cause, and what measures could reduce it?']
].map(([k,p],i)=>({id:'e'+i,k,t:p.split('. ')[0].slice(0,70),p:p+' Give reasons for your answer and include any relevant examples from your own knowledge or experience.'}));
const PLAN2 = {
 disc:['Discuss both sides',['Introduce the debate and hint at your position','Side one: whose view, two reasons, an example','Side two: whose view, two reasons, an example','Conclusion: your opinion and why it is stronger']],
 view:['Your viewpoint',['Introduce the topic and state your position','Your strongest reason, explained, with an example','Your second reason, explained, with an example','One fair point against you, and your answer to it','Conclusion: your position in new words']],
 prob:['Problem and solution',['Introduce the situation','Two problems, each with its result','Two solutions, matched to those problems, with who should act','Conclusion: the most important problem and best step']],
 cause:['Cause and effect',['Introduce the trend','Two causes, explained','Two effects, on individuals and on society','Conclusion: sum up in new words, with no solutions unless asked']]
};

const S1 = [['Your home town',['What do you like most about your home town?','Has it changed much since you were a child?','Is it a good place for young people?','What do visitors usually do there?']],
 ['Work or study',['Do you work or are you a student?','Why did you choose that subject or job?','What do you find most difficult about it?','What would you like to do in the future?']],
 ['Food',['What kind of food is popular where you live?','Do you prefer eating at home or outside?','Is there a dish you ate a lot as a child?','Would you like to learn to cook something new?']],
 ['Free time',['What do you usually do at weekends?','Do you prefer spending free time alone or with others?','Is there a hobby you have stopped doing?','How do people relax in your country?']],
 ['Weather',['What is the weather like in your country?','Which season do you like most?','Does the weather affect your mood?','Would you like to live somewhere colder?']],
 ['Phones and messages',['How often do you use your phone?','Do you prefer calling or texting?','How do you keep in touch with old friends?','Could you live without a phone for a week?']]];
const CARDS = [
 ['Describe a journey that did not go as planned',['when and where it was','who was with you','what went wrong'],'how you felt at the end of it',[['i','How has long-distance travel changed in recent years?'],['o','Do you think people travel too much today?'],['i','What makes public transport attractive to passengers?'],['o','Is it better to travel alone or in a group?']]],
 ['Describe a person who taught you something useful',['who the person is','what they taught you','how they taught it'],'why it has been useful to you',[['i','What qualities does a good teacher need?'],['o','Should practical skills be taught at school?'],['i','How do adults learn differently from children?'],['o','Can technology replace teachers?']]],
 ['Describe something you bought that disappointed you',['what it was','where you bought it','why you were not satisfied'],'what you did about it',[['i','How do companies persuade people to buy things?'],['o','Do you think online reviews can be trusted?'],['i','Why do people buy things they do not need?'],['o','Should advertising to children be banned?']]],
 ['Describe a quiet place you like to go to',['where it is','how often you go','what you do there'],'why you find it relaxing',[['i','Why are modern cities so noisy?'],['o','Do people need more quiet in their lives?'],['i','How can cities create calmer spaces?'],['o','Is life in the countryside healthier?']]],
 ['Describe a time you worked in a team',['what the team had to do','who was in it','what your role was'],'whether the team was successful, and why',[['i','What makes a team work well?'],['o','Is teamwork more important than individual talent?'],['i','How can schools teach cooperation?'],['o','Should team members always be paid the same?']]],
 ['Describe a celebration you remember well',['what was celebrated','who was there','what happened'],'why you remember it so clearly',[['i','Why do people celebrate traditional festivals?'],['o','Have festivals become too commercial?'],['i','How are weddings changing in your country?'],['o','Is it important to keep old traditions alive?']]],
 ['Describe a skill you would like to learn',['what it is','how you would learn it','how long it might take'],'why you want to learn it',[['i','Which skills will be important in the future?'],['o','Is it harder to learn new skills when you are older?'],['i','What stops people from learning new things?'],['o','Should employers pay for training?']]],
 ['Describe a building you find interesting',['where it is','what it looks like','what it is used for'],'why it interests you',[['i','Why do people visit historic buildings?'],['o','Should old buildings be replaced with modern ones?'],['i','What should architects think about when designing homes?'],['o','Are tall buildings good for cities?']]]
];

const MODEL1 = [
 ['The line graph compares monthly visits to a library, a swimming pool and a museum in one town between 2010 and 2025.','<b>Introduction.</b> The question in new words: “compares”, and the three facilities named.'],
 ['Overall, the library lost a large share of its visitors, whereas the pool became considerably busier and overtook it by the end of the period. The museum attracted the fewest people throughout.','<b>Overview.</b> The two biggest patterns and one constant. No figures. Without this paragraph, Band 7 is out of reach.'],
 ['In 2010, the library received around 42,000 visits a month, almost three times as many as the pool. This figure slipped to 38,000 in 2015 and then fell sharply to 21,000 in 2020. Despite a partial recovery, it stood at only 25,000 in 2025, well below its starting point.','<b>Detail 1.</b> Selected figures, a comparison (“almost three times as many”), and verbs that match the size of each change.'],
 ['The pool followed a different pattern. Its monthly visits rose from 15,000 to 18,000 in the first five years, dipped to 12,000 in 2020, and then more than doubled to reach 27,000. The museum changed far less: visits remained between 6,000 and 10,000, with the highest figure recorded in the final year.','<b>Detail 2.</b> A contrast opens the paragraph. The museum is covered in one sentence, because it changed least.']
];
const MODEL2 = [
 ['Since recorded lessons became common, universities have had to ask how much teaching still needs a lecture hall. While a fully online model has clear practical advantages, I believe that regular attendance remains valuable, particularly for new students.','<b>Introduction.</b> Background, then a clear position. The reader knows where this is going.'],
 ['Those who favour online delivery point mainly to access. A recorded lecture can be watched by someone who works during the day or who cannot afford to live near the campus, and this widens the range of people who are able to study at all. It can also be paused and replayed, which is especially useful for students learning in a second language. In addition, if large lectures were moved online, the empty halls could be used for laboratories or small tutorials, where space is often limited.','<b>Side one.</b> “Those who favour” shows whose view it is. Three developed points and a second conditional: “if… were moved… could be used”.'],
 ['Supporters of attendance, however, argue that a lecture is more than a transfer of information. A fixed timetable gives structure to students who have only recently left school, many of whom find it difficult to organise their own week. Attending in person also makes it easier to ask a quick question or compare notes with a classmate, and these small exchanges often reveal misunderstandings long before an examination does. Without them, weaker students may fall behind unnoticed.','<b>Side two.</b> “These small exchanges” ties the sentences together. “May fall behind” is careful, not absolute.'],
 ['In my view, the second argument is stronger in the early stages of a degree, while the first becomes more convincing later. A first-year student tends to need routine and contact, whereas a final-year student writing a dissertation may gain more from flexibility. A sensible compromise would be to record every lecture but expect new students to attend.','<b>Your judgement.</b> It weighs the two sides instead of repeating them.'],
 ['To conclude, online lectures widen access and should be available to everyone, provided that they support face-to-face teaching in the first years of study rather than replace it.','<b>Conclusion.</b> One balanced sentence with a condition. No new ideas.']
];

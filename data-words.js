// term | meaning | example. Definitions and examples written for this site.
const TOPICS = [
['Work and careers',`productivity|how much useful work is done in a given time|Short breaks can actually raise productivity.
work-life balance|enough time for both your job and your own life|Flexible hours give parents a better work-life balance.
incentive|something that encourages people to act|A small bonus is a strong incentive to finish early.
job satisfaction|the pleasure you get from the work itself|Nurses often report high job satisfaction despite modest pay.
career progression|moving up to better positions over time|I left because there was no career progression.
redundancy|losing a job because the company no longer needs it|The merger led to two hundred redundancies.
to outsource|to pay another company to do part of your work|Many firms outsource their customer service.
workforce|all the people who work in a company or country|An ageing workforce needs different training.
appraisal|a formal review of how well someone is working|My manager praised my planning in my last appraisal.
transferable skills|abilities you can use in many different jobs|Volunteering teaches transferable skills such as teamwork.`],
['Education',`curriculum|all the subjects taught in a school|Cooking has almost vanished from the curriculum.
syllabus|the list of topics in one course|The exam covered nothing outside the syllabus.
rote learning|learning by repeating until you remember|Rote learning helps with spelling, but not with argument.
continuous assessment|marking work during the course, not only in a final exam|Continuous assessment suits students who panic in exams.
higher education|study at university level|Fees put some families off higher education.
distance learning|studying from home, usually online|She finished her degree through distance learning.
vocational|connected with the skills for a particular job|Vocational courses lead directly to work in many trades.
literacy|the ability to read and write|Local libraries play a part in raising literacy.
to assimilate|to take in and understand new information|It takes time to assimilate a new alphabet.
critical thinking|judging ideas carefully before accepting them|Debates are a good way to teach critical thinking.`],
['Children and families',`upbringing|the way a child is raised|A strict upbringing does not suit every child.
role model|a person others admire and copy|My older cousin was my role model at school.
peer pressure|the influence of friends to behave like them|Peer pressure is strongest in the early teenage years.
breadwinner|the person who earns most of a family's money|In many homes both partners are breadwinners.
nuclear family|parents and children living together|City flats are designed for the nuclear family.
extended family|grandparents, aunts, uncles and cousins too|We spend holidays with our extended family.
to bond|to form a close relationship|Cooking together helped us bond as a family.
childcare|looking after children while parents work|Affordable childcare allows more parents to work.
discipline|training people to follow rules|Good discipline does not have to mean punishment.
sibling|a brother or sister|Children with siblings learn to share early.`],
['Environment and energy',`emissions|gases sent into the air|Electric buses cut emissions in crowded streets.
renewable|from a source that does not run out|Egypt has excellent conditions for renewable energy.
fossil fuels|coal, oil and gas|Most countries still depend on fossil fuels.
deforestation|cutting down large areas of forest|Deforestation leaves the soil open to heavy rain.
habitat loss|the disappearance of places where animals live|Habitat loss is a greater danger to birds than hunting.
extinction|the end of a whole species|Several river fish are close to extinction.
drought|a long period with too little rain|Farmers lost half the harvest in the drought.
contamination|making something dirty or dangerous|Tests found no contamination in the water supply.
sustainable|able to continue without causing damage|Sustainable fishing means leaving enough for next year.
landfill|a place where waste is buried|Food waste should not end up in landfill.`],
['Culture and traditions',`heritage|buildings, customs and values passed down over time|Old markets are part of our heritage.
folklore|traditional stories and beliefs|Every village has its own folklore about the river.
ritual|a set of actions done in a fixed, meaningful way|Making tea for guests is almost a ritual at home.
handicraft|something made skilfully by hand|Tourists look for genuine local handicrafts.
to preserve|to keep something safe from change or loss|Recording older speakers helps preserve a dialect.
to hand down|to pass to the next generation|The recipe was handed down by my grandmother.
cultural identity|the feeling of belonging to a culture|Language is central to cultural identity.
custom|something people in a group usually do|It is a custom to bring sweets when you visit.
contemporary|belonging to the present time|The gallery mixes ancient and contemporary art.
to evoke|to bring a memory or feeling to mind|That song evokes summer evenings by the sea.`],
['Health and sport',`sedentary|involving too much sitting|Office work encourages a sedentary lifestyle.
obesity|being dangerously overweight|Childhood obesity has risen along with screen time.
well-being|being healthy and content|Green spaces improve the well-being of residents.
nutrition|the food you need to be healthy|Basic nutrition should be taught in primary school.
to prevent|to stop something before it happens|Vaccination prevents diseases that once killed thousands.
life expectancy|how long people live on average|Clean water raised life expectancy dramatically.
addiction|being unable to stop a harmful habit|Gaming becomes a problem when it turns into an addiction.
to raise awareness|to help more people know about something|The campaign raised awareness of heart disease.
sponsorship|money a company gives in return for publicity|Women's teams still attract less sponsorship.
remedy|a cure or a solution|Exercise is a cheap remedy for poor sleep.`],
['Global challenges',`unemployment|the state of having no job|Youth unemployment remains high in rural areas.
poverty|the condition of being very poor|Free school meals reduce the effects of poverty.
inequality|unfair differences between people|Income inequality can weaken trust in society.
demographic|connected with the make-up of a population|A demographic shift is changing how cities plan housing.
to migrate|to move to another region or country|Many young people migrate for better-paid work.
brain drain|skilled people leaving a country|Higher salaries at home would slow the brain drain.
famine|a serious lack of food in a region|Better roads help aid arrive before famine spreads.
instability|a situation that may change suddenly for the worse|Investors avoid countries with political instability.
social mobility|the chance to move to a better position in society|Good state schools improve social mobility.
livelihood|the way you earn money to live|Rising seas threaten the livelihood of fishermen.`],
['Cities and transport',`infrastructure|roads, power, water and other basic systems|New suburbs often lack infrastructure.
congestion|too much traffic|Congestion costs the city thousands of hours a day.
urban sprawl|cities spreading over nearby land|Urban sprawl has swallowed farmland around the capital.
commuter|a person who travels to work regularly|Commuters fill the first train every morning.
suburb|a residential area outside the centre|Families move to the suburbs for more space.
amenities|useful places such as parks, shops and libraries|The new district has homes but few amenities.
overcrowding|too many people in one place|A second metro line would ease overcrowding.
pedestrian|a person who is walking|The old street is now for pedestrians only.
affordable housing|homes people on normal incomes can pay for|Teachers are leaving because of a lack of affordable housing.
to invest in|to spend money now for a later benefit|Cities that invest in cycling see healthier residents.`],
['Countryside and farming',`rural|connected with the countryside|Rural schools are often small and friendly.
agriculture|farming crops and animals|Agriculture uses most of the country's fresh water.
irrigation|bringing water to crops|Drip irrigation wastes far less water.
crop rotation|growing different crops in turn to protect the soil|Crop rotation keeps the land fertile.
livestock|farm animals|Livestock need shade in extreme heat.
fertile|good for growing plants|The Nile Delta has some of the world's most fertile land.
self-sufficient|producing everything you need yourself|The village is nearly self-sufficient in vegetables.
depopulation|a fall in the number of people living somewhere|Depopulation forced the only shop to close.
abundance|a very large quantity|There is an abundance of fruit in early summer.
scarcity|a lack of something needed|Water scarcity will shape farming in the future.`],
['Government and law',`legislation|laws, or the process of making them|New legislation limits advertising to children.
to enforce|to make people obey a rule|A speed limit is useless if nobody enforces it.
deterrent|something that discourages an action|Cameras act as a deterrent to theft.
offender|a person who breaks the law|Young offenders benefit from training more than prison.
rehabilitation|helping someone return to normal life|Rehabilitation costs less than repeated prison terms.
law-abiding|obeying the law|Most drivers are law-abiding citizens.
corruption|dishonest use of power for personal gain|Open records make corruption harder to hide.
subsidy|public money that lowers a price|A subsidy keeps bread affordable.
initiative|a new plan to solve a problem|The council launched an initiative to clean the beaches.
taxpayer|a person who pays money to the state|Taxpayers want to know how their money is spent.`]
].map(([t,s])=>({t,w:s.split('\n').map(l=>{const [a,b,c]=l.split('|');return {a,b,c}})}));

const DATA_LANG = [
 ['Going up','rise, increase, climb, grow, soar (fast), more than double'],
 ['Going down','fall, decline, drop, decrease, plunge (fast), halve'],
 ['No clear change','remain stable, stay at, level off, fluctuate (go up and down)'],
 ['How much','slightly, steadily, gradually, considerably, sharply, dramatically'],
 ['About a number','roughly, approximately, just over, just under, nearly, well above'],
 ['Comparing','twice as many as, by far the highest, whereas, compared with, followed by'],
 ['Processes','is collected, is then heated, once this is complete, after which, finally'],
 ['Maps','has been replaced by, was demolished, was extended, to the north of, opposite']
];
const SPOKEN = [
 ['Starting an answer','That\'s an interesting one… / I\'d say… / To be honest,…'],
 ['Buying a second','Let me think for a moment. / I\'ve never really thought about that before.'],
 ['Giving a reason','The main reason is that… / That\'s partly because…'],
 ['Adding a side','Then again,… / On the other hand,… / It depends on…'],
 ['Fixing a slip','Sorry, I meant to say… / What I mean is…'],
 ['Asking for help','Sorry, could you repeat the question? / What does … mean, please?'],
 ['Natural idioms','once in a while, get the hang of it, a blessing in disguise, keep in touch, broaden your horizons'],
 ['Closing','So all in all,… / That\'s why it has stayed with me.']
];

// English MBTI type-to-type content for en/mbti/{type}/ pages: "Similar
// types" comparisons and "Good matches". Mirrors the Japanese content in
// scripts/content/ja/type-relations.mjs. {{XXXX}} → link "ENFJ (The Protagonist)".

export const EN_TYPE_NAMES = {
  INTJ: 'The Architect', INTP: 'The Logician', ENTJ: 'The Commander', ENTP: 'The Debater',
  INFJ: 'The Advocate', INFP: 'The Mediator', ENFJ: 'The Protagonist', ENFP: 'The Campaigner',
  ISTJ: 'The Logistician', ISFJ: 'The Defender', ESTJ: 'The Executive', ESFJ: 'The Consul',
  ISTP: 'The Virtuoso', ISFP: 'The Adventurer', ESTP: 'The Entrepreneur', ESFP: 'The Entertainer',
};

export const EN_COMPARISONS = {
  INTJ: [
    ['ENTJ', 'Both think in long-term strategies. INTJs refine a plan alone until it is precise, while {{ENTJ}} moves people and organizations to push the plan forward. INTJs care most about getting the design right; ENTJs care most about speed of execution.'],
    ['INTP', 'Both are logical and independent. INTJs like to reach a conclusion and turn it into an action plan, while {{INTP}} prefers to keep questions open and enjoys hunting for gaps and alternative explanations.'],
    ['INFJ', 'Both read the future intuitively, but INTJs judge by systems and efficiency, while {{INFJ}} judges by people and values. Facing the same plan, an INTJ asks "will it work?" and an INFJ asks "who will it help?"'],
  ],
  INTP: [
    ['ENTP', 'Both love taking ideas apart. INTPs build and test theories quietly in their heads, while {{ENTP}} develops ideas out loud in debate. INTPs go deep; ENTPs go wide.'],
    ['INTJ', 'Both are analytical, but INTPs like to keep thinking with options open, while {{INTJ}} decides early and moves to a plan. Their feel for deadlines and procedures is the clearest difference.'],
    ['INFP', 'Both are introspective and value their own thinking. INTPs ask "is it consistent?" while {{INFP}} asks "does it fit my values?" INTPs look for principles; INFPs look for meaning.'],
  ],
  ENTJ: [
    ['INTJ', 'Both are strategic and goal-driven. ENTJs gather people, decide, and adjust on the move, while {{INTJ}} perfects the plan alone before acting, so they balance speed and preparation differently.'],
    ['ENTP', 'Both are outgoing thinkers who are strong in debate. ENTJs want to turn discussion into decisions and action items, while {{ENTP}} enjoys generating new possibilities more than closing them.'],
    ['ENFJ', 'Both are natural leaders. ENTJs lead by results and efficiency, while {{ENFJ}} leads by people\'s feelings and growth. Same role, different definition of success.'],
  ],
  ENTP: [
    ['INTP', 'Both love ideas and logic. ENTPs think while talking and sharpen ideas by watching reactions, while {{INTP}} tests ideas alone before sharing, so their pace and setting for thinking differ.'],
    ['ENTJ', 'ENTPs get excited by widening the options, while {{ENTJ}} shines at narrowing them down and executing. In meetings, the ENTP pitches and the ENTJ closes.'],
    ['ENFP', 'Both are curious idea machines. ENTPs are drawn to the fun of argument and logic, while {{ENFP}} is drawn to people and possibilities. ENTPs ask "why?"; ENFPs ask "with whom?"'],
  ],
  INFJ: [
    ['ENFJ', 'Both understand people deeply. INFJs do their best work in close, one-on-one connections, while {{ENFJ}} gains energy from standing in front of a group and encouraging everyone.'],
    ['INFP', 'Both are introverted idealists. INFJs plan around what is best for the people and world around them, while {{INFP}} follows their inner values and finds their path flexibly.'],
    ['INTJ', 'Both are future-focused, but INFJs weigh harmony and feelings, while {{INTJ}} weighs the logic of the system. Looking at the same problem, the INFJ notices who is struggling and the INTJ notices what is inefficient.'],
  ],
  INFP: [
    ['ENFP', 'Both cherish ideals and possibilities. INFPs nurture what they feel inside, while {{ENFP}} expands outward through new people and experiences.'],
    ['INFJ', 'Both are gentle idealists, but INFPs move flexibly around "what truly matters to me," while {{INFJ}} plans toward "a better future for everyone."'],
    ['INTP', 'Both value time alone and reflection. INFPs decide from values and emotions, while {{INTP}} decides from logic and consistency. When a friend has a problem, the INFP empathizes and the INTP analyzes the cause.'],
  ],
  ENFJ: [
    ['INFJ', 'Both care about others\' growth. ENFJs energize and organize larger groups, while {{INFJ}} supports people through deep one-on-one conversations. Whether people recharge or drain them is the big difference.'],
    ['ENFP', 'Both are people-lovers who light up a room. ENFJs rally everyone toward a goal and organize the steps, while {{ENFP}} enjoys spreading new ideas and connections and prefers going with the flow.'],
    ['ENTJ', 'Both often end up leading. ENFJs move a team by caring for feelings and growth, while {{ENTJ}} moves an organization by results and efficiency.'],
  ],
  ENFP: [
    ['INFP', 'Both value ideals and possibilities. ENFPs grow their feelings through people and new experiences, while {{INFP}} deepens them quietly on their own.'],
    ['ENFJ', 'Both are warm and energizing. ENFPs follow inspiration and go with the flow, while {{ENFJ}} sets a goal and organizes everyone to reach it.'],
    ['ENTP', 'Both overflow with curiosity and ideas. ENFPs get excited about people and potential, while {{ENTP}} gets excited about debates and clever logic. Pitching the same project, the ENFP talks about who it helps and the ENTP about what is new.'],
  ],
  ISTJ: [
    ['ESTJ', 'Both are responsible and value rules and procedures. ISTJs carry out their own part quietly and precisely, while {{ESTJ}} directs others and keeps the whole team on schedule.'],
    ['ISTP', 'Both are calm realists. ISTJs feel secure following proven steps and plans, while {{ISTP}} prefers improvising and adapting to the situation in front of them.'],
    ['ISFJ', 'Both are dependable and hard-working. ISTJs decide by facts and logic, while {{ISFJ}} considers people\'s feelings and relationships.'],
  ],
  ISFJ: [
    ['ESFJ', 'Both find joy in supporting others. ISFJs help the people close to them quietly behind the scenes, while {{ESFJ}} connects many people by setting the mood and reaching out.'],
    ['ISFP', 'Both are kind and gentle. ISFJs give security by keeping promises and roles, while {{ISFP}} stays true to their own feelings in the moment.'],
    ['ISTJ', 'Both are loyal and responsible. ISFJs act with people\'s feelings in mind, while {{ISTJ}} puts facts and procedure first. On the same task, the ISFJ asks who it helps and the ISTJ asks whether it is done right.'],
  ],
  ESTJ: [
    ['ISTJ', 'Both value rules and responsibility. ESTJs pull others in, set the plan and drive the team, while {{ISTJ}} quietly and precisely holds their own post.'],
    ['ESTP', 'Both are active and practical. ESTJs advance things by plans and rules, while {{ESTP}} reads the situation, decides fast and adapts.'],
    ['ESFJ', 'Both tend to become organizers. ESTJs focus on efficiency and results, while {{ESFJ}} focuses on everyone\'s feelings and comfort.'],
  ],
  ESFJ: [
    ['ISFJ', 'Both are caring supporters. ESFJs connect a wide circle by reaching out, while {{ISFJ}} supports a few close people quietly.'],
    ['ESFP', 'Both love being with people and brighten the room. ESFJs prepare and look after everyone, while {{ESFP}} throws themselves into the moment and lifts the energy.'],
    ['ESTJ', 'Both like taking care of things and organizing. ESFJs prioritize harmony and feelings, while {{ESTJ}} prioritizes efficiency and rules.'],
  ],
  ISTP: [
    ['ESTP', 'Both are hands-on and learn by doing. ISTPs prefer to understand and fix how things work quietly on their own, while {{ESTP}} jumps into challenges with other people.'],
    ['ISTJ', 'Both are cool-headed realists. ISTPs improvise and tinker in the moment, while {{ISTJ}} excels by following established procedures and plans.'],
    ['ISFP', 'Both are introverted and live in the present. ISTPs are drawn to how tools and systems work, while {{ISFP}} is drawn to color, sound and feelings.'],
  ],
  ISFP: [
    ['ESFP', 'Both are sensitive and enjoy the moment. ISFPs express themselves quietly at their own pace, while {{ESFP}} expresses themselves in front of others and lifts the room.'],
    ['ISFJ', 'Both are gentle and modest. ISFPs follow their own feelings and taste, while {{ISFJ}} keeps promises and roles to make others feel secure.'],
    ['ISTP', 'Both are independent and value freedom. ISFPs care about beauty and feelings, while {{ISTP}} cares about mechanisms and efficiency.'],
  ],
  ESTP: [
    ['ISTP', 'Both are practical doers. ESTPs take on challenges energetically with people around, while {{ISTP}} figures things out quietly on their own.'],
    ['ESTJ', 'Both are realistic and decisive. ESTPs adapt on the spot to the situation, while {{ESTJ}} moves steadily by plans and rules.'],
    ['ESFP', 'Both are fun-loving people of action. ESTPs get excited by competition and read situations logically, while {{ESFP}} puts connection and enjoyment first.'],
  ],
  ESFP: [
    ['ISFP', 'Both are sensitive and enjoy the present. ESFPs express themselves brightly in front of others, while {{ISFP}} expresses themselves quietly at their own pace.'],
    ['ESFJ', 'Both love being around people. ESFPs throw themselves into the fun of the moment, while {{ESFJ}} sets the stage through preparation and care.'],
    ['ESTP', 'Both are energetic and love a good time. ESFPs put connection and fun first, while {{ESTP}} gets excited by challenges and reading the situation.'],
  ],
};

export const EN_MATCHES = {
  INTJ: [['ENFP', 'ENFP creativity and people skills add range to INTJ planning, widening both partners\' views.'], ['ENTP', 'Two minds that enjoy debate: the ENTP widens the options and the INTJ sets the direction.']],
  INTP: [['ENTJ', 'The ENTJ turns INTP analysis into action, so ideas actually take shape.'], ['ESTJ', 'An organized ESTJ helps turn INTP ideas into concrete steps.']],
  ENTJ: [['INFP', 'ENTJ drive and INFP depth of values complement each other and give goals a sense of meaning.'], ['INTP', 'The ENTJ sets the direction and the INTP sharpens the logic; each respects how the other thinks.']],
  ENTP: [['INFJ', 'The INFJ takes ENTP ideas seriously and steers them toward something meaningful.'], ['INTJ', 'The ENTP generates ideas and the INTJ builds them into strategy — endless good conversation.']],
  INFJ: [['ENFP', 'INFJ insight and ENFP energy balance each other; they can talk about ideals for hours.'], ['ENTP', 'ENTP fresh perspectives stimulate and stretch INFJ thinking.']],
  INFP: [['ENFJ', 'ENFJ warmth and encouragement help INFP ideals turn into action.'], ['ENTJ', 'ENTJ decisiveness and INFP depth of values fill in each other\'s gaps.']],
  ENFJ: [['INFP', 'ENFJ care and INFP sensitivity resonate, making deep trust easier.'], ['ISFP', 'ISFP calm relaxes the ENFJ, and ENFJ encouragement builds ISFP confidence.']],
  ENFP: [['INFJ', 'ENFP brightness and INFJ understanding balance each other; dreams are easy to share.'], ['INTJ', 'The INTJ turns ENFP ideas into realistic plans.']],
  ISTJ: [['ESFP', 'ISTJ stability and ESFP flexibility widen each other\'s world.'], ['ESTP', 'ESTP energy brings new experiences to the careful ISTJ.']],
  ISFJ: [['ESFP', 'The ESFP adds fun to ISFJ days, and ISFJ care supports the ESFP.'], ['ESTP', 'ESTP action and ISFJ attention to detail make a balanced pair.']],
  ESTJ: [['ISTP', 'The planner and the improviser cover each other\'s blind spots.'], ['ISFP', 'ISFP gentleness gives a busy ESTJ room to breathe.']],
  ESFJ: [['ISFP', 'ESFJ thoughtfulness and ISFP calm create an easygoing relationship.'], ['ISTP', 'ISTP composure is a healthy brake for an ESFJ who gives too much.']],
  ISTP: [['ESFJ', 'ESFJ warmth helps the ISTP widen their social world.'], ['ESTJ', 'Two realists who get to the point: ESTJ organization meets ISTP ingenuity.']],
  ISFP: [['ENFJ', 'ENFJ encouragement helps ISFPs share their talents and feelings.'], ['ESFJ', 'ESFJ care gives the ISFP a place where they feel safe.']],
  ESTP: [['ISFJ', 'ISFJ support gives the action-oriented ESTP solid ground.'], ['ISTJ', 'ISTJ planning turns ESTP momentum into lasting results.']],
  ESFP: [['ISFJ', 'ISFJ steadiness is a safe home base for the free-spirited ESFP.'], ['ISTJ', 'ISTJ reliability and planning support ESFP brightness.']],
};

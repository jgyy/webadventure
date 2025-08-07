import { Room } from './game-types';

export const gameRooms: Record<string, Room> = {
  day_one_morning: {
    id: 'day_one_morning',
    name: 'Day 1 - Morning: Ethereal Academy Dormitory',
    description: 'Monday morning sunlight streams through your dormitory window at Ethereal Academy. It\'s the first day of the new semester, and you\'re adjusting your school robes when you notice something unusual on your desk—a silver envelope that wasn\'t there last night.\n\nThe envelope bears an elegant seal with a crescent moon symbol. Your roommate is still asleep, and the halls are quiet. Whatever this letter contains, you have a feeling it\'s going to make today very different from what you planned.',
    exits: { next: 'day_one_letter' },
    items: [
      {
        id: 'silver_envelope',
        name: 'silver envelope',
        description: 'A mysterious envelope with a crescent moon seal that appeared overnight.',
        canTake: true
      }
    ],
    visited: false
  },
  day_one_letter: {
    id: 'day_one_letter',
    name: 'Day 1 - Morning: The Mysterious Invitation',
    description: 'You hold the silver envelope carefully. The wax seal feels warm under your fingers, and you can sense magical energy radiating from within. This is clearly no ordinary correspondence.\n\nYour first class starts in an hour, but your curiosity is overwhelming. The envelope seems to pulse gently with its own inner light, as if urging you to discover its secrets.',
    exits: { open: 'day_one_invitation', ignore: 'day_one_classes' },
    items: [],
    visited: false
  },
  day_one_invitation: {
    id: 'day_one_invitation',
    name: 'Day 1 - Morning: The Secret Revealed',
    description: 'You break the silver seal and unfold the letter. Written in elegant handwriting that seems to shimmer with magic, it reads:\n\n"Congratulations. You have been selected for the Academy\'s most exclusive opportunity—the Week of Trials. Each day this week, you will face a challenge that will test different aspects of your character. Complete all seven trials, and claim the Moonstone of Insight as your reward.\n\nYour first trial begins today at sunset in the Academy Gardens. Come alone.\n\n—Professor Blackthorne"\n\nAs you finish reading, the letter dissolves into silver sparkles that float away through your window.',
    exits: { excited: 'day_one_courtyard_excited', worried: 'day_one_courtyard_nervous' },
    items: [],
    visited: false
  },
  day_one_classes: {
    id: 'day_one_classes',
    name: 'Day 1 - Morning: Regular Classes',
    description: 'You decide to leave the mysterious envelope unopened and head to your first class of the semester. The familiar routine of lectures and note-taking helps calm your nerves, though you keep glancing at your bag where the silver envelope remains hidden.\n\nDuring lunch break, your friend Maya sits beside you in the dining hall. "You seem distracted today," she observes with concern. "Everything alright?"',
    exits: { confide: 'day_one_maya_confide', deflect: 'day_one_maya_deflect' },
    items: [],
    visited: false
  },
  day_one_courtyard_excited: {
    id: 'day_one_courtyard_excited',
    name: 'Day 1 - Afternoon: Academy Courtyard (Excited)',
    description: 'You can barely contain your excitement as you walk through the academy courtyard. The Week of Trials! This could be the adventure you\'ve been hoping for since you arrived at the academy.\n\nOther students go about their daily routines, completely unaware that you\'ve been chosen for something extraordinary. Maya waves to you from across the courtyard, and you notice she looks unusually thoughtful today.',
    exits: { maya: 'day_one_maya_excited', explore: 'day_one_gardens_scout' },
    items: [],
    visited: false
  },
  day_one_courtyard_nervous: {
    id: 'day_one_courtyard_nervous',
    name: 'Day 1 - Afternoon: Academy Courtyard (Nervous)',
    description: 'Your stomach churns with anxiety as you walk through the academy courtyard. Trials sound dangerous, and you\'re not sure you\'re ready for whatever Professor Blackthorne has planned.\n\nStudents chat and laugh around you, but you feel isolated by your secret knowledge. When Maya approaches with her usual bright smile, you\'re torn between seeking comfort in her friendship and protecting her from whatever dangers might be ahead.',
    exits: { maya: 'day_one_maya_nervous', alone: 'day_one_worry_alone' },
    items: [],
    visited: false
  },
  day_one_maya_excited: {
    id: 'day_one_maya_excited',
    name: 'Day 1 - Afternoon: Conversation with Maya (Excited)',
    description: '"You look like you\'ve got amazing news!" Maya says with a grin as she approaches. "I can practically see the excitement radiating off you. What happened?"\n\nYou realize you want to share this incredible opportunity with your closest friend. Maya has always been supportive of your magical studies, and her enthusiasm might be exactly what you need. But the letter did say to come alone...',
    exits: { tell: 'day_one_maya_told', hint: 'day_one_maya_hinted' },
    items: [],
    visited: false
  },
  day_one_maya_nervous: {
    id: 'day_one_maya_nervous',
    name: 'Day 1 - Afternoon: Conversation with Maya (Nervous)',
    description: '"You look really pale," Maya says with concern, placing a gentle hand on your arm. "Are you feeling sick? Maybe you should rest instead of going to afternoon classes."\n\nHer caring nature makes you want to confide in her, but you\'re worried about involving her in something that might be dangerous. The way she\'s looking at you suggests she already knows something is wrong.',
    exits: { confide: 'day_one_maya_confided', brave: 'day_one_maya_brave_face' },
    items: [],
    visited: false
  },
  day_one_maya_told: {
    id: 'day_one_maya_told',
    name: 'Day 1 - Late Afternoon: Maya Knows Everything',
    description: 'You tell Maya everything about the mysterious letter and the Week of Trials. Her eyes widen with amazement and a touch of concern.\n\n"This is incredible!" she exclaims, then lowers her voice. "But also potentially dangerous. Professor Blackthorne is known for his... unconventional teaching methods." She pauses thoughtfully. "I want to help you prepare. We have a few hours before sunset—let\'s use them wisely."',
    exits: { prepare: 'day_one_preparation', decline: 'day_one_solo_prep' },
    items: [],
    visited: false
  },
  day_one_preparation: {
    id: 'day_one_preparation',
    name: 'Day 1 - Late Afternoon: Library Preparation',
    description: 'You and Maya have spent hours in the dusty corners of the library\'s restricted section. Maya found several mentions of Professor Blackthorne in old academy records—apparently he\'s been conducting "character trials" for select students for over two decades.\n\n"Look at this," Maya whispers, pointing to a faded journal entry. "A student from five years ago wrote about facing their greatest fear in the gardens. They said it changed how they saw themselves forever."\n\nYour meditation practice has left you feeling more centered, and Maya\'s review of protective spells has boosted your confidence. As the afternoon light begins to fade, you know it\'s almost time.',
    exits: { ready: 'day_one_sunset_prepared', nervous: 'day_one_sunset_nervous' },
    items: [
      {
        id: 'research_notes',
        name: 'research notes',
        description: 'Notes you and Maya compiled about Professor Blackthorne and previous trials.',
        canTake: true
      }
    ],
    visited: false
  },
  day_one_sunset_prepared: {
    id: 'day_one_sunset_prepared',
    name: 'Day 1 - Sunset: The Academy Gardens (Well-Prepared)',
    description: 'Thanks to Maya\'s help, you approach the Academy Gardens feeling as ready as possible. The research you did together has given you insight into what to expect, and the protective spells you practiced are fresh in your mind.\n\nProfessor Blackthorne stands beneath the ancient oak tree, exactly as the old journal described. When he sees you approach, he nods approvingly.\n\n"I can sense you\'ve prepared well," he observes. "Maya\'s influence, no doubt. Very good. Preparation shows wisdom, but tonight we test something deeper than knowledge—we test the courage to face who you truly are."',
    exits: { confident: 'day_one_trial_confident', humble: 'day_one_trial_humble' },
    items: [],
    visited: false
  },
  day_one_sunset_nervous: {
    id: 'day_one_sunset_nervous',
    name: 'Day 1 - Sunset: The Academy Gardens (Still Nervous)',
    description: 'Despite all your preparation with Maya, you still feel butterflies in your stomach as you approach the Academy Gardens. The research helped, but nothing can completely eliminate the anxiety of facing the unknown.\n\nProfessor Blackthorne waits by the oak tree, his expression kind but unreadable. When he sees your nervous energy, he speaks gently.\n\n"Fear is not weakness," he says softly. "It\'s honesty. Tonight, we\'ll discover what lies beneath that fear—and you might be surprised by your own strength."',
    exits: { breathe: 'day_one_trial_calm', admit: 'day_one_trial_honest' },
    items: [],
    visited: false
  },
  day_one_trial_confident: {
    id: 'day_one_trial_confident',
    name: 'Day 1 - Evening: The First Trial Begins (Confident Path)',
    description: '"I\'m ready, Professor," you say with genuine confidence. "Maya and I researched everything we could find about these trials. I understand this is about discovering who I am beneath the surface."\n\nProfessor Blackthorne smiles. "Excellent preparation, but now we set aside what you\'ve learned from books. Before you are two paths through this garden. The Path of Shadows will confront you with your fears and doubts. The Path of Light will challenge you to live up to your highest ideals."\n\nHe gestures to two barely visible trails leading deeper into the darkening garden. "Choose wisely—each path reveals different aspects of character, and tomorrow\'s trial will build upon tonight\'s choice."',
    exits: { shadows: 'day_one_path_shadows', light: 'day_one_path_light' },
    items: [],
    visited: false
  },
  day_one_path_shadows: {
    id: 'day_one_path_shadows',
    name: 'Day 1 - Night: The Path of Shadows',
    description: 'The shadow path winds between tall hedges that seem to whisper as you pass. With each step, the garden around you grows darker and more mysterious. Maya\'s meditation training helps keep you centered, but you can feel something watching from the darkness.\n\nSuddenly, the path opens into a moonlit clearing where a figure stands waiting—but it\'s not Professor Blackthorne. It\'s you, or rather, a shadow version of yourself with glowing red eyes and a cruel smile.\n\n"So," your shadow-self speaks, "you think you\'re brave enough to face your fears? Let\'s see how you handle the truth about who you really are." The shadow gestures, and the air around you shimmers with dark magic.\n\n"I am everything you try to hide—your doubts, your selfishness, your fear of being alone. Tonight, you must acknowledge me, or remain incomplete forever."',
    exits: { acknowledge: 'day_one_shadow_accepted', fight: 'day_one_shadow_rejected' },
    items: [
      {
        id: 'shadow_reflection',
        name: 'shadow reflection',
        description: 'A dark mirror of yourself that embodies your hidden fears and negative traits.',
        canTake: false
      }
    ],
    visited: false
  },
  day_one_shadow_accepted: {
    id: 'day_one_shadow_accepted',
    name: 'Day 1 - Night: Integration of Shadows',
    description: 'You take a deep breath and step forward. "You\'re right," you say to your shadow-self. "I am afraid sometimes. I do have selfish thoughts. I worry about being alone. But those parts of me don\'t define me—they\'re just pieces of who I am."\n\nYour shadow-self\'s cruel expression softens with surprise. "You... accept me?"\n\n"I accept that you exist," you reply. "Maya helped me understand that courage isn\'t about being fearless—it\'s about acting despite fear. I can\'t be whole if I keep denying the parts of myself I don\'t like."\n\nThe shadow version of yourself nods slowly, then steps forward and merges with you in a flash of silver light. You feel more complete than you ever have before—not perfect, but authentically whole.\n\nProfessor Blackthorne emerges from the darkness, applauding softly. "Remarkable. Most students either run from their shadows or try to destroy them. You\'ve chosen integration—true wisdom."',
    exits: { proud: 'day_one_trial_complete_success', humble: 'day_one_trial_complete_growth' },
    items: [],
    visited: false
  },
  day_one_trial_complete_success: {
    id: 'day_one_trial_complete_success',
    name: 'Day 1 - Late Night: Return to the Academy',
    description: 'Walking back through the academy grounds with Professor Blackthorne, you can\'t help but feel pleased with your performance. The confidence from your preparation with Maya, combined with your successful integration of your shadow-self, has left you feeling accomplished and ready for whatever comes next.\n\n"You handled that remarkably well," Professor Blackthorne says as you approach the main building. "However, I must caution you—confidence is valuable, but overconfidence can be dangerous. Tomorrow\'s trial will test a different aspect of your character entirely."\n\nAs you part ways at the entrance, he hands you a small silver token. "Keep this with you tomorrow. You\'ll know when to use it." The token feels warm in your palm, inscribed with symbols you don\'t recognize.\n\nBack in your dormitory, your roommate is already asleep. You settle into bed, mind racing with the events of the day and anticipation for tomorrow\'s challenge. Maya will want to hear everything in the morning.',
    exits: { confident: 'day_two_morning_confident', reflect: 'day_two_morning_reflective' },
    items: [
      {
        id: 'silver_token',
        name: 'silver token',
        description: 'A warm token inscribed with mysterious symbols, given to you by Professor Blackthorne.',
        canTake: true
      }
    ],
    visited: false
  },
  day_two_morning_confident: {
    id: 'day_two_morning_confident',
    name: 'Day 2 - Morning: Confident Start to Tuesday',
    description: 'Tuesday morning arrives with bright sunshine streaming through your dormitory window. You feel fantastic—energized, accomplished, and ready to take on whatever challenges await. The silver token from Professor Blackthorne sits on your nightstand, catching the morning light.\n\nYour roommate left early for study group, so you have the room to yourself as you get ready. In the mirror, you notice something different about yourself—your eyes seem brighter, more self-assured. The shadow integration has left you feeling genuinely more complete.\n\nAs you head to breakfast, you spot Maya already sitting at your usual table in the dining hall. She looks up eagerly as you approach, clearly excited to hear about last night\'s trial. Her expression tells you she can already sense that something significant happened.',
    exits: { boast: 'day_two_maya_boastful', share: 'day_two_maya_confident_share' },
    items: [],
    visited: false
  },
  day_two_maya_boastful: {
    id: 'day_two_maya_boastful',
    name: 'Day 2 - Morning: Boasting About Success',
    description: '"Maya, you should have seen me last night!" you say with obvious pride as you sit down with your breakfast tray. "I absolutely nailed the trial. Professor Blackthorne said most students either run from their shadow-selves or try to fight them, but I chose integration. He called it \'remarkable\' and \'true wisdom.\'"\n\nMaya\'s initial excitement dims slightly at your boastful tone. "That\'s... that\'s wonderful," she says carefully. "I\'m glad the preparation helped. What exactly happened with this shadow-self?"\n\nYou launch into a detailed account of your triumph, emphasizing how well you handled everything and how impressed Professor Blackthorne seemed. As you talk, you notice Maya becoming quieter, her responses more measured. Something in her expression suggests concern rather than celebration.',
    exits: { notice: 'day_two_maya_concern_noticed', continue: 'day_two_maya_concern_ignored' },
    items: [],
    visited: false
  },
  day_two_maya_confident_share: {
    id: 'day_two_maya_confident_share',
    name: 'Day 2 - Morning: Sharing Success with Maya',
    description: '"Maya!" you say with a warm smile as you join her. "Thank you so much for yesterday\'s preparation. It made all the difference in my trial last night." You pull out the silver token and show it to her. "Professor Blackthorne gave me this for today\'s challenge."\n\nMaya\'s eyes widen as she examines the token. "These symbols... I recognize some of them from my grandmother\'s journals. This is definitely connected to advanced magical trials." She looks up at you with genuine admiration. "Tell me everything that happened. I want to hear how our preparation helped you succeed."\n\nYou share the story of the shadow trial, focusing on how Maya\'s meditation techniques and wisdom about courage helped you choose integration over conflict. Her face lights up with pride—not just in your success, but in how the partnership approach worked.',
    exits: { grateful: 'day_two_partnership_strong', independent: 'day_two_partnership_strained' },
    items: [],
    visited: false
  },
  day_two_maya_concern_noticed: {
    id: 'day_two_maya_concern_noticed',
    name: 'Day 2 - Morning: Friendship Repaired',
    description: 'Maya\'s expression immediately softens, and she reaches across the table to squeeze your hand. "Thank you," she says with relief. "I was worried that your success might change you—make you think you don\'t need friends anymore. I\'ve seen it happen to other students when they start excelling."\n\nShe picks up the silver token again, examining it more closely. "But this is exactly why we need to stick together. Look at these symbols more carefully." She points to intricate markings around the edge. "My grandmother\'s journal mentioned that the second trial often involves temptation and choices about power versus connection."\n\n"What kind of temptation?" you ask, suddenly feeling less confident about facing today\'s challenge alone.\n\nMaya\'s expression grows serious. "The kind that tests whether success has made you selfish, or if you can still put others first when it matters most."',
    exits: { together: 'day_two_partnership_renewed', concerned: 'day_two_worry_about_trial' },
    items: [],
    visited: false
  },
  day_two_partnership_renewed: {
    id: 'day_two_partnership_renewed',
    name: 'Day 2 - Morning: Stronger Partnership',
    description: '"Then let\'s face it together," you say firmly, meeting Maya\'s eyes. "Yesterday taught me that I\'m stronger when I accept all parts of myself—including the part that needs good friends. I don\'t want to face temptation alone."\n\nMaya beams with happiness. "I was hoping you\'d say that. I spent last night researching everything I could find about Professor Blackthorne\'s trials. There are patterns—the second day almost always tests the virtue you gained from the first day."\n\nShe pulls out a notebook filled with her handwriting. "You gained self-acceptance and integration yesterday. Today\'s trial will probably test whether that growth has made you wise or just self-absorbed. The silver token suggests you might face choices about helping others versus helping yourself."\n\nAs you review her notes together, you feel grateful for Maya\'s friendship and research skills. Whatever today brings, you won\'t face it unprepared or alone.',
    exits: { research: 'day_two_morning_preparation', classes: 'day_two_attend_classes' },
    items: [
      {
        id: 'mayas_research_notes',
        name: 'Maya\'s research notes',
        description: 'Detailed notes about Professor Blackthorne\'s trial patterns and the significance of magical tokens.',
        canTake: true
      }
    ],
    visited: false
  },
  day_two_morning_preparation: {
    id: 'day_two_morning_preparation',
    name: 'Day 2 - Mid-Morning: Deep Research Session',
    description: 'You and Maya spend hours in the library\'s most secluded section, surrounded by ancient texts about magical trials and moral philosophy. Maya has found several fascinating historical accounts that shed light on what you might face tonight.\n\n"Look at this," Maya says, pointing to a faded journal from fifteen years ago. "A student wrote about facing \'the mirror of desires\' where they had to choose between personal gain and helping a stranger in need. They chose themselves and... well, they never completed the remaining trials."\n\nAnother account describes a trial where a student had to decide whether to claim a powerful magical artifact or give it to someone who needed it more. "The pattern is clear," Maya observes. "Day 2 always tests whether personal growth leads to wisdom and generosity, or to selfishness and pride."\n\nAs the morning progresses, you practice meditation techniques specifically designed to resist temptation. Maya teaches you visualization exercises where you imagine choosing others\' needs over your own desires.',
    exits: { confident: 'day_two_midday_prepared', nervous: 'day_two_midday_worried' },
    items: [
      {
        id: 'historical_trial_accounts',
        name: 'historical trial accounts',
        description: 'Detailed records of previous students\' experiences with Day 2 trials, focusing on temptation and moral choices.',
        canTake: true
      }
    ],
    visited: false
  },
  day_two_midday_prepared: {
    id: 'day_two_midday_prepared',
    name: 'Day 2 - Midday: Well-Prepared and Confident',
    description: 'After hours of research and preparation, you feel ready to face whatever temptation Professor Blackthorne has planned. The historical accounts have given you insight into the types of choices you might encounter, and Maya\'s meditation techniques have helped you center your values.\n\n"I feel good about tonight," you tell Maya as you pack up the research materials. "Understanding that it\'s a test of generosity versus selfishness helps me prepare mentally. I know what kind of person I want to be."\n\nMaya smiles proudly. "The accounts suggest that students who go in prepared and focused on helping others tend to succeed. But remember," she adds seriously, "temptation is called that because it\'s genuinely tempting. The trial will offer you something you really want."\n\nAs you leave the library together, Maya hands you a small charm bracelet. "My grandmother made this. It\'s supposed to help remind the wearer of their true values when faced with difficult choices. Keep it with you tonight."',
    exits: { afternoon: 'day_two_afternoon_calm', lunch: 'day_two_lunch_together' },
    items: [
      {
        id: 'grandmother_charm_bracelet',
        name: 'grandmother\'s charm bracelet',
        description: 'A delicate silver bracelet with small charms representing virtues like compassion, generosity, and wisdom.',
        canTake: true
      }
    ],
    visited: false
  },
  day_two_afternoon_calm: {
    id: 'day_two_afternoon_calm',
    name: 'Day 2 - Afternoon: Peaceful Reflection',
    description: 'You spend the afternoon in the academy\'s meditation garden, a tranquil space with flowering trees and a gentle fountain. The charm bracelet catches the dappled sunlight as you sit quietly, centering yourself for tonight\'s challenge.\n\nThe small charms represent different virtues: a heart for compassion, an open hand for generosity, an owl for wisdom, and a linked chain for connection with others. As you touch each one, you reflect on what these values mean to you personally.\n\nYour mind wanders to yesterday\'s shadow integration—how accepting all parts of yourself made you feel more complete. Today\'s lesson seems to be about extending that acceptance and growth outward, toward others. "True wisdom," you think, "isn\'t just knowing yourself, but choosing to use that knowledge to help others."\n\nAs the afternoon sun begins to lower, you feel a deep sense of peace. Whatever temptation awaits tonight, you\'re grounded in your values and ready to make choices that reflect who you truly want to be.',
    exits: { evening: 'day_two_evening_prepared', maya: 'day_two_find_maya' },
    items: [],
    visited: false
  },
  day_two_evening_prepared: {
    id: 'day_two_evening_prepared',
    name: 'Day 2 - Evening: Ready for the Second Trial',
    description: 'As evening approaches, you make your way toward the location specified in your morning research—the Academy\'s Tower of Reflection, a tall spire used for advanced meditation and magical focus exercises. Unlike yesterday\'s garden setting, tonight\'s trial takes place in a more formal, structured environment.\n\nThe tower\'s base is marked with the same symbols that appear on your silver token. As you approach, the token grows warm in your pocket, resonating with the magical energies surrounding the building.\n\nProfessor Blackthorne emerges from the tower\'s entrance, his expression serious but kind. "Welcome to your second trial," he says. "I can sense that you\'ve prepared well—both intellectually and spiritually. Tonight we test whether your growth has led to wisdom or merely to cleverness."\n\nHe gestures toward the tower. "Inside, you will face the Mirror of Desires. It will show you something you want very much, and someone else who needs it more. The choice you make will determine whether you continue to the third trial."',
    exits: { ready: 'day_two_trial_begins', ask: 'day_two_trial_questions' },
    items: [],
    visited: false
  },
  day_two_trial_begins: {
    id: 'day_two_trial_begins',
    name: 'Day 2 - Night: Entering the Mirror of Desires',
    description: '"I\'m ready, Professor," you say, touching Maya\'s charm bracelet for courage. "The research we did helped me understand what this trial tests—my ability to choose generosity over selfishness when faced with genuine temptation."\n\nProfessor Blackthorne nods approvingly and leads you into the tower. The interior is a single circular room with walls made entirely of mirrors, each one reflecting you from different angles. But as you step toward the center, the reflections begin to change.\n\nIn one mirror, you see yourself wearing elegant robes and holding a staff of power—clearly a vision of you as a respected magical scholar. In another mirror, you see a young student from the lower academy levels, struggling with a basic spell, tears of frustration in her eyes.\n\nSuddenly, your silver token grows hot and projects a beam of light toward a specific mirror. The mirror shimmers and transforms into a window showing a dusty old bookstore where an ancient tome sits on a pedestal—"The Codex of Advanced Magical Theory," a book that could accelerate your studies by years.',
    exits: { desire: 'day_two_mirror_temptation', student: 'day_two_mirror_compassion' },
    items: [],
    visited: false
  },
  day_two_mirror_temptation: {
    id: 'day_two_mirror_temptation',
    name: 'Day 2 - Night: The Codex of Power',
    description: 'You step toward the mirror showing the ancient codex, and immediately the scene expands around you. You find yourself standing in the dusty bookstore, the tome within arm\'s reach. The magical knowledge contained within pulses with power—spells that could make you the most advanced student in your year, theories that professors would respect, abilities that could help you protect others.\n\n"Take it," whispers a voice that sounds like your own inner thoughts. "You\'ve proven yourself worthy through yesterday\'s trial. You could use this knowledge to help so many people. Maya would be proud of how much you could accomplish."\n\nBut as you reach toward the book, the mirror shifts to show the struggling student again. She\'s in the library at this very moment, crying over a basic textbook she can\'t afford to buy. The same bookstore that contains your coveted codex also has the simple texts she needs—but the store owner is closing soon and will sell everything to private collectors tomorrow.\n\nIf you take the codex, the sale continues as planned. If you convince the owner to donate the basic books to the academy\'s scholarship program instead, the codex will go to collectors and be lost to you forever.',
    exits: { take_codex: 'day_two_selfish_choice', help_student: 'day_two_generous_choice' },
    items: [
      {
        id: 'codex_of_advanced_theory',
        name: 'Codex of Advanced Magical Theory',
        description: 'An ancient tome containing magical knowledge that could accelerate your studies by years.',
        canTake: false
      }
    ],
    visited: false
  },
  day_two_generous_choice: {
    id: 'day_two_generous_choice',
    name: 'Day 2 - Night: Choosing Others First',
    description: 'You step back from the codex, your hand trembling with the effort of walking away from something you want so desperately. Maya\'s charm bracelet catches the magical light as you touch it for strength.\n\n"Sir," you say to the bookstore owner, "that student needs those basic texts more than anyone needs rare books. The academy has a scholarship program—could you donate the educational materials to help struggling students?"\n\nThe owner\'s expression softens. "You know, young person, I\'ve been thinking about doing something like that. Yes, I think that would be a fine legacy for this old shop." As he begins setting aside books for donation, the codex fades away, but you feel no regret.\n\nThe mirrors around you shimmer and change, now reflecting not just your image, but the faces of students who will benefit from your choice. In one reflection, you see the struggling student smiling as she finally understands a spell. In another, you see yourself—not with the codex, but teaching others with patience and wisdom.\n\nProfessor Blackthorne\'s voice echoes in the tower: "True wisdom chooses connection over acquisition, growth over gaining. You have passed the second trial."',
    exits: { proud: 'day_two_trial_success', humble: 'day_two_trial_wisdom' },
    items: [
      {
        id: 'wisdom_reflection',
        name: 'wisdom reflection',
        description: 'A reflection of yourself that shows wisdom, patience, and the joy of helping others learn.',
        canTake: false
      }
    ],
    visited: false
  },
  day_two_trial_success: {
    id: 'day_two_trial_success',
    name: 'Day 2 - Night: Pride in the Right Choice',
    description: 'Walking back from the tower with Professor Blackthorne, you feel a deep sense of satisfaction. "I\'m proud that I made the right choice," you tell him. "Maya\'s preparation helped me recognize the moment of temptation, and I chose to put someone else\'s needs first."\n\nProfessor Blackthorne nods with approval. "Pride in choosing wisely is appropriate," he says. "You faced genuine temptation—that codex would have significantly advanced your magical education. Yet you recognized that wisdom shared is more valuable than knowledge hoarded."\n\nAs you reach the main academy building, he hands you a small crystal pendant. "This is the Stone of True Sight," he explains. "Tomorrow\'s trial will test your ability to see past illusions and deceptions. The pendant will help, but only if you remember tonight\'s lesson about looking beyond your own desires."\n\nBack in your dormitory, you fall asleep thinking about the student who will receive the books you helped secure. Tomorrow will bring new challenges, but tonight you rest knowing you chose connection over personal gain.',
    exits: { day_three: 'day_three_morning_proud', reflect: 'day_three_morning_thoughtful' },
    items: [
      {
        id: 'stone_of_true_sight',
        name: 'Stone of True Sight',
        description: 'A crystal pendant that helps the wearer see past illusions, given for passing the second trial.',
        canTake: true
      }
    ],
    visited: false
  }
};
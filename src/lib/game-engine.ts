import { GameState, Room } from './game-types';
import { gameRooms } from './game-rooms';
import { getAvailableChoicesForRoom } from './game-choices';

export class GameEngine {
  private state: GameState;

  constructor() {
    this.state = this.initializeGame();
  }

  private initializeGame(): GameState {
    return {
      currentRoom: 'day_one_morning',
      inventory: [],
      rooms: gameRooms,
      gameOutput: ['Welcome to Ethereal Academy', 'A week-long adventure of trials, friendship, and choices that will define your future...'],
      gameWon: false,
      gameOver: false,
      choicesMade: []
    };
  }

  public getState(): GameState {
    return { ...this.state };
  }

  public processCommand(command: string): string {
    const trimmedCommand = command.toLowerCase().trim();
    const words = trimmedCommand.split(' ');
    const action = words[0];
    const target = words.slice(1).join(' ');

    let output = '';

    switch (action) {
      case 'help':
        output = this.showHelp();
        break;
      case 'look':
      case 'l':
        output = this.look(target);
        break;
      case 'go':
      case 'move':
      case 'north':
      case 'south':
      case 'east':
      case 'west':
        const direction = action === 'go' || action === 'move' ? target : action;
        output = this.move(direction);
        break;
      case 'take':
      case 'get':
        output = this.takeItem(target);
        break;
      case 'inventory':
      case 'i':
        output = this.showInventory();
        break;
      case 'use':
        output = this.useItem(target);
        break;
      case 'examine':
        output = this.examineItem(target);
        break;
      default:
        output = "I don't understand that command. Type 'help' for available commands.";
    }

    this.state.gameOutput.push(`> ${command}`);
    this.state.gameOutput.push(output);

    return output;
  }

  public getAvailableChoices(): string[] {
    const currentRoom = this.state.rooms[this.state.currentRoom];
    
    // Check if we've already made choices in this room
    const roomChoicesMade = this.state.choicesMade.filter(choice => 
      choice.startsWith(currentRoom.id + '_')
    );
    
    // If choices have been made in this room, return empty to hide buttons
    if (roomChoicesMade.length > 0) {
      return [];
    }
    
    return getAvailableChoicesForRoom(currentRoom.id);
  }

  private getContextualChoices(currentRoom: Room): string[] {
    const choices: string[] = [];

    switch (currentRoom.id) {
      case 'entrance':
        if (!currentRoom.visited) {
          choices.push("Touch the ancient runes on the archway");
          choices.push("Listen for sounds from within the cave");
        }
        choices.push("Study the cave entrance more closely");
        choices.push("Feel the temperature of the air");
        break;
      
      case 'hallway':
        choices.push("Examine the flickering torches");
        choices.push("Study the stone carvings on the walls");
        choices.push("Test the locked door");
        choices.push("Listen for echoes in the corridor");
        break;
      
      case 'chamber':
        choices.push("Study the pulsing symbols on the walls");
        choices.push("Approach the ornate pedestal cautiously");
        choices.push("Look up at the domed ceiling");
        choices.push("Feel the mystical energy in the room");
        break;
      
      case 'treasure_room':
        choices.push("Count the gold coins scattered about");
        choices.push("Examine the ornate treasure chests");
        choices.push("Study the marble altar closely");
        choices.push("Search for hidden compartments");
        break;
    }

    choices.push("Reflect on your journey so far");
    choices.push("Take a moment to rest and think");
    
    return choices;
  }

  public executeChoice(choiceIndex: number): string {
    const currentRoom = this.state.rooms[this.state.currentRoom];
    
    // Check if we've already made a choice in this room
    const choiceKey = `${this.state.currentRoom}_${choiceIndex}`;
    if (this.state.choicesMade.includes(choiceKey)) {
      return "Error: This choice has already been made. The story has progressed.";
    }
    
    const choices = getAvailableChoicesForRoom(currentRoom.id);
    const choice = choices[choiceIndex];
    
    if (!choice) return "Invalid choice.";
    
    // Track this choice to prevent repetition
    this.state.choicesMade.push(choiceKey);
    
    this.state.gameOutput.push(`> ${choice}`);
    
    let response = "";
    let nextRoomId = "";
    
    // Handle story progression based on current scene and choice
    switch (currentRoom.id) {
      case 'day_one_morning':
        if (choiceIndex === 0) {
          response = "You pick up the silver envelope, feeling its unusual warmth through your fingertips. The crescent moon seal seems to pulse with its own inner light, and you sense that whatever's inside will change your day completely.";
          nextRoomId = 'day_one_letter';
        } else {
          response = "You decide to ignore the mysterious envelope for now and focus on getting ready for your first day of classes. But as you dress and gather your books, you keep glancing back at it, unable to shake your curiosity.";
          nextRoomId = 'day_one_classes';
        }
        break;
        
      case 'day_one_letter':
        if (choiceIndex === 0) {
          response = "You carefully break the silver seal. The letter unfolds in your hands, revealing elegant handwriting that shimmers with magical ink...";
          nextRoomId = 'day_one_invitation';
        } else {
          response = "You leave the letter sealed and head to your first class, trying to focus on mundane concerns like homework and exams. But the mysterious envelope seems to call to you from your bag.";
          nextRoomId = 'day_one_classes';
        }
        break;
        
      case 'day_one_invitation':
        if (choiceIndex === 0) {
          response = "The Week of Trials! Your heart races with excitement. This could be the adventure you've been hoping for since arriving at the academy. You can barely contain your enthusiasm as you prepare for the day ahead.";
          nextRoomId = 'day_one_courtyard_excited';
        } else {
          response = "Trials sound dangerous, and you're not sure you're ready for whatever Professor Blackthorne has planned. Your stomach churns with anxiety as you realize you have hours to worry about what tonight might bring.";
          nextRoomId = 'day_one_courtyard_nervous';
        }
        break;
        
      case 'day_one_classes':
        if (choiceIndex === 0) {
          response = '"Maya," you whisper during lunch, glancing around to make sure no one else can hear. "Something strange happened this morning. I found a mysterious letter in my room, and I think it might be magical." Her eyes widen with interest and concern.';
          nextRoomId = 'day_one_maya_confide';
        } else {
          response = '"Just tired from staying up too late reading," you lie with a forced smile. "First day nerves, you know?" Maya doesn\'t look entirely convinced, but she nods and changes the subject to your afternoon Potions class.';
          nextRoomId = 'day_one_maya_deflect';
        }
        break;
        
      case 'day_one_courtyard_excited':
        if (choiceIndex === 0) {
          response = 'You practically bounce over to Maya, unable to contain your excitement. "Maya! You\'ll never believe what happened to me this morning!" Her curious expression tells you she\'s ready to hear whatever amazing news you have to share.';
          nextRoomId = 'day_one_maya_excited';
        } else {
          response = 'You decide to scout out the Academy Gardens before tonight\'s trial. Walking the familiar paths with new eyes, you try to imagine what kind of challenge Professor Blackthorne might have waiting for you among the ancient trees and magical plants.';
          nextRoomId = 'day_one_gardens_scout';
        }
        break;
        
      case 'day_one_courtyard_nervous':
        if (choiceIndex === 0) {
          response = 'You approach Maya with relief evident on your face. Her warm, caring presence has always been a source of comfort, and right now you desperately need someone to talk to about your fears and concerns.';
          nextRoomId = 'day_one_maya_nervous';
        } else {
          response = 'You find a quiet spot in the courtyard and try to calm your racing thoughts. The familiar sounds of student chatter and magical practice seem distant as you wrestle with your anxiety about tonight\'s mysterious trial.';
          nextRoomId = 'day_one_worry_alone';
        }
        break;
        
      case 'day_one_maya_excited':
        if (choiceIndex === 0) {
          response = 'You tell Maya everything—the mysterious letter, Professor Blackthorne, the Week of Trials, and tonight\'s challenge in the Academy Gardens. Her excitement matches your own as she grips your hands. "This is incredible! And slightly terrifying. We need to get you prepared!"';
          nextRoomId = 'day_one_maya_told';
        } else {
          response = '"Something amazing might be happening tonight," you say with a mysterious grin. "I can\'t tell you everything yet, but... let\'s just say Professor Blackthorne has some interesting opportunities for ambitious students." Maya\'s curiosity is clearly piqued.';
          nextRoomId = 'day_one_maya_hinted';
        }
        break;
        
      case 'day_one_maya_nervous':
        if (choiceIndex === 0) {
          response = 'You tell Maya about the letter and tonight\'s trial, watching her expression shift from concern to worry to determination. "You don\'t have to face this alone," she says firmly. "Whatever Professor Blackthorne has planned, we\'ll figure out how to handle it together."';
          nextRoomId = 'day_one_maya_confided';
        } else {
          response = '"I\'m fine, really," you insist, forcing a smile. "Just thinking about all the homework we\'re going to get this semester." Maya doesn\'t look convinced, but she respects your privacy and doesn\'t push further.';
          nextRoomId = 'day_one_maya_brave_face';
        }
        break;
        
      case 'day_one_maya_told':
        if (choiceIndex === 0) {
          response = 'You and Maya spend the afternoon in the library, researching everything you can find about Professor Blackthorne and previous Academy traditions. Maya helps you practice calming meditation techniques and reviews defensive spells. "Whatever happens tonight," she says, "you\'ll be ready."';
          nextRoomId = 'day_one_preparation';
        } else {
          response = '"I appreciate the offer, Maya, but the letter specifically said to come alone. I think this is something I need to face by myself." Maya looks disappointed but nods understandingly. "Just... be careful, okay? And tell me everything tomorrow!"';
          nextRoomId = 'day_one_solo_prep';
        }
        break;
        
      case 'day_one_preparation':
        if (choiceIndex === 0) {
          response = 'The research and practice session has filled you with confidence. You feel prepared not just with knowledge, but with the inner calm Maya helped you develop. "I can do this," you tell yourself as you gather your things for the evening trial.';
          nextRoomId = 'day_one_sunset_prepared';
        } else {
          response = 'Despite all your preparation, you can\'t shake the nervous energy building inside you. The research helped, but knowing that previous students faced their "greatest fears" has only made your anxiety worse. Maya notices your tension and gives you an encouraging smile.';
          nextRoomId = 'day_one_sunset_nervous';
        }
        break;
        
      case 'day_one_sunset_prepared':
        if (choiceIndex === 0) {
          response = '"I\'ve prepared as thoroughly as I can, Professor," you say with quiet confidence. "Maya and I researched the trials, and I\'ve practiced protective spells and meditation. I\'m ready to discover what these challenges will teach me about myself."';
          nextRoomId = 'day_one_trial_confident';
        } else {
          response = '"I\'ve done my best to prepare," you say humbly, "but I know that preparation can only take you so far. I\'m ready to learn, whatever that might involve." Professor Blackthorne nods approvingly at your balanced approach.';
          nextRoomId = 'day_one_trial_humble';
        }
        break;
        
      case 'day_one_sunset_nervous':
        if (choiceIndex === 0) {
          response = 'You close your eyes and take several deep breaths, drawing on the meditation techniques Maya taught you. Slowly, your racing heart begins to calm. "Better," Professor Blackthorne observes. "Controlling fear is the first step in understanding it."';
          nextRoomId = 'day_one_trial_calm';
        } else {
          response = '"I have to admit, Professor, I\'m scared," you say honestly. "The research Maya and I did mentioned students facing their greatest fears, and I\'m not sure I\'m ready for that." Professor Blackthorne\'s expression softens with understanding.';
          nextRoomId = 'day_one_trial_honest';
        }
        break;
        
      case 'day_one_trial_confident':
        if (choiceIndex === 0) {
          response = '"I choose the Path of Shadows," you declare. "If I\'m going to grow, I need to face what frightens me." Professor Blackthorne nods approvingly and gestures toward the darker trail. "Courage is not the absence of fear, but action in spite of it. Go well."';
          nextRoomId = 'day_one_path_shadows';
        } else {
          response = '"I choose the Path of Light," you say firmly. "I want to discover if I can live up to my own ideals when truly tested." Professor Blackthorne smiles. "An admirable choice. Remember, the light reveals everything—including what we prefer to keep hidden."';
          nextRoomId = 'day_one_path_light';
        }
        break;
        
      case 'day_one_path_shadows':
        if (choiceIndex === 0) {
          response = 'You step toward your shadow-self with courage born from Maya\'s teachings about acceptance. "I acknowledge you," you say firmly. "You\'re part of me, and denying you only makes you stronger. I choose to integrate my darkness rather than fight it."';
          nextRoomId = 'day_one_shadow_accepted';
        } else {
          response = 'Your instinct is to fight. "You\'re not me!" you shout, raising your wand defensively. "I won\'t let my fears and doubts control me!" The shadow laughs as dark magic crackles between you both, preparing for a battle of wills.';
          nextRoomId = 'day_one_shadow_rejected';
        }
        break;
        
      case 'day_one_shadow_accepted':
        if (choiceIndex === 0) {
          response = '"I did well, didn\'t I?" you say with satisfaction. "Maya\'s preparation really paid off. I feel like I understand myself better now." Professor Blackthorne smiles. "Pride in accomplishment is natural, but remember—this is only the first of seven trials. Tomorrow will bring new challenges."';
          nextRoomId = 'day_one_trial_complete_success';
        } else {
          response = '"Thank you, Professor," you say quietly. "And thank you, Maya, wherever you are. This experience has taught me that growth comes from accepting all parts of ourselves." Professor Blackthorne nods approvingly. "Humility and gratitude—excellent qualities for the trials ahead."';
          nextRoomId = 'day_one_trial_complete_growth';
        }
        break;
        
      case 'day_one_trial_complete_success':
        if (choiceIndex === 0) {
          response = 'You wake up Tuesday morning feeling energized and self-assured. Yesterday\'s success with the shadow trial has boosted your confidence significantly. "I can handle whatever Professor Blackthorne throws at me today," you think as you get dressed and prepare to find Maya to share your triumph.';
          nextRoomId = 'day_two_morning_confident';
        } else {
          response = 'You wake up Tuesday morning thinking deeply about yesterday\'s experience. The shadow integration taught you valuable lessons about self-acceptance, and you want to carry that wisdom forward carefully. "I should stay grounded," you remind yourself as you prepare to meet Maya and discuss what today might bring.';
          nextRoomId = 'day_two_morning_reflective';
        }
        break;
        
      case 'day_two_morning_confident':
        if (choiceIndex === 0) {
          response = 'Your confidence from yesterday\'s success makes you want to share every detail of your triumph. You sit down across from Maya with obvious pride, ready to tell her just how brilliantly you handled the shadow trial.';
          nextRoomId = 'day_two_maya_boastful';
        } else {
          response = 'Your confidence is tempered by genuine appreciation for Maya\'s help. You approach her with a warm smile, excited to share your success while making sure she knows how valuable her preparation was to your achievement.';
          nextRoomId = 'day_two_maya_confident_share';
        }
        break;
        
      case 'day_two_maya_boastful':
        if (choiceIndex === 0) {
          response = 'You pause mid-sentence, noticing the subtle shift in Maya\'s expression. "I\'m sorry," you say, your tone becoming more modest. "I got carried away. What I mean is, your preparation really helped me handle a difficult situation. Thank you for being such a good friend."';
          nextRoomId = 'day_two_maya_concern_noticed';
        } else {
          response = 'You continue enthusiastically describing your triumph, missing the way Maya\'s smile becomes more forced with each detail. "And then Professor Blackthorne said I was remarkable! Can you believe it? I can\'t wait to see what today brings."';
          nextRoomId = 'day_two_maya_concern_ignored';
        }
        break;
        
      case 'day_two_maya_confident_share':
        if (choiceIndex === 0) {
          response = '"Would you like to help me prepare for today\'s trial too?" you ask hopefully. "Yesterday proved that we make a great team. I feel confident, but I\'d rather face whatever comes next with your support again." Maya\'s face lights up with genuine pleasure at being included.';
          nextRoomId = 'day_two_partnership_strong';
        } else {
          response = '"I think I can handle today\'s challenge on my own," you say with friendly confidence. "Yesterday\'s success showed me I\'m stronger than I thought. But thank you for everything—I couldn\'t have succeeded without your help." Maya nods, though you catch a flicker of disappointment in her eyes.';
          nextRoomId = 'day_two_partnership_strained';
        }
        break;
        
      case 'day_two_maya_concern_noticed':
        if (choiceIndex === 0) {
          response = '"You\'re absolutely right," you say with determination. "I want to face whatever comes next together. Yesterday taught me that integration and connection are both important—I shouldn\'t face temptation alone." Maya\'s relief and happiness are obvious as she grins widely.';
          nextRoomId = 'day_two_partnership_renewed';
        } else {
          response = '"The kind of temptation that could make me selfish?" you ask worriedly. "What if yesterday\'s success has already started changing me in ways I can\'t see? Maybe I\'m not as ready for this as I thought." Maya places a reassuring hand on your arm.';
          nextRoomId = 'day_two_worry_about_trial';
        }
        break;
        
      case 'day_two_partnership_renewed':
        if (choiceIndex === 0) {
          response = '"Let\'s spend the morning in the library again," you suggest. "If today\'s trial is about temptation and selflessness, I want to understand everything we can about what I might face." Maya nods eagerly, already gathering her research materials.';
          nextRoomId = 'day_two_morning_preparation';
        } else {
          response = '"I think we should attend our regular morning classes," you say thoughtfully. "Normal routine might help me stay grounded before facing whatever temptation awaits tonight. We can prepare individually and meet up later." Maya agrees, though she looks slightly disappointed.';
          nextRoomId = 'day_two_attend_classes';
        }
        break;
        
      case 'day_two_morning_preparation':
        if (choiceIndex === 0) {
          response = 'The intensive research session has filled you with confidence. "I understand the pattern now," you tell Maya as you review the historical accounts. "I know this will test my generosity versus selfishness, and I\'m prepared to choose others over myself." Maya beams with pride at your determination.';
          nextRoomId = 'day_two_midday_prepared';
        } else {
          response = 'Despite all the research, you can\'t shake a growing sense of anxiety. "What if the temptation is something I can\'t resist?" you ask Maya worriedly. "These accounts show that even well-intentioned students sometimes fail when faced with something they desperately want."';
          nextRoomId = 'day_two_midday_worried';
        }
        break;
        
      case 'day_two_midday_prepared':
        if (choiceIndex === 0) {
          response = 'You decide to spend the afternoon in quiet reflection, focusing on the values that matter most to you. Maya\'s charm bracelet rests on your wrist as a gentle reminder of your commitment to generosity and wisdom. You feel centered and ready for whatever tonight might bring.';
          nextRoomId = 'day_two_afternoon_calm';
        } else {
          response = 'You and Maya continue discussing strategy over lunch, reviewing everything you\'ve learned about the trials. "Remember," Maya says, "the key is recognizing the moment of choice. When you feel that pull toward something selfish, that\'s when you need to pause and consider the alternative."';
          nextRoomId = 'day_two_lunch_together';
        }
        break;
        
      case 'day_two_afternoon_calm':
        if (choiceIndex === 0) {
          response = 'Feeling centered and peaceful from your afternoon of reflection, you make your way to the Tower of Reflection as evening approaches. Maya\'s charm bracelet and the lessons you\'ve learned have prepared you to face whatever temptation awaits.';
          nextRoomId = 'day_two_evening_prepared';
        } else {
          response = 'You decide to find Maya first to share the peaceful state of mind your afternoon reflection brought you. "I feel ready," you tell her. "Whatever the Mirror of Desires shows me, I remember that wisdom means choosing others over myself."';
          nextRoomId = 'day_two_find_maya';
        }
        break;
        
      case 'day_two_evening_prepared':
        if (choiceIndex === 0) {
          response = 'Your preparation with Maya and afternoon of reflection have given you confidence. "I\'m ready, Professor," you say firmly. "I understand this trial tests whether my growth has led to wisdom or just cleverness, and I\'m prepared to choose generosity over gain."';
          nextRoomId = 'day_two_trial_begins';
        } else {
          response = 'Despite your preparation, you want to fully understand what you\'re facing. "Professor, could you help me understand exactly what the Mirror of Desires will show me? I want to be as prepared as possible for the choices I\'ll need to make."';
          nextRoomId = 'day_two_trial_questions';
        }
        break;
        
      case 'day_two_trial_begins':
        if (choiceIndex === 0) {
          response = 'The codex calls to you powerfully—imagine how much good you could do with advanced magical knowledge! You step toward the mirror, drawn by visions of yourself as a skilled wizard helping others with enhanced abilities.';
          nextRoomId = 'day_two_mirror_temptation';
        } else {
          response = 'Maya\'s lessons about compassion guide you. You focus on the struggling student\'s tears and remember what it felt like to need help. "She needs basic education more than I need advanced knowledge," you think, stepping toward her reflection.';
          nextRoomId = 'day_two_mirror_compassion';
        }
        break;
        
      case 'day_two_trial_questions':
        if (choiceIndex === 0) {
          response = '"Thank you, Professor. I understand now—this is about recognizing genuine need versus my own wants, and choosing honestly rather than rationalizing selfishness as virtue." You feel more prepared to face whatever the Mirror shows you.';
          nextRoomId = 'day_two_trial_begins';
        } else {
          response = '"I\'m worried that when I see something I really want, I might convince myself that taking it serves a greater good," you admit. "How do I know if I\'m being honest with myself about my motivations?" Professor Blackthorne nods understandingly.';
          nextRoomId = 'day_two_trial_anxiety';
        }
        break;
        
      case 'day_two_mirror_temptation':
        if (choiceIndex === 0) {
          response = 'You reach for the codex, rationalizing that advanced knowledge will help you protect and teach others. But as your fingers touch the ancient binding, you realize this choice comes from wanting to be impressive rather than wanting to serve. Still, you take it, and feel immediately that something important has been lost.';
          nextRoomId = 'day_two_selfish_choice';
        } else {
          response = 'With tremendous effort, you step away from the codex. Maya\'s charm bracelet reminds you of true values—connection over acquisition. "The student needs basic books more than I need advanced ones," you say aloud, turning to help her instead.';
          nextRoomId = 'day_two_generous_choice';
        }
        break;
        
      case 'day_two_generous_choice':
        if (choiceIndex === 0) {
          response = '"I\'m proud of that choice," you tell Professor Blackthorne as you leave the tower. "It was genuinely tempting, but I recognized that wisdom means choosing others\' needs over my own desires. Maya\'s preparation helped me see the truth of the situation."';
          nextRoomId = 'day_two_trial_success';
        } else {
          response = '"Thank you for this lesson, Professor," you say quietly. "I\'m still learning about what wisdom really means. Tonight taught me that generosity isn\'t just about giving things away—it\'s about seeing clearly what\'s truly needed."';
          nextRoomId = 'day_two_trial_wisdom';
        }
        break;
        
      case 'day_two_trial_success':
        if (choiceIndex === 0) {
          response = 'You wake Wednesday morning feeling confident about your growing pattern of wise choices. Two trials successfully completed, and you\'re learning to integrate these lessons into your daily character. The Stone of True Sight catches the morning light, reminding you of your generous choice.';
          nextRoomId = 'day_three_morning_proud';
        } else {
          response = 'You wake Wednesday morning in a reflective mood, thinking deeply about how the trials are changing you. The lessons about shadow integration and generous choice are becoming part of who you are, and you want to carry this wisdom forward thoughtfully.';
          nextRoomId = 'day_three_morning_thoughtful';
        }
        break;
        
      case 'day_three_morning_proud':
        if (choiceIndex === 0) {
          response = 'You seek out Maya eagerly, excited to share how her preparation once again helped you succeed. "Maya! The Mirror of Desires trial went perfectly. Your lessons about recognizing genuine need versus personal wants were exactly what I needed."';
          nextRoomId = 'day_three_maya_partnership';
        } else {
          response = 'You decide to have breakfast alone, contemplating what "illusions and deceptions" today\'s trial might involve. The Stone of True Sight pulses gently around your neck, suggesting that seeing clearly will be crucial for whatever challenges await.';
          nextRoomId = 'day_three_breakfast_alone';
        }
        break;
        
      default:
        response = "Your story continues in ways yet to be written...";
    }
    
    this.state.gameOutput.push(response);
    
    if (nextRoomId && this.state.rooms[nextRoomId]) {
      this.state.currentRoom = nextRoomId;
    }
    
    return response;
  }

  private handleContextualAction(choice: string): string {
    const currentRoom = this.state.rooms[this.state.currentRoom];
    
    this.state.gameOutput.push(`> ${choice}`);
    
    let response = "";
    
    if (choice.includes("Touch the ancient runes")) {
      response = "You trace your fingers along the mysterious runes. They feel warm and seem to glow faintly at your touch. You sense ancient magic here.";
    } else if (choice.includes("Listen for sounds")) {
      response = "You strain your ears... You hear the faint echo of dripping water and perhaps the distant whisper of wind through stone passages.";
    } else if (choice.includes("Study the cave entrance")) {
      response = "The entrance is carved from solid rock, worn smooth by countless years. The craftsmanship suggests this was built by an advanced civilization.";
    } else if (choice.includes("Feel the temperature")) {
      response = "The air from the cave is surprisingly warm, carrying a faint scent of minerals and something else... something magical.";
    } else if (choice.includes("Examine the flickering torches")) {
      response = "The torches burn with an eerie blue flame that never seems to diminish. They appear to be magical, providing eternal light to this ancient corridor.";
    } else if (choice.includes("Study the stone carvings")) {
      response = "The walls are covered in intricate carvings depicting robed figures performing mysterious rituals around a glowing crystal.";
    } else if (choice.includes("Test the locked door")) {
      response = this.hasItem('rusty_key') ? "The door is locked, but you have a key that might fit..." : "The heavy wooden door is firmly locked. You'll need to find a key.";
    } else if (choice.includes("Listen for echoes")) {
      response = "Your footsteps echo strangely here, as if the corridor extends much further than you can see.";
    } else if (choice.includes("Study the pulsing symbols")) {
      response = "The symbols pulse with a rhythmic blue light, almost like a heartbeat. They seem to react to your presence.";
    } else if (choice.includes("Approach the ornate pedestal")) {
      response = "The pedestal is made of white marble and covered in gold inlay. It radiates a sense of ancient power and importance.";
    } else if (choice.includes("Look up at the domed ceiling")) {
      response = "The ceiling is painted with constellations that seem to move and twinkle like real stars. It's breathtakingly beautiful.";
    } else if (choice.includes("Feel the mystical energy")) {
      response = "The air thrums with magical energy. You feel more alert and aware, as if the very atmosphere is charged with power.";
    } else if (choice.includes("Count the gold coins")) {
      response = "There are hundreds of gold coins scattered about! More wealth than you've ever seen in one place.";
    } else if (choice.includes("Examine the ornate treasure chests")) {
      response = "The chests are beautifully crafted and appear to be unlocked. They're filled with precious gems and jewelry.";
    } else if (choice.includes("Study the marble altar")) {
      response = "The altar is made of pure white marble with veins of gold running through it. It's clearly meant for something very special.";
    } else if (choice.includes("Search for hidden compartments")) {
      response = "You search carefully but find no hidden compartments. However, you do notice that the altar seems to be the focal point of the room.";
    } else if (choice.includes("Reflect on your journey")) {
      response = "You pause to consider how far you've come. This mysterious cave holds many secrets, and you're only beginning to uncover them.";
    } else if (choice.includes("Take a moment to rest")) {
      response = "You take a deep breath and gather your thoughts. The adventure continues, but it's good to pause and appreciate the mystery around you.";
    } else {
      response = "You contemplate your next move carefully.";
    }
    
    this.state.gameOutput.push(response);
    return response;
  }

  private showHelp(): string {
    return `Available commands:
    • look / l - Look around the current room
    • go [direction] - Move in a direction (north, south, east, west)
    • take [item] - Pick up an item
    • inventory / i - Show your inventory
    • use [item] - Use an item from your inventory
    • examine [item] - Examine an item closely
    • help - Show this help message
    
    You can also use shorthand: n, s, e, w for directions`;
  }

  private look(target?: string): string {
    const currentRoom = this.state.rooms[this.state.currentRoom];
    
    if (!target) {
      currentRoom.visited = true;
      let description = `${currentRoom.name}\n\n${currentRoom.description}`;
      
      if (currentRoom.items.length > 0) {
        description += `\n\nYou see: ${currentRoom.items.map(item => item.name).join(', ')}`;
      }
      
      const exits = Object.keys(currentRoom.exits);
      if (exits.length > 0) {
        description += `\n\nExits: ${exits.join(', ')}`;
      }
      
      return description;
    } else {
      return this.examineItem(target);
    }
  }

  private move(direction: string): string {
    const currentRoom = this.state.rooms[this.state.currentRoom];
    const exitRoom = currentRoom.exits[direction];
    
    if (!exitRoom) {
      return `You can't go ${direction} from here.`;
    }
    
    if (exitRoom === 'treasure_room' && !this.hasItem('rusty_key')) {
      return 'The door to the east is locked. You need a key to enter.';
    }
    
    this.state.currentRoom = exitRoom;
    return this.look();
  }

  private takeItem(itemName: string): string {
    const currentRoom = this.state.rooms[this.state.currentRoom];
    const itemIndex = currentRoom.items.findIndex(item => 
      item.name.toLowerCase().includes(itemName) || item.id.toLowerCase().includes(itemName)
    );
    
    if (itemIndex === -1) {
      return `There's no ${itemName} here.`;
    }
    
    const item = currentRoom.items[itemIndex];
    
    if (item.canTake === false) {
      return `You can't take the ${item.name}.`;
    }
    
    currentRoom.items.splice(itemIndex, 1);
    this.state.inventory.push(item);
    
    if (item.id === 'golden_chalice') {
      this.state.gameWon = true;
      this.state.gameOver = true;
      return `You take the ${item.name}. Congratulations! You've found the legendary Cup of Eternal Wisdom and won the game!`;
    }
    
    return `You take the ${item.name}.`;
  }

  private showInventory(): string {
    if (this.state.inventory.length === 0) {
      return 'Your inventory is empty.';
    }
    
    return `Inventory: ${this.state.inventory.map(item => item.name).join(', ')}`;
  }

  private useItem(itemName: string): string {
    const item = this.state.inventory.find(item => 
      item.name.toLowerCase().includes(itemName) || item.id.toLowerCase().includes(itemName)
    );
    
    if (!item) {
      return `You don't have a ${itemName}.`;
    }
    
    if (item.useMessage) {
      return item.useMessage;
    }
    
    return `You can't use the ${item.name} here.`;
  }

  private examineItem(itemName: string): string {
    const currentRoom = this.state.rooms[this.state.currentRoom];
    
    let item = currentRoom.items.find(item => 
      item.name.toLowerCase().includes(itemName) || item.id.toLowerCase().includes(itemName)
    );
    
    if (!item) {
      item = this.state.inventory.find(item => 
        item.name.toLowerCase().includes(itemName) || item.id.toLowerCase().includes(itemName)
      );
    }
    
    if (!item) {
      return `There's no ${itemName} to examine.`;
    }
    
    return item.description;
  }

  private hasItem(itemId: string): boolean {
    return this.state.inventory.some(item => item.id === itemId);
  }

  public resetGame(): void {
    this.state = this.initializeGame();
  }
}
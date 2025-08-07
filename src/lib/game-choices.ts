export function getAvailableChoicesForRoom(roomId: string): string[] {
  switch (roomId) {
    case 'day_one_morning':
      return [
        "Pick up the silver envelope and examine it",
        "Get dressed and head to breakfast as usual"
      ];
      
    case 'day_one_letter':
      return [
        "Break the seal and read the letter",
        "Leave the letter unopened and go to classes"
      ];
      
    case 'day_one_invitation':
      return [
        "Feel excited about this amazing opportunity",
        "Feel worried about what the trials might involve"
      ];
      
    case 'day_one_classes':
      return [
        "Confide in Maya about the mysterious envelope",
        "Deflect her concern and act like everything's fine"
      ];
      
    case 'day_one_courtyard_excited':
      return [
        "Approach Maya and share your excitement",
        "Explore the academy gardens to scout for tonight"
      ];
      
    case 'day_one_courtyard_nervous':
      return [
        "Seek comfort by talking to Maya",
        "Deal with your anxiety alone"
      ];
      
    case 'day_one_maya_excited':
      return [
        "Tell Maya everything about the trials",
        "Give her hints but keep some details secret"
      ];
      
    case 'day_one_maya_nervous':
      return [
        "Confide in Maya about your fears",
        "Put on a brave face and reassure her you're fine"
      ];
      
    case 'day_one_maya_told':
      return [
        "Accept Maya's help to prepare for the trial",
        "Thank her but insist on preparing alone"
      ];
      
    case 'day_one_preparation':
      return [
        "Feel confident and ready thanks to your preparation",
        "Still feel nervous despite all the preparation"
      ];
      
    case 'day_one_sunset_prepared':
      return [
        "Approach the trial with confidence in your abilities",
        "Remain humble despite your thorough preparation"
      ];
      
    case 'day_one_sunset_nervous':
      return [
        "Take deep breaths and try to center yourself",
        "Honestly admit your fears to Professor Blackthorne"
      ];
      
    case 'day_one_trial_confident':
      return [
        "Choose the Path of Shadows to confront your fears",
        "Choose the Path of Light to test your ideals"
      ];
      
    case 'day_one_path_shadows':
      return [
        "Acknowledge your shadow-self and accept all parts of yourself",
        "Fight against your shadow-self and reject its dark influence"
      ];
      
    case 'day_one_shadow_accepted':
      return [
        "Feel proud of your mature approach to the trial",
        "Remain humble and focus on what you've learned"
      ];
      
    case 'day_one_trial_complete_success':
      return [
        "Wake up feeling confident and ready for Day 2",
        "Wake up reflecting on yesterday's lessons before facing today"
      ];
      
    case 'day_two_morning_confident':
      return [
        "Boast to Maya about how well you handled the trial",
        "Share your success with Maya while acknowledging her help"
      ];
      
    case 'day_two_maya_boastful':
      return [
        "Notice Maya's concern and adjust your tone",
        "Continue boasting, not noticing her discomfort"
      ];
      
    case 'day_two_maya_confident_share':
      return [
        "Express gratitude and suggest partnering for today's trial too",
        "Feel confident enough to handle today's challenge independently"
      ];
      
    case 'day_two_maya_concern_noticed':
      return [
        "Commit to facing today's trial together as a team",
        "Express worry about what kind of temptation awaits"
      ];
      
    case 'day_two_partnership_renewed':
      return [
        "Spend the morning doing more research together",
        "Attend regular classes and prepare individually"
      ];
      
    case 'day_two_morning_preparation':
      return [
        "Feel confident and well-prepared after the research session",
        "Feel nervous despite all the preparation about tonight's trial"
      ];
      
    case 'day_two_midday_prepared':
      return [
        "Spend a calm afternoon reflecting on your values",
        "Have lunch together and continue discussing strategy"
      ];
      
    case 'day_two_afternoon_calm':
      return [
        "Head to the evening trial feeling centered and prepared",
        "Find Maya first to share your peaceful state of mind"
      ];
      
    case 'day_two_evening_prepared':
      return [
        "Tell Professor Blackthorne you're ready to face the Mirror of Desires",
        "Ask Professor Blackthorne more questions about what to expect"
      ];
      
    case 'day_two_trial_begins':
      return [
        "Focus on the codex—this knowledge could help you help others",
        "Focus on the struggling student—she needs help more than you need advancement"
      ];
      
    case 'day_two_trial_questions':
      return [
        "Thank him and say you understand what the trial requires",
        "Express worry about whether you can resist genuine temptation"
      ];
      
    case 'day_two_mirror_temptation':
      return [
        "Take the codex—you can use this knowledge to help many people",
        "Help the struggling student by convincing the owner to donate basic books"
      ];
      
    case 'day_two_generous_choice':
      return [
        "Feel proud that you chose to help others over helping yourself",
        "Feel humble about learning the value of generosity over gain"
      ];
      
    case 'day_two_trial_success':
      return [
        "Wake up Wednesday feeling confident about your pattern of good choices",
        "Wake up Wednesday reflecting thoughtfully on the lessons learned"
      ];
      
    case 'day_three_morning_proud':
      return [
        "Find Maya to share your success and plan for today's trial together",
        "Have breakfast alone while contemplating what illusions you might face"
      ];
      
    default:
      return [
        "Continue your story",
        "Reflect on your choices"
      ];
  }
}
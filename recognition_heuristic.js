/****************************** 
 * Recognition_Heuristic *
 ******************************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2025.1.1.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'recognition_heuristic';  // from the Builder filename that created this script
let expInfo = {
    'Student ID #': '',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(do_your_bestRoutineBegin());
flowScheduler.add(do_your_bestRoutineEachFrame());
flowScheduler.add(do_your_bestRoutineEnd());
flowScheduler.add(emailRoutineBegin());
flowScheduler.add(emailRoutineEachFrame());
flowScheduler.add(emailRoutineEnd());
flowScheduler.add(WelcomeRoutineBegin());
flowScheduler.add(WelcomeRoutineEachFrame());
flowScheduler.add(WelcomeRoutineEnd());
const trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trialsLoopBegin(trialsLoopScheduler));
flowScheduler.add(trialsLoopScheduler);
flowScheduler.add(trialsLoopEnd);


const task_deciderLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(task_deciderLoopBegin(task_deciderLoopScheduler));
flowScheduler.add(task_deciderLoopScheduler);
flowScheduler.add(task_deciderLoopEnd);





flowScheduler.add(post_quest2RoutineBegin());
flowScheduler.add(post_quest2RoutineEachFrame());
flowScheduler.add(post_quest2RoutineEnd());
flowScheduler.add(post_questRoutineBegin());
flowScheduler.add(post_questRoutineEachFrame());
flowScheduler.add(post_questRoutineEnd());
flowScheduler.add(cheaterRoutineBegin());
flowScheduler.add(cheaterRoutineEachFrame());
flowScheduler.add(cheaterRoutineEnd());
flowScheduler.add(thank_youRoutineBegin());
flowScheduler.add(thank_youRoutineEachFrame());
flowScheduler.add(thank_youRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your participation, you may now leave the page', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your participation, you may now leave the page', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'task_decider.xlsx', 'path': 'task_decider.xlsx'},
    {'name': 'high_global_city_pairs.xlsx', 'path': 'high_global_city_pairs.xlsx'},
    {'name': 'low_global_city_pairs.xlsx', 'path': 'low_global_city_pairs.xlsx'},
    {'name': 'italy_high_city_pairs.xlsx', 'path': 'italy_high_city_pairs.xlsx'},
    {'name': 'italy_low_alpha_height_pairs.xlsx', 'path': 'italy_low_alpha_height_pairs.xlsx'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.DATA);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2025.1.1';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var do_your_bestClock;
var do_your_best_text;
var key_resp;
var emailClock;
var email_text;
var email_input;
var key_resp_4;
var WelcomeClock;
var welcome_text;
var wel_key_resp;
var recognitionClock;
var city_text;
var rec_button;
var no_rec_button;
var city_size_instructionClock;
var city_instr_text;
var city_instr_key_resp;
var city_size_taskClock;
var text;
var choice_a_button;
var choice_b_button;
var post_quest2Clock;
var textbox_2;
var key_resp_3;
var post2_text_2;
var post_questClock;
var key_resp_2;
var post_text_2;
var slider;
var cheaterClock;
var cheater_text;
var cheat_button1;
var cheat_button2;
var thank_youClock;
var thank_you_txt;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "do_your_best"
  do_your_bestClock = new util.Clock();
  do_your_best_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'do_your_best_text',
    text: 'Please give your full effort on this task! Also, it is EXTREMELY important that you do not close the browser or press the back button. If you do, you will lose your progress and be unable to complete the study. Do not look up answers to questions on google or use any other outside assistance to help you. Your answer selection should solely be based on what YOU believe to be the correct answer. This study should take approximately 1 hour.\n\nOnce you acknowledge that you have read and understand the previous message, please press the spacebar.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "email"
  emailClock = new util.Clock();
  email_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'email_text',
    text: 'Please provide your Net ID below. After data collection this information will be removed from the data before any findings are released. Please hit enter once you have finished.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.2], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  email_input = new visual.TextBox({
    win: psychoJS.window,
    name: 'email_input',
    text: '',
    placeholder: 'Type Net ID here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: true,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  key_resp_4 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "Welcome"
  WelcomeClock = new util.Clock();
  welcome_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'welcome_text',
    text: 'Thank you for participation in our study!\n\nTo begin, we will present you with a list of cities. You will be tasked with clicking either a "recognize" or "do not recognize" button based on whether or not you personally recognize the city. When you are ready to begin please hit the space bar.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  wel_key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "recognition"
  recognitionClock = new util.Clock();
  city_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'city_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.2], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  rec_button = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'rec_button',
    text: 'Recognize',
    font: 'Arvo',
    pos: [(- 0.3), (- 0.2)],
    size: [0.35, 0.35],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'white',
    fillColor: 'darkgrey',
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -1,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  rec_button.clock = new util.Clock();
  
  no_rec_button = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'no_rec_button',
    text: 'Do not recognize',
    font: 'Arvo',
    pos: [0.3, (- 0.2)],
    size: [0.35, 0.35],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'white',
    fillColor: 'darkgrey',
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -2,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  no_rec_button.clock = new util.Clock();
  
  // Initialize components for Routine "city_size_instruction"
  city_size_instructionClock = new util.Clock();
  city_instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'city_instr_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  city_instr_key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "city_size_task"
  city_size_taskClock = new util.Clock();
  text = new visual.TextStim({
    win: psychoJS.window,
    name: 'text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.3], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  choice_a_button = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'choice_a_button',
    text: '',
    font: 'Arvo',
    pos: [0.35, (- 0.2)],
    size: [0.5, 0.5],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'white',
    fillColor: 'darkgrey',
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -1,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  choice_a_button.clock = new util.Clock();
  
  choice_b_button = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'choice_b_button',
    text: '',
    font: 'Arvo',
    pos: [(- 0.35), (- 0.2)],
    size: [0.5, 0.5],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'white',
    fillColor: 'darkgrey',
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -2,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  choice_b_button.clock = new util.Clock();
  
  // Initialize components for Routine "post_quest2"
  post_quest2Clock = new util.Clock();
  textbox_2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'textbox_2',
    text: '',
    placeholder: 'Type Here',
    font: 'Arial',
    pos: [0, (- 0.2)], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: true,
    multiline: true,
    anchor: 'center',
    depth: 0.0 
  });
  
  key_resp_3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  post2_text_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'post2_text_2',
    text: 'Please list any strategies you used consistently throughout the second half of the study (for example; "I relied on recognition", "I knew one city and made every judgement based on that one city", or "I just guessed". When you are ready to move on please hit enter or return.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.2], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  // Initialize components for Routine "post_quest"
  post_questClock = new util.Clock();
  key_resp_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  post_text_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'post_text_2',
    text: 'What percentage of trials do you think the city you recognized was the correct response? Please indicate a number between 0 (was always wrong) and 100 (always correct). For reference, 50 percent would indicate the cue was not better than chance, which means anything below that means it was actively hurting your accuracy. After you have input your answer please hit enter or return.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.15], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  slider = new visual.Slider({
    win: psychoJS.window, name: 'slider',
    startValue: undefined,
    size: [1.0, 0.1], pos: [0, (- 0.25)], ori: 0.0, units: psychoJS.window.units,
    labels: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], fontSize: 0.05, ticks: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
    granularity: 0.0, style: ["SLIDER"],
    color: new util.Color('LightGray'), markerColor: new util.Color('Red'), lineColor: new util.Color('White'), 
    opacity: undefined, fontFamily: 'Open Sans', bold: true, italic: false, depth: -2, 
    flip: false,
  });
  
  // Initialize components for Routine "cheater"
  cheaterClock = new util.Clock();
  cheater_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'cheater_text',
    text: 'Did you cheat or do anything that was made explicitly clear was not acceptable at the beginning of the task? You will not lose credit for saying yes, however we need to know for data quality.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.2], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  cheat_button1 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'cheat_button1',
    text: 'I cheated',
    font: 'Arvo',
    pos: [(- 0.3), (- 0.2)],
    size: [0.5, 0.5],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'white',
    fillColor: 'darkgrey',
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -1,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  cheat_button1.clock = new util.Clock();
  
  cheat_button2 = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'cheat_button2',
    text: 'I did not cheat',
    font: 'Arvo',
    pos: [0.3, (- 0.2)],
    size: [0.5, 0.5],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'white',
    fillColor: 'darkgrey',
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -2,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  cheat_button2.clock = new util.Clock();
  
  // Initialize components for Routine "thank_you"
  thank_youClock = new util.Clock();
  thank_you_txt = new visual.TextStim({
    win: psychoJS.window,
    name: 'thank_you_txt',
    text: 'Please wait while we save the results...',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var do_your_bestMaxDurationReached;
var _key_resp_allKeys;
var do_your_bestMaxDuration;
var do_your_bestComponents;
function do_your_bestRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'do_your_best' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    do_your_bestClock.reset();
    routineTimer.reset();
    do_your_bestMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
    psychoJS.experiment.addData('do_your_best.started', globalClock.getTime());
    do_your_bestMaxDuration = null
    // keep track of which components have finished
    do_your_bestComponents = [];
    do_your_bestComponents.push(do_your_best_text);
    do_your_bestComponents.push(key_resp);
    
    for (const thisComponent of do_your_bestComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function do_your_bestRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'do_your_best' ---
    // get current time
    t = do_your_bestClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *do_your_best_text* updates
    if (t >= 0.0 && do_your_best_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      do_your_best_text.tStart = t;  // (not accounting for frame time here)
      do_your_best_text.frameNStart = frameN;  // exact frame index
      
      do_your_best_text.setAutoDraw(true);
    }
    
    
    // if do_your_best_text is active this frame...
    if (do_your_best_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp* updates
    if (t >= 0.0 && key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp.tStart = t;  // (not accounting for frame time here)
      key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp.clearEvents(); });
    }
    
    // if key_resp is active this frame...
    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({keyList: 'space', waitRelease: false});
      _key_resp_allKeys = _key_resp_allKeys.concat(theseKeys);
      if (_key_resp_allKeys.length > 0) {
        key_resp.keys = _key_resp_allKeys[_key_resp_allKeys.length - 1].name;  // just the last key pressed
        key_resp.rt = _key_resp_allKeys[_key_resp_allKeys.length - 1].rt;
        key_resp.duration = _key_resp_allKeys[_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of do_your_bestComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function do_your_bestRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'do_your_best' ---
    for (const thisComponent of do_your_bestComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('do_your_best.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp.corr, level);
    }
    psychoJS.experiment.addData('key_resp.keys', key_resp.keys);
    if (typeof key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp.rt', key_resp.rt);
        psychoJS.experiment.addData('key_resp.duration', key_resp.duration);
        routineTimer.reset();
        }
    
    key_resp.stop();
    // the Routine "do_your_best" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var emailMaxDurationReached;
var _key_resp_4_allKeys;
var emailMaxDuration;
var emailComponents;
function emailRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'email' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    emailClock.reset();
    routineTimer.reset();
    emailMaxDurationReached = false;
    // update component parameters for each repeat
    email_input.setText('');
    email_input.refresh();
    key_resp_4.keys = undefined;
    key_resp_4.rt = undefined;
    _key_resp_4_allKeys = [];
    psychoJS.experiment.addData('email.started', globalClock.getTime());
    emailMaxDuration = null
    // keep track of which components have finished
    emailComponents = [];
    emailComponents.push(email_text);
    emailComponents.push(email_input);
    emailComponents.push(key_resp_4);
    
    for (const thisComponent of emailComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function emailRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'email' ---
    // get current time
    t = emailClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *email_text* updates
    if (t >= 0.0 && email_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      email_text.tStart = t;  // (not accounting for frame time here)
      email_text.frameNStart = frameN;  // exact frame index
      
      email_text.setAutoDraw(true);
    }
    
    
    // if email_text is active this frame...
    if (email_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *email_input* updates
    if (t >= 0.0 && email_input.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      email_input.tStart = t;  // (not accounting for frame time here)
      email_input.frameNStart = frameN;  // exact frame index
      
      email_input.setAutoDraw(true);
    }
    
    
    // if email_input is active this frame...
    if (email_input.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_4* updates
    if (t >= 0.0 && key_resp_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_4.tStart = t;  // (not accounting for frame time here)
      key_resp_4.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_4.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_4.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_4.clearEvents(); });
    }
    
    // if key_resp_4 is active this frame...
    if (key_resp_4.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_4.getKeys({keyList: ['enter','return'], waitRelease: false});
      _key_resp_4_allKeys = _key_resp_4_allKeys.concat(theseKeys);
      if (_key_resp_4_allKeys.length > 0) {
        key_resp_4.keys = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].name;  // just the last key pressed
        key_resp_4.rt = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].rt;
        key_resp_4.duration = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of emailComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function emailRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'email' ---
    for (const thisComponent of emailComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('email.stopped', globalClock.getTime());
    psychoJS.experiment.addData('email_input.text',email_input.text)
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_4.corr, level);
    }
    psychoJS.experiment.addData('key_resp_4.keys', key_resp_4.keys);
    if (typeof key_resp_4.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_4.rt', key_resp_4.rt);
        psychoJS.experiment.addData('key_resp_4.duration', key_resp_4.duration);
        routineTimer.reset();
        }
    
    key_resp_4.stop();
    // the Routine "email" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var WelcomeMaxDurationReached;
var _wel_key_resp_allKeys;
var WelcomeMaxDuration;
var WelcomeComponents;
function WelcomeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Welcome' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    WelcomeClock.reset();
    routineTimer.reset();
    WelcomeMaxDurationReached = false;
    // update component parameters for each repeat
    wel_key_resp.keys = undefined;
    wel_key_resp.rt = undefined;
    _wel_key_resp_allKeys = [];
    psychoJS.experiment.addData('Welcome.started', globalClock.getTime());
    WelcomeMaxDuration = null
    // keep track of which components have finished
    WelcomeComponents = [];
    WelcomeComponents.push(welcome_text);
    WelcomeComponents.push(wel_key_resp);
    
    for (const thisComponent of WelcomeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function WelcomeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Welcome' ---
    // get current time
    t = WelcomeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *welcome_text* updates
    if (t >= 0.0 && welcome_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome_text.tStart = t;  // (not accounting for frame time here)
      welcome_text.frameNStart = frameN;  // exact frame index
      
      welcome_text.setAutoDraw(true);
    }
    
    
    // if welcome_text is active this frame...
    if (welcome_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *wel_key_resp* updates
    if (t >= 0.0 && wel_key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      wel_key_resp.tStart = t;  // (not accounting for frame time here)
      wel_key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { wel_key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { wel_key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { wel_key_resp.clearEvents(); });
    }
    
    // if wel_key_resp is active this frame...
    if (wel_key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = wel_key_resp.getKeys({keyList: 'space', waitRelease: false});
      _wel_key_resp_allKeys = _wel_key_resp_allKeys.concat(theseKeys);
      if (_wel_key_resp_allKeys.length > 0) {
        wel_key_resp.keys = _wel_key_resp_allKeys[_wel_key_resp_allKeys.length - 1].name;  // just the last key pressed
        wel_key_resp.rt = _wel_key_resp_allKeys[_wel_key_resp_allKeys.length - 1].rt;
        wel_key_resp.duration = _wel_key_resp_allKeys[_wel_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of WelcomeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function WelcomeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Welcome' ---
    for (const thisComponent of WelcomeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('Welcome.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(wel_key_resp.corr, level);
    }
    psychoJS.experiment.addData('wel_key_resp.keys', wel_key_resp.keys);
    if (typeof wel_key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('wel_key_resp.rt', wel_key_resp.rt);
        psychoJS.experiment.addData('wel_key_resp.duration', wel_key_resp.duration);
        routineTimer.reset();
        }
    
    wel_key_resp.stop();
    // the Routine "Welcome" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var trials;
function trialsLoopBegin(trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'C:/Users/derek/OneDrive/Desktop/School/Grad School/First Year/Research Projects/Memory overwrites heuristic use/recog_conditions.xlsx',
      seed: undefined, name: 'trials'
    });
    psychoJS.experiment.addLoop(trials); // add the loop to the experiment
    currentLoop = trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial of trials) {
      snapshot = trials.getSnapshot();
      trialsLoopScheduler.add(importConditions(snapshot));
      trialsLoopScheduler.add(recognitionRoutineBegin(snapshot));
      trialsLoopScheduler.add(recognitionRoutineEachFrame());
      trialsLoopScheduler.add(recognitionRoutineEnd(snapshot));
      trialsLoopScheduler.add(trialsLoopEndIteration(trialsLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var task_decider;
function task_deciderLoopBegin(task_deciderLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    task_decider = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: TrialHandler.importConditions(psychoJS.serverManager, 'task_decider.xlsx', [np.random.choice(4)]),
      seed: undefined, name: 'task_decider'
    });
    psychoJS.experiment.addLoop(task_decider); // add the loop to the experiment
    currentLoop = task_decider;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTask_decider of task_decider) {
      snapshot = task_decider.getSnapshot();
      task_deciderLoopScheduler.add(importConditions(snapshot));
      task_deciderLoopScheduler.add(city_size_instructionRoutineBegin(snapshot));
      task_deciderLoopScheduler.add(city_size_instructionRoutineEachFrame());
      task_deciderLoopScheduler.add(city_size_instructionRoutineEnd(snapshot));
      const trials_sizeLoopScheduler = new Scheduler(psychoJS);
      task_deciderLoopScheduler.add(trials_sizeLoopBegin(trials_sizeLoopScheduler, snapshot));
      task_deciderLoopScheduler.add(trials_sizeLoopScheduler);
      task_deciderLoopScheduler.add(trials_sizeLoopEnd);
      task_deciderLoopScheduler.add(task_deciderLoopEndIteration(task_deciderLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


var trials_size;
function trials_sizeLoopBegin(trials_sizeLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_size = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: conditions,
      seed: undefined, name: 'trials_size'
    });
    psychoJS.experiment.addLoop(trials_size); // add the loop to the experiment
    currentLoop = trials_size;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrials_size of trials_size) {
      snapshot = trials_size.getSnapshot();
      trials_sizeLoopScheduler.add(importConditions(snapshot));
      trials_sizeLoopScheduler.add(city_size_taskRoutineBegin(snapshot));
      trials_sizeLoopScheduler.add(city_size_taskRoutineEachFrame());
      trials_sizeLoopScheduler.add(city_size_taskRoutineEnd(snapshot));
      trials_sizeLoopScheduler.add(trials_sizeLoopEndIteration(trials_sizeLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trials_sizeLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_size);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trials_sizeLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


async function task_deciderLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(task_decider);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function task_deciderLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var recognitionMaxDurationReached;
var recognitionMaxDuration;
var recognitionComponents;
function recognitionRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'recognition' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    recognitionClock.reset();
    routineTimer.reset();
    recognitionMaxDurationReached = false;
    // update component parameters for each repeat
    city_text.setText(city);
    // reset rec_button to account for continued clicks & clear times on/off
    rec_button.reset()
    // reset no_rec_button to account for continued clicks & clear times on/off
    no_rec_button.reset()
    psychoJS.experiment.addData('recognition.started', globalClock.getTime());
    recognitionMaxDuration = null
    // keep track of which components have finished
    recognitionComponents = [];
    recognitionComponents.push(city_text);
    recognitionComponents.push(rec_button);
    recognitionComponents.push(no_rec_button);
    
    for (const thisComponent of recognitionComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function recognitionRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'recognition' ---
    // get current time
    t = recognitionClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *city_text* updates
    if (t >= 0.0 && city_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      city_text.tStart = t;  // (not accounting for frame time here)
      city_text.frameNStart = frameN;  // exact frame index
      
      city_text.setAutoDraw(true);
    }
    
    
    // if city_text is active this frame...
    if (city_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *rec_button* updates
    if (t >= 0 && rec_button.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rec_button.tStart = t;  // (not accounting for frame time here)
      rec_button.frameNStart = frameN;  // exact frame index
      
      rec_button.setAutoDraw(true);
    }
    
    
    // if rec_button is active this frame...
    if (rec_button.status === PsychoJS.Status.STARTED) {
    }
    
    if (rec_button.status === PsychoJS.Status.STARTED) {
      // check whether rec_button has been pressed
      if (rec_button.isClicked) {
        if (!rec_button.wasClicked) {
          // store time of first click
          rec_button.timesOn.push(rec_button.clock.getTime());
          // store time clicked until
          rec_button.timesOff.push(rec_button.clock.getTime());
        } else {
          // update time clicked until;
          rec_button.timesOff[rec_button.timesOff.length - 1] = rec_button.clock.getTime();
        }
        if (!rec_button.wasClicked) {
          // end routine when rec_button is clicked
          continueRoutine = false;
          
        }
        // if rec_button is still clicked next frame, it is not a new click
        rec_button.wasClicked = true;
      } else {
        // if rec_button is clicked next frame, it is a new click
        rec_button.wasClicked = false;
      }
    } else {
      // keep clock at 0 if rec_button hasn't started / has finished
      rec_button.clock.reset();
      // if rec_button is clicked next frame, it is a new click
      rec_button.wasClicked = false;
    }
    
    // *no_rec_button* updates
    if (t >= 0 && no_rec_button.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      no_rec_button.tStart = t;  // (not accounting for frame time here)
      no_rec_button.frameNStart = frameN;  // exact frame index
      
      no_rec_button.setAutoDraw(true);
    }
    
    
    // if no_rec_button is active this frame...
    if (no_rec_button.status === PsychoJS.Status.STARTED) {
    }
    
    if (no_rec_button.status === PsychoJS.Status.STARTED) {
      // check whether no_rec_button has been pressed
      if (no_rec_button.isClicked) {
        if (!no_rec_button.wasClicked) {
          // store time of first click
          no_rec_button.timesOn.push(no_rec_button.clock.getTime());
          // store time clicked until
          no_rec_button.timesOff.push(no_rec_button.clock.getTime());
        } else {
          // update time clicked until;
          no_rec_button.timesOff[no_rec_button.timesOff.length - 1] = no_rec_button.clock.getTime();
        }
        if (!no_rec_button.wasClicked) {
          // end routine when no_rec_button is clicked
          continueRoutine = false;
          
        }
        // if no_rec_button is still clicked next frame, it is not a new click
        no_rec_button.wasClicked = true;
      } else {
        // if no_rec_button is clicked next frame, it is a new click
        no_rec_button.wasClicked = false;
      }
    } else {
      // keep clock at 0 if no_rec_button hasn't started / has finished
      no_rec_button.clock.reset();
      // if no_rec_button is clicked next frame, it is a new click
      no_rec_button.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of recognitionComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function recognitionRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'recognition' ---
    for (const thisComponent of recognitionComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('recognition.stopped', globalClock.getTime());
    psychoJS.experiment.addData('rec_button.numClicks', rec_button.numClicks);
    psychoJS.experiment.addData('rec_button.timesOn', rec_button.timesOn);
    psychoJS.experiment.addData('rec_button.timesOff', rec_button.timesOff);
    psychoJS.experiment.addData('no_rec_button.numClicks', no_rec_button.numClicks);
    psychoJS.experiment.addData('no_rec_button.timesOn', no_rec_button.timesOn);
    psychoJS.experiment.addData('no_rec_button.timesOff', no_rec_button.timesOff);
    // the Routine "recognition" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var city_size_instructionMaxDurationReached;
var _city_instr_key_resp_allKeys;
var city_size_instructionMaxDuration;
var city_size_instructionComponents;
function city_size_instructionRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'city_size_instruction' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    city_size_instructionClock.reset();
    routineTimer.reset();
    city_size_instructionMaxDurationReached = false;
    // update component parameters for each repeat
    city_instr_text.setText(intro_long);
    city_instr_key_resp.keys = undefined;
    city_instr_key_resp.rt = undefined;
    _city_instr_key_resp_allKeys = [];
    psychoJS.experiment.addData('city_size_instruction.started', globalClock.getTime());
    city_size_instructionMaxDuration = null
    // keep track of which components have finished
    city_size_instructionComponents = [];
    city_size_instructionComponents.push(city_instr_text);
    city_size_instructionComponents.push(city_instr_key_resp);
    
    for (const thisComponent of city_size_instructionComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function city_size_instructionRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'city_size_instruction' ---
    // get current time
    t = city_size_instructionClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *city_instr_text* updates
    if (t >= 0.0 && city_instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      city_instr_text.tStart = t;  // (not accounting for frame time here)
      city_instr_text.frameNStart = frameN;  // exact frame index
      
      city_instr_text.setAutoDraw(true);
    }
    
    
    // if city_instr_text is active this frame...
    if (city_instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *city_instr_key_resp* updates
    if (t >= 0.0 && city_instr_key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      city_instr_key_resp.tStart = t;  // (not accounting for frame time here)
      city_instr_key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { city_instr_key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { city_instr_key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { city_instr_key_resp.clearEvents(); });
    }
    
    // if city_instr_key_resp is active this frame...
    if (city_instr_key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = city_instr_key_resp.getKeys({keyList: 'space', waitRelease: false});
      _city_instr_key_resp_allKeys = _city_instr_key_resp_allKeys.concat(theseKeys);
      if (_city_instr_key_resp_allKeys.length > 0) {
        city_instr_key_resp.keys = _city_instr_key_resp_allKeys[_city_instr_key_resp_allKeys.length - 1].name;  // just the last key pressed
        city_instr_key_resp.rt = _city_instr_key_resp_allKeys[_city_instr_key_resp_allKeys.length - 1].rt;
        city_instr_key_resp.duration = _city_instr_key_resp_allKeys[_city_instr_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of city_size_instructionComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function city_size_instructionRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'city_size_instruction' ---
    for (const thisComponent of city_size_instructionComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('city_size_instruction.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(city_instr_key_resp.corr, level);
    }
    psychoJS.experiment.addData('city_instr_key_resp.keys', city_instr_key_resp.keys);
    if (typeof city_instr_key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('city_instr_key_resp.rt', city_instr_key_resp.rt);
        psychoJS.experiment.addData('city_instr_key_resp.duration', city_instr_key_resp.duration);
        routineTimer.reset();
        }
    
    city_instr_key_resp.stop();
    // the Routine "city_size_instruction" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var city_size_taskMaxDurationReached;
var city_size_taskMaxDuration;
var city_size_taskComponents;
function city_size_taskRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'city_size_task' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    city_size_taskClock.reset();
    routineTimer.reset();
    city_size_taskMaxDurationReached = false;
    // update component parameters for each repeat
    text.setText(intro_short);
    choice_a_button.setText(cityA);
    // reset choice_a_button to account for continued clicks & clear times on/off
    choice_a_button.reset()
    choice_b_button.setText(cityB);
    // reset choice_b_button to account for continued clicks & clear times on/off
    choice_b_button.reset()
    psychoJS.experiment.addData('city_size_task.started', globalClock.getTime());
    city_size_taskMaxDuration = null
    // keep track of which components have finished
    city_size_taskComponents = [];
    city_size_taskComponents.push(text);
    city_size_taskComponents.push(choice_a_button);
    city_size_taskComponents.push(choice_b_button);
    
    for (const thisComponent of city_size_taskComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function city_size_taskRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'city_size_task' ---
    // get current time
    t = city_size_taskClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text* updates
    if (t >= 0.0 && text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text.tStart = t;  // (not accounting for frame time here)
      text.frameNStart = frameN;  // exact frame index
      
      text.setAutoDraw(true);
    }
    
    
    // if text is active this frame...
    if (text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choice_a_button* updates
    if (t >= 0 && choice_a_button.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choice_a_button.tStart = t;  // (not accounting for frame time here)
      choice_a_button.frameNStart = frameN;  // exact frame index
      
      choice_a_button.setAutoDraw(true);
    }
    
    
    // if choice_a_button is active this frame...
    if (choice_a_button.status === PsychoJS.Status.STARTED) {
    }
    
    if (choice_a_button.status === PsychoJS.Status.STARTED) {
      // check whether choice_a_button has been pressed
      if (choice_a_button.isClicked) {
        if (!choice_a_button.wasClicked) {
          // store time of first click
          choice_a_button.timesOn.push(choice_a_button.clock.getTime());
          // store time clicked until
          choice_a_button.timesOff.push(choice_a_button.clock.getTime());
        } else {
          // update time clicked until;
          choice_a_button.timesOff[choice_a_button.timesOff.length - 1] = choice_a_button.clock.getTime();
        }
        if (!choice_a_button.wasClicked) {
          // end routine when choice_a_button is clicked
          continueRoutine = false;
          
        }
        // if choice_a_button is still clicked next frame, it is not a new click
        choice_a_button.wasClicked = true;
      } else {
        // if choice_a_button is clicked next frame, it is a new click
        choice_a_button.wasClicked = false;
      }
    } else {
      // keep clock at 0 if choice_a_button hasn't started / has finished
      choice_a_button.clock.reset();
      // if choice_a_button is clicked next frame, it is a new click
      choice_a_button.wasClicked = false;
    }
    
    // *choice_b_button* updates
    if (t >= 0 && choice_b_button.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choice_b_button.tStart = t;  // (not accounting for frame time here)
      choice_b_button.frameNStart = frameN;  // exact frame index
      
      choice_b_button.setAutoDraw(true);
    }
    
    
    // if choice_b_button is active this frame...
    if (choice_b_button.status === PsychoJS.Status.STARTED) {
    }
    
    if (choice_b_button.status === PsychoJS.Status.STARTED) {
      // check whether choice_b_button has been pressed
      if (choice_b_button.isClicked) {
        if (!choice_b_button.wasClicked) {
          // store time of first click
          choice_b_button.timesOn.push(choice_b_button.clock.getTime());
          // store time clicked until
          choice_b_button.timesOff.push(choice_b_button.clock.getTime());
        } else {
          // update time clicked until;
          choice_b_button.timesOff[choice_b_button.timesOff.length - 1] = choice_b_button.clock.getTime();
        }
        if (!choice_b_button.wasClicked) {
          // end routine when choice_b_button is clicked
          continueRoutine = false;
          
        }
        // if choice_b_button is still clicked next frame, it is not a new click
        choice_b_button.wasClicked = true;
      } else {
        // if choice_b_button is clicked next frame, it is a new click
        choice_b_button.wasClicked = false;
      }
    } else {
      // keep clock at 0 if choice_b_button hasn't started / has finished
      choice_b_button.clock.reset();
      // if choice_b_button is clicked next frame, it is a new click
      choice_b_button.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of city_size_taskComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function city_size_taskRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'city_size_task' ---
    for (const thisComponent of city_size_taskComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('city_size_task.stopped', globalClock.getTime());
    psychoJS.experiment.addData('choice_a_button.numClicks', choice_a_button.numClicks);
    psychoJS.experiment.addData('choice_a_button.timesOn', choice_a_button.timesOn);
    psychoJS.experiment.addData('choice_a_button.timesOff', choice_a_button.timesOff);
    psychoJS.experiment.addData('choice_b_button.numClicks', choice_b_button.numClicks);
    psychoJS.experiment.addData('choice_b_button.timesOn', choice_b_button.timesOn);
    psychoJS.experiment.addData('choice_b_button.timesOff', choice_b_button.timesOff);
    // the Routine "city_size_task" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var post_quest2MaxDurationReached;
var _key_resp_3_allKeys;
var post_quest2MaxDuration;
var post_quest2Components;
function post_quest2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'post_quest2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    post_quest2Clock.reset();
    routineTimer.reset();
    post_quest2MaxDurationReached = false;
    // update component parameters for each repeat
    textbox_2.setText('');
    textbox_2.refresh();
    key_resp_3.keys = undefined;
    key_resp_3.rt = undefined;
    _key_resp_3_allKeys = [];
    psychoJS.experiment.addData('post_quest2.started', globalClock.getTime());
    post_quest2MaxDuration = null
    // keep track of which components have finished
    post_quest2Components = [];
    post_quest2Components.push(textbox_2);
    post_quest2Components.push(key_resp_3);
    post_quest2Components.push(post2_text_2);
    
    for (const thisComponent of post_quest2Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function post_quest2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'post_quest2' ---
    // get current time
    t = post_quest2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *textbox_2* updates
    if (t >= 0.0 && textbox_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textbox_2.tStart = t;  // (not accounting for frame time here)
      textbox_2.frameNStart = frameN;  // exact frame index
      
      textbox_2.setAutoDraw(true);
    }
    
    
    // if textbox_2 is active this frame...
    if (textbox_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_3* updates
    if (t >= 2.5 && key_resp_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_3.tStart = t;  // (not accounting for frame time here)
      key_resp_3.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_3.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.clearEvents(); });
    }
    
    // if key_resp_3 is active this frame...
    if (key_resp_3.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_3.getKeys({keyList: ['enter','return'], waitRelease: false});
      _key_resp_3_allKeys = _key_resp_3_allKeys.concat(theseKeys);
      if (_key_resp_3_allKeys.length > 0) {
        key_resp_3.keys = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].name;  // just the last key pressed
        key_resp_3.rt = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].rt;
        key_resp_3.duration = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *post2_text_2* updates
    if (t >= 0.0 && post2_text_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      post2_text_2.tStart = t;  // (not accounting for frame time here)
      post2_text_2.frameNStart = frameN;  // exact frame index
      
      post2_text_2.setAutoDraw(true);
    }
    
    
    // if post2_text_2 is active this frame...
    if (post2_text_2.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of post_quest2Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function post_quest2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'post_quest2' ---
    for (const thisComponent of post_quest2Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('post_quest2.stopped', globalClock.getTime());
    psychoJS.experiment.addData('textbox_2.text',textbox_2.text)
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_3.corr, level);
    }
    psychoJS.experiment.addData('key_resp_3.keys', key_resp_3.keys);
    if (typeof key_resp_3.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_3.rt', key_resp_3.rt);
        psychoJS.experiment.addData('key_resp_3.duration', key_resp_3.duration);
        routineTimer.reset();
        }
    
    key_resp_3.stop();
    // the Routine "post_quest2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var post_questMaxDurationReached;
var _key_resp_2_allKeys;
var post_questMaxDuration;
var post_questComponents;
function post_questRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'post_quest' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    post_questClock.reset();
    routineTimer.reset();
    post_questMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_2.keys = undefined;
    key_resp_2.rt = undefined;
    _key_resp_2_allKeys = [];
    slider.reset()
    psychoJS.experiment.addData('post_quest.started', globalClock.getTime());
    post_questMaxDuration = null
    // keep track of which components have finished
    post_questComponents = [];
    post_questComponents.push(key_resp_2);
    post_questComponents.push(post_text_2);
    post_questComponents.push(slider);
    
    for (const thisComponent of post_questComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function post_questRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'post_quest' ---
    // get current time
    t = post_questClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *key_resp_2* updates
    if (t >= 1.0 && key_resp_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_2.tStart = t;  // (not accounting for frame time here)
      key_resp_2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_2.clearEvents(); });
    }
    
    // if key_resp_2 is active this frame...
    if (key_resp_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_2.getKeys({keyList: ['space','return'], waitRelease: false});
      _key_resp_2_allKeys = _key_resp_2_allKeys.concat(theseKeys);
      if (_key_resp_2_allKeys.length > 0) {
        key_resp_2.keys = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].name;  // just the last key pressed
        key_resp_2.rt = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].rt;
        key_resp_2.duration = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *post_text_2* updates
    if (t >= 0.0 && post_text_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      post_text_2.tStart = t;  // (not accounting for frame time here)
      post_text_2.frameNStart = frameN;  // exact frame index
      
      post_text_2.setAutoDraw(true);
    }
    
    
    // if post_text_2 is active this frame...
    if (post_text_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *slider* updates
    if (t >= 0.0 && slider.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      slider.tStart = t;  // (not accounting for frame time here)
      slider.frameNStart = frameN;  // exact frame index
      
      slider.setAutoDraw(true);
    }
    
    
    // if slider is active this frame...
    if (slider.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of post_questComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function post_questRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'post_quest' ---
    for (const thisComponent of post_questComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('post_quest.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_2.corr, level);
    }
    psychoJS.experiment.addData('key_resp_2.keys', key_resp_2.keys);
    if (typeof key_resp_2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_2.rt', key_resp_2.rt);
        psychoJS.experiment.addData('key_resp_2.duration', key_resp_2.duration);
        routineTimer.reset();
        }
    
    key_resp_2.stop();
    psychoJS.experiment.addData('slider.response', slider.getRating());
    psychoJS.experiment.addData('slider.rt', slider.getRT());
    // the Routine "post_quest" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var cheaterMaxDurationReached;
var cheaterMaxDuration;
var cheaterComponents;
function cheaterRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'cheater' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    cheaterClock.reset();
    routineTimer.reset();
    cheaterMaxDurationReached = false;
    // update component parameters for each repeat
    // reset cheat_button1 to account for continued clicks & clear times on/off
    cheat_button1.reset()
    // reset cheat_button2 to account for continued clicks & clear times on/off
    cheat_button2.reset()
    psychoJS.experiment.addData('cheater.started', globalClock.getTime());
    cheaterMaxDuration = null
    // keep track of which components have finished
    cheaterComponents = [];
    cheaterComponents.push(cheater_text);
    cheaterComponents.push(cheat_button1);
    cheaterComponents.push(cheat_button2);
    
    for (const thisComponent of cheaterComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function cheaterRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'cheater' ---
    // get current time
    t = cheaterClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *cheater_text* updates
    if (t >= 0.0 && cheater_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      cheater_text.tStart = t;  // (not accounting for frame time here)
      cheater_text.frameNStart = frameN;  // exact frame index
      
      cheater_text.setAutoDraw(true);
    }
    
    
    // if cheater_text is active this frame...
    if (cheater_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *cheat_button1* updates
    if (t >= 0 && cheat_button1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      cheat_button1.tStart = t;  // (not accounting for frame time here)
      cheat_button1.frameNStart = frameN;  // exact frame index
      
      cheat_button1.setAutoDraw(true);
    }
    
    
    // if cheat_button1 is active this frame...
    if (cheat_button1.status === PsychoJS.Status.STARTED) {
    }
    
    if (cheat_button1.status === PsychoJS.Status.STARTED) {
      // check whether cheat_button1 has been pressed
      if (cheat_button1.isClicked) {
        if (!cheat_button1.wasClicked) {
          // store time of first click
          cheat_button1.timesOn.push(cheat_button1.clock.getTime());
          // store time clicked until
          cheat_button1.timesOff.push(cheat_button1.clock.getTime());
        } else {
          // update time clicked until;
          cheat_button1.timesOff[cheat_button1.timesOff.length - 1] = cheat_button1.clock.getTime();
        }
        if (!cheat_button1.wasClicked) {
          // end routine when cheat_button1 is clicked
          continueRoutine = false;
          
        }
        // if cheat_button1 is still clicked next frame, it is not a new click
        cheat_button1.wasClicked = true;
      } else {
        // if cheat_button1 is clicked next frame, it is a new click
        cheat_button1.wasClicked = false;
      }
    } else {
      // keep clock at 0 if cheat_button1 hasn't started / has finished
      cheat_button1.clock.reset();
      // if cheat_button1 is clicked next frame, it is a new click
      cheat_button1.wasClicked = false;
    }
    
    // *cheat_button2* updates
    if (t >= 0 && cheat_button2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      cheat_button2.tStart = t;  // (not accounting for frame time here)
      cheat_button2.frameNStart = frameN;  // exact frame index
      
      cheat_button2.setAutoDraw(true);
    }
    
    
    // if cheat_button2 is active this frame...
    if (cheat_button2.status === PsychoJS.Status.STARTED) {
    }
    
    if (cheat_button2.status === PsychoJS.Status.STARTED) {
      // check whether cheat_button2 has been pressed
      if (cheat_button2.isClicked) {
        if (!cheat_button2.wasClicked) {
          // store time of first click
          cheat_button2.timesOn.push(cheat_button2.clock.getTime());
          // store time clicked until
          cheat_button2.timesOff.push(cheat_button2.clock.getTime());
        } else {
          // update time clicked until;
          cheat_button2.timesOff[cheat_button2.timesOff.length - 1] = cheat_button2.clock.getTime();
        }
        if (!cheat_button2.wasClicked) {
          // end routine when cheat_button2 is clicked
          continueRoutine = false;
          
        }
        // if cheat_button2 is still clicked next frame, it is not a new click
        cheat_button2.wasClicked = true;
      } else {
        // if cheat_button2 is clicked next frame, it is a new click
        cheat_button2.wasClicked = false;
      }
    } else {
      // keep clock at 0 if cheat_button2 hasn't started / has finished
      cheat_button2.clock.reset();
      // if cheat_button2 is clicked next frame, it is a new click
      cheat_button2.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of cheaterComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function cheaterRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'cheater' ---
    for (const thisComponent of cheaterComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('cheater.stopped', globalClock.getTime());
    psychoJS.experiment.addData('cheat_button1.numClicks', cheat_button1.numClicks);
    psychoJS.experiment.addData('cheat_button1.timesOn', cheat_button1.timesOn);
    psychoJS.experiment.addData('cheat_button1.timesOff', cheat_button1.timesOff);
    psychoJS.experiment.addData('cheat_button2.numClicks', cheat_button2.numClicks);
    psychoJS.experiment.addData('cheat_button2.timesOn', cheat_button2.timesOn);
    psychoJS.experiment.addData('cheat_button2.timesOff', cheat_button2.timesOff);
    // the Routine "cheater" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var thank_youMaxDurationReached;
var thank_youMaxDuration;
var thank_youComponents;
function thank_youRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'thank_you' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    thank_youClock.reset();
    routineTimer.reset();
    thank_youMaxDurationReached = false;
    // update component parameters for each repeat
    // Disable downloading results to browser
    psychoJS._saveResults = 0;
    
    //Generate filename for results
    let filename = psychoJS._experiment._experimentName + '_' + psychoJS._experiment._datetime + '.csv';
    
    //Extract data object from experiment
    let dataObj = psychoJS._experiment._trialsData;
    
    //Convert data object to CSV
    let data = [Object.keys(dataObj[0])].concat(dataObj).map(it => {
        return Object.values(it).toString()
    }).join('\n')
    
    // Send data to OSF via DataPipe
    console.log('Saving data...');
    fetch('https://pipe.jspsych.org/api/data', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: '*/*',
        },
        body: JSON.stringify({
            experimentID: 'S1P1L1z5oQnx',
            filename: filename,
            data: data,
        }),
    }).then(response => response.json()).then(data => {
        // Log response and force experiment end
        console.log(data);
        quitPsychoJS();
    })
    psychoJS.experiment.addData('thank_you.started', globalClock.getTime());
    thank_youMaxDuration = null
    // keep track of which components have finished
    thank_youComponents = [];
    thank_youComponents.push(thank_you_txt);
    
    for (const thisComponent of thank_youComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function thank_youRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'thank_you' ---
    // get current time
    t = thank_youClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *thank_you_txt* updates
    if (t >= 0.0 && thank_you_txt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      thank_you_txt.tStart = t;  // (not accounting for frame time here)
      thank_you_txt.frameNStart = frameN;  // exact frame index
      
      thank_you_txt.setAutoDraw(true);
    }
    
    
    // if thank_you_txt is active this frame...
    if (thank_you_txt.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of thank_youComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function thank_youRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'thank_you' ---
    for (const thisComponent of thank_youComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('thank_you.stopped', globalClock.getTime());
    // the Routine "thank_you" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}

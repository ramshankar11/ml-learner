// Each question and its visual answer precede the symbolic derivation.
// An asterisk marks a highlighted cell. Coordinates and chart values are numbers.
export type Sketch =
  | {kind:'cube'|'shares'|'split'|'attention'|'layers';description:string}
  | {kind:'bars';title:string;bars:[string,number][]}
  | {kind:'lines'|'scale'|'arrows';rows:[string,number[]][]}
  | {kind:'cells'|'path'|'pixels';rows:[string,string[]][]};
export type Moment = {text:string;sketch:Sketch};
export type Opening = {title:string;question:Moment;answer:Moment};

export const openings:Record<string,Opening> = {
  'intro-1': {
    title:"Predicting a missing answer",
    question:{
      text:"A model is a rule we use to make a prediction. One answer is missing. If the rule has only seen the first three pairs, how could it fill the fourth box?",
      sketch:{"kind": "cells", "rows": [["Input", ["1", "2", "3", "4"]], ["Answer", ["3", "5", "7", "?"]]]}
    },
    answer:{
      text:"Each extra step adds two to the answer. Continuing that pattern gives nine. We can now check this guess against the next measurement. Another rule could fit the same three pairs and predict something else.",
      sketch:{"kind": "cells", "rows": [["Input", ["1", "2", "3", "4"]], ["Prediction", ["3", "5", "7", "*9"]]]}
    },
  },
  'intro-2': {
    title:"Before and after a prediction",
    question:{
      text:"At prediction time the model cannot see the answer. In the completed example we have both numbers. Which one must we cover to give the model a fair test?",
      sketch:{"kind": "cells", "rows": [["Recorded", ["2", "5"]], ["At prediction", ["2", "?"]]]}
    },
    answer:{
      text:"Cover five. If we gave the rule the answer, copying would look like learning. Instead, we let it see two, get a guess, then compare that guess with five.",
      sketch:{"kind": "path", "rows": [["Predict", ["2", "Rule", "Guess"]], ["Check", ["Guess", "Compare", "5"]]]}
    },
  },
  'intro-3': {
    title:"One rule for every row",
    question:{
      text:"A model needs to work even for an input it has never seen. Instead of listing every possible answer, how could we write the same two instructions just once?",
      sketch:{"kind": "path", "rows": [["Input 2", ["2", "4", "5"]], ["Input 3", ["3", "6", "7"]]]}
    },
    answer:{
      text:"Keep the instructions fixed and leave a space for the input. A letter can stand for whatever number goes in that space. That is how one equation can describe every row.",
      sketch:{"kind": "path", "rows": [["Any input", ["Input", "Double", "Add 1"]], ["Try three", ["3", "6", "7"]]]}
    },
  },
  'intro-4': {
    title:"Two different kinds of error",
    question:{
      text:"A model can miss by the same amount every time, or fall further behind as the input grows. Would moving every prediction up by one fix both patterns?",
      sketch:{"kind": "lines", "rows": [["Always short", [1, 1, 1]], ["Falling behind", [1, 2, 3]]]}
    },
    answer:{
      text:"Adding one fixes every miss in the first row. In the second row it fixes only the start. We also need control over how fast the prediction grows.",
      sketch:{"kind": "cells", "rows": [["Initial gap", ["1", "2", "3"]], ["After lift", ["*0", "1", "2"]]]}
    },
  },
  'intro-5': {
    title:"A score for wrong guesses",
    question:{
      text:"Training needs a way to tell which rule did better. One guess falls below the target and the other goes above it. Could we accidentally give this model a perfect score?",
      sketch:{"kind": "bars", "title": "Predictions and target", "bars": [["Low guess", 3], ["Target", 5], ["High guess", 7]]}
    },
    answer:{
      text:"One guess is two below five and one is two above. Adding those signed errors hides both mistakes. A loss gives each miss a cost so opposite mistakes cannot erase each other.",
      sketch:{"kind": "scale", "rows": [["Guesses", [3, 7]], ["Target", [5]]]}
    },
  },
  'intro-6': {
    title:"The prediction that counts",
    question:{
      text:"A model can remember every answer it has seen. How would we find out whether it learned something useful for the next example?",
      sketch:{"kind": "cells", "rows": [["Input", ["1", "2", "3", "4"]], ["Training", ["3", "5", "7", "?"]]]}
    },
    answer:{
      text:"Choose the rule using the first three answers, then freeze it and predict the answer for four. Checking that prediction tests whether the pattern carries over.",
      sketch:{"kind": "cells", "rows": [["Known", ["3", "5", "7"]], ["Our guess", ["*9"]]]}
    },
  },
  'intro-7': {
    title:"Where the rule comes from",
    question:{
      text:"Two systems can give identical answers. One follows instructions we wrote and the other adjusts its own settings using examples. Which part of that second process is learning?",
      sketch:{"kind": "path", "rows": [["Handwritten", ["Input", "Rule", "Guess"]], ["Learned", ["Examples", "Fit", "Rule"]]]}
    },
    answer:{
      text:"Learning happens when the examples determine which rule to use. Once chosen, that rule can make many predictions without learning anything further.",
      sketch:{"kind": "path", "rows": [["Training", ["Examples", "Adjust", "Rule"]], ["Using it", ["Input", "Rule", "Guess"]]]}
    },
  },
  'lesson-1': {
    title:"One prediction in two stages",
    question:{
      text:"A neural network makes a prediction in stages. One rule doubles a number and adds one. Another squares it. If we feed them the same starting number, does the order matter?",
      sketch:{"kind": "path", "rows": [["Double then add", ["3", "7", "?"]], ["Square first", ["3", "9", "?"]]]}
    },
    answer:{
      text:"Starting at three gives seven before squaring on the first path. On the other, we square three itself. Feeding one result into another rule is called composition.",
      sketch:{"kind": "path", "rows": [["Double then add", ["3", "7", "49"]], ["Square first", ["3", "9", "19"]]]}
    },
  },
  'lesson-2': {
    title:"What the line predicts",
    question:{
      text:"A price model predicts three units for one item and seven for three items. If each item costs the same, how much is the fixed fee?",
      sketch:{"kind": "cells", "rows": [["Items", ["1", "2", "3"]], ["Price", ["3", "?", "7"]]]}
    },
    answer:{
      text:"Four extra price units cover two extra items. That is two per item. One item costs three, so one unit must be a fixed fee. A straight line captures both facts.",
      sketch:{"kind": "cells", "rows": [["Items", ["0", "1", "2", "3"]], ["Price", ["*1", "3", "*5", "7"]]]}
    },
  },
  'lesson-3': {
    title:"Counting the possible paths",
    question:{
      text:"A search that keeps both continuations at each choice can run out of memory surprisingly fast. Which grows faster, adding two paths each round or doubling the paths we already have?",
      sketch:{"kind": "lines", "rows": [["Add two", [1, 3, 5, 7, 9]], ["Double", [1, 2, 4, 8, 16]]]}
    },
    answer:{
      text:"Adding two wins early. Doubling eventually wins because each new round copies everything we already have. Counting the rounds of copying gives us the power in a power of two.",
      sketch:{"kind": "cells", "rows": [["Add two", ["1", "3", "5", "7", "9"]], ["Double", ["1", "2", "4", "*8", "*16"]]]}
    },
  },
  'lesson-4': {
    title:"Reading growth backwards",
    question:{
      text:"A model keeps two possible continuations at each choice. After several choices it has eight possible paths. How many rounds of branching produced them?",
      sketch:{"kind": "path", "rows": [["Forward", ["1", "2", "4", "8"]], ["Rounds", ["0", "1", "2", "?"]]]}
    },
    answer:{
      text:"Three rounds. The count of rounds is much smaller than the final number of paths. The base-two logarithm gives exactly that count and can also measure how unlikely a prediction is.",
      sketch:{"kind": "cells", "rows": [["Paths", ["1", "2", "4", "8"]], ["Rounds", ["0", "1", "2", "*3"]]]}
    },
  },
  'lesson-5': {
    title:"Combining training errors",
    question:{
      text:"Training can involve millions of mistakes. With just three misses, how do we tell a model to square each one before adding them, instead of squaring the total?",
      sketch:{"kind": "bars", "title": "Size of each miss", "bars": [["First", 2], ["Second", 5], ["Third", 3]]}
    },
    answer:{
      text:"The order changes the cost. Separate squares measure each mistake by itself. Squaring the total also mixes different mistakes together. We need notation that distinguishes these instructions.",
      sketch:{"kind": "bars", "title": "Same three misses", "bars": [["Square each then add", 38], ["Add then square", 100]]}
    },
  },
  'lesson-6': {
    title:"A change that disappears",
    question:{
      text:"Training makes many small adjustments to large numbers. If a computer stores a rounded value, could the number stay exactly the same after an update?",
      sketch:{"kind": "path", "rows": [["Exact", ["1000", "1001"]], ["Stored", ["1000", "?"]]]}
    },
    answer:{
      text:"If the last stored place counts tens, a change of one is too small to reach the next mark. Repeated small training steps could disappear this way.",
      sketch:{"kind": "scale", "rows": [["Stored marks", [1000, 1010]], ["New value", [1001]]]}
    },
  },
  'lesson-7': {
    title:"Keeping measurements together",
    question:{
      text:"A journey takes two hours and covers three kilometres. A model needs both measurements. If we swap the numbers while keeping the labels fixed, would it describe the same trip?",
      sketch:{"kind": "cells", "rows": [["Time, distance", ["2", "3"]], ["Swapped", ["3", "2"]]]}
    },
    answer:{
      text:"Two hours and three kilometres became three hours and two kilometres. A vector keeps a fixed place for each measurement. Plotting those places along two axes makes the change visible.",
      sketch:{"kind": "arrows", "rows": [["Original", [2, 3]], ["Swapped", [3, 2]]]}
    },
  },
  'lesson-8': {
    title:"A feature that adds no information",
    question:{
      text:"A model already knows distance in kilometres. Adding the distance in metres gives it another number, but can it tell us anything new about the journey, such as the time?",
      sketch:{"kind": "cells", "rows": [["Kilometres", ["1", "2", "3"]], ["Metres", ["1000", "2000", "3000"]]]}
    },
    answer:{
      text:"Metres always follow from kilometres, while time can vary independently. Think of each available feature as a possible direction. A rescaled copy cannot get us off the same line.",
      sketch:{"kind": "arrows", "rows": [["One copy", [1, 1]], ["Three copies", [3, 3]]]}
    },
  },
  'lesson-9': {
    title:"Finding a similar example",
    question:{
      text:"A model can borrow a prediction from a nearby example. When two measurements both change, what single number describes the gap between the examples?",
      sketch:{"kind": "cells", "rows": [["Example A", ["1", "2"]], ["Example B", ["4", "6"]]]}
    },
    answer:{
      text:"Measure the change in each coordinate first. We need one move three units across and another four up. The direct gap is the diagonal joining their endpoints.",
      sketch:{"kind": "arrows", "rows": [["Across", [3, 0]], ["Direct", [3, 4]]]}
    },
  },
  'lesson-10': {
    title:"Combining evidence",
    question:{
      text:"A model scores a message using two counts. Each warning sign raises the score by four, while each reassuring sign lowers it by one. Which side wins here?",
      sketch:{"kind": "bars", "title": "Evidence in one message", "bars": [["Warning signs", 2], ["Reassuring signs", 3]]}
    },
    answer:{
      text:"Two warnings add eight. Three reassuring signs remove three, leaving five. This is the job of a dot product in a model. Each measurement gets its own influence before we combine them.",
      sketch:{"kind": "bars", "title": "Contributions to the score", "bars": [["Added", 8], ["Removed", 3], ["Left", 5]]}
    },
  },
  'lesson-11': {
    title:"Matching topics across documents",
    question:{
      text:"A search system counts two keywords. A long document repeats one word six times. A short one contains both. Which has the same mix as our query?",
      sketch:{"kind": "cells", "rows": [["Query", ["1", "1"]], ["Long text", ["6", "0"]], ["Short text", ["1", "1"]]]}
    },
    answer:{
      text:"The short text matches both words in the same proportion. To ignore sheer length we compare the direction of each arrow with the query. Repeating one word only stretches its axis.",
      sketch:{"kind": "arrows", "rows": [["Query", [1, 1]], ["Long text", [6, 0]]]}
    },
  },
  'lesson-12': {
    title:"Several scores from one input",
    question:{
      text:"A network layer can use the same measurements to compute several different scores. How could one table describe every way the layer mixes those inputs?",
      sketch:{"kind": "path", "rows": [["First score", ["4 and 2", "Rule A", "?"]], ["Second score", ["4 and 2", "Rule B", "?"]]]}
    },
    answer:{
      text:"Give each score its own row of weights. The same two measurements run through both rows. The whole table also tells us how an input arrow will move.",
      sketch:{"kind": "cells", "rows": [["Inputs", ["4", "2"]], ["Rule A", ["*2", "0"]], ["Rule B", ["1", "*3"]]]}
    },
  },
  'lesson-13': {
    title:"Following one input through two layers",
    question:{
      text:"One input can reach a prediction along two different routes. When both layers just multiply and add with no extra constant, can we replace them with one table of weights?",
      sketch:{"kind": "path", "rows": [["Upper path", ["Input", "B₁", "Output"]], ["Lower path", ["Input", "B₂", "Output"]]]}
    },
    answer:{
      text:"Follow one input down each path. Multiply the weights along a path, then add the contributions that meet at the output. Here eight plus three gives eleven, one entry of the combined matrix.",
      sketch:{"kind": "layers", "description": "Along the upper route four times two contributes eight. The lower route contributes three. Together they contribute eleven."}
    },
  },
  'lesson-14': {
    title:"Finding the right measurement",
    question:{
      text:"A model processes two examples together. The third measurement of each needs the same adjustment. How do we line up the values without mixing up the examples?",
      sketch:{"kind": "cells", "rows": [["Example A", ["1", "2", "*3"]], ["Example B", ["4", "5", "*6"]]]}
    },
    answer:{
      text:"Moving a column into a row puts the same measurement from every example together. Sharing an adjustment across examples is a different operation. We will need both.",
      sketch:{"kind": "cells", "rows": [["Measure 1", ["1", "4"]], ["Measure 2", ["2", "5"]], ["Measure 3", ["*3", "*6"]]]}
    },
  },
  'lesson-15': {
    title:"Locating a single reading",
    question:{
      text:"A model stores several examples together. If every example has a table of readings, how many choices do we need to find one number inside it?",
      sketch:{"kind": "path", "rows": [["Choose", ["Example", "Row", "Column"]], ["Sizes", ["5", "4", "3"]]]}
    },
    answer:{
      text:"Three choices locate a number. The same sixty entries could be arranged in many other ways, so the model must also know which direction means example, row or column.",
      sketch:{"kind": "cells", "rows": [["Axis", ["Panel", "Row", "Column"]], ["Size", ["5", "4", "3"]], ["One location", ["*2", "*1", "*3"]]]}
    },
  },
  'lesson-16': {
    title:"When a layer flattens its input",
    question:{
      text:"A network layer can stretch a patch of inputs or squeeze the entire patch onto a line. How much area survives, and how could we tell if the patch flipped over?",
      sketch:{"kind": "pixels", "rows": [["Original", ["110", "110", "000"]], ["Flattened", ["000", "111", "000"]]]}
    },
    answer:{
      text:"A line has zero area however long it is. Different points can now land in exactly the same place. The determinant records the area change, with its sign tracking whether orientation flipped.",
      sketch:{"kind": "bars", "title": "Area in square units", "bars": [["Original", 4], ["Flattened", 0]]}
    },
  },
  'lesson-17': {
    title:"Can we recover the input?",
    question:{
      text:"A model that adds two measurements gives the same answer for very different examples. What would its outputs have to preserve for us to undo that mixing?",
      sketch:{"kind": "path", "rows": [["First pair", ["1 and 4", "5"]], ["Other pair", ["2 and 3", "5"]]]}
    },
    answer:{
      text:"Knowing the sum gives one clue. A second independent clue, such as the difference, can tell the two pairs apart. Rank counts how many independent clues survive a linear transformation.",
      sketch:{"kind": "cells", "rows": [["Inputs", ["1 and 4", "2 and 3"]], ["Sum", ["5", "5"]], ["Difference", ["*−3", "*−1"]]]}
    },
  },
  'lesson-18': {
    title:"Different descriptions of one point",
    question:{
      text:"Two models may describe the same position using different reference directions. If one step now covers twice the distance, has the point moved or has its address changed?",
      sketch:{"kind": "path", "rows": [["Ordinary", ["4 steps", "4 units"]], ["Larger", ["2 steps", "4 units"]]]}
    },
    answer:{
      text:"The point stays put. Changing the directions or lengths of our reference steps changes the numbers used to describe it. Those reference steps form a basis.",
      sketch:{"kind": "scale", "rows": [["Ordinary", [0, 1, 2, 3, 4]], ["Larger", [0, 2, 4]]]}
    },
  },
  'lesson-19': {
    title:"A direction that survives",
    question:{
      text:"Applying the same transformation repeatedly can make one pattern dominate a model’s output. Which direction would be easiest to follow if every pass stretched it without turning it?",
      sketch:{"kind": "arrows", "rows": [["Start", [1, 1]], ["Stretched", [2, 2]]]}
    },
    answer:{
      text:"A direction that only stretches or reverses stays on the same line. For an arrow like this, many passes reduce to repeated multiplication by one number.",
      sketch:{"kind": "arrows", "rows": [["First pass", [2, 2]], ["Second pass", [4, 4]]]}
    },
  },
  'lesson-20': {
    title:"Deciding which way to adjust",
    question:{
      text:"A model’s error usually bends as a weight changes. The rise across a long interval could hide what happens right here. How can we measure the effect of a tiny adjustment?",
      sketch:{"kind": "lines", "rows": [["Squared error", [0, 1, 4, 9]], ["Equal increases", [0, 3, 6, 9]]]}
    },
    answer:{
      text:"Zoom in. A smooth curve looks nearly straight over a short enough interval. Its local slope tells us whether increasing the weight a little will raise or lower the loss.",
      sketch:{"kind": "lines", "rows": [["Curve near two", [3.61, 4, 4.41]], ["Straight estimate", [3.6, 4, 4.4]]]}
    },
  },
  'lesson-21': {
    title:"Why the power matters",
    question:{
      text:"Training uses slopes over and over. For a square, a small change affects two sides. What changes when three copies of the same input are multiplied instead?",
      sketch:{"kind": "path", "rows": [["Square", ["Side", "Side"]], ["Cube", ["Side", "Side", "Side"]]]}
    },
    answer:{
      text:"There are three places where the same small change can enter. On a cube they appear as three thin layers of extra volume. Counting the layers explains the number in the derivative.",
      sketch:{"kind": "cube", "description": "Growing a cube adds a thin slab along each of three faces."}
    },
  },
  'lesson-22': {
    title:"How a weight reaches a loss",
    question:{
      text:"A weight changes a prediction, which changes the size of the mistake. How can we connect those two effects to tell whether adjusting the weight will help?",
      sketch:{"kind": "path", "rows": [["Forward", ["Weight", "Guess", "Loss"]], ["Influence", ["Change", "Change", "?"]]]}
    },
    answer:{
      text:"If a small adjustment is tripled at one stage and then doubled at the next, the effect grows sixfold. The chain rule does this with the local rates at each stage.",
      sketch:{"kind": "path", "rows": [["First stage", ["1", "3"]], ["Both stages", ["1", "3", "6"]]]}
    },
  },
  'lesson-23': {
    title:"Recovering a total from rates",
    question:{
      text:"A model predicts a vehicle’s speed throughout a trip. Two four-hour trips can finish at the same speed yet cover different distances. How should the whole speed history count?",
      sketch:{"kind": "lines", "rows": [["Rising speed", [0, 1, 2, 3, 4]], ["Steady speed", [4, 4, 4, 4, 4]]]}
    },
    answer:{
      text:"The steady vehicle was faster for almost the entire trip. Add the distance covered during each short interval. On a speed graph those pieces fit together as area under the line.",
      sketch:{"kind": "bars", "title": "Distance over four time units", "bars": [["Rising speed", 8], ["Steady speed", 16]]}
    },
  },
  'lesson-24': {
    title:"How long can we trust a slope?",
    question:{
      text:"Two loss curves can start with the same slope. One bends much faster, so an update that helps on one may go too far on the other. How could we measure that bend?",
      sketch:{"kind": "lines", "rows": [["Gentle bend", [4, 2, 1, 1, 2]], ["Sharp bend", [4, 2, 2, 4, 8]]]}
    },
    answer:{
      text:"Compare successive slopes. The sharper bend changes the slope more rapidly. Measuring that change warns us how quickly a straight prediction will become inaccurate.",
      sketch:{"kind": "cells", "rows": [["Gentle changes", ["−2", "−1", "0", "1"]], ["Sharper", ["−2", "0", "2", "4"]]]}
    },
  },
  'lesson-25': {
    title:"One setting at a time",
    question:{
      text:"A model predicts seven instead of ten. Both its weight and its starting value can change. How would you find out which has more influence without confusing their effects?",
      sketch:{"kind": "cells", "rows": [["First test", ["*Change", "Hold"]], ["Second test", ["Hold", "*Change"]]]}
    },
    answer:{
      text:"Keep the input at three. One extra unit of weight reaches the answer three times, but an extra unit added at the end reaches it only once. That difference matters when choosing an update.",
      sketch:{"kind": "bars", "title": "Increase in prediction", "bars": [["Raise weight by one", 3], ["Raise bias by one", 1]]}
    },
  },
  'lesson-26': {
    title:"Turning several slopes into a direction",
    question:{
      text:"Increasing either setting lowers this model’s loss, but one has three times the effect. How should we combine those clues into a single move?",
      sketch:{"kind": "bars", "title": "Local drop per unit", "bars": [["Weight", 18], ["Bias", 6]]}
    },
    answer:{
      text:"Use the slopes as components of one arrow. The gradient points towards the fastest local increase. Reversing it gives a downhill direction with three times as much horizontal movement.",
      sketch:{"kind": "arrows", "rows": [["Equal changes", [1, 1]], ["Downhill", [3, 1]]]}
    },
  },
  'lesson-27': {
    title:"When training appears to stop",
    question:{
      text:"A model can reach a point where every first slope is zero. If moving one way raises the loss but moving another lowers it, have we really finished training?",
      sketch:{"kind": "lines", "rows": [["Across", [4, 1, 0, 1, 4]], ["Along", [-4, -1, 0, -1, -4]]]}
    },
    answer:{
      text:"A flat point can hide a downhill route. Cut the surface in different directions. If one slice has a bottom and another has a top, the crossing is a saddle.",
      sketch:{"kind": "cells", "rows": [["Across", ["1", "*0", "1"]], ["Along", ["−1", "*0", "−1"]]]}
    },
  },
  'lesson-28': {
    title:"What a typical error hides",
    question:{
      text:"Four predictions miss by very little and one misses badly. If you heard only the average, would you expect the next error to look like most of these?",
      sketch:{"kind": "bars", "title": "Size of each error", "bars": [["A", 1], ["B", 2], ["C", 2], ["D", 3], ["E", 17]]}
    },
    answer:{
      text:"The average is five, yet four of the five errors are smaller. The distribution keeps the rare large error visible alongside the cluster of ordinary ones.",
      sketch:{"kind": "scale", "rows": [["Errors", [1, 2, 2, 3, 17]], ["Average", [5]]]}
    },
  },
  'lesson-29': {
    title:"Is twelve unusual?",
    question:{
      text:"Two sensors both average ten. A model sees a reading of twelve. Should it raise the same alarm for a sensor that barely varies and one that swings widely?",
      sketch:{"kind": "scale", "rows": [["Steady", [9, 11]], ["Variable", [5, 15]]]}
    },
    answer:{
      text:"For the steady sensor, twelve is beyond both readings. For the variable sensor it lies inside their range. We need a ruler based on each sensor’s own spread.",
      sketch:{"kind": "scale", "rows": [["Steady", [9, 11]], ["Reading", [12]], ["Variable", [5, 15]]]}
    },
  },
  'lesson-30': {
    title:"Why averages form a bell",
    question:{
      text:"A sensor reports only zero or two. If we train on averages of readings, a new value can become the most common one. How can a value the sensor never reports win?",
      sketch:{"kind": "cells", "rows": [["Pair A", ["0", "2"]], ["Pair B", ["2", "0"]], ["Pair C", ["2", "2"]]]}
    },
    answer:{
      text:"Zero then two and two then zero both average to one. Each extreme has only one route. With more independent draws, the middle has many more ways to happen.",
      sketch:{"kind": "bars", "title": "Equally likely ways to each average", "bars": [["Zero", 1], ["One", 2], ["Two", 1]]}
    },
  },
  'lesson-31': {
    title:"Finding useful pairs",
    question:{
      text:"A model might use one reading to predict another. Here the first increases while the second decreases. How can we measure that pattern without depending on the units?",
      sketch:{"kind": "cells", "rows": [["First reading", ["1", "2", "3"]], ["Second", ["6", "4", "2"]]]}
    },
    answer:{
      text:"Compare each reading with its own average. Whenever one sits above its average, the other sits below. Their opposite movements reveal a negative relationship.",
      sketch:{"kind": "cells", "rows": [["First gap", ["−1", "0", "+1"]], ["Second gap", ["+2", "0", "−2"]]]}
    },
  },
  'lesson-32': {
    title:"What an alert tells us",
    question:{
      text:"A detector can catch most real cases and still send many false alarms. When it flags one case, should we look at all real cases or only at the alerts?",
      sketch:{"kind": "bars", "title": "Cases before any alerts", "bars": [["Real cases", 10], ["Other cases", 90]]}
    },
    answer:{
      text:"Count just the alerts. Even a small fraction of ninety ordinary cases can rival the true alerts from ten real cases. The two questions use different groups underneath the fraction.",
      sketch:{"kind": "path", "rows": [["Detection", ["Real cases", "Caught"]], ["Trust", ["All alerts", "Real ones"]]]}
    },
  },
  'lesson-33': {
    title:"The cost of rare mistakes",
    question:{
      text:"A model usually makes no costly mistake. One time in five it costs ten units. What cost should we budget per prediction across many predictions?",
      sketch:{"kind": "bars", "title": "Cost in five representative cases", "bars": [["A", 0], ["B", 0], ["C", 0], ["D", 0], ["E", 10]]}
    },
    answer:{
      text:"Spread a cost of ten across five cases and it works out to two per case. That long-run average helps compare models even though no single case costs two.",
      sketch:{"kind": "bars", "title": "Same total cost", "bars": [["Average per case", 2], ["One rare miss", 10]]}
    },
  },
  'lesson-34': {
    title:"Two ways to describe the same chances",
    question:{
      text:"A classifier gets eight out of ten cases right. How many successes is that for every failure, and why would a model want to express confidence that way?",
      sketch:{"kind": "bars", "title": "Ten decisions", "bars": [["Correct", 8], ["Wrong", 2]]}
    },
    answer:{
      text:"Eight successes for two failures means four successes per failure. Those are odds. Unlike a probability they can grow beyond one, giving us a useful way to compare confidence.",
      sketch:{"kind": "cells", "rows": [["Successes", ["8", "4"]], ["Failures", ["2", "1"]]]}
    },
  },
  'lesson-35': {
    title:"Which probability explains the data?",
    question:{
      text:"We saw eight successes and two failures. A model predicting certain success sounds confident, but it makes those failures impossible. Which prediction best accounts for both?",
      sketch:{"kind": "cells", "rows": [["First five", ["Y", "Y", "Y", "Y", "Y"]], ["Last five", ["Y", "Y", "Y", "N", "N"]]]}
    },
    answer:{
      text:"High chances favour the successes but make each failure harder to explain. We can hold the observations fixed and compare how plausible the whole record is under different settings.",
      sketch:{"kind": "cells", "rows": [["Chance", ["Half", "80%", "100%"]], ["Failures", ["Common", "Possible", "*Impossible"]]]}
    },
  },
  'lesson-36': {
    title:"Evidence or a lucky run?",
    question:{
      text:"Two models compete on five fresh cases. Model A wins every time. How surprising would that streak be if each comparison were an independent coin toss?",
      sketch:{"kind": "cells", "rows": [["Case", ["1", "2", "3", "4", "5"]], ["Winner", ["A", "A", "A", "A", "A"]]]}
    },
    answer:{
      text:"Each independent toss halves the chance of an unbroken streak for A. A predetermined five-win run is unusual under equal chances, though still possible. That is the starting point for a test.",
      sketch:{"kind": "cells", "rows": [["Wins", ["1", "2", "3", "4", "5"]], ["Chance", ["½", "¼", "⅛", "1/16", "1/32"]]]}
    },
  },
  'lesson-37': {
    title:"How much did the answer tell us?",
    question:{
      text:"A language model sees one of four possible next words. Learning that the rarest word appeared tells us more than hearing the usual one. How can we measure that difference?",
      sketch:{"kind": "bars", "title": "Occurrences in eight examples", "bars": [["A", 4], ["B", 2], ["C", 1], ["D", 1]]}
    },
    answer:{
      text:"A single question can isolate A from everything else. The rarer outcomes take more questions to pin down. Entropy averages that information using how often each outcome actually occurs.",
      sketch:{"kind": "path", "rows": [["Common", ["A?", "Yes"]], ["Rare", ["A?", "B?", "C or D?"]]]}
    },
  },
  'lesson-38': {
    title:"The cost of a bad forecast",
    question:{
      text:"A model gives equal chances to two words even though one appears three times as often. How much harder does that make the actual text to predict?",
      sketch:{"kind": "cells", "rows": [["Real cases", ["A", "A", "A", "B"]], ["Model mix", ["A", "A", "B", "B"]]]}
    },
    answer:{
      text:"The model spends too little probability on the word we see most. Score each actual word by how surprising it was to the model, then average. The excess over the best possible average measures the mismatch.",
      sketch:{"kind": "bars", "title": "Chance of A in percent", "bars": [["Real frequency", 75], ["Forecast", 50]]}
    },
  },
  'lesson-39': {
    title:"Is this feature worth collecting?",
    question:{
      text:"A model is trying to guess the last column. A clue can be useful even if it points to the opposite answer every time. How much uncertainty does seeing it remove?",
      sketch:{"kind": "cells", "rows": [["Clue", ["1", "0", "0", "1"]], ["Answer", ["0", "1", "1", "0"]]]}
    },
    answer:{
      text:"Flip the clue and you know the answer every time. It removes all the guessing even though the two columns never agree. Mutual information measures that reduction in uncertainty.",
      sketch:{"kind": "cells", "rows": [["Flip clue", ["*0", "*1", "*1", "*0"]], ["Answer", ["0", "1", "1", "0"]]]}
    },
  },
  'lesson-40': {
    title:"Turning a ranking into a choice",
    question:{
      text:"A language model prefers one word over another. Knowing the winner alone cannot tell us whether to almost always choose it or to vary the answer. How do scores become chances?",
      sketch:{"kind": "cells", "rows": [["Words", ["rain", "snow"]], ["Scores", ["*Higher", "Lower"]], ["Chances", ["?", "?"]]]}
    },
    answer:{
      text:"Convert scores into positive amounts and split a fixed total between them. Temperature controls how strongly the winner stands out. These two forecasts pick the same winner but behave very differently.",
      sketch:{"kind": "cells", "rows": [["Words", ["Rain", "Snow"]], ["Close", ["55%", "45%"]], ["Decisive", ["95%", "5%"]]]}
    },
  },
  'lesson-41': {
    title:"Keeping the final test fair",
    question:{
      text:"We keep changing a model until it does well on our examples. If those same examples decide how good it is, where can we get an honest estimate for new cases?",
      sketch:{"kind": "path", "rows": [["Known rows", ["Fit", "Choose"]], ["Fresh rows", ["Hidden", "Check"]]]}
    },
    answer:{
      text:"Give each group a different job. The first changes weights, the second helps choose a version and the third measures the finished choice. If we use the third to change our choice, it stops being a fair test.",
      sketch:{"kind": "split", "description": "Six training rows, two validation rows and two untouched test rows."}
    },
  },
  'lesson-42': {
    title:"Choosing a line for imperfect data",
    question:{
      text:"A model must predict a number for a new input. These observations rise, but the jumps differ. If a straight line cannot hit every point, what would make one line better than another?",
      sketch:{"kind": "cells", "rows": [["Input", ["1", "2", "3"]], ["Observed", ["3", "6", "7"]]]}
    },
    answer:{
      text:"A bad line can miss above one point and below another. Measure each vertical miss separately and square it so opposite mistakes cannot cancel. Now we have a reason to prefer one line.",
      sketch:{"kind": "cells", "rows": [["Observed", ["3", "6", "7"]], ["Guess", ["3", "5", "7"]], ["Gap", ["0", "*1", "0"]]]}
    },
  },
  'lesson-43': {
    title:"When a straight line goes too far",
    question:{
      text:"A classifier needs to report the chance of a yes. A straight line can keep climbing past certainty or drop below zero. How can we keep its ordering while staying inside the probability range?",
      sketch:{"kind": "scale", "rows": [["Valid chances", [0, 1]], ["Raw scores", [-1, 0.5, 2]]]}
    },
    answer:{
      text:"Bend the line into an S. Bigger scores still mean more confidence in yes, but the curve slows down near zero and one. Logistic regression learns the straight score before that bend.",
      sketch:{"kind": "cells", "rows": [["Raw score", ["−2", "0", "2"]], ["Chance", ["12%", "50%", "88%"]]]}
    },
  },
  'lesson-44': {
    title:"Two ways a prediction can fail",
    question:{
      text:"A model can consistently miss the target, or give a different guess each time we train it. Would the same fix help both models?",
      sketch:{"kind": "scale", "rows": [["Target", [5]], ["Consistent", [2, 2, 2]], ["Unstable", [1, 5, 9]]]}
    },
    answer:{
      text:"The consistently low model needs its centre moved. The unstable one is already centred correctly but needs less variation. These two sources of error are called bias and variance.",
      sketch:{"kind": "bars", "title": "Gap between average prediction and target", "bars": [["Consistent", 3], ["Unstable", 0]]}
    },
  },
  'lesson-45': {
    title:"Two accurate but fragile weights",
    question:{
      text:"Two models both predict one by adding their weights. One relies on two larger numbers partly cancelling. What happens if the measurements change slightly and the cancellation breaks?",
      sketch:{"kind": "cells", "rows": [["Model A", ["0.5", "0.5"]], ["Model B", ["3", "−2"]]]}
    },
    answer:{
      text:"Double the first input. The first model moves by half a unit and the second jumps by three. Penalising very large weights can discourage this fragile fit.",
      sketch:{"kind": "bars", "title": "Change in prediction", "bars": [["Model A", 0.5], ["Model B", 3]]}
    },
  },
  'lesson-46': {
    title:"Which way should the weight move?",
    question:{
      text:"A model has one adjustable weight. Its loss measures how badly it predicts. Trying every possible weight would take forever. Could a tiny test move tell us which way to go?",
      sketch:{"kind": "bars", "title": "Loss near the current weight", "bars": [["At 1", 4], ["At 1.1", 3.61]]}
    },
    answer:{
      text:"A small increase lowered the loss. That suggests moving right, then checking the slope again at the new weight. Gradient descent uses that local direction instead of trying every weight.",
      sketch:{"kind": "lines", "rows": [["Loss near one", [4, 3.61, 3.24]], ["Starting loss", [4, 4, 4]]]}
    },
  },
  'lesson-47': {
    title:"Updating before seeing all the data",
    question:{
      text:"One training example asks for a larger weight while the others ask for a smaller one. Can a few examples give a useful direction without checking every row each time?",
      sketch:{"kind": "cells", "rows": [["Example", ["1", "2", "3", "4"]], ["Move", ["↓", "↓", "*↑", "↓"]]]}
    },
    answer:{
      text:"A sample can suggest the wrong direction. Combining several examples usually gives a steadier estimate than one alone, while still allowing frequent updates.",
      sketch:{"kind": "scale", "rows": [["Row slopes", [2, 4, -2, 8]], ["Average", [3]]]}
    },
  },
  'lesson-48': {
    title:"The detector that catches nothing",
    question:{
      text:"A detector is right ninety times out of a hundred, yet misses every single case we care about. How can both claims be true?",
      sketch:{"kind": "bars", "title": "A detector that never alerts", "bars": [["Correct rejections", 90], ["Missed cases", 10], ["Caught cases", 0]]}
    },
    answer:{
      text:"Ninety negatives hide ten misses. Start with the ten real cases and count how many were detected. That fraction, called recall, tells a very different story.",
      sketch:{"kind": "bars", "title": "Of ten real cases", "bars": [["Caught", 0], ["Missed", 10]]}
    },
  },
  'lesson-49': {
    title:"Keeping the differences that matter",
    question:{
      text:"Two measurements in a dataset rise together. If we have room to store just one number per example, which direction preserves the differences between these points?",
      sketch:{"kind": "cells", "rows": [["First feature", ["1", "2", "3"]], ["Second", ["1", "2", "3"]]]}
    },
    answer:{
      text:"Put a ruler along the diagonal. Each point lands at a different mark and none sits off the ruler. This is the simplest case of reducing dimensions while preserving variation.",
      sketch:{"kind": "arrows", "rows": [["First point", [1, 1]], ["Last point", [3, 3]]]}
    },
  },
  'lesson-50': {
    title:"Same points, different tasks",
    question:{
      text:"We have four measurements and a new one between them. Are we trying to predict a known category, discover groups, or estimate a number?",
      sketch:{"kind": "scale", "rows": [["Group A", [1, 3]], ["New", [6.5]], ["Group B", [9, 11]]]}
    },
    answer:{
      text:"With labels we could use the closest example, at nine, to predict B. Remove the labels and the same points suggest two groups. The difference is which answers the data supply.",
      sketch:{"kind": "cells", "rows": [["Values", ["1", "3", "9", "11"]], ["Labelled", ["A", "A", "*B", "B"]], ["Unlabelled", ["?", "?", "?", "?"]]]}
    },
  },
  'lesson-51': {
    title:"A response that switches on",
    question:{
      text:"A straight line responds to every change in input. A network may need to ignore a weak signal and respond only above a threshold. What single bend would let it do that?",
      sketch:{"kind": "lines", "rows": [["Straight", [0, 1, 2, 3, 4]], ["Threshold", [0, 0, 0, 1, 2]]]}
    },
    answer:{
      text:"Subtract the threshold and replace negative results with zero. Below the threshold nothing gets through. Above it the extra amount passes on. This bend lets a network go beyond straight lines.",
      sketch:{"kind": "cells", "rows": [["Input", ["4", "5", "6", "7"]], ["Above five", ["0", "0", "*1", "*2"]]]}
    },
  },
  'lesson-52': {
    title:"Numbers that are only names",
    question:{
      text:"A model needs to read three categories. If we number them, a straight line has to put B halfway between A and C. How can B get a higher score than both neighbours?",
      sketch:{"kind": "bars", "title": "Desired score by category", "bars": [["A", 3], ["B", 5], ["C", 1]]}
    },
    answer:{
      text:"Give each category its own slot. Being B can now activate a weight of its own, with no assumption that B sits between A and C. This is one-hot encoding.",
      sketch:{"kind": "cells", "rows": [["A", ["*1", "0", "0"]], ["B", ["0", "*1", "0"]], ["C", ["0", "0", "*1"]]]}
    },
  },
  'lesson-53': {
    title:"One set of weights, many examples",
    question:{
      text:"Two examples pass through the same two neurons. Each neuron gives one answer per example. How can we organise all four answers and still tell which is which?",
      sketch:{"kind": "cells", "rows": [["Neuron", ["A", "B"]], ["Example 1", ["?", "?"]], ["Example 2", ["?", "?"]]]}
    },
    answer:{
      text:"Keep a row for each example and a column for each neuron. Adding another example creates a row of results without creating any new weights.",
      sketch:{"kind": "cells", "rows": [["Neuron", ["A", "B"]], ["Example 1", ["A₁", "B₁"]], ["Example 2", ["A₂", "B₂"]]]}
    },
  },
  'lesson-54': {
    title:"Which earlier weight caused the miss?",
    question:{
      text:"A network gives four when we wanted three. Only the final answer has a target. How can we tell what changing a weight near the start would do to that mistake?",
      sketch:{"kind": "path", "rows": [["Forward", ["2", "2", "4"]], ["Trace back", ["Loss", "Last weight", "First weight"]]]}
    },
    answer:{
      text:"Trace the error back along the route that produced it. A small change before the last doubling has twice the effect on the answer. Backpropagation reuses that knowledge as it works backwards.",
      sketch:{"kind": "path", "rows": [["Original", ["2", "2", "4"]], ["Small change", ["2", "2.1", "4.2"]]]}
    },
  },
  'lesson-55': {
    title:"Why early layers stop learning",
    question:{
      text:"A correction travels back through every layer. Passing on half each time seems harmless once. After many layers, how much guidance is left for the first weight?",
      sketch:{"kind": "lines", "rows": [["Halving", [1, 0.5, 0.25, 0.125]], ["Doubling", [1, 2, 4, 8]]]}
    },
    answer:{
      text:"Three halvings leave just an eighth. Three doublings give eight times the signal. The same multiplication that lets us trace an error backwards can make early layers very hard to train.",
      sketch:{"kind": "cells", "rows": [["Layer", ["1", "2", "3"]], ["Shrinks", ["½", "¼", "⅛"]], ["Grows", ["2", "4", "8"]]]}
    },
  },
  'lesson-56': {
    title:"When more training hurts",
    question:{
      text:"Training errors keep shrinking while errors on fresh examples start rising. Which version should we keep, and could making the network rely less on any one neuron help?",
      sketch:{"kind": "lines", "rows": [["Training", [8, 5, 3]], ["Validation", [9, 6, 8]]]}
    },
    answer:{
      text:"Keep the second version because it did best on unseen validation cases. Another approach, dropout, removes some signals at random during training so the network has to cope without them.",
      sketch:{"kind": "cells", "rows": [["Version", ["1", "2", "3"]], ["Training", ["8", "5", "3"]], ["Validation", ["9", "*6", "8"]]]}
    },
  },
  'lesson-57': {
    title:"When several outputs change at once",
    question:{
      text:"One adjustment can affect several predictions. We need a table that shows which outputs respond to each input. Can we use the same idea to track how the slopes themselves change?",
      sketch:{"kind": "path", "rows": [["Sum", ["2 and 3", "5"]], ["Product", ["2 and 3", "6"]]]}
    },
    answer:{
      text:"Raise the first input by one. The sum rises by one and the product by three. One column can hold both responses. The same layout applied to slopes describes curvature.",
      sketch:{"kind": "cells", "rows": [["First input", ["2", "3"]], ["Sum", ["5", "*6"]], ["Product", ["6", "*9"]]]}
    },
  },
  'lesson-58': {
    title:"Which parts of a layer matter most?",
    question:{
      text:"A layer can stretch one direction strongly and barely pass another. To make the layer smaller, which direction could we drop with the least effect on unit inputs?",
      sketch:{"kind": "arrows", "rows": [["Strong", [4, 0]], ["Weak", [0, 1]]]}
    },
    answer:{
      text:"The weak direction has the smaller effect. If we find the special input directions that the matrix stretches independently, we can keep the strongest ones and estimate the cost of dropping the rest.",
      sketch:{"kind": "bars", "title": "Stretch of a unit input", "bars": [["Strong direction", 4], ["Weak direction", 1]]}
    },
  },
  'lesson-59': {
    title:"Before the first update",
    question:{
      text:"A neuron adds signals from many inputs. If each contributes the same amount of variation, a wider layer can start with much larger scores. How small should its starting weights be?",
      sketch:{"kind": "bars", "title": "Inputs to one neuron", "bars": [["Narrow layer", 10], ["Wide layer", 100]]}
    },
    answer:{
      text:"Ten times as many independent contributions call for a tenth as much variation in each if the total is to stay steady. This is why the number of incoming connections affects the starting weights.",
      sketch:{"kind": "cells", "rows": [["Inputs", ["10", "100"]], ["Share each", ["1/10", "1/100"]]]}
    },
  },
  'lesson-60': {
    title:"When a neuron stops responding",
    question:{
      text:"Two different scores can give almost identical outputs on the flat part of a curve. Could moving the scores towards the middle help a network tell them apart?",
      sketch:{"kind": "scale", "rows": [["Near centre", [-1, 1]], ["Far out", [5, 7]]]}
    },
    answer:{
      text:"The same two-unit gap is much easier to see near the middle of an S-shaped activation. Normalisation can move scores into a range where small changes still affect the answer.",
      sketch:{"kind": "cells", "rows": [["Scores", ["−1 to 1", "5 to 7"]], ["Output gap", ["*0.46", "0.006"]]]}
    },
  },
  'lesson-61': {
    title:"Keeping the useful part of an update",
    question:{
      text:"Suppose each training step changes direction sideways but keeps pushing upwards. Can remembering earlier slopes quiet the sideways movement without losing the steady signal?",
      sketch:{"kind": "cells", "rows": [["Across", ["4", "−4", "4", "−4"]], ["Up", ["1", "1", "1", "1"]]]}
    },
    answer:{
      text:"Across two steps the sideways slopes cancel, while the upward components add. Keeping a running memory of recent slopes lets persistent directions stand out.",
      sketch:{"kind": "cells", "rows": [["Across", ["4", "−4", "*0"]], ["Up", ["1", "1", "*2"]]]}
    },
  },
  'lesson-62': {
    title:"A fair start for a moving average",
    question:{
      text:"Adam remembers both the direction and typical size of each slope. Before the first update those memories are empty. What goes wrong if we count an empty history as evidence of small slopes?",
      sketch:{"kind": "cells", "rows": [["History", ["?", "?", "?"]], ["First slope", ["5"]]]}
    },
    answer:{
      text:"With ninety percent of the weight saved for history, a first slope of five contributes only half a unit. Adam corrects that early shrinkage before deciding how far to move.",
      sketch:{"kind": "bars", "title": "First slope estimate", "bars": [["Raw average", 0.5], ["Corrected", 5]]}
    },
  },
  'lesson-63': {
    title:"A planned slowdown or an emergency stop",
    question:{
      text:"Training may need smaller steps near the end. A single unusually large slope can also send it off course early. Which problem needs a schedule and which needs a limit?",
      sketch:{"kind": "lines", "rows": [["Gradual change", [4, 3, 2, 1]], ["Sudden spike", [2, 2, 8, 2]]]}
    },
    answer:{
      text:"A schedule changes the planned step size over time. Clipping acts on an unusually long gradient when it arrives. Shortening the whole arrow by one factor preserves its direction.",
      sketch:{"kind": "arrows", "rows": [["Original", [3, 4]], ["Half length", [1.5, 2]]]}
    },
  },
  'lesson-64': {
    title:"Whose data fills the blank?",
    question:{
      text:"A model needs a value where a measurement is missing. Using a later observation to fill it would give the model information it could never have had. Which rows are safe to use?",
      sketch:{"kind": "cells", "rows": [["Training", ["40", "?", "60"]], ["Later", ["*90"]]]}
    },
    answer:{
      text:"Only forty and sixty were available. Their average gives fifty. Save that rule for later cases, even if the new readings look different. Otherwise the future affects the training inputs.",
      sketch:{"kind": "cells", "rows": [["Training", ["40", "*50", "60"]], ["Later", ["90"]]]}
    },
  },
  'lesson-65': {
    title:"Two perfect answers disagree",
    question:{
      text:"Two models fit every training pair exactly. One repeats the input and the other squares it. What tells us which prediction to trust when the next input is two?",
      sketch:{"kind": "cells", "rows": [["Input", ["0", "1", "2"]], ["Copy", ["0", "1", "*2"]], ["Square", ["0", "1", "*4"]]]}
    },
    answer:{
      text:"The data alone cannot decide. Choosing the straighter continuation adds an assumption. That preference for some rules over others is what a learner’s inductive bias means.",
      sketch:{"kind": "lines", "rows": [["Copy input", [0, 1, 2]], ["Square input", [0, 1, 4]]]}
    },
  },
  'lesson-66': {
    title:"Choosing the first question",
    question:{
      text:"A decision tree asks a yes-or-no question to separate labels. One possible split leaves both groups just as mixed as before. How can we tell which question is worth asking?",
      sketch:{"kind": "cells", "rows": [["Before", ["A", "B", "A", "B"]], ["Split 1", ["A", "B", "*A", "*B"]], ["Split 2", ["A", "A", "*B", "*B"]]]}
    },
    answer:{
      text:"The second split puts each label in its own group. Once we know the side, there is nothing left to guess. A tree searches for questions that reduce this uncertainty.",
      sketch:{"kind": "cells", "rows": [["Left group", ["A", "A"]], ["Right group", ["*B", "*B"]]]}
    },
  },
  'lesson-67': {
    title:"A tree that learns from mistakes",
    question:{
      text:"A model gives the same answer on three rows. It guesses too high on one and far too low on another. What should the next tree learn to add to each guess?",
      sketch:{"kind": "cells", "rows": [["Target", ["3", "5", "10"]], ["Prediction", ["4", "4", "4"]]]}
    },
    answer:{
      text:"Subtract each guess from its target. The new tree tries to predict those corrections. In a random forest trees train separately. In boosting each new tree learns from earlier mistakes.",
      sketch:{"kind": "cells", "rows": [["Target", ["3", "5", "10"]], ["Prediction", ["4", "4", "4"]], ["Needed", ["−1", "+1", "*+6"]]]}
    },
  },
  'lesson-68': {
    title:"Leaving room for new examples",
    question:{
      text:"Several boundaries classify every training point correctly. If a new example lands slightly beyond the edge of its group, which boundary gives it the most room?",
      sketch:{"kind": "scale", "rows": [["Class A", [1, 3]], ["Class B", [5, 7]]]}
    },
    answer:{
      text:"Place the cut at four. The closest points on either side now have equal clearance. Those two points determine the widest gap, which is why they are called support vectors.",
      sketch:{"kind": "scale", "rows": [["Class A", [1, 3]], ["Cut", [4]], ["Class B", [5, 7]]]}
    },
  },
  'lesson-69': {
    title:"A group or an unusual reading?",
    question:{
      text:"A model sees five measurements close together and one far away. Without labels, should the last reading form its own group or be flagged as unusual?",
      sketch:{"kind": "scale", "rows": [["Readings", [0, 1, 2, 3, 4, 9]]]}
    },
    answer:{
      text:"That depends on how we define a group. Requiring several close neighbours leaves nine isolated. A method that assigns every point to a centre has to place it somewhere.",
      sketch:{"kind": "scale", "rows": [["Crowded", [0, 1, 2, 3, 4]], ["Isolated", [9]]]}
    },
  },
  'lesson-70': {
    title:"Checking a promise of confidence",
    question:{
      text:"A model calls each of ten events eighty percent likely. We expect about eight to happen. How do we test that promise when we have too few examples to leave many unused?",
      sketch:{"kind": "cells", "rows": [["Five pairs", ["1", "2", "3", "4", "5"]], ["Check", ["*Test", "Fit", "Fit", "Fit", "Fit"]]]}
    },
    answer:{
      text:"Take turns holding out each pair. Every prediction then comes from a model that did not train on that row. Comparing the promised chances with observed frequencies checks calibration.",
      sketch:{"kind": "cells", "rows": [["Round 1", ["*Test", "Fit", "Fit"]], ["Round 2", ["Fit", "*Test", "Fit"]], ["Round 3", ["Fit", "Fit", "*Test"]]]}
    },
  },
  'lesson-71': {
    title:"Detecting an edge anywhere",
    question:{
      text:"Two neighbouring pixels are both bright. Only one sits at the boundary between dark and bright. How can a model find that boundary wherever it appears?",
      sketch:{"kind": "pixels", "rows": [["Brightness", ["0011", "0011", "0011"]], ["Boundary", ["0010", "0010", "0010"]]]}
    },
    answer:{
      text:"Subtract the left pixel from the right pixel in each pair. Equal neighbours cancel. Only the jump survives. Sliding those same two weights across the image lets one detector work everywhere.",
      sketch:{"kind": "cells", "rows": [["Brightness", ["2", "2", "7", "7"]], ["Change", ["0", "*5", "0"]]]}
    },
  },
  'lesson-72': {
    title:"Keeping a pattern as the image shrinks",
    question:{
      text:"A detector has marked several strong responses. If we keep only the largest one from each pair, what survives and what do we lose about its exact position?",
      sketch:{"kind": "cells", "rows": [["Responses", ["1", "*4", "2", "*3", "*5", "0"]], ["Kept", ["4", "3", "5"]]]}
    },
    answer:{
      text:"We retain the size of each strongest response and lose its exact location inside the pair. Moving to the next pair by two positions sets the stride to two.",
      sketch:{"kind": "cells", "rows": [["Original", ["1", "4", "2", "3", "5", "0"]], ["Pooling", ["*4", "*3", "*5"]]]}
    },
  },
  'lesson-73': {
    title:"When the order carries meaning",
    question:{
      text:"A sensor sends one large reading. Was it just now or three steps ago? Adding the readings gives the same total, so what does a network need to remember instead?",
      sketch:{"kind": "cells", "rows": [["Early", ["*4", "0", "0"]], ["Late", ["0", "0", "*4"]]]}
    },
    answer:{
      text:"Keep part of the previous reading at every step. The earlier four fades to one after two halvings. A four arriving last still counts in full, so now order changes the output.",
      sketch:{"kind": "cells", "rows": [["Early", ["4", "2", "*1"]], ["Late", ["0", "0", "*4"]]]}
    },
  },
  'lesson-74': {
    title:"Remembering through a long gap",
    question:{
      text:"A network may need an early clue much later. If it automatically halves the memory each step, that clue soon vanishes. Could it learn when to keep information and when to replace it?",
      sketch:{"kind": "lines", "rows": [["Automatic fading", [8, 4, 2, 1]], ["Keep the clue", [8, 8, 8, 8]]]}
    },
    answer:{
      text:"Let the model separately choose how much old information to keep and how much new information to write. Keeping everything and writing nothing can carry a clue across a quiet stretch.",
      sketch:{"kind": "cells", "rows": [["Input", ["8", "0", "0"]], ["Memory", ["8", "*8", "*8"]]]}
    },
  },
  'lesson-75': {
    title:"Blending old and new information",
    question:{
      text:"A sensor reading changes abruptly. A network could keep its earlier estimate, switch completely or move partway. How can one control choose how much memory to replace?",
      sketch:{"kind": "scale", "rows": [["Old", [0.8]], ["New input", [0.2]], ["Halfway", [0.5]]]}
    },
    answer:{
      text:"Give the old memory and a new proposal complementary shares. A small share for the proposal lets the model respond gradually. The network learns how to set that share from the context.",
      sketch:{"kind": "cells", "rows": [["Old share", ["100%", "75%", "50%"]], ["New share", ["0%", "25%", "50%"]]]}
    },
  },
  'lesson-76': {
    title:"Learning just the correction",
    question:{
      text:"A deep network already has a useful value of five. The next layer only needs to add a tenth. Why make it reconstruct the whole value if we can carry five forward directly?",
      sketch:{"kind": "path", "rows": [["Direct", ["5", "5"]], ["Correction", ["5", "0.1"]]]}
    },
    answer:{
      text:"Adding the small correction gives five point one. Even a layer that learns to output zero leaves the original information intact. This direct path also gives gradients a way back.",
      sketch:{"kind": "path", "rows": [["Input", ["5", "Add", "5.1"]], ["Change", ["0.1", "Add", "5.1"]]]}
    },
  },
  'lesson-77': {
    title:"When the answer has a different length",
    question:{
      text:"A translation may need fewer words than the original. If each input position cannot simply produce one output, how does the model decide what to say and when to stop?",
      sketch:{"kind": "cells", "rows": [["Read", ["1", "2", "3"]], ["Write", ["A", "B", "*Stop"]]]}
    },
    answer:{
      text:"Read the whole input into a useful representation. Then predict one output at a time, including a special stop symbol. This separates how much we read from how much we write.",
      sketch:{"kind": "path", "rows": [["Read", ["A B C", "Encode"]], ["Generate", ["A", "B", "Stop"]]]}
    },
  },
  'lesson-78': {
    title:"Learning from connections",
    question:{
      text:"Four locations are joined in a chain. Predicting traffic at B might require readings from A and C. How can a network use the actual connections to decide who shares information?",
      sketch:{"kind": "path", "rows": [["Locations", ["A", "B", "C", "D"]], ["Readings", ["2", "3", "6", "10"]]]}
    },
    answer:{
      text:"Let each location collect messages from its immediate neighbours. One round brings B news from A and C. A second round can carry information from D through C.",
      sketch:{"kind": "cells", "rows": [["One round", ["A", "*B", "C"]], ["Two rounds", ["A", "*B", "C", "*D"]]]}
    },
  },
  'lesson-79': {
    title:"What counts as one piece of text?",
    question:{
      text:"A language model needs numbers it can look up. Giving every word its own number makes rare words difficult to cover. Can repeated smaller pieces shorten the input too?",
      sketch:{"kind": "cells", "rows": [["Letters", ["*a", "*b", "*a", "*b", "c"]], ["Pieces", ["ab", "ab", "c"]]]}
    },
    answer:{
      text:"The pair a followed by b occurs twice. Giving that pair one entry in the vocabulary shortens five positions to three. We trade a larger lookup table for a shorter sequence.",
      sketch:{"kind": "cells", "rows": [["Before", ["a", "b", "a", "b", "c"]], ["After", ["*ab", "*ab", "c"]]]}
    },
  },
  'lesson-80': {
    title:"The same words in a different order",
    question:{
      text:"Swapping two names changes who helped whom. If the model looks up the same numbers for each word in both sentences, how can it tell which name came first?",
      sketch:{"kind": "cells", "rows": [["First", ["*Ana", "helps", "Sam"]], ["Second", ["*Sam", "helps", "Ana"]]]}
    },
    answer:{
      text:"Add a signal that depends on position. Even two identical words can now have different representations. Using a rotating arrow for that signal also gives us a way to measure the gap between positions.",
      sketch:{"kind": "cells", "rows": [["Word", ["Ana", "helps", "Sam"]], ["Position", ["1", "2", "3"]], ["Direction", ["→", "↑", "←"]]]}
    },
  },
  'lesson-81': {
    title:"What does “it” refer to?",
    question:{
      text:"In this sentence, the word it needs information about the key. A model must decide where to look and what to bring back. Why should those be separate jobs?",
      sketch:{"kind": "cells", "rows": [["Context", ["The", "*key", "fell"]], ["Next", ["*It", "broke"]]]}
    },
    answer:{
      text:"The current word can ask for an object. Other words offer clues about whether they match. Once selected, the matching word can send information beyond the clue used to find it.",
      sketch:{"kind": "path", "rows": [["Match", ["It", "Object", "Key"]], ["Transfer", ["Key", "Details", "It"]]]}
    },
  },
  'lesson-82': {
    title:"Who sends the most information?",
    question:{
      text:"A word may match one neighbour very well while another has a much stronger signal to send. Does the best match always contribute the most to the updated word?",
      sketch:{"kind": "cells", "rows": [["Match", ["*Strong", "Weak"]], ["Value sent", ["2", "*10"]]]}
    },
    answer:{
      text:"Suppose the first neighbour gets four fifths of the attention. Four fifths of two is still less than one fifth of ten. To understand the result we need both the shares and the values.",
      sketch:{"kind": "attention", "description": "80 percent of 2 contributes 1.6, while 20 percent of 10 contributes 2."}
    },
  },
  'lesson-83': {
    title:"Hiding tomorrow’s answer",
    question:{
      text:"During training the whole sentence is already on screen. The model must predict the next word without seeing it. Which positions should be visible when it has read through B?",
      sketch:{"kind": "cells", "rows": [["Full text", ["A", "B", "C"]], ["At B", ["A", "B", "?"]]]}
    },
    answer:{
      text:"B can read A and itself. C is the answer we are predicting. A mask excludes it before the scores turn into shares, so no information can come back along that route.",
      sketch:{"kind": "cells", "rows": [["At A", ["A", "×", "×"]], ["At B", ["A", "B", "×"]], ["At C", ["A", "B", "C"]]]}
    },
  },
  'lesson-84': {
    title:"Two questions about one sentence",
    question:{
      text:"To interpret a word, the model may need both who acted and what they did. If two signals are averaged immediately, can we still tell which was which?",
      sketch:{"kind": "path", "rows": [["Signals", ["2 and 8", "5"]], ["Different", ["4 and 6", "5"]]]}
    },
    answer:{
      text:"Both pairs gave five, so the original distinction disappeared. Separate attention heads can favour different sources and keep their answers apart until the model decides how to combine them.",
      sketch:{"kind": "cells", "rows": [["Source", ["2", "8"]], ["Head 1", ["*90%", "10%"]], ["Head 2", ["10%", "*90%"]]]}
    },
  },
  'lesson-85': {
    title:"Where words exchange information",
    question:{
      text:"A Transformer has to let words share context and also process each word’s new information. If we change one word, which operation could change its neighbour too?",
      sketch:{"kind": "cells", "rows": [["Original", ["river", "*bank"]], ["Changed", ["central", "*bank"]]]}
    },
    answer:{
      text:"Attention can carry a clue from river to bank. The next operation works on each updated word individually. Together they form the two main computations in a Transformer block.",
      sketch:{"kind": "path", "rows": [["Share", ["River", "Bank"]], ["Process", ["Bank", "Meaning"]]]}
    },
  },
  'lesson-86': {
    title:"Reading a sentence versus writing it",
    question:{
      text:"A translator has the entire original sentence but only part of the translation. Why should it be able to look ahead on one side and be prevented on the other?",
      sketch:{"kind": "cells", "rows": [["Source", ["A", "B", "C", "D"]], ["Reply", ["X", "Y", "?", "?"]]]}
    },
    answer:{
      text:"An encoder can use both sides of a word in the original. A decoder writes in order. It can consult the entire encoded original while reading only the reply so far.",
      sketch:{"kind": "cells", "rows": [["Source", ["A", "B", "C", "D"]], ["Reply", ["X", "Y", "×", "×"]]]}
    },
  },
  'lesson-87': {
    title:"The price of a longer prompt",
    question:{
      text:"An attention layer compares each token with other tokens. Doubling the prompt gives twice as many questions and twice as many places to look. How much extra work is that?",
      sketch:{"kind": "pixels", "rows": [["Two tokens", ["1100", "1100", "0000", "0000"]], ["Four tokens", ["1111", "1111", "1111", "1111"]]]}
    },
    answer:{
      text:"Both sides of the comparison grid double. Four pairs become sixteen. This fourfold increase is why fitting a longer prompt can be much harder than storing its words.",
      sketch:{"kind": "bars", "title": "Full comparison count", "bars": [["Two tokens", 4], ["Four tokens", 16]]}
    },
  },
  'lesson-88': {
    title:"Generating one piece at a time",
    question:{
      text:"A model can choose the more likely first word yet miss the most likely complete phrase. What matters about the choices that come after it?",
      sketch:{"kind": "bars", "title": "Chance of first symbol in percent", "bars": [["A", 60], ["B", 40]]}
    },
    answer:{
      text:"Suppose A splits its chance equally across two endings, but B has just one ending. Each complete A path then gets thirty percent. The B path wins with forty percent.",
      sketch:{"kind": "bars", "title": "Complete paths in percent", "bars": [["A then A", 30], ["A then B", 30], ["B then A", 40]]}
    },
  },
  'lesson-89': {
    title:"Learning what can be left out",
    question:{
      text:"Every second measurement here is twice the first. If a network has room to pass only one number forward, can it learn to reconstruct both without a separate answer label?",
      sketch:{"kind": "cells", "rows": [["First", ["1", "2", "3"]], ["Second", ["2", "4", "6"]]]}
    },
    answer:{
      text:"Keep the first coordinate and double it to reconstruct the second. Compare the reconstruction with the original input. The input itself provides the target for learning both operations.",
      sketch:{"kind": "path", "rows": [["Compress", ["2 and 4", "2"]], ["Recover", ["2", "2 and 4"]]]}
    },
  },
  'lesson-90': {
    title:"Can we generate from a compressed code?",
    question:{
      text:"An ordinary autoencoder may leave gaps between codes where it never learned to reconstruct anything. What if each example trained a whole neighbourhood of codes instead?",
      sketch:{"kind": "scale", "rows": [["Single codes", [1, 3]], ["Nearby draws", [0.7, 1, 1.4, 2.6, 3, 3.2]]]}
    },
    answer:{
      text:"Draw slightly different codes for the same example and ask them to reconstruct it. Encouraging those clouds to occupy a familiar region also gives us somewhere to draw new codes when generating.",
      sketch:{"kind": "scale", "rows": [["Centre", [2]], ["Possible codes", [1.5, 1.9, 2.1, 2.5]]]}
    },
  },
  'lesson-91': {
    title:"Learning from a second model",
    question:{
      text:"A generator makes samples without a single correct picture to copy. Could a second model’s attempts to distinguish real from generated examples tell the first what to improve?",
      sketch:{"kind": "path", "rows": [["Real", ["Example", "Judge", "?"]], ["Generated", ["Sample", "Judge", "?"]]]}
    },
    answer:{
      text:"The judge learns which clues distinguish the two groups. The generator uses the judge’s response to adjust what it creates. As the examples improve, the judge has a harder task.",
      sketch:{"kind": "path", "rows": [["Judge", ["Samples", "Real?", "Score"]], ["Generator", ["Score", "Adjust", "Sample"]]]}
    },
  },
  'lesson-92': {
    title:"Building a task with a known answer",
    question:{
      text:"To teach a model to remove noise we first need examples where we know the noise. What happens to a clean pattern as we mix in more randomness at every step?",
      sketch:{"kind": "pixels", "rows": [["Clean", ["010", "111", "010"]], ["Corrupted", ["110", "101", "011"]]]}
    },
    answer:{
      text:"Keeping the original lets us calculate exactly what was added. That supplies a training target at every noise level. We also need to control the size of the mixture as structure fades.",
      sketch:{"kind": "pixels", "rows": [["Structure", ["010", "111", "010"]], ["Noise mask", ["100", "010", "001"]]]}
    },
  },
  'lesson-93': {
    title:"Learning to undo the damage",
    question:{
      text:"During training we know the random noise we added to an image. When generating, the model sees only the mixture. If it can estimate the noise, what can it recover?",
      sketch:{"kind": "path", "rows": [["Training", ["Clean", "Mix", "Noisy"]], ["Recovery", ["Noisy", "Estimate", "?"]]]}
    },
    answer:{
      text:"Subtract the estimated noise contribution, then undo the shrinking of the original signal. A small error in that estimate matters more when very little of the original is left.",
      sketch:{"kind": "path", "rows": [["Mixture", ["1.8", "Add 0.6", "2.4"]], ["Recover", ["2.4", "Divide by 0.8", "3"]]]}
    },
  },
  'lesson-94': {
    title:"Learning the direction of travel",
    question:{
      text:"A generator can also learn how to move a noisy point towards data. If the starting point is two and the target is eight, what direction and speed would connect them in one unit of time?",
      sketch:{"kind": "scale", "rows": [["Start", [2]], ["Halfway", [5]], ["Target", [8]]]}
    },
    answer:{
      text:"Move six units to the right over one unit of time. A training pair gives us the motion to aim for. During generation the model predicts the motion from the current position and time alone.",
      sketch:{"kind": "cells", "rows": [["Time", ["Start", "Half", "End"]], ["Position", ["2", "*5", "8"]]]}
    },
  },
  'lesson-95': {
    title:"Learning which caption belongs",
    question:{
      text:"A model that gives every image and every caption the same description will always match the correct pair. Why does comparing it with the wrong caption expose the problem?",
      sketch:{"kind": "cells", "rows": [["Photo", ["Cat", "Cat"]], ["Caption", ["*Cat", "Car"]], ["Match", ["High", "High"]]]}
    },
    answer:{
      text:"If both captions score equally, the model cannot select the right one. Rewarding the correct match relative to competitors forces the representation to capture useful differences.",
      sketch:{"kind": "cells", "rows": [["Caption", ["Cat", "Car"]], ["Before", ["50%", "50%"]], ["Goal", ["*Higher", "Lower"]]]}
    },
  },
  'lesson-96': {
    title:"When the smaller reward wins",
    question:{
      text:"An agent learns by acting and observing rewards. One choice pays more now but ends the run. Can the choice with a smaller first reward be better overall?",
      sketch:{"kind": "path", "rows": [["Action A", ["4", "End"]], ["Action B", ["2", "6"]]]}
    },
    answer:{
      text:"With no penalty for waiting, the second path pays eight in total. If later rewards count for less, the decision can change. Reinforcement learning connects actions to those longer consequences.",
      sketch:{"kind": "bars", "title": "Total without discounting", "bars": [["Action A", 4], ["Action B", 8]]}
    },
  },
  'lesson-97': {
    title:"Putting a value on where we land",
    question:{
      text:"An action leads to one of two possible situations. We already know what each is worth from then on. Can we value the action without replaying every future move?",
      sketch:{"kind": "bars", "title": "Expected reward after arrival", "bars": [["Left", 4], ["Right", 12]]}
    },
    answer:{
      text:"Weight each destination by how often we reach it. With equal chances the future is worth eight on average. The Bellman equation combines that future value with the immediate reward.",
      sketch:{"kind": "scale", "rows": [["Destinations", [4, 12]], ["Average", [8]]]}
    },
  },
  'lesson-98': {
    title:"The choice we never try",
    question:{
      text:"An agent estimates that A pays more than B. If it always follows that estimate, how could it discover that it underestimated B?",
      sketch:{"kind": "bars", "title": "Current estimates", "bars": [["Action A", 2], ["Action B", 1]]}
    },
    answer:{
      text:"Occasionally try the less promising action. Its observed reward and the next available choices give us evidence to revise the estimate. That is how exploration can change a future decision.",
      sketch:{"kind": "path", "rows": [["Always A", ["Choose A", "B unknown"]], ["Explore", ["Try B", "Update B"]]]}
    },
  },
  'lesson-99': {
    title:"Learning how often to choose an action",
    question:{
      text:"An agent can learn probabilities for actions directly. A good outcome suggests repeating an action, but should an ordinary reward count as good when we expected more?",
      sketch:{"kind": "bars", "title": "Current choices in percent", "bars": [["A", 60], ["B", 40]]}
    },
    answer:{
      text:"Compare the return with what was expected. An action that earned four when we expected five fell short. That comparison can reduce its chance even though it earned positive points.",
      sketch:{"kind": "bars", "title": "Return on one attempt", "bars": [["Expected", 5], ["Actual", 4]]}
    },
  },
  'lesson-100': {
    title:"How much should one success change?",
    question:{
      text:"One action beats the expected reward by three. That suggests making it more likely, but a single result could be lucky. How can we limit the incentive to change too much at once?",
      sketch:{"kind": "bars", "title": "Total reward", "bars": [["Expected", 5], ["Received", 8]]}
    },
    answer:{
      text:"Compare how likely the action is before and after the change. For a good outcome, we can stop giving extra credit once that ratio grows too large. The actual probability can still move further.",
      sketch:{"kind": "cells", "rows": [["Old chance", ["40%"]], ["New chance", ["60%"]], ["Ratio", ["*1.5"]]]}
    },
  },
  'lesson-101': {
    title:"What happens off the demonstrated path?",
    question:{
      text:"A model learns by copying successful actions. One small mistake takes it somewhere the demonstrations never visited. What can it learn about recovery from those records alone?",
      sketch:{"kind": "cells", "rows": [["Expert", ["A", "B", "C", "D"]], ["Learner", ["A", "B", "*X", "?"]]]}
    },
    answer:{
      text:"The records show what worked at B, not at X. Copying cannot supply a missing recovery example. Learning from stored rewards also depends on which actions the records actually cover.",
      sketch:{"kind": "path", "rows": [["Known", ["B", "C", "D"]], ["Unseen", ["X", "?", "?"]]]}
    },
  },
  'lesson-102': {
    title:"Which action earned the reward?",
    question:{
      text:"Only the last action gets points, yet earlier choices made it possible. How can the first choice learn from a reward that arrived two steps later?",
      sketch:{"kind": "cells", "rows": [["Action", ["1", "2", "3"]], ["Reward", ["0", "0", "*8"]]]}
    },
    answer:{
      text:"Carry the final reward backwards. If every delay halves its influence, eight is worth four one step earlier and two at the start. Earlier actions can now receive a learning signal.",
      sketch:{"kind": "cells", "rows": [["Immediate", ["0", "0", "8"]], ["Counting later", ["*2", "*4", "8"]]]}
    },
  },
  'lesson-103': {
    title:"Where language models get their targets",
    question:{
      text:"A sentence already contains its own training answers. At each position, what should we hide and ask the model to predict from the text so far?",
      sketch:{"kind": "cells", "rows": [["Read", ["A", "B", "A"]], ["Predict", ["B", "A", "*End"]]]}
    },
    answer:{
      text:"Shift a copy of the text left by one place. After A the target is B. After A and B it is A. The input at each position must be kept from seeing its own target.",
      sketch:{"kind": "path", "rows": [["First", ["A", "Predict B"]], ["Second", ["A B", "Predict A"]]]}
    },
  },
  'lesson-104': {
    title:"How surprised was the model?",
    question:{
      text:"Two correct words arrived in sequence. The model assigned one a quarter of its probability and the other half. How can we combine those chances into a single difficulty score for the text?",
      sketch:{"kind": "bars", "title": "Chance given to the actual word in percent", "bars": [["First", 25], ["Second", 50]]}
    },
    answer:{
      text:"A quarter feels like choosing among four equally likely options. A half feels like choosing among two. Perplexity expresses the combined difficulty as an equivalent number of choices.",
      sketch:{"kind": "bars", "title": "Equivalent choices", "bars": [["First word", 4], ["Second word", 2]]}
    },
  },
  'lesson-105': {
    title:"Teaching a model how to reply",
    question:{
      text:"A pretrained model can continue a prompt by writing another question. We want it to answer. When we show a good example, which words should earn credit for the reply?",
      sketch:{"kind": "cells", "rows": [["Sequence", ["A", "B", "*A"]], ["Role", ["Ask", "Ask", "*Reply"]]]}
    },
    answer:{
      text:"Let the model read the whole question, but count the errors on the reply. The question still shapes the answer, so its representation can still receive a learning signal.",
      sketch:{"kind": "cells", "rows": [["Targets", ["B", "A"]], ["Score", ["Skip", "*Count"]]]}
    },
  },
  'lesson-106': {
    title:"A small trainable route",
    question:{
      text:"Changing every weight of a large model is expensive. Could a few shared adjustments affect every output while leaving the original weights untouched?",
      sketch:{"kind": "path", "rows": [["Fixed", ["3 inputs", "Layer", "4 outputs"]], ["New path", ["3 inputs", "1 value", "4 outputs"]]]}
    },
    answer:{
      text:"Pass the inputs through one shared number, then send a different multiple of it to each output. All outputs can change, but the changes are linked. That restriction saves trainable weights.",
      sketch:{"kind": "bars", "title": "Adjustable weights for this example", "bars": [["Full table", 12], ["One shared value", 7]]}
    },
  },
  'lesson-107': {
    title:"When several replies could be right",
    question:{
      text:"Reviewers may agree that one reply is better without agreeing on a numerical grade. How can a model learn from the order of two replies instead of an absolute score?",
      sketch:{"kind": "bars", "title": "Scores for the same prompt", "bars": [["Preferred A", 3], ["Other B", 1]]}
    },
    answer:{
      text:"Use the gap. Shifting both grades up by ten preserves the preference. A larger gap can express stronger confidence that the reviewer would pick A.",
      sketch:{"kind": "cells", "rows": [["Reply", ["A", "B"]], ["Original", ["3", "1"]], ["Shifted", ["13", "11"]]]}
    },
  },
  'lesson-108': {
    title:"From human choices to model behaviour",
    question:{
      text:"A scoring model has learned which answers people prefer. How can we encourage better replies without letting the language model chase that score at the expense of everything else it learned?",
      sketch:{"kind": "bars", "title": "Starting chances in percent", "bars": [["Reply A", 50], ["Reply B", 50]]}
    },
    answer:{
      text:"Reward replies the judge likes and charge for moving too far from a reference model. Both terms affect which change is worthwhile. A higher reward alone need not win.",
      sketch:{"kind": "path", "rows": [["Benefit", ["Reply", "Reward"]], ["Cost", ["Change", "Penalty"]]]}
    },
  },
  'lesson-109': {
    title:"Learning from a chosen and rejected pair",
    question:{
      text:"A reviewer picks A. The starting model already gives A twice the chance of B. How can we tell whether training strengthened that preference without first training a separate judge?",
      sketch:{"kind": "bars", "title": "Starting chances in percent", "bars": [["Chosen A", 40], ["Rejected B", 20], ["Other replies", 40]]}
    },
    answer:{
      text:"Compare the new odds of A against B with the original odds. Raising both chances proportionally leaves the preference unchanged. The chosen reply needs to gain relative to the rejected one.",
      sketch:{"kind": "cells", "rows": [["Reply", ["A", "B"]], ["Before", ["40%", "20%"]], ["After", ["60%", "30%"]]]}
    },
  },
  'lesson-110': {
    title:"Turning probabilities into text",
    question:{
      text:"A language model has assigned chances to three possible words. Always choosing the leader would hide the other possibilities. How could repeated choices reflect all three chances?",
      sketch:{"kind": "bars", "title": "Next word in percent", "bars": [["A", 50], ["B", 30], ["C", 20]]}
    },
    answer:{
      text:"Divide a line into regions proportional to the probabilities. A random point is more likely to land in a wider region. Even the smallest region can win on a particular draw.",
      sketch:{"kind": "shares", "description": "A covers half the line, B covers three tenths, C covers two tenths."}
    },
  },
  'lesson-111': {
    title:"What stays the same between words?",
    question:{
      text:"Generating one more word makes the text longer. Earlier words still cannot see the new word. Which parts of their attention calculation can the model safely reuse?",
      sketch:{"kind": "cells", "rows": [["Prompt", ["A", "B", "C"]], ["Next step", ["A", "B", "C", "*D"]]]}
    },
    answer:{
      text:"Save the keys and values for the prompt. The new word still has to compare its query with earlier keys, but those keys and values no longer have to be rebuilt.",
      sketch:{"kind": "cells", "rows": [["Previous", ["A", "B", "C"]], ["Saved", ["*A", "*B", "*C"]], ["Compute", ["D"]]]}
    },
  },
  'lesson-112': {
    title:"Fitting weights into less memory",
    question:{
      text:"A model may contain billions of weights. Storing fewer digits for each saves space. When two nearby weights share the same stored value, what distinction is lost?",
      sketch:{"kind": "path", "rows": [["First", ["1.01", "1.0"]], ["Second", ["1.03", "1.0"]]]}
    },
    answer:{
      text:"The two weights now look identical to the model. Quantisation trades the ability to distinguish nearby values for fewer possible codes, which take fewer bits to store.",
      sketch:{"kind": "scale", "rows": [["Original", [1.01, 1.03]], ["Rounded", [1]]]}
    },
  },
  'lesson-113': {
    title:"Why the live answer changed",
    question:{
      text:"Two systems use identical weights but disagree on the same raw reading. Before blaming the model, what number actually reached it in each system?",
      sketch:{"kind": "path", "rows": [["During test", ["4", "Scaled", "Model"]], ["Live", ["4", "Raw", "Model"]]]}
    },
    answer:{
      text:"Training may have centred and scaled the reading before prediction. Sending the raw reading changes the input to the learned rule. Deploying a model includes preserving those preparation steps.",
      sketch:{"kind": "path", "rows": [["Test", ["4", "Prepare", "Model"]], ["Corrected", ["4", "Prepare", "Model"]]]}
    },
  },
  'lesson-114': {
    title:"Finding the right passage",
    question:{
      text:"A question asks for the current price. Yesterday’s price list uses almost the same words. How can a search model find related text, and what can similarity alone fail to check?",
      sketch:{"kind": "cells", "rows": [["Question", ["Price", "*Today"]], ["Result A", ["Price", "Yesterday"]], ["Result B", ["Fee", "*Today"]]]}
    },
    answer:{
      text:"Similarity helps us find candidates. We still need to check that the passage names the requested price and date. A relevant-looking result can be insufficient evidence.",
      sketch:{"kind": "cells", "rows": [["Result", ["A", "B"]], ["Current", ["No", "*Yes"]], ["Related", ["Yes", "Yes"]]]}
    },
  },
  'lesson-115': {
    title:"Answering from evidence",
    question:{
      text:"A model is asked for a membership fee that may have changed since training. Finding a page about membership is only the first step. Does the text actually contain the fee?",
      sketch:{"kind": "cells", "rows": [["Page A", ["Membership", "Name"]], ["Page B", ["Membership", "*Fee"]]]}
    },
    answer:{
      text:"Only the second page supplies the missing fact. Retrieval chooses the passage and generation uses it to compose the reply. A failure at either step can leave the answer unsupported.",
      sketch:{"kind": "path", "rows": [["Search", ["Question", "Page B"]], ["Write", ["Fee", "Reply"]]]}
    },
  },
  'lesson-116': {
    title:"A request is not a result",
    question:{
      text:"A model can write a plausible answer to a multiplication question. If it asks a calculator instead, when does the system actually have a result it can check?",
      sketch:{"kind": "path", "rows": [["Guess", ["Question", "Model", "Answer"]], ["Check", ["Request", "Calculator", "Result"]]]}
    },
    answer:{
      text:"A request records what the model wants done. A returned observation records what the calculator actually produced. A controller checks that result before letting the model continue.",
      sketch:{"kind": "path", "rows": [["Request", ["37 times 24", "Calculator"]], ["Return", ["888", "Check"]]]}
    },
  },
  'lesson-117': {
    title:"Giving a language model a picture",
    question:{
      text:"A text model expects an ordered list of vectors. A picture is a grid. How can we turn it into a list while keeping enough information to locate each patch?",
      sketch:{"kind": "pixels", "rows": [["Picture", ["1100", "1100", "0001", "0010"]], ["Patches", ["1122", "1122", "3344", "3344"]]]}
    },
    answer:{
      text:"Cut the picture into small patches, describe each with a vector and retain its location. The same patches in the wrong order could describe a different image.",
      sketch:{"kind": "cells", "rows": [["Upper row", ["1", "2"]], ["Lower row", ["3", "4"]], ["Sequence", ["1", "2", "3", "4"]]]}
    },
  },
  'lesson-118': {
    title:"Which answers actually improved?",
    question:{
      text:"Two versions can achieve the same total score while fixing different cases and breaking others. What would we miss if we looked only at the totals?",
      sketch:{"kind": "cells", "rows": [["Old", ["✓", "✓", "×", "×"]], ["New", ["✓", "*×", "*✓", "×"]]]}
    },
    answer:{
      text:"One old success broke and one failure was fixed. Comparing the same cases side by side reveals changes that cancel in the total. Count the disagreements before interpreting a score change.",
      sketch:{"kind": "cells", "rows": [["Case", ["1", "2", "3", "4"]], ["Change", ["Same", "*Lost", "*Won", "Same"]]]}
    },
  },
  'lesson-119': {
    title:"What does twice as large cost?",
    question:{
      text:"Training uses the same weights repeatedly across many tokens. If we double both the number of weights and the tokens processed, how many times will the weights be used?",
      sketch:{"kind": "pixels", "rows": [["Original", ["1100", "1100", "0000", "0000"]], ["Both doubled", ["1111", "1111", "1111", "1111"]]]}
    },
    answer:{
      text:"Four uses become sixteen. A larger model costs more for each token and more tokens repeat that extra work. We can estimate training cost by first counting a single weight’s operations.",
      sketch:{"kind": "bars", "title": "Weight uses", "bars": [["Two by two", 4], ["Four by four", 16]]}
    },
  },
  'lesson-120': {
    title:"A worse score with unchanged predictions",
    question:{
      text:"Our model misses one in ten cases in group A and five in ten in group B. If more requests come from B tomorrow, can overall performance fall even when both rates stay fixed?",
      sketch:{"kind": "bars", "title": "Errors per ten cases", "bars": [["Group A", 1], ["Group B", 5]]}
    },
    answer:{
      text:"More requests now come from the harder group. Its unchanged error rate gets more weight. Monitor both the mix of requests and the errors inside each group to tell these causes apart.",
      sketch:{"kind": "bars", "title": "Expected misses per hundred", "bars": [["All A", 10], ["Half each", 30], ["All B", 50]]}
    },
  },
  'lesson-121': {
    title:"How much should new evidence change a belief?",
    question:{
      text:"Two models start with very different amounts of evidence for a success rate. Each observes one more success. Should the same new observation move both estimates equally?",
      sketch:{"kind": "cells", "rows": [["Small sample", ["1 of 2", "*Win"]], ["Large sample", ["50 of 100", "*Win"]]]}
    },
    answer:{
      text:"Adding a win to one out of two changes the observed fraction much more than adding one to fifty out of a hundred. Bayesian learning also tracks which underlying rates are still plausible.",
      sketch:{"kind": "cells", "rows": [["Before", ["1 of 2", "50 of 100"]], ["After", ["*2 of 3", "*51 of 101"]]]}
    },
  },
  'lesson-122': {
    title:"What could more data resolve?",
    question:{
      text:"Two models predict different averages, and actual outcomes vary around each average. Even if we knew which model was right, how much variation would remain?",
      sketch:{"kind": "scale", "rows": [["Model A", [3, 4, 5]], ["Model B", [5, 6, 7]]]}
    },
    answer:{
      text:"Knowing the right model removes the disagreement about the centre. It does not make every outcome equal to that centre. We can measure the two sources of spread separately.",
      sketch:{"kind": "scale", "rows": [["Known centre", [4]], ["Outcomes", [3, 4, 5]]]}
    },
  },
  'lesson-123': {
    title:"What should a smaller model learn?",
    question:{
      text:"A teacher chooses A twice. The first decision is almost a tie and the second is nearly certain. Could a smaller model learn that distinction from the winning label alone?",
      sketch:{"kind": "cells", "rows": [["Choice", ["A", "B"]], ["Close", ["*51%", "49%"]], ["Certain", ["*99%", "1%"]]]}
    },
    answer:{
      text:"A hard label throws away the near tie. Distillation lets a smaller network learn from the full set of chances. Pruning tackles size differently by removing parts of a network.",
      sketch:{"kind": "bars", "title": "Chance given to B in percent", "bars": [["Close call", 49], ["Clear winner", 1]]}
    },
  },
  'lesson-124': {
    title:"Using only part of a large network",
    question:{
      text:"A layer contains several smaller networks. Each token can use just a few. How much work can we save, and do the unused weights still need to be stored?",
      sketch:{"kind": "cells", "rows": [["Experts", ["1", "2", "3", "4"]], ["Token A", ["*On", "Off", "*On", "Off"]], ["Token B", ["Off", "*On", "Off", "*On"]]]}
    },
    answer:{
      text:"Each token here runs two of four networks. The next token may need the other two, so all four must remain accessible. A router decides which ones to run and how to combine them.",
      sketch:{"kind": "bars", "title": "Networks", "bars": [["Available", 4], ["Run per token", 2]]}
    },
  },
  'lesson-125': {
    title:"Avoiding a huge table",
    question:{
      text:"Attention may need every comparison but only one final average per query. Could we process a few scores at a time and discard them without changing the answer?",
      sketch:{"kind": "path", "rows": [["All at once", ["Scores", "Average"]], ["In pieces", ["Block 1", "Block 2", "Average"]]]}
    },
    answer:{
      text:"Keep a running total of the weights and a second total of the weighted values. When later scores change the scale, both totals must change together so their ratio stays correct.",
      sketch:{"kind": "path", "rows": [["Top", ["Values", "Weighted sum"]], ["Bottom", ["Weights", "Total"]]]}
    },
  },
  'lesson-126': {
    title:"Remembering without rereading",
    question:{
      text:"A model sees a stream of observations too long to save in full. What information about an early observation can survive if we keep just one changing state?",
      sketch:{"kind": "path", "rows": [["Read", ["2", "0", "0"]], ["Memory", ["2", "1", "0.5"]]]}
    },
    answer:{
      text:"The initial reading of two still contributes half a unit after two halvings. The state saves a fading summary of the past. Unlike looking back at every input, updating it uses the same amount of memory each step.",
      sketch:{"kind": "bars", "title": "Contribution of the first reading", "bars": [["At arrival", 2], ["After one step", 1], ["After two steps", 0.5]]}
    },
  },
  'lesson-127': {
    title:"Comparing replies to the same prompt",
    question:{
      text:"Some prompts are harder than others. Instead of treating a reward of two as universally good or bad, can we judge it against other replies to the very same question?",
      sketch:{"kind": "bars", "title": "Rewards for one prompt", "bars": [["A", 1], ["B", 1], ["C", 2], ["D", 2]]}
    },
    answer:{
      text:"The group average lies halfway between one and two. The higher pair beat that comparison and the lower pair fell short. The group itself supplies a reference for this prompt.",
      sketch:{"kind": "scale", "rows": [["Lower", [1]], ["Average", [1.5]], ["Higher", [2]]]}
    },
  },
  'lesson-128': {
    title:"When devices do unequal work",
    question:{
      text:"One device processes one token and another processes nine. If each sends back a single average, should those two averages have equal influence on the next weight update?",
      sketch:{"kind": "bars", "title": "Tokens processed", "bars": [["Device A", 1], ["Device B", 9]]}
    },
    answer:{
      text:"Equal votes would make one token count as much as nine. Weight the averages by the amount of data behind them to reproduce the result of processing all ten together.",
      sketch:{"kind": "cells", "rows": [["Device", ["A", "B"]], ["Equal votes", ["50%", "50%"]], ["Per token", ["*10%", "*90%"]]]}
    },
  },
  'lesson-129': {
    title:"Testing a forecast fairly",
    question:{
      text:"A model has readings of four, seven and nine. We have later readings in our records, but the model would not have had them at the time. How can we recreate that moment to test it?",
      sketch:{"kind": "cells", "rows": [["Past", ["4", "7", "9"]], ["Future", ["?", "?", "?"]]]}
    },
    answer:{
      text:"Choose a cutoff, hide everything later and make the forecast. Move the cutoff forward only after scoring the prediction. Every input must have existed at the moment it is used.",
      sketch:{"kind": "cells", "rows": [["First", ["4", "7", "9", "?"]], ["Next", ["4", "7", "9", "*New", "?"]]]}
    },
  },
  'lesson-130': {
    title:"Will taking action change the outcome?",
    question:{
      text:"A model predicts better results for people who received help. But more of them had good prospects beforehand. How can we separate the effect of the help from that initial difference?",
      sketch:{"kind": "bars", "title": "Good prospects out of twenty", "bars": [["With help", 15], ["Without help", 5]]}
    },
    answer:{
      text:"If promising cases do better anyway, the groups can differ even when help changes nothing. Random assignment can make initial prospects comparable on average, giving us a fairer comparison.",
      sketch:{"kind": "cells", "rows": [["Group", ["Help", "None"]], ["Before", ["15 of 20", "5 of 20"]], ["Aim", ["Similar", "Similar"]]]}
    },
  },
  'lesson-131': {
    title:"Following one mistake all the way back",
    question:{
      text:"A language model gives equal chances to two words. We know which word actually came next. What changes inside the model so that the right word becomes more likely next time?",
      sketch:{"kind": "bars", "title": "Before training in percent", "bars": [["Correct word", 50], ["Other word", 50]]}
    },
    answer:{
      text:"Increase the score of the correct word relative to its rival. To do that, trace the loss back to the two weights and change them. Predict again on the same input to verify the direction.",
      sketch:{"kind": "cells", "rows": [["Word", ["Correct", "Other"]], ["Start", ["50%", "50%"]], ["Goal", ["*More", "Less"]]]}
    },
  },
  'lesson-132': {
    title:"Which model would you trust?",
    question:{
      text:"Remember the silent detector that got ninety out of a hundred decisions right. Another catches real cases but raises false alarms. What must we know about the cost of each mistake before choosing?",
      sketch:{"kind": "bars", "title": "A detector with no alerts", "bars": [["Correct", 90], ["Missed cases", 10]]}
    },
    answer:{
      text:"A miss costs four and a false alarm costs one. Ten misses cost forty. With alerts, two misses and twelve false alarms cost only twenty. Counting all mistakes equally would hide that gain.",
      sketch:{"kind": "path", "rows": [["Silent", ["10 misses", "× 4", "40"]], ["Alerts", ["2 misses", "8 + 12", "20"]]]}
    },
  },
};

'use strict';
// [question, illustration, choices, answer index, explanation]
const questionBanks = {
 '3-5': [
  [
   ['What comes next?','🍎 🍌 🍎 🍌 ❔',['🍎 Apple','🍌 Banana','🍇 Grapes'],0,'Apple and banana take turns.'],
   ['What comes next?','🐱 🐶 🐱 🐶 ❔',['🐶 Dog','🐱 Cat','🐸 Frog'],1,'The cat and dog take turns.'],
   ['What comes next?','🔴 🔵 🔴 🔵 ❔',['🟡 Yellow','🔴 Red','🔵 Blue'],1,'Red, blue, red, blue: red is next.'],
   ['What comes next?','☀️ 🌙 ☀️ 🌙 ❔',['☀️ Sun','🌙 Moon','⭐ Star'],0,'Sun and moon take turns.']
  ],[
   ['How many apples?','🍎 🍎 🍎',['2','3','4'],1,'Count each apple once: one, two, three.'],
   ['How many ducks?','🦆 🦆 🦆 🦆',['3','4','5'],1,'There are four ducks.'],
   ['One more than two is…','⭐ ⭐ + ⭐',['2','3','4'],1,'Two stars and one more make three.'],
   ['Which group has more?','🐟 🐟     🐟 🐟 🐟 🐟',['Two fish','Four fish','They are equal'],1,'Four fish are more than two fish.']
  ],[
   ['Which one is a fruit?','🍌 🧀 🥛',['Banana','Cheese','Milk'],0,'A banana is a fruit.'],
   ['Which animal says meow?','🐱 🐶 🐮',['Cat','Dog','Cow'],0,'A cat can say meow.'],
   ['Which item can you wear on your feet?','👟 🧢 🧤',['Shoe','Hat','Glove'],0,'Shoes go on your feet.'],
   ['Which one is a drink?','💧 🍞 🍌',['Water','Bread','Banana'],0,'We can drink water.']
  ],[
   ['Which one does not belong? Find the vehicle.','🐶 🐱 🚗',['Dog','Cat','Car'],2,'A car is a vehicle. A dog and a cat are animals.'],
   ['What can keep you dry in the rain?','🌧️',['Umbrella','Sunglasses','Sandal'],0,'An umbrella helps keep rain off you.'],
   ['What can roll?','⚽ 📕',['Ball','Book'],0,'The round ball can roll.'],
   ['What do plants need to grow?','🌱',['Water','A toy car','A shoe'],0,'Plants need water to grow.']
  ]
 ],
 '6-8':[
  [
   ['What number comes next?','4 · 7 · 10 · 13 · ❔',['15','16','17'],1,'Add three each time: 13 + 3 = 16.'],
   ['What comes next?','🔵 🔵 🟡 🔵 🔵 🟡 🔵 🔵 ❔',['Blue','Yellow','Red'],1,'The repeating group is two blue, then one yellow.'],
   ['What number is missing?','2 · 5 · 8 · ❔ · 14',['10','11','12'],1,'Add three each time.'],
   ['What comes next?','1 · 2 · 4 · 8 · ❔',['10','12','16'],2,'Each number is doubled.']
  ],[
   ['You have 24 stickers and give away 7. How many remain?','24 − 7 = ❔',['16','17','18'],1,'24 − 7 = 17.'],
   ['A box holds 4 rows of 3 crayons. How many crayons?','🖍️  4 rows × 3',['7','12','14'],1,'Four groups of three make 12.'],
   ['Which two numbers make 20?','Make 20',['12 + 7','13 + 7','11 + 8'],1,'13 + 7 = 20.'],
   ['A book costs 18 coins. You have 25. How many coins remain?','25 − 18 = ❔',['6','7','8'],1,'25 − 18 = 7.']
  ],[
   ['Which food grows underground?','🥕 🍎 🍇',['Carrot','Apple','Grapes'],0,'The part of the carrot we eat is a root.'],
   ['Which choice is a fruit?','🍓 🧀 🥛',['Strawberry','Cheese','Milk'],0,'A strawberry is a fruit.'],
   ['A recipe needs 2 apples for one bowl. How many for 3 bowls?','🍎 🍎 × 3',['5','6','8'],1,'Three groups of two apples make six.'],
   ['A lemon often tastes sour. Which word means the opposite of sour?','🍋',['Sweet','Round','Yellow'],0,'Sweet and sour describe different tastes. People may taste foods differently.']
  ],[
   ['Mia is ahead of Sam. Sam is ahead of Lee. Who is in the middle?','Mia → Sam → Lee',['Mia','Sam','Lee'],1,'Sam is between Mia and Lee.'],
   ['All flims are round. This shape is a flim. What must be true?','Flim → round',['It is round','It is blue','It is small'],0,'Every flim is round, so this flim must be round.'],
   ['Ava has more marbles than Bo. Bo has more than Chen. Who has fewest?','Ava > Bo > Chen',['Ava','Bo','Chen'],2,'Chen has fewer than Bo, who has fewer than Ava.'],
   ['A red box is bigger than a blue box. Which box is smaller?','Red box > Blue box',['Red','Blue','Same size'],1,'If red is bigger, blue is smaller.']
  ]
 ],
 '9-11':[
  [
   ['What number comes next?','3 · 6 · 12 · 24 · ❔',['36','48','52'],1,'Each number doubles: 24 × 2 = 48.'],
   ['Find the missing number.','5 · 9 · 13 · ❔ · 21',['15','16','17'],2,'Add four each time.'],
   ['What comes next?','1 · 4 · 9 · 16 · ❔',['20','25','32'],1,'These are square numbers: 1², 2², 3², 4², 5².'],
   ['What comes next?','100 · 90 · 81 · 73 · ❔',['66','65','64'],0,'Subtract 10, then 9, then 8, then 7.']
  ],[
   ['A book costs $12. What is the cost of 3 books?','$12 × 3',['$24','$36','$48'],1,'12 × 3 = 36.'],
   ['What is three quarters of 20?','¾ × 20',['10','15','18'],1,'One quarter of 20 is 5; three quarters are 15.'],
   ['A 48-minute film starts at 2:15. When does it end?','2:15 + 48 minutes',['2:53','3:03','3:13'],1,'45 minutes reaches 3:00, then 3 more reaches 3:03.'],
   ['A rectangle is 8 cm long and 3 cm wide. What is its area?','8 cm × 3 cm',['11 cm²','22 cm²','24 cm²'],2,'Area equals length times width: 8 × 3 = 24 square centimeters.']
  ],[
   ['A recipe uses 3 apples for 2 pies. How many apples for 4 pies?','3 apples → 2 pies',['4','6','8'],1,'Four pies is twice as many, so use twice as many apples.'],
   ['Which fraction is largest?','Compare the fractions',['½','¼','⅛'],0,'With the same whole, one half is greater than one quarter or one eighth.'],
   ['A garden has 6 rows with 4 plants in each. How many plants?','6 rows × 4 plants',['10','20','24'],2,'Six groups of four make 24.'],
   ['A bottle holds 1 liter. How many milliliters is that?','1 liter = ❔ mL',['100','1,000','10,000'],1,'One liter equals 1,000 milliliters.']
  ],[
   ['All zips are round. No round things are square. Can a zip be square?','zips → round; round ≠ square',['Yes','No','Not enough information'],1,'Every zip is round, and no round thing is square.'],
   ['Nia is older than Ben. Ben is older than Kai. Who is youngest?','Nia > Ben > Kai',['Nia','Ben','Kai'],2,'Kai is younger than Ben, who is younger than Nia.'],
   ['Some birds are blue. Must every bird be blue?','Some ≠ all',['Yes','No','Only on Tuesday'],1,'Some means at least one, not necessarily every one.'],
   ['A bag contains only red socks. What color must a sock from the bag be?','🧦',['Red','Blue','Either color'],0,'All socks in the bag are red.']
  ]
 ],
 '12-14':[
  [
   ['Find the next term.','2 · 6 · 12 · 20 · ❔',['28','30','32'],1,'The differences are 4, 6, 8, then 10.'],
   ['What comes next?','81 · 27 · 9 · 3 · ❔',['1','0','−1'],0,'Divide by three each time.'],
   ['Find the next term.','1 · 1 · 2 · 3 · 5 · 8 · ❔',['11','12','13'],2,'Each term is the sum of the two before it.'],
   ['Find the missing number.','2 · 5 · 10 · 17 · ❔',['24','26','28'],1,'Add consecutive odd numbers: 3, 5, 7, 9.']
  ],[
   ['Solve for x.','3x + 5 = 20',['3','5','7'],1,'Subtract 5 and divide by 3: x = 5.'],
   ['A $40 item is discounted by 25%. What is the sale price?','$40 − 25%',['$10','$30','$35'],1,'A quarter of $40 is $10; $40 − $10 = $30.'],
   ['What is the probability of rolling an even number on a fair six-sided die?','🎲',['⅓','½','⅔'],1,'Three of six outcomes are even, so the probability is 3/6 = 1/2.'],
   ['A car travels 150 km in 3 hours at constant speed. What is its speed?','150 km ÷ 3 h',['30 km/h','50 km/h','75 km/h'],1,'Speed is distance divided by time: 150 ÷ 3 = 50.']
  ],[
   ['A recipe serves 4 with 300 g of rice. How much rice serves 6 at the same ratio?','300 g → 4 servings',['400 g','450 g','600 g'],1,'Six is 1.5 times four, and 300 × 1.5 = 450.'],
   ['Which is equivalent to 0.75?','0.75',['3/4','1/3','7/10'],0,'0.75 = 75/100 = 3/4.'],
   ['A map uses 1 cm for 5 km. What distance is 4 cm?','1 cm : 5 km',['9 km','20 km','25 km'],1,'Four groups of 5 km equal 20 km.'],
   ['A $60 meal is split equally among 4 people. How much per person?','$60 ÷ 4',['$12','$15','$20'],1,'60 divided by 4 is 15.']
  ],[
   ['If it rains, the court closes. It is raining. What follows?','Rain → court closed',['Court is closed','Court is open','Cannot tell'],0,'Rain triggers the stated condition, so the court is closed.'],
   ['All nims are tals. All tals are veks. What must be true?','nim → tal → vek',['All nims are veks','All veks are nims','No nims are veks'],0,'A nim is a tal, and every tal is a vek.'],
   ['If a number is divisible by 4, must it be even?','Divisible by 4 → ?',['Yes','No','Only if positive'],0,'Every integer divisible by 4 is also divisible by 2.'],
   ['A fair coin lands heads 3 times. What is the chance of heads on the next toss?','H · H · H · ❔',['1/2','1/4','0'],0,'Independent tosses do not change the next toss: 1/2.']
  ]
 ],
 '15-17':[
  [
   ['Find the next term.','2 · 6 · 18 · 54 · ❔',['108','162','216'],1,'Multiply by three: 54 × 3 = 162.'],
   ['Find the next term.','1 · 4 · 9 · 16 · 25 · ❔',['30','36','49'],1,'These are squares of consecutive integers; 6² = 36.'],
   ['Find the next term.','1 · 3 · 6 · 10 · 15 · ❔',['20','21','22'],1,'The differences increase by one: +2, +3, +4, +5, +6.'],
   ['Find the common ratio.','5 · 10 · 20 · 40',['2','5','10'],0,'Every term is twice the previous one.']
  ],[
   ['Solve for x.','2(x − 3) = 14',['7','10','14'],1,'Divide by 2 and add 3: x = 10.'],
   ['What is the slope through (1, 3) and (3, 7)?','slope = change in y / change in x',['1','2','4'],1,'The slope is (7 − 3) / (3 − 1) = 2.'],
   ['A price rises from $80 to $100. What is the percentage increase?','$80 → $100',['20%','25%','80%'],1,'The increase is $20, and 20/80 = 25%.'],
   ['If f(x) = x² − 1, what is f(4)?','f(4) = ❔',['7','15','16'],1,'4² − 1 = 15.']
  ],[
   ['A fair die is rolled twice. What is the probability of two sixes?','🎲 🎲',['1/12','1/36','1/6'],1,'The rolls are independent: 1/6 × 1/6 = 1/36.'],
   ['A sample has values 2, 3, 3, 4, 8. What is the median?','2 · 3 · 3 · 4 · 8',['3','4','8'],0,'The median is the middle value: 3.'],
   ['A study finds two variables correlated. Does that alone prove causation?','Correlation ≠ causation',['Yes','No','Always, with a large sample'],1,'Correlation alone cannot rule out other explanations.'],
   ['A population doubles from 100 twice. What is the result?','100 → 2× → 2×',['200','300','400'],2,'100 × 2 × 2 = 400.']
  ],[
   ['If P implies Q and P is true, what follows?','P → Q; P',['Q is true','Q is false','P is false'],0,'This is modus ponens: P and P → Q imply Q.'],
   ['If P implies Q and Q is true, must P be true?','P → Q; Q',['Yes','No','Only if P is false'],1,'Q may be true for another reason; the converse does not necessarily follow.'],
   ['All zims are lats. Some lats are red. Must some zims be red?','zim → lat; some lats red',['Yes','No','Always'],1,'The red lats might not include any zims.'],
   ['Exactly one of A and B is true. A is false. What is B?','Exactly one is true',['True','False','Unknown'],0,'Since exactly one is true and A is false, B must be true.']
  ]
 ]
};

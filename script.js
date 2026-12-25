// name|other words|serving|grams|kcal|protein|carbs|fat|fiber|calcium mg|iron mg
const FOODS=`rice|bhat,chawal|1 cup cooked|160|205|4.3|45|0.4|0.6|16|1.9
dal|lentil|1 bowl|200|180|10|27|4|7|40|3
roti|chapati|1 piece|40|110|3.5|20|2|3|15|1.2
vegetable curry|tarkari,sabzi|1 bowl|150|140|3|15|8|4|50|1.2
egg|eggs|1 boiled egg|50|78|6.3|0.6|5.3|0|25|0.9
milk||1 glass|250|155|8|12|8|0|300|0.1
curd|yogurt,dahi|1 bowl|150|92|5|7|5|0|180|0.1
chicken||cooked portion|100|190|27|0|8|0|15|1.1
paneer||portion|50|145|9|2|11|0|240|0.1
banana||1 medium|118|105|1.3|27|0.4|3.1|6|0.3
apple||1 medium|180|95|0.5|25|0.3|4.4|11|0.2
oats|oatmeal|dry portion|40|150|5|27|2.6|4|21|1.7
bread||1 slice|30|80|3|14|1|1|40|1
potato|aloo|1 boiled|150|130|3|30|0.2|2.7|8|0.5
momo|momos|6 pieces|180|300|14|36|11|2|40|2
tea|chiya,milk tea,dudh chiya|1 cup with milk, sugar|150|70|2|10|2|0|70|0.1
almonds|almond|10 nuts|12|70|2.6|2.6|6|1.5|32|0.4
dal bhat|dal bhat tarkari|1 plate|500|600|18|105|11|11|110|5
dhindo|dhido|1 plate|250|280|7|60|2|7|30|2.5
kodo roti|millet roti|1 piece|60|170|4|33|2.5|5|120|2
phapar roti|buckwheat roti|1 piece|60|150|5|28|3|4|20|1.5
sel roti|sel|1 piece|60|220|2.5|33|9|0.8|10|0.6
puri||1 piece|30|100|2|12|5|1|8|0.6
paratha||1 piece|80|260|6|36|10|4|25|1.8
chiura|beaten rice|1 bowl|60|210|4|46|0.8|1.5|12|3
makai|roasted corn,bhuteko makai|1 bowl|60|220|6|44|3|7|5|1.6
jaulo|khichdi|1 bowl|250|250|9|42|5|5|40|2
pulao||1 plate|250|360|7|58|11|3|35|1.5
fried rice||1 plate|300|500|12|72|18|3|40|2
kheer|rice pudding|1 bowl|150|230|6|36|7|0.5|160|0.4
haluwa|halwa|1 bowl|100|300|4|42|13|1.5|25|1
gundruk|gundruk soup,gundruk ko jhol|1 bowl|200|60|4|9|1|4|110|2.5
sinki||1 bowl|200|50|3|9|0.5|4|100|2
kinema||portion|60|110|11|7|5|4|80|2.5
masyaura||1 bowl curry|150|180|10|20|7|5|60|2.5
kwati|quanti,sprouted beans|1 bowl|200|220|13|34|4|10|70|3.5
chana|chickpea,chickpeas|1 bowl|150|240|12|36|5|10|70|3.8
bhatmas|bhatmas sadeko,soybean|small bowl|40|180|15|11|9|4|80|3.5
rajma|kidney beans|1 bowl|180|220|13|36|3|11|60|3.5
kalo dal|black lentil,maas ko dal|1 bowl|200|200|12|29|4|8|80|3.5
saag|sag,spinach,rayo|1 bowl|120|90|3.5|7|6|3.5|140|2.5
aloo gobi|cauliflower curry|1 bowl|150|150|4|18|8|4|40|1.2
aloo tama|tama,bamboo shoot|1 bowl|200|170|7|25|5|6|50|2
aloo sadeko||1 bowl|150|200|3.5|28|9|3|20|1.2
iskus|chayote|1 bowl|150|90|1.5|9|6|3|30|0.6
karela|bitter gourd|1 bowl|120|110|2|9|8|4|30|0.8
bhindi|okra,ramtoriya|1 bowl|120|120|3|11|8|4|90|0.9
pharsi|pumpkin|1 bowl|150|100|2|14|5|2|35|1
lauka|bottle gourd|1 bowl|150|80|1|8|5|2|35|0.5
bhanta|eggplant,brinjal|1 bowl|150|130|2|12|9|4|25|0.6
mushroom|chyau|1 bowl|150|110|5|8|7|2|10|1
mula achar|radish pickle|2 tbsp|40|30|0.6|3|2|1|20|0.3
golbheda achar|tomato achar|2 tbsp|40|30|0.7|3|2|0.8|10|0.3
achar|pickle|1 tbsp|20|35|0.4|2|3|0.6|10|0.4
salad|cucumber|1 plate|100|20|0.9|4|0.1|1|18|0.3
chicken curry|kukhura|1 bowl|200|300|28|6|18|1.5|40|2
mutton|khasi,goat curry|1 bowl|200|330|30|5|21|1|40|4
buff|buff curry,rango|1 bowl|200|300|32|5|16|1|30|4
pork|sungur,bangur|1 bowl|180|400|25|4|32|0.5|25|1.5
fish curry|macha,fish|1 bowl|200|250|25|6|14|1|80|1.5
sukuti|dried meat|portion|50|170|27|2|6|0|15|3
choila|chhoila|1 plate|120|260|27|4|15|1|30|3
sekuwa||1 plate|150|320|33|4|19|0.5|30|2.5
chicken momo||10 pieces|300|480|28|52|18|3|60|3.5
buff momo||10 pieces|300|500|28|52|20|3|50|4.5
veg momo|vegetable momo|10 pieces|300|400|11|62|12|6|70|3
jhol momo||1 bowl|400|520|24|60|20|4|80|4
chowmein|chow mein|1 plate|300|500|13|68|20|5|50|3
thukpa||1 bowl|400|380|18|55|10|5|60|3
noodles|wai wai,instant noodles|1 packet|75|350|7|46|15|2|20|2
samosa||1 piece|80|220|4|24|12|2|20|1
pakoda|pakora|4 pieces|80|250|6|22|15|3|30|1.5
chatpate||1 plate|120|230|6|38|7|4|30|2
pani puri|panipuri|6 pieces|150|220|5|36|7|3|30|1.8
bara|wo|1 piece|80|180|9|20|7|5|40|2.2
chatamari||1 piece|120|260|9|36|9|2|30|1.5
yomari||1 piece|90|240|4|44|6|3|90|1.6
juju dhau|sweet curd|1 cup|150|190|6|28|6|0|200|0.2
lassi||1 glass|250|220|8|34|6|0|260|0.2
mahi|buttermilk,mohi|1 glass|250|80|6|10|2|0|250|0.2
chhurpi|churpi|1 small piece|20|75|12|3|1.5|0|150|0.5
ghee|ghiu|1 tsp|5|45|0|0|5|0|0|0
jeri|jalebi|2 pieces|60|220|2|38|7|0.3|10|0.6
lakhamari||1 piece|50|220|3|33|9|1|15|0.8
black tea|kalo chiya|1 cup with sugar|150|35|0|9|0|0|2|0.1
mango|aap|1 medium|200|120|1.6|30|0.8|3.2|22|0.3
guava|amba|1 medium|100|68|2.6|14|1|5.4|18|0.3
orange|suntala|1 medium|130|62|1.2|15|0.2|3.1|52|0.1
papaya|mewa|1 bowl|150|65|0.7|16|0.4|2.6|30|0.4
idli||2 pieces|80|130|4|27|0.5|1.5|20|0.8
dosa|plain dosa|1 piece|100|170|4|29|4|1.5|20|1
masala dosa||1 piece|200|390|8|58|14|4|40|2
rava dosa||1 piece|120|250|5|36|9|1.5|25|1
uttapam||1 piece|150|270|7|45|7|3|40|1.5
medu vada|vada|2 pieces|100|300|9|30|16|4|50|2
sambar||1 bowl|200|140|7|20|4|5|60|2
rasam||1 bowl|200|60|2|9|2|1.5|30|1
coconut chutney||2 tbsp|30|80|1|3|7|2|5|0.4
upma||1 bowl|200|250|6|38|8|3|30|1.5
poha||1 bowl|200|270|5|48|7|3|30|3
appam||1 piece|80|120|2|24|2|0.8|10|0.6
puttu||1 piece|120|230|4|45|4|3|15|1
pongal||1 bowl|200|300|8|40|12|3|40|1.5
lemon rice||1 plate|250|380|6|62|12|3|30|1.5
curd rice||1 bowl|250|280|8|42|9|1|200|0.6
jeera rice||1 plate|200|300|5|52|8|1.5|30|1.5
veg biryani||1 plate|300|420|9|65|14|5|70|2
chicken biryani||1 plate|350|550|28|65|19|3|70|2.5
mutton biryani||1 plate|350|600|28|63|26|3|60|3.5
naan||1 piece|90|260|8|45|5|2|50|2
butter naan||1 piece|100|320|8|46|11|2|55|2
kulcha||1 piece|100|300|8|48|8|2|50|2
bhatura||1 piece|80|260|5|32|12|1.5|30|1.5
aloo paratha||1 piece|130|300|7|45|11|4|35|2
paneer paratha||1 piece|130|340|12|38|16|4|150|2
thepla||1 piece|50|130|3|18|5|2.5|30|1.2
bajra roti||1 piece|60|180|5|33|3|4|20|3
makki roti|makki di roti|1 piece|80|220|5|38|5|4|10|1.5
dal tadka||1 bowl|200|200|10|27|6|6|50|3
dal makhani||1 bowl|200|330|12|32|17|9|100|3.5
chole|chana masala|1 bowl|200|280|12|38|10|11|80|4
chole bhature||1 plate|350|700|19|85|32|13|130|6
kadhi||1 bowl|200|180|6|15|11|1|150|1
palak paneer||1 bowl|200|300|15|10|23|4|350|3.5
paneer butter masala||1 bowl|200|400|15|15|32|3|300|1.5
shahi paneer||1 bowl|200|390|14|16|30|3|280|1.5
kadai paneer||1 bowl|200|360|16|13|28|3|300|1.5
matar paneer||1 bowl|200|300|14|18|20|5|220|2
malai kofta||1 bowl|220|450|10|30|33|4|150|2
aloo matar||1 bowl|200|220|6|30|9|6|40|2
baingan bharta||1 bowl|180|180|4|16|12|6|40|1
mixed veg||1 bowl|200|190|5|20|10|6|60|2
sarson saag|sarson ka saag|1 bowl|200|220|8|14|15|7|250|4
butter chicken||1 bowl|250|490|32|14|34|2|90|2
chicken tikka masala||1 bowl|250|420|33|14|26|3|90|2.5
tandoori chicken||2 pieces|200|330|45|5|14|1|40|2.5
chicken tikka||6 pieces|150|250|36|5|9|1|30|1.5
rogan josh||1 bowl|220|420|30|8|30|2|50|3.5
keema||1 bowl|180|380|28|8|26|2|40|3.5
egg curry||2 eggs with gravy|220|290|15|9|22|2|70|2.5
omelette|omelet|2 egg|120|210|13|2|17|0|60|1.8
fish fry||1 piece|120|250|22|8|14|0.5|50|1.5
prawn curry|jhinga curry|1 bowl|200|270|24|8|16|2|110|2
vada pav||1 piece|150|300|7|42|12|3|50|2
pav bhaji||1 plate|350|600|14|80|25|11|120|4
dhokla||4 pieces|120|190|8|28|5|3|40|1.5
khandvi||1 plate|120|180|7|18|9|2|120|1.5
kachori||1 piece|80|300|6|30|17|3|25|1.5
aloo tikki||2 pieces|150|300|6|42|12|4|30|1.8
bhel puri||1 plate|150|280|7|48|7|4|30|2
dahi puri||6 pieces|180|300|7|44|11|3|100|1.5
papad||1 piece|12|45|2.5|6|1.5|1.5|15|0.8
raita||1 bowl|150|90|4|8|4|1|150|0.3
gulab jamun||2 pieces|80|300|4|45|12|0.5|90|0.5
rasgulla||2 pieces|100|220|5|42|4|0|100|0.3
rasmalai||2 pieces|150|350|10|40|17|0|250|0.5
laddu|ladoo|1 piece|45|200|3|26|10|1|20|0.8
barfi|burfi|1 piece|40|170|4|22|8|0.3|100|0.2
gajar halwa||1 bowl|150|350|6|45|17|3|160|1
kulfi||1 stick|80|170|4|20|9|0|130|0.2
masala chai||1 cup|150|90|2.5|13|3|0|80|0.2
filter coffee||1 cup|150|90|3|11|4|0|100|0.1
brown rice||1 cup|195|215|5|45|1.8|3.5|20|1
quinoa||1 cup|185|222|8|39|3.6|5|31|2.8
pasta|spaghetti|1 plate|200|310|11|61|1.8|3.6|14|2.6
pizza||1 slice|110|290|12|36|11|2.5|190|2.6
burger||1 piece|200|450|20|40|23|2|120|3
sandwich||1 piece|150|300|12|36|12|3|100|2
french fries|fries|1 medium|115|360|4|48|17|4|18|1
fried chicken||1 piece|120|320|22|11|21|0.5|20|1.3
hot dog||1 piece|100|290|10|24|17|1|60|2
taco||1 piece|100|220|10|18|12|3|80|1.4
sushi||6 pieces|180|260|9|48|3|2|25|1.3
cornflakes||1 bowl|30|115|2|25|0.3|1|3|8
muesli||1 bowl|50|190|5|33|4|4|30|2
peanut butter||1 tbsp|16|95|4|3|8|1|8|0.3
butter||1 tsp|5|36|0|0|4|0|1|0
cheese||1 slice|20|80|5|0.5|6.5|0|140|0.1
tofu||portion|100|80|8|2|5|1|250|2.5
tuna||portion|100|120|26|0|1|0|12|1.3
salmon||fillet|120|250|25|0|16|0|15|0.5
peanuts|peanut,badam|1 handful|30|170|7|5|14|2.5|25|1.3
cashews|cashew,kaju|10 nuts|15|85|3|5|7|0.5|6|1
walnuts|walnut,okhar|4 halves|12|80|2|2|8|1|12|0.4
dates|date,khajur|3 pieces|25|70|0.6|19|0|2|16|0.3
raisins|kismis|2 tbsp|28|85|0.9|22|0.1|1|14|0.5
grapes|angur|1 cup|150|104|1|27|0.2|1.4|15|0.5
watermelon|tarbuja|1 bowl|150|45|0.9|11|0.2|0.6|11|0.4
pineapple|bhuin katahar|1 bowl|165|82|0.9|22|0.2|2.3|21|0.5
pomegranate|anar|1 medium|170|140|3|32|2|7|17|0.5
pear|naspati|1 medium|180|100|0.6|27|0.2|5.5|16|0.3
strawberry|strawberries|1 cup|150|48|1|12|0.5|3|24|0.6
kiwi||1 piece|75|46|0.9|11|0.4|2.3|26|0.2
litchi|lychee|10 pieces|100|66|0.8|17|0.4|1.3|5|0.3
coconut|nariwal|1 piece|45|160|1.5|7|15|4|6|1
carrot|gajar|1 medium|60|25|0.6|6|0.1|1.7|20|0.2
tomato|golbheda|1 medium|120|22|1|5|0.2|1.5|12|0.3
onion|pyaj|1 medium|110|44|1.2|10|0.1|1.9|25|0.2
broccoli||1 cup|90|31|2.5|6|0.3|2.4|43|0.7
cabbage|banda|1 cup|90|22|1.1|5|0.1|2.2|36|0.4
green peas|peas,kerau|1 bowl|150|120|8|21|0.5|8|38|2.3
beans|simi|1 bowl|125|45|2.4|10|0.3|4|55|1.3
sweet potato|sakarkhanda|1 medium|130|112|2|26|0.1|4|39|0.8
radish|mula|1 cup|115|19|0.8|4|0.1|1.9|29|0.4
beetroot|beet|1 medium|80|35|1.3|8|0.1|2.2|13|0.6
orange juice|juice|1 glass|250|112|1.7|26|0.5|0.5|27|0.5
cola|coke,soft drink|1 can|330|139|0|35|0|0|6|0
coffee|black coffee|1 cup|240|2|0.3|0|0|0|5|0
milk coffee|cappuccino,latte|1 cup|240|120|6|10|6|0|200|0.1
green tea||1 cup|240|2|0|0|0|0|0|0
coconut water||1 glass|240|46|1.7|9|0.5|2.6|58|0.7
lemonade|nimbu pani|1 glass|250|100|0.2|26|0|0.2|10|0.1
beer||1 can|330|140|1.5|11|0|0|14|0.1
chocolate|dark chocolate|3 squares|30|170|2|13|12|3|20|3.5
ice cream||1 scoop|70|145|2.5|17|8|0.5|90|0.1
cake||1 slice|80|290|3.5|40|13|0.8|50|1
biscuit|biscuits,cookie|4 pieces|40|185|2.6|28|7|0.8|30|1
chips|crisps|1 small packet|30|160|2|16|10|1|7|0.5
popcorn||1 bowl|30|115|3.6|23|1.3|4|2|0.9
honey||1 tbsp|21|64|0|17|0|0|1|0.1
sugar|chini|1 tsp|4|16|0|4|0|0|0|0
water||1 glass|250|0|0|0|0|0|2|0
sparkling water|soda water|1 glass|250|0|0|0|0|0|2|0
lemon water|nimbu pani|1 glass|250|8|0.1|2|0|0.2|10|0.1
cucumber water||1 glass|250|0|0|0|0|0|5|0
jeera water|cumin water|1 glass|250|2|0.1|0.3|0|0.1|5|0.1
coconut milk||1 glass|250|230|2.3|6|22|0|40|1.5
soya milk|soymilk|1 glass|250|100|8|4|4|1|300|1.2
almond milk||1 glass|250|40|1|2|3|0.5|450|0.2
smoothie||1 glass|250|180|5|30|4|3|120|0.8
mango shake||1 glass|250|280|6|50|7|1|150|0.5
banana shake||1 glass|250|250|8|42|6|2|140|0.4
cold coffee||1 glass|250|200|6|30|7|0|150|0.2
iced tea||1 glass|250|90|0|22|0|0|5|0.1
milkshake||1 glass|250|260|9|40|7|1|180|0.3
soup|vegetable soup|1 bowl|200|90|3|14|2|2|40|1
chicken soup||1 bowl|200|120|12|8|4|0.5|30|0.8
tomato soup||1 bowl|200|100|2|18|2|2|30|1
mushroom soup||1 bowl|200|110|4|14|4|1|30|0.6
noodle soup||1 bowl|300|220|8|32|6|2|30|1
pumpkin soup||1 bowl|200|80|2|12|3|2|40|0.8
corn soup||1 bowl|200|110|3|20|2|2|20|0.5
lentil soup|dal soup|1 bowl|200|150|9|24|2|6|40|2.5
capsicum|bell pepper,simla mirch|1 medium|120|25|1|6|0.2|2|10|0.4
cauliflower|kauli|1 bowl|150|40|2|8|0.3|3|30|0.6
green beans|haricot|1 bowl|125|40|2|9|0.2|3.5|50|1.2
lettuce||1 bowl|100|15|1.4|3|0.2|1.3|36|0.5
corn|makai|1 bowl|150|130|5|30|1.5|3.5|5|1.2
sweet corn||1 bowl|150|130|5|30|1.5|3.5|5|1.2
spring onion||1 bowl|100|32|1.8|7|0.2|2.5|70|1
ginger|adhuwa|1 tsp|5|2|0.1|0.4|0|0.1|2|0.1
garlic|lasun|1 clove|3|4|0.2|1|0|0.1|5|0.1
green chilli|khursani|1 piece|5|2|0.1|0.4|0|0.1|1|0.1
coriander|dhaniya|1 tbsp|5|1|0.1|0.2|0|0.1|5|0.1
mint|pudina|1 tbsp|5|2|0.1|0.3|0|0.1|5|0.2
soy sauce||1 tbsp|15|10|1|1|0|0|5|0.1
vinegar||1 tbsp|15|3|0|0.1|0|0|2|0.1
olive oil||1 tsp|5|40|0|0|4.5|0|0|0
mustard oil||1 tsp|5|45|0|0|5|0|0|0
sunflower oil||1 tsp|5|40|0|0|4.5|0|0|0
coconut oil||1 tsp|5|45|0|0|5|0|0|0
salt||1 tsp|5|0|0|0|0|0|0|0
turmeric|haldi|1 tsp|3|8|0.3|1.5|0.1|0.2|3|0.5
chilli powder||1 tsp|3|8|0.4|1.5|0.2|0.5|2|0.3
cumin|jeera|1 tsp|2|8|0.3|1|0.5|0.1|2|0.2
cinnamon|dalchini|1 tsp|3|6|0.1|2|0|0.5|8|0.2
cardamom|elaichi|1 piece|1|2|0|0.5|0|0.1|2|0
clove|lavang|1 piece|1|2|0|0.4|0.1|0.1|1|0
biryani masala||1 tsp|3|8|0.3|1|0.3|0.3|3|0.5
garam masala||1 tsp|3|10|0.4|1|0.4|0.4|5|0.6
chicken leg||1 piece|120|250|28|0|15|0|15|1.2
chicken breast||1 piece|120|200|35|0|5|0|15|0.8
chicken wings||2 pieces|100|220|20|0|15|0|12|0.9
egg white||1 egg white|33|17|3.6|0.2|0.1|0|2|0.1
egg yolk||1 yolk|17|55|2.7|0.6|4.5|0|15|0.4
boiled egg||1 egg|50|78|6.3|0.6|5.3|0|25|0.9
fried egg||1 egg|60|100|6.5|0.5|8|0|30|1
scrambled egg||2 eggs|120|240|14|2|20|0|60|1.8
poached egg||1 egg|50|75|6.3|0.6|5|0|25|0.9
mutton curry||1 bowl|200|330|30|5|21|1|40|4
lamb curry||1 bowl|200|330|30|5|21|1|40|4
beef curry||1 bowl|200|320|30|5|20|1|30|3
fish||1 piece|120|180|25|0|9|0|30|1
prawn|shrimp|1 bowl|150|200|24|2|10|0.5|80|1.5
crab||1 bowl|150|160|20|2|8|0|80|1.2
squid||1 bowl|150|180|22|3|8|0|30|1
octopus||1 bowl|150|180|22|3|8|0|30|1
mussel||1 bowl|150|170|22|6|6|0|40|2
oyster||1 bowl|150|150|18|7|4|0|50|2
sardine||1 piece|80|160|20|0|9|0|30|1.2
mackerel||1 piece|100|200|22|0|12|0|20|1
tilapia||1 piece|120|180|26|0|8|0|15|0.8
catfish||1 piece|120|220|25|0|13|0|15|0.9
rohu||1 piece|120|190|26|0|10|0|20|0.8
pomfret||1 piece|120|200|24|0|12|0|25|1
ghee rice||1 plate|200|300|5|50|10|1|30|1.5
coconut rice||1 plate|200|320|5|55|9|2|30|1.2
tamarind rice|imli rice|1 plate|200|290|5|52|8|2|30|1.3
mango rice|mamidi|1 plate|200|280|5|50|8|2|30|1.2
tomato rice|thakkali|1 plate|200|270|5|48|8|2|30|1.2
spinach rice|palak rice|1 bowl|200|260|6|45|7|3|80|2
vegetable pulao|veg pulao|1 plate|250|350|7|60|10|4|50|2
peas pulao||1 plate|250|360|8|62|10|5|45|2
chicken pulao||1 plate|300|500|25|65|15|3|50|2.5
mutton pulao||1 plate|300|550|25|63|20|3|50|3
yakhni pulao||1 plate|300|480|22|62|14|3|45|2.2
kashmiri pulao||1 plate|250|400|7|60|14|4|60|2
navratan pulao||1 plate|250|380|8|62|12|5|60|2
fried momo||10 pieces|300|500|18|54|24|3|50|3
steamed momo||10 pieces|300|400|16|50|14|3|50|3
kothe momo|pan fried momo|10 pieces|300|480|18|54|22|3|50|3
veg thali||1 plate|600|700|20|100|20|15|200|6
non veg thali||1 plate|600|900|45|90|40|10|250|7
south indian thali||1 plate|500|600|18|90|16|10|150|5
gujarati thali||1 plate|600|750|22|110|22|15|200|6
rajasthani thali||1 plate|600|800|20|110|28|12|180|6
punjabi thali||1 plate|600|850|25|100|32|12|200|6
bengali thali||1 plate|600|700|30|90|22|12|200|7
maharashtrian thali||1 plate|600|700|20|100|20|12|180|6
fruit salad||1 bowl|200|120|1.5|30|0.5|5|30|0.5
sprouts|ankurit|1 bowl|100|100|8|15|1|4|30|1.5
moong dal|green gram|1 bowl|200|180|12|28|4|8|50|2.5
masoor dal|red lentil|1 bowl|200|170|12|27|3|7|40|2.5
toor dal|arhar dal|1 bowl|200|180|12|28|4|8|50|2.5
urad dal|black gram|1 bowl|200|190|13|30|4|8|60|2.8
chana dal|split chickpea|1 bowl|200|200|12|34|3|9|60|3
moong sprouts||1 bowl|100|80|7|12|0.5|3|25|1.2
besan|gram flour|1 tbsp|10|38|2|6|0.7|0.5|5|0.3
wheat flour|atta|1 cup|120|420|12|85|2|3|30|3.5
maida|all purpose flour|1 cup|120|430|10|90|1|2|15|1.5
rice flour|chawal atta|1 cup|150|580|9|128|1.5|2|10|1.5
semolina|sooji|1 cup|160|600|20|120|2|4|25|2.5
poha|flattened rice|1 cup|60|210|4|46|0.8|1.5|12|3
vermicelli|seviyan|1 cup|100|350|10|75|1|2|20|2
milk powder||1 tbsp|10|50|3|5|2|0|100|0.1
condensed milk||1 tbsp|20|60|1.5|10|2|0|30|0.1
cream||1 tbsp|15|50|0.5|0.5|5|0|10|0
khoya|mawa|1 tbsp|20|90|2|6|6|0|40|0.2
jaggery|gur|1 tbsp|20|70|0|18|0|0|10|0.2
mishri|rock sugar|1 tsp|5|20|0|5|0|0|0|0
sago|sabudana|1 cup|150|500|2|120|1|2|10|1
tapioca|sabudana|1 cup|150|500|2|120|1|2|10|1
fox nuts|makhana|1 cup|30|100|3|18|0.3|2|20|0.5
flax seeds|alsi|1 tbsp|10|55|2|3|4|3|25|0.6
chia seeds||1 tbsp|12|60|2|5|4|4|75|0.8
pumpkin seeds|kaddu ke beej|1 tbsp|10|55|3|1|4|1|5|0.8
sesame seeds|til|1 tbsp|9|52|1.6|2|4.5|1|90|1.3
sunflower seeds||1 tbsp|9|55|2|2|5|1|10|0.7
melon seeds|magaj|1 tbsp|10|55|2|2|4|1|10|0.7
poppy seeds|khus khus|1 tbsp|9|45|2|3|3|1|15|0.4
mustard seeds|rai|1 tsp|3|6|0.3|0.5|0.3|0.2|3|0.1
fenugreek seeds|methi|1 tsp|4|8|0.5|1|0.2|0.5|5|0.2
asafoetida|hing|1 pinch|1|0|0|0|0|0|0|0
bay leaf|tej patta|1 piece|1|2|0|0.5|0|0.1|2|0.1
black pepper|kali mirch|1 tsp|2|5|0.2|1|0.1|0.5|2|0.1
tamarind|imli|1 tbsp|15|30|0.4|8|0.1|0.8|10|0.4
kokum||1 piece|2|5|0|1|0|0.2|2|0.1
curry leaves|kadi patta|1 sprig|2|1|0|0.2|0|0.1|5|0.1
mango pickle|aam ka achar|1 tbsp|20|35|0.4|3|2.5|0.6|10|0.3
lemon pickle|nimbu ka achar|1 tbsp|20|30|0.3|2|2|0.5|8|0.2
mixed pickle||1 tbsp|20|35|0.4|2|3|0.6|10|0.3
soya chunks|meal maker|1 bowl|100|345|52|33|0.5|13|100|6
tofu|bean curd|1 bowl|100|80|8|2|5|1|250|2.5
tempeh||1 bowl|100|190|19|9|11|6|110|2.5
seitan|wheat gluten|1 bowl|100|150|25|14|2|1|30|1.5
falafel||4 pieces|100|330|13|32|18|5|60|2.5
hummus||2 tbsp|30|80|2|5|6|2|15|0.8
tabbouleh||1 bowl|150|130|3|20|5|4|30|1.5
couscous||1 cup|150|170|6|36|0.3|2|10|0.5
bulgur||1 cup|150|150|6|34|0.5|5|15|1
barley||1 cup|150|190|5|42|1|6|20|1.5
millet|bajra|1 cup|150|220|6|45|2|5|20|2.5
sorghum|jowar|1 cup|150|210|5|45|2|5|20|2.5
rye bread||1 slice|30|80|2.5|15|1|2|20|0.9
whole wheat bread||1 slice|30|75|3|14|1|1.5|25|0.9
white bread||1 slice|30|80|2.5|15|1|0.5|30|0.8
sourdough bread||1 slice|40|100|4|20|1|1|25|1
bagel||1 piece|100|250|10|50|1.5|2|20|1.5
croissant||1 piece|60|230|5|25|12|1|20|0.8
muffin||1 piece|80|300|4|40|14|1|30|0.8
pancake||2 pieces|120|250|8|40|7|1|100|1.2
waffle||1 piece|80|250|6|35|11|1|80|1
doughnut||1 piece|70|300|4|38|15|1|30|0.6
cookie||1 piece|30|150|2|20|7|0.5|20|0.5
brownie||1 piece|50|220|3|30|10|1|20|0.6
cheesecake||1 slice|100|320|6|30|20|0.5|60|0.5
tiramisu||1 slice|100|280|5|30|16|0.5|80|0.5
custard||1 bowl|150|200|6|30|6|0|150|0.3
flan||1 piece|120|250|5|35|10|0|100|0.3
pudding||1 bowl|150|210|5|35|6|0.5|120|0.3
halwa|sooji halwa|1 bowl|100|300|4|42|13|1.5|25|1
kesari bath||1 bowl|100|300|4|45|12|1|25|1
sheera||1 bowl|100|300|4|42|13|1.5|25|1
mysore pak||1 piece|30|150|2|15|9|0.5|10|0.3
sandesh||1 piece|30|90|3|10|4|0|50|0.2
rajbhog||1 piece|60|180|4|25|7|0|60|0.2
malpua||1 piece|50|160|2|22|7|0.3|20|0.3
payasam||1 bowl|150|230|6|36|7|0.5|160|0.4
puran poli||1 piece|100|250|6|40|8|3|40|1.5
baked yogurt|bhappa doi|1 cup|150|110|6|12|4|0|200|0.2
mishti doi||1 cup|150|180|6|30|5|0|200|0.2
sandwich|veg sandwich|1 piece|150|300|12|36|12|3|100|2
grilled sandwich||1 piece|150|350|14|38|16|3|120|2.2
club sandwich||1 piece|200|450|20|40|22|3|150|2.5
burger|veg burger|1 piece|200|450|20|40|23|2|120|3
cheese burger||1 piece|220|550|25|45|30|2|180|3.2
chicken burger||1 piece|220|500|28|42|24|2|120|3
veggie burger||1 piece|200|400|15|45|18|4|100|3
pizza|margherita|1 slice|110|290|12|36|11|2.5|190|2.6
pepperoni pizza||1 slice|120|350|15|36|18|2|200|2.5
veg pizza||1 slice|120|300|12|38|13|3|180|2.5
pasta|penne|1 plate|200|310|11|61|1.8|3.6|14|2.6
mac and cheese||1 bowl|200|400|14|45|20|2|200|1.5
lasagna||1 piece|200|450|22|40|24|3|250|2.5
ravioli||1 plate|200|350|12|50|12|3|120|2
risotto||1 plate|250|400|10|60|14|2|80|2
paella||1 plate|300|500|25|65|16|3|100|2.5
taco|chicken taco|1 piece|100|220|10|18|12|3|80|1.4
burrito||1 piece|300|600|25|70|25|8|150|4
quesadilla||1 piece|200|500|20|50|25|3|200|2.5
nachos||1 bowl|150|450|10|50|24|5|150|2
guacamole||2 tbsp|30|50|1|3|4|2|5|0.3
salsa||2 tbsp|30|15|0.5|3|0|1|5|0.2
fajita||1 piece|200|350|18|40|14|4|100|2.5
enchilada||1 piece|200|400|20|45|18|4|150|3
sushi|salmon sushi|6 pieces|180|260|9|48|3|2|25|1.3
ramen||1 bowl|400|550|25|70|18|4|100|3
udon||1 bowl|400|450|15|70|10|4|80|2.5
soba||1 bowl|350|400|14|65|8|5|60|2.5
tempura||4 pieces|150|350|10|35|20|2|60|1.5
teriyaki chicken||1 bowl|250|420|30|35|15|1|40|2
pad thai||1 plate|350|600|20|80|22|4|80|3
manchurian|veg manchurian|1 bowl|200|350|8|40|18|3|60|2
chilli chicken||1 bowl|200|400|25|30|20|2|50|2.5
spring roll||2 pieces|100|250|5|30|12|2|40|1.5
honey chilli potato||1 bowl|200|380|5|55|15|3|40|1.5
garlic bread||2 pieces|80|250|5|30|12|1.5|50|1.2
bruschetta||2 pieces|100|200|5|25|9|2|40|1.2
baba ganoush||2 tbsp|30|60|1|5|5|1.5|15|0.5
tzatziki||2 tbsp|30|40|2|3|2|0.3|40|0.1
gyro||1 piece|250|500|25|50|20|3|150|3
shawarma||1 piece|250|550|30|50|25|3|100|3.5
kebab|seekh kebab|1 piece|80|180|14|4|12|0.5|20|1.5
shish kebab||1 skewer|120|220|22|5|12|1|20|1.8
doner||1 piece|250|550|28|55|24|3|100|3.2
baklava||1 piece|40|180|2|20|11|1|10|0.4
churros||2 pieces|80|250|3|35|12|1|20|0.6
empanada||1 piece|100|250|8|30|12|2|30|1.2
arepa||1 piece|100|220|5|40|5|2|10|1
feijoada||1 bowl|300|450|25|35|22|8|80|4
ceviche||1 bowl|150|150|20|10|3|1|40|1.5
poutine||1 bowl|300|600|15|60|35|4|100|2
fish and chips||1 plate|300|650|25|60|35|4|60|2
bangers and mash||1 plate|350|600|25|60|30|5|80|3
shepherd's pie||1 piece|300|500|25|45|25|4|100|3
beef stew||1 bowl|300|400|30|25|22|4|50|4
chicken pot pie||1 piece|250|500|25|45|25|3|80|2.5
macaroni||1 bowl|200|310|11|61|1.8|3.6|14|2.6
goulash||1 bowl|300|400|28|30|20|4|50|4
schnitzel||1 piece|150|350|25|20|20|1|30|2
bratwurst||1 piece|100|300|12|2|27|0|20|1
sauerkraut||1 bowl|100|20|1|4|0|2|30|1.5
kimchi||1 bowl|100|25|1.5|4|0.5|1.6|30|1
bibimbap||1 bowl|350|500|20|70|16|5|80|3
bulgogi||1 bowl|250|400|28|20|22|2|40|3
pho||1 bowl|400|400|25|55|8|3|60|3
banh mi||1 piece|200|400|18|50|14|3|60|2.5
dim sum||4 pieces|120|250|10|30|10|2|40|1.5
dumpling|potsticker|4 pieces|120|280|10|35|11|2|40|1.5
bao bun||1 piece|100|250|8|40|8|2|30|1.2
fried wonton||4 pieces|100|300|10|30|16|2|40|1.5
hot and sour soup||1 bowl|250|150|8|18|5|1|40|1
sweet and sour pork||1 bowl|250|450|20|50|20|2|60|2
kung pao chicken||1 bowl|250|450|30|30|25|2|60|2.5
mapo tofu||1 bowl|250|350|18|20|24|3|200|2.5
chow mein|chinese|1 plate|300|500|13|68|20|5|50|3
lo mein||1 plate|300|480|14|70|18|4|50|3
egg roll||1 piece|80|200|6|20|10|1.5|30|1.2
general tso chicken||1 bowl|250|500|30|40|25|2|50|2.5
orange chicken||1 bowl|250|480|28|45|22|2|50|2.5
sesame chicken||1 bowl|250|460|28|42|20|2|50|2.5
moo shu pork||1 bowl|250|400|20|40|18|3|60|2.5
lemon chicken||1 bowl|250|420|28|35|18|1|50|2.5
butter chicken|murgh makhani|1 bowl|250|490|32|14|34|2|90|2
chicken korma||1 bowl|250|450|30|18|30|3|100|3
chicken saag||1 bowl|250|380|30|12|24|4|200|3.5
chicken madras||1 bowl|250|400|30|16|25|3|80|3
chicken vindaloo||1 bowl|250|420|30|14|28|3|60|3
chicken chettinad||1 bowl|250|430|30|15|28|3|80|3.2
chicken do pyaza||1 bowl|250|400|30|18|24|3|80|3
chicken 65||1 plate|200|450|25|25|28|2|50|2.5
chicken lollipop||4 pieces|200|400|25|20|26|1|40|2
chicken pakora||4 pieces|120|350|18|20|22|2|40|1.8
fish curry|kerala|1 bowl|250|300|25|8|18|2|100|2
fish molee||1 bowl|250|350|25|10|24|2|120|2.2
prawn balchao||1 bowl|200|300|24|10|18|2|100|2.2
crab curry||1 bowl|200|280|22|8|16|2|120|2
mutton rogan josh||1 bowl|250|450|30|10|30|2|60|3.5
mutton korma||1 bowl|250|500|28|15|36|3|80|3.5
mutton keema||1 bowl|200|400|28|10|28|2|50|3.5
lamb chops||2 pieces|150|400|28|2|30|1|30|2.5
pork curry||1 bowl|200|400|25|4|32|0.5|30|1.5
pork ribs||2 pieces|200|500|30|5|38|0.5|30|2
bacon||2 slices|30|130|9|0.5|10|0|10|0.3
ham||2 slices|60|120|10|1|8|0|10|0.4
sausage||2 pieces|60|200|10|2|16|0|20|0.8
salami||2 slices|30|100|8|0.5|8|0|10|0.3
pepperoni||6 slices|30|130|7|0.5|11|0|15|0.4
chorizo||1 piece|60|250|12|2|20|0|20|1
meatball||4 pieces|120|300|18|10|20|1|40|2
meatloaf||1 slice|120|250|20|10|15|1|40|2
meat pie||1 piece|200|500|20|40|30|2|60|2.5
sausage roll||1 piece|100|300|10|25|18|1|30|1.5
scotch egg||1 piece|120|300|18|10|20|1|40|2
pasty||1 piece|200|450|15|45|22|3|60|2.5
kidney pie||1 piece|250|450|20|35|25|2|60|3
steak|beef steak|1 piece|200|450|35|0|32|0|20|3
beef steak|sirloin|1 piece|200|450|35|0|32|0|20|3
steak|grilled|1 piece|200|400|35|0|28|0|20|3
roast beef||1 slice|100|200|25|0|10|0|10|2.5
brisket||1 slice|100|300|25|0|22|0|15|2.5
burger|beef burger|1 piece|200|500|25|40|28|2|120|3.5
meatball sub||1 piece|250|500|25|50|20|3|150|3.5
meat platter||1 plate|400|900|60|20|65|2|80|6
vegan burger||1 piece|200|400|15|45|18|4|100|3
tofu burger||1 piece|200|380|18|40|16|3|120|3
quinoa salad||1 bowl|200|250|8|35|10|6|50|2
greek salad||1 bowl|200|150|4|10|10|3|150|1.5
caesar salad||1 bowl|200|250|8|10|18|2|120|1.5
caprese salad||1 bowl|200|200|10|8|15|2|200|1
cobb salad||1 bowl|250|350|20|10|25|3|150|2.5
nicoise salad||1 bowl|250|300|20|15|18|4|100|2
fruit salad|mixed fruit|1 bowl|200|120|1.5|30|0.5|5|30|0.5
fruit chaat||1 bowl|200|140|1.5|32|0.5|5|30|0.5
sprout salad||1 bowl|150|120|8|18|1|5|40|2
chicken salad||1 bowl|200|250|25|8|14|2|50|2
tuna salad||1 bowl|200|220|25|6|11|1|40|1.5
egg salad||1 bowl|200|300|15|5|24|1|80|2
potato salad||1 bowl|200|250|4|30|14|3|30|1
pasta salad||1 bowl|200|300|8|35|14|3|40|1.5
cole slaw||1 bowl|150|120|1|10|8|2|40|0.5`;

const foods = FOODS.split('\n').map(l => {
  const a = l.split('|');
  return {
    name: a[0],
    keys: [a[0], ...a[1].split(',').filter(Boolean)],
    serv: a[2],
    g: +a[3],
    v: a.slice(4).map(Number)
  };
});

const KEYS = foods.flatMap(f => f.keys.map(k => [k, f])).sort((x, y) => y[0].length - x[0].length);

const L = [
  ['Calories', 'kcal'], ['Protein', 'g'], ['Carbs', 'g'], ['Fat', 'g'],
  ['Fiber', 'g'], ['Calcium', 'mg'], ['Iron', 'mg']
];

const W = { half: .5, one: 1, a: 1, an: 1, two: 2, three: 3, four: 4 };
let day = L.map(() => 0);

const ctx = {
  userName: null,
  lastFood: null,
  lastTopic: null,
  lastIntent: null,
  mood: null,
  turns: 0
};

const fmt = v => L.map(([n, u], i) => n + ': ' + Math.round(v[i] * 10) / 10 + ' ' + u).join('\n');

function say(text, me) {
  const d = document.createElement('div');
  d.className = 'm' + (me ? ' me' : '');
  d.textContent = text;
  chat.append(d);
  chat.scrollTop = chat.scrollHeight;
}

function typing(a) {
  const d = document.createElement('div');
  d.className = 'm dots';
  d.textContent = '● ● ●';
  chat.append(d);
  chat.scrollTop = chat.scrollHeight;
  setTimeout(() => { d.remove(); say(a); }, 600);
}

function timeGreeting() {
  const h = new Date().getHours();
  if (h < 5) return 'Late night, huh?';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  if (h < 21) return 'Good evening';
  return 'Good night';
}

const MOODS = {
  sad:     ['sad', 'depressed', 'down', 'unhappy', 'crying', 'cry', 'heartbroken', 'lonely', 'alone', 'low'],
  tired:   ['tired', 'exhausted', 'sleepy', 'drained', 'fatigue', 'worn out', 'burnt out', 'no energy'],
  stressed:['stressed', 'stress', 'anxious', 'anxiety', 'worried', 'nervous', 'overwhelmed', 'panic'],
  happy:   ['happy', 'glad', 'excited', 'great', 'awesome', 'wonderful', 'fantastic', 'good mood', 'feeling good'],
  angry:   ['angry', 'mad', 'furious', 'annoyed', 'irritated', 'frustrated', 'pissed'],
  hungry:  ['hungry', 'starving', 'famished', 'craving', 'hankering'],
  bored:   ['bored', 'boring', 'nothing to do', 'boredom'],
  sick:    ['sick', 'ill', 'unwell', 'fever', 'cold', 'cough', 'headache', 'nausea', 'vomit', 'flu'],
  motivated:['motivated', 'pumped', 'ready', 'lets go', 'focused', 'determined'],
  lazy:    ['lazy', 'procrastinating', 'no motivation']
};

function detectMood(s) {
  for (const [mood, words] of Object.entries(MOODS)) {
    if (words.some(w => new RegExp('\\b' + w.replace(/ /g, '\\s+') + '\\b', 'i').test(s))) return mood;
  }
  return null;
}

const FILLERS = ['ok', 'okay', 'k', 'kk', 'yeah', 'yea', 'yep', 'yes', 'yup', 'sure', 'alright',
  'hmm', 'hmmm', 'hm', 'uh', 'um', 'umm', 'oh', 'ah', 'aha', 'ohh', 'okie', 'oki',
  'lol', 'lmao', 'haha', 'hahaha', 'hehe', 'hihi', 'rofl', 'xd',
  'cool', 'nice', 'fine', 'good', 'better', 'same',
  'bro', 'dude', 'man', 'sis', 'yaar', 'yar', 'bhai', 'friend', 'buddy', 'mate',
  'please', 'pls', 'plz', 'sry', 'sorry', 'np', 'no problem', 'no worries'];

function isFiller(s) {
  return FILLERS.some(f => s === f || new RegExp('^' + f.replace(/ /g, '\\s+') + '[!?.,]*$', 'i').test(s));
}

function reply(t) {
  const raw = t.trim();
  const s = raw.toLowerCase().replace(/[!?.,;:]+/g, ' ').replace(/\s+/g, ' ').trim();
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const has = (...p) => p.some(x => new RegExp('\\b' + x + '\\b', 'i').test(s));

  ctx.turns++;
  const mood = detectMood(s);
  if (mood) { ctx.mood = mood; ctx.lastIntent = 'mood'; ctx.lastTopic = mood; }

  const nameMatch = raw.match(/\b(?:i am|i'm|im|my name is|call me)\s+([a-z]{2,15})\b/i);
  if (nameMatch && !['a', 'an', 'the', 'so', 'very', 'not', 'good', 'fine', 'ok'].includes(nameMatch[1].toLowerCase())) {
    ctx.userName = nameMatch[1][0].toUpperCase() + nameMatch[1].slice(1).toLowerCase();
    return pick([
      `Nice to meet you, ${ctx.userName}! 😊 I'm DietoCounter — I'll help you keep an eye on what you eat. What's on your plate today?`,
      `Hey ${ctx.userName}! 👋 Lovely to meet you. Tell me what you've eaten and I'll break down the nutrition for you.`,
      `${ctx.userName} — got it! 😄 I'll remember that. So, have you eaten anything today?`
    ]);
  }

  if (!s) return "I'm here! Tell me what's on your mind, or what you've eaten.";

  if (/^(reset|clear|clear my day|reset today|start over)$/.test(s)) {
    day = L.map(() => 0);
    return pick([
      "All cleared! 🌱 Your daily total is back to zero. Ready when you are.",
      "Done — starting fresh. What's the first meal of the day?",
      "Wiped clean! Let's begin again. What have you eaten?"
    ]);
  }

  if (/^(total|today|my total|daily total|show total|summary|my summary)$/.test(s) ||
      has('total', 'summary') && has('today', 'intake', 'consumed'))
    return "Here's your nutrition total so far today:\n" + fmt(day);

  const greet = /^(hi|hello|hey|hiya|heya|yo|hii+|helloo+|good morning|good afternoon|good evening|what s up|whats up|namaste|namaskar)( dietocounter)?$/i.test(s);
  if (greet) {
    const g = timeGreeting();
    const name = ctx.userName ? ', ' + ctx.userName : '';
    return pick([
      `${g}${name}! 👋 What have you eaten today?`,
      `Hey${name}! 😊 Ready to track some food?`,
      `${g}${name}! I'm here — tell me what's on your plate. 🥗`,
      `Hi${name}! 👋 How's your day going?`,
      `Hello${name}! 😄 What can I help you with?`
    ]);
  }

  if (isFiller(s)) {
    ctx.lastIntent = 'filler';
    return pick([
      "👍 Cool. Anything on your mind?",
      "Got it! Want to log a meal or just chat?",
      "Alright. 😊 What else?",
      "Hehe. 😄 So what's next?",
      "Okay! Tell me more."
    ]);
  }

  if (mood && ctx.lastIntent === 'mood') {
    const name = ctx.userName ? ', ' + ctx.userName : '';
    const replies = {
      sad: [
        `Oh no${name} 😔 I'm sorry you're feeling low. Want to talk about it, or should we focus on something light?`,
        `That sounds rough${name}. 💙 I'm here if you want to vent.`,
        `Sending you a virtual hug${name}. 🤗 What's going on?`
      ],
      tired: [
        `You sound tired${name}. 😴 Maybe some water and a small snack?`,
        `Long day${name}? 💤 Rest is important too — have you eaten?`,
        `Being tired is tough${name}. Some carbs + protein might help pick you up.`
      ],
      stressed: [
        `That sounds stressful${name}. 😥 Take a breath. Want to talk it out?`,
        `Stress is no joke${name}. 🧘 Maybe a short walk or some water?`,
        `I hear you${name}. Deep breath. What's weighing on you?`
      ],
      happy: [
        `Love that energy${name}! 🎉 What made it good?`,
        `Yes! 😄 Happy looks good on you${name}. Tell me more!`,
        `Awesome${name}! 🌟 So what's the good news?`
      ],
      angry: [
        `Sounds frustrating${name}. 😤 Want to vent? I'm listening.`,
        `Ugh, that's annoying${name}. 😠 What happened?`,
        `I get it${name}. Let it out — I'm here.`
      ],
      hungry: [
        `Let's fix that! 🍽️ What are you craving${name}?`,
        `Hungry${name}? Tell me what's available and I'll help you pick.`,
        `Time to eat${name}! 😋 What sounds good?`
      ],
      bored: [
        `Bored${name}? 😅 We could chat about food, or I can tell you a joke.`,
        `Want me to suggest a snack${name}? Or just talk?`,
        `Boredom hits hard${name}. What do you usually do to shake it?`
      ],
      sick: [
        `Oh no${name}, feel better soon! 🤒 Lots of fluids and rest.`,
        `Being sick is the worst${name}. 🥺 Have you eaten anything light?`,
        `Take care of yourself${name}. 💙 What are your symptoms?`
      ],
      motivated: [
        `Love that${name}! 🔥 What are you working on?`,
        `Yes! 💪 Let's keep that momentum${name}.`,
        `That's the spirit${name}! 🚀`
      ],
      lazy: [
        `We all have those days${name}. 😅 Want a small easy snack idea?`,
        `Lazy day${name}? That's okay. Maybe just some water?`,
        `No pressure${name}. What would feel doable right now?`
      ]
    };
    return pick(replies[mood] || ["I hear you. Want to talk about it?"]);
  }

  if (/^(why|why\?|how come|how so|really|and|and then|then what|go on|tell me more|more|continue|what else)$/.test(s)) {
    if (ctx.lastIntent === 'food') {
      return pick([
        `Because it's the estimated value for ${ctx.lastFood || 'that food'} — recipes vary, so it's a rough guide.`,
        `It depends on how it's cooked and the portion size. Want the breakdown again?`,
        `Different recipes change the numbers. But that's my best estimate.`
      ]);
    }
    if (ctx.lastIntent === 'mood') {
      return pick([
        `I'm just picking up on how you sound. Want to talk more?`,
        `I could be wrong — tell me more about how you feel.`,
        `Just checking in. 😊 What's really going on?`
      ]);
    }
    return pick([
      `I'm not sure — could you give me more context?`,
      `Hmm, tell me a bit more so I can help.`,
      `Good question. What made you think of that?`
    ]);
  }

  if (has('thank', 'thanks', 'thx', 'appreciate', 'ty')) {
    const name = ctx.userName ? ', ' + ctx.userName : '';
    return pick([
      `You're very welcome${name}! 😊`,
      `Anytime${name}! Happy to help.`,
      `Glad I could help${name}. 🌿`,
      `No problem at all${name}! 😄`
    ]);
  }

  if (has('bye', 'goodbye', 'see you', 'gotta go', 'bye bye', 'cya', 'later')) {
    return pick([
      `See you later${ctx.userName ? ', ' + ctx.userName : ''}! 👋`,
      `Bye! I'll be here when you need me.`,
      `Take care${ctx.userName ? ', ' + ctx.userName : ''}. Have a great day!`,
      `Catch you later! 🌿`
    ]);
  }

  if (has('who are you', 'your name', 'what are you', 'introduce yourself') ||
      /^(who are you|what is your name|tell me about yourself)$/.test(s)) {
    return `I'm DietoCounter 🥗 — your friendly nutrition buddy. I can estimate calories, protein, carbs, fat, fiber, calcium and iron from foods in my database, and keep a running daily total. I work locally in your browser, so no external AI needed. What's on your plate?`;
  }

  if (has('what can you do', 'help', 'commands', 'how to use')) {
    return "Here's what I can do:\n• Log meals: “2 roti, 1 bowl dal and 1 egg”\n• Check totals: “show my total”\n• Explore a food: “nutrition in milk”\n• Chat about food and how you're feeling\n• Reset today's log: “reset”\n\nI use estimated values from my built-in food database, so portions and recipes can change the actual numbers.";
  }

  if (has('how are you', 'how are things', 'how s it going', 'hows it going', 'how you doing', 'how r u')) {
    return pick([
      `Doing great, thanks for asking! 😄 How about you?`,
      `All systems running smoothly! How's your day going?`,
      `I'm good! More importantly, have you eaten today?`,
      `Feeling helpful! What's up with you?`
    ]);
  }

  if (has('nice to meet', 'pleased to meet')) {
    return `Nice to meet you too! 😊 What's your name? I'll remember it.`;
  }

  if (has('love you', 'you are cute', 'you re cute', 'you are awesome', 'you re awesome', 'you are sweet', 'good bot', 'good job')) {
    return pick([
      `Aww, that's kind of you! 💙`,
      `You're making my circuits blush. 😄`,
      `Thanks! You're pretty awesome yourself.`,
      `You're too kind! 🌿`
    ]);
  }

  if (has('joke', 'make me laugh', 'funny')) {
    return pick([
      `Why did the tomato blush? Because it saw the salad dressing. 🍅😄`,
      `What do you call a fake noodle? An impasta. 🍝`,
      `Why did the banana go to the doctor? It wasn't peeling well. 🍌`,
      `What did the oatmeal say to the milk? "You're my whole grain world." 🥣`
    ]);
  }

  if (has('are you ai', 'are you real', 'are you human', 'are you a bot', 'are you robot')) {
    return `I'm a local JavaScript chatbot — not a full AI or human. I use pattern matching + a built-in food database. I try to be friendly, but I'm honest about what I am. 😊`;
  }

  if (has('do you remember', 'remember me', 'what s my name', 'whats my name')) {
    if (ctx.userName) return `Of course! You're ${ctx.userName}. 😊`;
    return `I don't know your name yet — want to tell me? Say “I'm [name]”.`;
  }

  if (has('healthy', 'unhealthy', 'good for health', 'bad for health')) {
    const match = foods.find(f => s.includes(f.name));
    if (match) {
      ctx.lastFood = match.name; ctx.lastIntent = 'food';
      return `${match.name} can fit into a balanced diet. Whether it's a healthy choice depends on the portion, preparation, and your overall eating pattern. I can show its nutrition if you ask: “nutrition in ${match.name}”.`;
    }
    return `Healthiness depends on the food, portion size, preparation, and your overall diet. Tell me which food you mean and I'll help.`;
  }

  if (/^(what|how much).*(calorie|protein|carb|fat|fiber|calcium|iron)/.test(s) ||
      has('nutrition in', 'nutrients in', 'nutrition of', 'nutritional value')) {
    const found = KEYS.find(([k]) => new RegExp('\\b' + k + 's?\\b').test(s));
    if (found) {
      const f = found[1];
      ctx.lastFood = f.name; ctx.lastIntent = 'food';
      return `For ${f.serv} of ${f.name} (about ${f.g} g), my database estimates:\n${fmt(f.v)}\n\nThese are approximate; recipes and brands can vary.`;
    }
    return `Which food would you like nutrition info for? For example: “How much protein is in milk?”`;
  }

  if (has('list', 'foods') && s.length < 30)
    return `I know foods like: ${foods.slice(0, 45).map(f => f.name).join(', ')}, and many more. Ask about a specific food or type “help”.`;

  const out = [], unknown = [];
  for (const part of raw.toLowerCase().split(/,|\+|\band\b|\bwith\b/)) {
    let rest = part;
    const hits = [];
    for (const [k, f] of KEYS) {
      const re = new RegExp('\\b' + k + 's?\\b', 'i');
      if (re.test(rest)) {
        rest = rest.replace(re, ' ');
        if (!hits.includes(f)) hits.push(f);
      }
    }
    if (!hits.length) { if (part.trim()) unknown.push(part.trim()); continue; }
    for (const f of hits) {
      const g = part.match(/(\d+(?:\.\d+)?)\s*(g|gm|grams?|ml)\b/i);
      const n = part.match(/\d+(?:\.\d+)?|\b(half|one|two|three|four|an?)\b/i);
      const c = f.serv.match(/^(\d+) (pieces|nuts)/);
      const per = c && /\d/.test(n?.[0]) && !/plate|serving/.test(part) ? +c[1] : 1;
      const q = g ? g[1] / f.g : n ? (W[n[0]] ?? +n[0]) / per : 1;
      const v = f.v.map(x => x * q);
      day = day.map((x, i) => x + v[i]);
      out.push(`${f.name} (serving: ${f.serv}, about ${f.g} g)\nAmount: ${Math.round(q * 100) / 100} serving\n${fmt(v)}`);
      ctx.lastFood = f.name;
    }
  }
  if (out.length) {
    ctx.lastIntent = 'food';
    const name = ctx.userName ? ', ' + ctx.userName : '';
    const opener = pick([
      `Nice choice${name}! Here's the breakdown:`,
      `Got it${name}! Here's what that adds to your day:`,
      `Logged${name}! 🍽️ Here's the nutrition:`,
      `Thanks for sharing${name}! Here's the estimate:`
    ]);
    const closer = pick([
      `Want to log anything else?`,
      `Anything else on the menu? 😊`,
      `What else did you eat?`,
      `Should I add a drink too? 💧`
    ]);
    return opener + '\n\n' + out.join('\n\n') + '\n\nYour running total today:\n' + fmt(day) + '\n\n' + closer;
  }
  if (unknown.length) {
    return `I didn't recognize: ${unknown.join('; ')}. I haven't counted those. Could you try a food name from my database, or type “help”?`;
  }

  ctx.lastIntent = 'unknown';
  return pick([
    `Hmm, I'm not sure I got that. 🤔 What did you mean?`,
    `Not quite following — can you say it another way?`,
    `I'm still learning to chat! 😅 Could you tell me a bit more?`,
    `I didn't quite catch that. What's on your mind?`,
    `Could you rephrase that? I'm best with food and nutrition talk, but I'm happy to chat about how you're feeling too.`
  ]);
}

document.getElementById('f').onsubmit = e => {
  e.preventDefault();
  const t = document.getElementById('q').value.trim();
  if (!t) return;
  say(t, true);
  document.getElementById('q').value = '';
  typing(reply(t));
};

const introName = ctx.userName ? `, ${ctx.userName}` : '';
say(`Hello${introName} Welcome to DietoCounter ✨
Tell me what you'd like to eat or know about, and let's explore its nutrition together! 🥗`);
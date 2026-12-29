/* ============================================================
   Daily — static data: food library, exercises, goals, activity
   diet: 'veg' | 'egg' | 'nonveg'  ·  macros are cal / p / c / fat
   ============================================================ */
let FOODS=[
  /* ---- Breads / rotis ---- */
  {name:"Roti / Chapati (1)",cal:70,p:3,c:14,fat:1,diet:'veg',cat:'breads'},
  {name:"Phulka (1)",cal:60,p:2,c:12,fat:1,diet:'veg',cat:'breads'},
  {name:"Tandoori roti (1)",cal:110,p:3,c:22,fat:1,diet:'veg',cat:'breads'},
  {name:"Butter naan (1)",cal:320,p:8,c:48,fat:11,diet:'veg',cat:'breads'},
  {name:"Plain naan (1)",cal:260,p:7,c:46,fat:5,diet:'veg',cat:'breads'},
  {name:"Garlic naan (1)",cal:300,p:8,c:48,fat:9,diet:'veg',cat:'breads'},
  {name:"Aloo paratha (1)",cal:210,p:5,c:30,fat:8,diet:'veg',cat:'breads'},
  {name:"Paneer paratha (1)",cal:280,p:10,c:30,fat:13,diet:'veg',cat:'breads'},
  {name:"Plain paratha (1)",cal:180,p:4,c:26,fat:7,diet:'veg',cat:'breads'},
  {name:"Lachha paratha (1)",cal:230,p:5,c:30,fat:10,diet:'veg',cat:'breads'},
  {name:"Puri (2)",cal:170,p:3,c:22,fat:8,diet:'veg',cat:'breads'},
  {name:"Bhatura (1)",cal:250,p:6,c:36,fat:9,diet:'veg',cat:'breads'},
  {name:"Kulcha (1)",cal:200,p:6,c:36,fat:4,diet:'veg',cat:'breads'},
  {name:"Bread slice (white, 1)",cal:70,p:2,c:13,fat:1,diet:'veg',cat:'breads'},
  {name:"Brown bread slice (1)",cal:75,p:3,c:13,fat:1,diet:'veg',cat:'breads'},
  {name:"Pav (1)",cal:120,p:3,c:22,fat:2,diet:'veg',cat:'breads'},

  /* ---- Rice & one-pot ---- */
  {name:"Cooked rice (1 cup)",cal:200,p:4,c:44,fat:0,diet:'veg',cat:'rice'},
  {name:"Jeera rice (1 cup)",cal:240,p:4,c:44,fat:6,diet:'veg',cat:'rice'},
  {name:"Veg pulao (1 cup)",cal:250,p:5,c:42,fat:7,diet:'veg',cat:'rice'},
  {name:"Veg biryani (1 plate)",cal:330,p:8,c:55,fat:9,diet:'veg',cat:'rice'},
  {name:"Chicken biryani (1 plate)",cal:450,p:22,c:55,fat:16,diet:'nonveg',cat:'rice'},
  {name:"Mutton biryani (1 plate)",cal:520,p:24,c:55,fat:22,diet:'nonveg',cat:'rice'},
  {name:"Egg fried rice (1 plate)",cal:330,p:11,c:48,fat:10,diet:'egg',cat:'rice'},
  {name:"Veg fried rice (1 plate)",cal:300,p:6,c:50,fat:8,diet:'veg',cat:'rice'},
  {name:"Curd rice (1 cup)",cal:210,p:6,c:34,fat:5,diet:'veg',cat:'rice'},
  {name:"Lemon rice (1 cup)",cal:230,p:4,c:40,fat:6,diet:'veg',cat:'rice'},
  {name:"Khichdi (1 bowl)",cal:200,p:8,c:34,fat:4,diet:'veg',cat:'rice'},
  {name:"Pongal (1 bowl)",cal:280,p:7,c:42,fat:9,diet:'veg',cat:'rice'},

  /* ---- Dals & legumes ---- */
  {name:"Dal (toor/yellow, 1 cup)",cal:150,p:9,c:20,fat:4,diet:'veg',cat:'curries'},
  {name:"Moong dal (1 cup)",cal:145,p:10,c:20,fat:3,diet:'veg',cat:'curries'},
  {name:"Masoor dal (1 cup)",cal:150,p:11,c:22,fat:2,diet:'veg',cat:'curries'},
  {name:"Dal makhani (1 cup)",cal:280,p:11,c:28,fat:14,diet:'veg',cat:'curries'},
  {name:"Dal fry (1 cup)",cal:200,p:9,c:22,fat:8,diet:'veg',cat:'curries'},
  {name:"Rajma (1 cup)",cal:215,p:15,c:37,fat:1,diet:'veg',cat:'curries'},
  {name:"Chole / Chana masala (1 cup)",cal:270,p:15,c:45,fat:4,diet:'veg',cat:'curries'},
  {name:"Lobia / black-eyed peas (1 cup)",cal:200,p:13,c:35,fat:1,diet:'veg',cat:'curries'},
  {name:"Kadhi (1 cup)",cal:180,p:6,c:16,fat:10,diet:'veg',cat:'curries'},
  {name:"Sambar (1 cup)",cal:140,p:7,c:20,fat:4,diet:'veg',cat:'curries'},
  {name:"Rasam (1 cup)",cal:70,p:3,c:11,fat:2,diet:'veg',cat:'curries'},
  {name:"Sprouts (1 cup)",cal:125,p:10,c:22,fat:1,diet:'veg',cat:'curries'},

  /* ---- Sabzis (veg curries) ---- */
  {name:"Mixed veg sabzi (1 cup)",cal:150,p:4,c:18,fat:7,diet:'veg',cat:'curries'},
  {name:"Aloo gobi (1 cup)",cal:160,p:4,c:20,fat:8,diet:'veg',cat:'curries'},
  {name:"Bhindi masala (1 cup)",cal:150,p:3,c:15,fat:9,diet:'veg',cat:'curries'},
  {name:"Baingan bharta (1 cup)",cal:140,p:3,c:14,fat:8,diet:'veg',cat:'curries'},
  {name:"Aloo matar (1 cup)",cal:180,p:5,c:24,fat:7,diet:'veg',cat:'curries'},
  {name:"Jeera aloo (1 cup)",cal:170,p:3,c:26,fat:7,diet:'veg',cat:'curries'},
  {name:"Palak / saag (1 cup)",cal:120,p:5,c:10,fat:7,diet:'veg',cat:'curries'},
  {name:"Mushroom masala (1 cup)",cal:160,p:6,c:12,fat:10,diet:'veg',cat:'curries'},

  /* ---- Paneer ---- */
  {name:"Paneer, raw (100g)",cal:265,p:18,c:6,fat:20,diet:'veg',cat:'curries'},
  {name:"Palak paneer (1 cup)",cal:280,p:14,c:12,fat:20,diet:'veg',cat:'curries'},
  {name:"Matar paneer (1 cup)",cal:300,p:14,c:16,fat:20,diet:'veg',cat:'curries'},
  {name:"Paneer butter masala (1 cup)",cal:350,p:15,c:14,fat:26,diet:'veg',cat:'curries'},
  {name:"Kadai paneer (1 cup)",cal:320,p:15,c:13,fat:23,diet:'veg',cat:'curries'},
  {name:"Shahi paneer (1 cup)",cal:360,p:14,c:15,fat:28,diet:'veg',cat:'curries'},
  {name:"Paneer bhurji (1 cup)",cal:300,p:18,c:8,fat:22,diet:'veg',cat:'curries'},
  {name:"Paneer tikka (6 pcs)",cal:280,p:20,c:8,fat:18,diet:'veg',cat:'curries'},

  /* ---- South Indian ---- */
  {name:"Idli (2)",cal:120,p:4,c:24,fat:1,diet:'veg',cat:'breakfast'},
  {name:"Plain dosa (1)",cal:170,p:4,c:30,fat:5,diet:'veg',cat:'breakfast'},
  {name:"Masala dosa (1)",cal:290,p:6,c:44,fat:10,diet:'veg',cat:'breakfast'},
  {name:"Rava dosa (1)",cal:240,p:5,c:36,fat:9,diet:'veg',cat:'breakfast'},
  {name:"Uttapam (1)",cal:200,p:5,c:32,fat:6,diet:'veg',cat:'breakfast'},
  {name:"Medu vada (2)",cal:230,p:6,c:26,fat:12,diet:'veg',cat:'breakfast'},
  {name:"Upma (1 bowl)",cal:250,p:6,c:38,fat:9,diet:'veg',cat:'breakfast'},
  {name:"Appam (2)",cal:200,p:4,c:38,fat:4,diet:'veg',cat:'breakfast'},

  /* ---- Breakfast / quick ---- */
  {name:"Poha (1 plate)",cal:250,p:6,c:45,fat:6,diet:'veg',cat:'breakfast'},
  {name:"Oats (cooked, 1 bowl)",cal:150,p:5,c:27,fat:3,diet:'veg',cat:'breakfast'},
  {name:"Cornflakes + milk (1 bowl)",cal:220,p:8,c:38,fat:4,diet:'veg',cat:'breakfast'},
  {name:"Besan chilla (2)",cal:220,p:12,c:22,fat:9,diet:'veg',cat:'breakfast'},
  {name:"Sabudana khichdi (1 bowl)",cal:300,p:4,c:48,fat:11,diet:'veg',cat:'breakfast'},
  {name:"Butter toast (2 slices)",cal:220,p:5,c:28,fat:10,diet:'veg',cat:'breakfast'},
  {name:"Peanut butter (1 tbsp)",cal:95,p:4,c:3,fat:8,diet:'veg',cat:'breakfast'},

  /* ---- Street food / snacks ---- */
  {name:"Samosa (1)",cal:160,p:3,c:18,fat:9,diet:'veg',cat:'snacks'},
  {name:"Kachori (1)",cal:180,p:4,c:20,fat:10,diet:'veg',cat:'snacks'},
  {name:"Veg pakora (6)",cal:200,p:5,c:18,fat:12,diet:'veg',cat:'snacks'},
  {name:"Vada pav (1)",cal:290,p:7,c:42,fat:11,diet:'veg',cat:'snacks'},
  {name:"Pav bhaji (1 plate)",cal:400,p:9,c:52,fat:18,diet:'veg',cat:'snacks'},
  {name:"Pani puri (6)",cal:180,p:4,c:34,fat:4,diet:'veg',cat:'snacks'},
  {name:"Bhel puri (1 plate)",cal:240,p:6,c:38,fat:8,diet:'veg',cat:'snacks'},
  {name:"Dhokla (3 pcs)",cal:160,p:6,c:26,fat:4,diet:'veg',cat:'snacks'},
  {name:"Aloo tikki (2)",cal:220,p:4,c:30,fat:10,diet:'veg',cat:'snacks'},
  {name:"Veg momos (6)",cal:220,p:6,c:38,fat:5,diet:'veg',cat:'snacks'},
  {name:"Chicken momos (6)",cal:260,p:14,c:34,fat:8,diet:'nonveg',cat:'snacks'},
  {name:"Spring roll (2)",cal:240,p:5,c:30,fat:11,diet:'veg',cat:'snacks'},

  /* ---- Eggs ---- */
  {name:"Egg, boiled (1)",cal:78,p:6,c:1,fat:5,diet:'egg',cat:'meat'},
  {name:"Egg, fried (1)",cal:90,p:6,c:1,fat:7,diet:'egg',cat:'meat'},
  {name:"Egg whites (3)",cal:51,p:11,c:1,fat:0,diet:'egg',cat:'meat'},
  {name:"Omelette (2 egg)",cal:200,p:12,c:2,fat:15,diet:'egg',cat:'meat'},
  {name:"Egg bhurji (2 egg)",cal:220,p:13,c:5,fat:16,diet:'egg',cat:'meat'},
  {name:"Egg curry (2 egg)",cal:280,p:14,c:10,fat:20,diet:'egg',cat:'meat'},

  /* ---- Chicken ---- */
  {name:"Chicken breast (100g)",cal:165,p:31,c:0,fat:4,diet:'nonveg',cat:'meat'},
  {name:"Chicken curry (1 cup)",cal:240,p:20,c:8,fat:14,diet:'nonveg',cat:'meat'},
  {name:"Butter chicken (1 cup)",cal:380,p:24,c:12,fat:26,diet:'nonveg',cat:'meat'},
  {name:"Chicken tikka (6 pcs)",cal:250,p:30,c:6,fat:11,diet:'nonveg',cat:'meat'},
  {name:"Tandoori chicken (2 pcs)",cal:300,p:35,c:4,fat:16,diet:'nonveg',cat:'meat'},
  {name:"Chicken 65 (1 plate)",cal:340,p:26,c:14,fat:20,diet:'nonveg',cat:'meat'},
  {name:"Grilled chicken (150g)",cal:250,p:46,c:0,fat:6,diet:'nonveg',cat:'meat'},
  {name:"Chicken keema (1 cup)",cal:300,p:22,c:6,fat:21,diet:'nonveg',cat:'meat'},

  /* ---- Fish / seafood ---- */
  {name:"Fish, cooked (100g)",cal:180,p:22,c:0,fat:10,diet:'nonveg',cat:'meat'},
  {name:"Fish curry (1 cup)",cal:240,p:22,c:8,fat:13,diet:'nonveg',cat:'meat'},
  {name:"Fried fish (2 pcs)",cal:280,p:24,c:10,fat:16,diet:'nonveg',cat:'meat'},
  {name:"Prawns / shrimp (100g)",cal:100,p:20,c:1,fat:2,diet:'nonveg',cat:'meat'},
  {name:"Tuna, canned (100g)",cal:130,p:28,c:0,fat:1,diet:'nonveg',cat:'meat'},

  /* ---- Mutton ---- */
  {name:"Mutton, cooked (100g)",cal:250,p:25,c:0,fat:17,diet:'nonveg',cat:'meat'},
  {name:"Mutton curry (1 cup)",cal:350,p:24,c:8,fat:25,diet:'nonveg',cat:'meat'},
  {name:"Rogan josh (1 cup)",cal:380,p:25,c:10,fat:27,diet:'nonveg',cat:'meat'},

  /* ---- Dairy & protein ---- */
  {name:"Curd / Dahi (1 cup)",cal:100,p:8,c:12,fat:3,diet:'veg',cat:'dairy'},
  {name:"Greek yogurt (1 cup)",cal:130,p:18,c:8,fat:3,diet:'veg',cat:'dairy'},
  {name:"Milk, full (1 cup)",cal:120,p:8,c:12,fat:5,diet:'veg',cat:'dairy'},
  {name:"Milk, toned (1 cup)",cal:90,p:8,c:12,fat:2,diet:'veg',cat:'dairy'},
  {name:"Buttermilk (1 glass)",cal:40,p:3,c:5,fat:1,diet:'veg',cat:'dairy'},
  {name:"Sweet lassi (1 glass)",cal:220,p:8,c:34,fat:6,diet:'veg',cat:'dairy'},
  {name:"Whey protein (1 scoop)",cal:120,p:24,c:3,fat:2,diet:'veg',cat:'dairy'},
  {name:"Mass gainer (1 scoop)",cal:380,p:20,c:65,fat:5,diet:'veg',cat:'dairy'},
  {name:"Soya chunks (50g dry)",cal:175,p:26,c:13,fat:1,diet:'veg',cat:'dairy'},
  {name:"Tofu (100g)",cal:145,p:16,c:3,fat:8,diet:'veg',cat:'dairy'},
  {name:"Cheese slice (1)",cal:70,p:4,c:1,fat:6,diet:'veg',cat:'dairy'},

  /* ---- Fruits ---- */
  {name:"Banana (1)",cal:105,p:1,c:27,fat:0,diet:'veg',cat:'fruit'},
  {name:"Apple (1)",cal:95,p:0,c:25,fat:0,diet:'veg',cat:'fruit'},
  {name:"Orange (1)",cal:62,p:1,c:15,fat:0,diet:'veg',cat:'fruit'},
  {name:"Mango (1)",cal:150,p:1,c:38,fat:1,diet:'veg',cat:'fruit'},
  {name:"Papaya (1 cup)",cal:60,p:1,c:15,fat:0,diet:'veg',cat:'fruit'},
  {name:"Watermelon (1 cup)",cal:46,p:1,c:12,fat:0,diet:'veg',cat:'fruit'},
  {name:"Grapes (1 cup)",cal:100,p:1,c:27,fat:0,diet:'veg',cat:'fruit'},
  {name:"Pomegranate (1 cup)",cal:145,p:3,c:33,fat:2,diet:'veg',cat:'fruit'},
  {name:"Guava (1)",cal:70,p:3,c:15,fat:1,diet:'veg',cat:'fruit'},
  {name:"Dates (3)",cal:60,p:0,c:16,fat:0,diet:'veg',cat:'fruit'},

  /* ---- Nuts & seeds ---- */
  {name:"Almonds (15)",cal:105,p:4,c:4,fat:9,diet:'veg',cat:'fruit'},
  {name:"Peanuts (30g)",cal:170,p:8,c:5,fat:14,diet:'veg',cat:'fruit'},
  {name:"Walnuts (4 halves)",cal:100,p:2,c:2,fat:10,diet:'veg',cat:'fruit'},
  {name:"Cashews (15)",cal:155,p:5,c:9,fat:12,diet:'veg',cat:'fruit'},
  {name:"Chia seeds (1 tbsp)",cal:60,p:2,c:5,fat:4,diet:'veg',cat:'fruit'},
  {name:"Makhana (1 cup)",cal:90,p:3,c:18,fat:1,diet:'veg',cat:'fruit'},

  /* ---- Western / fast food ---- */
  {name:"Veg sandwich (1)",cal:250,p:8,c:36,fat:8,diet:'veg',cat:'world'},
  {name:"Grilled cheese sandwich (1)",cal:350,p:12,c:34,fat:18,diet:'veg',cat:'world'},
  {name:"Pizza slice (1)",cal:285,p:12,c:36,fat:10,diet:'veg',cat:'world'},
  {name:"Veg burger (1)",cal:350,p:10,c:46,fat:14,diet:'veg',cat:'world'},
  {name:"Chicken burger (1)",cal:420,p:22,c:42,fat:19,diet:'nonveg',cat:'world'},
  {name:"Pasta, white sauce (1 plate)",cal:420,p:13,c:54,fat:16,diet:'veg',cat:'world'},
  {name:"Maggi noodles (1 pack)",cal:300,p:7,c:42,fat:11,diet:'veg',cat:'world'},
  {name:"French fries (medium)",cal:340,p:4,c:44,fat:17,diet:'veg',cat:'world'},
  {name:"Fried chicken (2 pcs)",cal:480,p:30,c:18,fat:32,diet:'nonveg',cat:'world'},

  /* ---- Sweets & desserts ---- */
  {name:"Gulab jamun (2)",cal:300,p:4,c:44,fat:12,diet:'veg',cat:'sweets'},
  {name:"Jalebi (2)",cal:300,p:2,c:50,fat:11,diet:'veg',cat:'sweets'},
  {name:"Rasgulla (2)",cal:200,p:4,c:38,fat:4,diet:'veg',cat:'sweets'},
  {name:"Kheer (1 bowl)",cal:250,p:6,c:40,fat:8,diet:'veg',cat:'sweets'},
  {name:"Gajar halwa (1 bowl)",cal:330,p:5,c:42,fat:16,diet:'veg',cat:'sweets'},
  {name:"Besan ladoo (1)",cal:180,p:3,c:22,fat:9,diet:'veg',cat:'sweets'},
  {name:"Ice cream (1 scoop)",cal:140,p:2,c:17,fat:7,diet:'veg',cat:'sweets'},
  {name:"Dark chocolate (30g)",cal:170,p:2,c:13,fat:12,diet:'veg',cat:'sweets'},

  /* ---- Drinks ---- */
  {name:"Masala chai (1 cup)",cal:90,p:2,c:12,fat:3,diet:'veg',cat:'drinks'},
  {name:"Coffee with milk (1 cup)",cal:80,p:3,c:9,fat:3,diet:'veg',cat:'drinks'},
  {name:"Black coffee (1 cup)",cal:5,p:0,c:1,fat:0,diet:'veg',cat:'drinks'},
  {name:"Green tea (1 cup)",cal:2,p:0,c:0,fat:0,diet:'veg',cat:'drinks'},
  {name:"Cola (1 can)",cal:140,p:0,c:39,fat:0,diet:'veg',cat:'drinks'},
  {name:"Orange juice (1 glass)",cal:110,p:2,c:26,fat:0,diet:'veg',cat:'drinks'},
  {name:"Coconut water (1 glass)",cal:45,p:2,c:9,fat:0,diet:'veg',cat:'drinks'},

  /* ---- Goan ---- */
  {name:"Goan poiee / pão (1)",cal:120,p:4,c:24,fat:1,diet:'veg',cat:'regional'},
  {name:"Goan fish curry (1 cup)",cal:230,p:20,c:9,fat:13,diet:'nonveg',cat:'regional'},
  {name:"Prawn balchão (1 cup)",cal:260,p:22,c:10,fat:15,diet:'nonveg',cat:'regional'},
  {name:"Pork vindaloo (1 cup)",cal:380,p:22,c:8,fat:29,diet:'nonveg',cat:'regional'},
  {name:"Chicken xacuti (1 cup)",cal:320,p:24,c:10,fat:21,diet:'nonveg',cat:'regional'},
  {name:"Goan sorpotel (1 cup)",cal:360,p:20,c:6,fat:29,diet:'nonveg',cat:'regional'},
  {name:"Prawn xacuti (1 cup)",cal:280,p:22,c:9,fat:17,diet:'nonveg',cat:'regional'},
  {name:"Bebinca (1 slice)",cal:260,p:4,c:34,fat:12,diet:'egg',cat:'regional'},

  /* ---- Bengali ---- */
  {name:"Macher jhol (fish curry, 1 cup)",cal:220,p:22,c:7,fat:12,diet:'nonveg',cat:'regional'},
  {name:"Shorshe ilish (1 cup)",cal:300,p:23,c:5,fat:22,diet:'nonveg',cat:'regional'},
  {name:"Kosha mangsho (mutton, 1 cup)",cal:380,p:25,c:8,fat:28,diet:'nonveg',cat:'regional'},
  {name:"Aloo posto (1 cup)",cal:200,p:5,c:22,fat:11,diet:'veg',cat:'regional'},
  {name:"Shukto (1 cup)",cal:150,p:4,c:18,fat:7,diet:'veg',cat:'regional'},
  {name:"Cholar dal (1 cup)",cal:200,p:11,c:30,fat:5,diet:'veg',cat:'regional'},
  {name:"Luchi (2)",cal:200,p:4,c:26,fat:9,diet:'veg',cat:'regional'},
  {name:"Mishti doi (1 cup)",cal:200,p:6,c:34,fat:5,diet:'veg',cat:'regional'},
  {name:"Rasmalai (2)",cal:280,p:8,c:38,fat:11,diet:'veg',cat:'regional'},
  {name:"Sandesh (2)",cal:180,p:6,c:24,fat:6,diet:'veg',cat:'regional'},

  /* ---- Gujarati ---- */
  {name:"Thepla (2)",cal:200,p:5,c:30,fat:7,diet:'veg',cat:'regional'},
  {name:"Khandvi (1 plate)",cal:160,p:6,c:18,fat:7,diet:'veg',cat:'regional'},
  {name:"Khaman dhokla (3 pcs)",cal:160,p:6,c:26,fat:4,diet:'veg',cat:'regional'},
  {name:"Undhiyu (1 cup)",cal:250,p:6,c:28,fat:13,diet:'veg',cat:'regional'},
  {name:"Fafda (1 plate)",cal:300,p:7,c:28,fat:18,diet:'veg',cat:'regional'},
  {name:"Handvo (1 slice)",cal:180,p:6,c:24,fat:7,diet:'veg',cat:'regional'},
  {name:"Gujarati kadhi (1 cup)",cal:160,p:5,c:14,fat:9,diet:'veg',cat:'regional'},

  /* ---- Maharashtrian ---- */
  {name:"Misal pav (1 plate)",cal:400,p:14,c:52,fat:15,diet:'veg',cat:'regional'},
  {name:"Puran poli (1)",cal:250,p:6,c:44,fat:6,diet:'veg',cat:'regional'},
  {name:"Thalipeeth (1)",cal:180,p:5,c:28,fat:6,diet:'veg',cat:'regional'},
  {name:"Sabudana vada (3)",cal:280,p:4,c:36,fat:14,diet:'veg',cat:'regional'},
  {name:"Bharli vangi (1 cup)",cal:220,p:5,c:18,fat:15,diet:'veg',cat:'regional'},
  {name:"Pithla (1 cup)",cal:180,p:8,c:16,fat:9,diet:'veg',cat:'regional'},
  {name:"Modak (2)",cal:180,p:3,c:30,fat:6,diet:'veg',cat:'regional'},

  /* ---- Punjabi ---- */
  {name:"Sarson da saag (1 cup)",cal:180,p:6,c:14,fat:11,diet:'veg',cat:'regional'},
  {name:"Makki di roti (1)",cal:150,p:4,c:28,fat:3,diet:'veg',cat:'regional'},
  {name:"Amritsari chole (1 cup)",cal:280,p:14,c:44,fat:6,diet:'veg',cat:'regional'},
  {name:"Pindi chana (1 cup)",cal:270,p:14,c:42,fat:6,diet:'veg',cat:'regional'},
  {name:"Salted lassi (1 glass)",cal:120,p:6,c:10,fat:6,diet:'veg',cat:'regional'},

  /* ---- Rajasthani ---- */
  {name:"Dal baati churma (1 plate)",cal:550,p:14,c:70,fat:24,diet:'veg',cat:'regional'},
  {name:"Gatte ki sabzi (1 cup)",cal:240,p:9,c:22,fat:13,diet:'veg',cat:'regional'},
  {name:"Ker sangri (1 cup)",cal:200,p:5,c:18,fat:12,diet:'veg',cat:'regional'},
  {name:"Laal maas (1 cup)",cal:360,p:24,c:6,fat:28,diet:'nonveg',cat:'regional'},
  {name:"Pyaaz kachori (1)",cal:200,p:4,c:22,fat:11,diet:'veg',cat:'regional'},

  /* ---- South Indian (regional) ---- */
  {name:"Bisi bele bath (1 bowl)",cal:300,p:9,c:48,fat:8,diet:'veg',cat:'regional'},
  {name:"Pesarattu (1)",cal:180,p:9,c:26,fat:5,diet:'veg',cat:'regional'},
  {name:"Puttu (1 cup)",cal:200,p:4,c:40,fat:3,diet:'veg',cat:'regional'},
  {name:"Idiyappam (3)",cal:180,p:4,c:38,fat:1,diet:'veg',cat:'regional'},
  {name:"Malabar parotta (1)",cal:250,p:5,c:36,fat:9,diet:'veg',cat:'regional'},
  {name:"Kothu parotta (1 plate)",cal:450,p:16,c:50,fat:20,diet:'nonveg',cat:'regional'},
  {name:"Avial (1 cup)",cal:180,p:4,c:14,fat:12,diet:'veg',cat:'regional'},
  {name:"Chettinad chicken (1 cup)",cal:300,p:26,c:8,fat:18,diet:'nonveg',cat:'regional'},
  {name:"Kerala fish curry (1 cup)",cal:240,p:22,c:7,fat:14,diet:'nonveg',cat:'regional'},
  {name:"Hyderabadi haleem (1 cup)",cal:330,p:20,c:24,fat:17,diet:'nonveg',cat:'regional'},
  {name:"Appam with stew (2)",cal:320,p:7,c:50,fat:10,diet:'veg',cat:'regional'},

  /* ---- Kashmiri ---- */
  {name:"Kashmiri dum aloo (1 cup)",cal:240,p:5,c:24,fat:14,diet:'veg',cat:'regional'},
  {name:"Mutton yakhni (1 cup)",cal:320,p:24,c:6,fat:23,diet:'nonveg',cat:'regional'},
  {name:"Kashmiri pulao (1 cup)",cal:280,p:5,c:46,fat:8,diet:'veg',cat:'regional'},
  {name:"Rogan josh (Kashmiri, 1 cup)",cal:380,p:25,c:10,fat:27,diet:'nonveg',cat:'regional'},

  /* ---- Street & Indo-Chinese ---- */
  {name:"Sev puri (1 plate)",cal:250,p:6,c:38,fat:9,diet:'veg',cat:'snacks'},
  {name:"Dahi puri (6)",cal:220,p:6,c:34,fat:7,diet:'veg',cat:'snacks'},
  {name:"Papdi chaat (1 plate)",cal:300,p:7,c:42,fat:12,diet:'veg',cat:'snacks'},
  {name:"Aloo chaat (1 plate)",cal:250,p:4,c:36,fat:10,diet:'veg',cat:'snacks'},
  {name:"Dabeli (1)",cal:280,p:6,c:42,fat:10,diet:'veg',cat:'snacks'},
  {name:"Veg frankie / roll (1)",cal:300,p:8,c:40,fat:12,diet:'veg',cat:'snacks'},
  {name:"Egg roll (1)",cal:330,p:12,c:38,fat:15,diet:'egg',cat:'snacks'},
  {name:"Chicken roll (1)",cal:380,p:18,c:40,fat:17,diet:'nonveg',cat:'snacks'},
  {name:"Veg Hakka noodles (1 plate)",cal:350,p:9,c:54,fat:11,diet:'veg',cat:'snacks'},
  {name:"Veg Manchurian (1 plate)",cal:320,p:8,c:40,fat:14,diet:'veg',cat:'snacks'},
  {name:"Gobi Manchurian (1 plate)",cal:300,p:7,c:38,fat:13,diet:'veg',cat:'snacks'},
  {name:"Chilli paneer (1 plate)",cal:380,p:18,c:24,fat:24,diet:'veg',cat:'snacks'},
  {name:"Chilli chicken (1 plate)",cal:380,p:26,c:22,fat:20,diet:'nonveg',cat:'snacks'},
  {name:"Schezwan fried rice (1 plate)",cal:340,p:8,c:54,fat:10,diet:'veg',cat:'snacks'},

  /* ---- Indian sweets (more) ---- */
  {name:"Soan papdi (2 pcs)",cal:180,p:2,c:26,fat:8,diet:'veg',cat:'sweets'},
  {name:"Kaju katli (3 pcs)",cal:170,p:4,c:20,fat:9,diet:'veg',cat:'sweets'},
  {name:"Mysore pak (1 pc)",cal:200,p:2,c:22,fat:12,diet:'veg',cat:'sweets'},
  {name:"Motichoor ladoo (1)",cal:170,p:2,c:24,fat:8,diet:'veg',cat:'sweets'},
  {name:"Kalakand (1 pc)",cal:180,p:5,c:22,fat:8,diet:'veg',cat:'sweets'},

  /* ---- Italian ---- */
  {name:"Margherita pizza (2 slices)",cal:380,p:16,c:48,fat:14,diet:'veg',cat:'world'},
  {name:"Spaghetti (1 plate)",cal:400,p:14,c:62,fat:11,diet:'veg',cat:'world'},
  {name:"Veg lasagna (1 piece)",cal:380,p:16,c:40,fat:18,diet:'veg',cat:'world'},
  {name:"Risotto (1 plate)",cal:420,p:10,c:58,fat:16,diet:'veg',cat:'world'},
  {name:"Garlic bread (2 pcs)",cal:200,p:5,c:26,fat:9,diet:'veg',cat:'world'},
  {name:"Penne arrabbiata (1 plate)",cal:380,p:12,c:62,fat:10,diet:'veg',cat:'world'},

  /* ---- Chinese / East Asian ---- */
  {name:"Veg dim sum / dumplings (4)",cal:180,p:5,c:30,fat:4,diet:'veg',cat:'world'},
  {name:"Kung pao chicken (1 plate)",cal:380,p:28,c:20,fat:22,diet:'nonveg',cat:'world'},
  {name:"Sweet & sour chicken (1 plate)",cal:400,p:24,c:42,fat:15,diet:'nonveg',cat:'world'},
  {name:"Sushi roll (6 pcs)",cal:250,p:9,c:38,fat:6,diet:'nonveg',cat:'world'},
  {name:"Veg sushi roll (6 pcs)",cal:200,p:5,c:40,fat:3,diet:'veg',cat:'world'},
  {name:"Chicken ramen (1 bowl)",cal:450,p:24,c:58,fat:14,diet:'nonveg',cat:'world'},
  {name:"Chicken katsu curry (1 plate)",cal:550,p:28,c:62,fat:22,diet:'nonveg',cat:'world'},
  {name:"Teriyaki chicken (1 plate)",cal:380,p:30,c:24,fat:16,diet:'nonveg',cat:'world'},
  {name:"Miso soup (1 bowl)",cal:80,p:6,c:8,fat:3,diet:'veg',cat:'world'},
  {name:"Edamame (1 cup)",cal:190,p:17,c:15,fat:8,diet:'veg',cat:'world'},
  {name:"Bibimbap (1 bowl)",cal:490,p:18,c:70,fat:14,diet:'veg',cat:'world'},
  {name:"Korean fried chicken (4 pcs)",cal:420,p:26,c:26,fat:24,diet:'nonveg',cat:'world'},

  /* ---- Thai ---- */
  {name:"Pad thai (1 plate)",cal:450,p:16,c:60,fat:16,diet:'nonveg',cat:'world'},
  {name:"Thai green curry (1 cup)",cal:300,p:18,c:14,fat:20,diet:'nonveg',cat:'world'},
  {name:"Tom yum soup (1 bowl)",cal:120,p:12,c:8,fat:5,diet:'nonveg',cat:'world'},

  /* ---- Mexican ---- */
  {name:"Chicken taco (1)",cal:170,p:12,c:14,fat:8,diet:'nonveg',cat:'world'},
  {name:"Veg taco (1)",cal:150,p:5,c:18,fat:6,diet:'veg',cat:'world'},
  {name:"Burrito (1)",cal:480,p:18,c:62,fat:18,diet:'veg',cat:'world'},
  {name:"Quesadilla (1)",cal:380,p:15,c:34,fat:20,diet:'veg',cat:'world'},
  {name:"Nachos with cheese (1 plate)",cal:450,p:11,c:46,fat:26,diet:'veg',cat:'world'},
  {name:"Guacamole (½ cup)",cal:180,p:2,c:10,fat:16,diet:'veg',cat:'world'},

  /* ---- Middle Eastern ---- */
  {name:"Hummus (½ cup)",cal:200,p:6,c:16,fat:13,diet:'veg',cat:'world'},
  {name:"Falafel (4)",cal:280,p:10,c:28,fat:14,diet:'veg',cat:'world'},
  {name:"Chicken shawarma (1)",cal:400,p:26,c:36,fat:18,diet:'nonveg',cat:'world'},
  {name:"Pita bread (1)",cal:165,p:6,c:33,fat:1,diet:'veg',cat:'world'},

  /* ---- Western / Continental ---- */
  {name:"Mac and cheese (1 bowl)",cal:420,p:15,c:48,fat:18,diet:'veg',cat:'world'},
  {name:"Pancakes (3)",cal:350,p:8,c:54,fat:11,diet:'egg',cat:'world'},
  {name:"Waffle (1)",cal:300,p:7,c:38,fat:13,diet:'egg',cat:'world'},
  {name:"French toast (2)",cal:300,p:10,c:34,fat:13,diet:'egg',cat:'world'},
  {name:"Club sandwich (1)",cal:450,p:22,c:42,fat:22,diet:'nonveg',cat:'world'},
  {name:"Hot dog (1)",cal:300,p:11,c:28,fat:16,diet:'nonveg',cat:'world'},
  {name:"Caesar salad (1 bowl)",cal:280,p:10,c:12,fat:22,diet:'veg',cat:'world'},
  {name:"Greek salad (1 bowl)",cal:230,p:7,c:12,fat:17,diet:'veg',cat:'world'},
  {name:"Croissant (1)",cal:230,p:5,c:26,fat:12,diet:'veg',cat:'world'},
  {name:"Bagel with cream cheese (1)",cal:380,p:12,c:56,fat:12,diet:'veg',cat:'world'},
];

const EXERCISES=[
  {name:"Gym workout",rate:7},{name:"Weight / strength training",rate:6},{name:"Bodybuilding (hypertrophy)",rate:6},
  {name:"CrossFit",rate:12},{name:"Calisthenics",rate:7},{name:"Push / Pull / Leg day",rate:7},
  {name:"Running",rate:11},{name:"Jogging",rate:9},{name:"Walking",rate:5},
  {name:"Treadmill",rate:9},{name:"Cycling",rate:8},{name:"Spinning / Cycle class",rate:11},
  {name:"HIIT",rate:13},{name:"Yoga",rate:4},{name:"Pilates",rate:5},
  {name:"Swimming",rate:10},{name:"Skipping / Jump rope",rate:12},{name:"Boxing",rate:12},
  {name:"Dancing / Zumba",rate:8},{name:"Stair climbing",rate:9},{name:"Elliptical",rate:9},
  {name:"Rowing",rate:10},{name:"Badminton",rate:7},{name:"Tennis",rate:8},
  {name:"Basketball",rate:8},{name:"Cricket / Football",rate:8},{name:"Hiking",rate:7},
];

const GOALS={
  lose:{t:'Lose fat',d:'Trim body fat, keep your strength'},
  maintain:{t:'Maintain',d:'Hold your weight, eat consistently'},
  gain:{t:'Build muscle',d:'Lean bulk with a calorie surplus'},
  recomp:{t:'Body recomposition',d:'Lose fat & build muscle at once'},
};
const ACTIVITY={
  sedentary:'Mostly sitting',
  light:'Light — 1–3 workouts/week',
  moderate:'Moderate — 3–5/week',
  active:'Very active — 6–7/week',
  athlete:'Athlete — 2x/day',
};

/* browse groups for the food library (each food has cat) */
const CATS={breakfast:'Breakfast',breads:'Breads',rice:'Rice',curries:'Dals & curries',meat:'Eggs & meat',dairy:'Dairy & protein',snacks:'Snacks',fruit:'Fruit & nuts',sweets:'Sweets',drinks:'Drinks',regional:'Regional',world:'World'};

/* meals, in the order of the day. `from` = hour the meal's window opens */
const MEALS=[
  {k:'breakfast',t:'Breakfast',from:4},
  {k:'lunch',t:'Lunch',from:11},
  {k:'snack',t:'Snacks',from:16},
  {k:'dinner',t:'Dinner',from:19},
];

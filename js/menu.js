/* The menu. To change a price or add an item, edit this file only.
   price: null shows "Price coming soon" and a WhatsApp button instead. */
const CATEGORIES = [
  { id:"cookies", name:"NYC-style cookies", note:"100 g each" },
  { id:"tins",    name:"Cookie tins",       note:"600 g" },
  { id:"nobake",  name:"No-bake cheesecakes", note:"700 g" },
  { id:"basque",  name:"Burnt Basque cheesecakes", note:"150 g or 900 g" },
  { id:"tubs",    name:"Cake tubs",         note:"350 g" },
  { id:"cakes",   name:"Special cakes",     note:"500 g each" },
  { id:"brownie", name:"Brownies",          note:"85 g" }
];

const one = (label, price) => [{ label, price }];

const PRODUCTS = [
  { id:"smores", cat:"cookies", name:"Hot Chocolate S'mores", flavour:"Chocolate and toasted marshmallow", sizes:one("100 g", null), img:"smores", pos:"50% 80%", melt:"#e9b568", isNew:true,
    story:"Our Christmas launch. A deep chocolate cookie studded with marshmallows, toasted until golden." },
  { id:"red-handed", cat:"cookies", dough:"#8e1f2f", fill:"#f6e8d2", name:"Caught Red Handed", flavour:"Red velvet and cream cheese core", sizes:one("100 g",152), img:"redvelvet", pos:"50% 40%", melt:"#8e1f2f",
    story:"Deep red velvet that breaks open to a cool, tangy cream cheese centre." },
  { id:"biscoff", cat:"cookies", dough:"#d29a55", fill:"#a9561f", name:"Biscoff-a-lot", flavour:"Banoffee and Biscoff", sizes:one("100 g",156), img:"biscoff", pos:"20% 60%", melt:"#b4662f",
    story:"Banoffee cookie, a lot of Biscoff. The name is not exaggerating." },
  { id:"sticky", cat:"cookies", dough:"#bd8650", fill:"#5f2f16", name:"Sticky Situation", flavour:"Coffee, toffee and pecan", sizes:one("100 g",163), img:"sticky", pos:"45% 55%", melt:"#6d3b1f",
    story:"Coffee for the kick, toffee for the pull, pecans for the crunch." },
  { id:"pistachio", cat:"cookies", dough:"#4b2c20", fill:"#b7c64a", name:"Pistachi-Oh Yes!", flavour:"Double chocolate and pistachio", sizes:one("100 g",174), img:"pistachio", pos:"30% 65%", melt:"#8a9a45",
    story:"Double chocolate under ribbons of pistachio." },
  { id:"nutella", cat:"cookies", dough:"#c78d4c", fill:"#4a2414", name:"Nuts About You", flavour:"Brown butter and Nutella", sizes:one("100 g",144), img:"nutella", pos:"45% 65%", melt:"#5a3322",
    story:"Nutty brown butter dough around a generous heart of Nutella." },

  { id:"tin-biscoff", cat:"tins", name:"Biscoff-a Whole Lot", flavour:"Brown butter Biscoff", sizes:one("600 g",904) },
  { id:"tin-nutella", cat:"tins", name:"Nutty by Nature", flavour:"Hazelnut Nutella", sizes:one("600 g",910) },
  { id:"tin-pistachio", cat:"tins", name:"Green with Envy", flavour:"Double chocolate, pistachio filled", sizes:one("600 g",962) },

  { id:"cc-biscoff", cat:"nobake", name:"Biscoff-Limits", flavour:"Lotus Biscoff cheesecake", sizes:one("700 g",1335), img:"cc-biscoff" },
  { id:"cc-oreo", cat:"nobake", name:"Ore-over the Moon", flavour:"Nutella Oreo cheesecake", sizes:one("700 g",1280), img:"cc-oreo" },

  { id:"basque-classic", cat:"basque", name:"Burnt to Perfection", flavour:"Classic Burnt Basque", sizes:[{label:"150 g",price:252},{label:"900 g",price:1520}] },
  { id:"basque-pistachio", cat:"basque", name:"Basque-ing in Pistachio", flavour:"Pistachio Burnt Basque", sizes:[{label:"150 g",price:292},{label:"900 g",price:1774}], img:"basque-pistachio" },

  { id:"depresso", cat:"tubs", name:"Depresso Fix", flavour:"Coffee caramel", sizes:one("350 g",544) },
  { id:"tiramisu", cat:"tubs", name:"Tira-Miss-You", flavour:"Classic tiramisu", sizes:one("350 g",612), img:"tiramisu" },

  { id:"banana", cat:"cakes", name:"Going Bananas", flavour:"Banana walnut crumble", sizes:one("500 g",557), img:"banana" },
  { id:"citrus", cat:"cakes", name:"Citrus & Sin", flavour:"Orange chocolate", sizes:one("500 g",662) },
  { id:"berry", cat:"cakes", name:"Berry Dramatic", flavour:"Lemon blueberry", sizes:one("500 g",710), img:"blueberry" },

  { id:"brownie", cat:"brownie", name:"Dark Matter", flavour:"Crinkle top brownie", sizes:one("85 g",147) }
];

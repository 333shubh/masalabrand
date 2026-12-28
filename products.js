// MOCK DATA: prices, sizes and ingredients are samples until you set the real ones. Names and sentences are in lang.js.
// sky = colour behind the pack, pow = its powder, ink = text colour on that powder, inside = ingredient codes from lang.js
const SIZES={masala:[["100 g",1],["250 g",2.2]],achar:[["500 g",1],["1 kg",1.85]]};
const PRODUCTS=[
{id:"mirch",type:"masala",price:99,sky:"#f0c469",sun:"#f8e2ae",pow:"#8e2413",ink:"#fff1d6",inside:"chilli"},
{id:"haldi",type:"masala",price:89,sky:"#b9bd86",sun:"#f3e3b0",pow:"#d29a35",ink:"#2a1613",inside:"haldi"},
{id:"dhaniya",type:"masala",price:89,sky:"#ee9f86",sun:"#f8dda6",pow:"#a9995d",ink:"#2a1613",inside:"dhaniya"},
{id:"garam",type:"masala",price:149,sky:"#c79aa0",sun:"#f3d3a4",pow:"#573723",ink:"#fff1d6",inside:"dalchini laung badi kali jeera tej jaiphal"},
{id:"achar",type:"achar",price:299,sky:"#a9bd9f",sun:"#f5dfa3",pow:"#9c3b16",ink:"#fff1d6",inside:"aam tel rai saunf methi chilli haldi namak"},
{id:"chai",type:"masala",price:149,sky:"#93b3ab",sun:"#f5d9a6",pow:"#7a5230",ink:"#fff1d6",inside:"sonth elaichi dalchini laung kali"},
{id:"chaat",type:"masala",price:99,sky:"#e2a196",sun:"#f8dfb0",pow:"#6b4230",ink:"#fff1d6",inside:"amchur kala jeera kali pudina hing"},
{id:"jeera",type:"masala",price:119,sky:"#ecc27c",sun:"#f9e6b8",pow:"#75522f",ink:"#fff1d6",inside:"jeera"},
{id:"chole",type:"masala",price:119,sky:"#efb084",sun:"#f9deac",pow:"#83401f",ink:"#fff1d6",inside:"dhaniya anar jeera badi chilli tej"},
{id:"sabji",type:"masala",price:109,sky:"#b9c08c",sun:"#f3e0a8",pow:"#a5692b",ink:"#2a1613",inside:"dhaniya jeera haldi chilli saunf amchur hing"},
{id:"mix",type:"masala",price:109,sky:"#9db7bb",sun:"#f4dcab",pow:"#9c4419",ink:"#fff1d6",inside:"dhaniya chilli haldi jeera laung tej"},
{id:"amchur",type:"masala",price:109,sky:"#b4bf95",sun:"#f6e4b0",pow:"#c9ab7e",ink:"#2a1613",inside:"amchur"}];

/* ---- Business details. Fill these in before launch: they appear in the footer, on every product page and in the policies. ---- */
const COMPANY={name:"[Registered business name]",address:"[Full registered address, city, state, PIN]",phone:"[Customer care number]",email:"hello@satturam.example",hours:"10 am to 6 pm, Monday to Saturday",fssai:"[14-digit FSSAI licence number]",gstin:"[GSTIN]",officer:"[Grievance officer’s name]",officerRole:"Grievance Officer",officerPhone:"[Grievance officer’s number]",officerEmail:"grievance@satturam.example",payments:"[Payment methods, for example UPI, cards, cash on delivery]",darkPattern:"[Link to your yearly dark-patterns self-audit certificate]",city:"[City]",updated:"[Date of last update]"};

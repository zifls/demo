import React, {useState,useRef,useEffect} from 'react'
import io, { connect } from "socket.io-client";
import axios from 'axios';


import Ward  from './ward.js';
import loading from './assets/loading.svg';
import './App.css';
import Codegen from './Codegen.js';
import note from './assets/note.svg';


const socket = io("https://zsocket.glitch.me/",
  { headers: {  "user-agent": "Custom Ws Client" }}
   )

export default function Vaccineprocurement(i) {
   


const [Province, sProvince] = useState("")
const [District, sDistrict] = useState("")
const [Cons, sCons] = useState("")
const [w, setw] = useState("")
function clk(i) {  i() }
const [Coordinate, setCoordinate] = useState("")
const clear_w = useRef("")

function clear_ward() { clear_w.current.click();sProvince("");sDistrict("");sCons("");setw("") }
    
const [screen, setscreen] = useState(1)
const [scr, setscr] = useState(1)



const [nof, setnof] = useState("")
const [Fisheryname, setFisheryname] = useState("")
const [Zone, setZone] = useState("")
const [Village, setVillage] = useState("")
const [Trader, setTrader] = useState("")

const [Eggs, setEggs] = useState("")
const [Broiler, setBroiler] =useState("")
const [Chickens, setChickens] = useState("")
const [Dressed, setDressed] = useState("")
const [Culled,setCulled] = useState("")
const [ChickBroiler, setChickBroiler] = useState("")
const [ChickLayer, setChickLayer] = useState("")
const [Others,setOthers] = useState ("")
const [BeefMixed, setBeefMixed] = useState("")
const [BeedOffals, setBeefOffals] =useState("")
const [Pork,setPork] = useState("")
const [BeefSteak, setBeefSteak] =useState ("")
const [BeefHooves, setBeefHooves] = useState("")
const [LiveGoat, setLiveGoat] = useState("")
const [LivePig,setLivePig  ] = useState ("")
const [Cattle,setCattle] =useState ("")
const [Oxen, setOxen] = useState("")
const [Bull, setBull] = useState ("")
const [cow,setcow] =useState ("")
const [Steer,setSteer] = useState ("")
const [Others1,setOthers1] = useState ("")
const [UHT,setUHT] = useState ("")
const [Sour,setSour] = useState ("")
const [Others2,setOthers2] = useState ("")
const [Fresh,setFresh] = useState ("")
const [Dry,setDry] = useState ("")
const [Horse,setHorse] = useState ("")
const [Buka,setBuka] = useState ("")
const [Freshkapenta,setFreshkapenta] = useState ("")
const [Others3,setOthers3] = useState ("")
const [fingerling,setfingerling] = useState ("")
const [Starter,setStarter] = useState ("")
const [Grower,setGrower] = useState ("")
const [Finisher,setFinisher] = useState ("")
const [Others4,setOthers4] = useState ("")
const [Layer,setLayer] = useState ("")
const [Layer1,setLayer1] = useState ("")
const [Layer2,setLayer2] = useState ("")
const [PigFeed,setPigFeed] = useState ("")
const [PigFeed1,setPigFeed1] = useState ("")
const [PigFeed2,setPigFeed2] = useState ("")
const [PigFeed3,setPigFeed3] = useState ("")
const [DistrictAverage, setDistrictAverage] = useState ("")
const [DistrictAverage1, setDistrictAverage1] = useState ("")
const [DistrictAverage2, setDistrictAverage2] = useState ("")
const [DistrictAverage3, setDistrictAverage3] = useState ("")
const [DistrictAverage4, setDistrictAverage4] = useState ("")



function tni(i) { if(i===JSON.stringify("NaN")){return(0)}else{return(i)} }

const [pr0, setpr0 ] = useState(0)
const [pr1, setpr1 ] = useState(0)
const [pr2, setpr2 ] = useState(0)
const [pr3, setpr3 ] = useState(0)
const [pr4, setpr4 ] = useState(0)
const [pr5, setpr5 ] = useState(0)
const [pr6, setpr6 ] = useState(0)
const [pr7, setpr7 ] = useState(0)
const [pr8, setpr8 ] = useState(0)
const [pr9, setpr9 ] = useState(0)
const [pr10, setpr10] = useState(0)
const [pr11, setpr11] = useState(0)
const [pr12, setpr12] = useState(0)
const [pr13, setpr13] = useState(0)
const [pr14, setpr14] = useState(0)
const [pr15, setpr15] = useState(0)
const [pr16, setpr16] = useState(0)
const [pr17, setpr17] = useState(0)
const [pr18, setpr18] = useState(0)
const [pr19, setpr19] = useState(0)
const [pr20, setpr20] = useState(0)
const [pr21, setpr21] = useState(0)
const [pr22, setpr22] = useState(0)
const [pr23, setpr23] = useState(0)
const [pr24, setpr24] = useState(0)
const [pr25, setpr25] = useState(0)
const [pr26, setpr26] = useState(0)
const [pr27, setpr27] = useState(0)
const [pr28, setpr28] = useState(0)
const [pr29, setpr29] = useState(0)
const [pr30, setpr30] = useState(0)
const [pr31, setpr31] = useState(0)
const [pr32, setpr32] = useState(0)
const [pr33, setpr33] = useState(0)
const [pr34, setpr34] = useState(0)
const [pr35, setpr35] = useState(0)
const [pr36, setpr36] = useState(0)
const [pr37, setpr37] = useState(0)
const [pr38, setpr38] = useState(0)
const [pr39, setpr39] = useState(0)
const [pr40, setpr40] = useState(0)
const [pr41, setpr41] = useState(0)
const [pr42, setpr42] = useState(0)
const [pr43, setpr43] = useState(0)
const [pr44, setpr44] = useState(0)
const [pr45, setpr45] = useState(0)
const [pr46, setpr46] = useState(0)
const [pr47, setpr47] = useState(0)
const [pr48, setpr48] = useState(0)
const [pr49, setpr49] = useState(0)
const [pr50, setpr50] = useState(0)
const [pr51, setpr51] = useState(0)
const [pr52, setpr52] = useState(0)
const [pr53, setpr53] = useState(0)
const [pr54, setpr54] = useState(0)
const [pr55, setpr55] = useState(0)
const [pr56, setpr56] = useState(0)
const [pr57, setpr57] = useState(0)
const [pr58, setpr58] = useState(0)
const [pr59, setpr59] = useState(0)
const [pr60, setpr60] = useState(0)
const [pr61, setpr61] = useState(0)
const [pr62, setpr62] = useState(0)
const [pr63, setpr63] = useState(0)
const [pr64, setpr64] = useState(0)
const [pr65, setpr65] = useState(0)
const [pr66, setpr66] = useState(0)
const [pr67, setpr67] = useState(0)
const [pr68, setpr68] = useState(0)
const [pr69, setpr69] = useState(0)


const [pr70, setpr70] = useState(0)
const [pr71, setpr71] = useState(0)
const [pr72, setpr72] = useState(0)
const [pr73, setpr73] = useState(0)
const [pr74, setpr74] = useState(0)
const [pr75, setpr75] = useState(0)
const [pr76, setpr76] = useState(0)
const [pr77, setpr77] = useState(0)
const [pr78, setpr78] = useState(0)
const [pr79, setpr79] = useState(0)
const [pr80, setpr80] = useState(0)
const [pr81, setpr81] = useState(0)
const [pr82, setpr82] = useState(0)
const [pr83, setpr83] = useState(0)
const [pr84, setpr84] = useState(0)
const [pr85, setpr85] = useState(0)
const [pr86, setpr86] = useState(0)
const [pr87, setpr87] = useState(0)
const [pr88, setpr88] = useState(0)
const [pr89, setpr89] = useState(0)
const [pr90, setpr90] = useState(0)
const [pr91, setpr91] = useState(0)
const [pr92, setpr92] = useState(0)
const [pr93, setpr93] = useState(0)
const [pr94, setpr94] = useState(0)
const [pr95, setpr95] = useState(0)
const [pr96, setpr96] = useState(0)
const [pr97, setpr97] = useState(0)
const [pr98, setpr98] = useState(0)
const [pr99, setpr99] = useState(0)
const [pr100, setpr100] = useState(0)
const [pr101, setpr101] = useState(0)
const [pr102, setpr102] = useState(0)
const [pr103, setpr103] = useState(0)
const [pr104, setpr104] = useState(0)
const [pr105, setpr105] = useState(0)
const [pr106, setpr106] = useState(0)
const [pr107, setpr107] = useState(0)
const [pr108, setpr108] = useState(0)
const [pr109, setpr109] = useState(0)
const [pr110, setpr110] = useState(0)
const [pr111, setpr111] = useState(0)
const [pr112, setpr112] = useState(0)
const [pr113, setpr113] = useState(0)
const [pr114, setpr114] = useState(0)
const [pr115, setpr115] = useState(0)
const [pr116, setpr116] = useState(0)
const [pr117, setpr117] = useState(0)
const [pr118, setpr118] = useState(0)
const [pr119, setpr119] = useState(0)
const [pr120, setpr120] = useState(0)
const [pr121, setpr121] = useState(0)
const [pr122, setpr122] = useState(0)
const [pr123, setpr123] = useState(0)
const [pr124, setpr124] = useState(0)
const [pr125, setpr125] = useState(0)
const [pr126, setpr126] = useState(0)
const [pr127, setpr127] = useState(0)
const [pr128, setpr128] = useState(0)
const [pr129, setpr129] = useState(0)
const [pr130, setpr130] = useState(0)
const [pr131, setpr131] = useState(0)
const [pr132, setpr132] = useState(0)
const [pr133, setpr133] = useState(0)
const [pr134, setpr134] = useState(0)
const [pr135, setpr135] = useState(0)
const [pr136, setpr136] = useState(0)
const [pr137, setpr137] = useState(0)
const [pr138, setpr138] = useState(0)
const [pr139, setpr139] = useState(0)
const [pr140, setpr140] = useState(0)
const [pr141, setpr141] = useState(0)




function findav(c,a,b) {
  if(c===0||a===0||b===0){ }else{
    return( ((parseFloat(a)+parseFloat(b)+parseFloat(c))/3).toFixed(2) )
  }
}
function av(c,a,b) {
  if(c===0||a===0||b===0){ return(0) }else{
    return( ((parseFloat(a)+parseFloat(b)+parseFloat(c))/3).toFixed(2) )
  }
}



 const p21 = av(pr1,pr2,pr3) 
 const p22 = av(pr4,pr5,pr6) 
 const p23 = av(pr7,pr8,pr9) 
 const p24 = av(pr10,pr11,pr12) 
 const p25 = av(pr13,pr14,pr15) 
 const p26 = av(pr16,pr17,pr18) 
 const p27 = av(pr19,pr20,pr21) 
 const p29 = av(pr22,pr23,pr24) 
 const p31 = av(pr25,pr26,pr27) 
 const p32 = av(pr28,pr29,pr30) 
 const p33 = av(pr31,pr32,pr33) 
 const p34 = av(pr34,pr35,pr36) 
 const p35 = av(pr37,pr38,pr39) 
 const p36 = av(pr40,pr41,pr42) 
 const p37 = av(pr43,pr44,pr45) 
 const p38 = av(pr46,pr47,pr48) 
 const p38a = av(pr49,pr50,pr51) 
 const p38b = av(pr52,pr53,pr54) 
 const p3c = av(pr55,pr56,pr57) 
 const p38d = av(pr58,pr59,pr60) 
 const p39 = av(pr61,pr62,pr63) 
 const p12 = av(pr64,pr65,pr66)
 const p13 = av(pr67,pr68,pr69)
 const p19 = av(pr70,pr71,pr72)
 const p41 = av(pr73,pr74,pr75)
 const p42 = av(pr76,pr77,pr78)
 const p43 = av(pr79,pr80,pr81)
 const p44 = av(pr82,pr83,pr84)
 const p45 = av(pr85,pr86,pr87)
 const p49 = av(pr88,pr89,pr90)
 const p51 = av(pr91,pr92,pr93)
 const p61 = av(pr94,pr95,pr96)
 const p62 = av(pr97,pr98,pr99)
 const p63 = av(pr100,pr101,pr102)
 const p69 = av(pr103,pr104,pr105)
 const p71 = av(pr106,pr107,pr108)
 const p72 = av(pr109,pr110,pr111)
 const p73 = av(pr112,pr113,pr114)
 const p81 = av(pr115,pr116,pr117)
 const p82 = av(pr118,pr119,pr120)
 const p83 = av(pr121,pr122,pr123)
 const p84 = av(pr124,pr125,pr126)
 const p91 = av(pr127,pr128,pr129)	
 const p92 = av(pr130,pr131,pr132)
 const p93 = av(pr133,pr134,pr135)
 const p94 = av(pr136,pr137,pr138)


  const r_nof = useRef("")
  const r_Fisheryname = useRef("")
  const r_Zone = useRef("")
  const r_Village = useRef("")
  const r_Trader = useRef("")


const r_pr1 = useRef("")
const r_pr2 = useRef("")
const r_pr3 = useRef("")
const r_pr4 = useRef("")
const r_pr5 = useRef("")
const r_pr6 = useRef("")
const r_pr7 = useRef("")
const r_pr8 = useRef("")
const r_pr9 = useRef("")
const r_pr10 = useRef("")
const r_pr11 = useRef("")
const r_pr12 = useRef("")
const r_pr13 = useRef("")
const r_pr14 = useRef("")
const r_pr15 = useRef("")
const r_pr16 = useRef("")
const r_pr17 = useRef("")
const r_pr18 = useRef("")
const r_pr19 = useRef("")
const r_pr20 = useRef("")
const r_pr21 = useRef("")
const r_pr22 = useRef("")
const r_pr23 = useRef("")
const r_pr24 = useRef("")
const r_pr25 = useRef("")
const r_pr26 = useRef("")
const r_pr27 = useRef("")
const r_pr28 = useRef("")
const r_pr29 = useRef("")
const r_pr30 = useRef("")
const r_pr31 = useRef("")
const r_pr32 = useRef("")
const r_pr33 = useRef("")
const r_pr34 = useRef("")
const r_pr35 = useRef("")
const r_pr36 = useRef("")
const r_pr37 = useRef("")
const r_pr38 = useRef("")
const r_pr39 = useRef("")
const r_pr40 = useRef("")
const r_pr41 = useRef("")
const r_pr42 = useRef("")
const r_pr43 = useRef("")
const r_pr44 = useRef("")
const r_pr45 = useRef("")
const r_pr46 = useRef("")
const r_pr47 = useRef("")
const r_pr48 = useRef("")
const r_pr49 = useRef("")
const r_pr50 = useRef("")
const r_pr51 = useRef("")
const r_pr52 = useRef("")
const r_pr53 = useRef("")
const r_pr54 = useRef("")
const r_pr55 = useRef("")
const r_pr56 = useRef("")
const r_pr57 = useRef("")
const r_pr58 = useRef("")
const r_pr59 = useRef("")
const r_pr60 = useRef("")
const r_pr61 = useRef("")
const r_pr62 = useRef("")
const r_pr63 = useRef("")
const r_pr64 = useRef("")
const r_pr65 = useRef("")
const r_pr66 = useRef("")
const r_pr67 = useRef("")
const r_pr68 = useRef("")
const r_pr69 = useRef("")

const r_pr70 = useRef()
const r_pr71 = useRef()
const r_pr72 = useRef()
const r_pr73 = useRef()
const r_pr74 = useRef()
const r_pr75 = useRef()
const r_pr76 = useRef()
const r_pr77 = useRef()
const r_pr78 = useRef()
const r_pr79 = useRef()
const r_pr80 = useRef()
const r_pr81 = useRef()
const r_pr82 = useRef()
const r_pr83 = useRef()
const r_pr84 = useRef()
const r_pr85 = useRef()
const r_pr86 = useRef()
const r_pr87 = useRef()
const r_pr88 = useRef()
const r_pr89 = useRef()
const r_pr90 = useRef()
const r_pr91 = useRef()
const r_pr92 = useRef()
const r_pr93 = useRef()
const r_pr94 = useRef()
const r_pr95 = useRef()
const r_pr96 = useRef()
const r_pr97 = useRef()
const r_pr98 = useRef()
const r_pr99 = useRef()
const r_pr100 = useRef()
const r_pr101 = useRef()
const r_pr102 = useRef()
const r_pr103 = useRef()
const r_pr104 = useRef()
const r_pr105 = useRef()
const r_pr106 = useRef()
const r_pr107 = useRef()
const r_pr108 = useRef()
const r_pr109 = useRef()
const r_pr110 = useRef()
const r_pr111 = useRef()
const r_pr112 = useRef()
const r_pr113 = useRef()
const r_pr114 = useRef()
const r_pr115 = useRef()
const r_pr116 = useRef()
const r_pr117 = useRef()
const r_pr118 = useRef()
const r_pr119 = useRef()
const r_pr120 = useRef()
const r_pr121 = useRef()
const r_pr122 = useRef()
const r_pr123 = useRef()
const r_pr124 = useRef()
const r_pr125 = useRef()
const r_pr126 = useRef()
const r_pr127 = useRef()
const r_pr128 = useRef()
const r_pr129 = useRef()
const r_pr130 = useRef()
const r_pr131 = useRef()
const r_pr132 = useRef()
const r_pr133 = useRef()
const r_pr134 = useRef()
const r_pr135 = useRef()
const r_pr136 = useRef()
const r_pr137 = useRef()
const r_pr138 = useRef()

  const r_Eggs = useRef("")
  const r_Broiler = useState("")
  const r_Chickens = useRef("")
  const r_Dressed = useRef("")
  const r_Culled = useRef("")
  const r_ChickBroiler = useRef("")
  const r_ChickLayer = useRef("")
  const r_Others = useRef("")
  const r_BeefMixed = useRef("")
  const r_BeefOffals= useRef("")
  const r_Pork= useRef("")
  const r_BeefSteak= useRef("")
  const r_BeefHooves= useRef("")
  const r_LiveGoat= useRef("")
  const r_LivePig= useRef("")
  const r_Cattle= useRef("")
  const r_Oxen= useRef("")
  const r_Bull= useRef("")
  const r_cow= useRef("")
  const r_Steer= useRef("")
  const r_Others1= useRef("")
  const r_UHT= useRef("")
  const r_Sour= useRef("")
  const r_Others2= useRef("")
  const r_Fresh= useRef("")
  const r_Dry= useRef("")
  const r_Horse= useRef("")
  const r_Buka= useRef("")
  const r_Freshkapenta= useRef("")
  const r_Others3= useRef("")
  const r_fingerling= useRef("")
  const r_Starter= useRef("")
  const r_Grower= useRef("")
  const r_Finisher= useRef("")
  const r_Others4= useRef("")
  const r_Layer = useRef("")
  const r_Layer1 = useRef("")
  const r_Layer2 = useRef("")
  const r_PigFeed = useRef("")
  const r_PigFeed1 = useRef("")
  const r_PigFeed2 = useRef("")
  const r_PigFeed3 = useRef("")
  const r_DistrictAverage = useRef ("")
  const r_DistrictAverage1 = useRef ("")
  const r_DistrictAverage2 = useRef ("")
  const r_DistrictAverage3 = useRef ("")
  const r_DistrictAverage4 = useRef ("")
    


    

function cmb() { 
    r_Eggs.current.value = ""
    r_Broiler.current.value = ""
    r_Chickens.current.value = ""
    r_Dressed.current.value = ""
    r_Culled.current.value = ""
    r_ChickBroiler.current.value = ""
    r_ChickLayer.current.value = ""
    r_Others.current.value = ""
    r_BeefMixed.current.value = ""
    r_BeefOffals.current.value = ""
    r_Pork.current.value = ""
    r_BeefSteak.current.value = ""
    r_BeefHooves.current.value = ""
    r_LiveGoat.current.value = ""
    r_LivePig.current.value = ""
    r_Cattle.current.value = ""
    r_Oxen.current.value = ""
    r_Bull.current.value = ""
    r_cow.current.value = ""
    r_Steer.current.value = ""
    r_Others1.current.value = ""
    r_UHT.current.value = ""
    r_Sour.current.value = ""
    r_Others2.current.value = ""
    r_Fresh.current.value = ""
    r_Dry.current.value = ""
    r_Horse.current.value = ""
    r_Buka.current.value = ""
    r_Freshkapenta.current.value = ""
    r_Others3.current.value = ""
    r_fingerling.current.value = ""
    r_Starter.current.value = ""
    r_Grower.current.value = ""
    r_Finisher.current.value = ""
    r_Others4.current.value = ""
    r_Layer.current.value = ""
    r_Layer1.current.value = ""
    r_Layer2.current.value = ""
    r_PigFeed.current.value = ""
    r_PigFeed1.current.value = ""
    r_PigFeed2.current.value = ""
    r_PigFeed3.current.value = ""
    r_DistrictAverage.current.value = ""
    r_DistrictAverage1.current.value = ""
    r_DistrictAverage2.current.value = ""
    r_DistrictAverage3.current.value = ""
 }


function clearform(){
    r_nof.current.value = ""
    r_Fisheryname.current.value = ""
    r_Zone.current.value = ""
    r_Village.current.value = ""
    r_Trader.current.value = ""
    r_pr1.current.value = ""
    r_pr2.current.value = ""
    r_pr3.current.value = ""
    r_pr4.current.value = ""
    r_pr5.current.value = ""
    r_pr6.current.value = ""
    r_pr7.current.value = ""
    r_pr8.current.value = ""
    r_pr9.current.value = ""
    r_pr10.current.value = ""
    r_pr11.current.value = ""
    r_pr12.current.value = ""
    r_pr13.current.value = ""
    r_pr14.current.value = ""
    r_pr15.current.value = ""
    r_pr16.current.value = ""
    r_pr17.current.value = ""
    r_pr18.current.value = ""
    r_pr19.current.value = ""
    r_pr20.current.value = ""
    r_pr21.current.value = ""
    r_pr22.current.value = ""
    r_pr23.current.value = ""
    r_pr24.current.value = ""
    r_pr25.current.value = ""
    r_pr26.current.value = ""
    r_pr27.current.value = ""
    r_pr28.current.value = ""
    r_pr29.current.value = ""
    r_pr30.current.value = ""
    r_pr31.current.value = ""
    r_pr32.current.value = ""
    r_pr33.current.value = ""
    r_pr34.current.value = ""
    r_pr35.current.value = ""
    r_pr36.current.value = ""
    r_pr37.current.value = ""
    r_pr38.current.value = ""
    r_pr39.current.value = ""
    r_pr40.current.value = ""
    r_pr41.current.value = ""
    r_pr42.current.value = ""
    r_pr43.current.value = ""
    r_pr44.current.value = ""
    r_pr45.current.value = ""
    r_pr46.current.value = ""
    r_pr47.current.value = ""
    r_pr48.current.value = ""
    r_pr49.current.value = ""
    r_pr50.current.value = ""
    r_pr51.current.value = ""
    r_pr52.current.value = ""
    r_pr53.current.value = ""
    r_pr54.current.value = ""
    r_pr55.current.value = ""
    r_pr56.current.value = ""
    r_pr57.current.value = ""
    r_pr58.current.value = ""
    r_pr59.current.value = ""
    r_pr60.current.value = ""
    r_pr61.current.value = ""
    r_pr62.current.value = ""
    r_pr63.current.value = ""
    r_pr64.current.value = ""
    r_pr65.current.value = ""
    r_pr66.current.value = ""
    r_pr67.current.value = ""
    r_pr68.current.value = ""
    r_pr69.current.value = ""

   r_pr70.current.value = ""
   r_pr71.current.value = ""
   r_pr72.current.value = ""
   r_pr73.current.value = ""
   r_pr74.current.value = ""
   r_pr75.current.value = ""
   r_pr76.current.value = ""
   r_pr77.current.value = ""
   r_pr78.current.value = ""
   r_pr79.current.value = ""
   r_pr80.current.value = ""
   r_pr81.current.value = ""
   r_pr82.current.value = ""
   r_pr83.current.value = ""
   r_pr84.current.value = ""
   r_pr85.current.value = ""
   r_pr86.current.value = ""
   r_pr87.current.value = ""
   r_pr88.current.value = ""
   r_pr89.current.value = ""
   r_pr90.current.value = ""
   r_pr91.current.value = ""
   r_pr92.current.value = ""
   r_pr93.current.value = ""
   r_pr94.current.value = ""
   r_pr95.current.value = ""
   r_pr96.current.value = ""
   r_pr97.current.value = ""
   r_pr98.current.value = ""
   r_pr99.current.value = ""
   r_pr100.current.value = ""
   r_pr101.current.value = ""
   r_pr102.current.value = ""
   r_pr103.current.value = ""
   r_pr104.current.value = ""
   r_pr105.current.value = ""
   r_pr106.current.value = ""
   r_pr107.current.value = ""
   r_pr108.current.value = ""
   r_pr109.current.value = ""
   r_pr110.current.value = ""
   r_pr111.current.value = ""
   r_pr112.current.value = ""
   r_pr113.current.value = ""
   r_pr114.current.value = ""
   r_pr115.current.value = ""
   r_pr116.current.value = ""
   r_pr117.current.value = ""
   r_pr118.current.value = ""
   r_pr119.current.value = ""
   r_pr120.current.value = ""
   r_pr121.current.value = ""
   r_pr122.current.value = ""
   r_pr123.current.value = ""
   r_pr124.current.value = ""
   r_pr125.current.value = ""
   r_pr126.current.value = ""
   r_pr127.current.value = ""
   r_pr128.current.value = ""
   r_pr129.current.value = ""
   r_pr130.current.value = ""
   r_pr131.current.value = ""
   r_pr132.current.value = ""
   r_pr133.current.value = ""
   r_pr134.current.value = ""
   r_pr135.current.value = ""
   r_pr136.current.value = ""
   r_pr137.current.value = ""
   r_pr138.current.value = ""
}





 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }



const senditem = {
  "Provienceapproval":"",
  "distapproval":"",
  "constapproival":"",
  "wardapproival":"",
  "p_Admin":"",
  "D_Admin":"",
  "C_Admin":"",
  "W_Admin":"",
  "editable":"y",
    email:i.u_email,
    Province:Province,
    District:District,
    Cons:Cons,
    w:w,
    Coordinate:i.Coordinate,
    nof:nof,
    Fisheryname:Fisheryname,
    Zone:Zone,
    Village:Village,
    Trader:Trader,
    p21:p21,
    p22:p22,
    p23:p23,
    p24:p24,
    p25:p25,
    p26:p26,
    p27:p27,
    p29:p29,
    p31:p31,
    p32:p32,
    p33:p33,
    p34:p34,
    p35:p35,
    p36:p36,
    p37:p37,
    p38:p38,
    p38a:p38a,
    p38b:p38b,
    p3c:p3c,
    p38d:p38d,
    p39:p39,
    p12:p12,
    p13:p13,
    p19:p19,
    p41:p41,
    p42:p42,
    p43:p43,
    p44:p44,
    p45:p45,
    p49:p49,
    p51:p51,
    p61:p61,
    p62:p62,
    p63:p63,
    p69:p69,
    p71:p71,
    p72:p72,
    p73:p73,
    p81:p81,
    p82:p82,
    p83:p83,
    p84:p84,
    p91:p91,
    p92:p92,
    p93:p93,
    p94:p94,
    id:Codegen()
}


  function ifnot() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(w ===""){i._msg("please select ward")}else

    if(nof===""){i._msg("Please enter missing field")}else
    if(Fisheryname===""){i._msg("Please enter missing field")}else
    if(Zone===""){i._msg("Please enter missing field")}else
    if(Village===""){i._msg("Please enter missing field")}else
    if(i.Coordinate ==="None"){i._msg(" Generate Your Coordinates ")}else{send()}
  }



function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/retailmarketdata/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 





{/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"Retail market data",
  coment:comnote,
  id:Codegen(),

}

function comm() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/coment/add/",sendcmt)
  .then(function (res){ i.setpopi(0);setcomnote("");r_comt.current.value="";ifin() })
  .catch(function (error) {  });
 } 

 
 function skipchild(e) {
  if(e.nativeEvent) {
    e.nativeEvent.preventDefault();
    e.nativeEvent.stopPropagation();
  }else
  e.preventDefault();
  e.stopPropagation();
}


 function ifmm() { if(comtrans==="mini"){setcomtrans("maxi")}else{setcomtrans("mini")} }
 function ifout() { setcomtrans("maxi") }
 function ifin() { setcomtrans("mini") }

 
{/*-------------------------------------------------------------------------------------------------------------------*/}
  return (     
    
    <div >
    {/*-------------------------------------------------------------------------------------------------------------------*/}
          <div id={comtrans} onClick={e=> ifout()} >
            <div id="" ></div>
          <div id="form_input_div2" > <textarea ref={r_comt} onChange={e=> setcomnote(e.currentTarget.value) } id="form_input2" type='text' placeholder="Comment" />  </div>
            <div id="comment" onClick={e=> comm() } >Send</div>
            <div id="closebtt" onClick={e=> {skipchild(e);ifin()} } >+</div>
          </div>
    
            <div id="iconpop" onClick={e=> ifmm()}  ><img id="img" alt="img" src={note} /></div>
    
    {/*-------------------------------------------------------------------------------------------------------------------*/}

      <div style={_lscr(1)} >
  <div id="Overcover_centralizer2" style={_flashload(1)} >
    <div id="processing" >
      <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
      </div>
      </div>
   </div>

    <div id="form_header" > Retail data </div>
  <div id="dual_form" >
  <div id="form_dyn" >     
    <div id="div_sep" >
      
      <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
      <div id="corrds" onClick={e=> i.get_geo() /*setscr(2)*/} >Generate Coordinate</div>
      <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
      <div style={{height:"10px"}} ></div>

                <div id="inpthader" > Name of Officer </div>
      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_nof} onChange={e=>  setnof(e.currentTarget.value)}/>  </div>

      <div id="inpthader" > Fishery Name/ Aquaculture research station </div>
      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_Fisheryname} onChange={e=>  setFisheryname(e.currentTarget.value)}/>  </div>
      <div id="inpthader" > Zone/Stratum </div>
      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_Zone} onChange={e=>  setZone(e.currentTarget.value)}/>  </div>
      <div id="inpthader" > Location/Fishing Village</div>
      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_Village} onChange={e=>  setVillage(e.currentTarget.value)}/>  </div>
<div style={{height:"20px"}} ></div>

      <div style={{height:"20px"}} ></div>
                
                
                
       <div style={{height:"10px"}} ></div>
       <div id="inpthader1_b"  > Poultry/ Products </div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
  
      <table id="table">
        <tr>
        <th id="t1" >Code</th>
        <th id="t1" > Products</th>
        <th id="t1" >Price1</th>
        <th id="t1" >Price2</th>
        <th id="t1" >Price3</th>
        <th id="t1" >District Average Price</th>
        </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 2.1 </td>
       <td id="t1" > Tray of Eggs </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr1} onChange={e=> setpr1(e.currentTarget.value)} type='number' min="0"  />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr2} onChange={e=> setpr2(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr3} onChange={e=> setpr3(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr1,pr2,pr3)} type='number' min="0" ref={r_Eggs} onChange={e=>  setEggs(e.currentTarget.value)} />  </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 2.2 </td>
       <td id="t1" > Broiler Chickens - live (each) </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr4} onChange={e=> setpr4(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr5} onChange={e=> setpr5(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr6} onChange={e=> setpr6(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr4,pr5,pr6)} type='number' min="0"  ref={r_Broiler} onChange={e=>  setBroiler(e.currentTarget.value)}/>  </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 2.3 </td>
       <td id="t1" > Village Chickens - live (each) </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr7} onChange={e=> setpr7(e.currentTarget.value)}  type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr8} onChange={e=> setpr8(e.currentTarget.value)}  type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr9} onChange={e=> setpr9(e.currentTarget.value)}  type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr7,pr8,pr9)}  type='number' min="0" ref={r_Chickens} onChange={e=>  setChickens(e.currentTarget.value)} />  </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 2.4 </td>
       <td id="t1" > Dressed Broilers/Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr10} onChange={e=> setpr10(e.currentTarget.value)}    type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr11} onChange={e=> setpr11(e.currentTarget.value)}    type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr12} onChange={e=> setpr12(e.currentTarget.value)}    type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr10,pr11,pr12)}  type='number' min="0" ref={r_Dressed} onChange={e=>  setDressed(e.currentTarget.value)}/>  </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 2.5 </td>
       <td id="t1" > Culled Layers (each) </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr13}  onChange={e=> setpr13(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr14}  onChange={e=> setpr14(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr15}  onChange={e=> setpr15(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr13,pr14,pr15)}  type='number' min="0" ref={r_Culled} onChange={e=>  setCulled(e.currentTarget.value)}/>                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 2.6 </td>
       <td id="t1" > Day old Chick Broiler (each) </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr16} onChange={e=> setpr16(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr17} onChange={e=> setpr17(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr18} onChange={e=> setpr18(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr16,pr17,pr18)}  type='number' min="0"  ref={r_ChickBroiler } onChange={e=>  setChickBroiler (e.currentTarget.value)}/>                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 2.7 </td>
       <td id="t1" > Day old Chick Layer (each) </td> 
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr19} onChange={e=> setpr19(e.currentTarget.value)} type='number' min="0" />   </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr20} onChange={e=> setpr20(e.currentTarget.value)} type='number' min="0" />   </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr21} onChange={e=> setpr21(e.currentTarget.value)} type='number' min="0" />   </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr19,pr20,pr21)}  type='number' min="0" ref={r_ChickLayer} onChange={e=>  setChickLayer(e.currentTarget.value)} />                 </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 2.9 </td>
       <td id="t1" > Others , specify </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr22} onChange={e=> setpr22(e.currentTarget.value)} type='number' min="0" />   </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr23} onChange={e=> setpr23(e.currentTarget.value)} type='number' min="0" />   </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr24} onChange={e=> setpr24(e.currentTarget.value)} type='number' min="0" />   </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr22,pr23,pr24)}  type='number' min="0" ref={r_Others} onChange={e=>  setOthers(e.currentTarget.value)} />                 </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}

       </table>

       
       <div style={{height:"10px"}} ></div>
       <div id="inpthader1_b"  >  Livestock/ Products</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
       <table id="table">
        <tr>
        <th id="t1" >Code</th>
        <th id="t1" > Products</th>
        <th id="t1" >Price1</th>
        <th id="t1" >Price2</th>
        <th id="t1" >Price3</th>
        <th id="t1" >District Average Price</th>
        </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 3.1 </td>
       <td id="t1" > Beef Mixed cut/Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr25} onChange={e=> setpr25(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr26} onChange={e=> setpr26(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr27} onChange={e=> setpr27(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr25,pr26,pr27)}  type='number' min="0" ref={r_BeefMixed} onChange={e=>  setBeefMixed(e.currentTarget.value)}/>                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 3.2 </td>
       <td id="t1" > Beef Offals/Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr28} onChange={e=> setpr28(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr29} onChange={e=> setpr29(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr30} onChange={e=> setpr30(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr28,pr29,pr30)}  type='number' min="0" ref={r_BeefOffals} onChange={e=>  setBeefOffals(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 3.3 </td>
       <td id="t1" > Pork chops/kG </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr31} onChange={e=> setpr31(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr32} onChange={e=> setpr32(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr33} onChange={e=> setpr33(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr31,pr32,pr33)}  type='number' min="0" ref={r_Pork} onChange={e=>  setPork(e.currentTarget.value)}/>                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 3.4 </td>
       <td id="t1" > Beef Steak/ Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr34} onChange={e=> setpr34(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr35} onChange={e=> setpr35(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr36} onChange={e=> setpr36(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr34,pr35,pr36)}  type='number' min="0" ref={r_BeefSteak} onChange={e=>  setBeefSteak(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 3.5 </td>
       <td id="t1" > Beef Hooves/Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr37} onChange={e=> setpr37(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr38} onChange={e=> setpr38(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr39} onChange={e=> setpr39(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr37,pr38,pr39)}  type='number' min="0"ref={r_BeefHooves} onChange={e=>  setBeefHooves(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}   
       <tr>
       <td id="t1" > 3.6 </td>
       <td id="t1" > Live Goat each atleast 20Kg live weight</td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr40} onChange={e=> setpr40(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr41} onChange={e=> setpr41(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr42} onChange={e=> setpr42(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr40,pr41,pr42)}  type='number' min="0"ref={r_LiveGoat} onChange={e=>  setLiveGoat(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 3.7 </td>
       <td id="t1" > Live Pig (each) atleast 60Kg live weight </td> 
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr43} onChange={e=> setpr43(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr44} onChange={e=> setpr44(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr45} onChange={e=> setpr45(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr43,pr44,pr45)}  type='number' min="0" ref={r_LivePig} onChange={e=>  setLivePig(e.currentTarget.value)}/>                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 3.8 </td>
       <td id="t1" > Cattle </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr46} onChange={e=> setpr46(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr47} onChange={e=> setpr47(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr48} onChange={e=> setpr48(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr46,pr47,pr48)}  type='number' min="0"ref={r_Cattle} onChange={e=>  setCattle(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 3.8a </td>
       <td id="t1" > Oxen </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr49} onChange={e=> setpr49(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr50} onChange={e=> setpr50(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr51} onChange={e=> setpr51(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr49,pr50,pr51)}  type='number' min="0"ref={r_Oxen} onChange={e=>  setOxen(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 3.8b </td>
       <td id="t1" > Bull </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr52} onChange={e=> setpr52(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr53} onChange={e=> setpr53(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr54} onChange={e=> setpr54(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr52,pr53,pr54)}  type='number' min="0" ref={r_Bull} onChange={e=>  setBull(e.currentTarget.value)}/>                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 3.8c </td>
       <td id="t1" > cow </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr55} onChange={e=> setpr55(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr56} onChange={e=> setpr56(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr57} onChange={e=> setpr57(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr55,pr56,pr57)}  type='number' min="0"ref={r_cow} onChange={e=>  setcow(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 3.8d </td>
       <td id="t1" > Steer </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr58} onChange={e=> setpr58(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr59} onChange={e=> setpr59(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr60} onChange={e=> setpr60(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr58,pr59,pr60)}  type='number' min="0" ref={r_Steer} onChange={e=>  setSteer(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 3.9 </td>
       <td id="t1" > Others specify</td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr61} onChange={e=> setpr61(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr62} onChange={e=> setpr62(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr63} onChange={e=> setpr63(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr61,pr62,pr63)}  type='number' min="0"ref={r_Others1} onChange={e=>  setOthers1(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}

       </table>


  
          </div>
        
      </div>

      <div id="form_dyn" >
      <div id="div_sep" >



      <div style={{height:"10px"}} ></div>
       <div id="inpthader1_b"  >  Products</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>


       <table id="table">
        <tr>
        <th id="t1" >Code</th>
        <th id="t1" >Dairy Products</th>
        <th id="t1" >Price1</th>
        <th id="t1" >Price2</th>
        <th id="t1" >Price3</th>
        <th id="t1" >District Average Price</th>
        </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 1.2 </td>
       <td id="t1" > UHT Milk/ litre </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3"ref={r_pr64} onChange={e=> setpr64(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3"ref={r_pr65} onChange={e=> setpr65(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3"ref={r_pr66} onChange={e=> setpr66(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr64,pr65,pr66)}  type='number' min="0" ref={r_UHT} onChange={e=>  setUHT(e.currentTarget.value)} />                </div></td>
       </tr> 
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 1.3 </td>
       <td id="t1" > Sour Milk/ litre </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr67} onChange={e=> setpr67(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr68} onChange={e=> setpr68(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr69} onChange={e=> setpr69(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr67,pr68,pr69)}  type='number' min="0" ref={r_Sour} onChange={e=>  setSour(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 1.9 </td>
       <td id="t1" > Homogenized </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr70} onChange={e=> setpr70(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr71} onChange={e=> setpr71(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr72} onChange={e=> setpr72(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr70,pr71,pr72)}  type='number' min="0" ref={r_Others2} onChange={e=>  setOthers2(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}

       </table>
       
       <div style={{height:"10px"}} ></div>
       <div id="inpthader1_b"  > Fish/ Products</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
       <table id="table">
        <tr>
        <th id="t1" >Code</th>
        <th id="t1" >Products</th>
        <th id="t1" >Price1</th>
        <th id="t1" >Price2</th>
        <th id="t1" >Price3</th>
        <th id="t1" >District Average Price</th>
        </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 4.1 </td>
       <td id="t1" > Fresh bream/Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr73} onChange={e=> setpr73(e.currentTarget.value)} type='number' min="0"  />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr74} onChange={e=> setpr74(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr75} onChange={e=> setpr75(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr73,pr74,pr75)}  type='number' min="0"ref={r_Fresh} onChange={e=>  setFresh(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 4.2 </td>
       <td id="t1" > Dry kapenta/MEDA </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr76} onChange={e=> setpr76(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr77} onChange={e=> setpr77(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr78} onChange={e=> setpr78(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr76,pr77,pr78 )}  type='number' min="0" ref={r_Dry} onChange={e=>  setDry(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 4.3 </td>
       <td id="t1" > Horse Macreal/Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr79} onChange={e=> setpr79(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr80} onChange={e=> setpr80(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr81} onChange={e=> setpr81(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr79,pr80,pr81)}  type='number' min="0" ref={r_Horse} onChange={e=>  setHorse(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 4.4 </td>
       <td id="t1" > Buka buka/Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr82} onChange={e=> setpr82(e.currentTarget.value)} type='number' min="0" /> </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr83} onChange={e=> setpr83(e.currentTarget.value)} type='number' min="0" /> </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr84} onChange={e=> setpr84(e.currentTarget.value)} type='number' min="0" /> </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr82,pr83,pr84)}  type='number' min="0" ref={r_Buka} onChange={e=>  setBuka(e.currentTarget.value)}/>               </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 4.5 </td>                            
       <td id="t1" > Fresh kapenta/ Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr85} onChange={e=> setpr85(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr86} onChange={e=> setpr86(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr87} onChange={e=> setpr87(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr85,pr86,pr87)}  type='number' min="0"ref={r_Freshkapenta} onChange={e=>  setFreshkapenta(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 4.9 </td>
       <td id="t1" > Others , specify </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr88} onChange={e=> setpr88(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr89} onChange={e=> setpr89(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr90} onChange={e=> setpr90(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr88,pr89,pr90)}  type='number' min="0" ref={r_Others3} onChange={e=>  setOthers3(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}

       </table>



       
       <div style={{height:"10px"}} ></div>
       <div id="inpthader1_b"  > Fish Seed</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
       <table id="table">
        <tr>
        <th id="t1" >Code</th>
        <th id="t1" >Products</th>
        <th id="t1" >Price1</th>
        <th id="t1" >Price2</th>
        <th id="t1" >Price3</th>
        <th id="t1" >District Average Price</th>
        </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 5.1 </td>
       <td id="t1" > fingerling (each) </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr91} onChange={e=> setpr91(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr92} onChange={e=> setpr92(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr93} onChange={e=> setpr93(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr91,pr92,pr93)}  type='number' min="0"  ref={r_fingerling} onChange={e=>  setfingerling(e.currentTarget.value)}/>                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}

       </table>




       
       <div style={{height:"10px"}} ></div>
       <div id="inpthader1_b"  > Broiler Feed</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
       <table id="table">
        <tr>
        <th id="t1" >Code</th>
        <th id="t1" > Products</th>
        <th id="t1" >Price1</th>
        <th id="t1" >Price2</th>
        <th id="t1" >Price3</th>
        <th id="t1" >District Average Price</th>
        </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 6.1 </td>
       <td id="t1" > Starter/50Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr94} onChange={e=> setpr94(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr95} onChange={e=> setpr95(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr96} onChange={e=> setpr96(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr94,pr95,pr96)}  type='number' min="0"  ref={r_Starter} onChange={e=>  setStarter(e.currentTarget.value)}  />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 6.2 </td>
       <td id="t1" > Grower /50Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr97} onChange={e=> setpr97(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr98} onChange={e=> setpr98(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr99} onChange={e=> setpr99(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr97,pr98,pr99)}  type='number' min="0"  ref={r_Grower} onChange={e=>  setGrower(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 6.3 </td>
       <td id="t1" > Finisher/50Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr100} onChange={e=> setpr100(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr101} onChange={e=> setpr101(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr102} onChange={e=> setpr102(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr100,pr101,pr102)}  type='number' min="0"  ref={r_Finisher} onChange={e=>  setFinisher(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 6.9 </td>
       <td id="t1" > Others , specify </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr103} onChange={e=> setpr103(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr104} onChange={e=> setpr104(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr105} onChange={e=> setpr105(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr103,pr104,pr105)}  type='number' min="0"  ref={r_Others4} onChange={e=>  setOthers4(e.currentTarget.value)} />                </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}

       </table>



       
       <div style={{height:"10px"}} ></div>
       <div id="inpthader1_b"  > Layer Mash feed</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
       <table id="table">
        <tr>
        <th id="t1" >Code</th>
        <th id="t1" > Products</th>
        <th id="t1" >Price1</th>
        <th id="t1" >Price2</th>
        <th id="t1" >Price3</th>
        <th id="t1" >District Average Price</th>
        </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 7.1 </td>
       <td id="t1" > Starter/50Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr106} onChange={e=> setpr106(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr107} onChange={e=> setpr107(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr108} onChange={e=> setpr108(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr106,pr107,pr108)}  type='number' min="0"   ref={r_Layer} onChange={e=>  setLayer(e.currentTarget.value)} />                 </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 7.2 </td>
       <td id="t1" > Grower /50Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr109} onChange={e=> setpr109(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr110} onChange={e=> setpr110(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr111} onChange={e=> setpr111(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr109,pr110,pr111)}  type='number' min="0"   ref={r_Layer1} onChange={e=>  setLayer1(e.currentTarget.value)} />              </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 7.3 </td>
       <td id="t1" > Finisher/50Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr112} onChange={e=> setpr112(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr113} onChange={e=> setpr113(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr114} onChange={e=> setpr114(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr112,pr113,pr114)}  type='number' min="0"    ref={r_Layer2} onChange={e=>  setLayer2(e.currentTarget.value)}/>              </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}

       </table>




       
       <div style={{height:"10px"}} ></div>
       <div id="inpthader1_b"  > Pig Feed </div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
       <table id="table">
        <tr>
        <th id="t1" >Code</th>
        <th id="t1" > Products</th>
        <th id="t1" >Price1</th>
        <th id="t1" >Price2</th>
        <th id="t1" >Price3</th>
        <th id="t1" >District Average Price</th>
        </tr>
        {/* ----------------------------------------------------------------------------------------- */}    
       <tr>
       <td id="t1" > 8.1 </td>
       <td id="t1" > Pre starter/50Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr115} onChange={e=> setpr115(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr116} onChange={e=> setpr116(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr117} onChange={e=> setpr117(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr115,pr116,pr117)}  type='number' min="0"  ref={r_PigFeed} onChange={e=>  setPigFeed(e.currentTarget.value)} />              </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 8.2 </td>
       <td id="t1" > Starter/50Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr118} onChange={e=> setpr118(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr119} onChange={e=> setpr119(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr120} onChange={e=> setpr120(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr118,pr119,pr120)}  type='number' min="0"  ref={r_PigFeed1} onChange={e=>  setPigFeed1(e.currentTarget.value)} />              </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 8.3 </td>
       <td id="t1" > Grower /50Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr121} onChange={e=> setpr121(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr122} onChange={e=> setpr122(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr123} onChange={e=> setpr123(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr121,pr122,pr123)}  type='number' min="0"  ref={r_PigFeed2} onChange={e=>  setPigFeed2(e.currentTarget.value)} />              </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 8.4</td>
       <td id="t1" > Finisher/50Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr124} onChange={e=> setpr124(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr125} onChange={e=> setpr125(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr126} onChange={e=> setpr126(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr124,pr125,pr126)}  type='number' min="0"  ref={r_PigFeed3} onChange={e=>  setPigFeed3(e.currentTarget.value)} />              </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}

       </table>


       
       <div style={{height:"10px"}} ></div>
       <div id="inpthader1_b"  > Fish Feed </div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
       <table id="table">
        <tr>
        <th id="t1" >Code</th>
        <th id="t1" > Products</th>
        <th id="t1" >Price1</th>
        <th id="t1" >Price2</th>
        <th id="t1" >Price3</th>
        <th id="t1" >District Average Price</th>
        </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 9.1 </td>
       <td id="t1" > Pre starter/25Kg </td>    
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr127} onChange={e=> setpr127(e.currentTarget.value)} type='number' min="0"  />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr128} onChange={e=> setpr128(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr129} onChange={e=> setpr129(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr127,pr128,pr129)}  type='number' min="0"  ref={r_DistrictAverage} onChange={e=>  setDistrictAverage(e.currentTarget.value)} />              </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 9.2 </td>
       <td id="t1" > Starter/25Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr130} onChange={e=> setpr130(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr131} onChange={e=> setpr131(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr132} onChange={e=> setpr132(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr130,pr131,pr132)}  type='number' min="0"  ref={r_DistrictAverage1} onChange={e=>  setDistrictAverage1(e.currentTarget.value)}/>              </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 9.3 </td>
       <td id="t1" > Grower /25Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr133} onChange={e=> setpr133(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr134} onChange={e=> setpr134(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr135} onChange={e=> setpr135(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr133,pr134,pr135)}  type='number' min="0" ref={r_DistrictAverage2} onChange={e=>  setDistrictAverage2(e.currentTarget.value)} />              </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       <tr>
       <td id="t1" > 9.4 </td>
       <td id="t1" > Finisher/25Kg </td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr136} onChange={e=> setpr136(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr137} onChange={e=> setpr137(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" ref={r_pr138} onChange={e=> setpr138(e.currentTarget.value)} type='number' min="0" />  </div></td>
       <td id="table_mini" ><div  id="">   <input id="mini_box3" value={findav(pr136,pr137,pr138)}  type='number' min="0"  ref={r_DistrictAverage3} onChange={e=>  setDistrictAverage3(e.currentTarget.value)} />              </div></td>
       </tr>
        {/* ----------------------------------------------------------------------------------------- */}
       </table>

      </div>
        </div>

    </div>


    <div id="p_save"  >
    <div id="save" onClick={e=> ifnot() /*setscr(2)*/} >Submit</div>
    </div>

    <div style={{height:"30px"}} ></div>
</div>


{/*---------------------------------------------------------------------------------------------*/}




  </div>

  )
}

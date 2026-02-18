import React, {useState,useRef,useEffect} from 'react'
import io, { connect } from "socket.io-client";
import axios from 'axios';


import loading from './assets/loading.svg';
import add from './assets/add.svg';
import remove from './assets/remove2.svg';
import './App.css';

import Ward  from './ward.js';
import Camps  from './camps.js';
import Codegen from './Codegen.js';
import note from './assets/note.svg';


const socket = io("https://",
  { headers: {  "user-agent": "Custom Ws Client" }}
   )


export default function Livestockpopulation(i) {
   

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

const [pgoat, setpgoat] = useState(0)
const [ppig, setppig] = useState(0)

const [frp, setfrp] = useState("")
const [trp, settrp] = useState("")
const [Camp, setCamp] = useState("")
const [Bulls, setBulls] = useState("")
const [Milking, setMilking] = useState("")
const [Steers, setSteers] = useState("") 
const [Heifers, setHeifers] = useState("")
const [Malecalves, setMalecalves] = useState("") 
const [Femalecalves, setFemalecalves] = useState("")  
const [motality, setmotality] = useState("")            
const [Bullsx, setBullsx] = useState("")  
const [Oxen, setOxen] = useState("")  
const [Cows, setCows] = useState("")  
const [Steersx, setSteersx] = useState("")
const [Heifersx, setHeifersx] = useState("")   
const [Malecalvesx, setMalecalvesx] = useState("") 
const [Femalecalvesx, setFemalecalvesx] = useState("") 
const [motalityx, setmotalityx] = useState("")         
const [production, setproduction] = useState("")
const [broilers, setbroilers] = useState("")
const [villchik, setvillchik] = useState("")
const [lay, setlay] = useState("")
const [guinef, setguinef] = useState("")
const [turk, setturk] = useState("")
const [gees, setgees] = useState("")
const [duck, setduck] = useState("")
const [quauils, setquauils] = useState("")
const [birdmata, setbirdmata] = useState("")
const [goat1, setgoat1] = useState("")
const [goat2, setgoat2] = useState("")
const [goat3, setgoat3] = useState("")
const [goat4, setgoat4] = useState("")
const [goat5, setgoat5] = useState("")
const [goat6, setgoat6] = useState("")
const [goat7, setgoat7] = useState("")
const [goat8, setgoat8] = useState("")
const [goat9, setgoat9] = useState("")
const [goat10, setgoat10] = useState("")
const [goat11, setgoat11] = useState("")
const [goat12, setgoat12] = useState("")
const [goatbreed1, setgoatbreed1] = useState("")
const [goatbreed2, setgoatbreed2] = useState("")
const [goatbreed3, setgoatbreed3] = useState("")
const [goatbreed4, setgoatbreed4] = useState("")
const [goatbreed5, setgoatbreed5] = useState("")
const [goatbreed6, setgoatbreed6] = useState("")
const [goatbreed7, setgoatbreed7] = useState("")
const [goatbreed8, setgoatbreed8] = useState("")
const [goatbreed9, setgoatbreed9] = useState("")
const [goatbreed10, setgoatbreed10] = useState("")
const [goatbreed11, setgoatbreed11] = useState("")
const [goatbreed12, setgoatbreed12] = useState("")
const [goatgender1, setgoatgender1] = useState("")
const [goatgender2, setgoatgender2] = useState("")
const [goatgender3, setgoatgender3] = useState("")
const [goatgender4, setgoatgender4] = useState("")
const [goatgender5, setgoatgender5] = useState("")
const [goatgender6, setgoatgender6] = useState("")
const [goatgender7, setgoatgender7] = useState("")
const [goatgender8, setgoatgender8] = useState("")
const [goatgender9, setgoatgender9] = useState("")
const [goatgender10, setgoatgender10] = useState("")
const [goatgender11, setgoatgender11] = useState("")
const [goatgender12, setgoatgender12] = useState("")
const [pigt1, setpig1] = useState("")
const [pigt2, setpig2] = useState("")
const [pigt3, setpig3] = useState("")
const [pigt4, setpig4] = useState("")
const [pigt5, setpig5] = useState("")
const [pigt6, setpig6] = useState("")
const [pigt7, setpig7] = useState("")
const [pigt8, setpig8] = useState("")
const [pigt9, setpig9] = useState("")
const [pigt10, setpig10] = useState("")
const [pigt11, setpig11] = useState("")
const [pigt12, setpig12] = useState("")
const [pigtgender1, setpiggender1] = useState("")
const [pigtgender2, setpiggender2] = useState("")
const [pigtgender3, setpiggender3] = useState("")
const [pigtgender4, setpiggender4] = useState("")
const [pigtgender5, setpiggender5] = useState("")
const [pigtgender6, setpiggender6] = useState("")
const [pigtgender7, setpiggender7] = useState("")
const [pigtgender8, setpiggender8] = useState("")
const [pigtgender9, setpiggender9] = useState("")
const [pigtgender10, setpiggender10] = useState("")
const [pigtgender11, setpiggender11] = useState("")
const [pigtgender12, setpiggender12] = useState("")
const [pigtbreed1, setpigbreed1] = useState("")
const [pigtbreed2, setpigbreed2] = useState("")
const [pigtbreed3, setpigbreed3] = useState("")
const [pigtbreed4, setpigbreed4] = useState("")
const [pigtbreed5, setpigbreed5] = useState("")
const [pigtbreed6, setpigbreed6] = useState("")
const [pigtbreed7, setpigbreed7] = useState("")
const [pigtbreed8, setpigbreed8] = useState("")
const [pigtbreed9, setpigbreed9] = useState("")
const [pigtbreed10, setpigbreed10] = useState("")
const [pigtbreed11, setpigbreed11] = useState("")
const [pigtbreed12, setpigbreed12] = useState("")


const [goatmota1, setgoatmota1] = useState("")
const [goatmota2, setgoatmota2] = useState("")
const [goatmota3, setgoatmota3] = useState("")
const [goatmota4, setgoatmota4] = useState("")
const [goatmota5, setgoatmota5] = useState("")
const [goatmota6, setgoatmota6] = useState("")
const [goatmota7, setgoatmota7] = useState("")
const [goatmota8, setgoatmota8] = useState("")
const [goatmota9, setgoatmota9] = useState("")
const [goatmota10, setgoatmota10] = useState("")
const [goatmota11, setgoatmota11] = useState("")
const [goatmota12, setgoatmota12] = useState("")

const [pigmota1, setpigmota1] = useState("")
const [pigmota2, setpigmota2] = useState("")
const [pigmota3, setpigmota3] = useState("")
const [pigmota4, setpigmota4] = useState("")
const [pigmota5, setpigmota5] = useState("")
const [pigmota6, setpigmota6] = useState("")
const [pigmota7, setpigmota7] = useState("")
const [pigmota8, setpigmota8] = useState("")
const [pigmota9, setpigmota9] = useState("")
const [pigmota10, setpigmota10] = useState("")
const [pigmota11, setpigmota11] = useState("")
const [pigmota12, setpigmota12] = useState("")
 







 const r_Province = useRef("")

 const r_shp = useRef("")
 const r_broilers = useRef("")
 const r_villchik = useRef("")
 const r_lay = useRef("")
 const r_guinef = useRef("")
 const r_turk = useRef("")
 const r_gees = useRef("")
 const r_duck = useRef("")
 const r_quauils = useRef("")
 const r_frp = useRef("")
 const r_trp = useRef("")
 const r_Bulls = useRef("")
 const r_Milking = useRef("")  
 const r_Steers = useRef("") 
 const r_Heifers = useRef("")    
 const r_Malecalves = useRef("") 
 const r_Femalecalves1 = useRef("") 
 const r_Bullsx = useRef("")  
 const r_Oxen = useRef("")   
 const r_Cows = useRef("") 
 const r_Steersx = useRef("")
 const r_Heifersx = useRef("")  
 const r_Malecalvesx = useRef("") 
 const r_fmcalvs= useRef("")
 const prod = useRef("")
 const r_gg1 = useRef("")
 const r_gg2 = useRef("")
 const r_gg3 = useRef("")
 const r_gg4 = useRef("")
 const r_gg5 = useRef("")
 const r_gg6 = useRef("")
 const r_gg7 = useRef("")
 const r_gg8 = useRef("")
 const r_gg9 = useRef("")
 const r_gg10 = useRef("")
 const r_gg11 = useRef("")
 const r_gg12 = useRef("")
 const r_gb1 = useRef("")
 const r_gb2 = useRef("")
 const r_gb3 = useRef("")
 const r_gb4 = useRef("")
 const r_gb5 = useRef("")
 const r_gb6 = useRef("")
 const r_gb7 = useRef("")
 const r_gb8 = useRef("")
 const r_gb9 = useRef("")
 const r_gb10 = useRef("")
 const r_gb11 = useRef("")
 const r_gb12 = useRef("")
 const r_gn1 = useRef("")
 const r_gn2 = useRef("")
 const r_gn3 = useRef("")
 const r_gn4 = useRef("")
 const r_gn5 = useRef("")
 const r_gn6 = useRef("")
 const r_gn7 = useRef("")
 const r_gn8 = useRef("")
 const r_gn9 = useRef("")
 const r_gn10 = useRef("")
 const r_gn11 = useRef("")
 const r_gn12 = useRef("")
 const r_pg1 = useRef("")
 const r_pg2 = useRef("")
 const r_pg3 = useRef("")
 const r_pg4 = useRef("")
 const r_pg5 = useRef("")
 const r_pg6 = useRef("")
 const r_pg7 = useRef("")
 const r_pg8 = useRef("")
 const r_pg9 = useRef("")
 const r_pg10 = useRef("")
 const r_pg11 = useRef("")
 const r_pg12 = useRef("")
 const r_pb1 = useRef("")
 const r_pb2 = useRef("")
 const r_pb3 = useRef("")
 const r_pb4 = useRef("")
 const r_pb5 = useRef("")
 const r_pb6 = useRef("")
 const r_pb7 = useRef("")
 const r_pb8 = useRef("")
 const r_pb9 = useRef("")
 const r_pb10 = useRef("")
 const r_pb11 = useRef("")
 const r_pb12 = useRef("")
 const r_pn1 = useRef("")
 const r_pn2 = useRef("")
 const r_pn3 = useRef("")
 const r_pn4 = useRef("")
 const r_pn5 = useRef("")
 const r_pn6 = useRef("")
 const r_pn7 = useRef("")
 const r_pn8 = useRef("")
 const r_pn9 = useRef("")
 const r_pn10 = useRef("")
 const r_pn11 = useRef("")
 const r_pn12 = useRef("")
 const r_mota1 = useRef("")
 const r_mota2 = useRef("")
 const r_mota3 = useRef("")
 const r_mota4 = useRef("")
 const r_mota5 = useRef("")


    


 function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }

 

 function _pegoat(i) { if(pgoat <= i){ return({display:"none"}) }else{ return({width:"100%"})} }
 
 function _adrem(i) { if(pgoat === i){ return(<td ><img alt="img" id="add" src={remove} onClick={e=> setpgoat(pgoat-1)} /></td>) }else{
   return(<div></div>)} }
 
   function _ex(i) { if(pgoat-1 > i){ return(<td style={{width:"45px"}} ></td>) }else{
      return(<div></div>)} }
 
 
 function _adrem2(i) { if(pgoat-1 === i ){ return(<td style={{width:"45px"}}><img alt="img" id="add" src={add} onClick={e=> setpgoat(pgoat+1)} /></td>) }else{
    return(<div></div>)} }
 
    function _exadr(i) { if(pgoat < 2 ){ return(<td ><img alt="img" id="add" src={add} onClick={e=> setpgoat(pgoat+1)} /></td>) }else{
     return(<td style={{width:"50px"}} ></td>)} }
 
 
 
 


 
function _pepig(i) { if(ppig <= i){ return({display:"none"}) }else{ return({width:"100%"})} }


function _adre(i) { if(ppig === i){ return(<td ><img alt="img" id="add" src={remove} onClick={e=> setppig(ppig-1)} /></td>) }else{
  return(<div></div>)} }

  function _ez(i) { if(ppig-1 > i){ return(<td style={{width:"45px"}} ></td>) }else{
     return(<div></div>)} }


function _adre2(i) { if(ppig-1 === i ){ return(<td style={{width:"45px"}}><img alt="img" id="add" src={add} onClick={e=> setppig(ppig+1)} /></td>) }else{
   return(<div></div>)} }

   function _exar(i) { if(ppig < 2 ){ return(<td ><img alt="img" id="add" src={add} onClick={e=> setppig(ppig+1)} /></td>) }else{
    return(<td style={{width:"50px"}} ></td>)} }




 













function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }


function clearform() {
  r_frp.current.value = ""
  r_broilers.current.value = ""
  r_villchik.current.value = ""
  r_lay.current.value = ""
  r_guinef.current.value = ""
  r_turk.current.value = ""
  r_gees.current.value = ""
  r_duck.current.value = ""
  r_quauils.current.value = ""
  r_frp.current.value = ""
  r_trp.current.value = ""
  r_Bulls.current.value = ""
  r_Milking.current.value = ""
  r_Steers.current.value = ""
  r_Heifers.current.value = ""
  r_Malecalves.current.value = ""
  r_Femalecalves1.current.value = ""
  r_Bullsx.current.value = ""
  r_Oxen.current.value = ""
  r_Cows.current.value = ""
  r_Steersx.current.value = ""
  r_Heifersx.current.value = ""
  r_Malecalvesx.current.value = ""
  r_fmcalvs.current.value = ""
  prod.current.value=""
  r_gg1.current.value = ""
  r_gg2.current.value = ""
  r_gg3.current.value = ""
  r_gg4.current.value = ""
  r_gg5.current.value = ""
  r_gg6.current.value = ""
  r_gg7.current.value = ""
  r_gg8.current.value = ""
  r_gg9.current.value = ""
  r_gg10.current.value = ""
  r_gg11.current.value = ""
  r_gg12.current.value = ""
  r_gb1.current.value = ""
  r_gb2.current.value = ""
  r_gb3.current.value = ""
  r_gb4.current.value = ""
  r_gb5.current.value = ""
  r_gb6.current.value = ""
  r_gb7.current.value = ""
  r_gb8.current.value = ""
  r_gb9.current.value = ""
  r_gb10.current.value = ""
  r_gb11.current.value = ""
  r_gb12.current.value = ""
  r_gn1.current.value = ""
  r_gn2.current.value = ""
  r_gn3.current.value = ""
  r_gn4.current.value = ""
  r_gn5.current.value = ""
  r_gn6.current.value = ""
  r_gn7.current.value = ""
  r_gn8.current.value = ""
  r_gn9.current.value = ""
  r_gn10.current.value = ""
  r_gn11.current.value = ""
  r_gn12.current.value = ""
  r_pg1.current.value = ""
  r_pg2.current.value = ""
  r_pg3.current.value = ""
  r_pg4.current.value = ""
  r_pg5.current.value = ""
  r_pg6.current.value = ""
  r_pg7.current.value = ""
  r_pg8.current.value = ""
  r_pg9.current.value = ""
  r_pg10.current.value = ""
  r_pg11.current.value = ""
  r_pg12.current.value = ""
  r_pb1.current.value = ""
  r_pb2.current.value = ""
  r_pb3.current.value = ""
  r_pb4.current.value = ""
  r_pb5.current.value = ""
  r_pb6.current.value = ""
  r_pb7.current.value = ""
  r_pb8.current.value = ""
  r_pb9.current.value = ""
  r_pb10.current.value = ""
  r_pb11.current.value = ""
  r_pb12.current.value = ""
  r_pn1.current.value = ""
  r_pn2.current.value = ""
  r_pn3.current.value = ""
  r_pn4.current.value = ""
  r_pn5.current.value = ""
  r_pn6.current.value = ""
  r_pn7.current.value = ""
  r_pn8.current.value = ""
  r_pn9.current.value = ""
  r_pn10.current.value = ""
  r_pn11.current.value = ""
  r_pn12.current.value = ""
  r_mota1.current.value = ""
  r_mota2.current.value = ""
  r_mota3.current.value = ""
  r_mota4.current.value = ""
  r_mota5.current.value = ""

}

function clearmem() {
setfrp("")
settrp("")
setCamp("")
setBulls("")
setMilking("")
setSteers("")
setHeifers("")
setMalecalves("")
setFemalecalves("")
setmotality("")
setBullsx("")
setOxen("")
setCows("")
setSteersx("")
setHeifersx("")
setMalecalvesx("")
setFemalecalvesx("")
setproduction("")
setbroilers("")
setvillchik("")
setlay("")
setguinef("")
setturk("")
setgees("")
setduck("")
setquauils("")
setbirdmata("")
setgoat1("")
setgoat2("")
setgoat3("")
setgoat4("")
setgoat5("")
setgoat6("")
setgoat7("")
setgoat8("")
setgoat9("")
setgoat10("")
setgoat11("")
setgoat12("")
setgoatbreed1("")
setgoatbreed2("")
setgoatbreed3("")
setgoatbreed4("")
setgoatbreed5("")
setgoatbreed6("")
setgoatbreed7("")
setgoatbreed8("")
setgoatbreed9("")
setgoatbreed10("")
setgoatbreed11("")
setgoatbreed12("")
setgoatgender1("")
setgoatgender2("")
setgoatgender3("")
setgoatgender4("")
setgoatgender5("")
setgoatgender6("")
setgoatgender7("")
setgoatgender8("")
setgoatgender9("")
setgoatgender10("")
setgoatgender11("")
setgoatgender12("")
setpig1("")
setpig2("")
setpig3("")
setpig4("")
setpig5("")
setpig6("")
setpig7("")
setpig8("")
setpig9("")
setpig10("")
setpig11("")
setpig12("")
setpiggender1("")
setpiggender2("")
setpiggender3("")
setpiggender4("")
setpiggender5("")
setpiggender6("")
setpiggender7("")
setpiggender8("")
setpiggender9("")
setpiggender10("")
setpiggender11("")
setpiggender12("")
setpigbreed1("")
setpigbreed2("")
setpigbreed3("")
setpigbreed4("")
setpigbreed5("")
setpigbreed6("")
setpigbreed7("")
setpigbreed8("")
setpigbreed9("")
setpigbreed10("")
setpigbreed11("")
setpigbreed12("")
setgoatmota1("")
setgoatmota2("")
setgoatmota3("")
setgoatmota4("")
setgoatmota5("")
setgoatmota6("")
setgoatmota7("")
setgoatmota8("")
setgoatmota9("")
setgoatmota10("")
setgoatmota11("")
setgoatmota12("")
setpigmota1("")
setpigmota2("")
setpigmota3("")
setpigmota4("")
setpigmota5("")
setpigmota6("")
setpigmota7("")
setpigmota8("")
setpigmota9("")
setpigmota10("")
setpigmota11("")
setpigmota12("")
  
}

const togoat = 
parseInt( rmo(goatmota1) )+
parseInt( rmo(goatmota2) )+
parseInt( rmo(goatmota3) )+
parseInt( rmo(goatmota4) )+
parseInt( rmo(goatmota5) )+
parseInt( rmo(goatmota6) )+
parseInt( rmo(goatmota7) )+
parseInt( rmo(goatmota8) )+
parseInt( rmo(goatmota9) )+
parseInt( rmo(goatmota10) )+
parseInt( rmo(goatmota11) )+
parseInt( rmo(goatmota12) )

const topig = 
parseInt( rmo(pigmota1) )+
parseInt( rmo(pigmota2) )+
parseInt( rmo(pigmota3) )+
parseInt( rmo(pigmota4) )+
parseInt( rmo(pigmota5) )+
parseInt( rmo(pigmota6) )+
parseInt( rmo(pigmota7) )+
parseInt( rmo(pigmota8) )+
parseInt( rmo(pigmota9) )+
parseInt( rmo(pigmota10) )+
parseInt( rmo(pigmota11) )+
parseInt( rmo(pigmota12) )


const senditem = {
    Provienceapproval:"",
    distapproval:"",
    constapproival:"",
    wardapproival:"",
    p_Admin:"",
    D_Admin:"",
    C_Admin:"",
    W_Admin:"",
    editable:"y",
    email:i.u_email,
    Province:Province,
    District:District,
    Cons:Cons,
    w:w,
    Coordinate:i.Coordinate,
    Camp:Camp,
    frp:frp,
    trp:trp,
    Bulls:Bulls,
    Milking:Milking,
    Steers:Steers,
    Heifers:Heifers,
    Malecalves:Malecalves,
    Femalecalves:Femalecalves,
    motality:motality,
    Bullsx:Bullsx,
    Oxen:Oxen,
    Cows:Cows,
    Steersx:Steersx,
    Heifersx:Heifersx,
    Malecalvesx:Malecalvesx,
    Femalecalvesx:Femalecalvesx,
    motalityx:motalityx,
    production:production,
    broilers:broilers,
    villchik:villchik,
    lay:lay,
    guinef:guinef,
    turk:turk,
    gees:gees,
    duck:duck,
    quauils:quauils,
    birdmata:birdmata,
    goat1:goat1,
    goat2:goat2,
    goat3:goat3,
    goat4:goat4,
    goat5:goat5,
    goat6:goat6,
    goat7:goat7,
    goat8:goat8,
    goat9:goat9,
    goat10:goat10,
    goat11:goat11,
    goat12:goat12,
    togoat:togoat,
    goatbreed1:goatbreed1,
    goatbreed2:goatbreed2,
    goatbreed3:goatbreed3,
    goatbreed4:goatbreed4,
    goatbreed5:goatbreed5,
    goatbreed6:goatbreed6,
    goatbreed7:goatbreed7,
    goatbreed8:goatbreed8,
    goatbreed9:goatbreed9,
    goatbreed10:goatbreed10,
    goatbreed11:goatbreed11,
    goatbreed12:goatbreed12,
    goatgender1:goatgender1,
    goatgender2:goatgender2,
    goatgender3:goatgender3,
    goatgender4:goatgender4,
    goatgender5:goatgender5,
    goatgender6:goatgender6,
    goatgender7:goatgender7,
    goatgender8:goatgender8,
    goatgender9:goatgender9,
    goatgender10:goatgender10,
    goatgender11:goatgender11,
    goatgender12:goatgender12,
    pigt1:pigt1,
    pigt2:pigt2,
    pigt3:pigt3,
    pigt4:pigt4,
    pigt5:pigt5,
    pigt6:pigt6,
    pigt7:pigt7,
    pigt8:pigt8,
    pigt9:pigt9,
    pigt10:pigt10,
    pigt11:pigt11,
    pigt12:pigt12,
    topig:topig,
    pigtgender1:pigtgender1,
    pigtgender2:pigtgender2,
    pigtgender3:pigtgender3,
    pigtgender4:pigtgender4,
    pigtgender5:pigtgender5,
    pigtgender6:pigtgender6,
    pigtgender7:pigtgender7,
    pigtgender8:pigtgender8,
    pigtgender9:pigtgender9,
    pigtgender10:pigtgender10,
    pigtgender11:pigtgender11,
    pigtgender12:pigtgender12,
    pigtbreed1:pigtbreed1,
    pigtbreed2:pigtbreed2,
    pigtbreed3:pigtbreed3,
    pigtbreed4:pigtbreed4,
    pigtbreed5:pigtbreed5,
    pigtbreed6:pigtbreed6,
    pigtbreed7:pigtbreed7,
    pigtbreed8:pigtbreed8,
    pigtbreed9:pigtbreed9,
    pigtbreed10:pigtbreed10,
    pigtbreed11:pigtbreed11,
    pigtbreed12:pigtbreed12,
    goatmota1:goatmota1,
    goatmota2:goatmota2,
    goatmota3:goatmota3,
    goatmota4:goatmota4,
    goatmota5:goatmota5,
    goatmota6:goatmota6,
    goatmota7:goatmota7,
    goatmota8:goatmota8,
    goatmota9:goatmota9,
    goatmota10:goatmota10,
    goatmota11:goatmota11,
    goatmota12:goatmota12,
    pigmota1:pigmota1,
    pigmota2:pigmota2,
    pigmota3:pigmota3,
    pigmota4:pigmota4,
    pigmota5:pigmota5,
    pigmota6:pigmota6,
    pigmota7:pigmota7,
    pigmota8:pigmota8,
    pigmota9:pigmota9,
    pigmota10:pigmota10,
    pigmota11:pigmota11,
    pigmota12:pigmota12,
    id:Codegen()

}

function ifnot() {
    if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(w ===""){i._msg("please select ward")}else
    //if(Cons===""){i._msg("Please select Constituency")}else

    //if(frp===""){i._msg("please enter missing field")}else
    //if(trp===""){i._msg("please enter missing field")}else
    //if(Bulls===""){i._msg("please enter missing field")}else
    //if(Milking===""){i._msg("please enter missing field")}else
    //if(Steers===""){i._msg("please enter missing field")}else
    //if(Heifers===""){i._msg("please enter missing field")}else
    //if(Malecalves===""){i._msg("please enter missing field")}else
    //if(Femalecalves===""){i._msg("please enter missing field")}else
    //if(motality===""){i._msg("please enter missing field")}else
    //if(Bullsx===""){i._msg("please enter missing field")}else
    //if(Oxen===""){i._msg("please enter missing field")}else
    //if(Cows===""){i._msg("please enter missing field")}else
    //if(Steersx===""){i._msg("please enter missing field")}else
    //if(Heifersx===""){i._msg("please enter missing field")}else
    //if(Malecalvesx===""){i._msg("please enter missing field")}else
    //if(Femalecalvesx===""){i._msg("please enter missing field")}else
    //if(production===""){i._msg("please enter missing field")}else
    //if(broilers===""){i._msg("please enter missing field")}else
    //if(villchik===""){i._msg("please enter missing field")}else
    //if(lay===""){i._msg("please enter missing field")}else
    //if(guinef===""){i._msg("please enter missing field")}else
    //if(turk===""){i._msg("please enter missing field")}else
    //if(gees===""){i._msg("please enter missing field")}else
    //if(duck===""){i._msg("please enter missing field")}else
      {send()}
  }




function update() {
  socket.emit("remote","Update")
 }
 


function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/livestockpopulation/add/",senditem)
  .then(function (res){ i.setpopi(0);clearform();update();clearmem("");clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 


 {/*-------------------------------------------------------------------------------------------------------------*/}
 
  const [comnote, setcomnote] = useState("")
  const [comtrans, setcomtrans] = useState("mini")
  const r_comt = useRef("")
 
 const sendcmt = {
   module:"livestock population",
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
  function rmo(i) { if(i === "" ){return 0}else{return i}  }
 
  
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

       
       <div id="form_header" > Livestock Population  </div>
      <div id="dual_form" >
        
      <div id="form_dyn" >

      <div id="div_sep" >
        <Ward  wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
          <div id="corrds" onClick={e=> i.get_geo() /*setscr(2)*/} >Generate Coordinate</div>
          <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
          <div style={{height:"10px"}} ></div>

      <div style={{display:"none"}}><Camps setCamp={setCamp} /></div>

      <div style={{height:"10px"}} ></div>
      <div id="inpthader1_b"  >Reporting Period </div>
      <div id="line" ></div>
<div style={{height:"20px"}} ></div>
<div id="inpthader" >From</div>
<div id="form_input_div" > <input ref={r_frp} onChange={e=> setfrp(e.currentTarget.value)} id="form_input" type='date' placeholder="" />  </div>
<div id="inpthader" >to </div>
<div id="form_input_div" > <input ref={r_trp}  onChange={e=> settrp(e.currentTarget.value)} id="form_input" type='date' placeholder="" />  </div>

      

      
      <select id="form_pulldown" ref={prod}  onChange={e=> setproduction(e.currentTarget.value)} >
      <option value="">Select Production</option>
      <option value="Small Holder Production" >Small Holder Production</option>
      <option value="Private Registered Breeders" >Private Registered Breeders</option>
      <option value="Establishments (commercial farms, ranches) Production" >Establishments (commercial farms, ranches) Production</option>
      </select>

      <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Livestock Type</th>
        <th id="t1" >Sub-type</th>
        <th id="t1" >Number</th>
        </tr>
  


<tr>
<td id="table_mini" > Dairy </td>
<td id="table_mini" > Bulls </td>
<td id="table_mini" ><div  id="">   <input ref={r_Bulls} onChange={e=> setBulls(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>
</tr>
<tr>
<td id="table_mini" > </td>
<td id="table_mini" > Milking cows </td>
<td id="table_mini" >  <input ref={r_Milking} onChange={e=> setMilking(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  </td>
<td id="table_mini" >  Steers  </td>
<td id="table_mini" >  <input ref={r_Steers} onChange={e=> setSteers(e.currentTarget.value)} id="mini_box3" type='number' min="0" /> </td>
</tr>
<tr>
<td id="table_mini" >  </td>
<td id="table_mini" > Heifers  </td>
<td id="table_mini" > <input ref={r_Heifers} onChange={e=> setHeifers(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  </td>
<td id="table_mini" >  Male calves </td>
<td id="table_mini" >   <input ref={r_Malecalves} onChange={e=> setMalecalves(e.currentTarget.value)} id="mini_box3" type='number' min="0" /> </td>
</tr>
<tr>
<td id="table_mini" > </td>
<td id="table_mini" > Female calves </td>
<td id="table_mini" > <input ref={r_Femalecalves1} onChange={e=> setFemalecalves(e.currentTarget.value)} id="mini_box3" type='number' min="0" /> </td>
</tr>
<tr>
<td id="table_mini" > </td>
<td id="table_mini" > Mortality  </td>
<td id="table_mini" > <input ref={r_mota1} onChange={e=> setmotality(e.currentTarget.value)} id="mini_box3" type='number' min="0" /> </td>
</tr>

</table>
<div id="line" ></div>
      <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Livestock Type</th>
        <th id="t1" >Sub-type</th>
        <th id="t1" >Number</th>
        </tr>

<tr>
<td id="table_mini" > Beef </td>
<td id="table_mini" > Bulls </td>
<td id="table_mini" ><div  id="">   <input ref={r_Bullsx} onChange={e=> setBullsx(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>
</tr>
<tr>
<td id="table_mini" > </td>
<td id="table_mini" > Oxen </td>
<td id="table_mini" >  <input ref={r_Oxen} onChange={e=> setOxen(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  </td>
  <td id="table_mini" >  Cows  </td>
<td id="table_mini" >  <input ref={r_Cows} onChange={e=> setCows(e.currentTarget.value)} id="mini_box3" type='number' min="0" /> </td>
</tr>
<tr>
<td id="table_mini" >  </td>
<td id="table_mini" >  Steers  </td>
<td id="table_mini" > <input ref={r_Steersx} onChange={e=> setSteersx(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  </td>
<td id="table_mini" >  Heifers </td>
<td id="table_mini" >   <input  ref={r_Heifersx} onChange={e=> setHeifersx(e.currentTarget.value)} id="mini_box3" type='number' min="0" /> </td>
</tr>
<tr>
<td id="table_mini" > </td>
<td id="table_mini" > Male calves </td>
<td id="table_mini" > <input ref={r_Malecalvesx} onChange={e=> setMalecalvesx(e.currentTarget.value)} id="mini_box3" type='number' min="0" /> </td>
</tr>
<tr>
<td id="table_mini" > </td>
<td id="table_mini" > Female calves </td>
<td id="table_mini" > <input  ref={r_fmcalvs} onChange={e=> setFemalecalvesx(e.currentTarget.value)} id="mini_box3" type='number' min="0" /> </td>
</tr>

</table>
<div id="line" ></div>



<table style={{width:"100%"}} >
<tr>
<td id="table_mini" > Goats </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_gg1} onChange={e=> setgoatgender1(e.currentTarget.value)} >
<option value="">Select sex </option>
<option value="Male goats">Male goats </option>
<option value="Female goats">Female goats</option>
<option value="Male kids">Male kids</option>
<option value="Female kids">Female kids</option>
</select></td>
<select id="form_pulldown" ref={r_gb1} onChange={e=> setgoatbreed1(e.currentTarget.value)} >
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
</select>

<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setgoatmota1(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality" />  </div></td>    
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setgoat1(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>    
{_exadr()}
</tr>
</table>


<table style={_pegoat(0)}>

<tr  >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_gg2} onChange={e=> setgoatgender2(e.currentTarget.value)} >
<option value="">Select sex </option>
<option value="Male goats">Male goats </option>
<option value="Female goats">Female goats</option>
<option value="Male kids">Male kids</option>
<option value="Female kids">Female kids</option>
</select></td>
<select id="form_pulldown" ref={r_gb2} onChange={e=> setgoatbreed2(e.currentTarget.value)} >
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setgoatmota2(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality" />  </div></td>    
<td id="table_mini" ><div  id="">   <input ref={r_gn2} onChange={e=> setgoat2(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>  
{_adrem2(1)}
{_adrem(1)}
{_ex(1)}

</tr>
</table>

<table style={_pegoat(1)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_gg3} onChange={e=> setgoatgender3(e.currentTarget.value)} >
<option value="">Select sex </option>
<option value="Male goats">Male goats </option>
<option value="Female goats">Female goats</option>
<option value="Male kids">Male kids</option>
<option value="Female kids">Female kids</option>
</select></td>
<select id="form_pulldown" ref={r_gb3} onChange={e=> setgoatbreed3(e.currentTarget.value)} >
<option value="Select breed">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setgoatmota3(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality" />  </div></td>    
<td id="table_mini" ><div  id="">   <input ref={r_gn3} onChange={e=> setgoat3(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td> 
{_adrem2(2)}
{_adrem(2)}
{_ex(2)}
</tr>
</table>

<table style={_pegoat(2)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_gg4} onChange={e=> setgoatgender4(e.currentTarget.value)} >
<option value="">Select sex </option>
<option value="Male goats">Male goats </option>
<option value="Female goats">Female goats</option>
<option value="Male kids">Male kids</option>
<option value="Female kids">Female kids</option>
</select></td>
<select id="form_pulldown" ref={r_gb4} onChange={e=> setgoatbreed4(e.currentTarget.value)} >
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setgoatmota4(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality" />  </div></td>    
<td id="table_mini" ><div  id="">   <input ref={r_gn4} onChange={e=> setgoat4(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td> 
{_adrem2(3)}
{_adrem(3)}
{_ex(3)}
</tr>
</table>

<table style={_pegoat(3)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_gg5} onChange={e=> setgoatgender5(e.currentTarget.value)} >
<option value="Chibombo East">Select Sex </option>
<option value="">Select sex </option>
<option value="Male goats">Male goats </option>
<option value="Female goats">Female goats</option>
<option value="Male kids">Male kids</option>
<option value="Female kids">Female kids</option>
</select></td>
<select id="form_pulldown" ref={r_gb5} onChange={e=> setgoatbreed5(e.currentTarget.value)} >
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setgoatmota5(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality" />  </div></td>    
<td id="table_mini" ><div  id="">   <input ref={r_gn5} onChange={e=> setgoat5(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td> 
{_adrem2(4)}
{_adrem(4)}
{_ex(4)}
</tr>
</table>

<table style={_pegoat(4)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_gg6} onChange={e=> setgoatgender6(e.currentTarget.value)} >
<option value="">Select sex </option>
<option value="Male goats">Male goats </option>
<option value="Female goats">Female goats</option>
<option value="Male kids">Male kids</option>
<option value="Female kids">Female kids</option>
</select></td>
<select id="form_pulldown" ref={r_gb6} onChange={e=> setgoatbreed6(e.currentTarget.value)} >
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setgoatmota6(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality" />  </div></td>    
<td id="table_mini" ><div  id="">   <input ref={r_gn6} onChange={e=> setgoat6(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td> 
{_adrem2(5)}
{_adrem(5)}
{_ex(5)}
</tr>
</table>

<table style={_pegoat(5)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown"  ref={r_gg7} onChange={e=> setgoatgender7(e.currentTarget.value)} >
<option value="">Select sex </option>
<option value="Male goats">Male goats </option>
<option value="Female goats">Female goats</option>
<option value="Male kids">Male kids</option>
<option value="Female kids">Female kids</option>
</select></td>
<select id="form_pulldown" ref={r_gb7} onChange={e=> setgoatbreed7(e.currentTarget.value)} >
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setgoatmota7(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality" />  </div></td>    
<td id="table_mini" ><div  id="">   <input ref={r_gn7} onChange={e=> setgoat7(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td> 
{_adrem2(6)}
{_adrem(6)}
{_ex(6)}
</tr>
</table>

<table style={_pegoat(6)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown"  ref={r_gg8} onChange={e=> setgoatgender8(e.currentTarget.value)} >
<option value="">Select sex </option>
<option value="Male goats">Male goats </option>
<option value="Female goats">Female goats</option>
<option value="Male kids">Male kids</option>
<option value="Female kids">Female kids</option>
</select></td>
<select id="form_pulldown" ref={r_gb8} onChange={e=> setgoatbreed8(e.currentTarget.value)} >
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setgoatmota8(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality" />  </div></td>    
<td id="table_mini" ><div  id="">   <input ref={r_gn8} onChange={e=> setgoat8(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td> 
{_adrem2(7)}
{_adrem(7)}
{_ex(7)}
</tr>
</table>

<table style={_pegoat(7)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_gg9} onChange={e=> setgoatgender9(e.currentTarget.value)} >
<option value="">Select sex </option>
<option value="Male goats">Male goats </option>
<option value="Female goats">Female goats</option>
<option value="Male kids">Male kids</option>
<option value="Female kids">Female kids</option>
</select></td>
<select id="form_pulldown" ref={r_gb9} onChange={e=> setgoatbreed9(e.currentTarget.value)} >
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setgoatmota9(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality" />  </div></td>    
<td id="table_mini" ><div  id="">   <input ref={r_gn9} onChange={e=> setgoat9(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td> 
{_adrem2(8)}
{_adrem(8)}
{_ex(8)}
</tr>
</table>

<table style={_pegoat(8)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_gg10} onChange={e=> setgoatgender10(e.currentTarget.value)} >
<option value="">Select sex </option>
<option value="Male goats">Male goats </option>
<option value="Female goats">Female goats</option>
<option value="Male kids">Male kids</option>
<option value="Female kids">Female kids</option>
</select></td>
<select id="form_pulldown" ref={r_gb10} onChange={e=> setgoatbreed10(e.currentTarget.value)} >
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setgoatmota10(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality" />  </div></td>    
<td id="table_mini" ><div  id="">   <input ref={r_gn10} onChange={e=> setgoat10(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td> 
{_adrem2(9)}
{_adrem(9)}
{_ex(9)}
</tr>
</table>

<table style={_pegoat(9)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_gg11} onChange={e=> setgoatgender11(e.currentTarget.value)} >
<option value="">Select sex </option>
<option value="Male goats">Male goats </option>
<option value="Female goats">Female goats</option>
<option value="Male kids">Male kids</option>
<option value="Female kids">Female kids</option>
</select></td>
<select id="form_pulldown" ref={r_gb11} onChange={e=> setgoatbreed11(e.currentTarget.value)} >
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setgoatmota11(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality" />  </div></td>    
<td id="table_mini" ><div  id="">   <input ref={r_gn11} onChange={e=> setgoat11(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td> 
<td style={{width:"45px"}} ></td>
{_adrem(10)}
{_ex(10)}
</tr>
</table>

<table style={_pegoat(10)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_gg12} onChange={e=> setgoatgender12(e.currentTarget.value)} >
<option value="">Select sex </option>
<option value="Male goats">Male goats </option>
<option value="Female goats">Female goats</option>
<option value="Male kids">Male kids</option>
<option value="Female kids">Female kids</option>
</select></td>
<select id="form_pulldown" ref={r_gb12} onChange={e=> setgoatbreed12(e.currentTarget.value)} >
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setgoatmota12(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality" />  </div></td>    
<td id="table_mini" ><div  id="">   <input ref={r_gn12} onChange={e=> setgoat12(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td> 
{_adrem(11)}
{_ex(11)}
</tr>
</table>

<div id="inpthader" >Total mortality : </div>{
parseInt( rmo(goatmota1) )+
parseInt( rmo(goatmota2) )+
parseInt( rmo(goatmota3) )+
parseInt( rmo(goatmota4) )+
parseInt( rmo(goatmota5) )+
parseInt( rmo(goatmota6) )+
parseInt( rmo(goatmota7) )+
parseInt( rmo(goatmota8) )+
parseInt( rmo(goatmota9) )+
parseInt( rmo(goatmota10) )+
parseInt( rmo(goatmota11) )+
parseInt( rmo(goatmota12) )
} <div style={{height:"20px"}} ></div>

{/*_>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>______________________>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>*/}


<div id="line" ></div>





<table style={{width:"100%"}} >
<tr>
<td id="table_mini" style={{width:"45px"}} > Pig  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_pg1} onChange={e=> setpiggender1(e.currentTarget.value)} >
<option value="">Select sex </option>
<option value="Male pigs">Male pigs </option>
<option value="Female pigs">Female pigs</option>
<option value="Male piglets">Male piglets</option>
<option value="Female piglets">Female piglets</option>
</select></td>
<select id="form_pulldown" ref={r_pb1} onChange={e=> setpigbreed1(e.currentTarget.value)}>
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
<option value="Weaner">Weaner and Local</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_pn1} onChange={e=> setpigmota1(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality"  />  </div></td>    
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setpig1(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>    
{_exar()}
</tr>
</table>


<table style={_pepig(0)}>

<tr  >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_pg2} onChange={e=> setpiggender2(e.currentTarget.value)}>
<option value="">Select sex </option>
<option value="Male pigs">Male pigs </option>
<option value="Female pigs">Female pigs</option>
<option value="Male piglets">Male piglets</option>
<option value="Female piglets">Female piglets</option>
</select></td>
<select id="form_pulldown" ref={r_pb2} onChange={e=> setpigbreed2(e.currentTarget.value)}>
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
<option value="Weaner">Weaner and Local</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_pn2} onChange={e=> setpigmota2(e.currentTarget.value)} id="mini_box3" type='number' min="0"  placeholder="Mortality" />  </div></td>  
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setpig2(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>    
{_adre2(1)}
{_adre(1)}
{_ez(1)}

</tr>
</table>

<table style={_pepig(1)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_pg3} onChange={e=> setpiggender3(e.currentTarget.value)}>
<option value="">Select sex </option>
<option value="Male pigs">Male pigs </option>
<option value="Female pigs">Female pigs</option>
<option value="Male piglets">Male piglets</option>
<option value="Female piglets">Female piglets</option>
</select></td>
<select id="form_pulldown" ref={r_pb3} onChange={e=> setpigbreed3(e.currentTarget.value)}>
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
<option value="Weaner">Weaner and Local</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_pn3} onChange={e=> setpigmota3(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality"  />  </div></td> 
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setpig3(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>    
{_adre2(2)}
{_adre(2)}
{_ez(2)}
</tr>
</table>

<table style={_pepig(2)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_pg4} onChange={e=> setpiggender4(e.currentTarget.value)}>
<option value="">Select sex </option>
<option value="Male pigs">Male pigs </option>
<option value="Female pigs">Female pigs</option>
<option value="Male piglets">Male piglets</option>
<option value="Female piglets">Female piglets</option>
</select></td>
<select id="form_pulldown" ref={r_pb4} onChange={e=> setpigbreed4(e.currentTarget.value)}>
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
<option value="Weaner">Weaner and Local</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_pn4} onChange={e=> setpigmota4(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality"  />  </div></td> 
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setpig4(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>    
{_adre2(3)}
{_adre(3)}
{_ez(3)}
</tr>
</table>

<table style={_pepig(3)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_pg5} onChange={e=> setpiggender5(e.currentTarget.value)}>
<option value="">Select sex </option>
<option value="Male pigs">Male pigs </option>
<option value="Female pigs">Female pigs</option>
<option value="Male piglets">Male piglets</option>
<option value="Female piglets">Female piglets</option>
</select></td>
<select id="form_pulldown" ref={r_pb5} onChange={e=> setpigbreed5(e.currentTarget.value)}>
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
<option value="Weaner">Weaner and Local</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_pn5} onChange={e=> setpigmota5(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality"  />  </div></td> 
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setpig5(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>    
{_adre2(4)}
{_adre(4)}
{_ez(4)}
</tr>
</table>

<table style={_pepig(4)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_pg6} onChange={e=> setpiggender6(e.currentTarget.value)}>
<option value="">Select sex </option>
<option value="Male pigs">Male pigs </option>
<option value="Female pigs">Female pigs</option>
<option value="Male piglets">Male piglets</option>
<option value="Female piglets">Female piglets</option>
</select></td>
<select id="form_pulldown" ref={r_pb6} onChange={e=> setpigbreed6(e.currentTarget.value)}>
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
<option value="Weaner">Weaner and Local</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_pn6} onChange={e=> setpigmota6(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality"  />  </div></td> 
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setpig6(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>    
{_adre2(5)}
{_adre(5)}
{_ez(5)}
</tr>
</table>

<table style={_pepig(5)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_pg7} onChange={e=> setpiggender7(e.currentTarget.value)}>
<option value="">Select sex </option>
<option value="Male pigs">Male pigs </option>
<option value="Female pigs">Female pigs</option>
<option value="Male piglets">Male piglets</option>
<option value="Female piglets">Female piglets</option>
</select></td>
<select id="form_pulldown" ref={r_pb7} onChange={e=> setpigbreed7(e.currentTarget.value)}>
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
<option value="Weaner">Weaner and Local</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_pn7} onChange={e=> setpigmota7(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality"  />  </div></td> 
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setpig7(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>    
{_adre2(6)}
{_adre(6)}
{_ez(6)}
</tr>
</table>

<table style={_pepig(6)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_pg8} onChange={e=> setpiggender8(e.currentTarget.value)}>
<option value="">Select sex </option>
<option value="Male pigs">Male pigs </option>
<option value="Female pigs">Female pigs</option>
<option value="Male piglets">Male piglets</option>
<option value="Female piglets">Female piglets</option>
</select></td>
<select id="form_pulldown" ref={r_pb8} onChange={e=> setpigbreed8(e.currentTarget.value)}>
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
<option value="Weaner">Weaner and Local</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_pn8} onChange={e=> setpigmota8(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality"  />  </div></td> 
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setpig8(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>    
{_adre2(7)}
{_adre(7)}
{_ez(7)}
</tr>
</table>

<table style={_pepig(7)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_pg9} onChange={e=> setpiggender9(e.currentTarget.value)}>
<option value="">Select sex </option>
<option value="Male pigs">Male pigs </option>
<option value="Female pigs">Female pigs</option>
<option value="Male piglets">Male piglets</option>
<option value="Female piglets">Female piglets</option>
</select></td>
<select id="form_pulldown" ref={r_pb9} onChange={e=> setpigbreed9(e.currentTarget.value)}>
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
<option value="Weaner">Weaner and Local</option>
</select>  
<td id="table_mini" ><div  id="">   <input ref={r_pn9} onChange={e=> setpigmota9(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality"  />  </div></td> 
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setpig9(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>  
{_adre2(8)}
{_adre(8)}
{_ez(8)}
</tr>
</table>

<table style={_pepig(8)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_pg10} onChange={e=> setpiggender10(e.currentTarget.value)}>
<option value="">Select sex </option>
<option value="Male pigs">Male pigs </option>
<option value="Female pigs">Female pigs</option>
<option value="Male piglets">Male piglets</option>
<option value="Female piglets">Female piglets</option>
</select></td>
<select id="form_pulldown"  ref={r_pb10} onChange={e=> setpigbreed10(e.currentTarget.value)}>
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
<option value="Weaner">Weaner and Local</option>
</select>  
<td id="table_mini" ><div  id="">   <input ref={r_pn10} onChange={e=> setpigmota10(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality"  />  </div></td> 
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setpig10(e.currentTarget.value)} id="mini_box3" type='number' min="0"/>  </div></td>  
{_adre2(9)}
{_adre(9)}
{_ez(9)}
</tr>
</table>

<table style={_pepig(9)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_pg11} onChange={e=> setpiggender11(e.currentTarget.value)}>
<option value="">Select sex </option>
<option value="Male pigs">Male pigs </option>
<option value="Female pigs">Female pigs</option>
<option value="Male piglets">Male piglets</option>
<option value="Female piglets">Female piglets</option>
</select></td>
<select id="form_pulldown" ref={r_pb11} onChange={e=> setpigbreed11(e.currentTarget.value)}>
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
<option value="Weaner">Weaner and Local</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_pn11} onChange={e=> setpigmota11(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality"  />  </div></td> 
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setpig11(e.currentTarget.value)} id="mini_box3" type='number' min="0"/>  </div></td>    
<td style={{width:"45px"}} ></td>
{_adre(10)}
{_ez(10)}
</tr>
</table>

<table style={_pepig(10)}>
<tr >
<td id="table_pro" >  </td>

<td id="table_mini" >  
<select id="form_pulldown" ref={r_pg12} onChange={e=> setpiggender12(e.currentTarget.value)}>
<option value="">Select sex </option>
<option value="Male pigs">Male pigs </option>
<option value="Female pigs">Female pigs</option>
<option value="Male piglets">Male piglets</option>
<option value="Female piglets">Female piglets</option>
</select></td>
<select id="form_pulldown" ref={r_pb12} onChange={e=> setpigbreed12(e.currentTarget.value)}>
<option value="">Select breed</option>
<option value="Hybrid">Hybrid</option>
<option value="Weaner">Weaner</option>
<option value="Regular">Regular</option>
<option value="Weaner">Weaner and Local</option>
</select>
<td id="table_mini" ><div  id="">   <input ref={r_pn12} onChange={e=> setpigmota12(e.currentTarget.value)} id="mini_box3" type='number' min="0" placeholder="Mortality" />  </div></td> 
<td id="table_mini" ><div  id="">   <input ref={r_gn1} onChange={e=> setpig12(e.currentTarget.value)} id="mini_box3" type='number' min="0"  />  </div></td>    
{_adre(11)}
{_ez(11)}
</tr>
</table>

<div id="inpthader" >Total mortality : {pigmota1}</div>{
parseInt( rmo(pigmota1) )+
parseInt( rmo(pigmota2) )+
parseInt( rmo(pigmota3) )+
parseInt( rmo(pigmota4) )+
parseInt( rmo(pigmota5) )+
parseInt( rmo(pigmota6) )+
parseInt( rmo(pigmota7) )+
parseInt( rmo(pigmota8) )+
parseInt( rmo(pigmota9) )+
parseInt( rmo(pigmota10) )+
parseInt( rmo(pigmota11) )+
parseInt( rmo(pigmota12) )
}

<div><table style={{height:"20px"}} >
  


  </table></div>

<div id="line" ></div>
      <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Livestock Type</th>
        <th id="t1" >Sub-type</th>
        <th id="t1" >Number</th>
        <th id="t1" >Mortality</th>
        </tr>




<tr>
<td id="table_mini" > Poultry </td>
<td id="table_mini" > Broilers </td>
<td id="table_mini" ><div  id="">   <input ref={r_broilers} onChange={e=> setbroilers(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </div></td>
<td id="table_mini" ><div  id="">   <input id="mini_box3" type='number' min="0" />  </div></td>
</tr>
<tr>
<td id="table_mini" > </td>
<td id="table_mini" > Village chickens </td>
<td id="table_mini" >  <input ref={r_villchik} onChange={e=> setvillchik(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
<td id="table_mini" ><div  id="">   <input id="mini_box3" type='number' min="0" />  </div></td>
</tr>
<tr>
<td id="table_mini" > </td>
<td id="table_mini" > Layer </td>
<td id="table_mini" >  <input ref={r_lay} onChange={e=> setlay(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
<td id="table_mini" ><div  id="">   <input id="mini_box3" type='number' min="0" />  </div></td>
</tr>
<tr>
<td id="table_mini" >  </td>
<td id="table_mini" >  Guinea fowls </td>
<td id="table_mini" >  <input ref={r_guinef} onChange={e=> setguinef(e.currentTarget.value)} id="mini_box3" type='number' min="0" /> </td>
<td id="table_mini" ><div  id="">   <input id="mini_box3" type='number' min="0" />  </div></td>
</tr>
<tr>
<td id="table_mini" >  </td>
<td id="table_mini" >  Turkey </td>
<td id="table_mini" > <input ref={r_turk} onChange={e=> setturk(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
<td id="table_mini" ><div  id="">   <input id="mini_box3" type='number' min="0" />  </div></td>
</tr>
<tr>
<td id="table_mini" >  </td>
<td id="table_mini" >  Geese </td>
<td id="table_mini" > <input ref={r_gees} onChange={e=> setgees(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
<td id="table_mini" ><div  id="">   <input id="mini_box3" type='number' min="0" />  </div></td>
</tr>
<tr>
<td id="table_mini" >  </td>
<td id="table_mini" > Ducks </td>
<td id="table_mini" > <input ref={r_duck} onChange={e=> setduck(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
<td id="table_mini" ><div  id="">   <input id="mini_box3" type='number' min="0" />  </div></td>
</tr>
<tr>
<td id="table_mini" >  </td>
<td id="table_mini" > Quails </td>
<td id="table_mini" > <input ref={r_quauils} onChange={e=> setquauils(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
<td id="table_mini" ><div  id="">   <input id="mini_box3" type='number' min="0" />  </div></td>
</tr>


</table>



      </div>


      </div>


      </div>
       
      <div id="p_save" >
        <div id="save" onClick={e=>  ifnot()} >Submit</div></div>
</div>





  </div>

  )
}

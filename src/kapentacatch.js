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

export default function Kapentacatch(i) {
   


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


const [isna, setisna] = useState("")
const [zost, setzost] = useState("")
const [mins, setmins] = useState("")
const [lofv, setlofv] = useState("")
const [sday, setsday] = useState("")
const [rurn, setrurn] = useState("")
const [None, setNone] = useState("")
const [noquc, setnoquc] = useState("")
const [dtco, setdtco] = useState("")
const [dtch, setdtch] = useState("")
const [aila, setaila] = useState("")
const [wtvu1, setwtvu1] = useState("")
const [wtvu2, setwtvu2] = useState("")
const [wtvu3, setwtvu3] = useState("")
const [wtvu4, setwtvu4] = useState("")
const [wtvu5, setwtvu5] = useState("")
const [wtvu6, setwtvu6] = useState("")
const [wtvu7, setwtvu7] = useState("")
const [wtvu8, setwtvu8] = useState("")
const [hcmo, sethcmo] = useState("")
const [adsf, setadsf] = useState("")
const [fnt, setfnt] = useState("")
const [fet, setfet] = useState("")
const [hols, sethols] = useState("")
const [sult, setsult] = useState("")
const [unlt, setunlt] = useState("")
const [ms21, setms21] = useState("")
const [ms22, setms22] = useState("")
const [ms23, setms23] = useState("")
const [ms24, setms24] = useState("")
const [ms25, setms25] = useState("")
const [wtofgea, setwtofgea] = useState("")
const [hmfishg, sethmfishg] = useState("")
const [numofhul, setnumofhul] = useState("")
const [hldu, sethldu] = useState("")
const [howl, sethowl] = useState("")
const [wtfg, setwtfg] = useState("")
const [hmfg, sethmfg] = useState("")
const [nohl, setnohl] = useState("")
const [mesi, setmesi] = useState("")
const [tone, settone] = useState("")
const [sizn, setsizn] = useState("")
const [ntlt, setntlt] = useState("")
const [ntht, setntht] = useState("")
const [ntdi, setntdi] = useState("")
const [tofk, settofk] = useState("")
const [tofc, settofc] = useState("")
const [tofb, settofb] = useState("")
const [tofk1, settofk1] = useState("")
const [tofc1, settofc1] = useState("")
const [tofb1, settofb1] = useState("")
const [lofb, setlofb] = useState("")
const [wwof, setwwof] = useState("")
const [hofc, sethofc] = useState("")

const r_isna = useRef("")
const r_zost = useRef("")
const r_mins = useRef("")
const r_lofv = useRef("")
const r_rurn = useRef("")
const r_ssro = useRef("")
const r_noquc = useRef("")
const r_sday = useRef("")
const r_dtco = useRef("")
const r_dtch = useRef("")
const r_aila = useRef("")
const r_wtvu1 = useRef("")
const r_wtvu2 = useRef("")
const r_wtvu3 = useRef("")
const r_wtvu4 = useRef("")
const r_wtvu5 = useRef("")
const r_wtvu6 = useRef("")
const r_wtvu7 = useRef("")
const r_wtvu8 = useRef("")
const r_hcmo = useRef("")
const r_adsf = useRef("")
const r_fnt = useRef("")
const r_fet = useRef("")
const r_hols = useRef("")
const r_sult = useRef("")
const r_unlt = useRef("")
const r_ms21 = useRef("")
const r_ms22 = useRef("")
const r_ms23 = useRef("")
const r_ms24 = useRef("")
const r_ms25 = useRef("")
const r_wtofgea = useRef("")
const r_hmfishg = useRef("")
const r_numofhul = useRef("")
const r_wtfg = useRef("")
const r_hmfg = useRef("")
const r_nohl = useRef("")
const r_mesi = useRef("")
const r_tone = useRef("")
const r_sizn = useRef("")
const r_ntlt = useRef("")
const r_ntht = useRef("")
const r_ntdi = useRef("")
const r_tofk = useRef("")
const r_tofc = useRef("")
const r_tofb = useRef("")
const r_tofk1 = useRef("")
const r_tofc1 = useRef("")
const r_tofb1 = useRef("")
const r_lofb = useRef("")
const r_wwof = useRef("")
const r_hofc = useRef("")



const [vaccine, setvaccine] = useState("")
const [today, settoday] = useState("")


const pre_today  = new Date()

   useEffect(() => { 
    settoday(pre_today.toLocaleDateString());
    }, [])

 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }

function clearform(){
}



 function update() {
  socket.emit("remote","Update")
 }
 

function clearform(){
    r_isna.current.value = ""
    r_zost.current.value = ""
    r_mins.current.value = ""
    r_lofv.current.value = ""
    r_rurn.current.value = ""
    r_ssro.current.value = ""
    r_sday.current.value = ""
    r_noquc.current.value = ""
    r_dtco.current.value = ""
    r_dtch.current.value = ""
    r_aila.current.value = ""
    r_wtvu1.current.value = ""
    r_wtvu2.current.value = ""
    r_wtvu3.current.value = ""
    r_wtvu4.current.value = ""
    r_wtvu5.current.value = ""
    r_wtvu6.current.value = ""
    r_wtvu7.current.value = ""
    r_wtvu8.current.value = ""
    r_hcmo.current.value = ""
    r_adsf.current.value = ""
    r_fnt.current.value = ""
    r_fet.current.value = ""
    r_hols.current.value = ""
    r_sult.current.value = ""
    r_unlt.current.value = ""
    r_ms21.current.value = ""
    r_ms22.current.value = ""
    r_ms23.current.value = ""
    r_ms24.current.value = ""
    r_ms25.current.value = ""
    r_wtofgea.current.value = ""
    r_hmfishg.current.value = ""
    r_numofhul.current.value = ""
    r_wtfg.current.value = ""
    r_hmfg.current.value = ""
    r_nohl.current.value = ""
    r_mesi.current.value = ""
    r_tone.current.value = ""
    r_sizn.current.value = ""
    r_ntlt.current.value = ""
    r_ntht.current.value = ""
    r_ntdi.current.value = ""
    r_tofk.current.value = ""
    r_tofc.current.value = ""
    r_tofb.current.value = ""
    r_tofk1.current.value = ""
    r_tofc1.current.value = ""
    r_tofb1.current.value = ""
    r_lofb.current.value = ""
    r_wwof.current.value = ""
    r_hofc.current.value = ""
}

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
    isna:isna,
    zost:zost,
    mins:mins,
    lofv:lofv,
    rurn:rurn,
    None:None,
    noquc:noquc,
    dtco:dtco,
    dtch:dtch,
    aila:aila,
    wtvu1:wtvu1,
    wtvu2:wtvu2,
    wtvu3:wtvu3,
    wtvu4:wtvu4,
    wtvu5:wtvu5,
    wtvu6:wtvu6,
    wtvu7:wtvu7,
    wtvu8:wtvu8,
    hcmo:hcmo,
    adsf:adsf,
    fnt:fnt,
    fet:fet,
    hols:hols,
    sult:sult,
    unlt:unlt,
    ms21:ms21,
    ms22:ms22,
    ms23:ms23,
    ms24:ms24,
    ms25:ms25,
    wtofgea:wtofgea,
    hmfishg:hmfishg,
    numofhul:numofhul,
    hldu:hldu,
    howl:howl,
    wtfg:wtfg,
    hmfg:hmfg,
    nohl:nohl,
    mesi:mesi,
    tone:tone,
    sizn:sizn,
    ntlt:ntlt,
    ntht:ntht,
    ntdi:ntdi,
    tofk:tofk,
    tofc:tofc,
    tofb:tofb,
    tofk1:tofk1,
    tofc1:tofc1,
    tofb1:tofb1,
    lofb:lofb,
    wwof:wwof,
    hofc:hofc,
    id:Codegen()
}


  function Clearmem() {
  setisna("")
  setzost("")
  setmins("")
  setlofv("")
  setrurn("")
  setNone("")
  setnoquc("")
  setdtco("")
  setsday("")
  setdtch("")
  setaila("")
  setwtvu1("")
  setwtvu2("")
  setwtvu3("")
  setwtvu4("")
  setwtvu5("")
  setwtvu6("")
  setwtvu7("")
  setwtvu8("")
  sethcmo("")
  setadsf("")
  setfnt("")
  setfet("")
  sethols("")
  setsult("")
  setunlt("")
  setms21("")
  setms22("")
  setms23("")
  setms24("")
  setms25("")
  setwtofgea("")
  sethmfishg("")
  setnumofhul("")
  sethldu("")
  sethowl("")
  setwtfg("")
  sethmfg("")
  setnohl("")
  setmesi("")
  settone("")
  setsizn("")
  setntlt("")
  setntht("")
  setntdi("")
  settofk("")
  settofc("")
  settofb("")
  settofk1("")
  settofc1("")
  settofb1("")
  setlofb("")
  setwwof("")
  sethofc("")
  }


  function ifnot() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(w ===""){i._msg("please select ward")}else
      
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(dtch===""){i._msg("Please enter missing field")}else{send()}
  }



function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/kapentacatch/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);Clearmem();clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 

 
 

 {/*-------------------------------------------------------------------------------------------------------------*/}
 
  const [comnote, setcomnote] = useState("")
  const [comtrans, setcomtrans] = useState("mini")
  const r_comt = useRef("")
 
 const sendcmt = {
   module:"Kapenta catch",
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


    <div id="form_header" > Kapenta catch </div>
  <div id="dual_form" >

  <div id="form_dyn" >
  <div id="div_sep">
                          <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
          <div id="corrds" onClick={e=> i.get_geo() /*setscr(2)*/} >Generate Coordinate</div>
          <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
          <div style={{height:"10px"}} ></div>



  
  <div style={{height:"20px"}} ></div>
  <div id="line" ></div>
  <div style={{height:"20px"}} ></div>
            <div id="inpthader" >Fishery Name</div>
            <div id="form_input_div" > <input ref={r_isna} onChange={e=> setisna(e.currentTarget.value)}   id="form_input" type='text' placeholder="" />  </div>
            <div id="inpthader" >Zone/Stratum</div>
            <div id="form_input_div" > <input ref={r_zost} onChange={e=> setzost(e.currentTarget.value)}   id="form_input" type='text' placeholder="" />  </div>
            <div id="inpthader" >Minor Stratum</div>
            <div id="form_input_div" > <input ref={r_mins} onChange={e=> setmins(e.currentTarget.value)}  id="form_input" type='text' placeholder="" />  </div>
            <div id="inpthader" >Sample Code No</div>
            <div id="form_input_div" > <input  id="form_input" type='text' placeholder="" value={Codegen()} />  </div>
            <div id="inpthader" >Location/Fishing Village</div>
            <div id="form_input_div" > <input ref={r_lofv} onChange={e=> setlofv(e.currentTarget.value)}   id="form_input" type='text' placeholder="" />  </div>
            <div id="inpthader" >Survey day</div>
      <select ref={r_rurn} onChange={e=> setsday(e.currentTarget.value)}  id="form_pulldown" >
            <option value="">select Survey Day</option> 
            <option value="Day 1">Day 1</option> 
            <option value="Day 2">Day 2</option> 
            <option value="Day 3">Day 3</option> 
            </select >
            <div style={{height:"10px"}} ></div>
            <div id="inpthader" >Survey Round</div>

      <select ref={r_rurn} onChange={e=> setrurn(e.currentTarget.value)}  id="form_pulldown" >
            <option value="">select Survey Round</option> 
            <option value="Hot-Wet (December-April)">Hot-Wet (December-April)</option> 
            <option value="Cold-Dry (May- July)">Cold-Dry (May- July)</option> 
            <option value="Hot-Dry (August-November)">Hot-Dry (August-November)</option> 
            </select >
            <div style={{height:"20px"}} ></div>


  <div id="inpthader1_b"  > ASSIGNMENT RECORD </div>
      <div id="line" ></div>
            <div id="inpthader" >Name of Enumerator</div>
            <div id="form_input_div" > <input ref={r_ssro} onChange={e=> setNone(e.currentTarget.value)}   id="form_input" type='text' placeholder="" />  </div>
            <div id="inpthader" >Name of Quality Controller</div>
            <div id="form_input_div" > <input ref={r_noquc} onChange={e=> setnoquc(e.currentTarget.value)}   id="form_input" type='text' placeholder="" />  </div>
                  <div id="inpthader"  >Date completed </div>
          <div id="sub_multi" ><input ref={r_dtco} onChange={e=> setdtco(e.currentTarget.value)}   id="date_input" type="date" /></div>
  <div style={{height:"10px"}} ></div>
                  <div id="inpthader"  >Date checked</div>
          <div id="sub_multi" ><input ref={r_dtch} onChange={e=> setdtch(e.currentTarget.value)}   id="date_input" type="date" /></div>
          



            <div style={{height:"20px"}} ></div>
  <div id="inpthader1_b"  > RECORD OF LANDINGS OF FISH AND LOCAL BOATS </div>
      <div id="line" ></div>
          
      <select ref={r_aila} onChange={e=> setaila(e.currentTarget.value)}  id="form_pulldown" >
            <option value="">All incoming landings</option> 
            <option value="Hot-Wet (December-April)">--------</option>  
            </select >
    
  <div style={{height:"20px"}} ></div>
            <div id="inpthader1_b" >What Type of vessel did you use? </div>
  <div id="line" ></div>
  <div style={{height:"10px"}} ></div>
            <div id="inpthader"  > <input ref={r_wtvu1} onClick={e=> setwtvu1(e.currentTarget.value)}  type="checkbox" name="vessel" /> Rig  </div>
            <div id="inpthader"  > <input ref={r_wtvu2} onClick={e=> setwtvu1(e.currentTarget.value)}  type="checkbox" name="vessel" /> Fibre boat  </div>
            <div id="inpthader"  > <input ref={r_wtvu3} onClick={e=> setwtvu1(e.currentTarget.value)}  type="checkbox" name="vessel" /> Fibre boat + engine </div>
            <div id="inpthader"  > <input ref={r_wtvu4} onClick={e=> setwtvu1(e.currentTarget.value)}  type="checkbox" name="vessel" /> Plank boat  </div>
            <div id="inpthader"  > <input ref={r_wtvu5} onClick={e=> setwtvu1(e.currentTarget.value)}  type="checkbox" name="vessel" /> Plank boat + engine  </div>
            <div id="inpthader"  > <input ref={r_wtvu6} onClick={e=> setwtvu1(e.currentTarget.value)}  type="checkbox" name="vessel" /> Metal Boat  </div>
            <div id="inpthader"  > <input ref={r_wtvu7} onClick={e=> setwtvu1(e.currentTarget.value)}  type="checkbox" name="vessel" /> Metal boat + engine  </div>
            <div id="inpthader"  > <input ref={r_wtvu8} onClick={e=> setwtvu1(e.currentTarget.value)}  type="checkbox" name="vessel" /> Dugout boat  </div>
  <div style={{height:"20px"}} ></div>
            
            <div id="inpthader" >How many crew members were on the boat?</div>
            <div id="form_input_div" > <input ref={r_hcmo} onChange={e=> sethcmo(e.currentTarget.value)}   id="form_input" type='number' min="0" placeholder="" />  </div>
            <div id="inpthader" >On average, how many days do you spend fishing in a month?</div>
            <div id="form_input_div" > <input ref={r_adsf} onChange={e=> setadsf(e.currentTarget.value)}   id="form_input" type='number' min="0" placeholder="" />  </div>
            <div id="inpthader" >Fishing Start time</div>
            <div id="form_input_div" > <input ref={r_fnt} onChange={e=> setfnt(e.currentTarget.value)}   id="form_input" type='time' placeholder="" />  </div>
            <div id="inpthader" >Fishing End time</div>
            <div id="form_input_div" > <input ref={r_fet} onChange={e=> setfet(e.currentTarget.value)}   id="form_input" type='time' placeholder="" />  </div>
            <div id="inpthader" >How many light stands did you use?</div>
            <div id="form_input_div" > <input ref={r_hols} onChange={e=> sethols(e.currentTarget.value)}   id="form_input" type='text' placeholder="" />  </div>
            <div id="inpthader" >What type of Lights did you use?</div>
  <div style={{height:"10px"}} ></div>
            <div id="inpthader"  > <input ref={r_sult} onChange={e=> setsult(e.currentTarget.value)}  type="checkbox" name="ltyp" /> Surface lights  </div>
            <div id="inpthader"  > <input ref={r_unlt} onChange={e=> sethowl(e.currentTarget.value)}  type="checkbox" name="ltyp" /> Underwater light  </div>
  <div style={{height:"20px"}} ></div>
            <div id="inpthader" >How many lights did you use</div>
            <div id="form_input_div" > <input ref={r_wtofgea} onChange={e=> setwtfg(e.currentTarget.value)}   id="form_input" type='number' min="0" placeholder="" />  </div>
            <div id="inpthader" >What are the Watts? </div>
            <div id="form_input_div" > <input ref={r_hmfishg} onChange={e=> setunlt(e.currentTarget.value)}   id="form_input" type='number' min="0" placeholder="" />  </div>


            <div id="inpthader1_b" >Fishing gear</div>
            <div id="inpthader" >What type of fishing gear did you use? </div>
            <div id="form_input_div" > <input ref={r_wtofgea} onChange={e=> setwtofgea(e.currentTarget.value)}   id="form_input" type='taxt' placeholder="" />  </div>
            <div id="inpthader" >How many fishing gears did you use?  </div>
            <div id="form_input_div" > <input ref={r_hmfishg} onChange={e=> sethmfishg(e.currentTarget.value)}   id="form_input" type='number' min="0" placeholder="" />  </div>
            <div id="inpthader" >Number of  Hauls  </div>
            <div id="form_input_div" > <input ref={r_numofhul} onChange={e=> setnumofhul(e.currentTarget.value)}   id="form_input" type='number' min="0" placeholder="" />  </div>

            <div id="inpthader1_b" >Mesh Size </div>
            <div id="inpthader"  > <input ref={r_ms21} onChange={e=> setms21("21")}  type="radio" name="net" /> 21  </div>
            <div id="inpthader"  > <input ref={r_ms22} onChange={e=> setms22("22")}  type="radio" name="net" /> 22  </div>
            <div id="inpthader"  > <input ref={r_ms23} onChange={e=> setms23("23")}  type="radio" name="net" /> 23  </div>
            <div id="inpthader"  > <input ref={r_ms24} onChange={e=> setms24("24")}  type="radio" name="net" /> 24  </div>
            <div id="inpthader"  > <input ref={r_ms25} onChange={e=> setms25("25")}   type="radio" name="net" /> 25  </div>
  <div style={{height:"20px"}} ></div>

            
            <div id="inpthader1_b" >Type of Net</div>
            <div id="inpthader"  > <input ref={r_wtfg} onChange={e=> sethldu(e.currentTarget.value)}  type="checkbox" name="vessel" /> Purse Seine  </div>
            <div id="inpthader"  > <input ref={r_hmfg} onChange={e=> sethmfg(e.currentTarget.value)}  type="checkbox" name="vessel" /> Mutobi  </div>
            <div id="inpthader"  > <input ref={r_nohl} onChange={e=> setnohl(e.currentTarget.value)}  type="checkbox" name="vessel" /> Beach Seine  </div>
            <div id="inpthader"  > <input ref={r_mesi} onChange={e=> setmesi(e.currentTarget.value)}  type="checkbox" name="vessel" /> Mosquito net  </div>
            <div id="inpthader"  > <input ref={r_tone} onChange={e=> settone(e.currentTarget.value)}  type="checkbox" name="vessel" /> Ring net   </div>
  <div style={{height:"20px"}} ></div>
            <div id="inpthader" >Size (mm)</div>
            <div id="form_input_div" > <input ref={r_sizn} onChange={e=> setsizn(e.currentTarget.value)}   id="form_input" type='number' min="0" placeholder="" />  </div>
            <div id="inpthader" >Net Length</div>
            <div id="form_input_div" > <input ref={r_ntlt} onChange={e=> setntlt(e.currentTarget.value)}   id="form_input" type='number' min="0" placeholder="" />  </div>
            <div id="inpthader" >Net Height</div>
            <div id="form_input_div" > <input ref={r_ntht} onChange={e=> setntht(e.currentTarget.value)}   id="form_input" type='number' min="0" placeholder="" />  </div>
            <div id="inpthader" >Net Diameter</div>
            <div id="form_input_div" > <input ref={r_ntdi} onChange={e=> setntdi(e.currentTarget.value)}   id="form_input" type='number' min="0" placeholder="" />  </div>
            
            
            <div style={{height:"20px"}} ></div>
            <div id="inpthader1_b"  > Fish Landings </div> 
            <div id="line" ></div>
  <div style={{height:"20px"}} ></div>

            <div id="inpthader1_b" >Type of fish landed (Kapenta/ Chisense/Other By-catch)</div>
  <div style={{height:"10px"}} ></div>
            <div id="inpthader"  > <input ref={r_tofk1} onChange={e=> settofk1(e.currentTarget.value)}  type="checkbox" name="vessel" /> Kapenta   <input ref={r_tofk} onChange={e=> settofk(e.currentTarget.value)}  placeholder="Weight" id="mini_box3" type='number' min="0" />  </div>
            <div id="inpthader"  > <input ref={r_tofc1} onChange={e=> settofc1(e.currentTarget.value)}  type="checkbox" name="vessel" /> Chisense  <input ref={r_tofc} onChange={e=> settofc(e.currentTarget.value)}  placeholder="Weight" id="mini_box3" type='number' min="0" />   </div>
            <div id="inpthader"  > <input ref={r_tofb1} onChange={e=> settofb1(e.currentTarget.value)}  type="checkbox" name="vessel" /> By-Catch  <input ref={r_tofb} onChange={e=> settofb(e.currentTarget.value)}  placeholder="Weight" id="mini_box3" type='number' min="0" />   </div>
  <div style={{height:"20px"}} ></div>

            <div id="inpthader" >List of Other By-catch</div>
            <div id="form_input_div" > <input ref={r_lofb} onChange={e=> setlofb(e.currentTarget.value)}   id="form_input" type='number' min="0" placeholder="" />  </div>
            <div id="inpthader" >What is the weight of the fish in kgs?</div>
            <div id="form_input_div" > <input ref={r_wwof} onChange={e=> setwwof(e.currentTarget.value)}   id="form_input" type='number' min="0" placeholder="" />  </div>
            <div id="inpthader" >How many fishes have been caught?</div>
            <div id="form_input_div" > <input ref={r_hofc} onChange={e=> sethofc(e.currentTarget.value)}   id="form_input" type='number' min="0" placeholder="" />  </div>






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

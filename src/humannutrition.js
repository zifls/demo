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

export default function Humannutrition(i) {
   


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

const [Dyndate, setDyndate] = useState("")
const [fPeriod, setfPeriod] = useState("")
const [tPeriod, settPeriod] = useState("")
const [mon, setmon] = useState("")
const [hn, sethn] = useState("")
const [af, setaf] = useState("")
const [am, setam] = useState("")
const [yf, setyf] = useState("")
const [ym, setym] = useState("")
const [pw, setpw] = useState("")
const [bw, setbw] = useState("")
const [cu, setcu] = useState("")


const [vaccine, setvaccine] = useState("")


useEffect(() => { 
 //const tf = new Intl.DateTimeFormat("es-sp", {dateStyle:"short"})
 //setDyndate( tf.format(new Date()) )
  }, [])

  const r_fPeriod = useRef("")
  const r_tPeriod = useRef("")
  const r_mon = useRef("")
  const r_hn = useRef("")
  const r_af = useRef("")
  const r_am = useRef("")
  const r_yf = useRef("")
  const r_ym = useRef("")
  const r_pw = useRef("")
  const r_bw = useRef("")
  const r_cu = useRef("")


 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _hn(i) { if(hn.length){ return({display:"block"}) }else{ return({display:"none"})} }

function clearform(){
    r_fPeriod.current.value = ""
    r_tPeriod.current.value = ""
    r_mon.current.value = ""
    r_hn.current.value = ""
    r_af.current.value = ""
    r_am.current.value = ""
    r_yf.current.value = ""
    r_ym.current.value = ""
    r_pw.current.value = ""
    r_bw.current.value = ""
    r_cu.current.value = ""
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
    Dyndate:Dyndate,
    fPeriod:fPeriod,
    tPeriod:tPeriod,
    mon:mon,
    hn:hn,
    af:af,
    am:am,
    yf:yf,
    ym:ym,
    pw:pw,
    bw:bw,
    cu:cu,
    id:Codegen()
}


  function Clearmem() {
    setDyndate("")
    setfPeriod("")
    settPeriod("")
    setmon("")
    sethn("")
    setaf("")
    setam("")
    setyf("")
    setym("")
    setpw("")
    setbw("")
    setcu("")
  }


  function ifnot() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(w ===""){i._msg("please select ward")}else
    
    if(fPeriod===""){i._msg("Please enter missing field")}else
    if(tPeriod===""){i._msg("Please enter missing field")}else
    if(mon===""){i._msg("Please enter missing field")}else
    if(hn===""){i._msg("Please enter missing field")}else
    if(af===""){i._msg("Please enter missing field")}else
    if(am===""){i._msg("Please enter missing field")}else
    if(yf===""){i._msg("Please enter missing field")}else
    if(ym===""){i._msg("Please enter missing field")}else
    if(pw===""){i._msg("Please enter missing field")}else
    if(bw===""){i._msg("Please enter missing field")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(cu===""){i._msg("Please enter missing field")}else{send()}
  }


 function update() {
  socket.emit("remote","Update")
 }

 
function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/humannutrition/add/",senditem)
  .then(function (res){ i.setpopi(0);clearform();setscr(1); update();Clearmem();clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 

 function inidate() {
  const now_date = new Date
  const f = new Intl.DateTimeFormat("es-sp", {dateStyle:"short"})
  return(f.format(now_date))
 }

function _pick_Date() {
  const Dselect = document.getElementById("sub_date")
  Dselect.focus()
}



{/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"Human Nutrition",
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

    <div id="form_header" > Human Nutrition </div>
  <div id="dual_form" >
  <div id="form_dyn" >     
    <div id="div_sep" >
              
              <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
          <div id="corrds" onClick={e=> i.get_geo() /*setscr(2)*/} >Generate Coordinate</div>
          <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
          <div style={{height:"10px"}} ></div>

                <div id="inpthader" > Date of Data collection </div>
                <div style={{height:"10px"}} ></div>
              <div style={{fontSize:"12px"}} >Date: {inidate()}</div>
              <div style={{height:"10px"}} ></div>


                <div style={{height:"10px"}} ></div>
                <div id="" style={{display:"none"} } onClick={e=> _pick_Date()} > {Dyndate.substring(8,10)}-{Dyndate.substring(5,7)}-{Dyndate.substring(0,4)}
                  <input  onChange={e=> setDyndate(e.currentTarget.value)} id="sub_date" type="date"  datatype='' placeholder=""  />  </div>
                  <div style={{height:"10px"}} ></div>


                  <div style={{height:"10px"}} ></div>
      <div id="inpthader1_b"  >Reporting Period </div>
      <div id="line" ></div>
<div style={{height:"20px"}} ></div>
<div id="inpthader" >From</div>
<div id="form_input_div" > <input id="form_input" type='date' placeholder=""  ref={r_fPeriod} onChange={e=> setfPeriod(e.currentTarget.value)} />  </div>
<div id="inpthader" >to </div>
<div id="form_input_div" > <input id="form_input" type='date' placeholder=""  ref={r_tPeriod} onChange={e=> settPeriod(e.currentTarget.value)} />  </div>


      <div id="inpthader" > Marketing Officer's Name </div>
      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_mon} onChange={e=> setmon(e.currentTarget.value)} />  </div>

      
<select id="form_pulldown"  ref={r_hn} onChange={e=> sethn(e.currentTarget.value)} >
<option value="" > Select Nutrition group </option>
<option value="Number of cooking demonstrations conducted " > Number of cooking demonstrations conducted  </option>
<option value="Number of farmers trained " > Number of farmers trained  </option>
<option value="Number of fisheries and nutrition marketing trainings conducted" > Number of fisheries and nutrition marketing trainings conducted </option>
<option value="Number of cooperatives linked to school feeding program " > Number of cooperatives linked to school feeding program  </option>
<option value="Number of staff trained in food and nutrition" > Number of staff trained in food and nutrition </option>
<option value="Number of households trained in food processing, preservation and storage." > Number of households trained in food processing, preservation and storage. </option>
<option value="Number of households trained in post harvest management" > Number of households trained in post harvest management </option>
<option value="Number of monitoring visits " > Number of monitoring visits  </option>
<option value="Number of radio and tv productions " > Number of radio and tv productions  </option>
<option value="Number of women and children consuming milk and dairy products " > Number of women and children consuming milk and dairy products  </option>
<option value="Number of women and children consuming fish" > Number of women and children consuming fish </option>
<option value="Number of women and children consuming  eggs" > Number of women and children consuming  eggs </option>
<option value="Number of women and children consumingmeat products" > Number of women and children consumingmeat products </option>
<option value="Number of farmers adopting Post harvest pratices ()" > Number of farmers adopting Post harvest pratices () </option>
<option value="Number of savings groups formed." > Number of savings groups formed. </option>
</select>
      

      <div style={_hn()} >
      <div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  > Number of cooking demonstrations conducted </div>
            <div id="line" ></div>
            <div style={{height:"20px"}} ></div>
            <div id="inpthader" > Adult Female (Above 35)  </div>
            <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""  ref={r_af} onChange={e=> setaf(e.currentTarget.value)} />  </div>
            <div id="inpthader" > Adult male (Above 35)  </div>
            <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""   ref={r_am} onChange={e=> setam(e.currentTarget.value)} />  </div>                 
            <div id="inpthader" > Youth Female (18 - 35)  </div>
            <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""   ref={r_yf} onChange={e=> setyf(e.currentTarget.value)}/>  </div>
            <div id="inpthader" > Youth Male (18 - 35)  </div>
            <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""  ref={r_ym} onChange={e=> setym(e.currentTarget.value)} />  </div>
            <div id="inpthader" > Pregnant Women  </div>
            <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""   ref={r_pw} onChange={e=> setpw(e.currentTarget.value)}/>  </div>
            <div id="inpthader" > Breastfeeding Women  </div>
            <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""   ref={r_bw} onChange={e=> setbw(e.currentTarget.value)}/>  </div>
            <div id="inpthader" > children under 2 years  </div>
            <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""   ref={r_cu} onChange={e=> setcu(e.currentTarget.value)}/>  </div>
</div>

  
          </div>
        
      </div>


    </div>


    <div id="p_save"  >
    <div id="save" onClick={e=>  ifnot()} >Submit</div>
    </div>

    <div style={{height:"30px"}} ></div>
</div>


{/*---------------------------------------------------------------------------------------------*/}


  </div>

  )
}

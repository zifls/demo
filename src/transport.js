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
   
export default function Transport(i) {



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
const [other, setother] = useState("")


const [user, setuser] = useState("")

const [Date, setDate] = useState("")
const [Runner, setRunner] = useState("")
const [Runnernd, setRunnernd] = useState("")
const [ftp, setftp] = useState("")
const [opro, setopro] = useState("")
const [mov, setmov] = useState("")
const [movr, setmovr] = useState("")
const [mob, setmob] = useState("")
const [mobr, setmobr] = useState("")
const [trk, settrk] = useState("")
const [trkr, settrkr] = useState("")
const [bot, setbot] = useState("")
const [botr, setbotr] = useState("")
const [byc, setbyc] = useState("")
const [bycr, setbycr] = useState("")
const [trc, settrc] = useState("")
const [trcr, settrcr] = useState("")
const [oth, setoth] = useState("")
const [NonRunner, setNonRunner] = useState("")
const [Comment, setComment] = useState("")


  const r_Date = useRef("")
  const r_Runner = useRef("")
  const r_Runnernd = useRef("")
  const r_ftp = useRef("")
  const r_opro = useRef("")
  const r_mov = useRef("")
  const r_movr = useRef("")
  const r_mob = useRef("")
  const r_mobr = useRef("")
  const r_trk = useRef("")
  const r_trkr = useRef("")
  const r_bot = useRef("")
  const r_botr = useRef("")
  const r_byc = useRef("")
  const r_bycr = useRef("")
  const r_trc = useRef("")
  const r_trcr = useRef("")
  const r_oth = useRef("")
  const r_NonRunner = useRef("")
  const r_Comment = useRef("")


 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _fta(i) { if(ftp === "other"){ return({display:"block"}) }else{ return({display:"none"})} }

function clearform() {
   r_Date.current.value = ""
   r_Runner.current.value = ""
   r_Runnernd.current.value = ""
   r_ftp.current.value = ""
   r_opro.current.value = ""
   r_mov.current.value = ""
   r_movr.current.value = ""
   r_mob.current.value = ""
   r_mobr.current.value = ""
   r_trk.current.value = ""
   r_trkr.current.value = ""
   r_bot.current.value = ""
   r_botr.current.value = ""
   r_byc.current.value = ""
   r_bycr.current.value = ""
   r_trc.current.value = ""
   r_trcr.current.value = ""
   r_oth.current.value = ""
   r_NonRunner.current.value = ""
   r_Comment.current.value = ""
}



 
  function ifnot() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(w ===""){i._msg("please select ward")}else

    if(Date===""){i._msg("Please enter missing field")}else
    if(Runner===""){i._msg("Please enter missing field")}else
    if(Runnernd===""){i._msg("Please enter missing field")}else
    if(ftp===""){i._msg("Please enter missing field")}else
    if(mov===""){i._msg("Please enter missing field")}else
    if(movr===""){i._msg("Please enter missing field")}else
    if(mob===""){i._msg("Please enter missing field")}else
    if(mobr===""){i._msg("Please enter missing field")}else
    if(trk===""){i._msg("Please enter missing field")}else
    if(trkr===""){i._msg("Please enter missing field")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(Comment===""){i._msg("Please enter missing field")}else{send()}
  }


function clearmem() {
  setDate("")
  setRunner("")
  setRunnernd("")
  setftp("")
  setopro("")
  setmov("")
  setmovr("")
  setmob("")
  setmobr("")
  settrk("")
  settrkr("")
  setbot("")
  setbotr("")
  setbyc("")
  setbycr("")
  settrc("")
  settrcr("")
  setoth("")
  setNonRunner("")
  setComment("")
}


function inidate() {
  const now_date = new Date
  const f = new Intl.DateTimeFormat("es-sp", {dateStyle:"short"})
  return(f.format(now_date))
 }

function update() {
  socket.emit("remote","Update")
 }

 
 function _Other() {
  if(other==="other"){return({display:"block"})}else{return({display:"none"})}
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
    Date:Date,
    Runner:Runner,
    Runnernd:Runnernd,
    ftp:ftp,
    opro:opro,
    mov:mov,
    movr:movr,
    mob:mob,
    mobr:mobr,
    trk:trk,
    trkr:trkr,
    bot:bot,
    botr:botr,
    byc:byc,
    bycr:bycr,
    trc:trc,
    trcr:trcr,
    oth:oth,
    NonRunner:NonRunner,
    Comment:Comment,
    id:Codegen()
  }


function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/transport/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);clearmem();clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 

 

{/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"Transport",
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
      <div  style={_lscr(1)} >
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
       </div>
       


       <div id="form_header" >Transport</div>
      <div id="dual_form" >
        
      <div id="form_dyn" >
        

<div id="div_sep" >

<div style={{height:"20px"}} ></div>
       
              <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
              <div id="corrds" onClick={e=> i.get_geo() /*setscr(2)*/} >Generate Coordinate</div>
              <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
              <div style={{height:"10px"}} ></div>

                <div id="inpthader" > Date of Data collection </div>
                <div style={{height:"10px"}} ></div>
                  <div id="inpthader" style={{display:"none"}} >Date</div>
          <div id="sub_multi" ><input ref={r_Date} onChange={e=> setDate(e.currentTarget.value)} id="date_input" type="date" /></div>
              <div style={{height:"10px"}} ></div>

              
      <div style={{height:"10px"}} ></div>
      <div id="inpthader1_b"  >Reporting Period </div>
      <div id="line" ></div>
<div style={{height:"20px"}} ></div>
<div id="inpthader" >From</div>
<div id="form_input_div" > <input ref={r_Runner} onChange={e=> setRunner(e.currentTarget.value)} id="form_input" type='date' placeholder="" />  </div>
<div id="inpthader" >to </div>
<div id="form_input_div" > <input ref={r_Runnernd} onChange={e=> setRunnernd(e.currentTarget.value)} id="form_input" type='date' placeholder="" />  </div>

<div id="inpthader" >Name of Facility</div>
<div id="form_input_div" > <input  id="form_input" type='text' placeholder="" />  </div>


<div id="inpthader1_b" >Facility Type</div>
    <select  id="form_pulldown" ref={r_ftp} onChange={e=> setftp(e.currentTarget.value)}  >
    <option value="">Select Facility Type </option> 
    <option value="Province office"> Province office</option> 
          <option value="District office"> District office  </option> 
          <option value="Camp"> Camp </option>
          <option value="Training institute"> Training institute </option>
          <option value="Research center/station"> Research center/station </option>
          <option value="District laboratory"> District laboratory </option>
          <option value="Regional laboratory"> Regional laboratory </option>
          <option value="Slaughter facility"> Slaughter facility </option>
          <option value="Checkpoint">Checkpoint </option>
          <option value="other"> Other (specify) </option>
          </select >
          <div id="form_input_div" style={_fta()} > <input ref={r_Runner} onChange={e=> setopro(e.currentTarget.value)} id="form_input" type='number' min="0" placeholder="" />  </div>
          <div style={{height:"20px"}} ></div>

<div id="inpthader1_b" >Type of Transport</div>

<table style={{width:"100%"}} >
        
        <tr>
        <th id="table_mini" style={{fontSize:"12px"}} >Transport Type</th>
        <th id="table_mini" style={{fontSize:"12px"}} >Runner</th>
        <th id="table_mini" style={{fontSize:"12px"}} >Non-Runner </th>
        </tr>


<tr>
<td id="table_mini" >  motor vehicle  </td>
<td id="table_mini" >  <input ref={r_Runner} onChange={e=> setmov(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td>
<td id="table_mini" >  <input  ref={r_Runner} onChange={e=> setmovr(e.currentTarget.value)}  id="mini_box3" type='number' min="0" /> </td>
</tr>
<tr>
<td id="table_mini" >motor Bikes </td>
<td id="table_mini" >  <input ref={r_Runner} onChange={e=> setmob(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td>
<td id="table_mini" >  <input  ref={r_Runner} onChange={e=> setmobr(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" > Trucks </td>
<td id="table_mini" >  <input ref={r_Runner} onChange={e=> settrk(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td>
<td id="table_mini" >  <input ref={r_Runner} onChange={e=> settrkr(e.currentTarget.value)}  id="mini_box3" type='number' min="0" /> </td>
</tr>
<tr>
<td id="table_mini" > Boats </td>
<td id="table_mini" >  <input ref={r_Runner} onChange={e=> setbot(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td>
<td id="table_mini" > <input  ref={r_Runner} onChange={e=> setbotr(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" > Bicycles </td>
<td id="table_mini" >  <input  ref={r_Runner} onChange={e=> setbyc(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
<td id="table_mini" >   <input  ref={r_Runner} onChange={e=> setbycr(e.currentTarget.value)} id="mini_box3" type='number' min="0" /> </td>
</tr>
<tr>
<td id="table_mini" > Tractord </td>
<td id="table_mini" >  <input  ref={r_Runner} onChange={e=> settrc(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
<td id="table_mini" > <input  ref={r_Runner} onChange={e=> settrcr(e.currentTarget.value)} id="mini_box3" type='number' min="0" /> </td>
</tr>
<tr>
<td id="table_mini" > Other (specify) </td>
</tr>
</table>
          <div id="form_input_div"  > <input ref={r_Runner} onChange={e=> setoth(e.currentTarget.value)} id="form_input" type='number' min="0" placeholder="" />  </div>

          <div id="form_input_div" style={_Other()} > <input ref={r_Runner} onChange={e=> setRunner(e.currentTarget.value)} id="form_input" type='number' min="0" placeholder="" />  </div>
          <div style={{height:"20px"}} ></div>

      <div id="inpthader1_b"  >Transport Utility </div>
<div id="inpthader" >Remarks</div>
<div id="form_input_div2" > <textarea ref={r_Comment} onChange={e=> setComment(e.currentTarget.value)} id="form_input2" type='text' placeholder="Remarks" />  </div>


</div>
<div style={{height:"20px"}} ></div>

      </div>
      </div>

      


      <div id="p_save" >
<div id="save"onClick={e=> ifnot()} > Submit </div></div>


</div>




{/*------------------------------------------------------------------------------------------*/}

  </div>

  )
}

import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';


import loading from './assets/loading.svg';
import './App.css';
import Ward  from './ward.js';
import Codegen from './Codegen.js';
import note from './assets/note.svg';

export default function Capitalprojects(i) {
   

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

const main = useRef("")
const main2 = useRef("")


const [Typeofproject, setTypeofproject] = useState("")
const [Funder, setFunder] = useState("")
const [Amountapproved, setAmountapproved] = useState("")
const [Amountdisbursed, setAmountdisbursed] = useState("")
const [Status, setStatus] = useState("")
const [Remarks, setRemarks] = useState("")
 

 const r_Typeofproject = useRef("")
 const r_Funder = useRef("")
 const r_Amountapproved = useRef("")
 const r_Amountdisbursed = useRef("")
 const r_Status = useRef("")
 const r_Remarks = useRef("")

 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }

function clearform() {
  r_Typeofproject.current.value = ""
  r_Funder.current.value = ""
  r_Amountapproved.current.value = ""
  r_Amountdisbursed.current.value = ""
  r_Status.current.value = ""
  r_Remarks.current.value = ""
}

function clearmem() {
  setTypeofproject("")
  setFunder("")
  setAmountapproved("")
  setAmountdisbursed("")
  setStatus("")
  setRemarks("")
}


  function ifnot() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(w ===""){i._msg("please select ward")}else

    if(Typeofproject===""){i._msg("Please enter missing field")}else
    if(Funder===""){i._msg("Please enter missing field")}else
    if(Amountapproved===""){i._msg("Please enter missing field")}else
    if(Amountdisbursed===""){i._msg("Please enter missing field")}else
    if(Status===""){i._msg("Please enter missing field")}else
    if(Remarks===""){i._msg("Please enter missing field")}else{send()}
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
    Typeofproject:Typeofproject,
    Funder:Funder,
    Amountapproved:Amountapproved,
    Amountdisbursed:Amountdisbursed,
    Status:Status,
    Remarks:Remarks,
}


function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/capitalprojects/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);clearmem();clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 

 {/*-------------------------------------------------------------------------------------------------------------*/}
 
  const [comnote, setcomnote] = useState("")
  const [comtrans, setcomtrans] = useState("mini")
  const r_comt = useRef("")
 
 const sendcmt = {
   module:"Capital projects",
   coment:comnote,
   id:Codegen(),
 
 }
 
 function comm() {
   i.setpopi(1)
   axios.post("https://zmdb.onrender.com/coment/add/",sendcmt)
   .then(function (res){ i.setpopi(0);setcomnote("");r_comt.current.value="";ifin();clear_ward() })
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
       


       <div id="form_header" >Capital projects</div>
<div id="dual_form" >


<div id="form_dyn" >

<div id="div_sep" >
              <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />


<div id="inpthader" >Type of project</div>
<div id="form_input_div" > <input ref={r_Typeofproject} onChange={e=> setTypeofproject(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
<div id="inpthader" >Funder</div>
<div id="form_input_div" > <input ref={r_Funder} onChange={e=> setFunder(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
<div id="inpthader" >Amount approved</div>
<div id="form_input_div" > <input ref={r_Amountapproved} onChange={e=> setAmountapproved(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
<div id="inpthader" >Amount disbursed</div>
<div id="form_input_div" > <input ref={r_Amountdisbursed} onChange={e=> setAmountdisbursed(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
<div id="inpthader" >Status (Complete, Not-complete)</div>
<div id="form_input_div" > <input ref={r_Status} onChange={e=> setStatus(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
   <div style={{height:"15px"}} ></div>
<div id="inpthader" >Remarks</div>
<div id="form_input_div2" > <textarea ref={r_Remarks} onChange={e=> setRemarks(e.currentTarget.value)} id="form_input2" type='text' placeholder="History" />  </div>

</div>
<div style={{height:"20px"}} ></div>

</div>
</div>

      <div id="p_save" >
<div id="save"onClick={e=> ifnot()} > Submit </div></div>


</div>


  </div>

  )
}

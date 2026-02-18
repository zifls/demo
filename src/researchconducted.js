import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';


import loading from './assets/loading.svg';
import './App.css';
import Codegen from './Codegen.js';
import note from './assets/note.svg';


import Ward  from './ward.js';

export default function Researchconducted(i) {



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


const [gender, setgender] = useState("")
const [rf, setrf] = useState("")
const [Principal, setPrincipal] = useState("")
const [Title, setTitle] = useState("")
const [Objective, setObjective] = useState("")
const [Methodology, setMethodology] = useState("")
const [rp, setrp] = useState("")
const [Findings, setFindings] = useState("")
const [Institution, setInstitution] = useState("")
const [ps, setps] = useState("")
const [Journal, setJournal] = useState("")








 const r_gender = useRef("")
 const r_rf = useRef("")
 const r_rp = useRef("")
 const r_Principal = useRef("")
 const r_Title = useRef("")
 const r_Objective = useRef("")
 const r_Methodology = useRef("")
 const r_Findings = useRef("")
 const r_Institution = useRef("")
 const r_ps = useRef("")
 const r_Journal = useRef("")


 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }

  
  function clearform() {
   // r_Province.current.value = ""
   r_gender.current.value = ""
   r_rf.current.value = ""
   r_rp.current.value = ""
   r_Principal.current.value = ""
   r_Title.current.value = ""
   r_Objective.current.value = ""
   r_Methodology.current.value = ""
   r_Findings.current.value = ""
   r_Institution.current.value = ""
   r_ps.current.value = ""
   r_Journal.current.value = ""
  }



  function Clearmem() {
   setgender("")
   setrf("")
   setPrincipal("")
   setTitle("")
   setObjective("")
   setMethodology("")
   setrp("")
   setFindings("")
   setInstitution("")
   setps("")
   setJournal("")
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
    gender:gender,
    rf:rf,
    Principal:Principal,
    Title:Title,
    Objective:Objective,
    Methodology:Methodology,
    rp:rp,
    Findings:Findings,
    Institution:Institution,
    ps:ps,
    Journal:Journal,
    id:Codegen()
  }



  function ifnot() {
    if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(w ===""){i._msg("please select ward")}else{send()}

    //if(Cons===""){i._msg("Please select Constituency")}else

    //if(gender===""){i._msg("please enter missing field")}else
    //if(rf===""){i._msg("please enter missing field")}else
    //if(Principal===""){i._msg("please enter missing field")}else
    //if(Title===""){i._msg("please enter missing field")}else
    //if(Objective===""){i._msg("please enter missing field")}else
    //if(Methodology===""){i._msg("please enter missing field")}else
    //if(rp===""){i._msg("please enter missing field")}else
    //if(Findings===""){i._msg("please enter missing field")}else
    //if(Institution===""){i._msg("please enter missing field")}else
    //if(ps===""){i._msg("please enter missing field")}else
    //if(Journal===""){i._msg("please enter missing field")}else{send()}
  }


function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/researchconducted/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);Clearmem();clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 


 {/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"Research conducted",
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


       <div id="form_header" >Research conducted</div>
      <div id="dual_form" >
        

      <div id="form_dyn" >  

<div id="div_sep" >
  <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
          <div id="corrds" onClick={e=> i.get_geo() /*setscr(2)*/} >Generate Coordinate</div>
          <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
          <div style={{height:"10px"}} ></div>
    

<div style={{height:"20px"}} ></div>
          
    <select  id="form_pulldown" ref={r_rf} onChange={e=> setrf(e.currentTarget.value) }  >
          <option value="="> Research facility  </option> 
          <option value="Misamfu Research station"> Misamfu Research station  </option> 
          <option value="Mukulaikwa Research Station"> Mukulaikwa Research Station </option>
          <option value="mwachipapa Research Station"> mwachipapa Research Station </option>
          <option value="National Artificial Insemination Services"> National Artificial Insemination Services </option>
          </select >
    
          <div id="inpthader" > Principle Investigator </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_Principal} onChange={e=>  setPrincipal(e.currentTarget.value)}/>  </div>
          <div id="inpthader" > Title of research </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_Title} onChange={e=>  setTitle(e.currentTarget.value)}/>  </div>
          <div id="inpthader" > Objectives </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_Objective} onChange={e=>  setObjective(e.currentTarget.value)}/>  </div>
          <div id="inpthader" > Methodology (brief) </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_Methodology} onChange={e=>  setMethodology(e.currentTarget.value)}/>  </div>

          
          <div id="inpthader" > Research Porpose</div>
    <select  id="form_pulldown" ref={r_rp} onChange={e=> setrp(e.currentTarget.value)}  >
    <option value=""> Select Proposal  </option> 
    <option value="Proposal"> Proposal  </option> 
    <option value="Implementation"> Implementation  </option> 
    <option value="Data analysis"> Data analysis  </option> 
    <option value="Report writing"> Report writing  </option> 
          </select >
          
          <div id="inpthader" > Findings </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={r_Findings} onChange={e=>  setFindings(e.currentTarget.value)} />  </div>
          <div id="inpthader" > Collaborating Institution </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={r_Institution} onChange={e=>  setInstitution(e.currentTarget.value)} />  </div>
          
          
          <div id="inpthader"> Publication status </div>
    <select  id="form_pulldown"  ref={r_ps} onChange={e=> setps(e.currentTarget.value)}  >
    <option value=""> Select  </option> 
    <option value="Published "> Published  </option> 
    <option value="Not published"> Not published  </option> 
    <option value="Submitted/Under review"> Submitted/Under review  </option> 
          </select >
          <div id="inpthader" > Name of Journal </div>
          <div id="form_input_div" > <input  id="form_input" type='text' min="0" placeholder=""  ref={r_Journal} onChange={e=>  setJournal(e.currentTarget.value)} />  </div>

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

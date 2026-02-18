import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';


import loading from './assets/loading.svg';
import './App.css';
import Codegen from './Codegen.js';
import note from './assets/note.svg';


import Ward  from './ward.js';

export default function Stockingandrestocking(i) {
   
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

const [user, setuser] = useState("")
const [nola, setnola] = useState("")
const [gender, setgender] = useState("")
const [idnrc, setidnrc] = useState("")
const [contact, setcontact] = useState("")
const [pif, setpif] = useState("Direct Placement")
const [pif2, setpif2] = useState("")
const [diarycat, setdiarycat] = useState("Dairy cattle")
const [num, setnum] = useState("")
const [malead, setmalead] = useState("")
const [fad, setfad] = useState("")
const [fyou, setfyou] = useState("")
const [personwd, setpersonwd] = useState("")
const [comments, setcomments] = useState("")

 
 const r_nola = useRef("")
 const r_gender = useRef("")
 const r_idnrc = useRef("")
 const r_contact = useRef("")
 const r_pif = useRef("")
 const r_pif2 = useRef("")
 const r_diarycat = useRef("")
 const r_num = useRef("")
 const r_malead = useRef("")
 const r_fad = useRef("")
 const r_fyou = useRef("")
 const r_personwd = useRef("")
 const r_comments = useRef("")
 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }

function clearform() {
 //r_bc4 .current.value = ""
  r_nola.current.value = ""
  r_gender.current.value = ""
  r_idnrc.current.value = ""
  r_contact.current.value = ""
  r_pif.current.value = ""
  r_pif2.current.value = ""
  r_diarycat.current.value = ""
  r_num.current.value = ""
  r_malead.current.value = ""
  r_fad.current.value = ""
  r_fyou.current.value = ""
  r_personwd.current.value = ""
  r_comments.current.value = ""
  
}

  const senditem ={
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
    nola:nola,
    gender:gender,
    idnrc:idnrc,
    contact:contact,
    pif:pif,
    pif2:pif2,
    diarycat:diarycat,
    num:num,
    malead:malead,
    fad:fad,
    fyou:fyou,
    personwd:personwd,
    comments:comments,
    id:Codegen()
  }

    function ifnot() {
    //if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
    if(Province===""){i._msg("Please select Province")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else{send()}
    //if(Cons ===""){i._msg("please select Constituency")}else
    //if(w ===""){i._msg("please select ward")}else{send()}
  }



function send() {
  i.setpopi(1)
  axios.post("http://127.0.0.1:4000/stockingandrestocking/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 

 {/*-------------------------------------------------------------------------------------------------------------*/}
 
  const [comnote, setcomnote] = useState("")
  const [comtrans, setcomtrans] = useState("mini")
  const r_comt = useRef("")
 
 const sendcmt = {
   module:"Stocking and restocking",
   coment:comnote,
   id:Codegen(),
 
 }
 
 function comm() {
   i.setpopi(1)
   axios.post("http://127.0.0.1:4000/coment/add/",sendcmt)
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
    
    <div ref={main} >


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

<div id="form_header" > Stocking and restocking</div>
<div id="dual_form" >



<div id="form_dyn" >

<div id="div_sep" >
  
  <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />

  <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
          <div style={{height:"10px"}} ></div>

<div id="inpthader" >Name of Livestock Assistant/Veterinary Assistant</div>
<div id="form_input_div" > <input ref={r_nola}  onChange={e=> setnola( e.currentTarget.value )} id="form_input" type='text' placeholder="" />  </div>
<div style={{display:"none"}} id="inpthader"  >Gender</div>
<select style={{display:"none"}} id="form_pulldown" ref={r_gender} onChange={e=> setgender(e.currentTarget.value)} >
<option value=""> Select Gender </option>
<option id="Male" > Male </option>
<option id="Female" > Female </option>
</select>
<div id="inpthader" > ID (NRC) </div>
<div id="form_input_div" > <input ref={r_idnrc}  onChange={e=> setidnrc( e.currentTarget.value )} id="form_input" type='text' placeholder="" />  </div>
<div id="inpthader" > Contact Number </div>
<div id="form_input_div" > <input ref={r_contact}  onChange={e=> setcontact( e.currentTarget.value )} id="form_input" type='number' min="0" placeholder="" />  </div>

<div id="inpthader" >Project/Institution facilitating</div>
<select id="form_pulldown" ref={r_pif} onChange={e=> setpif(e.currentTarget.value)} >
<option value="Direct Placement"  > Direct Placement </option>
<option value="Pass-ons"> Pass-ons </option>
</select>
<div id="form_input_div" > <input ref={r_pif2} onChange={e=> setpif2( e.currentTarget.value )} id="form_input" type='text' placeholder="" />  </div>
<div style={{height:"20px"}} ></div>
<div id="inpthader1_b"  >Livestock placed</div>
<div id="line" ></div>
<div style={{height:"20px"}} ></div>
<select id="form_pulldown" ref={r_diarycat} onChange={e=> setdiarycat(e.currentTarget.value)}  >
<option value="Dairy catte" > Dairy cattle </option>
<option value="Beef catte" > Beef catte </option>
<option value="Goats" > Goats </option>
<option value="Sheep" > Sheep </option>
<option value="Pigs" > Pigs </option>
<option value="Rabbits" > Rabbits </option>
<option value="Poultry" > Poultry </option>
</select>

<div id="inpthader" >Number</div>
<div id="form_input_div" > <input ref={r_num}  onChange={e=> setnum( e.currentTarget.value )} id="form_input" type='number' min="0" placeholder="" />  </div>

          
<div style={{height:"20px"}} ></div>
          <div id="inpthader1_b"  > Beneficiary category </div>
          <div style={{height:"10px"}} ></div>
          <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Beneficiary </th>
        <th id="t1" >Number </th>
        </tr>




        <tr>
<td id="table_mini" >  Male adults  </td>
<td id="table_mini" >  <input ref={r_malead} id="mini_box3" type='number' min="0" onChange={e=> setmalead( e.currentTarget.value )} />  </td>
</tr>
<tr>
<td id="table_mini" >  Female adults  </td>
<td id="table_mini" >  <input ref={r_fad} onChange={e=> setfad(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  Female youths  </td>
<td id="table_mini" >  <input ref={r_fyou} onChange={e=> setfyou(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  Persons with disability   </td>
<td id="table_mini" >  <input ref={r_personwd} onChange={e=> setpersonwd(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>

</table>
          <div style={{height:"20px"}} ></div>

<div id="inpthader" >Comment</div>
<div id="form_input_div2" > <textarea ref={r_comments}  onChange={e=> setcomments( e.currentTarget.value )} id="form_input2" type='text' placeholder="Comment" />  </div>

</div>
<div style={{height:"20px"}} ></div>

</div>
</div>


<div id="p_save" >
<div id="save"onClick={e=>  ifnot()} > Submit </div></div>

</div>



  </div>

  )
}

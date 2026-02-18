import React, {useState,useRef,useEffect} from 'react'
import io, { connect } from "socket.io-client";
import axios from 'axios';


import Ward  from './ward.js';
import loading from './assets/loading.svg';
import add from './assets/add.svg';
import './App.css';
import Codegen from './Codegen.js';
import note from './assets/note.svg';


const socket = io("https://zsocket.glitch.me/",
  { headers: {  "user-agent": "Custom Ws Client" }}
   )

export default function Vaccineproduction(i) {
   

const [Province, sProvince] = useState("")
const [District, sDistrict] = useState("")
const [Cons, sCons] = useState("")
const [w, setw] = useState("")
const [Coordinate, setCoordinate] = useState("")
function clk(i) {  i() }
const clear_w = useRef("")

function clear_ward() { clear_w.current.click();sProvince("");sDistrict("");sCons("");setw("") }

const [nr1, setnr1] = useState("")
const [nr2, setnr2] = useState("")
const [nr3, setnr3] = useState("")
    
const [screen, setscreen] = useState(1)
const [scr, setscr] = useState(1)
const [grc, setgrc] = useState("")

const [nof, setnof] = useState("")
const [NameofLivestock, setNameofLivestockacc] = useState("")
const [Gender, setGender] = useState("")
const [idnrc, setidnrc] = useState("")
const [contact, setcontact] = useState("")
const [NameofVaccine, setNameofVaccine] = useState("")
const [Numberofvaccines , setNumberofvaccines] = useState("")
const [NumberIssued, setNumberIssued] = useState("")
const [Numberused, setNumberused] = useState("")
const [NumberWasted, setNumberWasted] = useState("")
const [NameofVaccinei, setNameofVaccinei] = useState("")
const [Numberofvaccinesp, setNumberofvaccinesp] = useState("")
const [NameofLivestockio, setNumberofvaccinesio] = useState("")
const [NumberIssuedi, setNumberusedi] = useState("")
const [NumberWastedi, setNumberWastedi] = useState("")


 const r_nof = useRef("")
 const r_Province = useRef("")
 const r_Numberofvaccinesp = useRef("")
 const r_NameofLivestockac = useRef("")
 const r_Gender = useRef("")
 const r_idnrc = useRef("")
 const r_grc = useRef("")
 const r_contact = useRef("")
 const r_NameofVaccine = useRef("")
 const r_Numberofvaccines = useRef("")
 const r_NumberIssued = useRef("")
 const r_Numberused = useRef("")
 const r_NumberWasted = useRef("")
 const r_NameofVaccinei = useRef("")
 const r_Numberofvaccines1i = useRef("")
 const r_Numberofvaccinesio = useRef("")
 const r_NumberIssuedi = useRef("")
 const r_Numberuseid = useRef("")
 const r_NumberWastedi = useRef("")

  
  function clearform() {
   // r_Province.current.value = ""
   r_nof.current.value = ""
   r_NameofLivestockac.current.value = ""
   r_Gender.current.value = ""
   r_idnrc.current.value = ""
   r_contact.current.value = ""
   r_grc.current.value = "" 

   r_NameofVaccine.current.value = ""
   r_Numberofvaccines.current.value = ""
   r_NumberIssued.current.value = ""
   r_Numberused.current.value = ""
   r_NumberWasted.current.value = ""  
   r_NameofVaccinei.current.value =""
   r_Numberofvaccines1i.current.value =""
   r_Numberofvaccinesio.current.value =""
   r_NumberIssuedi.current.value =""
   r_NumberWastedi.current.value =""
  }



  function Clearmem() {
  setnof("")
  setNameofLivestockacc("")
  setGender("")
  setidnrc("")
  setcontact("")
  setNameofVaccine("")
  setNumberofvaccines("")
  setNumberIssued("")
  setNumberused("")
  setNumberWasted("")
  setNameofVaccinei("")
  setNumberofvaccinesp("")
  setNumberofvaccinesio("")
  setNumberusedi("")
  setNumberWastedi("")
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
    nof:nof,
    NameofLivestock:NameofLivestock,
    Gender:Gender,
    idnrc:idnrc,
    contact:contact,
    grc:grc,
    NameofVaccine:NameofVaccine,
    Numberofvaccines:Numberofvaccines,
    NumberIssued:NumberIssued,
    Numberused:Numberused,
    NumberWasted:NumberWasted,
    NameofVaccinei:NameofVaccinei,
    NameofLivestockio:NameofLivestockio,
    Numberofvaccinesp:Numberofvaccinesp,
    NumberIssuedi:NumberIssuedi,
    NumberWastedi:NumberWastedi,
    id:Codegen()
  }




  function ifnot() {
    if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(w ===""){i._msg("please select ward")}else

    if(nof===""){i._msg("please enter name of facility")}else
    if(NameofLivestock===""){i._msg("please enter Livestock Assistant")}else
    if(Gender===""){i._msg("please select gender")}else
    if(idnrc===""){i._msg("please enter ID (NRC)")}else
    if(contact===""){i._msg("Enter contact")}else
    if(grc===""){i._msg("please select management diseases")}else

    if(grc === "ECF"){
   // if(Coordinate===""){i._msg("Please capture co ordinates")}else
    if(NameofVaccine===""){i._msg("Enter name of Vaccine")}else
    if(Numberofvaccines===""){i._msg("Enter number of vaccines")}else
    if(NumberIssued===""){i._msg("Enter number issued")}else
    if(Numberused ===""){i._msg("Enter number Used")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(NumberWasted===""){i._msg("Enter number wasted")}else{send()}      }else

    if(grc === "FMD"){

    if(NameofVaccinei===""){i._msg("Enter number of vaccine Imported")}else
    if(Numberofvaccinesp===""){i._msg("Enter number of vaccine produced")}else
    //if(NameofLivestockio===""){i._msg("Error please restart App or re-sign-in")}else
    if(NameofLivestockio===""){i._msg("Enter number issued out")}else
    if(NumberIssuedi===""){i._msg("Enter number of Imported Vaccin used")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(NumberWastedi===""){i._msg("Enter number of Imported vaccine wasted")}else{send()}

    }else

    if(grc === "CBPP"){
    if(NameofVaccinei===""){i._msg("Enter number of vaccine Imported")}else
    if(Numberofvaccinesp===""){i._msg("Enter number of vaccine produced")}else
    //if(NameofLivestockio===""){i._msg("Error please restart App or re-sign-in")}else
    if(NameofLivestockio===""){i._msg("Enter number issued out")}else
    if(NumberIssuedi===""){i._msg("Enter number of Imported Vaccin used")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(NumberWastedi===""){i._msg("Enter number of Imported vaccine wasted")}else{send()}
    }else{}
      
  }



function clk(i) {  i() }


 const r_bbb = useRef("")

 function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }



 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _sd(i) { if(grc === i ){ return({display:"block"}) }else{ return({display:"none"})} }
function _cbs(i) { if(grc === "ECF" ){ return({display:"block"}) }else{ return({display:"none"})} }
function _cbs2(i) { if(grc === "FMD" || grc ===  "CBPP" ){ return({display:"block"}) }else{ return({display:"none"})} }



 function update() {
  socket.emit("remote","Update")
 }
 
function send() {
  i.setpopi(1)
  //i._msg("Sending...")
  axios.post("https://zmdb.onrender.com/vacineproduction/add/",senditem)
  .then(function (res){ i.setpopi(0);clearform();setscr(1); update();Clearmem();clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 }
 
{/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"Vaccine production",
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


 const [aram1, setaram1] = useState("")
 const [aram1x, setaram1x] = useState("")
 const [aram1x1, setaram1x1] = useState("")


 const [aram2, setaram2] = useState("")
 const [aram2x, setaram2x] = useState("")
 const [aram2x1, setaram2x1] = useState("")

 function rw(i) { if(i === ""){return 0}else{return i} }

 function rpd(e) { 
  const rrp1 = rw(Numberofvaccines)
  const rrp2 = e.currentTarget.value
  if( parseFloat(rrp1) < parseFloat(rrp2) ){ r_NumberIssued.current.value = aram1 }else{ setaram1(rrp2)} }

 function rpdx(e) { 
  const rrp1 = rw(NumberIssued)
  const rrp2 = e.currentTarget.value
  if( parseFloat(rrp1) < parseFloat(rrp2) ){ r_Numberused.current.value = aram1x }else{ setaram1x(rrp2)} }

 function rpdx1(e) { 
  const rrp1 = rw(NumberIssued - Numberused)
  const rrp2 = e.currentTarget.value
  if( parseFloat(rrp1) < parseFloat(rrp2) ){ /**/r_NumberWasted.current.value = aram1x1 }else{ setaram1x1(rrp2)} }
   

  //>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


 function rpd2(e) { 
  const rrp1 = rw(Numberofvaccinesp)
  const rrp2 = e.currentTarget.value
  if( parseFloat(rrp1) < parseFloat(rrp2) ){ r_Numberofvaccinesio.current.value = aram2 }else{ setaram2(rrp2)} } 
  
 function rpd2x(e) { 
  const rrp1 = rw(NameofLivestockio)
  const rrp2 = e.currentTarget.value
  if( parseFloat(rrp1) < parseFloat(rrp2) ){ r_NumberIssuedi.current.value = aram2x }else{ setaram2x(rrp2)} }

 function rpd2x1(e) { 
  const rrp1 = rw(NameofLivestockio - NumberIssuedi)
  const rrp2 = e.currentTarget.value
  if( parseFloat(rrp1) < parseFloat(rrp2) ){ r_NumberWastedi.current.value = aram2x1 }else{ setaram2x1(rrp2)} }
 

   // setnr1(i)
   // setnr2(i)`````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````
   // setnr3(i)
  function ifmax(i,x,m) {
    const mcc1 = document.getElementById(x) 
   if(m== 1){ if(i.lenght> 3){ mcc1.value = "LLL" }else{ mcc1.value = "LLL"} }
   if(m== 2){ if(i.lenght> 3){ mcc1.value = "LLL" }else{ mcc1.value = "LLL"} }
   if(m== 3){ if(i.lenght> 3){ mcc1.value = "LLL" }else{ mcc1.value = "LLL"} }
  }


 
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
      <div style={{display:"none"}} >Province: {Province}</div>
      <div style={{display:"none"}} >District: {District}</div>
      <div style={{display:"none"}} >Constituency: {Cons}</div>
      <div style={{display:"none"}} >Ward: {w}</div>
      
  <div id="Overcover_centralizer2" style={_flashload(1)} >
    <div id="processing" >
      <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
      </div>
      </div>
   </div>

    <div id="form_header" > Diseases of Economic Importance </div>
  <div id="dual_form" >
  <div id="form_dyn" >
         <div id="div_sep" >
          
          <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
          <div id="corrds" onClick={e=> i.get_geo() /*setscr(2)*/} >Generate Coordinate</div>
          <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="inpthader" > Name of facility </div>
              <div id="form_input_div" > <input  ref={r_nof} onChange={e=> setnof(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
              <div id="inpthader" > Name of Officer</div>
              <div id="form_input_div" > <input  ref={r_NameofLivestockac} onChange={e=> setNameofLivestockacc(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
              <div id="inpthader" > Gender </div>    
              
              <select  id="form_pulldown" ref={r_Gender} onChange={e=> setGender(e.currentTarget.value)}  >
          <option value=""> Select Gender </option> 
          <option value="Male"> Male  </option> 
          <option value="Female"> Female </option>
          </select >

              <div id="inpthader" >  ID (NRC) </div>
          <div id="mumy_nrc1" > <input id="nrc_1" maxLength={1} type='number' onChange={e=> ifmax(e.currentTarget.value,"nrc_1",1) } placeholder="" />  </div>{`  /  `}
          <div id="mumy_nrc2" > <input id="nrc_2" maxLength={1} type='number' onChange={e=> ifmax(e.currentTarget.value,"nrc_2",2) } placeholder="" />  </div>{`  /  `}
          <div id="mumy_nrc3" > <input id="nrc_3" maxLength={1} type='number' onChange={e=> ifmax(e.currentTarget.value,"nrc_3",3) } placeholder="" />  </div>


              <div id="form_input_div" style={{display:"none"}} > <input ref={r_idnrc} onChange={e=> setidnrc(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
              <div id="inpthader" >  Contact Number </div>

  <div id="form_input_div" > <input  id="form_input" ref={r_contact}  onChange={e=> setcontact(e.currentTarget.value)} type='text' placeholder="" />  </div>

{/*------------------------------------------------------------------------------------------------------------------*/}
              <select  id="form_pulldown" ref={r_grc} onChange={e=> setgrc(e.currentTarget.value)}  >
                    <option value=""> Select Disease CBPP</option> 
                    <option value="ECF"> ECF </option>
                    <option value="FMD"> FMD </option>
                    <option value="CBPP"> CBPP </option>
                    </select >
{/*------------------------------------------------------------------------------------------------------------------*/}

<div style={{display:"block"}/*_sd("Diseases of Economic Importance")*/} >
<div style={_cbs("ECF")} >
<div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Vaccines Produced </div>
              <div id="line" ></div>
              <div style={{height:"20px"}} ></div>
              <div id="inpthader" > Name of Vaccine </div>
              <div id="form_input_div" > <input ref={r_NameofVaccine} onChange={e=> setNameofVaccine(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
              <div id="inpthader" > Number of vaccines produced {Numberofvaccines} </div>
              <div id="form_input_div" > <input ref={r_Numberofvaccines} onChange={e=> setNumberofvaccines(e.currentTarget.value)} id="form_input" type='number' min="0" placeholder="" />  </div>
              <div id="inpthader" > Number Issued out {aram1} </div>
              <div id="form_input_div" > <input ref={r_NumberIssued} onChange={e=> {setNumberIssued(e.currentTarget.value);rpd(e)}} id="form_input" type='number' min="0" placeholder="" />  </div>
              <div id="inpthader" > Number used </div>
              <div id="form_input_div" > <input ref={r_Numberused} onChange={e=> {setNumberused(e.currentTarget.value);rpdx(e)}} id="form_input" type='number' min="0" placeholder="" />  </div>
              <div id="inpthader" > Number Wasted </div>
              <div id="form_input_div" > <input ref={r_NumberWasted} onChange={e=> {setNumberWasted(e.currentTarget.value);rpdx1(e)}} id="form_input" type='number' min="0" placeholder="" />  </div>
</div>

{/*------------------------------------------------------------------------------------------------------------------*/}
<div style={_cbs2()} >
<div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Vaccines Imported </div>
              <div id="line" ></div>
              <div style={{height:"20px"}} ></div>
              <div id="inpthader" > Name of Vaccine Imported </div>
              <div id="form_input_div" > <input ref={r_NameofVaccinei} onChange={e=> setNameofVaccinei(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
              <div id="inpthader" > Number of vaccines imported </div>
              <div id="form_input_div" > <input ref={r_Numberofvaccines1i} onChange={e=> setNumberofvaccinesp(e.currentTarget.value)} id="form_input" type='number' min="0" placeholder="" />  </div>
              <div id="inpthader" > Number Issued out </div>
              <div id="form_input_div" > <input ref={r_Numberofvaccinesio} onChange={e=> {setNumberofvaccinesio(e.currentTarget.value);rpd2(e)}} id="form_input" type='number' min="0" placeholder="" />  </div>
              <div id="inpthader" > Number used </div>
              <div id="form_input_div" > <input ref={r_NumberIssuedi} onChange={e=> {setNumberusedi(e.currentTarget.value);rpd2x(e)}} id="form_input" type='number' min="0" placeholder="" />  </div>
              <div id="inpthader" > Number Wasted </div>
              <div id="form_input_div" > <input ref={r_NumberWastedi} onChange={e=> {setNumberWastedi(e.currentTarget.value);rpd2x1(e)}} id="form_input" type='number' min="0" placeholder="" />  </div>
</div>
</div>

<div style={_sd("Management Diseases")} >
</div>


         </div>
                        
                        
      </div>

    </div>


    <div id="p_save"  >
    <div id="save" onClick={e=> ifnot()  /*setscr(2)*/} >Submit</div>
    </div>

    <div style={{height:"30px"}} ></div>
</div>


{/*---------------------------------------------------------------------------------------------*/}



  </div>

  )
}

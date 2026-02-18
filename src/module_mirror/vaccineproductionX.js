import React, {useState,useRef,useEffect} from 'react'
import io, { connect } from "socket.io-client";
import axios from 'axios';



import loading from '../assets/loading.svg';
import add from '../assets/add.svg';
import remove from '../assets/remove2.svg';
import '../App.css';

import Ward  from '../ward.js';
import Camps  from '../camps.js';
import Codegen from './Codegen.js';
import note from '../assets/note.svg';


const socket = io("https://zsocket.glitch.me/",
  { headers: {  "user-agent": "Custom Ws Client" }}
   )

export default function Vaccineproduction(l) {
   
const i = l.spread

const [Province, sProvince] = useState("")
const [District, sDistrict] = useState("")
const [Cons, sCons] = useState("")
const [w, setw] = useState("")
const [Coordinate, setCoordinate] = useState("")
function clk(i) {  i() }
    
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


   function _prev(i,x) { if(i===""){return(x)}else{return(i)} }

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
    email:_prev(i.email,i.email),
    Province:_prev(Province,i.Province),
    District:_prev(District,i.District),
    Cons:_prev(Cons,i.Cons),
    w:_prev(w,i.w),
    Coordinate:_prev(Coordinate,i.Coordinate),
    nof:_prev(nof,i.nof),
    NameofLivestock:_prev(NameofLivestock,i.NameofLivestock),
    Gender:_prev(Gender,i.Gender),
    idnrc:_prev(idnrc,i.idnrc),
    contact:_prev(contact,i.contact),
    grc:_prev(grc,i.grc),
    NameofVaccine:_prev(NameofVaccine,i.NameofVaccine),
    Numberofvaccines:_prev(Numberofvaccines,i.Numberofvaccines),
    NumberIssued:_prev(NumberIssued,i.NumberIssued),
    Numberused:_prev(Numberused,i.Numberused),
    NumberWasted:_prev(NumberWasted,i.NumberWasted),
    NameofVaccinei:_prev(NameofVaccinei,i.NameofVaccinei),
    NameofLivestockio:_prev(NameofLivestockio,i.NameofLivestockio),
    Numberofvaccinesp:_prev(Numberofvaccinesp,i.Numberofvaccinesp),
    NumberIssuedi:_prev(NumberIssuedi,i.NumberIssuedi),
    NumberWastedi:_prev(NumberWastedi,i.NumberWastedi),
    id:i.id,
    fullDate:i.fullDate
  }




  function ifnot() {
    send()
  }



function clk(i) {  i() }


 const r_bbb = useRef("")

 function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }



 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _sd(i) { if(grc === i ){ return({display:"block"}) }else{ return({display:"none"})} }



 function update() {
  socket.emit("remote","Update")
 }
 
function send() {
  l.setpopi(1)
  //i._msg("Sending...")
  axios.post("http://127.0.0.1:4000/vacineproduction/up/",senditem)
  .then(function (res){ l.setpopi(0);clearform();setscr(1); update();Clearmem();l.setup_scr(1) })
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
  l.setpopi(1)
  axios.post("http://127.0.0.1:4000/coment/add/",sendcmt)
  .then(function (res){ l.setpopi(0);setcomnote("");r_comt.current.value="";ifin() })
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
            <div id="form_input_div2" > <textarea ref={r_comt} onChange={e=> setcomnote(e.currentTarget.value) } id="form_input2" type='text' placeholder="i.Comment" />  </div>
              <div id="comment" onClick={e=> comm() } >Send</div>
              <div id="closebtt" onClick={e=> {skipchild(e);ifin()} } >+</div>
            </div>
      
      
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
          
          <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} />
          <div style={{fontSize:"12px"}} >Coordinate: {Coordinate}</div>
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="inpthader" > Name of facility </div>
                        {JSON.stringify(i.spread)}
              <div id="form_input_div" > <input placeholder={i.nof} ref={r_nof} onChange={e=> setnof(e.currentTarget.value) } id="form_input" type='text'  />  </div>
              <div id="inpthader" > Name of Livestock Assistant/Veterinary Assistant </div>
              <div id="form_input_div" > <input placeholder={i.NameofLivestock}  ref={r_NameofLivestockac} onChange={e=> setNameofLivestockacc(e.currentTarget.value) } id="form_input" type='text'  />  </div>
              <div id="inpthader" > Gender </div>    
              
              <select  id="form_pulldown" ref={r_Gender} onChange={e=> setGender(e.currentTarget.value)}  >
          <option value=""> Select Gender </option> 
          <option value="Male"> Male  </option> 
          <option value="Female"> Female </option>
          </select >

              <div id="inpthader" >  ID (NRC) </div>
              <div id="form_input_div" > <input placeholder={i.idnrc} ref={r_idnrc} onChange={e=> setidnrc(e.currentTarget.value) } id="form_input" type='text'  />  </div>
              <div id="inpthader" >  Contact Number </div>

  <div id="form_input_div" > <input placeholder={i.contact}  id="form_input" ref={r_contact}  onChange={e=> setcontact(e.currentTarget.value)} type='text'  />  </div>

{/*------------------------------------------------------------------------------------------------------------------*/}
              <select  id="form_pulldown" ref={r_grc} onChange={e=> setgrc(e.currentTarget.value)}  >
                    <option value=""> Select management diseases</option> 
                    <option value="Diseases of Economic Importance" > CBPP </option> 
                    <option value="Management Diseases"> ECF </option>
                    <option value="Management Diseases"> FMD </option>
                    </select >
{/*------------------------------------------------------------------------------------------------------------------*/}

<div style={{display:"block"}/*_sd("Diseases of Economic Importance")*/} >
<div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Vaccines Produced </div>
              <div id="line" ></div>
              <div style={{height:"20px"}} ></div>
              <div id="inpthader" > Name of Vaccine </div>
              <div id="form_input_div" > <input placeholder={i.NameofVaccine} ref={r_NameofVaccine} onChange={e=> setNameofVaccine(e.currentTarget.value)} id="form_input" type='text'  />  </div>
              <div id="inpthader" > Number of vaccines produced </div>
              <div id="form_input_div" > <input placeholder={i.Numberofvaccines} ref={r_Numberofvaccines} onChange={e=> setNumberofvaccines(e.currentTarget.value)} id="form_input" type='number' min="0"  />  </div>
              <div id="inpthader" > Number Issued out </div>
              <div id="form_input_div" > <input placeholder={i.NumberIssued} ref={r_NumberIssued} onChange={e=> setNumberIssued(e.currentTarget.value)} id="form_input" type='number' min="0"  />  </div>
              <div id="inpthader" > Number used </div>
              <div id="form_input_div" > <input placeholder={i.Numberused} ref={r_Numberused} onChange={e=> setNumberused(e.currentTarget.value)} id="form_input" type='number' min="0"  />  </div>
              <div id="inpthader" > Number Wasted </div>
              <div id="form_input_div" > <input placeholder={i.NumberWasted} ref={r_NumberWasted} onChange={e=> setNumberWasted(e.currentTarget.value)} id="form_input" type='number' min="0"  />  </div>
<div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Vaccines Imported </div>
              <div id="line" ></div>
              <div style={{height:"20px"}} ></div>
              <div id="inpthader" > Name of Vaccine Imported </div>
              <div id="form_input_div" > <input placeholder={i.NameofVaccinei} ref={r_NameofVaccinei} onChange={e=> setNameofVaccinei(e.currentTarget.value)} id="form_input" type='text'  />  </div>
              <div id="inpthader" > Number of vaccines imported </div>
              <div id="form_input_div" > <input placeholder={i.Numberofvaccinesp} ref={r_Numberofvaccines1i} onChange={e=> setNumberofvaccinesp(e.currentTarget.value)} id="form_input" type='number' min="0"  />  </div>
              <div id="inpthader" > Number Issued out  </div>
              <div id="form_input_div" > <input placeholder={i.NameofLivestockio} ref={r_Numberofvaccinesio} onChange={e=> setNumberofvaccinesio(e.currentTarget.value)} id="form_input" type='number' min="0"  />  </div>
              <div id="inpthader" > Number used </div>
              <div id="form_input_div" > <input placeholder={i.NumberIssuedi} ref={r_NumberIssuedi} onChange={e=> setNumberusedi(e.currentTarget.value)} id="form_input" type='number' min="0"  />  </div>
              <div id="inpthader" > Number Wasted </div>
              <div id="form_input_div" > <input placeholder={i.NumberWastedi} ref={r_NumberWastedi} onChange={e=> setNumberWastedi(e.currentTarget.value)} id="form_input" type='number' min="0"  />  </div>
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

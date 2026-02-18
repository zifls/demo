import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';


import loading from './assets/loading.svg';
import './App.css';


import Codegen  from './Codegen.js';
import Ward  from './ward.js';
import note from './assets/note.svg';


export default function Staffing(i) {
   
const [PositionID, setPositionID] = useState()

     useEffect(() => { 
      setPositionID(Codegen());
      }, [])

const [Province, sProvince] = useState("")
const [District, sDistrict] = useState("")
const [Cons, sCons] = useState("")
const [w, setw] = useState("")
function clk(i) {  i() }
const [Coordinate, setCoordinate] = useState("")
const clear_w = useRef("")

function clear_ward() { clear_w.current.click();sProvince();sDistrict();sCons();setw() }



const [Approved, setApproved] = useState('')
   
    
const [screen, setscreen] = useState(1)
const [scr, setscr] = useState(1)

const main = useRef("")
const main2 = useRef("")



const [fry, setfry] = useState("")
const [toy, settoy] = useState("")
const [ft, setft] = useState("")
const [fas, setfas] = useState("")
const [ift, setift] = useState("")
const [position, setposition] = useState("")
const [nof, setnof] = useState("")
const [selp, setselp] = useState("")
const [apes, setapes] = useState("")
const [nopop, setnopop] = useState("")
const [nopf, setnopf] = useState("")
const [vari, setvari] = useState("")
const [noval, setnoval] = useState("")
const [nos, setnos] = useState("")
const [noplev, setnoplev] = useState("")
const [rmk, setrmk] = useState("")

 
 const r_fry = useRef("")
 const r_toy = useRef("")
 const r_ft = useRef("")
 const r_fas = useRef("")
 const r_ift = useRef("")
 const r_position = useRef("")
 const r_nof = useRef("")
 const r_selp = useRef("")
 const r_apes = useRef("")
 const r_nopop = useRef("")
 const r_nopf = useRef("")
 const r_vari = useRef("")
 const r_noval = useRef("")
 const r_nos = useRef("")
 const r_noplev = useRef("")
 const r_rmk = useRef("")

 const r_user = useRef("")


 const r_Approved = useRef('')

 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }

function clearform() {
   r_fry.current.value = ""
   r_toy.current.value = ""
   r_ft.current.value = ""
   r_fas.current.value = ""
   r_position.current.value = ""
   r_nof.current.value = ""
   r_selp.current.value = ""
   r_apes.current.value = ""
   r_nopop.current.value = ""
   r_nopf.current.value = ""
   r_vari.current.value = ""
   r_noval.current.value = ""
   r_nos.current.value = ""
   r_noplev.current.value = ""
   r_rmk.current.value = ""
}


function inidate() {
  const now_date = new Date
  const f = new Intl.DateTimeFormat("es-sp", {dateStyle:"short"})
  return(f.format(now_date))
 }


 

  function ifnot() {
    if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(w ===""){i._msg("please select ward")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(position===""){i._msg("Please enter missing field")}else
   // if(fry===""){i._msg("Please enter missing field")}else
   // if(toy===""){i._msg("Please enter missing field")}else
   // if(ft===""){i._msg("Please enter missing field")}else
   // if(fas===""){i._msg("Please enter missing field")}else
   // if(nof===""){i._msg("Please enter missing field")}else
   // if(selp===""){i._msg("Please enter missing field")}else
   // if(apes===""){i._msg("Please enter missing field")}else
   // if(nopop===""){i._msg("Please enter missing field")}else
   // if(nopf===""){i._msg("Please enter missing field")}else
   // if(vari===""){i._msg("Please enter missing field")}else
   // if(noval===""){i._msg("Please enter missing field")}else
   // if(nos===""){i._msg("Please enter missing field")}else
   // if(noplev===""){i._msg("Please enter missing field")}else
   // if(rmk===""){i._msg("Please enter missing field")}else
   {send()}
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
    position:position,
    fry:fry,
    toy:toy,
    ft:ft,
    nof:nof,
    selp:selp,
    apes:apes,
    nopop:nopop,
    nopf:nopf,
    vari:vari,
    noval:noval,
    nos:nos,
    noplev:noplev,
    rmk:rmk,
    id:Codegen()
  }


function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/staffing/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 

 
 
{/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"Staffing",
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
       

       <div id="form_header" >Staffing</div>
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
              <div style={{height:"20px"}} ></div>

              <div style={{height:"10px"}} ></div>
      <div id="inpthader1_b"  >Reporting Period </div>
      <div id="line" ></div>
              <div style={{height:"20px"}} ></div>
<div id="inpthader" >From</div>
<div id="form_input_div" > <input  ref={r_fry}  onChange={e=> setfry(e.currentTarget.value)} id="form_input" type='date' placeholder="" />  </div>
<div id="inpthader" >to </div>
<div id="form_input_div" > <input  ref={r_toy}  onChange={e=> settoy(e.currentTarget.value)} id="form_input" type='date' placeholder="" />  </div>

<div id="inpthader" >Facility Type</div>
    <select  id="form_pulldown" ref={r_ft}  onChange={e=> setft(e.currentTarget.value)}  ><option value="pond"> Select Facility </option> 
    <option value="District Office"> District Office </option> 
    <option value="Camp"> Camp </option> 
    <option value="Training Institute"> Training Institute </option> 
    <option value="Research Center/station "> Research Center/station </option> 
    <option value="District Laboratory "> District Laboratory </option> 
    <option value="Regional Laboratory"> Regional Laboratory </option> 
    <option value="Slaughter facility "> Slaughter facility </option> 
    <option value="Checkpoint"> Checkpoint </option> 
          <option value="pond"> ....</option> 
          </select >

      <div id="inpthader" >Is Facility Titled ?</div>
    <select  id="form_pulldown"  ref={r_ift}  onChange={e=> setift(e.currentTarget.value)} >
          <option value="Select Facility Status"> Select Facility Status  </option> 
          <option value="Titled"> Titled  </option> 
          <option value="Not Titled"> Not Titled  </option> 
          <option value=" In Progress"> In Progress  </option> 
          </select >
<div style={{display:"none"}} >
          <div id="inpthader" >Name of Facility</div>
    <select  id="form_pulldown" ref={r_fas}  onChange={e=> setfas(e.currentTarget.value)} >
          <option value=""> N/A  </option> 
          <option value="pond"> ....  </option> 
          <option value="pond"> ....  </option> 
          <option value="pond"> ....  </option> 
          </select >

</div>



      <div id="inpthader" >Position ID</div>
      <div id="form_input_div" > <input id="form_input" type='Text' placeholder="" value={PositionID} disabled />  </div>
    <select  id="form_pulldown" onChange={e=> setposition(e.currentTarget.value) } >
          <option value="Select Position"> Select Position  </option> 
          <option value="Aquaculturalist"> Aquaculturalist  </option> 
          <option value=" District Fisheries and Livestock Cordinator "> District Fisheries and Livestock Cordinator  </option>  <option value="LPEO">LPEO</option> 
          <option value="SENIOR LIVESTOCK OFFICER">SENIOR LIVESTOCK OFFICER</option> 
          <option value="SENIOR LIVESTOCK OFFICER PRODUCTION">SENIOR LIVESTOCK OFFICER PRODUCTION</option> 
          <option value="SENIOR VETERINARY OFFICER">SENIOR VETERINARY OFFICER</option> 
          <option value="SENIOR VETERINARY TECHNICIAN">SENIOR VETERINARY TECHNICIAN</option> 
          <option value="LIVESTOCK OFFICER">LIVESTOCK OFFICER</option> 
          <option value="LIVESTOCK ASSISITANT">LIVESTOCK ASSISITANT</option> 
          <option value="LIVESTOCK TECHNICIAN">LIVESTOCK TECHNICIAN</option> 
          <option value="LIVESTOCK PRODUCTION AND EXTENSION OFFICER">LIVESTOCK PRODUCTION AND EXTENSION OFFICER</option> 
          <option value="LIVESTOCK RESEARCH TECHNICIAN">LIVESTOCK RESEARCH TECHNICIAN</option> 
          <option value="FISHERIES AND LIVESTOCK MARKETING AND DEVELOPMENT OFFICER">FISHERIES AND LIVESTOCK MARKETING AND DEVELOPMENT OFFICER</option> 
          <option value="DISTRICT FISHERIES & LIVESTOCK MARKETING DEVELOPMENT OFFICER">DISTRICT FISHERIES & LIVESTOCK MARKETING DEVELOPMENT OFFICER</option> 
          <option value="DISTRICT VETERINARY OFFICER">DISTRICT VETERINARY OFFICER</option> 
          <option value="PRINCIPAL LIVESTOCK RESEARCH TECHNICIAN">PRINCIPAL LIVESTOCK RESEARCH TECHNICIAN</option> 
          <option value="PRINCIPAL FISHERIES OFFICER">PRINCIPAL FISHERIES OFFICER</option> 
          <option value="PROVINCIAL LIVESTOCK&FISHERIES MRKT OFFICER">PROVINCIAL LIVESTOCK&FISHERIES MRKT OFFICER</option> 
          <option value="SENIOR TECHNICAL RESEARCH ASSISTANT">SENIOR TECHNICAL RESEARCH ASSISTANT</option> 
          <option value="MARKETING OFFICER">MARKETING OFFICER</option> 
          <option value="VETERINARY ASSISTANT">VETERINARY ASSISTANT</option> 
          <option value="TSETSE CONTROL ASSISTANT">TSETSE CONTROL ASSISTANT</option> 
          <option value="TSETSE CONTROL  BIOLOGIST">TSETSE CONTROL  BIOLOGIST</option> 
          <option value="ASSISTANT LAB TECHNICIAN<">ASSISTANT LAB TECHNICIAN</option> 
          <option value="FISHERIES ASSISTANT">FISHERIES ASSISTANT</option> 
          <option value="FISHERIES TECHNICAL OFFICER">FISHERIES TECHNICAL OFFICER</option> 
          <option value="FISHERIES AND LIVESTOCK COORDINATOR">FISHERIES AND LIVESTOCK COORDINATOR</option> 
          <option value="FISHERIES RESEARCH OFFICER">FISHERIES RESEARCH OFFICER</option> 
          <option value="ASSISTANT FISHERIES TECHNICIAN">ASSISTANT FISHERIES TECHNICIAN</option> 
          <option value="ASSISTANT AQUACULTURE TECHNICIAN">ASSISTANT AQUACULTURE TECHNICIAN</option> 
          <option value="AQUACULTURE  TECHINICIAN">AQUACULTURE  TECHINICIAN</option> 
          <option value="SENIOR AQUACULTURE RESEARCH OFFICER">SENIOR AQUACULTURE RESEARCH OFFICER</option> 
          <option value="AQUACULTURE RESEARCH OFFICER">AQUACULTURE RESEARCH OFFICER</option> 
          <option value="AQUACULTURE TECHNOLOGIST">AQUACULTURE TECHNOLOGIST</option> 
          <option value="POND OPERATOR">POND OPERATOR</option> 
          <option value="COXSWAIN">COXSWAIN</option> 
          <option value="PRINCIPAL AQUACULTURIST">PRINCIPAL AQUACULTURIST</option> 

          </select >
<div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  >Number of Staff</div>
      <div style={{height:"20px"}} ></div>



      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
<div id="inpthader" >Approved Establishment Register (ER)</div>
<div id="form_input_div" > <input ref={r_Approved} onChange={e=> setapes(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
<div id="inpthader" >Number of Positions on Payroll</div>
<div id="form_input_div" > <input   ref={r_nopop} onChange={e=> setnopop(e.currentTarget.value)} id="form_input" type='Number' placeholder="" />  </div>
<div id="inpthader" >Number of Posts Filled (PF)</div>
<div id="form_input_div" > <input  ref={r_nopf} onChange={e=> setnopf(e.currentTarget.value)} id="form_input" type='Number' placeholder="" />  </div>
<div id="inpthader" >Variance (ER - PF)</div>
<div id="form_input_div" > <input  ref={r_vari} onChange={e=> setvari(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
<div id="inpthader" >Number on Vacational leave </div>
<div id="form_input_div" > <input  ref={r_noval} onChange={e=> setnoval(e.currentTarget.value)} id="form_input" type='Number' placeholder="" />  </div>
<div id="inpthader" >Number on Study leave </div>
<div id="form_input_div" > <input  ref={r_nos} onChange={e=> setnos(e.currentTarget.value)} id="form_input" type='Number' placeholder="" />  </div>

<div id="inpthader" >Number on Unpaid leave </div>
<div id="form_input_div" > <input ref={r_noplev} onChange={e=> setnoplev(e.currentTarget.value)} id="form_input" type='Number' placeholder="" />  </div>

             <div style={{height:"15px"}} ></div>
<div id="inpthader" >Remarks</div>
<div id="form_input_div2" > <textarea ref={r_rmk} onChange={e=> setrmk(e.currentTarget.value)} id="form_input2" type='text' placeholder="Remarks" />  </div>

</div>
<div style={{height:"20px"}} ></div>

      </div>
      </div>

      

<div id="p_save" >
<div id="save"onClick={e=>  ifnot()} > Submit </div></div>

</div>


{/*------------------------------------------------------------------------------------------*/}



  </div>

  )
}

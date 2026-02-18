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

export default function Aquaculture(i) {
   
    
const [screen, setscreen] = useState(1)
const [scr, setscr] = useState(1)



const [Province, sProvince] = useState("")
const [District, sDistrict] = useState("")
const [Cons, sCons] = useState("")
const [w, setw] = useState("")
function clk(i) {  i() }
const [Coordinate, setCoordinate] = useState("")
const clear_w = useRef("")

function clear_ward() { clear_w.current.click();sProvince("");sDistrict("");sCons("");setw("") }

const [user, setuser] = useState("")
const [DistrictOfficer, setDistrictOfficer] = useState("")

const [nof, setnof] = useState("")
const [Species, setSpecies] = useState("");
const [Breed, setBreed] = useState("");
const [idtag, setidtag] = useState("")
const [OwnerHandler, setOwnerHandler] = useState("")
const [LocationofAnimal, setLocationofAnimal] = useState("")
const [DateofLastCheckup, setDateofLastCheckup] = useState("")
const [BodyTemperature, setBodyTemperature] = useState("")
const [f_or_c, setf_or_c] = useState("")
const [HeartRate, setHeartRate] = useState("")
const [RespiratoryRate, setRespiratoryRate] = useState("")
const [Weight, setWeight] = useState("")
const [BodyConditionScore, setBodyConditionScore] = useState("")
const [obs1, setobs1] = useState("")
const [Eyes, setEyes] = useState("")
const [obs2, setobs2] = useState("")
const [Mouth_Teeth, setMouth_Teeth] = useState("")
const [obs3, setobs3] = useState("")
const [Nose, setNose] = useState("")
const [obs4, setobs4] = useState("")
const [Limbs_Gait, setLimbs_Gait] = useState("")
const [obs5, setobs5] = useState("")
const [DigestiveSystem, setDigestiveSystem] = useState("")
const [obs6, setobs6] = useState("")
const [Digestive_System, setDigestive_System] = useState("")
const [Decreased, setDecreased] = useState("")
const [ActivityLevel, setActivityLevel] = useState("")
const [Interaction, setInteraction] = useState("")
const [DigestiveSys, setDigestiveSys] = useState("")
const [RecentVaccines, setRecentVaccines] = useState("")
const [MedicationsAdministered, setMedicationsAdministered] = useState("")
const [OtherTreatments, setOtherTreatments] = useState("")
const [Recommendations, setRecommendations] = useState("")



//const r_f_or_c = useRef("")
const r_nof = useRef("")
const r_Species = useRef("")
const r_Breed = useRef("")
const r_idtag = useRef("")
const r_OwnerHandler = useRef("")
const r_LocationofAnimal = useRef("")
const r_DateofLastCheckup = useRef("")
const r_BodyTemperature = useRef("")
const r_HeartRate = useRef("")
const r_RespiratoryRate = useRef("")
const r_Weight = useRef("")
const r_BodyConditionScore = useRef("")
const r_PhysicalExamination = useRef("")
const r_Eyes = useRef("")
const r_Mouth_Teeth = useRef("")
const r_Nose = useRef("")
const r_Limbs_Gait = useRef("")
const r_DigestiveSystem = useRef("")
const r_MedicationsAdministered = useRef("")
const r_OtherTreatments = useRef("")
const r_RecentVaccines = useRef("")



 const r_District = useRef("")
 const r_DistrictOfficer = useRef("")
 const r_camp = useRef("")


 
 const r_radio1 = useRef()
 const r_radio2 = useRef()
 const r_radio3 = useRef()
 const r_radio4 = useRef()
 const r_radio5 = useRef()
 const r_radio6 = useRef()
 const r_radio7 = useRef()
 const r_radio8 = useRef()
 const r_radio9 = useRef()
 const r_radio10 = useRef()
 const r_radio11 = useRef()
 const r_radio12 = useRef()
 const r_radio13 = useRef()
 const r_radio14 = useRef()
 const r_radio15 = useRef()
 const r_radio16 = useRef()
 const r_radio17 = useRef()
 const r_radio18 = useRef()
 const r_radio19 = useRef()
 const r_radio20 = useRef()
 const r_radio21 = useRef()
 const r_radio22 = useRef()
 const r_radio23 = useRef()
 const r_radio24 = useRef()
 
function reset_radio() { 
  r_radio1.current.checked=false 
  r_radio2.current.checked=false 
  r_radio3.current.checked=false 
  r_radio4.current.checked=false 
  r_radio5.current.checked=false 
  r_radio6.current.checked=false 
  r_radio7.current.checked=false 
  r_radio8.current.checked=false 
  r_radio9.current.checked=false 
  r_radio10.current.checked=false 
  r_radio11.current.checked=false 
  r_radio12.current.checked=false 
  r_radio13.current.checked=false 
  r_radio14.current.checked=false 
  r_radio15.current.checked=false 
  r_radio16.current.checked=false 
  r_radio17.current.checked=false 
  r_radio18.current.checked=false 
  r_radio19.current.checked=false 
  r_radio20.current.checked=false 
  r_radio21.current.checked=false 
  r_radio22.current.checked=false 
  r_radio23.current.checked=false 
  r_radio24.current.checked=false 
}


function ifnot() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(w ===""){i._msg("please select ward")}else
    //if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
    //if(Cons===""){i._msg("Please select Constituency")}else
    if(nof===""){i._msg("Please enter missing field")}else
    if(Species===""){i._msg("Please enter missing field")}else
    if(Breed===""){i._msg("Please enter missing field")}else
    if(idtag===""){i._msg("Please enter missing field")}else
    if(OwnerHandler===""){i._msg("Please enter missing field")}else
    if(LocationofAnimal===""){i._msg("Please enter missing field")}else
    if(DateofLastCheckup===""){i._msg("Please enter missing field")}else
    if(BodyTemperature===""){i._msg("Please enter missing field")}else
    if(f_or_c===""){i._msg("Please enter missing field")}else
    if(HeartRate===""){i._msg("Please enter missing field")}else
    if(RespiratoryRate===""){i._msg("Please enter missing field")}else
    if(Weight===""){i._msg("Please enter missing field")}else
    if(BodyConditionScore===""){i._msg("Please enter missing field")}else
    if(obs1===""){i._msg("Please enter missing field")}else
    if(Eyes===""){i._msg("Please enter missing field")}else
    if(obs2===""){i._msg("Please enter missing field")}else
    if(Mouth_Teeth===""){i._msg("Please enter missing field")}else
    if(obs3===""){i._msg("Please enter missing field")}else
    if(Nose===""){i._msg("Please enter missing field")}else
    if(obs4===""){i._msg("Please enter missing field")}else
    if(Limbs_Gait===""){i._msg("Please enter missing field")}else
    if(obs5===""){i._msg("Please enter missing field")}else
    if(DigestiveSystem===""){i._msg("Please enter missing field")}else
    if(obs6===""){i._msg("Please enter missing field")}else
    if(Digestive_System===""){i._msg("Please enter missing field")}else
    if(Decreased===""){i._msg("Please enter missing field")}else
    if(ActivityLevel===""){i._msg("Please enter missing field")}else
    if(Interaction===""){i._msg("Please enter missing field")}else
    if(DigestiveSys===""){i._msg("Please enter missing field")}else
    if(RecentVaccines===""){i._msg("Please enter missing field")}else
    if(MedicationsAdministered===""){i._msg("Please enter missing field")}else
    if(OtherTreatments===""){i._msg("Please enter missing fieldX")}else
    if(Recommendations===""){i._msg("Please enter missing field")}else{send()}
  }


function chk() {
  
}

function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }

function clearform() {
 reset_radio()
 r_nof.current.value = ""
 r_Species.current.value = ""
 r_Breed.current.value = ""
 r_idtag.current.value = ""
 r_OwnerHandler.current.value = ""
 r_LocationofAnimal.current.value = ""
 r_DateofLastCheckup.current.value = ""
 r_BodyTemperature.current.value = ""
 r_HeartRate.current.value = ""
 r_RespiratoryRate.current.value = ""
 r_Weight.current.value = ""
 r_BodyConditionScore.current.value = ""
 r_PhysicalExamination.current.value = ""
 r_Eyes.current.value = ""
 r_Mouth_Teeth.current.value = ""
 r_Nose.current.value = ""
 r_Limbs_Gait.current.value = ""
 r_DigestiveSystem.current.value = ""
 r_MedicationsAdministered.current.value = ""
 r_OtherTreatments.current.value = ""
 r_RecentVaccines.current.value = ""
}

function clearmem() {
  setnof("")
  setSpecies("")
  setBreed("")
  setidtag("")
  setOwnerHandler("")
  setLocationofAnimal("")
  setDateofLastCheckup("")
  setBodyTemperature("")
  setf_or_c("")
  setHeartRate("")
  setRespiratoryRate("")
  setWeight("")
  setBodyConditionScore("")
  setobs1("")
  setEyes("")
  setobs2("")
  setMouth_Teeth("")
  setobs3("")
  setNose("")
  setobs4("")
  setLimbs_Gait("")
  setobs5("")
  setDigestiveSystem("")
  setobs6("")
  setDigestive_System("")
  setDecreased("")
  setActivityLevel("")
  setInteraction("")
  setDigestiveSys("")
  setRecentVaccines("")
  setMedicationsAdministered("")
  setOtherTreatments("")
  setRecommendations("")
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
  nof:nof,
  Species:Species,
  Breed:Breed,
  idtag:idtag,
  OwnerHandler:OwnerHandler,
  LocationofAnimal:LocationofAnimal,
  DateofLastCheckup:DateofLastCheckup,
  BodyTemperature:BodyTemperature,
  f_or_c:f_or_c,
  HeartRate:HeartRate,
  RespiratoryRate:RespiratoryRate,
  Weight:Weight,
  BodyConditionScore:BodyConditionScore,
  obs1:obs1,
  Eyes:Eyes,
  obs2:obs2,
  Mouth_Teeth:Mouth_Teeth,
  obs3:obs3,
  Nose:Nose,
  obs4:obs4,
  Limbs_Gait:Limbs_Gait,
  obs5:obs5,
  DigestiveSystem:DigestiveSystem,
  obs6:obs6,
  Digestive_System:Digestive_System,
  Decreased:Decreased,
  ActivityLevel:ActivityLevel,
  Interaction:Interaction,
  DigestiveSys:DigestiveSys,
  RecentVaccines:RecentVaccines,
  MedicationsAdministered:MedicationsAdministered,
  OtherTreatments:OtherTreatments,
  Recommendations:Recommendations,
  id:Codegen()
}

function reset() {
  user("");
  District("");
  DistrictOfficer("");
}

function update() {
  socket.emit("remote","Update")
 }

function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/animalhealth/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();reset();update();clear_ward() })
  .catch(function (error) {  });
 } 

 {/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"Animal health surveillance",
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

{/*------------------------------------------------------------------------------------------*/}
      <div >
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
       </div>
       

    <div id="form_header" >Animal health </div>

       
       <div id="dual_form" >
        

      <div id="form_dyn" >

      <div id="inpthader"  >Animal Information</div>

<div id="div_sep" >

  <Ward  wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w}  />
          <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
          <div style={{height:"10px"}} ></div>

  <div id="inpthader"  >Name of facility</div>
      <div id="form_input_div" > <input ref={r_nof} onChange={e=> setnof(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
      <div id="inpthader"  >Species</div>
      <div id="form_input_div" > <input ref={r_Species} onChange={e=> setSpecies(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
      <div id="inpthader"  >Breed</div>
      <div id="form_input_div" > <input ref={r_Breed} onChange={e=> setBreed(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div id="inpthader"  >Identification Number/Tag</div>
      <div id="form_input_div" > <input ref={r_idtag} onChange={e=> setidtag(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div style={{height:"20px"}} ></div>
  
      <div id="inpthader1_b"  >General Health Information</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      <div id="inpthader"  >Owner/Handler Name</div>
      <div id="form_input_div" > <input ref={r_OwnerHandler} onChange={e=> setOwnerHandler(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div id="inpthader"  >Location of Animal</div>
      <div id="form_input_div" > <input ref={r_LocationofAnimal} onChange={e=> setLocationofAnimal(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div id="inpthader"  >Date of Last Check-up</div>
      <div id="sub_multi" ><input ref={r_DateofLastCheckup} onChange={e=> setDateofLastCheckup(e.currentTarget.value) } id="date_input" type='date' /></div>
      <div style={{height:"20px"}} ></div>
  
  <div id="inpthader1_b"  >Vital Signs</div>
  <div id="line" ></div>
  <div style={{height:"20px"}} ></div>
  <div id="inpthader"  >Body Temperature</div>
  <div id="form_input_div" > <input ref={r_BodyTemperature} onChange={e=> setBodyTemperature(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
  <div id="ch_option"> <input name="temp" ref={r_radio1} type='radio'  placeholder="" onClick={e=> setf_or_c("C")} /> °C </div>
  <div id="ch_option"> <input name="temp" ref={r_radio2} type='radio'  placeholder="" onClick={e=> setf_or_c("F")} /> °F </div>
  <div id="inpthader"  >Heart Rate</div>
  <div id="form_input_div" > <input ref={r_HeartRate} onChange={e=> setHeartRate(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
  <div id="inpthader"  >Respiratory Rate(breaths per minute)</div>
  <div id="form_input_div" > <input ref={r_RespiratoryRate} onChange={e=> setRespiratoryRate(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
  <div id="inpthader"  >Weight</div>
  <div id="form_input_div" > <input ref={r_Weight} onChange={e=> setWeight(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
  <div id="inpthader"  >Body Condition Score (BCS 1-9)</div>
  <div id="form_input_div" > <input ref={r_BodyConditionScore} onChange={e=> setBodyConditionScore(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>



  
      <div id="inpthader1_b" >Physical Examination</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      <div  id="ch_option"> <input name="ex1" ref={r_radio3} type='radio' placeholder="" onClick={e=> setobs1( "Normal" )}  /> Normal </div>
      <div  id="ch_option"> <input name="ex1" ref={r_radio4} type='radio' placeholder="" onClick={e=> setobs1(  "Abnormal" )}  /> Abnormal </div>
      <div id="inpthader"  >Observations </div>
      <div id="form_input_div" ><input ref={r_PhysicalExamination} onChange={e=> setobs1(e.currentTarget.value) } id="form_input" type='text' /></div>
      <div style={{height:"10px"}} ></div>

      
      <div id="inpthader1_b" >Eyes  </div>
      <div style={{height:"10px"}} ></div>
      <div  id="ch_option"> <input name="ex2" ref={r_radio5} type='radio' placeholder="" onClick={e=> setEyes("Clear")}  /> Clear </div>
      <div  id="ch_option"> <input name="ex2" ref={r_radio6} type='radio' placeholder="" onClick={e=> setEyes("Cloudy/Discharge")}  /> Cloudy/Discharge </div>
      <div id="inpthader"  >Observations </div>
      <div id="form_input_div" > <input ref={r_Eyes} onChange={e=> setobs2(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>

<div id="inpthader1_b" >Mouth/Teeth  </div>
<div style={{height:"10px"}} ></div>
<div  id="ch_option"> <input name="ex3" ref={r_radio7} type='radio' placeholder="" onClick={e=> setMouth_Teeth("Normal")}  /> Normal </div>
<div  id="ch_option"> <input name="ex3" ref={r_radio8} type='radio' placeholder="" onClick={e=> setMouth_Teeth("Infected/Discharge")}  /> Infected/Discharge</div>
      <div id="inpthader"  >Observations </div>
      <div id="form_input_div" > <input ref={r_Mouth_Teeth} onChange={e=> setobs3(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>

<div id="inpthader1_b" >Nose  </div>
<div style={{height:"10px"}} ></div>
<div  id="ch_option"> <input name="ex4" ref={r_radio9} type='radio' placeholder="" onClick={e=> setNose("Normal")} /> Normal </div>
<div  id="ch_option"> <input name="ex4" ref={r_radio10} type='radio' placeholder="" onClick={e=> setNose("Discharge")} /> Discharge/Other Issues</div>
      <div id="inpthader"  >Observations </div>
      <div id="form_input_div" > <input ref={r_Nose} onChange={e=> setobs4(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>

      <div id="inpthader1_b" >Limbs & Gait  </div>
      <div style={{height:"10px"}} ></div>
<div  id="ch_option"> <input name="ex5" ref={r_radio11} type='radio' placeholder="" onClick={e=> setLimbs_Gait("Normal")} /> Normal </div>
<div  id="ch_option"> <input name="ex5" ref={r_radio12} type='radio' placeholder="" onClick={e=> setLimbs_Gait("Lameness/Swelling")} /> Lameness/Swelling</div>
      <div id="inpthader"  >Observations </div>
      <div id="form_input_div" > <input ref={r_Limbs_Gait} onChange={e=> setobs5(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      
<div id="inpthader1_b" >Digestive System (Feces/Urine)  </div>
<div style={{height:"10px"}} ></div>
<div  id="ch_option"> <input name="ex6" ref={r_radio13} type='radio' placeholder="" onClick={e=> setDigestiveSystem("Normal")} /> Normal </div>
<div  id="ch_option"> <input name="ex6" ref={r_radio14} type='radio' placeholder="" onClick={e=> setDigestiveSystem("Diarrhea/Constipation/Other")} /> Diarrhea/Constipation/Other</div>
      <div id="inpthader"  >Observations </div>
      <div id="form_input_div" > <input ref={r_DigestiveSystem} onChange={e=> setobs6(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div style={{height:"20px"}} ></div>
  
  <div id="inpthader1_b"  >Behavioral Observations</div>
  <div style={{height:"10px"}} ></div>
  <div id="line" ></div>
  <div style={{height:"20px"}} ></div>
<div id="inpthader1_b" >Digestive System (Feces/Urine)  </div>
<div style={{height:"10px"}} ></div>
<div  id="ch_option"> <input name="ex7" ref={r_radio15} type='radio' placeholder="" onClick={e=> setDigestive_System("Normal") } /> Normal </div>
<div  id="ch_option"> <input name="ex7" ref={r_radio16} type='radio' placeholder="" onClick={e=> setDigestive_System("Lethargic/Depressed") } /> Lethargic/Depressed</div>
<div style={{height:"20px"}} ></div>


<div id="inpthader1_b" >Decreased/No Appetite  </div>
<div style={{height:"10px"}} ></div>
<div  id="ch_option"> <input name="ex8" ref={r_radio17} type='radio' placeholder="" onClick={e=> setDecreased("Normal") } /> Normal </div>
<div  id="ch_option"> <input name="ex8" ref={r_radio18} type='radio' placeholder="" onClick={e=> setDecreased("Decreased/No Appetite") } /> Decreased/No Appetite</div>
<div style={{height:"20px"}} ></div>

<div id="inpthader1_b" >Activity Level  </div>
<div style={{height:"10px"}} ></div>
<div  id="ch_option"> <input name="ex9" ref={r_radio19} type='radio' placeholder="" onClick={e=> setActivityLevel("Normal") } /> Normal </div>
<div  id="ch_option"> <input name="ex9" ref={r_radio20} type='radio' placeholder="" onClick={e=> setActivityLevel("Reduced/Hyperactive") } /> Reduced/Hyperactive</div>
<div style={{height:"20px"}} ></div>

<div id="inpthader1_b" >Interaction with Other Animals  </div>
<div style={{height:"10px"}} ></div>
<div  id="ch_option"> <input name="ex10" ref={r_radio21} type='radio' placeholder="" onClick={e=> setInteraction("Normal") } /> Normal </div>
<div  id="ch_option"> <input name="ex10" ref={r_radio22} type='radio' placeholder="" onClick={e=> setInteraction("Aggressive/Withdrawn") } /> Aggressive/Withdrawn</div>
<div style={{height:"20px"}} ></div>

<div id="inpthader1_b" >Digestive System (Feces/Urine)  </div>
<div style={{height:"10px"}} ></div>
<div  id="ch_option"> <input name="ex11" ref={r_radio23} type='radio' placeholder="" onClick={e=> setDigestiveSys("Normal") } /> Normal </div>
<div  id="ch_option"> <input name="ex11" ref={r_radio24} type='radio' placeholder="" onClick={e=> setDigestiveSys("Diarrhea/Constipation/Other") } /> Diarrhea/Constipation/Other</div>
<div style={{height:"20px"}} ></div>

      <div style={{height:"20px"}} ></div>
  
  <div id="inpthader1_b"  >Vaccination/Medical History</div>
  <div style={{height:"10px"}} ></div>
  <div id="line" ></div>

      
  <div id="inpthader"  >Recent Vaccines </div>
      <div id="form_input_div" > <input ref={r_RecentVaccines} onChange={e=> setRecentVaccines(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div id="inpthader"  >Medications Administered </div>
      <div id="form_input_div" > <input ref={r_MedicationsAdministered} onChange={e=> setMedicationsAdministered(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div id="inpthader"  >Other Treatments </div>
      <div id="form_input_div" > <input ref={r_OtherTreatments} onChange={e=> setOtherTreatments(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div id="inpthader"  >Recommendations for Follow-up</div>
      <div id="form_input_div2" > <textarea id="form_input2" onChange={e=> setRecommendations(e.currentTarget.value) } type='text' placeholder="" />  </div>


</div>

</div></div>


<div style={{height:"10px"}} ></div>
    <div id="p_save"   >
    <div id="save" onClick={e=> ifnot() /*setscr(2)*/} >Submit</div>
    </div>

    <div style={{height:"20px"}} ></div>




</div>

  </div>

  )
}

import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';


import loading from './assets/loading.svg';
import './App.css';

import Ward  from './ward.js';
import Camps  from './camps.js';
import Codegen from './Codegen.js';
import note from './assets/note.svg';

export default function Climatechange(i) {
   


const [Province, sProvince] = useState("")
const [District, sDistrict] = useState("")
const [Cons, sCons] = useState("")
const [w, setw] = useState("")
function clk(i) {  i() }
const [Coordinate, setCoordinate] = useState("")
const [Camp, setCamp] = useState("")   
const clear_w = useRef("")

function clear_ward() { clear_w.current.click();sProvince("");sDistrict("");sCons("");setw("") }
    
const [screen, setscreen] = useState(1)
const [scr, setscr] = useState(1)

const main = useRef("")
const main2 = useRef("")


const [nola, setnola] = useState("")
const [gender, setgender] = useState("")
const [FarmerID, setFarmerID] = useState("")
const [FarmerEs, setFarmerEs] = useState("")
const [Farmerc, setFarmerc] = useState("")
const [dp, setdp] = useState("")
const [FemaleA, setFemaleA] = useState("")
const [sdp, setsdp] = useState("")
const [NumberI, setNumberI] = useState("")
const [Numbero, setNumbero] = useState("")
const [Numberno, setNumberno] = useState("")
const [dirc, setdirc] = useState("")
const [nodir, setnodir] = useState("")
const [sheep, setsheep] = useState("")
const [goat, setgoat] = useState("")
const [pigs, setpigs] = useState("")
const [poultry, setpoultry] = useState("")
const [Nol, setNol] = useState("")
const [Aaa, setAaa] = useState("")
const [masys, setmasys] = useState("")
const [other, setother] = useState("")



const [user, setuser] = useState("")
const [intervention, setintervention] = useState("")
const [Project, setProject] = useState("")
const [MaleA, setMaleA] = useState("")
const [FemaleY, setFemaleY] = useState("")
const [MaleY, setMaleY] = useState("")
const [Total, setTotal] = useState("")
 


const r_sdp = useRef("")
const r_nola = useRef("")
const r_gender = useRef("")
const r_masys = useRef("")
const r_dirc = useRef("")
const r_nodir = useRef("")
const r_sheep = useRef("")
const r_goat = useRef("")
const r_pigs = useRef("")
const r_poultry = useRef("")
const r_brem = useRef("")
const r_FemaleA = useRef("")
const r_FarmerID = useRef("")
const r_FarmerEs = useRef("")
const r_Farmerc = useRef("")
const r_NumberI = useRef("")
const r_Numbero = useRef("")
const r_Numberno = useRef("")
const r_Nol = useRef("")
const r_No2 = useRef("")
const r_Aaa = useRef("")

 
function _setothaer(i) { if(masys === "other" ){ return({display:"block"}) }else{ return({display:"none"})} }
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }

  function clearform() {
    r_sdp.current.value = ""
    r_nola.current.value = ""
    r_gender.current.value = ""
    r_masys.current.value = ""
    r_dirc.current.value = ""
    r_nodir.current.value = ""
    r_sheep.current.value = ""
    r_goat.current.value = ""
    r_pigs.current.value = ""
    r_poultry.current.value = ""
    r_brem.current.value = ""
    r_FemaleA.current.value = ""
    r_FarmerID.current.value = ""
    r_FarmerEs.current.value = ""
    r_Farmerc.current.value = ""
    r_NumberI.current.value = ""
    r_Numbero.current.value = ""
    r_Numberno.current.value = ""
    r_Nol.current.value = ""
    r_No2.current.value = ""
    r_Aaa.current.value = ""
} 

const senditemX = {
  intervention:intervention,
  Project:Project,
  FemaleA:FemaleA,
  MaleA:MaleA,
  FemaleY:FemaleY,
  MaleY:MaleY,
  Total:Total,

  "FarmerID":FarmerID,
  "FarmerEs":FarmerEs,
  "Farmerc":Farmerc,
  "NumberI":NumberI,
  "Numbero":Numbero,
  "Numberno":Numberno,
  "Nol":Nol,
   "Aaa":Aaa,
}

 function _dp(i,x) {
  if(i===x){return({display:"block"})}else{return({display:"none"})}
 }






  function Clearmem() {
   setnola("")
   setgender("")
   setFarmerID("")
   setFarmerEs("")
   setFarmerc("")
   setdp("")
   setFemaleA("")
   setsdp("")
   setNumberI("")
   setNumbero("")
   setNumberno("")
   setdirc("")
   setnodir("")
   setsheep("")
   setgoat("")
   setpigs("")
   setpoultry("")
   setNol("")
   setAaa("")
   setmasys("")
   setother("")
  }


  

  const senditem1 = {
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
   nola:nola,
   gender:gender,
   FarmerID:FarmerID,
   FarmerEs:FarmerEs,
   Farmerc:Farmerc,
   dp:dp,
   FemaleA:FemaleA,
   sdp:sdp,
   NumberI:NumberI,
   Numbero:Numbero,
   Numberno:Numberno,
   id:Codegen()
  }


  const senditem2 = {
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
    nola:nola,
    gender:gender,
    FarmerID:FarmerID,
    FarmerEs:FarmerEs,
    Farmerc:Farmerc,
    dp:dp,
    FemaleA:FemaleA,
    sdp:sdp,
    dirc:dirc,
    nodir:nodir,
    sheep:sheep,
    goat:goat,
    pigs:pigs,
    poultry:poultry,
    Nol:Nol,
    Aaa:Aaa,
    masys:masys,
    other:other,
    id:Codegen()
  }


function ifn(){ if(dp=== "Biodigester installations"){ifnot1()}else{ ifnot2() } }

  function ifnot1() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(w ===""){i._msg("please select ward")}else{send1()}

    //if(Cons===""){i._msg("Please select Constituency")}else
    //if(w===""){i._msg("please select ward")}else
   // if(Coordinate===""){i._msg("Please capture co ordinates")}else

   //if(nola===""){i._msg("please enter missing field")}else
   //if(gender===""){i._msg("please enter missing field")}else
   //if(FarmerID===""){i._msg("please enter missing field")}else
   //if(FarmerEs===""){i._msg("please enter missing field")}else
   //if(Farmerc===""){i._msg("please enter missing field")}else4324454245253xdfc
   //if(dp===""){i._msg("please enter missing field")}else
   //if(FemaleA===""){i._msg("please enter missing field")}else
   //if(sdp===""){i._msg("please enter missing field")}else
   //if(NumberI===""){i._msg("please enter missing field")}else
   //if(Numbero===""){i._msg("please enter missing field")}else
   //if(Numberno===""){i._msg("please enter missing field")}else{send1()}
  }


  function ifnot2() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(w ===""){i._msg("please select ward")}else{send2()}

    //if(Cons===""){i._msg("Please select Constituency")}else
    //if(w===""){i._msg("please select ward")}else
   // if(Coordinate===""){i._msg("Please capture co ordinates")}else

    
   //if(nola===""){i._msg("please enter missing field")}else
   //if(gender===""){i._msg("please enter missing field")}else
   //if(FarmerID===""){i._msg("please enter missing field")}else
   //if(FarmerEs===""){i._msg("please enter missing field")}else
   //if(Farmerc===""){i._msg("please enter missing field")}else
   //if(dp===""){i._msg("please enter missing field")}else
   //if(dirc===""){i._msg("please enter missing field")}else
   //if(nodir===""){i._msg("please enter missing field")}else
   //if(sheep===""){i._msg("please enter missing field")}else
   //if(goat===""){i._msg("please enter missing field")}else
   //if(pigs===""){i._msg("please enter missing field")}else
   //if(poultry===""){i._msg("please enter missing field")}else
   //if(Nol===""){i._msg("please enter missing field")}else
   //if(Aaa===""){i._msg("please enter missing field")}else
   //if(masys===""){i._msg("please enter missing field")}else{send2()}
  }




function send1() {
  i.setpopi(1)
  axios.post("http://127.0.0.1:4000/climatechange/add/",senditem1)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);Clearmem();clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 
function send2() {
  i.setpopi(1)
  axios.post("http://127.0.0.1:4000/climatechange/add/",senditem2)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);Clearmem();clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 

 {/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"Climate change",
  coment:comnote,
  id:Codegen(),

}

function comm() {
  i.setpopi(1)
  axios.post("http://127.0.0.1:4000/coment/add/",sendcmt)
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
       
       <div id="form_header" >Climate change</div>
      <div id="dual_form" >
        

      <div id="form_dyn" >

<div id="div_sep" >
  <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
  
    <div style={{display:"none"}} ><Camps setCamp={setCamp} /></div>

<div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
        <div style={{height:"10px"}} ></div>

            


<div id="inpthader" >Name of Livestock Assistant/Veterinary Assistant</div>
<div id="form_input_div" > <input ref={r_nola} onChange={e=> setnola(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
    <div id="inpthader" >Gender</div>
    <select  id="form_pulldown" ref={r_gender}  onChange={e=> setgender(e.currentTarget.value)}  >
          <option value=""> Select  </option> 
          <option value="Male"> Male  </option> 
          <option value="Female"> Female </option>
          </select >

<div style={{height:"20px"}} ></div>
          <div id="inpthader" >Farmer ID (NRC)</div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder="" ref={r_FarmerID} onChange={e=>  setFarmerID(e.currentTarget.value)}/>  </div>
          <div id="inpthader" >Name of Farmer/Establishment</div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={r_FarmerEs} onChange={e=>  setFarmerEs(e.currentTarget.value)} />  </div>
          <div id="inpthader" >Farmer Contact</div>
          <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""   ref={r_Farmerc} onChange={e=>  setFarmerc(e.currentTarget.value)} />  </div>



<div id="inpthader" > Select installations type </div>
    <select  id="form_pulldown" ref={r_brem} onChange={e=> setdp(e.currentTarget.value)}  >
          <option value=""> Select type </option> 
          <option value="Biodigester installations"> Biodigester installations </option> 
          <option value="Manure Management"> Manure Management </option>
          </select >

{/*-------------------------------------------------------------------------------------------------------------------------------------------------------------------*/}

          

<div style={{height:"20px"}} ></div>
<div style={_dp(dp,"Biodigester installations")} >
  
      <div id="inpthader1_b"  >Biodigester installations</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
<div id="inpthader" >Type of Biodigester</div>
<div id="form_input_div" > <input ref={r_FemaleA} onChange={e=> setFemaleA(e.currentTarget.value)} id="form_input" type='text' min="0" placeholder="" />  </div>
    <div id="inpthader" style={{display:"none"}} >Select Seed Distribution / Production</div>
    <select  id="form_pulldown" style={{display:"none"}} ref={r_sdp} onChange={e=> setsdp(e.currentTarget.value)} >
          <option value=""> Select  </option> 
          <option value="Polyethylene (Plastic) Biogas Plants"> Polyethylene (Plastic) Biogas Plants </option> 
          <option value="Dome Brick Biogas Plants"> Dome Brick Biogas Plants </option>
          <option value="Floating Drum Biogas Plants"> Floating Drum Biogas Plants </option>
          <option value="Bag Digester Systems "> Bag Digester Systems </option>
          </select >
<div id="inpthader" >Number installed</div>
<div id="form_input_div" > <input ref={r_NumberI} onChange={e=> setNumberI(e.currentTarget.value)} id="form_input" type='number' min="0" placeholder="" />  </div>
<div id="inpthader" >Number operational</div>
<div id="form_input_div" > <input ref={r_Numbero} onChange={e=> setNumbero(e.currentTarget.value)} id="form_input" type='number' min="0" placeholder="" />  </div>
<div id="inpthader" >Number not operational</div>
<div id="form_input_div" > <input ref={r_Numberno} onChange={e=> setNumberno(e.currentTarget.value)} id="form_input" type='number' min="0" placeholder="" />  </div>


{/*-------------------------------------------------------------------------------------------------------------------------------------------------------------------*/}

</div>

<div style={_dp(dp,"Manure Management")} >
<div id="inpthader1_b"  >Manure Management</div>
      <div id="line" ></div>
<div style={{height:"20px"}} ></div>
          <div id="inpthader1_b" > Livestock type</div>
          <div style={{height:"10px"}} ></div>
          <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Livestock </th>
        <th id="t1" >-- </th>
        </tr>




        <tr>
<td id="table_mini" >  Dairy cows  </td>
<td id="table_mini" >  <input ref={r_dirc} onChange={e=> setdirc(e.currentTarget.value)} id="mini_box3" type='number' min="0"  />  </td>
</tr>
<tr>
<td id="table_mini" >  Non-Dairy cattle  </td>
<td id="table_mini" >  <input ref={r_nodir} onChange={e=> setnodir(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  Sheep  </td>
<td id="table_mini" >  <input ref={r_sheep} onChange={e=> setsheep(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  Goats   </td>
<td id="table_mini" >  <input ref={r_goat} onChange={e=> setgoat(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  Pigs   </td>
<td id="table_mini" >  <input ref={r_pigs} onChange={e=> setpigs(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  Poultry   </td>
<td id="table_mini" >  <input ref={r_poultry} onChange={e=> setpoultry(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>

</table>
          <div style={{height:"20px"}} ></div>


<div id="inpthader" >Number of livestock</div>
<div id="form_input_div" > <input ref={r_Nol} onChange={e=> setNol(e.currentTarget.value)} id="form_input" type='number' min="0" placeholder="" />  </div>
<div id="inpthader" >Average Age</div>
<div id="form_input_div" > <input ref={r_Aaa} onChange={e=> setAaa(e.currentTarget.value)} id="form_input" type='number' min="0" placeholder="" />  </div>

<div id="inpthader" >Management System</div>
    <select  id="form_pulldown" ref={r_masys}  onChange={e=> setmasys(e.currentTarget.value)} >
    <option value="Pasture "> Pasture </option> 
    <option value="Rangeland and paddock"> Rangeland and paddock </option> 
    <option value="Biodigester "> Biodigester </option> 
    <option value="Dry lot"> Dry lot </option> 
    <option value="Composting "> Composting </option> 
    <option value="Liquid and slurry"> Liquid and slurry </option> 
    <option value="Solid storage"> Solid storage </option> 
    <option value="Fuel"> Fuel </option> 
    <option value="other" onChange={e=> setmasys(e.currentTarget.value)} > Other (specify)  </option>
          </select >

<div id="form_input_div" style={_setothaer()} > <input ref={r_No2} onChange={e=> setother(e.currentTarget.value)} id="form_input" type='number' min="0" placeholder="" />  </div>

</div>

</div>
<div style={{height:"20px"}} ></div>

      </div>
      </div>

      
      <div id="p_save" >
<div id="save"onClick={e=> ifn()} > Submit </div></div>


</div>


{/*------------------------------------------------------------------------------------------*/}


  </div>

  )
}

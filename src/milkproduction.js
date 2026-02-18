import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';


import loading from './assets/loading.svg';
import './App.css';
import Codegen from './Codegen.js';
import note from './assets/note.svg';


import Ward  from './ward.js';

export default function Milkproduction(i) {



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
 const [reps1, setreps1] = useState("")
 const [reps2, setreps2] = useState("")
 const [Nop, setNop] = useState("")
 const [gender, setgender] = useState("")
 const [Id, setId] = useState("")
 const [Cn, setCn] = useState("")
 const [mt, setmt] = useState("")
 const [nomcc, setnomcc] = useState("")
 const [Capacity, setCapacity] = useState("")
 const [nofamers, setnofamers] = useState("")
 const [gof, setgof] = useState("")
 const [nocm, setnocm] = useState("")
 const [volil, setvolil] = useState("")
 const [nomp, setnomp] = useState("")
 const [mcbppm, setmcbppm] = useState("")
 const [remark1, setremark1] = useState("")
 const [npmcc, setnpmcc] = useState("")
 const [Capacity2, setCapacity2] = useState("")
 const [nofsm, setnofsm] = useState("")
 const [gof2, setgof2] = useState("")
 const [nocm2, setnocm2] = useState("")
 const [vollit, setvollit] = useState("")
 const [nomp2, setnomp2] = useState("")
 const [rema, setrema] = useState("")
 const [nfpos, setnfpos] = useState("")
 const [nors, setnors] = useState("")
 const [tom, settom] = useState("")
 const [qpm, setqpm] = useState("")
 const [ppl, setppl] = useState("")


 


 const [MilkProc, setMilkProc] = useState("")
 const [Status, setStatus] = useState("")
 const [Volume, setVolume] = useState("")
 const [Totalnumber, setTotalnumber] = useState("")
 const [Tonumofcowsmilked, setTonumofcowsmilked] = useState("")
 const [Remark, setRemark] = useState("")
 

 const r_reps1 =useRef("")
 const r_reps2 =useRef("")
 const r_Nop =useRef("")
 const r_gender =useRef("")
 const r_Id =useRef("")
 const r_Cn =useRef("")
 const r_mt =useRef("")
 const r_nompc =useRef("")
 const r_Capacity =useRef("")
 const r_nofamers =useRef("")
 const r_gof =useRef("")
 const r_nocm =useRef("")
 const r_volil =useRef("")
 const r_nomp =useRef("")
 const r_mcbp =useRef("")
 const r_remark1 =useRef("")
 const r_npmcc =useRef("")
 const r_Capacity2 =useRef("")
 const r_first =useRef("")
 const r_nofsm =useRef("")
 const r_gof2 =useRef("")
 const r_nocm2 =useRef("")
 const r_vollit =useRef("")
 const r_nomp2 =useRef("")
 const r_rema =useRef("")
 const r_nfpos =useRef("")
 const r_nors =useRef("")
 const r_tom =useRef("")
 const r_tom2 =useRef("")
 const r_qpm =useRef("")
 const r_ppl =useRef("")
 
 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }



function mtype(i) {
  if(mt === i){return({display:"block"})}else{return({display:"none"})}
}


const senditem1 = {
  Provienceapproval:"",
  distapproval:"",
  constapproival:"",
  wardapproival:"",
  p_Admin:"",
  D_Admin:"",
  C_Admin:"",
  W_Admin:"",
  editable:"y",
  Province:Province,
  District:District,
  Cons:Cons,
  w:w,
  Coordinate:i.Coordinate,
  email:i.u_email,
  reps1:reps1,
  reps2:reps2,
  Nop:Nop,
  gender:gender,
  Id:Id,
  Cn:Cn,
  mt:mt,
  nomcc:nomcc,
  Capacity:Capacity,
  nofamers:nofamers,
  gof:gof,
  nocm:nocm,
  volil:volil,
  nomp:nomp,
  mcbppm:mcbppm,
  remark1:remark1,
  id:Codegen()
}

const senditem2 = {
  Provienceapproval:"",
  distapproval:"",
  constapproival:"",
  wardapproival:"",
  p_Admin:"",
  D_Admin:"",
  C_Admin:"",
  W_Admin:"",
  editable:"y",
  Province:Province,
  District:District,
  Cons:Cons,
  w:w,
  Coordinate:i.Coordinate,
  email:i.u_email,
  reps1:reps1,
  reps2:reps2,
  Nop:Nop,
  gender:gender,
  Id:Id,
  Cn:Cn,
  mt:mt,
  npmcc:npmcc,
  Capacity2:Capacity2,
  nofsm:nofsm,
  gof2:gof2,
  nocm2:nocm2,
  vollit:vollit,
  nomp2:nomp2,
  rema:rema,
  id:Codegen()
}

const senditem3 = {
  Provienceapproval:"",
  distapproval:"",
  constapproival:"",
  wardapproival:"",
  p_Admin:"",
  D_Admin:"",
  C_Admin:"",
  W_Admin:"",
  editable:"y",
  Province:Province,
  District:District,
  Cons:Cons,
  w:w,
  Coordinate:i.Coordinate,
  email:i.u_email,
  reps1:reps1,
  reps2:reps2,
  Nop:Nop,
  gender:gender,
  Id:Id,
  Cn:Cn,
  mt:mt,
  nfpos:nfpos,
  nors:nors,
  tom:tom,
  qpm:qpm,
  ppl:ppl,
  id:Codegen()
}


  function clearform() {
   // r_Province.current.value = ""
   r_nompc.current.value = ""
   r_Capacity.current.value = ""
   r_nofamers.current.value = ""
   r_gof.current.value = ""
   r_nocm.current.value = ""
   r_volil.current.value = ""
   r_nomp.current.value = ""
   r_mcbp.current.value = ""
   r_remark1.current.value = ""
   r_npmcc.current.value = ""
   r_Capacity2.current.value = ""
   r_first.current.value = ""
   r_nofsm.current.value = ""
   r_gof2.current.value = ""
   r_nocm2.current.value = ""
   r_vollit.current.value = ""
   r_nomp2.current.value = ""
   r_rema.current.value = ""
   r_nfpos.current.value = ""
   r_nors.current.value = ""
   r_tom.current.value = ""
   r_tom2.current.value = ""
   r_qpm.current.value = ""
   r_ppl.current.value = ""
  }

function Clearmem() {
  setreps1("")
  setreps2("")
  setNop("")
  setgender("")
  setId("")
  setCn("")
  setmt("")
  setnomcc("")
  setCapacity("")
  setnofamers("")
  setgof("")
  setnocm("")
  setvolil("")
  setnomp("")
  setmcbppm("")
  setremark1("")
  setnpmcc("")
  setCapacity2("")
  setnofsm("")
  setgof2("")
  setnocm2("")
  setvollit("")
  setnomp2("")
  setrema("")
  setnfpos("")
  setnors("")
  settom("")
  setqpm("")
  setppl("")
}


  

function send() {
  if(reps1===""){i._msg("please enter missing field")}else
  if(reps2===""){i._msg("please enter missing field")}else
  if(Nop===""){i._msg("please enter missing field")}else
  if(gender===""){i._msg("please enter missing field")}else
  if(Id===""){i._msg("please enter missing field")}else
  if(Cn===""){i._msg("please enter missing field")}else
  if(mt===""){i._msg("please enter missing field")}else
  if(mt==="Milk Collection Centre"){ifnot1()}else
  if(mt==="Milk Processing Centre"){ifnot2()}else
  if(mt==="Milk Produced at Community Level"){ifnot3()}
 } 

 function send1() {
   i.setpopi(1)
   axios.post("https://zmdb.onrender.com/milkproduction/add/",senditem1)
   .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);Clearmem();clear_ward();i.setCoordinate("None") })
   .catch(function (error) {  });
  } 

  function send2() {
    i.setpopi(1)
    axios.post("https://zmdb.onrender.com/milkproduction/add/",senditem2)
    .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);Clearmem();clear_ward();i.setCoordinate("None") })
    .catch(function (error) {  });
   } 

   function send3() {
     i.setpopi(1)
     axios.post("https://zmdb.onrender.com/milkproduction/add/",senditem3)
     .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);Clearmem();clear_ward();i.setCoordinate("None") })
     .catch(function (error) {  });
    } 
    

    function ifnotBG() {
      if(reps1===""){i._msg("please enter missing field")}else
      if(reps2===""){i._msg("please enter missing field")}else
      if(Nop===""){i._msg("please enter missing field")}else
      if(gender===""){i._msg("please enter missing field")}else
      if(Id===""){i._msg("please enter missing field")}else
      if(Cn===""){i._msg("please enter missing field")}else{send()}
    }

    function ifnot1() {
      if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
      if(Province===""){i._msg("Please select Province")}else
      if(District===""){i._msg("please select district")}else
      if(Cons ===""){i._msg("please select Constituency")}else
      if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
      if(w ===""){i._msg("please select ward")}else{send1()}
        

      //if(reps1===""){i._msg("please enter missing field")}else
      //if(reps2===""){i._msg("please enter missing field")}else
      //if(Nop===""){i._msg("please enter missing field")}else
      //if(gender===""){i._msg("please enter missing field")}else
      //if(Id===""){i._msg("please enter missing field")}else
      //if(Cn===""){i._msg("please enter missing field")}else
      //if(mt===""){i._msg("please enter missing field")}else

      //if(nomcc===""){i._msg("please enter missing field")}else
      //if(Capacity===""){i._msg("please enter missing field")}else
      //if(nofamers===""){i._msg("please enter missing field")}else
      //if(gof===""){i._msg("please enter missing field")}else
      //if(nocm===""){i._msg("please enter missing field")}else
      //if(volil===""){i._msg("please enter missing field")}else
      //if(nomp===""){i._msg("please enter missing field")}else
      //if(mcbppm===""){i._msg("please enter missing field")}else
      //if(remark1===""){i._msg("please enter missing field")}else{send1()}
    }

    function ifnot2() {
      if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
      if(Province===""){i._msg("Please select Province")}else
      if(District===""){i._msg("please select district")}else
      if(Cons ===""){i._msg("please select Constituency")}else
      if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
      if(w ===""){i._msg("please select ward")}else{send2()}

      //if(Cons===""){i._msg("Please select Constituency")}else

      //if(npmcc===""){i._msg("please enter missing field")}else
      //if(Capacity2===""){i._msg("please enter missing field")}else
      //if(nofsm===""){i._msg("please enter missing field")}else
      //if(gof2===""){i._msg("please enter missing field")}else
      //if(nocm2===""){i._msg("please enter missing field")}else
      //if(vollit===""){i._msg("please enter missing field")}else
      //if(nomp2===""){i._msg("please enter missing field")}else
      //if(rema===""){i._msg("please enter missing field")}else{send2()}
    }//

    function ifnot3() {
      if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
      if(Province===""){i._msg("Please select Province")}else
      if(District===""){i._msg("please select district")}else
      if(Cons ===""){i._msg("please select Constituency")}else
        if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
      if(w ===""){i._msg("please select ward")}else{send3()}

      //if(Cons===""){i._msg("Please select Constituency")}else

      //if(nfpos===""){i._msg("please enter missing field")}else
      //if(nors===""){i._msg("please enter missing field")}else
      //if(tom===""){i._msg("please enter missing field")}else
      //if(qpm===""){i._msg("please enter missing field")}else
      //if(ppl===""){i._msg("please enter missing field")}else{send3()}
    }


      
{/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"Milk production",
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



 
  function ifmax(i,x,m) {
    const mcc1 = document.getElementById(x)
   if(m== 1){ if(i.lenght> 1){ mcc1.value = "LLL" }else{ mcc1.value = "LLL"} }
   if(m== 2){ if(i.lenght> 1){ mcc1.value = "LLL" }else{ mcc1.value = "LLL"} }
   if(m== 3){ if(i.lenght> 1){ mcc1.value = "LLL" }else{ mcc1.value = "LLL"} }
  }
 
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

       <div id="form_header" > Milk Processing Centre</div>
      <div id="dual_form" >
        

      <div id="form_dyn" >

<div id="div_sep" >
                        <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
          <div id="corrds" onClick={e=> i.get_geo() /*setscr(2)*/} >Generate Coordinate</div>
          <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
          <div style={{height:"10px"}} ></div>
          
<div style={{height:"10px"}} ></div>
            <div id="inpthader1_b"  >Reporting Period </div>
      <div id="line" ></div>
<div style={{height:"20px"}} ></div>
<div id="inpthader" >From</div>
<div id="form_input_div" > <input ref={r_reps1} onChange={e=> setreps1(e.currentTarget.value)} id="form_input" type='date' placeholder="" />  </div>
<div id="inpthader" >to </div>
<div id="form_input_div" > <input ref={r_reps2} onChange={e=> setreps2(e.currentTarget.value)} id="form_input" type='date' placeholder="" />  </div>

    <div style={{height:"10px"}} ></div>
  <div id="inpthader" >Name of Livestock Production and Extension Officer/Livestock Technician</div>
<div id="form_input_div" > <input   ref={r_Nop} onChange={e=> setNop(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
<div id="inpthader" >Gender</div>
<select ref={r_gender} onChange={e=> setgender(e.currentTarget.value)} id="form_pulldown" >
<option value="" > Select </option>
<option value="Male" > Male </option>
<option value="Female" > Female </option>
</select>
<div id="inpthader" > ID (NRC) </div>
          <div id="mumy_nrc1" > <input id="nrc_1" maxLength={1} type='number' onChange={e=> ifmax(e.currentTarget.value,"nrc_1",1) } placeholder="" />  </div>{`  /  `}
          <div id="mumy_nrc2" > <input id="nrc_2" maxLength={1} type='number' onChange={e=> ifmax(e.currentTarget.value,"nrc_2",2) } placeholder="" />  </div>{`  /  `}
          <div id="mumy_nrc3" > <input id="nrc_3" maxLength={1} type='number' onChange={e=> ifmax(e.currentTarget.value,"nrc_3",3) } placeholder="" />  </div>


<div id="inpthader" > Contact Number </div>
<div id="form_input_div" > <input  ref={r_Cn} onChange={e=> setCn(e.currentTarget.value)}  id="form_input" type='number' min="0" placeholder="" />  </div>

<select ref={r_mt} id="form_pulldown" onChange={e=> setmt(e.currentTarget.value)} >
<option value="" > Select Collection, Production / Processing Centre </option>
<option value="Milk Collection Centre" > Milk Collection Centre </option>
<option value="Milk Processing Centre" > Milk Processing Centre </option>
<option value="Milk Produced at Community Level" > Milk Produced at Community Level (Informal Milk Production)  </option>
</select>


{/*---------------------------------------M1---------------------------------------------------*/}
<div style={mtype("Milk Collection Centre")} >
<div style={{height:"20px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>

<div id="inpthader" >  Name of MCC </div>
<div id="form_input_div" > <input ref={r_nompc} onChange={e=> setnomcc(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      


      <div id="inpthader"  >Capacity (volume of tank -ltrs)</div>
      <div id="form_input_div" > <input ref={r_Capacity} onChange={e=> setCapacity(e.currentTarget.value) } id="form_input" type='number' placeholder="" />  </div>
      <div id="inpthader"  >Number of farmers supplying milk to MCC</div>
      <div id="form_input_div" > <input ref={r_nofamers} onChange={e=> setnofamers(e.currentTarget.value) } id="form_input" type='number' placeholder="" />  </div>


      <div id="inpthader"  >Number of cows milked</div>
      <div id="form_input_div" > <input ref={r_nocm} onChange={e=> setnocm(e.currentTarget.value) } id="form_input" type='number' placeholder="" />  </div>
<div id="inpthader" >Volume (ltrs) of milk bulked per month</div>
<div id="form_input_div" > <input ref={r_volil} onChange={e=> setvolil(e.currentTarget.value) } id="form_input" type='number' min="0" placeholder="" />  </div>
<div id="inpthader" >Name of processor collecting milk from MCC</div>
<div id="form_input_div" > <input ref={r_nomp} onChange={e=> setnomp(e.currentTarget.value) } id="form_input" type='text' min="0" placeholder="" />  </div>
<div id="inpthader" >Milk collected by processor per month</div>
<div id="form_input_div" > <input ref={r_mcbp} onChange={e=> setmcbppm(e.currentTarget.value) } id="form_input" type='number' min="0" placeholder="" />  </div>
<div id="inpthader" >Remark</div>
<div id="form_input_div2" > <textarea ref={r_remark1} onChange={e=> setremark1(e.currentTarget.value) } id="form_input2" type='text' placeholder="History" />  </div>
</div>


{/*---------------------------------------M2---------------------------------------------------*/}
<div style={mtype("Milk Processing Centre")} >
<div id="inpthader" >  Name of MPC </div>
<div id="form_input_div" > <input ref={r_npmcc} onChange={e=> setnpmcc(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      

<div style={{height:"20px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      <div id="inpthader"  >Capacity (volume of tank -ltrs)</div>
      <div id="form_input_div" > <input ref={r_Capacity2} onChange={e=> setCapacity2(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div id="inpthader"  >Number of farmers supplying milk to MCC</div>
      <div id="form_input_div" > <input ref={r_nofsm} onChange={e=> setnofsm(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>


      <div id="inpthader"  >Number of cows milked</div>
      <div id="form_input_div" > <input ref={r_nocm2} onChange={e=> setnocm2(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
<div id="inpthader" >Volume (ltrs) of milk bulked per month</div>
<div id="form_input_div" > <input ref={r_vollit} onChange={e=> setvollit(e.currentTarget.value) } id="form_input" type='number' min="0" placeholder="" />  </div>
<div id="inpthader" >Name of processor collecting milk from MCC</div>
<div id="form_input_div" > <input ref={r_vollit} onChange={e=> setnomp2(e.currentTarget.value) } id="form_input" type='number' min="0" placeholder="" />  </div>
<div id="inpthader" >Milk collected by processor per month</div>
<div id="form_input_div" > <input ref={r_nomp2} onChange={e=> setTonumofcowsmilked(e.currentTarget.value) } id="form_input" type='number' min="0" placeholder="" />  </div>
<div id="inpthader" >Remark</div>
<div id="form_input_div2" > <textarea ref={r_rema} onChange={e=> setrema(e.currentTarget.value) } id="form_input2" type='text' placeholder="History" />  </div>
</div>

{/*---------------------------------------M3---------------------------------------------------*/}
<div style={mtype("Milk Produced at Community Level")} >

<div id="inpthader" >  Name for place of sale  </div>
<div id="form_input_div" > <input ref={r_nfpos} onChange={e=> setnfpos(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      


<div style={{height:"20px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      <div id="inpthader"  >Number of regular sellers</div>
      <div id="form_input_div" > <input ref={r_nors} onChange={e=> setnors(e.currentTarget.value) } id="form_input" type='number' placeholder="" />  </div>


        
<div style={{height:"10px"}} ></div>
        <div id="inpthader1_b"  > Type of milk </div>
        <div style={{height:"10px"}} ></div>
        <div id="inpthader" ><input type="radio" name="qui" ref={r_tom} onChange={e=> settom(e.currentTarget.checked)} /> Fresh milk </div>
        <div id="inpthader" ><input type="radio" name="qui" ref={r_tom2} onChange={e=> settom(e.currentTarget.checked)} /> Sour milk  </div>
        <div style={{height:"20px"}} ></div>
      
      
      <div id="inpthader"  >Quantity of milk Sold  </div>
      <div id="form_input_div" > <input ref={r_qpm} onChange={e=> setqpm(e.currentTarget.value) } id="form_input" type='number' placeholder="" />  </div>

      <div id="inpthader"  >Price per litre (K)</div>
      <div id="form_input_div" > <input ref={r_ppl} onChange={e=> setppl(e.currentTarget.value) } id="form_input" type='number' placeholder="" />  </div>
</div>



</div>
<div style={{height:"20px"}} ></div>

      </div>
      </div>

      
<div id="p_save" >
<div id="save"onClick={e=> ifnotBG()} > Submit </div></div>

</div>


{/*------------------------------------------------------------------------------------------*/}



  </div>

  )
}

import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';


import loading from './assets/loading.svg';
import './App.css';
import Codegen from './Codegen.js';
import note from './assets/note.svg';


import Ward  from './ward.js';


export default function Hatcheryinfo(i) {
   
    
const [screen, setscreen] = useState(1)
const [scr, setscr] = useState(1)

const main = useRef("")
const main2 = useRef("")




const [Province, sProvince] = useState("")
const [District, sDistrict] = useState("")
const [Cons, sCons] = useState("")
const [w, setw] = useState("")
function clk(i) {  i() }
const clear_w = useRef("")

function clear_ward() { clear_w.current.click();sProvince("");sDistrict("");sCons("");setw("") }


const [Coordinate, setCoordinate] = useState("")
const [user, setuser] = useState("")
const [Station, setStation] = useState("")
const [LPEO, setLPEO] = useState("")
const [LT, setLT] = useState("")
const [LA, setLA] = useState("")
const [Remarks, setRemarks] = useState("")
 

const [faid, setfaid] = useState("")
const [nohi, setnohi] = useState("")
const [fc, setfc] = useState("")
const [selcer, setselcer] = useState("")

const [noticus, setnoticus] = useState("")
const [rsoni, setrsoni] = useState("")
const [tganes, settganes] = useState("")
const [clars, setclars] = useState("")
const [odspfy, setodspfy] = useState("")


const [dp, setdp] = useState("")
const [qd1, setqd1] = useState(0)
const [qd2, setqd2] = useState(0)
const [qd3, setqd3] = useState(0)
const [qd4, setqd4] = useState(0)
const [qd5, setqd5] = useState(0)
const [qd6, setqd6] = useState(0)
const [qd7, setqd7] = useState(0)
const [qd8, setqd8] = useState(0)
const [qd9, setqd9] = useState(0)
const [qd10, setqd10] = useState(0)
const [qd11, setqd11] = useState(0)
const [qd12, setqd12] = useState(0)
const [fork, tefork] = useState("")



const r_faid = useRef("")
const r_nohi = useRef("")
const r_fc = useRef("")
const r_selcer = useRef("")
const r_oths1 = useRef("")
const r_oths2 = useRef("")
const r_fork_1 = useRef("")
const r_fork_2 = useRef("")
const r_fork_3 = useRef("")
const r_fork_4 = useRef("")
const r_fork_5 = useRef("")
const r_fork_6 = useRef("")
const r_fork_7 = useRef("")
const r_fork_8 = useRef("")
const r_fork_9 = useRef("")
const r_fork_10 = useRef("")
const r_fork_11 = useRef("")
const r_fork_12 = useRef("")
const r_forxa1 = useRef("")
const r_forxa2 = useRef("")
const r_forxa3 = useRef("")
const r_forxa4 = useRef("")
const r_forxb1 = useRef("")
const r_forxb2 = useRef("")
const r_forxb3 = useRef("")
const r_forxb4 = useRef("")
const r_forxc1 = useRef("")
const r_forxc2 = useRef("")
const r_forxc3 = useRef("")
const r_forxc4 = useRef("")
const r_forxd1 = useRef("")
const r_forxd2 = useRef("")
const r_forxd3 = useRef("")
const r_forxd4 = useRef("")
const r_forxe1 = useRef("")
const r_forxe2 = useRef("")
const r_forxe3 = useRef("")
const r_forxe4 = useRef("")
const r_forka1 = useRef("")
const r_forka2 = useRef("")
const r_forka3 = useRef("")
const r_forka4 = useRef("")
const r_forka5 = useRef("")
const r_forkb1 = useRef("")
const r_forkb2 = useRef("")
const r_forkb3 = useRef("")
const r_forkb4 = useRef("")
const r_forkb5 = useRef("")
const r_forkc1 = useRef("")
const r_forkc2 = useRef("")
const r_forkc3 = useRef("")
const r_forkc4 = useRef("")
const r_forkc5 = useRef("")
const r_forkd1 = useRef("")
const r_forkd2 = useRef("")
const r_forkd3 = useRef("")
const r_forkd4 = useRef("")
const r_forkd5 = useRef("")
const r_forke1 = useRef("")
const r_forke2 = useRef("")
const r_forke3 = useRef("")
const r_forke4 = useRef("")
const r_forke5 = useRef("")
const r_sof1 = useRef("")
const r_sof2 = useRef("")
const r_sof3 = useRef("")
const r_sof4 = useRef("")
const r_sof5 = useRef("")

function clearform() {

r_faid.current.value =""
r_nohi.current.value =""
r_fc.current.value =""
r_selcer.current.value =""
  
r_oths1.current.checked = false

r_forxa1.current.value = ""
r_forxa2.current.value = ""
r_forxa3.current.value = ""
r_forxa4.current.value = ""
r_forxb1.current.value = ""
r_forxb2.current.value = ""
r_forxb3.current.value = ""
r_forxb4.current.value = ""
r_forxc1.current.value = ""
r_forxc2.current.value = ""
r_forxc3.current.value = ""
r_forxc4.current.value = ""
r_forxd1.current.value = ""
r_forxd2.current.value = ""
r_forxd3.current.value = ""
r_forxd4.current.value = ""
r_forxe1.current.value = ""
r_forxe2.current.value = ""
r_forxe3.current.value = ""
r_forxe4.current.value = ""

r_forka1.current.value = ""
r_forka2.current.value = ""
r_forka3.current.value = ""
r_forka4.current.value = ""
r_forka5.current.value = ""
r_forkb1.current.value = ""
r_forkb2.current.value = ""
r_forkb3.current.value = ""
r_forkb4.current.value = ""
r_forkb5.current.value = ""
r_forkc1.current.value = ""
r_forkc2.current.value = ""
r_forkc3.current.value = ""
r_forkc4.current.value = ""
r_forkc5.current.value = ""
r_forkd1.current.value = ""
r_forkd2.current.value = ""
r_forkd3.current.value = ""
r_forkd4.current.value = ""
r_forkd5.current.value = ""
r_forke1.current.value = ""
r_forke2.current.value = ""
r_forke3.current.value = ""
r_forke4.current.value = ""
r_forke5.current.value = ""

r_fork_1.current.value = ""
r_fork_2.current.value = ""
r_fork_3.current.value = ""
r_fork_4.current.value = ""
r_fork_5.current.value = ""
r_fork_6.current.checked = false
r_fork_7.current.value = ""
r_fork_8.current.value = ""
r_fork_9.current.value = ""
r_fork_10.current.value = ""
r_fork_11.current.value = ""
r_fork_12.current.value = ""

r_sof1.current.value = ""
r_sof2.current.value = ""
r_sof3.current.value = ""
r_sof4.current.value = ""
r_sof5.current.value = ""
}


 function skipchild(e) {
  if(e.nativeEvent) {
    e.nativeEvent.preventDefault();
    e.nativeEvent.stopPropagation();
  }else
  e.preventDefault();
  e.stopPropagation();
}


function rucf1(i) { if(qd1 === 1){setqd1(0)}else{setqd1(1)} }
function rucf2(i) { if(qd2 === 1){setqd2(0)}else{setqd2(1)} }
function rucf3(i) { if(qd3 === 1){setqd3(0)}else{setqd3(1)} }
function rucf4(i) { if(qd4 === 1){setqd4(0)}else{setqd4(1)} }
function rucf5(i) { if(qd5 === 1){setqd5(0)}else{setqd5(1)} }
function rucf6(i) { if(qd6 === 1){setqd6(0)}else{setqd6(1)} }
function rucf7(i) { if(qd7 === 1){setqd7(0)}else{setqd7(1)} }
function rucf8(i) { if(qd8 === 1){setqd8(0)}else{setqd8(1)} }
function rucf9(i) { if(qd9 === 1){setqd9(0)}else{setqd9(1)} }
function rucf10(i) { if(qd10 === 1){setqd10(0)}else{setqd10(1)} }
function rucf11(i) { if(qd11 === 1){setqd11(0)}else{setqd11(1)} }
function rucf12(i) { if(qd12 === 1){setqd12(0)}else{setqd12(1)} }



function rindis1(i) { if(qd1 === 1){ return( {display:"block"} ) }else{ return( {display:"none"} ) } }
function rindis2(i) { if(qd2 === 1){ return( {display:"block"} ) }else{ return( {display:"none"} ) } }
function rindis3(i) { if(qd3 === 1){ return( {display:"block"} ) }else{ return( {display:"none"} ) } }
function rindis4(i) { if(qd4 === 1){ return( {display:"block"} ) }else{ return( {display:"none"} ) } }
function rindis5(i) { if(qd5 === 1){ return( {display:"block"} ) }else{ return( {display:"none"} ) } }
function rindis6(i) { if(qd6 === 1){ return( {display:"block"} ) }else{ return( {display:"none"} ) } }
function rindis7(i) { if(qd7 === 1){ return( {display:"block"} ) }else{ return( {display:"none"} ) } }
function rindis8(i) { if(qd8 === 1){ return( {display:"block"} ) }else{ return( {display:"none"} ) } }
function rindis9(i) { if(qd9 === 1){ return( {display:"block"} ) }else{ return( {display:"none"} ) } }
function rindis10(i) { if(qd10 === 1){ return( {display:"block"} ) }else{ return( {display:"none"} ) } }
function rindis11(i) { if(qd11 === 1){ return( {display:"block"} ) }else{ return( {display:"none"} ) } }
function rindis12(i) { if(qd12 === 1){ return( {display:"block"} ) }else{ return( {display:"none"} ) } }


function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }


  function ifnot() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(w ===""){i._msg("please select ward")}else
    
    if(r_faid===""){i._msg("Please enter missing field")}
    if(r_nohi===""){i._msg("Please enter missing field")}
    if(r_fc===""){i._msg("Please enter missing field")}
    if(r_selcer===""){i._msg("Please enter missing field")}else{send()}
  }

 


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
    email:i.u_email,
    Province:Province,
    District:District,
    Cons:Cons,
    w:w,
    Coordinate:i.Coordinate,
    faid:r_faid.current.value,
    nohi:r_nohi.current.value,
    fc:r_fc.current.value,
    selcer:r_selcer.current.value,
    oths1:r_oths1.current.value,
    oths2:r_oths2.current.value,
    fork_1:r_fork_1.current.value,
    fork_2:r_fork_2.current.value,
    fork_3:r_fork_3.current.value,
    fork_4:r_fork_4.current.value,
    fork_5:r_fork_5.current.value,
    fork_6:r_fork_6.current.value,
    fork_7:r_fork_7.current.value,
    fork_8:r_fork_8.current.value,
    fork_9:r_fork_9.current.value,
    fork_10:r_fork_10.current.value,
    fork_11:r_fork_11.current.value,
    fork_12:r_fork_12.current.value,
    forxa1:r_forxa1.current.value,
    forxa2:r_forxa2.current.value,
    forxa3:r_forxa3.current.value,
    forxa4:r_forxa4.current.value,
    forxb1:r_forxb1.current.value,
    forxb2:r_forxb2.current.value,
    forxb3:r_forxb3.current.value,
    forxb4:r_forxb4.current.value,
    forxc1:r_forxc1.current.value,
    forxc2:r_forxc2.current.value,
    forxc3:r_forxc3.current.value,
    forxc4:r_forxc4.current.value,
    forxd1:r_forxd1.current.value,
    forxd2:r_forxd2.current.value,
    forxd3:r_forxd3.current.value,
    forxd4:r_forxd4.current.value,
    forxe1:r_forxe1.current.value,
    forxe2:r_forxe2.current.value,
    forxe3:r_forxe3.current.value,
    forxe4:r_forxe4.current.value,
    forka1:r_forka1.current.value,
    forka2:r_forka2.current.value,
    forka3:r_forka3.current.value,
    forka4:r_forka4.current.value,
    forka5:r_forka5.current.value,
    forkb1:r_forkb1.current.value,
    forkb2:r_forkb2.current.value,
    forkb3:r_forkb3.current.value,
    forkb4:r_forkb4.current.value,
    forkb5:r_forkb5.current.value,
    forkc1:r_forkc1.current.value,
    forkc2:r_forkc2.current.value,
    forkc3:r_forkc3.current.value,
    forkc4:r_forkc4.current.value,
    forkc5:r_forkc5.current.value,
    forkd1:r_forkd1.current.value,
    forkd2:r_forkd2.current.value,
    forkd3:r_forkd3.current.value,
    forkd4:r_forkd4.current.value,
    forkd5:r_forkd5.current.value,
    forke1:r_forke1.current.value,
    forke2:r_forke2.current.value,
    forke3:r_forke3.current.value,
    forke4:r_forke4.current.value,
    forke5:r_forke5.current.value,
    sof1:r_sof1.current.value,
    sof2:r_sof2.current.value,
    sof3:r_sof3.current.value,
    sof4:r_sof4.current.value,
    sof5:r_sof5.current.value,
    id:Codegen()
  }


function send() {
  i.setpopi(1)
  axios.post("http://127.0.0.1:4000/hatcheryinfo/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 


 {/*-------------------------------------------------------------------------------------------------------------*/}
 
  const [comnote, setcomnote] = useState("")
  const [comtrans, setcomtrans] = useState("mini")
  const r_comt = useRef("")
 
 const sendcmt = {
   module:"Hatchery information",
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
    
    <div >
      
{/*-------------------------------------------------------------------------------------------------------------------*/}
      <div id={comtrans} onClick={e=> ifout()} >
        <div id="" ></div>
      <div id="form_input_div2" > <textarea ref={r_comt}   id="form_input2" type='text' placeholder="Comment" />  </div>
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

       <div id="dual_form" >
        

      <div id="form_dyn"  >

      <div id="inpthader"  >Hatchery Production Reporting Form</div>
<div id="div_sep" >
        <Ward  wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w}  />
    
<div style={{height:"20px"}} ></div>
          <div id="inpthader" >Farmer ID (TPIN)</div>
          <div id="form_input_div" > <input ref={r_faid}   id="form_input" type='text' placeholder="" />  </div>
          <div id="inpthader" >Name of Hatchery</div>
          <div id="form_input_div" > <input ref={r_nohi}   id="form_input" type='text' placeholder="" />  </div>
          <div id="inpthader" >Farmer Contact</div>
          <div id="form_input_div" > <input ref={r_fc}   id="form_input" type='number' min="0" placeholder="" />  </div>

    <select  id="form_pulldown" ref={r_selcer}  >
          <option value=""> Select Certificaton  </option> 
          <option value="Certified"> Certified  </option> 
          <option value="Not Certified"> Not Certified  </option>
          </select >




          <div style={{height:"20px"}} ></div>
          <div id="inpthader1_b"  >  FINGERING  PRODUCTION </div>
          <div style={{height:"20px"}} ></div>
          <div id="inpthader1_b"  >  Type of broodstock </div>
          
      <div style={{height:"20px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
          <div id="inpthader"   ><input ref={r_fork_1}  type='checkbox' onClick={e=> rucf1(1)} /> O. niloticus </div>
          <div style={rindis1(qd1)} >
          <div id="form_input_div" > <input ref={r_forxa1}   id="form_input" type='text' placeholder="Number of broodstock produced" />  </div>
          <div id="form_input_div" > <input ref={r_forxa2}   id="form_input" type='text' placeholder="Source of broodstock" />  </div>
          <div id="form_input_div" > <input ref={r_forxa3}   id="form_input" type='text' placeholder="Number of broodstock sold per species/month" />  </div>
          <div id="form_input_div" > <input ref={r_forxa4}   id="form_input" type='text' placeholder="Unit Price (ZMW)" />  </div>
      <div style={{height:"20px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
          </div>
      

    

      <div id="inpthader" ><input ref={r_fork_2}  type='checkbox'  onClick={e=> rucf2(2)} /> O.andersonii </div>
      <div style={rindis2(qd2)} >
          <div id="form_input_div" > <input ref={r_forxb1}   id="form_input" type='text' placeholder="Number of broodstock produced" />  </div>
          <div id="form_input_div" > <input ref={r_forxb2}   id="form_input" type='text' placeholder="Source of broodstock" />  </div>
          <div id="form_input_div" > <input ref={r_forxb3}   id="form_input" type='text' placeholder="Number of broodstock sold per species/month" />  </div>
          <div id="form_input_div" > <input ref={r_forxb4}   id="form_input" type='text' placeholder="Unit Price (ZMW)" />  </div>
      <div style={{height:"20px"}} ></div>
      <div id="line" ></div> 
      <div style={{height:"20px"}} ></div>
      </div>

    

      <div id="inpthader" ><input ref={r_fork_3}  type='checkbox'  onClick={e=> rucf3(3)} /> O. macrochir </div>
      <div style={rindis3(qd3)} >
          <div id="form_input_div" > <input ref={r_forxc1}   id="form_input" type='text' placeholder="Number of broodstock at the hatchery" />  </div>
          <div id="form_input_div" > <input ref={r_forxc2}   id="form_input" type='text' placeholder="Source of broodstock" />  </div>
          <div id="form_input_div" > <input ref={r_forxc3}   id="form_input" type='text' placeholder="Number of broodstock sold per species/month" />  </div>
          <div id="form_input_div" > <input ref={r_forxc4}   id="form_input" type='text' placeholder="Unit Price (ZMW)" />  </div>
      <div style={{height:"20px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      </div>

    

      <div id="inpthader" ><input ref={r_fork_4}  type='checkbox'  onClick={e=> rucf4(4)} /> O. tanganicae </div>
      <div style={rindis4(qd4)} >
          <div id="form_input_div" > <input ref={r_forxd1}   id="form_input" type='text' placeholder="Number of broodstock at the hatchery" />  </div>
          <div id="form_input_div" > <input ref={r_forxd2}   id="form_input" type='text' placeholder="Source of broodstock" />  </div>
          <div id="form_input_div" > <input ref={r_forxd3}   id="form_input" type='text' placeholder="Number of broodstock sold per species/month" />  </div>
          <div id="form_input_div" > <input ref={r_forxd4}   id="form_input" type='text' placeholder="Unit Price (ZMW)" />  </div>
      <div style={{height:"20px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      </div>

    

      <div id="inpthader" ><input ref={r_fork_5}  type='checkbox'  onClick={e=> rucf5(5)} /> Clarias species </div>
      <div style={rindis5(qd5)} >
          <div id="form_input_div" > <input ref={r_forxe1}   id="form_input" type='text' placeholder="Number of broodstock at the hatchery" />  </div>
          <div id="form_input_div" > <input ref={r_forxe2}   id="form_input" type='text' placeholder="Source of broodstock" />  </div>
          <div id="form_input_div" > <input ref={r_forxe3}   id="form_input" type='text' placeholder="Number of broodstock sold per species/month" />  </div>
          <div id="form_input_div" > <input ref={r_forxe4}   id="form_input" type='text' placeholder="Unit Price (ZMW)" />  </div>
      <div style={{height:"20px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      </div>

    

      <div id="inpthader" ><input ref={r_fork_6}  type='checkbox'  onClick={e=> rucf6(6)} /> others(specify) </div>
      <div style={rindis6(qd6)} >
          <div id="form_input_div" > <input ref={r_fork_7}   id="form_input" type='text'/>  </div>
      <div style={{height:"20px"}} ></div>
      </div>

    



    
      <div style={{height:"20px"}} ></div>
          <div id="inpthader1_b"  >  FINGERING PRODUCTION AND SALES </div>
      <div style={{height:"5px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"10px"}} ></div>
      <div id="inpthader"  >  Type of fingerlings </div>
          
      <div style={{height:"20px"}} ></div>
          <div id="inpthader"   ><input ref={r_fork_8}  type='checkbox' onClick={e=> rucf7(7)} /> O. niloticus </div>
          <div style={rindis7(qd7)} >
          <div id="form_input_div" > <input ref={r_forka1}   id="form_input" type='text' placeholder="Number of fingerling produced" />  </div>
          <div id="form_input_div" > <input ref={r_forka2}   id="form_input" type='text' placeholder="Source of fingerling" />  </div>
          <div id="form_input_div" > <input ref={r_forka3}   id="form_input" type='text' placeholder="Number of fingerling sold per species/month" />  </div>
          <div id="form_input_div" > <input ref={r_forka4}   id="form_input" type='number' min="0" placeholder="Price" />  </div>
          <div id="form_input_div" > <input ref={r_forka5}   id="form_input" type='text' placeholder="Main market" /> </div>
          <div id="" > 

          <select  ref={r_sof1}   id="form_pulldown" >
                <option value="">Select Source of Feed </option> 
                <option value="On farm"> On farm </option> 
                <option value="Within District"> Within District </option>
                <option value="Outside District"> Outside District </option>
                <option value="Outside Country"> Outside Country </option>
                <option value="od3"> others(specify) </option>
                </select >  </div>
      <div style={{height:"20px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
          </div>
      

    

      <div id="inpthader" ><input ref={r_fork_9}  type='checkbox'  onClick={e=> rucf8(8)} /> O.andersonii </div>
      <div style={rindis8(qd8)} >
          <div id="form_input_div" > <input ref={r_forkb1}   id="form_input" type='text' placeholder="Number of fingerling produced" />  </div>
          <div id="form_input_div" > <input ref={r_forkb2}   id="form_input" type='text' placeholder="Source of fingerling" />  </div>
          <div id="form_input_div" > <input ref={r_forkb3}   id="form_input" type='text' placeholder="Number of fingerling sold per species/month" />  </div>
          <div id="form_input_div" > <input ref={r_forkb4}   id="form_input" type='number' min="0" placeholder="Price" />  </div>
          <div id="form_input_div" > <input ref={r_forkb5}   id="form_input" type='text' placeholder="Main market" /> </div>
          
          <div id="" > 

          <select ref={r_sof2}   id="form_pulldown"  >
                <option value="">Select Source of Feed </option> 
                <option value="On farm"> On farm </option> 
                <option value="Within District"> Within District </option>
                <option value="Outside District"> Outside District </option>
                <option value="Outside Country"> Outside Country </option>
                <option value="od3"> others(specify) </option>
                </select >  </div>
      <div style={{height:"20px"}} ></div>
      </div>

    

      <div id="inpthader" ><input ref={r_fork_10}  type='checkbox'  onClick={e=> rucf9(9)} /> O. macrochir </div>
      <div style={rindis9(qd9)} >
          <div id="form_input_div" > <input ref={r_forkc1}   id="form_input" type='text' placeholder="Number of fingerling produced" />  </div>
          <div id="form_input_div" > <input ref={r_forkc2}   id="form_input" type='text' placeholder="Source of fingerling" />  </div>
          <div id="form_input_div" > <input ref={r_forkc3}   id="form_input" type='text' placeholder="Number of fingerling sold per species/month" />  </div>
          <div id="form_input_div" > <input ref={r_forkc4}   id="form_input" type='number' min="0" placeholder="Price" />  </div>
          <div id="form_input_div" > <input ref={r_forkc5}   id="form_input" type='text' placeholder="Main market" /> </div>
          <div id="" > 
            
          <select ref={r_sof3}  id="form_pulldown"  >
                <option value="">Select Source of Feed </option> 
                <option value="On farm"> On farm </option> 
                <option value="Within District"> Within District </option>
                <option value="Outside District"> Outside District </option>
                <option value="Outside Country"> Outside Country </option>
                <option value="od3"> others(specify) </option>
                </select >  </div>
      <div style={{height:"20px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      </div>

    

      <div id="inpthader" ><input ref={r_fork_11}  type='checkbox'  onClick={e=> rucf10(10)} /> O. tanganicae </div>
      <div style={rindis10(qd10)} >
          <div id="form_input_div" > <input ref={r_forkd1}   id="form_input" type='text' placeholder="Number of fingerling produced" />  </div>
          <div id="form_input_div" > <input ref={r_forkd2}   id="form_input" type='text' placeholder="Source of fingerling" />  </div>
          <div id="form_input_div" > <input ref={r_forkd3}   id="form_input" type='text' placeholder="Number of fingerling sold per species/month" />  </div>
          <div id="form_input_div" > <input ref={r_forkd4}   id="form_input" type='number' min="0" placeholder="Price" />  </div>
          <div id="form_input_div" > <input ref={r_forkd5}   id="form_input" type='text' placeholder="Main market" /> </div>
          <div id="" > 

          <select ref={r_sof4}  id="form_pulldown"  >
                <option value="">Select Source of Feed </option> 
                <option value="On farm"> On farm </option> 
                <option value="Within District"> Within District </option>
                <option value="Outside District"> Outside District </option>
                <option value="Outside Country"> Outside Country </option>
                <option value="od3"> others(specify) </option>
                </select >  </div>
      <div style={{height:"20px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      </div>

    

      <div id="inpthader" ><input ref={r_fork_12}  type='checkbox'  onClick={e=> rucf11(11)} /> Clarias species </div>
      <div style={rindis11(qd11)} >
          <div id="form_input_div" > <input ref={r_forke1}   id="form_input" type='text' placeholder="Number of fingerling produced" />  </div>
          <div id="form_input_div" > <input ref={r_forke2}   id="form_input" type='text' placeholder="Source of fingerling" />  </div>
          <div id="form_input_div" > <input ref={r_forke3}   id="form_input" type='text' placeholder="Number of fingerling sold per species/month" />  </div>
          <div id="form_input_div" > <input ref={r_forke4}   id="form_input" type='number' min="0" placeholder="Price" />  </div>
          <div id="form_input_div" > <input ref={r_forke5}   id="form_input" type='text' placeholder="Main market" /> </div>
          <div id="" > 

          <select ref={r_sof5}  id="form_pulldown"  >
                <option value="">Select Source of Feed </option> 
                <option value="On farm"> On farm </option> 
                <option value="Within District"> Within District </option>
                <option value="Outside District"> Outside District </option>
                <option value="Outside Country"> Outside Country </option>
                <option value="od3"> others(specify) </option>
                </select >  </div>
      <div style={{height:"20px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      </div>


      <div id="inpthader" ><input ref={r_oths1}  type='checkbox'  onClick={e=> rucf12(12)} /> others(specify) </div>
      <div style={rindis12(qd12)} >
          <div id="form_input_div" > <input ref={r_oths2}   id="form_input" type='text' />  </div>

      <div style={{height:"20px"}} ></div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      </div>

      
      <div style={{height:"20px"}} ></div>
      <div > 



      </div>

      <div style={{height:"20px"}} ></div>
    




{/*------------------------------------------------------------------------------------------------------------------*/}


</div>

</div></div>
       
       
       
      <div id="p_save" >
        <div id="save" onClick={e=> { ifnot()}}  >Submit</div></div>


       </div>


{/*------------------------------------------------------------------------------------------*/}

  </div>

  )
}

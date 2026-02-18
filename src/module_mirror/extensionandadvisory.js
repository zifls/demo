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

export default function Animalhealthsurveillance(i) {
   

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

const [exad, setexad] = useState("")
const [dp, setdp] = useState("")
const [Totc, setTotc] = useState("")
const [Notc, setNotc] = useState("")
const [mad, setmad] = useState("")
const [fad, setfad] = useState("")
const [myth, setmyth] = useState("")
const [futh, setfuth] = useState("")
const [tc, settc] = useState("")
const [Td, setTd] = useState("")
const [TdN, setTdN] = useState("")
const [Nor, setNor] = useState("")
const [Npp, setNpp] = useState("")
const [tom, settom] = useState("Meeting")
const [Aoc, setAoc] = useState("")
const [aoc, setaoc] = useState("Stocking & restocking")
const [aoco, setaoco] = useState("")
const [Clfs, setClfs] = useState("")
const [cc1, setcc1] = useState("")
const [cc2, setcc2] = useState("")
const [cc3, setcc3] = useState("")
const [cc4, setcc4] = useState("")
const [Number2, setNumber2] = useState("")


   const r_exad = useRef("")
   const r_dp = useRef("")
   const r_Totc = useRef("")
   const r_Notc = useRef("")
   const r_mad = useRef("")
   const r_fad = useRef("")
   const r_myth = useRef("")
   const r_futh = useRef("")
   const r_tc = useRef("")
   const r_Td = useRef("")
   const r_TdN = useRef("")
   const r_Nor = useRef("")
   const r_Npp = useRef("")
   const r_tom = useRef("")
   const r_Aoc = useRef("")
   const r_aoc = useRef("")
   const r_aoco = useRef("")
   const r_Clfs = useRef("")
   const r_cc1 = useRef("")
   const r_cc2 = useRef("")
   const r_cc3 = useRef("")
   const r_cc4 = useRef("")
   const r_Number2 = useRef("")



 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _aoc(i) { if(aoc === "Other"){ return({display:"block"}) }else{ return({display:"none"})} }

function clearform(){
  r_exad.current.value = ""
  r_dp.current.value = ""
  r_Totc.current.value = ""
  r_Notc.current.value = ""
  r_mad.current.value = ""
  r_fad.current.value = ""
  r_myth.current.value = ""
  r_futh.current.value = ""
  r_tc.current.value = ""
  r_Td.current.value = ""
  r_TdN.current.value = ""
  r_Nor.current.value = ""
  r_Npp.current.value = ""
  r_tom.current.value = ""
  r_Aoc.current.value = ""
  r_aoc.current.value = ""
  r_aoco.current.value = ""
  r_Clfs.current.value = ""
  r_cc1.current.value = ""
  r_cc2.current.value = ""
  r_cc3.current.value = ""
  r_cc4.current.value = ""
  r_Number2.current.value = ""

}


 function update() {
  socket.emit("remote","Update")
 }
 

 function clearmem() {
    setexad("")
    setdp("")
    setTotc("")
    setNotc("")
    setmad("")
    setfad("")
    setmyth("")
    setfuth("")
    settc("")
    setTd("")
    setTdN("")
    setNor("")
    setNpp("")
    settom("")
    setAoc("")
    setaoc("")
    setaoco("")
    setClfs("")
    setcc1("")
    setcc2("")
    setcc3("")
    setcc4("")
    setNumber2("")
 }
 
  function ifnot() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(w ===""){i._msg("please select ward")}else{send()}

    //if(exad===""){i._msg("Please enter missing field")}else
    //if(dp===""){i._msg("Please enter missing field")}else
    //if(mad===""){i._msg("Please enter missing field")}else
    //if(fad===""){i._msg("Please enter missing field")}else
    //if(myth===""){i._msg("Please enter missing field")}else
    //if(futh===""){i._msg("Please enter missing field")}else{send()}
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
    exad:exad,
    dp:dp,
    Totc:Totc,
    Notc:Notc,
    mad:mad,
    fad:fad,
    myth:myth,
    futh:futh,
    tc:tc,
    Td:Td,
    TdN:TdN,
    Nor:Nor,
    Npp:Npp,
    tom:tom,
    Aoc:Aoc,
    aoc:aoc,
    aoco:aoco,
    Clfs:Clfs,
    cc1:cc1,
    cc2:cc2,
    cc3:cc3,
    cc4:cc4,
    Number2:Number2,
    id:Codegen()
  }


function send() {
  i.setpopi(1)
  axios.post("http://127.0.0.1:4000/extensionandadvisory/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);clearmem();clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 

 function _dp(i,x) {
  if(i===x){return({display:"block"})}else{return({display:"none"})}
 }

 function ops() {
      return(
            
          <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Attendees </th>
        <th id="t1" >Number </th>
        </tr>




        <tr>
<td id="table_mini" >  Male adults  </td>
<td id="table_mini" >  <input ref={r_mad} onChange={e=> setmad(e.currentTarget.value)}  id="mini_box3" type='number' min="0"/>  </td>
</tr>
<tr>
<td id="table_mini" >  Female adults  </td>
<td id="table_mini" >  <input ref={r_fad} onChange={e=> setfad(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  Male youths  </td>
<td id="table_mini" >  <input ref={r_myth} onChange={e=> setmyth(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  Female youths </td>
<td id="table_mini" >  <input ref={r_futh} onChange={e=> setfuth(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>

</table>
      )
 }


 
 {/*-------------------------------------------------------------------------------------------------------------*/}
 
  const [comnote, setcomnote] = useState("")
  const [comtrans, setcomtrans] = useState("mini")
  const r_comt = useRef("")
 
 const sendcmt = {
   module:"Extension and advisory",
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
      <div style={_lscr(1)} >
  <div id="Overcover_centralizer2" style={_flashload(1)} >
    <div id="processing" >
      <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
      </div>
      </div>
   </div>

    <div id="form_header" > Extension and advisory services </div>
  <div id="dual_form"  >
  <div id="form_dyn" >
        <div id="div_sep" >
          
            <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
  <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
          <div style={{height:"10px"}} ></div>
              
              <div id="inpthader" >Gender</div>
              <select  id="form_pulldown" ref={r_exad} onClick={e=> setexad()}  >
                    <option value=""> Select Gender</option> 
                    <option value="Male"> Male  </option> 
                    <option value="Female"> Female </option>
                    </select >
          <div style={{height:"10px"}} ></div>
          
                    <div id="inpthader" >Trainings</div>
              <select  id="form_pulldown" ref={r_dp} onChange={e=> setdp(e.currentTarget.value)} >
                    <option value=""> Select  Trainings</option> 
                    <option value="dp1"> Trainings </option>
                    <option value="dp2"> Demonstrations </option>
                    <option value="dp3"> Visits; Meetings; Sensitisations etc </option>
                    <option value="dpx"> More (Cooperating Partners/NGOs) </option>
                    </select >

    
{/*---------------------------------------------------------------------------------------------------------------------------------*/}
          <div style={_dp(dp,"dp1")} >
                <div id="inpthader1_b"  >  Trainings </div>
          <div style={{height:"20px"}} ></div>
          <div id="line" ></div>
                <div id="inpthader"  >Type of training conducted</div>
                <div id="form_input_div" > <input id="form_input" type='text'    ref={r_Totc} onChange={e=>  setTotc(e.currentTarget.value)} />  </div>
                <div id="inpthader"  >Number of trainings conducted per month</div>
                <div id="form_input_div" > <input id="form_input" type='text'   ref={r_Notc} onChange={e=>  setNotc(e.currentTarget.value)}/>  </div>
          
                <div id="inpthader1_b" >Attendees</div>

          <div style={{height:"10px"}} ></div>
          {ops()}

<div style={{height:"20px"}} ></div>
                <div id="inpthader"  >Topics covered</div>
                <div id="form_input_div" > <textarea id="form_input2" type='text'   ref={r_tc} onChange={e=>  settc(e.currentTarget.value)}/>  </div>
          
          </div>
          
     
{/*---------------------------------------------------------------------------------------------------------------------------------*/}           
          <div style={_dp(dp,"dp2")} >
                <div id="inpthader1_b"  >  Demonstrations </div>
          <div style={{height:"20px"}} ></div>
          <div id="line" ></div>
                <div id="inpthader"  >Technologies demonstrated</div>
                <div id="form_input_div" > <input id="form_input" type='text'   ref={r_Td} onChange={e=>  setTd(e.currentTarget.value)}/>  </div>
                <div id="inpthader"  >Number of technologies transfered per month</div>
                <div id="form_input_div" > <input id="form_input" type='text'  ref={r_TdN} onChange={e=>  setTdN(e.currentTarget.value)} />  </div>


                
<div style={{height:"20px"}} ></div>
          <div id="inpthader1_b" > Attendees  </div>
          <div style={{height:"10px"}} ></div>
          {ops()}

          <div style={{height:"20px"}} ></div>


                    <div id="inpthader"  >Number of attendees</div>
                <div id="form_input_div" > <input id="form_input" type='text'  ref={r_Nor} onChange={e=>  setNor(e.currentTarget.value)} />  </div>
          
          </div>
          
{/*---------------------------------------------------------------------------------------------------------------------------------*/}
          
          
          <div style={_dp(dp,"dp3")} >
                <div id="inpthader1_b"  >  Visits; Meetings; Sensitisations etc </div>
          <div style={{height:"20px"}} ></div>
          <div id="line" ></div>
                <div id="inpthader" ref={r_tom} onChange={e=> settom(e.currentTarget.value)} >Type</div>
              <select  id="form_pulldown"  >
                    <option value="Meeting"> Meeting </option> 
                    <option value="Visit"> Visit  </option> 
                    <option value="Sensitisation"> Sensitisation </option>
                    <option value="Workshop"> Workshop </option>
                    </select >
                    <div style={{height:"10px"}} ></div>
                <div id="inpthader"  > Number per month </div>
                <div id="form_input_div" > <input id="form_input" type='text'  ref={r_Npp} onChange={e=>  setNpp(e.currentTarget.value)} />  </div>
                <div style={{height:"40px"}} ></div>
          
                <div id="inpthader1_b" >Target</div>
                <div style={{height:"10px"}} ></div>
                {ops()}
                <div style={{height:"40px"}} ></div>
                




                <div id="inpthader1_b" >Actual</div>
                <div style={{height:"10px"}} ></div>
                {ops()}
                <div style={{height:"10px"}} ></div>

          
          </div>

{/*---------------------------------------------------------------------------------------------------------------------------------*/}
          <div style={_dp(dp,"dpx")} >
          <div id="inpthader1_b"  >   Cooperating Partners/NGOs </div>
          <div style={{height:"20px"}} ></div>
          <div id="line" ></div>
          <div style={{height:"20px"}} ></div>
                    <div id="inpthader"  style={{display:"none"}} > Area of cooperation </div>
                <div id="form_input_div" style={{display:"none"}} > <input id="form_input" type='text'  ref={r_Aoc} onChange={e=>  setAoc(e.currentTarget.value)} />  </div>
    <div id="inpthader" >Area of cooperation</div>
    <select  id="form_pulldown" ref={r_aoc} onChange={e=> setaoc(e.currentTarget.value)}  >
          <option value="Stocking & restocking"> Stocking & restocking  </option> 
          <option value="Forage seed distribution"> Forage seed distribution  </option> 
          <option value="Extension services"> Extension services </option>
          <option value="Research"> Research </option>
          <option value="Financial support"> Financial support </option>
          <option value="Technical support"> Technical support </option>
          <option value="Other"> Other (specify) </option>
          </select >
                <div id="form_input_div" style={_aoc()}  > <input id="form_input" type='text' ref={r_aoco} onChange={e=>  setaoco(e.currentTarget.value)}  />  </div>

                <div id="inpthader1_b"  >  Community Livestock Faciltators </div>
          <div style={{height:"20px"}} ></div>
          <div id="line" ></div>
                    <div id="inpthader"  > Category of CLFs </div>
                <div id="form_input_div" > <input id="form_input" type='text' ref={r_Clfs} onChange={e=>  setClfs(e.currentTarget.value)} />  </div>
                <div style={{height:"10px"}} ></div>
                
                <div  id="ch_option" style={{display:"none"}} > <input name="bydo" type='checkbox' placeholder="" ref={r_cc1} onChange={e=>  setcc1(e.currentTarget.value)}  />  Male adults </div>
                <div  id="ch_option" style={{display:"none"}} > <input name="bydo" type='checkbox' placeholder="" ref={r_cc2} onChange={e=>  setcc2(e.currentTarget.value)}  />  Female adults </div>
                <div  id="ch_option" style={{display:"none"}} > <input name="bydo" type='checkbox' placeholder="" ref={r_cc3} onChange={e=>  setcc3(e.currentTarget.value)}  />  Male youths </div>
                <div  id="ch_option" style={{display:"none"}} > <input name="bydo" type='checkbox' placeholder="" ref={r_cc4} onChange={e=>  setcc4(e.currentTarget.value)}  />  Female youths </div>
          {ops()}
                <div style={{height:"20px"}} ></div>
                <div id="inpthader"  > Number </div>
                <div id="form_input_div" > <input id="form_input" type='text' ref={r_Number2} onChange={e=>  setNumber2(e.currentTarget.value)}  />  </div>
          </div>


        </div>
        
      </div>

    </div>


    <div id="p_save" style={{display:"none"}}  >
    <div id="save" onClick={e=>  setscr(2)} >Preveiw</div>
    </div>

    <div style={{height:"30px"}} ></div>
    
<div id="p_save" >
<div id="save"onClick={e=>  ifnot()} > Submit </div></div>

</div>


{/*---------------------------------------------------------------------------------------------*/}




  </div>

  )
}

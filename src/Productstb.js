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

export default function Productstb(i) {

  
  const [Province, sProvince] = useState("")
  const [District, sDistrict] = useState("")
  const [Cons, sCons] = useState("")
  const [w, setw] = useState("")
  const [Coordinate, setCoordinate] = useState("")
  function clk(i) {  i() }
  const clear_w = useRef("")
  
  function clear_ward() { clear_w.current.click();sProvince("");sDistrict("");sCons("");setw("") }
   
    
const [screen, setscreen] = useState(1)
const [scr, setscr] = useState(1)

const [gender, setgender] = useState("")
const [FarmerID, setFarmerID] = useState("")
const [FarmerEs, setFarmerEs] = useState("")
const [Farmerc, setFarmerc] = useState("")
const [prd, setprd] = useState("")
const [SlaughterN, setSlaughterN] = useState("")
const [facility, setfacility] = useState("")
const [other, setother] = useState("")
const [cat, setcat] = useState("")
const [got, setgot] = useState("")
const [shp, setshp] = useState("")
const [pig, setpig] = useState("")
const [Tlweight, setTlweight] = useState("")
const [Noas, setNoas] = useState("")
const [Dressout, setDressout] = useState("")
const [Qomeat, setQomeat] = useState("")
const [Unitprice, setUnitprice] = useState("")
const [Erevenue, setErevenue] = useState("")
const [tof, settof] = useState("")
const [other2, setother2] = useState("")
const [top, settop] = useState("")
const [Noas1, setNoas1] = useState("")
const [Nohsp, setNohsp] = useState("")
const [Nohss, setNohss] = useState("")
const [Numbersold, setNumbersold] = useState("")
const [pphs, setpphs] = useState("")




const r_grnder = useRef("")
const r_FarmerID = useRef("")
const r_FarmerEs = useRef("")
const r_Farmerc = useRef("")
const r_sp = useRef("")
const r_SlaughterN = useRef("")
const r_facility = useRef("")
const r_odaf = useRef()
const r_Tlweight = useRef("")
const r_Noas = useRef("")
const r_Dressout = useRef("")
const r_Qomeat = useRef("")
const r_Unitprice = useRef("")
const r_Erevenue = useRef("")
const r_Noas1 = useRef("")
const r_Nohsp = useRef("")
const r_Nohss = useRef("")
const r_Numbersold = useRef("")
const r_pphs = useRef("")
const r_cat = useRef("")
const r_got = useRef("")
const r_shp = useRef("")
const r_pig = useRef("")
const r_top = useRef("")



 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _popod() { if(facility === "Other"){ return({display:"block"}) }else{ return({display:"none"})} }
 function _sother2() { if(tof === "Other"){return({display:"block"})}else{return({display:"none"})} }

function clearform(){
    r_FarmerID.current.value = ""
    r_FarmerEs.current.value = ""
    r_Farmerc.current.value = ""
    r_sp.current.value = ""
    r_SlaughterN.current.value = ""
    r_facility.current.value = ""
    r_odaf.current.value = ""
    r_Tlweight.current.value = ""
    r_Noas.current.value = ""
    r_Dressout.current.value = ""
    r_Qomeat.current.value = ""
    r_Unitprice.current.value = ""
    r_Erevenue.current.value = ""
    r_Noas1.current.value = ""
    r_Nohsp.current.value = ""
    r_Nohss.current.value = ""
    r_Numbersold.current.value = ""
    r_pphs.current.value = ""
    r_cat.current.checked = false
    r_got.current.checked = false
    r_shp.current.checked = false
    r_pig.current.checked = false
    r_top.current.checked = false
}


function clearform2(){r_SlaughterN.current.value = "";r_facility.current.value = "";
    r_odaf.current.value = "";r_Tlweight.current.value = "";r_Noas.current.value = "";
    r_Dressout.current.value = "";r_Qomeat.current.value = "";r_Unitprice.current.value = "";
    r_Erevenue.current.value = "";r_Noas1.current.value = "";r_Nohsp.current.value = "";
    r_Nohss.current.value = "";r_Numbersold.current.value = "";r_pphs.current.value = "";
    r_cat.current.value = "";r_got.current.value = "";r_shp.current.value = "";r_pig.current.value = "";
    r_top.current.value = ""
}


function Clearmem2() {
  setSlaughterN("");setfacility("");
  setcat("");setgot("");setshp("");setpig("");setTlweight("");setNoas("");setDressout("");
  setQomeat("");setUnitprice("");setErevenue("");settof("");setother2("");setNoas1("");setNohsp("");setNohss("");
  setNumbersold("");setpphs("")
}

function Clearmem() {
  setFarmerID("")
  setFarmerEs("")
  setFarmerc("")
  setprd("")
  setSlaughterN("")
  setfacility("")
  setother("")
  setcat("")
  setgot("")
  setshp("")
  setpig("")
  setTlweight("")
  setNoas("")
  setDressout("")
  setQomeat("")
  setUnitprice("")
  setErevenue("")
  settof("")
  setother2("")
  setNoas1("")
  setNohsp("")
  setNohss("")
  setNumbersold("")
  setpphs("")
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
  gender:gender,
  FarmerID:FarmerID,
  FarmerEs:FarmerEs,
  Farmerc:Farmerc,
  prd:prd,
  SlaughterN:SlaughterN,
  facility:facility,
  other:other,
  cat:cat,
  got:got,
  shp:shp,
  pig:pig,
  Tlweight:Tlweight,
  Noas:Noas,
  Dressout:Dressout,
  Qomeat:Qomeat,
  Unitprice:Unitprice,
  Erevenue:exp_rev(Tlweight,Unitprice),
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
 gender:gender,
 FarmerID:FarmerID,
 FarmerEs:FarmerEs,
 Farmerc:Farmerc,
 tof:tof,
 other2:other2,
 top:top,
 prd:prd,
 Noas1:Noas1,
 Nohsp:Nohsp,
 Nohss:Nohss,
 Numbersold:Numbersold,
 pphs:pphs,
 id:Codegen()
}


 function update() {
  socket.emit("remote","Update")
 }
 

function _prod(i) { if(prd === "Products"){ ifnot1() }else{ ifnot2() } }

  function ifnot1() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    //if(Cons===""){i._msg("Please select Constituency")}else
    //if(w===""){i._msg("please select ward")}else
   // if(Coordinate===""){i._msg("Please capture co ordinates")}else
    if(gender===""){i._msg("please enter missing field")}else
    if(FarmerID===""){i._msg("please enter missing field")}else
    if(FarmerEs===""){i._msg("please enter missing field")}else
    if(Farmerc===""){i._msg("please enter missing field")}else
    if(prd===""){i._msg("please enter missing field")}else
    if(SlaughterN===""){i._msg("please enter missing field")}else
    if(facility===""){i._msg("please enter missing field")}else
    if(Tlweight===""){i._msg("please enter missing field")}else
    if(Noas===""){i._msg("please enter missing field")}else
    if(Dressout===""){i._msg("please enter missing field")}else
    if(Qomeat===""){i._msg("please enter missing field")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(Unitprice===""){i._msg("please enter missing field")}else{send1()}
  }

  function ifnot2() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    //if(Cons===""){i._msg("Please select Constituency")}else
    //if(w===""){i._msg("please select ward")}else
   // if(Coordinate===""){i._msg("Please capture co ordinates")}else
   if(gender===""){i._msg("please enter missing field")}else
   if(FarmerID===""){i._msg("please enter missing field")}else
   if(FarmerEs===""){i._msg("please enter missing field")}else
   if(Farmerc===""){i._msg("please enter missing field")}else
   if(prd===""){i._msg("please enter missing field")}else
   if(tof===""){i._msg("please enter missing field")}else
   if(top===""){i._msg("please enter missing field")}else
   if(Noas1===""){i._msg("please enter missing field")}else
   if(Nohsp===""){i._msg("please enter missing field")}else
   if(Nohss===""){i._msg("please enter missing field")}else
   if(Numbersold===""){i._msg("please enter missing field")}else
   if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
   if(pphs===""){i._msg("please enter missing field")}else{send2()}
  }


function send1() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/probypro/add/",senditem1)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);Clearmem();clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 

function send2() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/probypro/add/",senditem2)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);Clearmem();clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 

  
 function _dp(i) { if(prd===i){return({display:"block"})}else{return({display:"none"})} }


 {/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"roducts and by-products",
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

 function exp_rev(a,b) { return( a*b )}

 
  function ifmax(i,x,m) {
    const mcc1 = document.getElementById(x)
   if(m== 1){ if(i.lenght> 1){ mcc1.value = "LLL" }else{ mcc1.value = "LLL"} }
   if(m== 2){ if(i.lenght> 1){ mcc1.value = "LLL" }else{ mcc1.value = "LLL"} }
   if(m== 3){ if(i.lenght> 1){ mcc1.value = "LLL" }else{ mcc1.value = "LLL"} }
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
  <div id="Overcover_centralizer2" style={_flashload(1)} >
    <div id="processing" >
      <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
      </div>
      </div>
   </div>

    <div id="form_header" > Products and by - products </div>
  <div id="dual_form" >
  <div id="form_dyn" >
        <div id="div_sep">
          <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
          <div id="corrds" onClick={e=> i.get_geo() /*setscr(2)*/} >Generate Coordinate</div>
          <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
          <div style={{height:"10px"}} ></div>
<div style={{height:"20px"}} ></div>

          
          <div id="inpthader" >Name of Farmer/Establishment</div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={r_FarmerEs} onChange={e=>  setFarmerEs(e.currentTarget.value)}/>  </div>
          <div id="inpthader" >Farmer Contact</div>
          <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""  ref={r_Farmerc} onChange={e=>  setFarmerc(e.currentTarget.value)} />  </div>
    <div id="inpthader" >Select Products</div>
    <select  id="form_pulldown" ref={r_sp} onChange={e=> {setprd(e.currentTarget.value);clearform2();Clearmem2()}} >
          <option value=""> select </option>
          <option value="Products"> Products  </option> 
          <option value="By-products"> By-products </option> 
          </select >


   {/*------------------------------------------------------------------------------------------------------------------------------------------------------------*/}
<div style={_dp("Products")} >
      <div id="inpthader1_b"  > Products </div>
<div style={{height:"20px"}} ></div>
<div id="line" ></div>
<div style={{height:"20px"}} ></div>

          <div id="inpthader" > Name of slaughter facility </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={r_SlaughterN} onChange={e=>  setSlaughterN(e.currentTarget.value)} />  </div>
          <div id="inpthader" > Type of slaughter facility </div>
    <select  id="form_pulldown" ref={r_facility} onChange={e=> setfacility(e.currentTarget.value)}  >
          <option value=""> Type of facility </option> 
          <option value="Abattoir"> Abattoir  </option> 
          <option value="Improved slaughter slab"> Improved slaughter slab </option>
          <option value="Slaughter slab"> Slaughter slab </option>
          <option value="Other"> Other (specify) </option>
          </select >
          
          <div style={{height:"20px"}} ></div>
          <div id="form_input_div" style={_popod()} > <input ref={r_odaf} onChange={e=> {setother(e.currentTarget.value);setfacility(e.currentTarget.value)}} id="form_input" type='text' placeholder="" />  </div>
          
          <div style={{height:"10px"}} ></div>
          
      <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Animal(s) slaughtered </th>
        <th id="t1" >Number </th>
        <th id="t1" >Total weight (kg)</th>
        <th id="t1" >Unit price/kg </th>
        </tr>

        <tr>
       <td id="table_mini" >  Cattle  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0" />  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0" />  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0" />  </td>
       </tr>
       <tr>
       <td id="table_mini" >  Goats  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0"   />  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0"   />  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0"   />  </td>
       </tr>
       <tr>
       <td id="table_mini" >  Sheep  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0"   />  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0"   />  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0"   />  </td>
       </tr>
       <tr>
       <td id="table_mini" >  Pigs  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0"   />  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0"   />  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0"   />  </td>
       </tr>
 </table>

          <div style={{height:"20px"}} ></div>
          <div style={{display:"none"}} id="inpthader" > Total live weight (kg) </div>
          <div style={{display:"none"}} id="form_input_div" > <input  id="form_input" type='number' placeholder=""   ref={r_Tlweight} onChange={e=>  setTlweight(e.currentTarget.value)}/>  </div>
          <div style={{display:"none"}} id="inpthader" > Number of animals slaughtered </div>
          <div style={{display:"none"}} id="form_input_div" > <input  id="form_input" type='number' placeholder=""   ref={r_Noas} onChange={e=>  setNoas(e.currentTarget.value)}/>  </div>
          <div style={{display:"none"}} id="inpthader" > Dress out % </div>
          <div style={{display:"none"}} id="form_input_div" > <input  id="form_input" type='number' placeholder=""   ref={r_Dressout} onChange={e=>  setDressout(e.currentTarget.value)}/>  </div>
          <div style={{display:"none"}} id="inpthader" > Quantity of meat (tonnes dressed) </div>
          <div style={{display:"none"}} id="form_input_div" > <input  id="form_input" type='number' placeholder=""   ref={r_Qomeat} onChange={e=>  setQomeat(e.currentTarget.value)}/>  </div>
          <div style={{display:"none"}} id="inpthader" > Unit price/kg </div>
          <div style={{display:"none"}} id="form_input_div" > <input  id="form_input" type='number' placeholder=""   ref={r_Unitprice} onChange={e=>  setUnitprice(e.currentTarget.value)}/>  </div>
          <div style={{display:"none"}} id="inpthader" > Expected revenue </div>
          <div style={{display:"none"}} id="form_input_div" > <input  id="form_input" type='number' placeholder=""  ref={r_Erevenue} value={exp_rev(Tlweight,Unitprice)} />  </div>
          </div>


   {/*------------------------------------------------------------------------------------------------------------------------------------------------------------*/}

<div style={_dp("By-products")} >
          <div id="inpthader1_b"  > By-products </div>
<div style={{height:"10px"}} ></div>
<div id="line" ></div>
<div style={{height:"20px"}} ></div>

          <div id="inpthader" > Type of facility </div>
    <select  id="form_pulldown" onChange={e=> settof(e.currentTarget.value)} >
          <option value=""> Type of facility </option> 
          <option value="Abattoir"> Abattoir  </option> 
          <option value="Improved slaughter slab"> Improved slaughter slab </option>
          <option value="Slaughter slab"> Slaughter slab </option>
          <option value="Other"> Other (specify) </option>
          </select >

          <div id="form_input_div" style={_sother2()} > <input onChange={e=> {setother2(e.currentTarget.value);settof(e.currentTarget.value)}} id="form_input" type='text' placeholder="" />  </div>

          <div id="inpthader" > Type of by-product </div>
          <select  id="form_pulldown" ref={r_top} onChange={e=> settop(e.currentTarget.value)}  >
          <option value=""> Select</option> 
          <option value="Hides"> Hides  </option> 
          <option value="Skins"> Skins </option>
          </select >

          <div style={{height:"20px"}} ></div>
          <div id="inpthader" > Number of animals slaughtered </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={r_Noas1} onChange={e=>  setNoas1(e.currentTarget.value)}/>  </div>
          <div id="inpthader" > Number of hides/skins preserved </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={r_Nohsp} onChange={e=>  setNohsp(e.currentTarget.value)} />  </div>
          <div id="inpthader" > Number of hides/skins wasted </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={r_Nohss} onChange={e=>  setNohss(e.currentTarget.value)}/>  </div>
          <div id="inpthader" > Number sold </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={r_Numbersold} onChange={e=>  setNumbersold(e.currentTarget.value)} />  </div>
          <div id="inpthader" > Price per hide/skin </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_pphs} onChange={e=>  setpphs(e.currentTarget.value)}  />   </div>
          </div>
          
        </div>
        
      </div>


    </div>


    <div id="p_save"   >
    <div id="save" onClick={e=>  _prod()} >Submit</div>
    </div>

    <div style={{height:"30px"}} ></div>
</div>


{/*---------------------------------------------------------------------------------------------*/}


  </div>

  )
}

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

export default function Infrastructure(i) {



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
const [Date, setDate] = useState("")

const [gender, setgender] = useState("")
const [FarmerID, setFarmerID] = useState("")
const [FarmerEs, setFarmerEs] = useState("")
const [Farmerc, setFarmerc] = useState("")
const [Nobc, setNobc] = useState("")
const [Totalarea, setTotalarea] = useState("")
const [radio, setradio] = useState("")
const [lfst, setlfst] = useState("")
const [breed, setbreed] = useState("")
const [Numbersold, setNumbersold] = useState("")
const [Ppunit, setPpunit] = useState("")
const [Revenue, setRevenue] = useState("")
const [hamill, sethamill] = useState("")
const [dpserv, setdpserv] = useState("")
const [othl, setothl] = useState("")
const [rateper, setrateper] = useState("")
const [totalc, settotalc] = useState("")
const [Mortalities, setMortalities] = useState("")
const [cavs, setcavs] = useState("")
const [kds, setkds] = useState("")
const [lbs, setlbs] = useState("")
const [pgs, setpgs] = useState("")
const [chks, setchks] = useState("")
const [vbeans, setvbeans] = useState("")
const [shemp, setshemp] = useState("")
const [dollb, setdollb] = useState("")
const [cwpe, setcwpe] = useState("")
const [stynt, setstynt] = useState("")
const [bchr, setbchr] = useState("")
const [sugrs, setsugrs] = useState("")
const [rhds, setrhds] = useState("")
const [utcom, setutcom] = useState("")
const [borhle, setborhle] = useState("")
const [well, setwell] = useState("")
const [dam, setdam] = useState("")
const [strm, setstrm] = useState("")
const [rivr, setrivr] = useState("")







 const r_Date = useRef("")
 const r_gender = useRef("")
 const r_FarmerID = useRef("")
 const r_FarmerEs = useRef("")
 const r_Farmerc = useRef("")
 const r_Nobc = useRef("")
 const r_Totalarea = useRef("")
 const r_radio1 = useRef("")
 const r_radio2 = useRef("")
 const r_radio3 = useRef("")
 const r_lfst = useRef("")
 const r_lfst1 = useRef("")
 const r_lfst2 = useRef("")
 const r_lfst3 = useRef("")
 const r_lfst4 = useRef("")
 const r_lfst5 = useRef("")
 const r_lfst6 = useRef("")
 const r_hamill = useRef("")
 const r_dpserv = useRef("")
 const r_othl = useRef("")
 const r_rateper = useRef("")
 const r_totalc = useRef("")
 const r_Numbersold = useRef("")
 const r_Ppunit = useRef("")
 const r_Revenue = useRef("")
 const r_Mortalities = useRef("")
 const r_cavs = useRef("")
 const r_kds = useRef("")
 const r_lbs = useRef("")
 const r_pgs = useRef("")
 const r_chks = useRef("")
 const r_vbeans = useRef("")
 const r_shemp = useRef("")
 const r_dollb = useRef("")
 const r_cwpe = useRef("")
 const r_stynt = useRef("")
 const r_bchr = useRef("")
 const r_sugrs = useRef("")
 const r_rhds = useRef("")
 const r_utcom = useRef("")
 const r_borhle = useRef("")
 const r_well = useRef("")
 const r_dam = useRef("")
 const r_strm = useRef("")
 const r_rivr = useRef("")
 const r_oth1 = useRef("")
 const r_oth2 = useRef("")
 const r_oth3 = useRef("")
 const r_oth4 = useRef("")
 const r_oth5 = useRef("")
 const r_oth6 = useRef("")


      function _other(i) { if(breed === i){ return({display:"block"}) }else{ return({display:"none"})} }
      function _other7() { if(breed === "other7"){ return({display:"block"}) }else{ return({display:"none"})} }
      function _other8() { if(breed === "other8"){ return({display:"block"}) }else{ return({display:"none"})} }
      function _other9() { if(breed === "other9"){ return({display:"block"}) }else{ return({display:"none"})} }

 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }

function clearform(){
      r_Date.current.value ="";
      r_gender.current.value ="";
      r_FarmerID.current.value ="";
      r_FarmerEs.current.value ="";
      r_Farmerc.current.value ="";
      r_Nobc.current.value ="";
      r_Totalarea.current.value ="";
      r_radio1.current.value =false;
      r_radio2.current.value =false;
      r_radio3.current.value =false;
      r_lfst.current.value ="";
      r_lfst1.current.value ="";
      r_lfst2.current.value ="";
      r_lfst3.current.value ="";
      r_lfst4.current.value ="";
      r_lfst5.current.value ="";
      r_lfst6.current.value ="";
      r_hamill.current.value ="";
      r_dpserv.current.value ="";
      r_othl.current.value ="";
      r_rateper.current.value ="";
      r_totalc.current.value ="";
      r_Numbersold.current.value ="";
      r_Ppunit.current.value ="";
      r_Revenue.current.value ="";
      r_Mortalities.current.value ="";
      r_cavs.current.value ="";
      r_kds.current.value ="";
      r_lbs.current.value ="";
      r_pgs.current.value ="";
      r_chks.current.value ="";
      r_utcom.current.value ="";
      r_borhle.current.value ="";
      r_well.current.value ="";
      r_dam.current.value ="";
      r_strm.current.value ="";
      r_rivr.current.value ="";
      r_oth1.current.value ="";
      r_oth2.current.value ="";
      r_oth3.current.value ="";
      r_oth4.current.value ="";
      r_oth5.current.value ="";
      r_oth6.current.value ="";
      r_vbeans.current.checked = false;
      r_shemp.current.checked = false;
      r_dollb.current.checked = false;
      r_cwpe.current.checked = false;
      r_stynt.current.checked = false;
      r_bchr.current.checked = false;
      r_sugrs.current.checked = false;
      r_rhds.current.checked = false;
      r_utcom.current.checked = false;
      r_borhle.current.checked = false;
      r_well.current.checked = false;
      r_dam.current.checked = false;
      r_strm.current.checked = false;
      r_rivr.current.checked = false;
}

 function update() {
  socket.emit("remote","Update")
 }
 

  const senditem ={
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
    gender,gender,
    FarmerID:FarmerID,
    FarmerEs:FarmerEs,
    Farmerc:Farmerc,
    Nobc:Nobc,
    Totalarea:Totalarea,
    radio:radio,
    lfst:lfst,
    breed:breed,
    Numbersold:Numbersold,
    Ppunit:Ppunit,
    Revenue:Revenue,
    hamill:hamill,
    dpserv:dpserv,
    othl:othl,
    rateper:rateper,
    totalc:totalc,
    Mortalities:Mortalities,
    cavs:cavs,
    kds:kds,
    lbs:lbs,
    pgs:pgs,
    chks:chks,
    vbeans:vbeans,
    shemp:shemp,
    dollb:dollb,
    cwpe:cwpe,
    stynt:stynt,
    bchr:bchr,
    sugrs:sugrs,
    rhds:rhds,
    utcom:utcom,
    borhle:borhle,
    well:well,
    dam:dam,
    strm:strm,
    rivr:rivr,
    id:Codegen()
  }

function Clearmem() {
 setgender("")
 setFarmerID("")
 setFarmerEs("")
 setFarmerc("")
 setNobc("")
 setTotalarea("")
 setradio("")
 setlfst("")
 setbreed("")
 setNumbersold("")
 setPpunit("")
 setRevenue("")
 sethamill("")
 setdpserv("")
 setothl("")
 setrateper("")
 settotalc("")
 setMortalities("")
 setcavs("")
 setkds("")
 setlbs("")
 setpgs("")
 setchks("")
 setvbeans("")
 setshemp("")
 setdollb("")
 setcwpe("")
 setstynt("")
 setbchr("")
 setsugrs("")
 setrhds("")
 setutcom("")
 setborhle("")
 setwell("")
 setdam("")
 setstrm("")
 setrivr("")
}




  function ifnot() {
    if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(w ===""){i._msg("please select ward")}else{send()}

    //if(Cons===""){i._msg("Please select Constituency")}else
    //if(w===""){i._msg("please select ward")}else
   // if(Coordinate===""){i._msg("Please capture co ordinates")}else

    //if(gender===""){i._msg("Please enter missing field")}else
    //if(FarmerID===""){i._msg("Please enter missing field")}else
    //if(FarmerEs===""){i._msg("Please enter missing field")}else
    //if(Farmerc===""){i._msg("Please enter missing field")}else
    //if(Nobc===""){i._msg("Please enter missing field")}else
    //if(Totalarea===""){i._msg("Please enter missing field")}else
    //if(radio===""){i._msg("Please enter missing field")}else
    //if(lfst===""){i._msg("Please enter missing field")}else
    //if(breed===""){i._msg("Please enter missing field")}else
    //if(Numbersold===""){i._msg("Please enter missing field")}else
    //if(Ppunit===""){i._msg("Please enter missing field")}else
    //if(Revenue===""){i._msg("Please enter missing field")}else
    //if(hamill===""){i._msg("Please enter missing field")}else
    //if(dpserv===""){i._msg("Please enter missing field")}else
    //if(othl===""){i._msg("Please enter missing field")}else
    //if(rateper===""){i._msg("Please enter missing field")}else
    //if(totalc===""){i._msg("Please enter missing field")}else
    //if(Mortalities===""){i._msg("Please enter missing field")}else
    //if(cavs===""){i._msg("Please enter missing field")}else
    //if(kds===""){i._msg("Please enter missing field")}else
    //if(lbs===""){i._msg("Please enter missing field")}else
    //if(pgs===""){i._msg("Please enter missing field")}else
    //if(chks===""){i._msg("Please enter missing field")}else{send()}
  }

function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/infrastructure/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);Clearmem();clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 

 
 function _dp(i,x) {
  if(i===x){return({display:"block"})}else{return({display:"none"})}
 }
 function _breed(i) {
  if(lfst===i){return({display:"block"})}else{return({display:"none"})}
 }
 function _breedsub(i) {
  if(i===lfst){return({display:"block"})}else{return({display:"none"})}
 }


 {/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"infrastructure",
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
      <div style={_lscr(1)} >
  <div id="Overcover_centralizer2" style={_flashload(1)} >
    <div id="processing" >
      <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
      </div>
      </div>
   </div>

    <div id="form_header" > Infrastructure </div>
  <div id="dual_form" >
  <div id="form_dyn" >
      
  <div id="div_sep">
                <div id="inpthader" style={{display:"none"}} >Date</div>
    <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
    
    <div id="corrds" onClick={e=> i.get_geo() /*setscr(2)*/} >Generate Coordinate</div>
    <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
          <div id="sub_multi" ><input ref={r_Date} onChange={e=> setDate(e.currentTarget.value)} id="date_input" type="date" /></div>
            <div style={{height:"10px"}} ></div>
    
    <div id="inpthader" >Gender</div>
    <select  id="form_pulldown" ref={r_gender}  onChange={e=> setgender(e.currentTarget.value)}  >
          <option value=""> Select  </option> 
          <option value="Male"> Male  </option> 
          <option value="Female"> Female </option>
          </select >
          
<div style={{height:"20px"}} ></div>
<div style={{display:"none"}} >
          <div id="inpthader"  >Farmer ID (NRC)</div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={r_FarmerID} onChange={e=>  setFarmerID(e.currentTarget.value)} />  </div>
          <div id="inpthader" >Name of Farmer/Establishment</div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={r_FarmerEs} onChange={e=>  setFarmerEs(e.currentTarget.value)} />  </div>
          <div id="inpthader" >Farmer Contact</div>
          <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""  ref={r_Farmerc} onChange={e=>  setFarmerc(e.currentTarget.value)}/>  </div>

</div>

          
      <div style={{height:"10px"}} ></div>
         <div id="inpthader1_b"  > Livestock Breeding Centres</div>
<div style={{height:"10px"}} ></div>
<div id="line" ></div>
<div style={{height:"10px"}} ></div>
          <div id="inpthader" > Name of Breeding Centre </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_Nobc} onChange={e=>  setNobc(e.currentTarget.value)} />  </div>
          <div id="inpthader" > Total Area (ha) </div>
          <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""   ref={r_Totalarea} onChange={e=>  setTotalarea(e.currentTarget.value)}/>  </div>
          
<div style={{height:"20px"}} ></div>
          <div id="inpthader1_b" > Title Deed status </div>
<div id="line" ></div>
<div style={{height:"10px"}} ></div>
<div id="inpthader"   ><input type='radio' name="todeed" ref={r_radio1} onClick={e=> setradio("Acquired")} /> Acquired </div>
<div id="inpthader"   ><input type='radio' name="todeed" ref={r_radio2} onClick={e=> setradio("Not acquired")} /> Not acquired </div>
<div id="inpthader"   ><input type='radio' name="todeed" ref={r_radio3} onClick={e=> setradio("In progress")} /> In progress </div>
<div style={{height:"20px"}} ></div>
          


          
          <div id="inpthader"  >Livestock Type</div>
          <select  id="form_pulldown" ref={r_lfst} onChange={e=> setlfst(e.currentTarget.value)} >
          <option value=""> Select Livestock  </option> 
          <option value="Cattle"> Cattle  </option> 
          <option value="Beef"> Beef  </option> 
          <option value="Goats"> Goats  </option> 
          <option value="Sheep"> Sheep  </option> 
          <option value="Pigs"> Pigs  </option> 
          <option value="Poultry"> Poultry  </option> 
                </select >

                <div style={_breed("Cattle")} >
          <div id="inpthader"  >Breed Type</div>
          <select  id="form_pulldown" ref={r_lfst1} onChange={e=> setbreed(e.currentTarget.value)} >
          <option value=""> select  </option> 
          <option value="Boran"> Boran  </option> 
          <option value="Brahman"> Brahman  </option> 
          <option value="Angoni"> Angoni  </option> 
          <option value="Tonga"> Tonga  </option> 
          <option value="Barotse"> Barotse  </option> 
          <option value="Tuli"> Tuli  </option> 
          <option value="other1"> Others (specify)  </option> 
                </select >
                </div>
          <div id="form_input_div" ref={r_oth1} style={_other("other1")} > <input  id="form_input" type='number' min="0" placeholder=""  />  </div>
          

                
                <div style={_breed("Beef")} >
          <div id="inpthader" >Breed Type</div>
          <select  id="form_pulldown" ref={r_lfst2} onChange={e=> setbreed(e.currentTarget.value)} >
          <option value=""> select  </option> 
          <option value="Boran"> Boran  </option> 
          <option value="Brahman"> Brahman  </option> 
          <option value="Angoni"> Angoni  </option> 
          <option value="Tonga"> Tonga  </option> 
          <option value="Barotse"> Barotse  </option> 
          <option value="Tuli"> Tuli  </option> 
          <option value="other2"> Others (specify)  </option> 
                </select >
                </div>
                <div id="form_input_div" ref={r_oth2} style={_other("other2")} > <input  id="form_input" type='number' min="0" placeholder=""  />  </div>

            <div style={_breed("Goats")} >
          <div id="inpthader" >Breed Type</div>
          <select  id="form_pulldown" ref={r_lfst3} onChange={e=> setbreed(e.currentTarget.value)} >
          <option value=""> select  </option> 
          <option value="Boer"> Boer  </option> 
          <option value="Kalahari"> Kalahari  </option> 
          <option value="Local"> Local  </option> 
                </select >
                </div>
                <div id="form_input_div" ref={r_oth3} style={_other("other3")} > <input  id="form_input" type='number' min="0" placeholder=""  />  </div>

            <div style={_breed("Sheep")} >
          <div id="inpthader" >Breed Type</div>
          <select  id="form_pulldown" ref={r_lfst4} onChange={e=> setbreed(e.currentTarget.value)} >
          <option value=""> select  </option> 
          <option value="Dorper"> Dorper  </option> 
          <option value="Local"> Local  </option> 
          <option value="other3"> Others (specify)  </option> 
                </select >
                </div>
                <div id="form_input_div" ref={r_oth4} style={_other("other4")} > <input  id="form_input" type='number' min="0" placeholder=""  />  </div>

                <div style={_breed("Pigs")} >
          <div id="inpthader" >Breed Type</div>
          <select  id="form_pulldown" ref={r_lfst5} onChange={e=> setbreed(e.currentTarget.value)} >
          <option value=""> select  </option> 
          <option value="Large white"> Large white  </option> 
          <option value="Dorper"> Dorper  </option> 
          <option value="Local"> Local  </option> 
          <option value="other4"> oOthers (specify)  </option> 
                </select ></div>
                <div id="form_input_div"  ref={r_oth5} style={_other("other5")} > <input  id="form_input" type='number' min="0" placeholder=""  />  </div>

                <div style={_breed("Poultry")} ref={r_lfst6} onChange={e=> setbreed(e.currentTarget.value)} >
          <div id="inpthader" >Breed Type</div>
          <select  id="form_pulldown" >
          <option value=""> Large white  </option> 
          <option value=""> Dorper  </option> 
          <option value=""> Local  </option> 
          <option value="other5"> Others (specify)  </option> 
                </select >
                </div>
                <div id="form_input_div"  ref={r_oth6} style={_other("other6")} > <input  id="form_input" type='number' min="0" placeholder=""  />  </div>

                
         
    <div id="inpthader" >Number sold</div>
          <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""  ref={r_Numbersold} onChange={e=>  setNumbersold(e.currentTarget.value)} />  </div>
    <div id="inpthader" >Price per unit</div>
          <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""   ref={r_Ppunit} onChange={e=>  setPpunit(e.currentTarget.value)}/>  </div>
    <div id="inpthader" >Revenue from sales</div>
          <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""  ref={r_Revenue} onChange={e=>  setRevenue(e.currentTarget.value)} />  </div>

          <div style={{height:"20px"}} ></div>
          <div id="inpthader1_b" > Other Revenue Collection </div>
          <div style={{height:"10px"}} ></div>
          <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Beneficiary </th>
        <th id="t1" >Number </th>
        </tr>




        <tr>
<td id="table_mini" >  Hammermill </td>
<td id="table_mini" >  <input ref={r_hamill} onChange={e=>  sethamill(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  Dipping services  </td>
<td id="table_mini" >  <input ref={r_dpserv} onChange={e=>  setdpserv(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  Other livestock sales (e.g. broilers and layers)   </td>
<td id="table_mini" >  <input  ref={r_othl} onChange={e=>  setothl(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>

</table>

<div style={{height:"10px"}} ></div>
          <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >tractor hire  </th>
        <th id="t1" > </th>
        </tr>




        <tr>
<td id="table_mini" >  rate per </td>
<td id="table_mini" >  <input ref={r_rateper} onChange={e=>  setrateper(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  total cost  </td>
<td id="table_mini" >  <input ref={r_totalc} onChange={e=>  settotalc(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>

</table>
          <div style={{height:"20px"}} ></div>


          <div id="inpthader" >Mortalities</div>
          <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""   ref={r_Mortalities} onChange={e=>  setMortalities(e.currentTarget.value)}/>  </div>


          
          <div style={{height:"20px"}} ></div>
          <div id="inpthader1_b" > Calvings/Kiddings etc  </div>
          <div style={{height:"10px"}} ></div>
          <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Calvings/Kiddings etc  </th>
        <th id="t1" >Number </th>
        </tr>




        <tr>
<td id="table_mini" >  Calves </td>
<td id="table_mini"  >  <input  ref={r_cavs} onChange={e=>  setcavs(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  kids </td>
<td id="table_mini" >  <input  ref={r_kds} onChange={e=>  setkds(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  Lambs  </td>
<td id="table_mini" >  <input  ref={r_lbs} onChange={e=>  setlbs(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  Piglets   </td>
<td id="table_mini" >  <input  ref={r_pgs} onChange={e=>  setpgs(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>
<tr>
<td id="table_mini" >  Chicks   </td>
<td id="table_mini" >  <input  ref={r_chks} onChange={e=>  setchks(e.currentTarget.value)} id="mini_box3" type='number' min="0" />  </td>
</tr>

</table>
          <div style={{height:"20px"}} ></div>



          <div id="inpthader1_b" >Cultivated Forage </div>
          <div style={{height:"20px"}} ></div>
          
          <div id="inpthader"> <input type="checkbox"  ref={r_vbeans} onChange={e=>  setvbeans(e.currentTarget.checked)} /> Velvet Beans  </div> 
          <div id="inpthader"> <input type="checkbox"  ref={r_shemp} onChange={e=>  setshemp(e.currentTarget.checked)} /> Sunhemp  </div> 
          <div id="inpthader"> <input type="checkbox"  ref={r_dollb} onChange={e=>  setdollb(e.currentTarget.checked)} /> Dolichos Lablab  </div> 
          <div id="inpthader"> <input type="checkbox"  ref={r_cwpe} onChange={e=>  setcwpe(e.currentTarget.checked)} /> Cowpeas  </div> 
          <div id="inpthader"> <input type="checkbox"  ref={r_stynt} onChange={e=>  setstynt(e.currentTarget.checked)} /> Stylosanthes  </div> 
          <div id="inpthader"> <input type="checkbox"  ref={r_bchr} onChange={e=>  setbchr(e.currentTarget.checked)} /> Bracharia  </div> 
          <div id="inpthader"> <input type="checkbox"  ref={r_sugrs} onChange={e=>  setsugrs(e.currentTarget.checked)} /> Sugar graze  </div> 
          <div id="inpthader"> <input type="checkbox"  ref={r_rhds} onChange={e=>  setrhds(e.currentTarget.checked)} /> Rhodes grass  </div> 
          <div id="inpthader" style={{display:"none"}}> <input type="checkbox" /> Other (specify)  </div> 
          

          <div id="form_input_div" style={_other8()} > <input  id="form_input" type='number' min="0" placeholder=""  />  </div>
          <div style={{height:"20px"}} ></div>
          
          <div id="inpthader1_b" > Water Source </div>
          <div id="inpthader"> <input type="checkbox"  ref={r_utcom} onChange={e=>  setutcom(e.currentTarget.checked)} /> Utility company </div> 
          <div id="inpthader"> <input type="checkbox"  ref={r_borhle} onChange={e=>  setborhle(e.currentTarget.checked)} /> Borehole </div> 
          <div id="inpthader"> <input type="checkbox"  ref={r_well} onChange={e=>  setwell(e.currentTarget.checked)} /> Well </div> 
          <div id="inpthader"> <input type="checkbox"  ref={r_dam} onChange={e=>  setdam(e.currentTarget.checked)} /> Dam </div> 
          <div id="inpthader"> <input type="checkbox"  ref={r_strm} onChange={e=>  setstrm(e.currentTarget.checked)} /> Stream </div> 
          <div id="inpthader"> <input type="checkbox"  ref={r_rivr} onChange={e=>  setrivr(e.currentTarget.checked)} /> River </div> 
          <div id="form_input_div" style={_other9()} > <input  id="form_input" type='number' min="0" placeholder=""  />  </div>
          <div style={{height:"20px"}} ></div>




  </div>
      </div>


    </div>


    <div id="p_save"  >
    <div id="save" onClick={e=>  ifnot()} >Submit</div>
    </div>

    <div style={{height:"30px"}} ></div>
</div>


{/*---------------------------------------------------------------------------------------------*/}


  </div>

  )
}

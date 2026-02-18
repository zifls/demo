import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';
import loading from './assets/loading.svg';
import './App.css';
import Codegen from './Codegen.js';
import note from './assets/note.svg';



import Ward  from './ward.js';




export default function Aquaculture2(i) {
   
const [Province, sProvince] = useState("")
const [District, sDistrict] = useState("")
const [Cons, sCons] = useState("")
const [w, setw] = useState("")
function clk(i) {  i() }
const clear_w = useRef("")

function clear_ward() { clear_w.current.click();sProvince("");sDistrict("");sCons("");setw("") }

const [Coordinate, setCoordinate] = useState("")

const [Date, setDate] = useState("")
const [tofa, settofa] = useState("")
const [sof, setsof] = useState("")
const [tof, settof] = useState("")



  const r_fas = useRef("")
  const r_volune = useRef("")
  const r_tof = useRef("")
  const r_slds = useRef("")


const [screen, setscreen] = useState(1)
const [scr, setscr] = useState(1)

const [nr1, setnr1] = useState("")
const [nr2, setnr2] = useState("")
const [nr3, setnr3] = useState("")
//if(nr1.length>6||nr2.length>2||nr3.length>2){i._msg("Invalid ID")}else
 
const r_indigen = useRef("")
const r_Date = useRef("")
const r_Collected = useRef("")
const r_contact = useRef("")
const r_fc = useRef("")
const r_farmerid = useRef("")
const r_aof = useRef("")
const r_sd = useRef("")
const r_mnum = useRef("")
const r_fnum = useRef("")
const r_pond1 = useRef("")
const r_pond2 = useRef("")
const r_pond3 = useRef("")
const r_pond4 = useRef("")
const r_Cage1 = useRef("")
const r_Cage2 = useRef("")
const r_Cage3 = useRef("")
const r_Cage4 = useRef("")
const r_ods1 = useRef("")
const r_ods2 = useRef("")
const r_ods3 = useRef("")
const r_ods4 = useRef("")
const r_ods5 = useRef("")
const r_area = useRef("")
const r_volume = useRef("")
const r_sof = useRef("")
const r_tofs = useRef("")
const r_msof = useRef("")
const r_source = useRef("")
const r_source2 = useRef("")
const r_niloticus = useRef("")
const r_niloticus1 = useRef("")
const r_niloticus2 = useRef("")
const r_andersonii = useRef("")
const r_andersonii1 = useRef("")
const r_andersonii2 = useRef("")
const r_macrochir = useRef("")
const r_macrochir1 = useRef("")
const r_macrochir2 = useRef("")
const r_tanganicae = useRef("")
const r_tanganicae1 = useRef("")
const r_tanganicae2 = useRef("")
const r_Clarias = useRef("")
const r_Clarias1 = useRef("")
const r_Clarias2 = useRef("")
const r_os = useRef("")
const r_os1 = useRef("")
const r_os2 = useRef("")
const r_tofu = useRef("")
const r_commercial = useRef("")
const r_MainFeedtype1 = useRef("")
const r_MainFeedtype2 = useRef("")
const r_MainFeedtype3 = useRef("")
const r_sof1 = useRef("")
const r_Ingredient = useRef("")
const r_Fertilizer = useRef("")



const r_pond = useRef("")
const r_type = useRef("")
const r_period = useRef("")
const r_tofa = useRef("")
const r_tofa2 = useRef("")
const r_type1 = useRef("")
const r_specify = useRef("")
const r_Clarias3 = useRef("")
const r_os3 = useRef("")
const r_sofa = useRef("")


 
const [other1, setother1  ] = useState("")
const [other2, setother2  ] = useState("")
const [other3, setother3  ] = useState("")
 

 function _other1(i) { if(other1==="other"){ return({display:"block"}) }else{ return({display:"none"})} }
 function _other2(i) { if(other2==="other"){ return({display:"block"}) }else{ return({display:"none"})} }
 function _other3(i) { if(other3==="other"){ return({display:"block"}) }else{ return({display:"none"})} }
 function _tof() { if(tofa==="Other"){return({display:"block"})}else{return({display:"none"})}}



function Clearmem() {
    setDate("")
}

 function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }




function clearform() {
  r_Date.current.value = null
  r_Collected.current.value = ""
  r_contact.current.value = ""
  r_fc.current.value = ""
  r_farmerid.current.value = ""
  r_aof.current.value = ""
  r_sd.current.value = ""
  r_mnum.current.value = ""
  r_fnum.current.value = ""
  r_pond1.current.value = ""
  r_pond2.current.value = ""
  r_pond3.current.value = ""
  r_pond4.current.value = ""
  r_Cage1.current.value = ""
  r_Cage2.current.value = ""
  r_Cage3.current.value = ""
  r_Cage4.current.value = ""
  r_ods1.current.value = ""
  r_ods2.current.value = ""
  r_ods3.current.value = ""
  r_ods4.current.value = ""
  r_ods5.current.value = ""
  r_area.current.value = ""
  r_volume.current.value = ""
  r_sof.current.value = ""
  r_tofs.current.value = ""
  r_msof.current.value = ""
  r_source.current.value = ""
  r_source2.current.value = ""
  r_niloticus.current.value = ""
  r_niloticus1.current.value = ""
  r_niloticus2.current.value = ""
  r_andersonii.current.value = ""
  r_andersonii1.current.value = ""
  r_andersonii2.current.value = ""
  r_macrochir.current.value = ""
  r_macrochir1.current.value = ""
  r_macrochir2.current.value = ""
  r_tanganicae.current.value = ""
  r_tanganicae1.current.value = ""
  r_tanganicae2.current.value = ""
  r_Clarias.current.value = ""
  r_Clarias1.current.value = ""
  r_Clarias2.current.value = ""
  r_os.current.value = ""
  r_os1.current.value = ""
  r_os2.current.value = ""
  r_tofu.current.value = ""
  r_commercial.current.value = ""
  r_MainFeedtype1.current.value = ""
  r_MainFeedtype2.current.value = ""
  r_MainFeedtype3.current.value = ""
  r_sof1.current.value = ""
  r_Ingredient.current.value = ""
  r_Fertilizer.current.value = ""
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
    indigen:r_indigen.current.value,
    Date:r_Date.current.value,
    Collected:r_Collected.current.value,
    contact:r_contact.current.value,
    fc:r_fc.current.value,
    farmerid:nr1+nr2+nr3,
    aof:r_aof.current.value,
    sd:r_sd.current.value,
    mnum:r_mnum.current.value,
    fnum:r_fnum.current.value,
    pond1:r_pond1.current.value,
    pond2:r_pond2.current.value,
    pond3:r_pond3.current.value,
    pond4:r_pond4.current.value,
    Cage1:r_Cage1.current.value,
    Cage2:r_Cage2.current.value,
    Cage3:r_Cage3.current.value,
    Cage4:r_Cage4.current.value,
    ods1:r_ods1.current.value,
    ods2:r_ods2.current.value,
    ods3:r_ods3.current.value,
    ods4:r_ods4.current.value,
    ods5:r_ods5.current.value,
    area:r_area.current.value,
    volume:r_volume.current.value,
    sof:r_sof.current.value,
    tofs:r_tofs.current.value,
    msof:r_msof.current.value,
    source:r_source.current.value,
    source2:r_source2.current.value,
    niloticus:r_niloticus.current.value,
    niloticus1:r_niloticus1.current.value,
    niloticus2:r_niloticus2.current.value,
    andersonii:r_andersonii.current.value,
    andersonii1:r_andersonii1.current.value,
    andersonii2:r_andersonii2.current.value,
    macrochir:r_macrochir.current.value,
    macrochir1:r_macrochir1.current.value,
    macrochir2:r_macrochir2.current.value,
    tanganicae:r_tanganicae.current.value,
    tanganicae1:r_tanganicae1.current.value,
    tanganicae2:r_tanganicae2.current.value,
    Clarias:r_Clarias.current.value,
    Clarias1:r_Clarias1.current.value,
    Clarias2:r_Clarias2.current.value,
    os:r_os.current.value,
    os1:r_os1.current.value,
    os2:r_os2.current.value,
    tofu:r_tofu.current.value,
    commercial:r_commercial.current.value,
    MainFeedtype1:r_MainFeedtype1.current.value,
    MainFeedtype2:r_MainFeedtype2.current.value,
    MainFeedtype3:r_MainFeedtype3.current.value,
    sof1:r_sof1.current.value,
    Ingredient:r_Ingredient.current.value,
    Fertilizer:r_Fertilizer.current.value,
    id:Codegen()
  }

  
  function ifnot() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(w ===""){i._msg("please select ward")}else
      if(nr1.length>6||nr2.length>2||nr3.length>2){i._msg("Invalid ID")}else{send()}
    
    //if(Date===""){i._msg("Please enter missing field")}else{send()}
  }

  


function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/aquaculturedata/add",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();Clearmem();clear_ward()
    ;i.setCoordinate("None");window.scrollTo(0, 0); })
  .catch(function (error) {  });
 } 


 

 function pop_m(i,b) {
  if(i===b){return({display:"block"})}else{return({display:"none"})}
 }

 function _sof(i) { if(sof===i){return({display:"block"})}else{return({display:"none"})} }
 function _stof() {
  if(tof==="Stocked"){return({display:"block"})}else{return({display:"none"})}
 }
 function individual() {
  if(tofa==="individual"){return({display:"block"})}else{return({display:"none"})}
 }
 
 
{/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"aquaculture data",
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


 const [tofu, settofu] = useState("")
 function _tofu(i) { if(tofu === i){return({display:"block"})}else{return({display:"none"})}  }

 
{/*-------------------------------------------------------------------------------------------------------------------*/}



  function ifmax(i,x,m) {
    const mcc1 = document.getElementById(x)
   if(m== 1){ if(i.lenght> 1){ mcc1.value = "LLL" }else{ mcc1.value = "LLL"} }
   if(m== 2){ if(i.lenght> 1){ mcc1.value = "LLL" }else{ mcc1.value = "LLL"} }
   if(m== 3){ if(i.lenght> 1){ mcc1.value = "LLL" }else{ mcc1.value = "LLL"} }
  }

const [umako, setumako] = useState("")
function mako() { if(umako === "Individual"){return ({display:"block"})}else{return({display:"none"})} }

  return (     
    
    <div >
{/*-------------------------------------------------------------------------------------------------------------------*/}
      <div id={comtrans} onClick={e=> ifout()} >
        <div id="" ></div>
      <div id="form_input_div2" > <textarea ref={r_comt}  id="form_input2" type='text' placeholder="Comment" />  </div>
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


       <div id="form_header" > Aquaculture Data  </div>
       
  
      <div id="dual_form" >
      <div id="form_dyn" >  
            
        <div id="div_sep">
          <div style={{height:"10px"}} ></div>
         
         <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w}  />
         
          <div id="corrds" onClick={e=> i.get_geo() /*setscr(2)*/} >Generate Coordinate</div>
         <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
                    <div style={{height:"10px"}} ></div>

          <div id="inpthader" style={{display:"none"}} >Date</div>
          <div id="sub_multi" ><input ref={r_Date} id="date_input" type="date" /></div>

<div style={{height:"20px"}} ></div>
<div id="line" ></div>
<div style={{height:"20px"}} ></div>
          <div id="inpthader" >Name of Farmer/Establishment</div>
          <div id="form_input_div" > <input ref={r_Collected}  id="form_input" type='text' placeholder="" />  </div>
          <div id="inpthader" >Farmer Contact</div>
          <div id="form_input_div" > <input ref={r_contact}  id="form_input" type='text' placeholder="" />  </div>
          <div>
          <div id="inpthader" >Farmer Category  </div>
          <select ref={r_fc} onChange={e=> setumako(e.currentTarget.value)} id="form_pulldown"  >
          <option value=""  >Select Farmer Category </option> 
          <option value="Individual"> Individual fish farmer </option>
          <option value="Establishment "> Establishment </option>
          </select ></div>

          <div id="inpthader" >Farmer ID (NRC)</div>
          <div>
          <div id="mumy_nrc1" > <input id="nrc_1" maxLength={1} type='number' onChange={e=> ifmax(e.currentTarget.value,"nrc_1",1) } placeholder="" />  </div>{`  /  `}
          <div id="mumy_nrc2" > <input id="nrc_2" maxLength={1} type='number' onChange={e=> ifmax(e.currentTarget.value,"nrc_2",2) } placeholder="" />  </div>{`  /  `}
          <div id="mumy_nrc3" > <input id="nrc_3" maxLength={1} type='number' onChange={e=> ifmax(e.currentTarget.value,"nrc_3",3) } placeholder="" />  </div>

          </div>
           
          <div style={{height:"10px"}} ></div>

          <div style={mako()} >
          <div id="inpthader" >Farmer Age</div>
          <select ref={r_aof}  id="form_pulldown" >
          <option value=""  >Select Age of fish farmer </option> 
          <option value="Other">Below 25 years old</option>
          <option value="25 – 35 years old "> 25 – 35 years old</option>
          <option value="Above 35 years old ">Above 35 years old</option>
          </select ></div>
          
          <div>
          <div id="inpthader" >Social Distribution </div>
          <select ref={r_sd} id="form_pulldown" >
          <option value=""  >Select Social Distribution   </option> 
          <option value=" Female"> Youth</option>
          <option value="25 – 35 years old "> Select</option>
          <option value="Above 35 years old ">Above 35 years old</option>
          </select ></div>

      <div id="inpthader1_b"  > Number of employees by sex  </div>
      <div id="line" ></div>
      <div style={{height:"10px"}} ></div>
          
      <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Gender</th>
        <th id="t1" >Number </th>
        </tr>

        <tr>
       <td id="table_mini" >  Male  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_mnum} />  </td>
       </tr>
       <tr>
       <td id="table_mini" >  Female  </td>
       <td id="table_mini" >  <input  id="mini_box3" type='number' min="0"   ref={r_fnum} />  </td>
       </tr>

       </table>


          

          <div style={{height:"20px"}} ></div>


          
      <div id="inpthader1_b"  > FISH PRODUCTION FACILITITES </div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>

      <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Type of Facility</th>
        <th id="t1" >Number </th>
        <th id="t1" >Area(M) </th>
        <th id="t1" >Volume </th>
        <th id="t1" >Status  </th>
        </tr>



        <tr>
<td id="table_mini" >  Pond  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_pond1}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_pond2}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_pond3}  />  </td>
<td id="table_mini" >  
  <select  id="form_pulldown" ref={r_pond4} >
          <option value="">Select Status </option> 
          <option value="Stocked" >stocked </option> 
          <option value="Inactive">Inactive </option>
          </select > </td>
</tr>
<tr>
<td id="table_mini" >  Cage  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_Cage1} />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_Cage2} />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_Cage3} />  </td>
<td id="table_mini" >  
  <select  id="form_pulldown" ref={r_Cage4}  >
          <option value="">Select Status </option> 
          <option value="Stocked" >stocked </option> 
          <option value="Inactive">Inactive </option>
          </select > </td>
</tr>
<tr>
<td id="table_mini" >  <input  id="mini_box3" style={{width:"130px"}} ref={r_ods1}  type='text' placeholder="Others (specify)" />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"   ref={r_ods2} />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_ods3} />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_ods4} />  </td>
<td id="table_mini" >  
  <select  id="form_pulldown" ref={r_ods5}  >
          <option value="">Select Status </option> 
          <option value="Stocked" >stocked </option> 
          <option value="Inactive">Inactive </option>
          </select > </td>
</tr>

</table>

<div style={{height:"20px"}} ></div>

        </div>


      </div>

      {/*------------____________________________________-------------*/}
      <div id="form_dyn" >


      <div id="div_sep">


      <div style={{height:"20px"}} ></div>
      <div id="inpthader" > Area(M) </div>
          <div id="form_input_div" > <input ref={r_area}  id="form_input" type='number' min="0" placeholder="" />  </div>
      <div id="inpthader" > Volume </div>
          <div id="form_input_div" > <input ref={r_volume}  id="form_input" type='number' min="0" placeholder="" />  </div>

          <select  id="form_pulldown"  ref={r_sof} >
          <option value="">Status of Facilities </option> 
          <option value="Stocked">Stocked </option> 
          <option value="Not stocked">Not stocked </option>
          <option value="Inactive">Inactive </option>
          </select >

          
      <div id="inpthader" > What type of fingerlings was stocked? </div>
          <select  id="form_pulldown" ref={r_tofs}  >
          <option value="">Select type  </option> 
          <option value="Sex reversed">Sex reversed   </option> 
          <option value="Mixed"> Mixed </option>
          </select >
          
      <div id="inpthader"  > Main source of fingerlings </div>
          <select  id="form_pulldown" ref={r_msof} onChange={e=> setsof(e.currentTarget.value)}   >
          <option value="select">Select source  </option> 
          <option value="Another farmer"> Another farmer </option>
          <option value="Hatchery"> Hatchery </option> 
          <option value="Nursery"> Nursery </option>
          <option value="Government fish farm"> Government fish farm </option>
          <option value="Collect in the wild"> Collect in the wild </option>
          <option value="o"> Other specify </option>
          </select >
          
          <div id="form_input_div" style={_sof("o")} > <input ref={r_source}  id="form_input" type='number' min="0" placeholder="Main source of fingerlings " />  </div>

      <div style={pop_m(sof,"od2")}>
          <div id="form_input_div" > <input ref={r_source2}  id="form_input" type='text' placeholder="" />  </div>
      </div>





<div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  > FISH PRODUCTION </div>

      <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Main Cultured  species/ Fingerling produced</th>
        <th id="t1" >Average Production period (months) </th>
        <th id="t1" >Average Harvest weight (g) </th>
        <th id="t1" >Total Fish Harvest  (Kg) </th>
        </tr>




        <tr>
<td id="table_mini" >  O. niloticus  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" ref={r_niloticus}   />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" ref={r_niloticus1}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" ref={r_niloticus2}  />  </td>
</tr>
<tr>
<td id="table_mini" >  O.andersonii  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"   ref={r_andersonii} />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_andersonii1} />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_andersonii2} />  </td>
</tr>
<tr>
<td id="table_mini" >  O. macrochir  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_macrochir}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_macrochir1} />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_macrochir2} />  </td>
</tr>
<tr>
<td id="table_mini" >  O. tanganicae   </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_tanganicae}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_tanganicae1} />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_tanganicae2} />  </td>
</tr>
<tr>
<td id="table_mini" >  Clarias species   </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_Clarias}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_Clarias1} />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_Clarias2} />  </td>
</tr>
<tr>
<td id="table_mini" >  Others(specify)   </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_os}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_os1} />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0"  ref={r_os2}  />  </td>
</tr>

</table>


<div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  > FISH FARMING INPUTS </div>
      <div id="line" ></div>
      <div style={{height:"10px"}} ></div>
      <div id="inpthader1_b"  > Type of Input used </div>
      <div style={{height:"20px"}} ></div>



          <select  id="form_pulldown" ref={r_tofu} onChange={e=> settofu(e.currentTarget.value)}  >
                <option value="">Select Type of Input used </option> 
                <option value="Commercial Feed"> Commercial Feed  </option> 
                <option value="Own made feed"> Own made feed (ingredients) </option>
                <option value="Fertilizer or compost"> Fertilizer or compost </option>
                </select >

<div style={_tofu("Commercial Feed")} >
      <div id="line" ></div>
      <div id="inpthader" > Commercial Feed <b>Quantity  used (Kg) </b> </div>

          <div id="form_input_divX" > <input ref={r_commercial} id="form_input" type='number' min="0" placeholder="" />  </div>
          
          <select  id="form_pulldown" ref={r_sof1} >
                <option value="pond">Select Source of Feed </option> 
                <option value="On farm "> On farm </option> 
                <option value="Within District"> Within District </option>
                <option value="Outside District"> Outside District </option>
                <option value="Outside Country"> Outside Country </option>
                </select >
                <div style={{height:"20px"}} ></div> 
                <div id="form_input_div" style={_other3()} > <input id="form_input" type='number' min="0" placeholder="Source of Feed "  ref={r_MainFeedtype1}  />  </div>
                <div id="line" ></div>
                <div style={{height:"20px"}} ></div></div>
      

<div style={_tofu("Own made feed")} >
      <div id="line" ></div>
      <div id="inpthader" > Own made  feed (ingredients) <b>Quantity  used (Kg) </b></div>

          <div id="form_input_divX" > <input ref={r_Ingredient}  id="form_input" type='number' min="0" placeholder="" />  </div>
          
                <div id="form_input_div" style={_other2()} > <input id="form_input" type='number' min="0" placeholder="Source of Feed "  ref={r_MainFeedtype2}  />  </div>
                <div id="line" ></div>
                <div style={{height:"20px"}} ></div></div>
      
      <div style={_tofu("Fertilizer or compost")}  >
      
      <div id="line" ></div>
      <div id="inpthader" > Fertilizer or compost  <b>Quantity  used (Kg) </b></div>

          <div id="form_input_divX" > <input ref={r_Fertilizer}  id="form_input" type='number' min="0" placeholder="" />  </div>
          
 
                <div id="form_input_div" style={_other1()} > <input id="form_input" type='number' min="0" placeholder="Source of Feed "  ref={r_MainFeedtype3}  />  </div>
                <div id="line" ></div>
                <div style={{height:"20px"}} ></div></div>
      


      </div>


        
      </div>
      </div>


  <div id="p_save" >
        <div id="save" onClick={e=> { ifnot()}} >Submit</div></div>


</div>


{/*------------------------------------------------------------------------------------------*/}


  </div>

  )
}

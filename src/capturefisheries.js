import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';


import loading from './assets/loading.svg';
import './App.css';
import Codegen from './Codegen.js';
import Ward  from './ward.js';
import note from './assets/note.svg';

export default function Capturefisheries(i) {
   
    
const [screen, setscreen] = useState(1)
const [scr, setscr] = useState(1)


const [Date, setDate] = useState("")
const [Province, sProvince] = useState("")
const [District, sDistrict] = useState("")
const [Cons, sCons] = useState("")
const [w, setw] = useState("")
function clk(i) {  i() }      
const clear_w = useRef("")

function clear_ward() { clear_w.current.click();sProvince("");sDistrict("");sCons("");setw("") }

const [Coordinate, setCoordinate] = useState("")


  const [comnote, setcomnote] = useState("")
  const [comtrans, setcomtrans] = useState("mini")
  const r_comt = useRef("")
 

const nonf = useRef("")
const fn = useRef("")
const star = useRef("")
const vcn = useRef("")
const noki = useRef("")
const cnoki = useRef("")
const doi = useRef("")
const hw1 = useRef("")
const hw2 = useRef("")
const hw3 = useRef("")
const hw4 = useRef("")
const hw5 = useRef("")
const hw6 = useRef("")
const hw7 = useRef("")
const hw8 = useRef("")
const hw9 = useRef("")
const hw10 = useRef("")


const gn1 = useRef("")
const gn2 = useRef("")
const gn3 = useRef("")
const gn4 = useRef("")
const gn5 = useRef("")
const gn6 = useRef("")
const gn7 = useRef("")
const gn8 = useRef("")
const gn9 = useRef("")
const gn10 = useRef("")
const gn11 = useRef("")
const gn12 = useRef("")
const gn13 = useRef("")
const gn14 = useRef("")
const gn15 = useRef("")
const gn16 = useRef("")
const gn17 = useRef("")
const gn18 = useRef("")
const gn19 = useRef("")
const gn20 = useRef("")
const gn21 = useRef("")
const gn22 = useRef("")
const gn23 = useRef("")
const gn24 = useRef("")
const gn25 = useRef("")
const gn26 = useRef("")
const gn27 = useRef("")
const gn28 = useRef("")
const gn29 = useRef("")
const gn30 = useRef("")
const gn31 = useRef("")
const gn32 = useRef("")
const gn33 = useRef("")
const gn34 = useRef("")
const gn35 = useRef("")
const gn36 = useRef("")
const gn37 = useRef("")
const gn39 = useRef("")
const gn38 = useRef("")
const gn40 = useRef("")
const gn41 = useRef("")
const gn42 = useRef("")
const gn43 = useRef("")
const gn44 = useRef("")
const gn45 = useRef("")
const gn46 = useRef("")
const gn47 = useRef("")
const gn48 = useRef("")
const gn49 = useRef("")
const gn50 = useRef("")
const gn51 = useRef("")
const gn52 = useRef("")
const gn53 = useRef("")
const gn54 = useRef("")
const gn55 = useRef("")
const gn56 = useRef("")
const gn57 = useRef("")
const gn58 = useRef("")
const gn59 = useRef("")
const gn60 = useRef("")
const fshv1 = useRef("")
const fshv2 = useRef("")
const fshv3 = useRef("")
const nobo1 = useRef("")
const nobo2 = useRef("")
const nobo3 = useRef("")
const nobo4 = useRef("")
const nobo5 = useRef("")
const tob1 = useRef("")
const tob2 = useRef("")
const tob3 = useRef("")
const tob4 = useRef("")
const tob5 = useRef("")
const hcm1 = useRef("")
const hcm2 = useRef("")
const hcm3 = useRef("")
const hcm4 = useRef("")
const hcm5 = useRef("")


const r_niloticus2 = useRef("")


const [od1, setod1] = useState("")  
const [od2, setod2] = useState("")
const [od3, setod3] = useState("")
const [od4, setod4] = useState("")
const [q3, setq3] = useState("")






  const r_Date = useRef("")
  const r_Fishery = useRef("")
  const r_Stratum = useRef("")
  const r_Location = useRef("")
  const r_vessel = useRef("")
  const r_Gear = useRef("")
  const r_Species = useRef("")
  const r_catche = useRef("")
  const r_consumed = useRef("")
  const r_Caught = useRef("")
  const r_o = useRef("")
  const r_o1 = useRef("")
  const r_o2 = useRef("")
  const r_o3 = useRef("")
  const r_q = useRef("")
  const r_q1 = useRef("")
  const r_q2 = useRef("")
  const r_q3 = useRef("")

 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _od1(i) { if(od1 === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _od2(i) { if(od2 === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _od3(i) { if(od3 === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _od4(i) { if(od4 === i){ return({display:"block"}) }else{ return({display:"none"})} }


function clearform() {
  nonf.current.value = ""
  fn.current.value = ""
  star.current.value = ""
  vcn.current.value = ""
  noki.current.value = ""
  cnoki.current.value = ""
  doi.current.value = ""
  hw1.current.value = ""
  hw2.current.value = ""
  hw3.current.value = ""
  hw4.current.value = ""
  hw5.current.value = ""
  hw6.current.value = ""
  hw7.current.value = ""
  hw8.current.value = ""
  hw9.current.value = ""
  hw10.current.value = ""
  gn1.current.value = ""
  gn2.current.value = ""
  gn3.current.value = ""
  gn4.current.value = ""
  gn5.current.value = ""
  gn6.current.value = ""
  gn7.current.value = ""
  gn8.current.value = ""
  gn9.current.value = ""
  gn10.current.value = ""
  gn11.current.value = ""
  gn12.current.value = ""
  gn13.current.value = ""
  gn14.current.value = ""
  gn15.current.value = ""
  gn16.current.value = ""
  gn17.current.value = ""
  gn18.current.value = ""
  gn19.current.value = ""
  gn20.current.value = ""
  gn21.current.value = ""
  gn22.current.value = ""
  gn23.current.value = ""
  gn24.current.value = ""
  gn25.current.value = ""
  gn26.current.value = ""
  gn27.current.value = ""
  gn28.current.value = ""
  gn29.current.value = ""
  gn30.current.value = ""
  gn31.current.value = ""
  gn32.current.value = ""
  gn33.current.value = ""
  gn34.current.value = ""
  gn35.current.value = ""
  gn36.current.value = ""
  gn37.current.value = ""
  gn39.current.value = ""
  gn38.current.value = ""
  gn40.current.value = ""
  gn41.current.value = ""
  gn42.current.value = ""
  gn43.current.value = ""
  gn44.current.value = ""
  gn45.current.value = ""
  gn46.current.value = ""
  gn47.current.value = ""
  gn48.current.value = ""
  gn49.current.value = ""
  gn50.current.value = ""
  gn51.current.value = ""
  gn52.current.value = ""
  gn53.current.value = ""
  gn54.current.value = ""
  gn55.current.value = ""
  gn56.current.value = ""
  gn57.current.value = ""
  gn58.current.value = ""
  gn59.current.value = ""
  gn60.current.value = ""
  fshv1.current.value = ""
  fshv2.current.value = ""
  fshv3.current.value = ""
  nobo1.current.value = ""
  nobo2.current.value = ""
  nobo3.current.value = ""
  nobo4.current.value = ""
  nobo5.current.value = ""
  tob1.current.value = ""
  tob2.current.value = ""
  tob3.current.value = ""
  tob4.current.value = ""
  tob5.current.value = ""
  hcm1.current.value = ""
  hcm2.current.value = ""
  hcm3.current.value = ""
  hcm4.current.value = ""
  hcm5.current.value = ""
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
    "nonf":"nonf",
    "fn":"fn",
    "star":"star",
    "vcn":"vcn",
    "noki":"noki",
    "cnoki":"cnoki",
    doi:doi,
    hw1:hw1,
    hw2:hw2,
    hw3:hw3,
    hw4:hw4,
    hw5:hw5,
    hw6:hw6,
    hw7:hw7,
    hw8:hw8,
    hw9:hw9,
    hw10:hw10,
    gn1:gn1.current.value,
    gn2:gn2.current.value,
    gn3:gn3.current.value,
    gn4:gn4.current.value,
    gn5:gn5.current.value,
    gn6:gn6.current.value,
    gn7:gn7.current.value,
    gn8:gn8.current.value,
    gn9:gn9.current.value,
    gn10:gn10.current.value,
    gn11:gn11.current.value,
    gn12:gn12.current.value,
    gn13:gn13.current.value,
    gn14:gn14.current.value,
    gn15:gn15.current.value,
    gn16:gn16.current.value,
    gn17:gn17.current.value,
    gn18:gn18.current.value,
    gn19:gn19.current.value,
    gn20:gn20.current.value,
    gn21:gn21.current.value,
    gn22:gn22.current.value,
    gn23:gn23.current.value,
    gn24:gn24.current.value,
    gn25:gn25.current.value,
    gn26:gn26.current.value,
    gn27:gn27.current.value,
    gn28:gn28.current.value,
    gn29:gn29.current.value,
    gn30:gn30.current.value,
    gn31:gn31.current.value,
    gn32:gn32.current.value,
    gn33:gn33.current.value,
    gn34:gn34.current.value,
    gn35:gn35.current.value,
    gn36:gn36.current.value,
    gn37:gn37.current.value,
    gn39:gn39.current.value,
    gn38:gn38.current.value,
    gn40:gn40.current.value,
    gn41:gn41.current.value,
    gn42:gn42.current.value,
    gn43:gn43.current.value,
    gn44:gn44.current.value,
    gn45:gn45.current.value,
    gn46:gn46.current.value,
    gn47:gn47.current.value,
    gn48:gn48.current.value,
    gn49:gn49.current.value,
    gn50:gn50.current.value,
    gn51:gn51.current.value,
    gn52:gn52.current.value,
    gn53:gn53.current.value,
    gn54:gn54.current.value,
    gn55:gn55.current.value,
    gn56:gn56.current.value,
    gn57:gn57.current.value,
    gn58:gn58.current.value,
    gn59:gn59.current.value,
    gn60:gn60.current.value,
    fshv1:fshv1.current.value,
    fshv2:fshv2.current.value,
    fshv3:fshv3.current.value,
    nobo1:nobo1.current.value,
    nobo2:nobo2.current.value,
    nobo3:nobo3.current.value,
    nobo4:nobo4.current.value,
    nobo5:nobo5.current.value,
    tob1:tob1.current.value,
    tob2:tob2.current.value,
    tob3:tob3.current.value,
    tob4:tob4.current.value,
    tob5:tob5.current.value,
    hcm1:hcm1.current.value,
    hcm2:hcm2.current.value,
    hcm3:hcm3.current.value,
    hcm4:hcm4.current.value,
    hcm5:hcm5.current.value,
    id:Codegen()
}




  function ifnot() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(w ===""){i._msg("please select ward")}else{send()}
    
    //if(q3===""){i._msg("Please enter missing field")}else{send()}
  }





function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/capturefishr/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 


 {/*-------------------------------------------------------------------------------------------------------------*/}
 
 const sendcmt = {
   module:"Capture fisheries",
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

      <div  style={_lscr(1)} > 
        
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
       </div>
       

      <div id="form_header" > Capture fisheries </div>

          <div id="dual_form" >
          <div id="form_dyn" >
                 <div id="div_sep" >

                                    <div id="inpthader" style={{display:"none"}} >Date</div>
          <div id="sub_multi" ><input ref={r_Date} onChange={e=> setDate(e.currentTarget.value)} id="date_input" type="date" /></div>

                                        <Ward  wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w}  />
          <div id="corrds" onClick={e=> i.get_geo() /*setscr(2)*/} >Generate Coordinate</div>
          <div onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
          <div style={{height:"20px"}} ></div>
                
             <div id="inpthader" > Name of Officer </div>
                      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={nonf}  />  </div>
                      <div id="inpthader" > Fishery Name</div>
                      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={fn} />  </div>
                      <div id="inpthader" >  Stratum </div>
                      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={star} />  </div>
                      <div id="inpthader" >  Village/Camp Name </div>
                      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={vcn}  />  </div>
                      <div id="inpthader" >  Name of Key informant </div>
                      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={noki}  />  </div>
                      <div id="inpthader" >  Contact number of the key informant </div>
                      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={cnoki}  />  </div>
                      <div id="inpthader" >  Date of interview </div>
                      <div id="form_input_div" > <input  id="form_input" type='date' placeholder=""   ref={doi}  />  </div>

                <div style={{height:"20px"}} ></div>
                <div id="inpthader1_b"  > BOATS </div>
                      <div id="line" ></div>
                      <div style={{height:"20px"}} ></div>  

                      
                      <div id="inpthader" > How many fishers are in this fishing village ? </div>
                      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""    ref={hw1} />  </div>

                      
                      <div id="inpthader" > How many dugout boats are in this fishing village? </div>
                      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={hw2} />  </div>
                      
                      <div id="inpthader" > How many Asbestos boats are in this fishing village? </div>
                      <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={hw3} />  </div>

                        <div id="inpthader" > How many Plank boats without engine are in this fishing village? </div>
                      <div id="form_input_div" > <input  id="form_input" type='Number' placeholder=""  ref={hw4} />  </div>

                          <div id="inpthader" > How many Plank boats with engine are in this fishing village? </div>
                      <div id="form_input_div" > <input  id="form_input" type='Number' placeholder=""   ref={hw5} />  </div>

                          <div id="inpthader" > How many fibre boats without engine are in this fishing village? </div>
                      <div id="form_input_div" > <input  id="form_input" type='Number' placeholder=""   ref={hw6}  />  </div>

                          <div id="inpthader" > How many fibre boats with engine are in this fishing village?</div>
                      <div id="form_input_div" > <input  id="form_input" type='Number' placeholder=""   ref={hw7} />  </div>

                          <div id="inpthader" > How many Metal boats without engine are in this fishing village? </div>
                      <div id="form_input_div" > <input  id="form_input" type='Number' placeholder=""   ref={hw8} />  </div>

                          <div id="inpthader" > How many Metal boats with engine are in this fishing village?  </div>
                      <div id="form_input_div" > <input  id="form_input" type='Number' placeholder=""   ref={hw9} />  </div>

                          <div id="inpthader" > Any other boat types specify   </div>
                      <div id="form_input_div" > <input  id="form_input" type='Number' placeholder=""   ref={hw10} />  </div>

                      <div style={{height:"20px"}} ></div>  
                <div style={{height:"20px"}} ></div>
                <div id="inpthader1_b"  > GILLNETS </div>
                <div style={{height:"10px"}} ></div>  

      <div id="line" ></div>
<div style={{height:"20px"}} ></div>
          <div id="inpthader1_b" > How many multifilament gillnets are in this fishing village under the following mesh sizes? </div>
          <div style={{height:"10px"}} ></div>
          <table style={{width:"100%"}} >
        
        <tr>
        <th id="t2" >{"<1 inch"} </th>
        <th id="t2" >{"1 inch"} </th>
        <th id="t2" >{"1.5 inches"} </th>
        <th id="t2" >{"2 inches"} </th>
        <th id="t2" >{"2.5 inches"} </th>
        <th id="t2" >{"3 inches"} </th>
        <th id="t2" >{"3.5 inches"} </th>
        </tr>




        <tr>
<td id="table_mini" >  <input ref={gn1}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn2}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn3}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn4}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn5}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn6}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn7}  id="mini_box" type='number' min="0"  />  </td>
</tr>

        <tr>
        <th id="t2" >{"4 inches"} </th>
        <th id="t2" >{"4.5 inches"} </th>
        <th id="t2" >{"5 inches"} </th>
        <th id="t2" >{"5.5 inches"} </th>
        <th id="t2" >{"6 inches"} </th>
        <th id="t2" >{"6.5 inches"} </th>
        <th id="t2" >{"7 inches"} </th>
        </tr>




        <tr>
<td id="table_mini" >  <input ref={gn8}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn9}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn10}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn11}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn12}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn13}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn14}  id="mini_box" type='number' min="0"  />  </td>
</tr>
        <tr>
        <th id="t2" >{"≥7.5 inches"} </th>
        <th id="t2" >{"<25mm"} </th>
        <th id="t2" >{"25mm"} </th>
        <th id="t2" >{"37"} </th>
        <th id="t2" >{"50"} </th>
        <th id="t2" >{"63"} </th>
        <th id="t2" >{"76"} </th>
        </tr>
        <tr>
<td id="table_mini" >  <input ref={gn15}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn16}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn17}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn18}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn19}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn20}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn21}  id="mini_box" type='number' min="0"  />  </td>
</tr>

        <tr>
        <th id="t2" >{"89"} </th>
        <th id="t2" >{"102"} </th>
        <th id="t2" >{"114"} </th>
        <th id="t2" >{"127"} </th>
        <th id="t2" >{"140"} </th>
        <th id="t2" >{"152"} </th>
        <th id="t2" >{"165"} </th>
        </tr>
        <tr>
<td id="table_mini" >  <input ref={gn22}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn23}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn24}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn25}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn26}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn27}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn28}  id="mini_box" type='number' min="0"  />  </td>
</tr>
        <tr>
        <th id="t2" >{"178"} </th>
        <th id="t2" >{">190"} </th>
        </tr>
        <tr>
<td id="table_mini" >  <input ref={gn29}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn30}  id="mini_box" type='number' min="0"  />  </td>
</tr>

</table>


<div style={{height:"20px"}} ></div>

                <div id="inpthader1_b"  > HOOKS </div>
                <div style={{height:"10px"}} ></div>  

      <div id="line" ></div>
<div style={{height:"20px"}} ></div>
          <div id="inpthader1_b" > How many hooks are in this fishing village under the following hook size?</div>
          <div style={{height:"10px"}} ></div>
          <table style={{width:"100%"}} >
        
        <tr>
        <th id="t2" >{"1"} </th>
        <th id="t2" >{"2"} </th>
        <th id="t2" >{"3"} </th>
        <th id="t2" >{"4"} </th>
        <th id="t2" >{"5"} </th>
        <th id="t2" >{"6"} </th>
        <th id="t2" >{"7"} </th>
        </tr>




        <tr>
<td id="table_mini" >  <input ref={gn31}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn32}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn33}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn34}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn35}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn36}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn37}  id="mini_box" type='number' min="0"  />  </td>
</tr>

        <tr>
        <th id="t2" >{"8"} </th>
        <th id="t2" >{"9"} </th>
        <th id="t2" >{"10"} </th>
        <th id="t2" >{"11"} </th>
        <th id="t2" >{"12"} </th>
        <th id="t2" >{"13"} </th>
        <th id="t2" >{"14"} </th>
        </tr>




        <tr>
<td id="table_mini" >  <input ref={gn39}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn38}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn40}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn41}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn42}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn43}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn44}  id="mini_box" type='number' min="0"  />  </td>
</tr>
        <tr>
        <th id="t2" >{"15"} </th>
        <th id="t2" >{"16"} </th>
        <th id="t2" >{"17"} </th>
        <th id="t2" >{"18"} </th>
        <th id="t2" >{"19"} </th>
        <th id="t2" >{"20"} </th>
        <th id="t2" >{"21"} </th>
        </tr>
        <tr>
<td id="table_mini" >  <input ref={gn45}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn46}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn47}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn48}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn49}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn50}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn51}  id="mini_box" type='number' min="0"  />  </td>
</tr>

        <tr>
        <th id="t2" >{"22"} </th>
        <th id="t2" >{"23"} </th>
        <th id="t2" >{"24"} </th>
        <th id="t2" >{"25"} </th>
        <th id="t2" >{"26"} </th>
        <th id="t2" >{"27"} </th>
        <th id="t2" >{"28"} </th>
        </tr>
        <tr>
<td id="table_mini" >  <input ref={gn52}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn53}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn54}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn55}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn56}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn57}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn58}  id="mini_box" type='number' min="0"  />  </td>
</tr>
        <tr>
        <th id="t2" >{"178"} </th>
        <th id="t2" >{">190"} </th>
        </tr>
        <tr>
<td id="table_mini" >  <input ref={gn59}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={gn60}  id="mini_box" type='number' min="0"  />  </td>
</tr>

</table>


          <div style={{height:"20px"}} ></div>          


      <div id="line" ></div>
<div style={{height:"20px"}} ></div>
          <div id="inpthader1_b" > How many ... are in this fishing village? </div>
          <div style={{height:"10px"}} ></div>
          <table style={{width:"100%"}} >
        
        <tr>
        <th id="t2" >{"Traps"} </th>
        <th id="t2" >{"Baskets"} </th>
        <th id="t2" >{"Solar/tilley lamps"} </th>
        </tr>




        <tr>
<td id="table_mini" >  <input ref={fshv1}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={fshv2}  id="mini_box" type='number' min="0"  />  </td>
<td id="table_mini" >  <input ref={fshv3}  id="mini_box" type='number' min="0"  />  </td>
</tr>

</table>

                                
              </div>
</div>

           <div id="form_dyn" >
                  <div id="div_sep" >
                <div id="inpthader1_b"  > RECORD OF LANDINGS OF FISH AND LOCAL BOATS  </div>
                                     <div id="inpthader" style={{display:"none"}} >Date</div>
 
                 

<div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  > BOATS </div>

      <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Name of Operator of the boat</th>
        <th id="t1" >What Type of boat did you use </th>
        <th id="t1" >How many crew members were on the boat? </th>
        </tr>


<tr>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" ref={nobo1}  />  </td>

       
<td id="table_mini" >   <div id="caline" ><select  id="form_pux" ref={tob1}  >
                <option value="">Type of boat ? </option> 
                <option value="On farm"> No boat </option> 
                <option value="Within District"> Plank boat </option>
                <option value="Outside District"> Plank boat + engine </option>
                <option value="Outside Country"> Fibre boat</option>
                <option value="Outside Country"> Fibre boat + eng`ine</option>
                <option value="Outside Country"> Metal Boat</option>
                <option value="Outside Country"> Metal boat + engine</option>
                <option value="Outside Country"> Asbestos  </option>
                </select > </div>  </td> 
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" ref={hcm1}  />  </td></tr>
<tr>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" ref={nobo2}  />  </td>

       
<td id="table_mini" >   <div id="caline" ><select  id="form_pux" ref={tob2}  >
                <option value="">Type of boat ? </option> 
                <option value="On farm"> No boat </option> 
                <option value="Within District"> Plank boat </option>
                <option value="Outside District"> Plank boat + engine </option>
                <option value="Outside Country"> Fibre boat</option>
                <option value="Outside Country"> Fibre boat + eng`ine</option>
                <option value="Outside Country"> Metal Boat</option>
                <option value="Outside Country"> Metal boat + engine</option>
                <option value="Outside Country"> Asbestos  </option>
                </select > </div>  </td> 
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" ref={hcm2}  />  </td></tr>
<tr>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" ref={nobo3}  />  </td>

       
<td id="table_mini" >   <div id="caline" ><select  id="form_pux" ref={tob3}  >
                <option value="">Type of boat ? </option> 
                <option value="On farm"> No boat </option> 
                <option value="Within District"> Plank boat </option>
                <option value="Outside District"> Plank boat + engine </option>
                <option value="Outside Country"> Fibre boat</option>
                <option value="Outside Country"> Fibre boat + eng`ine</option>
                <option value="Outside Country"> Metal Boat</option>
                <option value="Outside Country"> Metal boat + engine</option>
                <option value="Outside Country"> Asbestos  </option>
                </select > </div>  </td> 
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" ref={hcm3}  />  </td></tr>
<tr>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" ref={nobo4}  />  </td>

       
<td id="table_mini" >   <div id="caline" ><select  id="form_pux" ref={tob4}  >
                <option value="">Type of boat ? </option> 
                <option value="On farm"> No boat </option> 
                <option value="Within District"> Plank boat </option>
                <option value="Outside District"> Plank boat + engine </option>
                <option value="Outside Country"> Fibre boat</option>
                <option value="Outside Country"> Fibre boat + eng`ine</option>
                <option value="Outside Country"> Metal Boat</option>
                <option value="Outside Country"> Metal boat + engine</option>
                <option value="Outside Country"> Asbestos  </option>
                </select > </div>  </td> 
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" ref={hcm4}  />  </td></tr>
<tr>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" ref={nobo5}  />  </td>

       
<td id="table_mini" >   <div id="caline" ><select  id="form_pux" ref={tob5}  >
                <option value="">Type of boat ? </option> 
                <option value="On farm"> No boat </option> 
                <option value="Within District"> Plank boat </option>
                <option value="Outside District"> Plank boat + engine </option>
                <option value="Outside Country"> Fibre boat</option>
                <option value="Outside Country"> Fibre boat + eng`ine</option>
                <option value="Outside Country"> Metal Boat</option>
                <option value="Outside Country"> Metal boat + engine</option>
                <option value="Outside Country"> Asbestos  </option>
                </select > </div>  </td> 
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" ref={hcm5}  />  </td></tr>


</table>



<div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  > BOATS </div>

      <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >What type of fishing gear did you use?</th>
        <th id="t1" >How many fishing gears did you use? </th>
        <th id="t1" >Mesh (mm) </th>
        </tr>




<tr></tr>        <tr>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" ref={r_niloticus2}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" ref={r_niloticus2}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" ref={r_niloticus2}  />  </td>

</tr>

<tr></tr>        <tr>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" ref={r_niloticus2}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" ref={r_niloticus2}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" ref={r_niloticus2}  />  </td>

</tr>

</table>



{/*--------------------------       HID   ------------------------------*/}
<div style={{display:"none"}} >
  

                       <div style={{height:"20px"}} ></div>  
                <div id="inpthader1_b"  > CAPTURE FISHERIES DATA COLLECTION SHEET </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={r_Fishery}  />  </div>
                       <div id="inpthader" >  Stratum </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_Stratum} />  </div>
                       <div id="inpthader" >  Location/Fishing Village </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_Location}  />  </div>
                 <div style={{height:"20px"}} ></div>
                 <div id="inpthader1_b"  > VESSEL AND CATCH DETAILS </div>
                       <div id="line" ></div>
                       <div style={{height:"20px"}} ></div>  
    <div id="inpthader" > Type of vessel </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_vessel} />  </div>
 
                       
                       <div id="inpthader" > Gear Type </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""    ref={r_Gear} />  </div>
 
                       
                       <div id="inpthader" > Fishing time </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_Species} />  </div>
                       
                       <div id="inpthader" > Species Caught </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""   ref={r_Species} />  </div>
 
                         <div id="inpthader" > Total catch </div>
                       <div id="form_input_div" > <input  id="form_input" type='Number' placeholder=""  ref={r_catche} />  </div>
 
                           <div id="inpthader" > Total Fish consumed </div>
                       <div id="form_input_div" > <input  id="form_input" type='Number' placeholder=""   ref={r_consumed} />  </div>
 
                           <div id="inpthader" > Fish Caught sold </div>
                       <div id="form_input_div" > <input  id="form_input" type='Number' placeholder=""   ref={r_Caught} />  </div>
 
                       <div style={{height:"20px"}} ></div>  
                 <div id="inpthader1_b"  > Catch per specie </div>
                 <div style={{height:"10px"}} ></div>  
 
                 <div id="line" ></div>
                       <div style={{height:"20px"}} ></div>  
 
                 <div>
                    <select  id="form_pulldown"  >
                    <option value="select"> Select unit  </option> 
                    <option value="Bafa"> Bafa  </option> 
           <option value="me"> Meda </option>
           <option value="sd"> Small Dish </option> 
           <option value="he"> Heap </option>
           <option value="kg"> kg </option>
           <option value="mt"> metric tonnes </option>
           <option value="Other specify"> Other specify </option>
           </select >
                 </div>
                 <div id="inpthader" style={_od1("1")} > Other </div>
                 <div id="form_input_div" style={_od1("1")} > <input  id="form_input" type='number' min="0" placeholder=""   ref={r_o} />  </div>
                 <div id="inpthader" > Quantity </div>
                 <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""   ref={r_q} />  </div>
 
                       <div style={{height:"20px"}} ></div>  
                 <div id="line" ></div>
 
                 <div>
                    <select  id="form_pulldown"  >
                    <option value="select"> Select unit  </option> 
                    <option value="seleBafact"> Bafa  </option> 
           <option value="me"> Meda </option>
           <option value="sd  "> Small Dish </option> 
           <option value="he"> Heap </option>
           <option value="kg"> kg </option>
           <option value="mt  "> metric tonnes </option>
           <option value="Other specify"> Other specify </option>
           </select >
                 </div>
                 <div id="inpthader" style={_od2("2")} > Other </div>
                 <div id="form_input_div" style={_od2("2")} > <input  id="form_input" type='number' min="0" placeholder=""  ref={r_o1} />  </div>
                 <div id="inpthader" > Quantity </div>
                 <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""  ref={r_q1}  />  </div>
 
                       <div style={{height:"20px"}} ></div>  
                 <div id="line" ></div>
 
                 <div>
                    <select  id="form_pulldown"  >
                    <option value="select"> Select unit  </option> 
                    <option value="Bafa"> Bafa  </option> 
           <option value="me"> Meda </option>
           <option value="sd  "> Small Dish </option> 
           <option value="he"> Heap </option>
           <option value="kg"> kg </option>
           <option value="mt "> metric tonnes </option>
           <option value="Other specify"> Other specify </option>
           </select >
                 </div>
                 <div id="inpthader" style={_od3("3")} > Other </div>
                 <div id="form_input_div" style={_od3("3")} > <input  id="form_input" type='number' min="0" placeholder=""  ref={r_o2}  />  </div>
                 <div id="inpthader" > Quantity </div>
                 <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""   ref={r_q2} />  </div>
 
                       <div style={{height:"20px"}} ></div>  
                 <div id="line" ></div>
 
                 <div>
                    <select  id="form_pulldown"  >
                    <option value="select"> Select unit  </option> 
                    <option value="Bafa"> Bafa  </option> 
           <option value="me"> Meda </option>
           <option value="sd"> Small Dish </option> 
           <option value="he"> Heap </option>
           <option value="kg"> kg </option>
           <option value="mt"> metric tonnes </option>
           <option value=" Other specify"> Other specify </option>
           </select >
                 </div>
                 <div id="inpthader"  > Other </div>
                 <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""  ref={r_o3} />  </div>
                 <div id="inpthader" > Quantity </div>
                 <div id="form_input_div" > <input  id="form_input" type='number' min="0" placeholder=""   ref={r_q3} />  </div>
 
</div>

{/*--------------------------       HID   ------------------------------*/}

                       <div style={{height:"20px"}} ></div> 
 
         
                                 
                                 
               </div>
 </div>

          
            </div>

            <div id="p_save" >
        <div id="save" onClick={e=> { ifnot()}} >Submit</div></div>
      


</div>


  </div>

  )
}

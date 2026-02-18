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

export default function Aquaticanimalhealth(i) {
   
    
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




const [Nof, setNof] = useState("")
const [Fishery_Aqua, setFishery_Aqua] = useState("")
const [f_species, setf_species] = useState("")
const [Zone, setZone] = useState("")
const [locationfishins, setlocationfishins] = useState("")
const [Tops, setTops] = useState("")
const [Lstocked, setLstocked] = useState("")
const [Weight, setWeight] = useState("")
const [Length, setLenght] = useState("")
const [Fin, setFin] = useState("")
const [Fin1, setFin1] = useState("")
const [Fin2, setFin2] = useState("")
const [Fin3, setFin3] = useState("")
const [Eyes, setEyes] = useState("")
const [Eyes1, setEyes1] = useState("")
const [Eyes2, setEyes2] = useState("")
const [Eyes3, setEyes3] = useState("")
const [Eyes4, setEyes4] = useState("")
const [Bodys, setBodys] = useState("")
const [Bodys1, setBodys1] = useState("")
const [Bodys2, setBodys2] = useState("")
const [Bodys3, setBodys3] = useState("")
const [Bodys4, setBodys4] = useState("")
const [Bodys5, setBodys5] = useState("")
const [Bodys6, setBodys6] = useState("")
const [Bodys7, setBodys7] = useState("")
const [Gills, setGills] = useState("")
const [Gills1, setGills1] = useState("")
const [Gills2, setGills2] = useState("")
const [Gills3, setGills3] = useState("")
const [Gills4, setGills4] = useState("")
const [Bodyc, setBodyc] = useState("")
const [Bodyc1, setBodyc1] = useState("")
const [Bodyc2, setBodyc2] = useState("")
const [Bodyc3, setBodyc3] = useState("")
const [Stomach, setStomach] = useState("")
const [Stomach1, setStomach1] = useState("")
const [Stomach2, setStomach2] = useState("")
const [Stomach3, setStomach3] = useState("")
const [Stomach4, setStomach4] = useState("")
const [Intestines, setIntestines] = useState("")
const [Spleen, setSpleen] = useState("")
const [Spleen1, setSpleen1] = useState("")
const [Spleen2, setSpleen2] = useState("")
const [Liver, setLiver] = useState("")
const [Liver1, setLiver1] = useState("")
const [Liver2, setLiver2] = useState("")
const [Heart, setHeart] = useState("")
const [Heart1, setHeart1] = useState("")
const [Heart2, setHeart2] = useState("")
const [Anterior, setAnterior] = useState("")
const [Anterior1, setAnterior1] = useState("")
const [Anterior2, setAnterior2] = useState("")
const [Posterior, setPosterior] = useState("")
const [Posterior1, setPosterior1] = useState("")
const [Posterior2, setPosterior2] = useState("")
const [Gall, setGall] = useState("")
const [Gall1, setGall1] = useState("")
const [Heartx, setHeartx] = useState("")
const [Heartx1, setHeartx1] = useState("")
const [Heartx2, setHeartx2] = useState("")
const [Heartx3, setHeartx3] = useState("")
const [Heartx4, setHeartx4] = useState("")
const [Sopc, setSopc] = useState("")
const [Wc, setWc] = useState("")
const [Bcf, setBcf] = useState("")
const [Bcf1, setBcf1] = useState("")
const [Bcf2, setBcf2] = useState("")
const [Bcf3, setBcf3] = useState("")
const [Nosc, setNosc] = useState("")
const [Nofc, setNofc] = useState("")
const [Td, setTd] = useState("")








const r_Nof = useRef("")
const r_Fishery_Aqua = useRef("")
const r_f_species = useRef("")
const r_zone = useRef("")
const r_locationfishins = useRef("")
const r_Tops = useRef()
const r_Lstocked = useRef()
const r_Weight = useRef()
const r_Lenght = useRef()
const r_Fin = useRef()
const r_Fin1 = useRef()
const r_Fin2 = useRef()
const r_Fin3= useRef()
const r_Bodys = useRef()
const r_Bodys1 = useRef()
const r_Bodys2 = useRef()
const r_Bodys3 = useRef()
const r_Bodys4 = useRef()
const r_Bodys5 = useRef()
const r_Bodys6 = useRef()
const r_Bodys7 = useRef()
const r_Eyes1 = useRef()
const r_Eyes2 = useRef()
const r_Eyes3 = useRef()
const r_Eyes4 = useRef()
const r_Eyes5 = useRef()
const r_Gills1 = useRef()
const r_Gills2 = useRef()
const r_Gills3 = useRef()
const r_Gills4 = useRef()
const r_Gills5 = useRef()
const r_Bodyc1 = useRef()
const r_Bodyc2 = useRef()
const r_Bodyc3 = useRef()
const r_Bodyc4 = useRef()
const r_Stomach1 = useRef()
const r_Stomach2 = useRef()
const r_Stomach3 = useRef()
const r_Stomach4 = useRef()
const r_Stomach5 = useRef()
const r_Intestines1 = useRef()
const r_Intestines2 = useRef()
const r_Intestines3 = useRef()
const r_Intestines4 = useRef()
const r_Intestines5 = useRef()
const r_Spleen1 = useRef()
const r_Spleen2 = useRef()
const r_Spleen3 = useRef()
const r_Liver1 = useRef()
const r_Liver2 = useRef()
const r_Liver3 = useRef()
const r_Heart1= useRef()
const r_Heart2= useRef()
const r_Heart3= useRef()
const r_Anterior1= useRef()
const r_Anterior2= useRef()
const r_Anterior3= useRef()
const r_Posterior1= useRef()
const r_Posterior2= useRef()
const r_Posterior3= useRef() 
const r_Gall1= useRef()
const r_Gall2= useRef()
const r_Heartx= useRef()
const r_Heartx1= useRef()         
const r_Heartx2= useRef()   
const r_Heartx3= useRef()   
const r_Heartx4= useRef()   
const r_Sopc= useRef()  
const r_Wc= useRef()  
const r_Bcf= useRef() 
const r_Bcf1= useRef() 
const r_Bcf2= useRef()  
const r_Bcf3= useRef()  
const r_Bcf4= useRef()  
const r_Nosc= useRef()  
const r_Nofc= useRef()  
const r_Td= useRef()



 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }

function clearform(){
  r_Nof.current.value = ""
  r_Fishery_Aqua.current.value = ""
  r_zone.current.value = ""
  r_locationfishins.current.value = ""
  r_Tops.current.value = ""
  r_Lstocked.current.value = ""
  r_Weight.current.value = ""
  r_Lenght.current.value = ""
  r_Fin.current.value = ""
  r_Fin1.current.value = ""
  r_Fin2.current.value = ""
  r_Fin3.current.value = ""
  r_Bodys1.current.value = ""
  r_Bodys2.current.value = ""
  r_Bodys3.current.value = ""
  r_Bodys4.current.value = ""
  r_Bodys5.current.value = ""
  r_Bodys6.current.value = ""
  r_Bodys7.current.value = ""
  r_Eyes1.current.value = "" 
  r_Eyes2.current.value = "" 
  r_Eyes3.current.value = "" 
  r_Eyes4.current.value = "" 
  r_Eyes5.current.value = "" 
  r_Gills1.current.value = ""
  r_Gills2.current.value = ""  
  r_Gills3.current.value = ""          
  r_Gills4.current.value = ""  
  r_Gills5.current.value = ""  
  r_Bodyc1.current.value = ""  
  r_Bodyc2.current.value = ""  
  r_Bodyc3.current.value = ""  
  r_Bodyc4.current.value = ""  
  r_Stomach1.current.value = "" 
  r_Stomach2.current.value = ""  
  r_Stomach3.current.value = "" 
  r_Stomach4.current.value = "" 
  r_Stomach5.current.value = "" 
  r_Intestines1.current.value = "" 
  r_Intestines2.current.value = "" 
  r_Intestines3.current.value = "" 
  r_Intestines4.current.value = "" 
  r_Intestines5.current.value = "" 
  r_Spleen1.current.value = "" 
  r_Spleen2.current.value = "" 
  r_Spleen3.current.value = "" 
  r_Liver1.current.value = "" 
  r_Liver2.current.value = "" 
  r_Liver3.current.value = "" 
  r_Heart1.current.value = "" 
  r_Heart2.current.value = "" 
  r_Heart3.current.value = "" 
  r_Anterior1.current.value = "" 
  r_Anterior2.current.value = "" 
  r_Anterior3.current.value = "" 
  r_Posterior1.current.value = "" 
  r_Posterior2.current.value = "" 
  r_Posterior3.current.value = ""
  r_Gall1.current.value = ""
  r_Gall2.current.value = ""
  r_Heartx.current.value = ""  
  r_Heartx1.current.value = ""  
  r_Heartx2.current.value = ""  
  r_Heartx3.current.value = ""  
  r_Heartx4.current.value = ""  
  r_Sopc.current.value = ""  
  r_Wc.current.value = ""  
  r_Bcf1.current.value = "" 
  r_Bcf2.current.value = ""      
  r_Bcf3.current.value = ""  
  r_Bcf4.current.value = ""  
  r_Nosc.current.value = ""  
  r_Nofc.current.value = "" 
  r_Td.current.value = ""        
}


function clearmem() {
  setNof("")
  setFishery_Aqua("")
  setf_species("")
  setZone("")
  setlocationfishins("")
  setTops("")
  setLstocked("")
  setWeight("")
  setLenght("")
  setFin("")
  setFin1("")
  setFin2("")
  setFin3("")
  setEyes("")
  setEyes1("")
  setEyes2("")
  setEyes3("")
  setEyes4("")
  setBodys("")
  setBodys1("")
  setBodys2("")
  setBodys3("")
  setBodys4("")
  setBodys5("")
  setBodys6("")
  setBodys7("")
  setGills("")
  setGills1("")
  setGills2("")
  setGills3("")
  setGills4("")
  setBodyc("")
  setBodyc1("")
  setBodyc2("")
  setBodyc3("")
  setStomach("")
  setStomach1("")
  setStomach2("")
  setStomach3("")
  setStomach4("")
  setIntestines("")
  setSpleen("")
  setSpleen1("")
  setSpleen2("")
  setLiver("")
  setLiver1("")
  setLiver2("")
  setHeart("")
  setHeart1("")
  setHeart2("")
  setAnterior("")
  setAnterior1("")
  setAnterior2("")
  setPosterior("")
  setPosterior1("")
  setPosterior2("")
  setGall("")
  setGall1("")
  setHeartx("")
  setHeartx1("")
  setHeartx2("")
  setHeartx3("")
  setHeartx4("")
  setSopc("")
  setWc("")
  setBcf("")
  setBcf1("")
  setBcf2("")
  setBcf3("")
  setNosc("")
  setNofc("")
  setTd("")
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
    Nof:Nof,
    Fishery_Aqua:Fishery_Aqua,
    Zone:Zone,
    locationfishins:locationfishins,
    f_species:f_species,
    Tops:Tops,
    Lstocked:Lstocked,
    Weight:Weight,
    Length:Length,
    Fin:Fin,
    Fin1:Fin1,
    Fin2:Fin2,
    Fin3:Fin3,
    Bodys:Bodys,
    Bodys1:Bodys1,
    Bodys2:Bodys2,
    Bodys3:Bodys3,
    Bodys4:Bodys4,
    Bodys5:Bodys5,
    Bodys6:Bodys6,
    Bodys7:Bodys7,
    Eyes:Eyes,
    Eyes1:Eyes1,
    Eyes2:Eyes2,
    Eyes3:Eyes3,
    Eyes4:Eyes4,
    Gills:Gills,
    Gills1:Gills1,
    Gills2:Gills2,
    Gills3:Gills3,
    Gills4:Gills4,
    Bodyc:Bodyc,
    Bodyc1:Bodyc1,
    Bodyc2:Bodyc2,
    Bodyc3:Bodyc3,
    Stomach:Stomach,
    Stomach1:Stomach1,
    Stomach2:Stomach2,
    Stomach3:Stomach3,
    Stomach4:Stomach4,
    Intestines:Intestines,
    Spleen:Spleen,
    Spleen1:Spleen1,
    Spleen2:Spleen2,
    Liver:Liver,
    Liver1:Liver1,
    Liver2:Liver2,
    Heart:Heart,
    Heart1:Heart1,
    Heart2:Heart2,
    Anterior:Anterior,
    Anterior1:Anterior1,
    Anterior2:Anterior2,
    Posterior:Posterior,
    Posterior1:Posterior1,
    Posterior2:Posterior2,
    Gall:Gall,
    Gall1:Gall1,
    Heartx:Heartx,
    Heartx1:Heartx1,
    Heartx2:Heartx2,
    Heartx3:Heartx3,
    Heartx4:Heartx4,
    Sopc:Sopc,
    Wc:Wc,
    Bcf:Bcf,
    Bcf1:Bcf1,
    Bcf2:Bcf2,
    Bcf3:Bcf3,
    Nosc:Nosc,
    Nofc:Nofc,
    Td:Td,
    date:new Date().toLocaleDateString(),
    id:Codegen()
 
}


function ifnot() {
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(w ===""){i._msg("please select ward")}else
    //if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
    //if(Cons===""){i._msg("Please select Constituency")}else
    if(Nof===""){i._msg("Please enter Name of Officer")}else
    if(Fishery_Aqua===""){i._msg("Please enter Fishery Name/ Aquaculture research station")}else
    if(Zone===""){i._msg("Please enter Zone/Stratum")}else
    if(locationfishins===""){i._msg("Please enter Location/Fishing Village")}else
    if(Tops===""){i._msg("Please enter Type of production System")}else
    if(Lstocked===""){i._msg("Please enter Last Stocked")}else
    if(scr===""){i._msg("Please enter missing field")}else
    if(Weight===""){i._msg("Please enter weight (g)")}else
    if(Length===""){i._msg("Please enter Length (cm)")}else
    if(Sopc===""){i._msg("Please enter Size of pond or cage")}else
    if(Wc===""){i._msg("Please enter Water Source")}else
    if(Nosc===""){i._msg("Please enter Number of samples collected")}else
    if(Nofc===""){i._msg("Please enter Number of facilities collected from")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(Td===""){i._msg("Please enter Tentative Diagnosis")}else{send()}
  }


 function update() {
  socket.emit("remote","Update")
 }
 
function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/aquaticanimalhealth/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1); update(); clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 

 
 const [today, settoday] = useState("")

    useEffect(() => { 
     settoday(new Date().toLocaleDateString());
     }, [])


  {/*-------------------------------------------------------------------------------------------------------------*/}
  
   const [comnote, setcomnote] = useState("")
   const [comtrans, setcomtrans] = useState("mini")
   const r_comt = useRef("")
  
  const sendcmt = {
    module:"Aquatic animal health",
    coment:comnote,
    id:Codegen(),
  
  }
  
  function comm() {
    i.setpopi(1)
    axios.post("https://zmdb.onrender.com/coment/add/",sendcmt)
    .then(function (res){ i.setpopi(0);setcomnote("");r_comt.current.value="";ifin(); clear_ward() })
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

    <div id="form_header" > Aquatic animal health  </div>
          <div id="dual_form" >
          <div id="form_dyn" >
                 <div id="div_sep" >
                            

          <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
      <div onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
      <div style={{height:"20px"}} ></div>
                
                      <div id="inpthader" > Name of Officer </div>
                      <div id="form_input_div" > <input ref={r_Nof} onChange={e=> setNof(e.currentTarget.value)}id="form_input" type='text' placeholder="" />  </div>
                      <div id="inpthader" > Fishery Name/ Aquaculture research station </div>
                      <div id="form_input_div" > <input ref={r_Fishery_Aqua} onChange={e=> setFishery_Aqua(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
                      <div id="inpthader" >  Zone/Stratum </div>
                      <div id="form_input_div" > <input   ref={r_zone} onChange={e=> setZone(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
                      <div id="inpthader" >  Location/Fishing Village </div>
                      <div id="form_input_div" > <input   ref={r_locationfishins} onChange={e=> setlocationfishins(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>

                <div style={{height:"20px"}} ></div>
                <div id="inpthader1_b"  > Aquatic Animal Health Capture Fisheries </div>
                      <div id="line" ></div>
          <div id="sub_multi" ><input id="date_input" type="date"  style={{display:"none"}}   />  </div>
          <div style={{height:"10px"}} ></div>
          <div id="inpthader" > Date </div>
          <div style={{height:"10px"}} ></div>
          <div id="inpthader" > {today} </div>
          <div style={{height:"10px"}} ></div>

                      <div id="inpthader"  > Fish species </div> 
                      <select id="form_pulldown" onChange={e=> setf_species(e.currentTarget.value)} >
                      <option value="none"> none </option> 
                    </select >
                      
                    <div id="inpthader" > Type of production System </div> 
                      <div id="form_input_div" > <input   ref={r_Tops} onChange={e=> setTops(e.currentTarget.value)}  id="form_input" type='text' placeholder="" />  </div>
                      <div id="inpthader" > Last Stocked </div> 
                      <div id="form_input_div" > <input   ref={r_Lstocked} onChange={e=> setLstocked(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>

                      <div id="inpthader" onChange={e=> setscr()} > Specimen Condition </div> 
                      <select  id="form_pulldown"  >
                      <option value="pond"> select </option> 
                    <option value=""> Good  </option> 
                    <option value="Euthanized"> Euthanized  </option> 
                    <option value="Good"> Good  </option> 
                    <option value="Moderate Autolysis"> Moderate Autolysis  </option> 
                    <option value="Severe Autolysis"> Severe Autolysis  </option> 
                    </select >


                    <div style={{height:"20px"}} ></div>
                <div id="inpthader1_b"  > Body measurements </div>
                <div id="line" ></div>
                      <div style={{height:"20px"}} ></div>  

                      <div id="inpthader" > weight (g) </div>
                      <div id="form_input_div" > <input  ref={r_Weight} onChange={e=> setWeight(e.currentTarget.value)}  id="form_input" type='text' placeholder="" />  </div>
                    <div id="inpthader" > Length (cm) </div>
                      <div id="form_input_div" > <input    ref={r_Lenght} onChange={e=> setLenght(e.currentTarget.value)}  id="form_input" type='text' placeholder="" />  </div>



                      <div style={{height:"20px"}} ></div>
                      <div id="inpthader1_b"  > External Examination </div>
                      <div id="line" ></div>

                      <div style={{height:"20px"}} ></div>  
                <div id="inpthader1_b"  > Fin </div>
                    <div id="inpthader"  > <input type="checkbox"   ref={r_Fin}  onChange={e=> setFin(e.currentTarget.checked)}/> Normal  </div>
                    <div id="inpthader"  > <input type="checkbox"   ref={r_Fin1} onChange={e=> setFin1(e.currentTarget.checked)} /> Frayed  </div>
                    <div id="inpthader"  > <input type="checkbox"   ref={r_Fin2} onChange={e=> setFin2(e.currentTarget.checked)} /> Haemorrhagic  </div>
                    <div id="inpthader"  > <input type="checkbox"   ref={r_Fin3} onChange={e=> setFin3(e.currentTarget.valcheckedue)} /> Eroded  </div>

                    <div style={{height:"20px"}} ></div>  
                <div id="inpthader1_b"  > Body surface  </div>
                    <div id="inpthader"  > <input type="checkbox"  ref={r_Bodys}  onChange={e=> setBodys(e.currentTarget.checked)} /> Normal  </div>
                    <div id="inpthader"  > <input type="checkbox"  ref={r_Bodys1} onChange={e=> setBodys1(e.currentTarget.checked)} /> Excess Mucus   </div>
                    <div id="inpthader"  > <input type="checkbox"  ref={r_Bodys2} onChange={e=> setBodys2(e.currentTarget.checked)} /> Irregular color  </div>
                    <div id="inpthader"  > <input type="checkbox"  ref={r_Bodys3} onChange={e=> setBodys3(e.currentTarget.checked)} /> Ulceration  </div>
                    <div id="inpthader"  > <input type="checkbox"  ref={r_Bodys4} onChange={e=> setBodys4(e.currentTarget.checked)} /> Haemorrhagic  </div>
                    <div id="inpthader"  > <input type="checkbox"  ref={r_Bodys5} onChange={e=> setBodys5(e.currentTarget.checked)} /> Necrotic  </div>
                    <div id="inpthader"  > <input type="checkbox"  ref={r_Bodys6} onChange={e=> setBodys6(e.currentTarget.checked)} /> Granuloma  </div>
                    <div id="inpthader"  > <input type="checkbox"  ref={r_Bodys7} onChange={e=> setBodys7(e.currentTarget.checked)} /> Parasites  </div>
                    
                    <div style={{height:"20px"}} ></div>  
                <div id="inpthader1_b"  > Eyes </div>
                <div id="inpthader"  > <input type="checkbox"      ref={r_Eyes1} onChange={e=> setEyes(e.currentTarget.checked)} /> Normal  </div>
                    <div id="inpthader"  > <input type="checkbox"  ref={r_Eyes2} onChange={e=> setEyes1(e.currentTarget.checked)} /> Corneal  </div>
                    <div id="inpthader"  > <input type="checkbox"  ref={r_Eyes3} onChange={e=> setEyes2(e.currentTarget.checked)} /> Opacity  </div>
                    <div id="inpthader"  > <input type="checkbox"  ref={r_Eyes4} onChange={e=> setEyes3(e.currentTarget.checked)} /> Exophthalmic  </div>
                    <div id="inpthader"  > <input type="checkbox"  ref={r_Eyes5} onChange={e=> setEyes4(e.currentTarget.checked)} /> Haemorrhagic  </div>
                    
                    <div style={{height:"20px"}} ></div>  
                <div id="inpthader1_b"  > Gills  </div>
                    <div id="inpthader"  > <input type="checkbox" ref={r_Gills1} onChange={e=> setGills(e.currentTarget.checked)} /> Normal  </div>
                    <div id="inpthader"  > <input type="checkbox" ref={r_Gills2} onChange={e=> setGills1(e.currentTarget.checked)}/> Haemorrhagic  </div>
                    <div id="inpthader"  > <input type="checkbox" ref={r_Gills3} onChange={e=> setGills2(e.currentTarget.checked)}/> Necrotic  </div>
                    <div id="inpthader"  > <input type="checkbox" ref={r_Gills4} onChange={e=> setGills3(e.currentTarget.checked)}/> Pale  </div>
                    <div id="inpthader"  > <input type="checkbox" ref={r_Gills5} onChange={e=> setGills4(e.currentTarget.checked)}/> Frayed  </div>

                    <div style={{height:"20px"}} ></div>
                    <div id="inpthader1_b"  > Internal Examination </div>
                      <div id="line" ></div>
                      <div style={{height:"20px"}} ></div>  
                      
                    <div style={{height:"20px"}} ></div>  
                      <div id="inpthader1_b"  > Body cavity  </div>
                          <div id="inpthader"  > <input type="checkbox" ref={r_Bodyc1} onChange={e=> setBodyc(e.currentTarget.checked)}  /> Normal  </div>
                          <div id="inpthader"  > <input type="checkbox" ref={r_Bodyc2} onChange={e=> setBodyc1(e.currentTarget.checked)}   /> Haemorrhagic  </div>
                          <div id="inpthader"  > <input type="checkbox" ref={r_Bodyc3} onChange={e=> setBodyc2(e.currentTarget.checked)}   /> Filled with fluid  </div>
                          <div id="inpthader"  > <input type="checkbox" ref={r_Bodyc4} onChange={e=> setBodyc3(e.currentTarget.checked)}   /> Nodules  </div>


                          <div style={{height:"20px"}} ></div>  
                          <div id="inpthader1_b"  > Stomach  </div>
                          <div id="inpthader" ><input type="checkbox"  ref={r_Stomach1} onChange={e=> setStomach(e.currentTarget.checked)}/> Empty  </div>
                          <div id="inpthader" ><input type="checkbox"  ref={r_Stomach2} onChange={e=> setStomach1(e.currentTarget.checked)}/> With food  </div>
                          <div id="inpthader" ><input type="checkbox"  ref={r_Stomach3} onChange={e=> setStomach2(e.currentTarget.checked)}/> Parasites  </div>
                          <div id="inpthader" ><input type="checkbox"  ref={r_Stomach4} onChange={e=> setStomach3(e.currentTarget.checked)}/> Haemorrhagic  </div>
                          <div id="inpthader" ><input type="checkbox"  ref={r_Stomach5} onChange={e=> setStomach4(e.currentTarget.checked)}/> Watery contents  </div>
                      
                      

                          <div style={{height:"20px"}} ></div>  
                          <div id="inpthader1_b"  > Intestines  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Intestines1} onChange={e=> setIntestines(e.currentTarget.checked)} /> Empty  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Intestines2} onChange={e=> setIntestines(e.currentTarget.checked)}/> With food  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Intestines3} onChange={e=> setIntestines(e.currentTarget.checked)}/> Parasites  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Intestines4} onChange={e=> setIntestines(e.currentTarget.checked)}/> Haemorrhagic  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Intestines5} onChange={e=> setIntestines(e.currentTarget.checked)}/> Watery contents  </div>
                          <div style={{height:"20px"}} ></div>

                          <div id="inpthader1_b"  > Spleen  </div>
                          <div id="inpthader" ><input type="checkbox"  ref={r_Spleen1} onChange={e=> setSpleen(e.currentTarget.checked)}/> Empty  </div>
                          <div id="inpthader" ><input type="checkbox"  ref={r_Spleen2} onChange={e=> setSpleen1(e.currentTarget.checked)}/> Enlarged  </div>
                          <div id="inpthader" ><input type="checkbox"  ref={r_Spleen3} onChange={e=> setSpleen2(e.currentTarget.checked)}/> Colour  </div>
                          <div style={{height:"20px"}} ></div>


                          <div id="inpthader1_b"  > Liver  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Liver1} onChange={e=> setLiver(e.currentTarget.checked)} /> Enlarged  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Liver2} onChange={e=> setLiver1(e.currentTarget.checked)}/> Granulated  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Liver3} onChange={e=> setLiver2(e.currentTarget.checked)}/> Colour  </div>


                          <div style={{height:"20px"}} ></div>
                          <div id="inpthader1_b"  > Heart  </div>
                          <div id="inpthader" ><input type="checkbox"  ref={r_Heart1} onChange={e=> setHeart(e.currentTarget.checked)} /> Enlarged  </div>
                          <div id="inpthader" ><input type="checkbox"  ref={r_Heart2} onChange={e=> setHeart1(e.currentTarget.checked)}  /> Granulated  </div>
                          <div id="inpthader" ><input type="checkbox"  ref={r_Heart3} onChange={e=> setHeart2(e.currentTarget.checked)}  /> Colour  </div>


                          <div style={{height:"20px"}} ></div>
                          <div id="inpthader1_b"  > Anterior Kidney  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Anterior1} onChange={e=> setAnterior(e.currentTarget.checked)}/> Granulated  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Anterior2} onChange={e=> setAnterior1(e.currentTarget.checked)}/> Enlarged  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Anterior3} onChange={e=> setAnterior2(e.currentTarget.checked)}/> Haemorrhagic  </div>
                          

                          <div style={{height:"20px"}} ></div>
                          <div id="inpthader1_b"  > Posterior kidney  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Posterior1} onChange={e=> setPosterior(e.currentTarget.checked)} /> Granulated  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Posterior2} onChange={e=> setPosterior1(e.currentTarget.checked)} /> Enlarged  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Posterior3} onChange={e=> setPosterior2(e.currentTarget.checked)} /> Haemorrhagic  </div>


                          <div style={{height:"20px"}} ></div>
                          <div id="inpthader1_b"  >  Gall bladder/Bile  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Gall1} onChange={e=> setGall(e.currentTarget.checked)} /> Enlarged  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Gall2} onChange={e=> setGall1(e.currentTarget.checked)} /> Colour  </div>


                          <div style={{height:"20px"}} ></div>
                          <div id="inpthader1_b"  > Heart  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Heartx} onChange={e=> setHeartx(e.currentTarget.checked)} /> Normal  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Heartx1} onChange={e=> setHeartx1(e.currentTarget.checked)}/> Haemorrhagic  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Heartx2} onChange={e=> setHeartx2(e.currentTarget.checked)}/> Nodules/cysts  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Heartx3} onChange={e=> setHeartx3(e.currentTarget.checked)}/> Necrotic  </div>
                          <div id="inpthader" ><input type="checkbox" ref={r_Heartx4} onChange={e=> setHeartx4(e.currentTarget.checked)}/> Parasites  </div>
                          <div style={{height:"20px"}} ></div>

                          <div id="inpthader" > Size of pond or cage  </div>
                      <div id="form_input_div" > <input    ref={r_Sopc} onChange={e=> setSopc(e.currentTarget.value)} id="form_input" type='number' min="0" placeholder="" />  </div>
                      <div id="inpthader" > Water Source  </div>
                      <div id="form_input_div" > <input      ref={r_Wc} onChange={e=> setWc(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
                      
                      <div id="inpthader1_b"  > Behaviour change in fish  </div>
                      <div id="inpthader" ><input type="checkbox"   ref={r_Bcf}  onChange={e=> setBcf(e.currentTarget.checked)}/> Signs of weakness  </div>
                      <div id="inpthader" ><input type="checkbox"   ref={r_Bcf1} onChange={e=> setBcf1(e.currentTarget.checked)}/> Loss appetite  </div>
                      <div id="inpthader" ><input type="checkbox"   ref={r_Bcf2} onChange={e=> setBcf2(e.currentTarget.checked)}/> Fish gasping for air  </div>
                      <div id="inpthader" ><input type="checkbox"   ref={r_Bcf3} onChange={e=> setBcf3(e.currentTarget.checked)}/> Change in skin of fish  </div>

                          
                    <div style={{height:"20px"}} ></div>
                    <div id="inpthader1_b"  >  Sample Collection </div>
                      <div id="line" ></div>
                      <div style={{height:"20px"}} ></div>  
                      
                      <div id="inpthader" > Number of samples collected </div>
                      <div id="form_input_div" > <input    ref={r_Nosc} onChange={e=> setNosc(e.currentTarget.value)} id="form_input" type='number' min="0" placeholder="" />  </div>
                      <div id="inpthader" >Number of facilities  collected from </div>
                      <div id="form_input_div" > <input  ref={r_Nofc} onChange={e=> setNofc(e.currentTarget.value)}  id="form_input" type='number' min="0" placeholder="" />  </div>
                      <div id="inpthader" >Tentative Diagnosis </div>
                      <div id="form_input_div" > <input   ref={r_Td} onChange={e=> setTd(e.currentTarget.value)}  id="form_input" type='text' placeholder="" />  </div>
        
                 </div>
                                
                                
              </div>
        
            </div>
        
        
            <div id="p_save"  >
            <div id="save" onClick={e=> ifnot()  /*setscr(2)*/} >Send</div>
            </div>
        
    <div style={{height:"30px"}} ></div>
</div>


{/*---------------------------------------------------------------------------------------------*/}



  </div>

  )
}

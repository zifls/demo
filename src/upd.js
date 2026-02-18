import React, {useState,useRef,useEffect} from 'react'



import security from './assets/security.svg';
import roz from './assets/roz.png';
import fish from './assets/fish.png';
import zifllogo from './assets/zifllogo.svg';
import activity from './assets/activity.svg';
import slide_in from './assets/slide_in.svg';
import frame_survey from './assets/frame_survey.svg';
import aquaculture from './assets/aquaculture.svg';
import record_landings from './assets/record_landings.svg';
import fishing from './assets/fishing.svg';
import feed from './assets/feed.svg';
import report from './assets/report.svg';
import poultry from './assets/poultry.svg';
import Hatchery from './assets/hatchery.svg';
import grain from './assets/grain.svg';
import health from './assets/health.svg';
import key from './assets/key.svg';
import hook from './assets/hook.svg';
import survey from './assets/survey.svg';
import statistics from './assets/statistics.svg';
import logo from './logo.svg';
import livestock from './assets/livestock.svg';
import breeding from './assets/breeding.svg';
import stocking from './assets/stocking.svg';
import milk2 from './assets/milk2.svg';
import milk from './assets/milk.svg';
import skins from './assets/skins.svg';
import forage from './assets/forage.svg';
import hot_seed from './assets/hot_seed.svg';
import pasture from './assets/pasture.svg';
import climate from './assets/climatechange.svg';
import research from './assets/research.svg';
import artificial from './assets/artificial.svg';
import livestock_s from './assets/livestock_s.svg';
import abbatoir from './assets/abbatoir.svg';
import co_partner from './assets/co_partner.svg';
import capital from './assets/capital.svg';
import staff from './assets/staff.svg';
import community from './assets/community.svg';
import transport from './assets/transport.svg';
import analytics from './assets/analytics.svg';
import useric from './assets/user.svg';
import notification from './assets/notification.svg';
import support from './assets/support.svg';
import resource from './assets/resource.svg';
import notepad from './assets/notepad.svg';
import settings from './assets/settings.svg';
import reporting from './assets/reporting.svg';
import logout from './assets/logout.svg';
import arrow from './assets/arrow.svg';
import user2 from './assets/user2.svg';
import arrowb from './assets/arrowb.svg';
import userb from './assets/userb.svg';
import help from './assets/help.svg';
import user_ from './assets/userx.svg';
import health2 from './assets/health2.svg';
import market from './assets/market.svg';
import human from './assets/human.svg';
import asset from './assets/asset.svg';
import grain2 from './assets/grain2.svg';
import project from './assets/project.svg';
import compress from './assets/compress.svg';
import barrier from './assets/barrier.svg';
import check from './assets/check.svg';
import outlet from './assets/outlet.svg';
import fruits from './assets/fruits.svg';
import fish_dev from './assets/fish_dev.svg';
import fish_food from './assets/fish_food.svg';
import vaccine from './assets/vaccine.svg';
import drug from './assets/drug.svg';
import invoice from './assets/invoice.svg';
import recycle from './assets/recycle_bin.svg';
import health3 from './assets/healthX.svg';
import grass from './assets/grass.svg';
import products from './assets/products.svg';
import idea from './assets/idea.svg';
import Infrastructure from './assets/Infrastructure.svg';
import goat1 from './assets/goat2.svg';
import sea from './assets/sea.svg';
import Notify from './assets/alert.svg';
import upload from './assets/upload.svg';
import Modledata  from './modledata.js';
import Upd  from './upd.js';


//module_mirror


//import Animalhealth from './module_mirror/animalhealth.js';
import Vaccineproduction from './module_mirror/vaccineproduction.js';
//import Livestockpopulation from './module_mirror/livestockutrition.js';
//import Productstb  from './module_mirror/Productstb.js';
//import Transport  from './module_mirror/transport.js';
//import Staffing  from './module_mirror/staffing2.js';
//import Stockingandrestocking  from './module_mirror/stockingandrestocking.js';
//import Climatechange  from './module_mirror/climatechange.js';
//import Researchconducted  from './module_mirror/researchconducted.js';
//import Capitalprojects  from './module_mirror/capitalprojects.js';
//import Aquaculture  from './module_mirror/aquaculturedata.js';
//import Vaccineproduction_m  from './module_mirror/vaccineproduction.js';
//import Extensionandadvisory  from './module_mirror/extensionandadvisory.js';
//import Livestockutrition  from './module_mirror/livestockutrition.js';
//import Infrastructure2  from './module_mirror/infrastructure.js';
//import Kapentacatch  from './module_mirror/kapentacatch.js';
//import Retailmarketdata  from './module_mirror/retailmarketdata.js';
//import Humannutrition  from './module_mirror/humannutrition.js';
//import Milkproduction  from './module_mirror/milkproduction.js';
//import Hatcheryinfo  from './module_mirror/hatcheryinfo.js';
//import Capturefisheries  from './module_mirror/capturefisheries.js';
//import FeedProductionReport  from './module_mirror/feedproductionreport.js';




import loading from './assets/loading.svg';
import add_icon from './assets/add_icon.svg';
import search from './assets/search.svg';
import edit from './assets/edit.svg';
import menuv from './assets/menu-vertical.svg';
import block from './assets/block.svg';
import remove from './assets/remove.svg';
import backbt from './assets/back-button.svg';
import Newuser  from './adduser.js';
import Edituser  from './edituser.js';
import axios from 'axios';


export default function Ups(p) {

const [modst, setmodst] = useState(0)
const [mhd, setmhd] = useState("")
const [cr_, scr_] = useState(0)
const [i, setTset] = useState([])
const [_module, set_module] = useState("")
const [myuploads, setmyuploads] = useState([])
const [spread, setspread] = useState({})



function ucit_w() {
  const u_obl = p.uMap 
  u_obl.wardapproival = "approved"
  u_obl.constapproival = p.uMap.Cons
  u_obl.w = ""
  u_obl.editable = "n"
  u_obl.W_Admin = p.uMap.email
  return(u_obl)
}

const cpost = {
  Provienceapproval:p.uMap.Provienceapproval,
  distapproval:p.uMap.distapproval,
  constapproival:p.uMap.Cons,
  wardapproival:p.uMap.wardapproival,
  p_Admin:p.uMap.p_Admin,
  D_Admin:p.uMap.D_Admin,
  C_Admin:p.uMap.C_Admin,
  W_Admin:p.uMap.email, 
  email: p.my_e,
  id:p.uMap.id
}

function reme(i) { if(modst===i){setmodst(0)}else{setmodst(i)} }
function mod(i) {if(modst===i){return({display:'block'})}else{return({display:'none'})}}
function _flashload(i) { if(p.up_scr === i){ return({display:"block"}) }else{ return({display:"none"})} }
function form(i){ if(p.m_scr===i){return({display:"block"})}else{return({display:"none"})} }



 function getuploads(i) {
  axios.post("http://127.0.0.1:4000/"+i+"/find",{email:p.my_e})
  .then(function (res){ setmyuploads(res.data) })
  .catch(function (error) {  });
 }

function Approv(i,x) { p.setpopi(4);axios.post("http://127.0.0.1:4000/"+i+"/find")
  .then(function (res){ p.g_multiplex(p.c_temp);p.setsub_scr(35);p.setpopi(0) }).catch(function (error) {  });} 


function trc(i) {if(JSON.stringify(i)==="[]"){return("0")}else{return(i)} }
function _Ts(i) { if(i!=""){ return({display:"block"}) }else{ return({display:"none"})} }
function _Tsc(i,c) { if(i===c){ return({display:"block"}) }else{ return({display:"none"})} }


function scr(i){ if( p.up_scr===i ){return({display:"block"})}else{return({display:"none"})} }
function form(i){ if( p.w===i ){return({display:"block"})}else{return({display:"none"})} }
function Viewploads(i){ if( p.w===i ){return({display:"block"})}else{return({display:"none"})} }

function run_view(x) {
  if(spread.node === x ){return({display:'block'})}else{return({display:'none'})}
}

function Modulereport(i,x,s,j) {
  return(
   <tr id="hover_c" onClick={e=> {getuploads(s);p.setup_scr(2)}}>
     <td id="t1">{i}</td>
     <td id="t3"> {trc(x)}</td>
     <td id="t1"><div id="row_div" >
     <div id="table_icon" style={mod(1)} ><img id="img" alt="img" src={edit} /></div>
     <div id="table_icon" style={mod(2)}  ><img id="img" alt="img" src={block} /></div>
     <div id="table_icon" style={mod(3)}  ><img id="img" alt="img" src={remove} /></div>
      <div id="table_icon"  ><img id="img" alt="img" src={menuv} />
    
    <div id="set_menu_min" style={{display:"none"}} >
    <div style={{height:"5px"}} ></div>
    <div id="si_mini" ><div id="set_icon_mini" ><img id="img" alt="img" src={edit} /></div><div id="mini_set_name"  >Edit User</div></div>
    <div id="si_mini" ><div id="set_icon_mini" ><img id="img" alt="img" src={block} /></div><div id="mini_set_name"  >Suspend User</div></div>
    <div id="si_mini" ><div id="set_icon_mini" ><img id="img" alt="img" src={remove} /></div><div id="mini_set_name"  >Delete User</div></div>
    </div>
     </div></div>
     </td>
   </tr>
   )
}




  return (
    <div>

        {/*---------------------------My Uploads 1------------------------------------*/}

  <div style={scr(1)} >
    
    <div id="set12" >
    
     <div id="set_head_base_line" ></div>
    
            <div id="Overcover_centralizer2" style={_flashload(1)} >
              <div id="processing" >
                <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
                </div>
                </div>
                </div>
    
     <div id="risk_table_fix" > 
       <table id="table" >
       <tr>
         <th id="th1"><span id="th_space" > </span> Module</th>
         <th id="th3"><span id="th_space" >|</span> Reports</th>
         <th id="th1"><span id="th_space" >|</span> </th>
       </tr>
       </table>
     </div>
    
        <div id="risk_table_fix3a" >
       <table id="table" >
        {Modulereport("Vaccine production",p.Vaccin,"vacineproduction",101)}
        {Modulereport("Livestock Population",p.Livest,"livestockpopulation",104)}
        {Modulereport("Stocking and restocking",p.Stocki,"stockingandrestocking",105)}
        {Modulereport("Milk production",p.Milkpr,"milkproduction",106)}
        {Modulereport("Livestock Nutrition",p.Livesx,"livestocknutrition",107)}
        {Modulereport("Products and by- products",p.Produc,"probypro",108)}
        {Modulereport("Climate change",p.Climat,"climatechange",109)}
        {Modulereport("Research",p.Resear,"researchconducted",110)}
        {Modulereport("Infrastructure",p.Infras,"infrastructure",111)}
        {Modulereport("Extension and advisory services",p.Extens,"extensionandadvisory",112)}
        {Modulereport("Aquaculture",p.Aquacu,"aquaculturedata",113)}
        {Modulereport("Hatchery information",p.Hatche,"hatcheryinfo",114)}
        {Modulereport("Capture fisheries",p.Captur,"capturefishr",115)}
        {Modulereport("Kapenta catch returns",p.Kapent,"kapentacatch",116)}
        {Modulereport("Retail market data",p.Retail,"retailmarketdata",116)}
        {Modulereport("Human Nutrition",p.HumanN,"humannutrition",117)}
        {Modulereport("Staffing",p.Staffi,"staffing",118)}
        {Modulereport("Transport",p.Transp,"transport",119)}
        {Modulereport("Capital projects",p.Capita,"capitalprojects",120)}
        {Modulereport("stock feed production reporting",p.stockf,"feedproductionreport",121)}
    
       </table>
       </div>
     
    </div>

    </div>
    

{/*--------------------------- Item List ------------------------------------*/}

<div  style={scr(2)} >

<div><div id="unicon" onClick={e=> p.setup_scr(1)} ><img id="img" alt="img" src={backbt} /></div></div>
 <div id="risk_table_fix4X" >
   <table id="table" >
   <tr>
     <th id="th1"><span id="th_space" ></span> Data collector Ward </th>
     <th id="th3"><span id="th_space" >|</span> Date</th>
     <th id="th4"><span id="th_space" >|</span>  </th>
     <th id="th5"><span id="th_space" >|</span> User Status</th>
     <th id="th1"><span id="th_space" >|</span> </th>
   </tr>
   </table>
 </div>

<div >
   <table id="table" >
 {myuploads.map(i=> 
   <tr id="hover_c" onClick={e=> {setspread(i);p.setup_scr(3)} }>
     <td id="t1">{i.email}</td>
     <td id="t3">{i.fullDate}</td>
     <td id="t4">{}</td>
     <td id="t5">{i.createdAt}</td>
     <td id="t1">{}</td>
   </tr>
)}
   </table>
</div>

</div>

{/*--------------------------- Item List End ------------------------------------*/}


    <div style={scr(3)} >
  
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>


<div id="wgl" ><div id="set_icon" onClick={e=> p.setup_scr(1)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

{/*----------------------------------- Vaccineproduction ---------------------------------------------*/}


    <div style={run_view("vacineproduction")} >
      <Vaccineproduction spread={spread} setpopi={p.setpopi} setup_scr={p.setup_scr} />
    </div>


{/*----------------------------------  livestockpopulation  ----------------------------------------------*/}


    <div style={run_view("livestockpopulation")} >


          <div id="Overcover_centralizer2" style={_flashload(102)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>

<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >

          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span>  </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
          
          <div id="tog" style={_Ts(i.Province)} > <span id="spb" >Province:</span>{i.Province} </div>
          <div id="tog" style={_Ts(i.District)} > <span id="spb" >District:</span>{i.District} </div>
          <div id="tog"  > <span id="spb" >Constituency:</span>{i.Cons} </div>
          <div id="tog" style={_Ts(i.w)} > <span id="spb" >Ward:</span>{i.w} </div>
          <div style={{height:"20px"}} ></div>
        
          <div id="tog" style={_Ts(i.frp)} > <span id="spb" >From:</span>{i.frp} </div>
          <div id="tog" style={_Ts(i.trp)} > <span id="spb" >to:</span>{i.trp} </div>
          <div id="tog" style={_Ts(i.roduction)} > <span id="spb" >Production Type:</span>{i.roduction} </div>
              <div style={{height:"20px"}} ></div>

        <div id="inpthader1_b"  > Dairy </div>
              <div style={{height:"20px"}} ></div>
          <div id="tog" style={_Ts(i.Bulls)} > <span id="spb" >Bulls:</span> <input placeholder={i.Bulls} />  </div>
          <div id="tog" style={_Ts(i.Milking)} > <span id="spb" >Milking cows:</span> <input placeholder={i.Milking} />  </div>
          <div id="tog" style={_Ts(i.Steers)} > <span id="spb" >Steers:</span> <input placeholder={i.Steers} />  </div>
          <div id="tog" style={_Ts(i.Heifers)} > <span id="spb" >Heifers:</span> <input placeholder={i.Heifers} />  </div>
          <div id="tog" style={_Ts(i.Malecalves)} > <span id="spb" >Male calves:</span> <input placeholder={i.Malecalves} />  </div>
          <div id="tog" style={_Ts(i.Femalecalves)} > <span id="spb" >Female calves:</span> <input placeholder={i.Femalecalves} />  </div>
          <div id="tog" style={_Ts(i.motality)} > <span id="spb" >Mortality:</span> <input placeholder={i.motality} />  </div>


        <div id="inpthader1_b"  > Beef </div>
              <div style={{height:"20px"}} ></div>
          <div id="tog" style={_Ts(i.Bullsx)} > <span id="spb" >Bulls:</span> <input placeholder={i.Bullsx} />  </div>
          <div id="tog" style={_Ts(i.Oxen)} > <span id="spb" >Oxen:</span> <input placeholder={i.Oxen} />  </div>
          <div id="tog" style={_Ts(i.Cows)} > <span id="spb" >Cows:</span> <input placeholder={i.Cows} />  </div>
          <div id="tog" style={_Ts(i.Steersx)} > <span id="spb" >Steers:</span> <input placeholder={i.Steersx} />  </div>
          <div id="tog" style={_Ts(i.Heifersx)} > <span id="spb" >Heifers:</span> <input placeholder={i.Heifersx} />  </div>
          <div id="tog" style={_Ts(i.Malecalvesx)} > <span id="spb" >Male calves:</span> <input placeholder={i.Malecalvesx} />  </div>
          <div id="tog" style={_Ts(i.Femalecalvesx)} > <span id="spb" >Female calves:</span> <input placeholder={i.Femalecalvesx} />  </div>
          <div id="tog" style={_Ts(i.motalityx)} > <span id="spb" >Mortality:</span> <input placeholder={i.motalityx} />  </div>

          
        <div id="inpthader1_b"  > Goats </div>
              <div style={{height:"20px"}} ></div>

           

          <div id="tog" style={_Ts(i.goatgender1)} > <span id="spb" >Goats sex:</span> <input placeholder={i.goatgender1} />  </div>
          <div id="tog" style={_Ts(i.goatbreed1)} > <span id="spb" >breed:</span> <input placeholder={i.goatbreed1} />  </div>
          <div id="tog" style={_Ts(i.goatmota1)} > <span id="spb" >Mortality:</span> <input placeholder={i.goatmota1} />  </div>
          <div id="tog" style={_Ts(i.goat1)} > <span id="spb" >Number:</span> <input placeholder={i.goat1} />  </div>


          <div id="tog" style={_Ts(i.goatgender2)} > <span id="spb" >Goats sex:</span> <input placeholder={i.goatgender2} />  </div>
          <div id="tog" style={_Ts(i.goatbreed2)} > <span id="spb" >breed:</span> <input placeholder={i.goatbreed2} />  </div>
          <div id="tog" style={_Ts(i.goatmota2)} > <span id="spb" >Mortality:</span> <input placeholder={i.goatmota2 } />  </div>
          <div id="tog" style={_Ts(i.goat2)} > <span id="spb" >Number:</span> <input placeholder={i.goat2} />  </div>

 
          <div id="tog" style={_Ts(i.goatgender3)} > <span id="spb" >Goats sex:</span> <input placeholder={i.goatgender3} />  </div>
          <div id="tog" style={_Ts(i.goatbreed3)} > <span id="spb" >breed:</span> <input placeholder={i.goatbreed3} />  </div>
          <div id="tog" style={_Ts(i.goatmota3)} > <span id="spb" >Mortality:</span> <input placeholder={i.goatmota3 } />  </div>
          <div id="tog" style={_Ts(i.goat3)} > <span id="spb" >Number:</span> <input placeholder={i.goat3} />  </div>


          <div id="tog" style={_Ts(i.goatgender4)} > <span id="spb" >Goats sex:</span> <input placeholder={i.goatgender4} />  </div>
          <div id="tog" style={_Ts(i.goatbreed4)} > <span id="spb" >breed:</span> <input placeholder={i.goatbreed4} />  </div>
          <div id="tog" style={_Ts(i.goatmota4)} > <span id="spb" >Mortality:</span> <input placeholder={i.goatmota4} />  </div>
          <div id="tog" style={_Ts(i.goat4)} > <span id="spb" >Number:</span> <input placeholder={i.goat4} />  </div>


          <div id="tog" style={_Ts(i.goatgender5)} > <span id="spb" >Goats sex:</span> <input placeholder={i.goatgender5} />  </div>
          <div id="tog" style={_Ts(i.goatbreed5)} > <span id="spb" >breed:</span> <input placeholder={i.goatbreed5} />  </div>
          <div id="tog" style={_Ts(i.goatmota5)} > <span id="spb" >Mortality:</span> <input placeholder={i.goatmota5} />  </div>
          <div id="tog" style={_Ts(i.goat5)} > <span id="spb" >Number:</span> <input placeholder={i.goat5} />  </div>


          <div id="tog" style={_Ts(i.goatgender6)} > <span id="spb" >Goats sex:</span> <input placeholder={i.goatgender6} />  </div>
          <div id="tog" style={_Ts(i.goatbreed6)} > <span id="spb" >breed:</span> <input placeholder={i.goatbreed6} />  </div>
          <div id="tog" style={_Ts(i.goatmota6)} > <span id="spb" >Mortality:</span> <input placeholder={i.goatmota6} />  </div>
          <div id="tog" style={_Ts(i.goat6)} > <span id="spb" >Number:</span> <input placeholder={i.goat6} />  </div>


          <div id="tog" style={_Ts(i.goatgender7)} > <span id="spb" >Goats sex:</span> <input placeholder={i.goatgender7} />  </div>
          <div id="tog" style={_Ts(i.goatbreed7)} > <span id="spb" >breed:</span> <input placeholder={i.goatbreed7} />  </div>
          <div id="tog" style={_Ts(i.goatmota7)} > <span id="spb" >Mortality:</span> <input placeholder={i.goatmota7} />  </div>
          <div id="tog" style={_Ts(i.goat7)} > <span id="spb" >Number:</span> <input placeholder={i.goat7} />  </div>


          <div id="tog" style={_Ts(i.goatgender8)} > <span id="spb" >Goats sex:</span> <input placeholder={i.goatgender8} />  </div>
          <div id="tog" style={_Ts(i.goatbreed8)} > <span id="spb" >breed:</span> <input placeholder={i.goatbreed8} />  </div>
          <div id="tog" style={_Ts(i.goatmota8)} > <span id="spb" >Mortality:</span> <input placeholder={i.goatmota8} />  </div>
          <div id="tog" style={_Ts(i.goat8)} > <span id="spb" >Number:</span> <input placeholder={i.goat8} />  </div>


          <div id="tog" style={_Ts(i.goatgender9)} > <span id="spb" >Goats sex:</span> <input placeholder={i.goatgender9} />  </div>
          <div id="tog" style={_Ts(i.goatbreed9)} > <span id="spb" >breed:</span> <input placeholder={i.goatbreed9} />  </div>
          <div id="tog" style={_Ts(i.goatmota9)} > <span id="spb" >Mortality:</span> <input placeholder={i.goatmota9} />  </div>
          <div id="tog" style={_Ts(i.goat9)} > <span id="spb" >Number:</span> <input placeholder={i.goat9} />  </div>


          <div id="tog" style={_Ts(i.goatgender10)} > <span id="spb" >Goats sex:</span> <input placeholder={i.goatgender10} />  </div>
          <div id="tog" style={_Ts(i.goatbreed10)} > <span id="spb" >breed:</span> <input placeholder={i.goatbreed10} />  </div>
          <div id="tog" style={_Ts(i.goatmota110)} > <span id="spb" >Mortality:</span> <input placeholder={i.goatmota110} />  </div>
          <div id="tog" style={_Ts(i.goat10)} > <span id="spb" >Number:</span> <input placeholder={i.goat10} />  </div>


          <div id="tog" style={_Ts(i.goatgender11)} > <span id="spb" >Goats sex:</span> <input placeholder={i.goatgender11} />  </div>
          <div id="tog" style={_Ts(i.goatbreed11)} > <span id="spb" >breed:</span> <input placeholder={i.goatbreed11} />  </div>
          <div id="tog" style={_Ts(i.goatmota11)} > <span id="spb" >Mortality:</span> <input placeholder={i.goatmota11} />  </div>
          <div id="tog" style={_Ts(i.goat11)} > <span id="spb" >Number:</span> <input placeholder={i.goat11} />  </div>

          
          <div id="tog" style={_Ts(i.goatgender12)} > <span id="spb" >Goats sex:</span> <input placeholder={i.goatgender12} />  </div>
          <div id="tog" style={_Ts(i.goatbreed12)} > <span id="spb" >breed:</span> <input placeholder={i.goatbreed12} />  </div>
          <div id="tog" style={_Ts(i.goatmota12)} > <span id="spb" >Mortality:</span> <input placeholder={i.goatmota12} />  </div>
          <div id="tog" style={_Ts(i.goat12)} > <span id="spb" >Number:</span> <input placeholder={i.goat12} />  </div>




          
        <div id="inpthader1_b"  > Pig </div>


            <div id="tog" style={_Ts(i.pigtgender1)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender1} /> </div>
            <div id="tog" style={_Ts(i.pigtbreed1)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed1} /> </div>
            <div id="tog" style={_Ts(i.pigmota1)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota1} /> </div>
            <div id="tog" style={_Ts(i.pig1)} > <span id="spb" >Number:</span> <input placeholder={i.pigt1} /> </div>


            <div id="tog" style={_Ts(i.pigtgender2)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender2} /> </div>
            <div id="tog" style={_Ts(i.pigtbreed2)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed2} /> </div>
            <div id="tog" style={_Ts(i.pigmota2)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota2} /> </div>
            <div id="tog" style={_Ts(i.pig2)} > <span id="spb" >Number:</span> <input placeholder={i.pigt2} /> </div>



            <div id="tog" style={_Ts(i.pigtgender2)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender3} /> </div>
            <div id="tog" style={_Ts(i.pigtbreed2)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed3} /> </div>
            <div id="tog" style={_Ts(i.pigmota3)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota3} /> </div>
            <div id="tog" style={_Ts(i.pig2)} > <span id="spb" >Number:</span> <input placeholder={i.pigt2} /> </div>



            <div id="tog" style={_Ts(i.pigtgender3)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender3} /> </div>
            <div id="tog" style={_Ts(i.pigtbreed3)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed3} /> </div>
            <div id="tog" style={_Ts(i.pigmota4)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota4} /> </div>
            <div id="tog" style={_Ts(i.pig3)} > <span id="spb" >Number:</span> <input placeholder={i.pigt3} /> </div>


            <div id="tog" style={_Ts(i.pigtgender4)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender5} /> </div>
            <div id="tog" style={_Ts(i.pigtbreed4)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed5} /> </div>
            <div id="tog" style={_Ts(i.pigmota5)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota5} /> </div>
            <div id="tog" style={_Ts(i.pigtgender4)} > <span id="spb" >Number:</span> <input placeholder={i.pigt4} /> </div>


            <div id="tog" style={_Ts(i.pigtgender5)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender6} /> </div>
            <div id="tog" style={_Ts(i.pigtbreed5)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed6} /> </div>
            <div id="tog" style={_Ts(i.pigmota6)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota6} /> </div>
            <div id="tog" style={_Ts(i.pigtgender5)} > <span id="spb" >Number:</span> <input placeholder={i.pigt5} /> </div>


           <div id="tog" style={_Ts(i.pigtgender6)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender7} /> </div>
           <div id="tog" style={_Ts(i.pigtbreed6)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed7} /> </div>
           <div id="tog" style={_Ts(i.pigmota7)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota7} /> </div>
           <div id="tog" style={_Ts(i.pigtgender6)} > <span id="spb" >Number:</span> <input placeholder={i.pigt6} /> </div>


            <div id="tog" style={_Ts(i.pigtgender7)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender8} /> </div>
            <div id="tog" style={_Ts(i.pigtbreed7)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed8} /> </div>
            <div id="tog" style={_Ts(i.pigmota8)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota8} /> </div>
            <div id="tog" style={_Ts(i.pigtgender7)} > <span id="spb" >Number:</span> <input placeholder={i.pigt7} /> </div>


            <div id="tog" style={_Ts(i.pigtgender8)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender9} /> </div>
            <div id="tog" style={_Ts(i.pigtbreed8)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed9} /> </div>
            <div id="tog" style={_Ts(i.pigmota9)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota9} /> </div>
            <div id="tog" style={_Ts(i.pigtgender8)} > <span id="spb" >Number:</span> <input placeholder={i.pigt8} /> </div>


            <div id="tog" style={_Ts(i.pigtgender8)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender10} /> </div>
            <div id="tog" style={_Ts(i.pigtbreed8)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed10} /> </div>
            <div id="tog" style={_Ts(i.pigmota10)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota10} /> </div>
            <div id="tog" style={_Ts(i.pigtgender8)} > <span id="spb" >Number:</span> <input placeholder={i.pigt8} /> </div>


            <div id="tog" style={_Ts(i.pigtgender9)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender11} /> </div>
            <div id="tog" style={_Ts(i.pigtbreed9)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed11} /> </div>
            <div id="tog" style={_Ts(i.pigmota11)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota11} /> </div>
            <div id="tog" style={_Ts(i.pigtgender9)} > <span id="spb" >Number:</span> <input placeholder={i.pigt9} /> </div>

            <div id="tog" style={_Ts(i.pigtgender10)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender12} /> </div>
            <div id="tog" style={_Ts(i.pigtbreed10)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed12} /> </div>
            <div id="tog" style={_Ts(i.pigmota12)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota12} /> </div>
            <div id="tog" style={_Ts(i.pigtgender10)} > <span id="spb" >Number:</span> <input placeholder={i.pigt10} /> </div>


            <div id="tog" style={_Ts(i.pigtgender11)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender13} /> </div>
            <div id="tog" style={_Ts(i.pigtbreed11)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed13} /> </div>
            <div id="tog" style={_Ts(i.pigmota13)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota13} /> </div>
            <div id="tog" style={_Ts(i.pigtgender11)} > <span id="spb" >Number:</span> <input placeholder={i.pigt11} /> </div>


            <div id="tog" style={_Ts(i.pigtgender12)} > <span id="spb" >sex:</span> <input placeholder={i.pigtgender14} /> </div>
            <div id="tog" style={_Ts(i.pigtbreed12)} > <span id="spb" >breed:</span> <input placeholder={i.pigtbreed14} /> </div>
            <div id="tog" style={_Ts(i.pigtgender12)} > <span id="spb" >Mortality:</span> <input placeholder={i.pigmota14} /> </div>
            <div id="tog" style={_Ts(i.pigtgender12)} > <span id="spb" >Number:</span> <input placeholder={i.pigt12} /> </div>


              <div style={{height:"20px"}} ></div>

          

        <div id="inpthader1_b"  > Poultry </div>
              <div style={{height:"20px"}} ></div>
          <div id="tog" style={_Ts(i.broilers)} > <span id="spb" >Broilers:</span> <input placeholder={i.broilers} /> </div>
          <div id="tog" style={_Ts(i.villchik)} > <span id="spb" >Village chickens:</span> <input placeholder={i.villchik} /> </div>
          <div id="tog" style={_Ts(i.lay)} > <span id="spb" >Layears:</span> <input placeholder={i.lay} /> </div>
          <div id="tog" style={_Ts(i.guinef)} > <span id="spb" >Guinea fowls:</span> <input placeholder={i.guinef} /> </div>
          <div id="tog" style={_Ts(i.turk)} > <span id="spb" >Turkey:</span> <input placeholder={i.turk} /> </div>
          <div id="tog" style={_Ts(i.gees)} > <span id="spb" >Geese:</span> <input placeholder={i.gees} /> </div>
          <div id="tog" style={_Ts(i.duck)} > <span id="spb" >Ducks:</span> <input placeholder={i.duck} /> </div>
          <div id="tog" style={_Ts(i.quauils)} > <span id="spb" >Quails:</span> <input placeholder={i.quauils} /> </div>
          <div id="tog" style={_Ts(i.birdmata)} > <span id="spb" >Mortality:</span> <input placeholder={i.birdmata} /> </div>


         </div>
                        
                        
      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}



    </div>
{/*----------------------------------- stockingandrestocking ---------------------------------------------*/}


    <div style={run_view("stockingandrestocking") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span> <input placeholder={i.Province} /> </div>
                        <div id="tog" > <span id="spb" >District:</span> <input placeholder={i.District} /> </div>
                        <div id="tog" > <span id="spb" >Constituency:</span> <input placeholder={i.Cons} /> </div>
                        <div id="tog" > <span id="spb" >Ward:</span> <input placeholder={i.w} /> </div>
                        
                        <div style={{height:"20px"}} ></div>
              <div id="tog" > <span id="spb" >Name of Livestock Assistant/Veterinary Assistant</span> <input placeholder={i.nola} /> </div>
              <div id="tog" > <span id="spb" >Gender:</span> <input placeholder={i.gender} /> </div>    
              <div id="tog" > <span id="spb" >ID (NRC):</span>  <input placeholder={i.idnrc} /> </div>
              <div id="tog" > <span id="spb" >Contact Number:</span>  <input placeholder={i.contact} /> </div>
              <div id="tog" > <span id="spb" >Management diseases:</span> <input placeholder={i.grc} /> </div>


<div style={{height:"20px"}} ></div>
              <div id="tog" > <span id="spb" >Project/Institution facilitating:</span>  <input placeholder={i.pif} /> </div>
        <div id="inpthader1_b"  > Livestock placed </div>
              <div style={{height:"20px"}} ></div>
              <div id="tog" > <span id="spb" >Livestock placed:</span>  <input placeholder={i.diarycat} /> </div>
              <div id="tog" > <span id="spb" >Number:</span>  <input placeholder={i.num} /> </div>
<div style={{height:"20px"}} ></div>

        <div id="inpthader1_b"  > Beneficiary category </div>
              <div style={{height:"20px"}} ></div>
              <div id="tog" > <span id="spb" >Male adults:</span>  <input placeholder={i.malead} /> </div>
              <div id="tog" > <span id="spb" >Female adults :</span>  <input placeholder={i.fad} /> </div>
              <div id="tog" > <span id="spb" >Female youths :</span>  <input placeholder={i.fyou} /> </div>
              <div id="tog" > <span id="spb" >Persons with disability :</span>  <input placeholder={i.personwd} /> </div>
              <div id="tog" > <span id="spb" >Comment :</span>  <input placeholder={i.comments} /> </div>
<div style={{height:"20px"}} ></div>


         </div>
                        
          <div id="p_save" onClick={e=> Approv("stockingandrestocking",p)} >
        <div id="save" >Save</div></div>
                        
                        
      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>

{/*----------------------------------- livestockutrition ---------------------------------------------*/}


    <div style={run_view("livestockutrition") } >
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>
                        
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Livestock Nutrition </div>
              
              <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b" style={_Tsc(i.dp,"dp1" )} > Pasture Demonstration Plots </div>
        <div id="inpthader1_b" style={_Tsc(i.dp,"dp2" )} > Pasture Demonstration Plots </div>
        <div id="inpthader1_b" style={_Tsc(i.dp,"dp3" )} > Forage Seed Production </div>
        <div style={{height:"20px"}} ></div>
        
              <div style={{height:"20px"}} ></div>
              <div id="tog" style={_Ts(i.reps1)} > <span id="spb" >Name of project/institution distributing  forage seed:</span>< input placeholder={i.seed} /> </div>
              <div id="tog" style={_Ts(i.reps1)} > <span id="spb" >Name of rangeland:</span>< input placeholder={i.indes} /> </div>
              <div id="tog" style={_Ts(i.reps1)} > <span id="spb" >Intended Destination:</span>< input placeholder={i.Rangeland} /> </div>

              <div style={{height:"20px"}} ></div>
              <div id="tog" style={_Ts(i.Fsn )} > <span id="spb" >Velvet Beans   :</span>< input placeholder={i.Fsn } /> </div>
              <div id="tog" style={_Ts(i.Fsn1)} > <span id="spb" >Sunhemp        :</span>< input placeholder={i.Fsn1} /> </div>
              <div id="tog" style={_Ts(i.Fsn2)} > <span id="spb" >Dolichos Lablab:</span>< input placeholder={i.Fsn2} /> </div>
              <div id="tog" style={_Ts(i.Fsn3)} > <span id="spb" >Cowpeas        :</span>< input placeholder={i.Fsn3} /> </div>
              <div id="tog" style={_Ts(i.Fsn4)} > <span id="spb" >Stylosanthes   :</span>< input placeholder={i.Fsn4} /> </div>
              <div id="tog" style={_Ts(i.Fsn5)} > <span id="spb" >Bracharia      :</span>< input placeholder={i.Fsn5} /> </div>
              <div id="tog" style={_Ts(i.Fsn6)} > <span id="spb" >Sugar graze    :</span>< input placeholder={i.Fsn6} /> </div>
              <div id="tog" style={_Ts(i.Fsn7)} > <span id="spb" >Rhodes grass   :</span>< input placeholder={i.Fsn7} /> </div>
              
              <div style={{height:"20px"}} ></div>
              <div style={_Tsc(i.dp,"dp1" )} >
              <div id="tog" style={_Ts(i.Qplanted )} > <span id="spb" >Quantity planted (kg)   :</span>< input placeholder={i.Qplanted } /> </div>
              <div id="tog" style={_Ts(i.Qgiven )} > <span id="spb" >Quantity given (kg)   :</span>< input placeholder={i.Qgiven } /> </div>
              <div id="tog" style={_Ts(i.Bcategry )} > <span id="spb" >Beneficiary category   :</span>< input placeholder={i.Bcategry } /> </div>
              <div id="tog" style={_Ts(i.Total )} > <span id="spb" >Total area planted (ha)  :</span>< input placeholder={i.Total } /> </div>
              </div>

              <div style={_Tsc(i.dp,"dp2" )} >
              <div id="tog" style={_Ts(i.Qplanted1 )} > <span id="spb" >Quantity planted (kg)   :</span>< input placeholder={i.Qplanted1 } /> </div>
              <div id="tog" style={_Ts(i.Total1 )} > <span id="spb" >Total area planted (ha)   :</span>< input placeholder={i.Total1 } /> </div>
              </div>

              <div style={_Tsc(i.dp,"dp3" )} >
              <div id="tog" style={_Ts(i.Fsn )} > <span id="spb" >Quantity planted (kg)   :</span>< input placeholder={i.Qp } /> </div>
              <div id="tog" style={_Ts(i.Fsn )} > <span id="spb" >Total area planted (ha)   :</span>< input placeholder={i.Qap } /> </div>
              <div id="tog" style={_Ts(i.Fsn )} > <span id="spb" >Quantity of forage seed harvested   :</span>< input placeholder={i.Qfsh } /> </div>
              </div>


         </div>

          <div id="p_save" onClick={e=> Approv("livestockutrition",p)} >
        <div id="save" >Save</div></div>
                        

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>

    {/*----------------------------------- milkproduction ---------------------------------------------*/}


    <div style={run_view("milkproduction")} >
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

   
      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>
                        
        <div id="inpthader1_b"  > Reporting Period </div>
                 <div id="line" ></div>
              <div style={{height:"40px"}} ></div>

        <div id="tog" > <span id="spb" >From:</span>{i.reps1} </div>
        <div id="tog" > <span id="spb" >To:</span>{i.reps2} </div>
        <div style={{height:"10px"}} ></div>
        

        <div id="inpthader1_b" >Name of Livestock Production and Extension Officer/Livestock Technician</div>
                 <div id="line" ></div>

              <div style={{height:"30px"}} ></div>
        <div id="tog" > <span id="spb" >Name:</span><input placeholder={i.Nop} /> </div>
        <div id="tog" > <span id="spb" >Gender:</span><input placeholder={i.gender} /> </div>
        <div id="tog" > <span id="spb" >ID (NRC):</span><input placeholder={i.Id} /> </div>
        <div id="tog" > <span id="spb" >Contact Number:</span><input placeholder={i.Cn} /> </div>
        <div id="tog" > <span id="spb" >Production / Processing Centre:</span><input placeholder={i.mt} /> </div>


        
        <div id="tog" > <span id="spb" >Name of MCC:</span><input placeholder={i.nomcc} /> </div>
        <div id="tog" > <span id="spb" >Capacity (volume of tank -ltrs):</span><input placeholder={i.Capacity} /> </div>
        <div id="tog" > <span id="spb" >Number of farmers supplying milk to MCC:</span><input placeholder={i.nofamers} /> </div>
        <div id="tog" > <span id="spb" >Gender of the farmer:</span><input placeholder={i.gof} /> </div>

        <div id="tog" > <span id="spb" >Number of cows milked:</span><input placeholder={i.nocm} /> </div>
        <div id="tog" > <span id="spb" >Volume (ltrs) of milk bulked per month:</span><input placeholder={i.nocm} /> </div>
        <div id="tog" > <span id="spb" >Name of processor collecting milk from MCC:</span><input placeholder={i.nomp} /> </div>
        <div id="tog" > <span id="spb" >Milk collected by processor per month:</span><input placeholder={i.mcbppm} /> </div>
        <div id="tog" > <span id="spb" >Remark:</span><input placeholder={i.remark1} /> </div>

          {/*>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>*/}

        <div id="tog" > <span id="spb" >Name of MPC:</span><input placeholder={i.npmcc} /> </div>
        <div id="tog" > <span id="spb" >Capacity (volume of tank -ltrs):</span><input placeholder={i.Capacity2} /> </div>
        <div id="tog" > <span id="spb" >Number of farmers supplying milk to MCC:</span><input placeholder={i.nofsm} /> </div>
        <div id="tog" > <span id="spb" >Gender of the farmer:</span><input placeholder={i.gof2} /> </div>


        <div id="tog" > <span id="spb" >Number of cows milked:</span><input placeholder={i.nocm2} /> </div>
        <div id="tog" > <span id="spb" >Volume (ltrs) of milk bulked per month:</span><input placeholder={i.vollit} /> </div>
        <div id="tog" > <span id="spb" >Name of processor collecting milk from MCC:</span><input placeholder={i.nomp2} /> </div>
        <div id="tog" > <span id="spb" >Milk collected by processor per month:</span><input placeholder={i.Tonumofcowsmilked} /> </div>
        <div id="tog" > <span id="spb" >Remark:</span><input placeholder={i.rema} /> </div>

        

          {/*>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>*/}

        <div id="tog" > <span id="spb" >Name for place of sale:</span><input placeholder={i.nfpos} /> </div>
        <div id="tog" > <span id="spb" >Number of regular sellers:</span><input placeholder={i.nors} /> </div>
        <div id="tog" > <span id="spb" >Type of milk:</span><input placeholder={i.tom} /> </div>
        <div id="tog" > <span id="spb" >Quantity of milk Sold:</span><input placeholder={i.qpm} /> </div>
        <div id="tog" > <span id="spb" >Price per litre (K):</span><input placeholder={i.ppl} /> </div>

         </div>


      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
      )}
     
    </div>



    
{/*----------------------------------- Products and by- products ---------------------------------------------*/}


    <div style={run_view("probypro") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>
                        
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Livestock Nutrition </div>
              
              <div style={{height:"20px"}} ></div>
              <div id="tog" style={_Ts(i.FarmerID )} > <span id="spb" >Farmer ID (NRC)   :</span> <input placeholder={i.FarmerID } /> </div>
              <div id="tog" style={_Ts(i.FarmerEs )} > <span id="spb" >Name of Farmer/Establishment   :</span> <input placeholder={i.FarmerEs } /> </div>
              <div id="tog" style={_Ts(i.Farmerc )} > <span id="spb" >Farmer Contact   :</span> <input placeholder={i.Farmerc } /> </div>
              

              <div style={{height:"20px"}} ></div>
              <div id="inpthader1_b" style={_Tsc(i.prd,"Products" )} > Products </div>
              <div id="inpthader1_b" style={_Tsc(i.prd,"By-products" )} > By-products </div>
              <div style={{height:"20px"}} ></div>
              
              <div style={_Tsc(i.prd,"Products" )} > 
              <div id="tog" style={_Ts(i.SlaughterN )} > <span id="spb" >Name of slaughter facility   :</span> <input placeholder={i.SlaughterN } /> </div>
              <div id="tog" style={_Ts(i.Fsn )} > <span id="spb" >Type of slaughter facility   :</span> <input placeholder={i.facility } /> </div>
              
              <div id="inpthader1_b"  > Animal(s) slaughtered </div>
              <div id="tog" style={_Ts(i.cat )} > <span id="spb" >Cattle  :</span> <input placeholder={i.cat } /> </div>
              <div id="tog" style={_Ts(i.got )} > <span id="spb" >Goats  :</span> <input placeholder={i.got } /> </div>
              <div id="tog" style={_Ts(i.shp )} > <span id="spb" >Sheep  :</span> <input placeholder={i.shp } /> </div>
              <div id="tog" style={_Ts(i.pig )} > <span id="spb" >Pigs  :</span> <input placeholder={i.pig } /> </div>

              <div id="tog" style={_Ts(i.Tlweight )} > <span id="spb" >Total live weight (kg)   :</span> <input placeholder={i.Tlweight } /> </div>
              <div id="tog" style={_Ts(i.Noas )} > <span id="spb" >Number of animals slaughtered   :</span> <input placeholder={i.Noas } /> </div>
              <div id="tog" style={_Ts(i.Dressout )} > <span id="spb" >Dress out %   :</span> <input placeholder={i.Dressout } /> </div>
              <div id="tog" style={_Ts(i.Qomeat )} > <span id="spb" >Quantity of meat (tonnes dressed)   :</span> <input placeholder={i.Qomeat } /> </div>
              <div id="tog" style={_Ts(i.Unitprice )} > <span id="spb" >Unit price/kg  :</span> <input placeholder={i.Unitprice } /> </div>
              <div id="tog" style={_Ts(i.Erevenue )} > <span id="spb" >Expected revenue  :</span> <input placeholder={i.Erevenue } /> </div>
              </div>


              <div style={_Tsc(i.prd,"By-products" )}>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" >Type of slaughter facility   :</span> <input placeholder={i.tof } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" >Type of by-product   :</span> <input placeholder={i.top } /> </div>

              <div id="tog" style={_Ts(i.Noas1 )} > <span id="spb" >Number of animals slaughtered  :</span> <input placeholder={i.Noas1 } /> </div>
              <div id="tog" style={_Ts(i.Noas1 )} > <span id="spb" >Number of hides/skins preserved  :</span> <input placeholder={i.Nohsp } /> </div>
              <div id="tog" style={_Ts(i.Noas1 )} > <span id="spb" >Number of hides/skins wasted  :</span> <input placeholder={i.Nohss } /> </div>
              <div id="tog" style={_Ts(i.Noas1 )} > <span id="spb" >Number sold  :</span> <input placeholder={i.Numbersold } /> </div>
              <div id="tog" style={_Ts(i.Noas1 )} > <span id="spb" >Price per hide/skin :</span> <input placeholder={i.pphs } /> </div>

              </div>

         </div>

          <div id="p_save" onClick={e=> Approv("probypro",p)} >
        <div id="save" >Save</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>
{/*----------------------------------- Climate change ---------------------------------------------*/}


    <div style={run_view("climatechange") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>
                        
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Climate change </div>
                        <div style={{height:"20px"}} ></div>
              

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" >Name of Livestock Assistant/Veterinary Assistant  :</span>{i.gender } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" >Farmer ID (NRC)  :</span>{i.FarmerID } </div>
              <div id="tog" style={_Ts(i.FarmerEs)} ><span is="spb" > Name of Farmer/Establishment: <input placeholder={i.FarmerEs}/> </span> </div>
              <div id="tog" style={_Ts(i.Farmerc)} ><span is="spb" > Farmer Contact: <input placeholder={i.Farmerc}/> </span> </div>
              <div id="tog" style={_Ts(i.dp)} ><span is="spb" > Biodigester installations: <input placeholder={i.dp}/> </span> </div>
                        <div style={{height:"20px"}} ></div>




              <div style={_Tsc(i.dp,"Biodigester installations" )}>
        <div id="inpthader1_b"  > Biodigester installations </div>
                        <div style={{height:"20px"}} ></div>
              <div id="tog" style={_Ts(i.FemaleA)} ><span is="spb" > Type of Biodigester: <input placeholder={i.FemaleA}/> </span> </div>
              <div id="tog" style={_Ts(i.sdp)} ><span is="spb" > Number installed: <input placeholder={i.sdp}/> </span> </div>
              <div id="tog" style={_Ts(i.NumberI)} ><span is="spb" > Number operational: <input placeholder={i.NumberI}/> </span> </div>
              <div id="tog" style={_Ts(i.Numbero)} ><span is="spb" > Number not operational: <input placeholder={i.Numbero}/> </span> </div>
              <div id="tog" style={_Ts(i.Numberno)} ><span is="spb" > Manure Management: <input placeholder={i.Numberno}/> </span> </div>
              </div>
              
              <div style={_Tsc(i.dp,"Manure Management" )}>
        <div id="inpthader1_b"  > Manure Management </div>
                        <div style={{height:"20px"}} ></div>
              <div id="tog" style={_Ts(i.dirc)} ><span is="spb" > Dairy cows: <input placeholder={i.dirc}/> </span> </div>
              <div id="tog" style={_Ts(i.nodir)} ><span is="spb" > Non-Dairy cattle <input placeholder={i.nodir}/> </span> </div>
              <div id="tog" style={_Ts(i.sheep)} ><span is="spb" > Sheep: <input placeholder={i.sheep}/> </span> </div>
              <div id="tog" style={_Ts(i.goat)} ><span is="spb" > Goats: <input placeholder={i.goat}/> </span> </div>
              <div id="tog" style={_Ts(i.pigs)} ><span is="spb" > Pigs: <input placeholder={i.pigs}/> </span> </div>
              <div id="tog" style={_Ts(i.poultry)} ><span is="spb" > Poultry: <input placeholder={i.poultry}/> </span> </div>
          <div style={{height:"20px"}} ></div>

              
              <div id="tog" style={_Ts(i.Nol)} ><span is="spb" > Number of livestock: <input placeholder={i.Nol}/> </span> </div>
              <div id="tog" style={_Ts(i.Aaa)} ><span is="spb" > Average Age: <input placeholder={i.Aaa}/> </span> </div>
              <div id="tog" style={_Ts(i.masys)} ><span is="spb" > Management System: <input placeholder={i.masys}/> </span> </div>
              </div>

         </div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>


{/*----------------------------------- Research conducted ---------------------------------------------*/}

    <div style={run_view("researchconducted") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>
                        
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Climate change </div>
                        <div style={{height:"20px"}} ></div>
              

              <div id="tog" style={_Ts(i.rf )} > <span id="spb" > Principle Investigator  :</span> <input placeholder={i.Principal } /> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Title of research: <input placeholder={i.Title} /> </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Objectives: <input placeholder={i.Objective} /> </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Methodology (brief): <input placeholder={i.Methodology} /> </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Research Porpose: <input placeholder={i.rp} /> </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Findings: <input placeholder={i.Findings} /> </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Collaborating Institution: <input placeholder={i.Institution} /> </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Publication status: <input placeholder={i.ps} /> </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Name of Journal : {i.Journal} </span> </div>

                        <div style={{height:"20px"}} ></div>

         </div>

       <div id="p_save" onClick={e=> Approv("researchconducted",p)} >
        <div id="save" >Save</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
    </div>

{/*----------------------------------- Infrastructure ---------------------------------------------*/}

    <div style={run_view("infrastructure") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>
                        
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Infrastructure </div>
                        <div style={{height:"20px"}} ></div>
              

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Gender :</span> <input placeholder={i.gender } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Farmer ID (NRC) :</span> <input placeholder={i.FarmerID } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Name of Farmer/Establishment :</span> <input placeholder={i.FarmerEs } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Farmer Contact :</span> <input placeholder={i.Farmerc } /> </div>
              
              
              <div style={{height:"20px"}} ></div>
              <div id="inpthader1_b"  > Livestock Breeding Centres </div>
              <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Name of Breeding Centre :</span> <input placeholder={i.Nobc } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Total Area :</span> <input placeholder={i.FarmerID } /> </div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Title Deed status </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.setradio )} > <span id="spb" > Title Deed status :</span> <input placeholder={i.setradio } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Livestock Type :</span> <input placeholder={i.lfst } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Breed Type :</span> <input placeholder={i.breed } /> </div>

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Number sold :</span> <input placeholder={i.Numbersold } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Price per unit :</span> <input placeholder={i.Ppunit } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Revenue from sales :</span> <input placeholder={i.Revenue } /> </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Other Revenue Collection </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Hammermill :</span> <input placeholder={i.hamill } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Dipping services :</span> <input placeholder={i.dpserv } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Other livestock sales (e.g. broilers and layers) :</span> <input placeholder={i.othl } /> </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > tractor hire </div>
                        <div style={{height:"20px"}} ></div>
                        
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > rate per :</span> <input placeholder={i.othl } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > total cost :</span> <input placeholder={i.rateper } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Mortalities :</span> <input placeholder={i.totalc } /> </div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > tractor hire </div>
                        <div style={{height:"20px"}} ></div>
                        
              <div id="tog" style={_Ts(i.cavs )} > <span id="spb" > Calves :</span> <input placeholder={i.cavs } /> </div>
              <div id="tog" style={_Ts(i.kds )} > <span id="spb" > kids :</span> <input placeholder={i.kds } /> </div>
              <div id="tog" style={_Ts(i.lbs )} > <span id="spb" > Lambs :</span> <input placeholder={i.lbs } /> </div>
              <div id="tog" style={_Ts(i.pgs )} > <span id="spb" > Piglets :</span> <input placeholder={i.pgs } /> </div>
              <div id="tog" style={_Ts(i.chks )} > <span id="spb" > Chicks :</span> <input placeholder={i.chks } /> </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  >  Cultivated Forage </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.vbeans )} > <span id="spb" > Velvet Beans :</span> <input placeholder={i.vbeans } /> </div>
              <div id="tog" style={_Ts(i.shemp )} > <span id="spb" > Sunhemp :</span> <input placeholder={i.shemp } /> </div>
              <div id="tog" style={_Ts(i.dollb )} > <span id="spb" > Dolichos Lablab :</span> <input placeholder={i.dollb } /> </div>
              <div id="tog" style={_Ts(i.cwpe )} > <span id="spb" > Cowpeas :</span> <input placeholder={i.cwpe } /> </div>
              <div id="tog" style={_Ts(i.stynt )} > <span id="spb" > Stylosanthes :</span> <input placeholder={i.stynt } /> </div>
              <div id="tog" style={_Ts(i.bchr )} > <span id="spb" > Bracharia :</span> <input placeholder={i.bchr } /> </div>
              <div id="tog" style={_Ts(i.sugrs )} > <span id="spb" > Sugar graze :</span> <input placeholder={i.sugrs } /> </div>
              <div id="tog" style={_Ts(i.rhds )} > <span id="spb" > Rhodes grass :</span> <input placeholder={i.rhds } /> </div>
              
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  >  Water Source </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.utcom )} > <span id="spb" > Utility company :</span> <input placeholder={i.utcom } /> </div>
              <div id="tog" style={_Ts(i.tborhle )} > <span id="spb" > Borehole :</span> <input placeholder={i.borhle } /> </div>
              <div id="tog" style={_Ts(i.twell )} > <span id="spb" > Well :</span> <input placeholder={i.well } /> </div>
              <div id="tog" style={_Ts(i.tdam )} > <span id="spb" > Dam :</span> <input placeholder={i.dam } /> </div>
              <div id="tog" style={_Ts(i.tstrm )} > <span id="spb" > Stream :</span> <input placeholder={i.strm } /> </div>
              <div id="tog" style={_Ts(i.trivr )} > <span id="spb" > River :</span> <input placeholder={i.rivr } /> </div>

                        <div style={{height:"20px"}} ></div>

         </div>
         
       <div id="p_save" onClick={e=> Approv("infrastructure",p)} >
        <div id="save" >Save</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
    </div>


{/*----------------------------------- Extension and advisory services ---------------------------------------------*/}

    <div style={run_view("extensionandadvisory")} >
      
    <div id="set10" >
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
              
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>


      {[spread].map(i=> 

      <div>
          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div style={{height:"10px"}} ></div>
        
               <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
               <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
               <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
               <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>
               
               <div style={{height:"20px"}} ></div>
                <div id="tog" style={_Tsc(i.tof,"dp1" )} > <div id="spb"  > Trainings  </div> </div>
                <div id="tog" style={_Tsc(i.tof,"dp2" )} > <div id="spb"  > Demonstrations  </div> </div>
                <div id="tog" style={_Tsc(i.tof,"dp3" )} > <div id="spb"  > Visits; Meetings; Sensitisations etc  </div> </div>
                <div id="tog" style={_Tsc(i.tof,"dpx" )} > <div id="spb"  > More (Cooperating Partners/NGOs)  </div> </div>
               <div style={{height:"20px"}} ></div>
             
  

             {/*____________________________________________________________*/}
              
             <div style={_Tsc(i.dp,"dp1" )} >

              <div id="tog" style={_Ts(i.Totc )} > <span id="" > Type of training conducted :</span> <input placeholder={i.Totc } /> </div>
              <div id="tog" style={_Ts(i.Notc )} > <span id="spb" >Number of trainings conducted per month :</span> <input placeholder={i.Notc } /> </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Attendees </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.mad )} > <span id="spb" > Male adults :</span> <input placeholder={i.mad } /> </div>
              <div id="tog" style={_Ts(i.fad )} > <span id="spb" > Female adults :</span> <input placeholder={i.fad } /> </div>
              <div id="tog" style={_Ts(i.myth )} > <span id="spb" > Male youths :</span> <input placeholder={i.myth } /> </div>
              <div id="tog" style={_Ts(i.futh )} > <span id="spb" > Female youths :</span> <input placeholder={i.futh } /> </div>
              <div id="tog" style={_Ts(i.tc )} > <span id="spb" > Topics covered :</span> <input placeholder={i.tc } /> </div>
              
             </div>

             {/*____________________________________________________________*/}
              
             <div style={_Tsc(i.dp,"dp2" )} >

              <div id="tog" style={_Ts(i.tof )} > <span id="" > Technologies demonstrated:</span> <input placeholder={i.Td } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" >Number of trainings conducted per month :</span> <input placeholder={i.TdN } /> </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Attendees </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.mad )} > <span id="spb" > Male adults :</span> <input placeholder={i.mad } /> </div>
              <div id="tog" style={_Ts(i.fad )} > <span id="spb" > Female adults :</span> <input placeholder={i.fad } /> </div>
              <div id="tog" style={_Ts(i.myth )} > <span id="spb" > Male youths :</span> <input placeholder={i.myth } /> </div>
              <div id="tog" style={_Ts(i.futh )} > <span id="spb" > Female youths :</span> <input placeholder={i.futh } /> </div>
              
              <div id="tog" style={_Ts(i.Nor )} > <span id="spb" > Number of attendees:</span> <input placeholder={i.Nor } /> </div>
              
             </div>

             {/*____________________________________________________________*/}
              
             <div style={_Tsc(i.dp,"dp3" )} >

              <div id="tog" style={_Ts(i.tof )} > <span id="" > Type :</span> <input placeholder={i.tom } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Number per month :</span> <input placeholder={i.Npp } /> </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  >Target Attendance </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.mad )} > <span id="spb" > Number per month :</span> <input placeholder={i.mad } /> </div>
              <div id="tog" style={_Ts(i.fad )} > <span id="spb" > Female adults :</span> <input placeholder={i.fad } /> </div>
              <div id="tog" style={_Ts(i.myth )} > <span id="spb" > Male youths :</span> <input placeholder={i.myth } /> </div>
              <div id="tog" style={_Ts(i.futh )} > <span id="spb" > Female youths :</span> <input placeholder={i.futh } /> </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  >Number of Attendees </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.mad )} > <span id="spb" > Male adults :</span> <input placeholder={i.mad } /> </div>
              <div id="tog" style={_Ts(i.fad )} > <span id="spb" > Female adults :</span> <input placeholder={i.fad } /> </div>
              <div id="tog" style={_Ts(i.myth )} > <span id="spb" > Male youths :</span> <input placeholder={i.myth } /> </div>
              <div id="tog" style={_Ts(i.futh )} > <span id="spb" > Female youths :</span> <input placeholder={i.futh } /> </div>
              
              
             </div>

             {/*____________________________________________________________*/}
              
             <div style={_Tsc(i.dp,"dp4" )} >

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" >Area of cooperation :</span> <input placeholder={i.Notc } /> </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Community Livestock Faciltators </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Category of CLFs :</span> <input placeholder={i.gender } /> </div>

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Male adults :</span> <input placeholder={i.mad } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Female adults :</span> <input placeholder={i.fad } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Male youths :</span> <input placeholder={i.myth } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Female youths :</span> <input placeholder={i.futh } /> </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Number :</span> <input placeholder={i.Number2 } /> </div>
              
             </div>


                        <div style={{height:"20px"}} ></div>

         </div>
         
          <div id="p_save" onClick={e=> Approv("extensionandadvisory",p)} >
        <div id="save" >Save</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
    </div>
    </div>

    {/*----------------------------------- Aquaculture ---------------------------------------------*/}


    <div style={run_view("aquaculturedata") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>
                        
                        <div id="tog"><span id="spb">Date:</span> <input placeholder={i.Date} /></div>
                        <div id="tog"><span id="spb">Name of Farmer/Establishment:</span> <input placeholder={i.Collected} /></div>
                        <div id="tog"><span id="spb">Farmer Contact:</span> <input placeholder={i.contact} /></div>
                        
                        
                        <div id="tog"><span id="spb">Farmer Category:</span> <input placeholder={i.fc} /></div>
                        <div id="tog"><span id="spb">Farmer ID (NRC):</span> <input placeholder={i.farmerid} /></div>
                        <div id="tog"><span id="spb">facility age:</span> <input placeholder={i.aof} /></div>
                        <div id="tog"><span id="spb">Social Distribution:</span> <input placeholder={i.sd} /></div>

                        
                        <div style={{height:"20px"}} ></div>
                        <div id="inpthader1_b"  > Number of employees by sex </div>
                        <div style={{height:"20px"}} ></div>
                        <div id="tog"><span id="spb">Male:</span> <input placeholder={i.mnum} /></div>
                        <div id="tog"><span id="spb">Female:</span> <input placeholder={i.fnum} /></div>
                        
                        <div style={{height:"20px"}} ></div>
                       <div id="inpthader1_b"  > Type of Facility </div>
        
                        <div style={{height:"20px"}} ></div>
                         <div id="inpthader1_b"  > Pond </div>
                        <div style={{height:"20px"}} ></div>

                        <div id="tog"><span id="spb">Pond:</span> <input placeholder={i.fnum} /></div>
                        <div id="tog"><span id="spb">Number:</span> <input placeholder={i.pond1} /></div>
                        <div id="tog"><span id="spb">Area(M):</span> <input placeholder={i.pond2} /></div>
                        <div id="tog"><span id="spb">Volume:</span> <input placeholder={i.pond3} /></div>
                        <div id="tog"><span id="spb">Status:</span> <input placeholder={i.pond4} /></div>
                        <div style={{height:"20px"}} ></div>
                        
                        <div style={{height:"20px"}} ></div>
                         <div id="inpthader1_b"  > Cage </div>
                        <div style={{height:"20px"}} ></div>

                        <div id="tog"><span id="spb">Cage:</span> <input placeholder={i.fnum} /></div>
                        <div id="tog"><span id="spb">Number:</span> <input placeholder={i.Cage1} /></div>
                        <div id="tog"><span id="spb">Area(M):</span> <input placeholder={i.Cage2} /></div>
                        <div id="tog"><span id="spb">Volume:</span> <input placeholder={i.Cage3} /></div>
                        <div id="tog"><span id="spb">Status:</span> <input placeholder={i.Cage4} /></div>


                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Type of broodstock </div>
                        <div style={{height:"20px"}} ></div>
                        

                             <table style={{width:"100%"}} >
        
        <tr>
        <th id="t1" >Main Cultured  species/ Fingerling produced</th>
        <th id="t1" >Average Production period (months) </th>
        <th id="t1" >Average Harvest weight (g) </th>
        <th id="t1" >Total Fish Harvest  (Kg) </th>
        <th id="t1" >Total Number Mortalities </th>
        </tr>



           
                   <tr>
           <td id="table_mini" >  O. niloticus  </td>
           <td id="table_mini" >  {i.niloticus}  </td>
           <td id="table_mini" >  {i.niloticus1}  </td>
           <td id="table_mini" >  {i.niloticus2}  </td>
           <td id="table_mini" >  {i.niloticus3}  </td>
           </tr>
           <tr>
           <td id="table_mini" >  O.andersonii  </td>
           <td id="table_mini" >  {i.andersonii}  </td>
           <td id="table_mini" >  {i.andersonii1}  </td>
           <td id="table_mini" >  {i.andersonii2}  </td>
           <td id="table_mini" >  {i.andersonii3}  </td>
           </tr>
           <tr>
           <td id="table_mini" >  O. macrochir  </td>
           <td id="table_mini" >  {i.macrochir}  </td>
           <td id="table_mini" >  {i.macrochir1}  </td>
           <td id="table_mini" >  {i.macrochi2}  </td>
           <td id="table_mini" >  {i.macrochi3}  </td>
           </tr>
           <tr>
           <td id="table_mini" >  O. tanganicae   </td>
           <td id="table_mini" >  {i.tanganicae} </td>
           <td id="table_mini" >  {i.tanganicae1} </td>
           <td id="table_mini" >  {i.tanganicae2} </td>
           <td id="table_mini" >  {i.tanganicae3} </td>
           </tr>
           <tr>
           <td id="table_mini" >  Clarias species   </td>
           <td id="table_mini" >  {i.Clarias}  </td>
           <td id="table_mini" >  {i.Clarias1}  </td>
           <td id="table_mini" >  {i.Clarias2}  </td>
           <td id="table_mini" >  {i.Clarias3}  </td>
           </tr>
           <tr>
           <td id="table_mini" >  Others  </td>
           <td id="table_mini" >  {i.os}  </td>
           <td id="table_mini" >  {i.os1}  </td>
           <td id="table_mini" >  {i.os2}  </td>
           <td id="table_mini" >  {i.os3}  </td>
           </tr>
           
           </table>
                        <div style={{height:"20px"}} ></div>
                        <div id="inpthader1_b"  >  Type of Input used </div>
                        <div style={{height:"20px"}} ></div>

                        <div id="tog"><span id="spb">Type of Input used:</span> <input placeholder={i.tofu} /></div>
                        <div id="tog"><span id="spb">Commercial Feed Quantity used (Kg):</span> <input placeholder={i.commercial} /></div>
                        <div id="tog"  > <span id="spb"> Source of Feed:</span> <input placeholder={i.sof1} /></div>
                        <div style={{height:"20px"}} ></div>
                        <div id="tog"><span id="spb">Own made feed (ingredients) Quantity used (Kg):</span> <input placeholder={i.Ingredient} /></div>
                        <div id="tog"  > <span id="spb"> Source of Feed:</span> <input placeholder={i.other2} /></div>
                        <div style={{height:"20px"}} ></div>
                        <div id="tog"><span id="spb">Fertilizer or compost Quantity used (Kg):</span> <input placeholder={i.Fertilizer} /></div>
                        <div id="tog"  > <span id="spb"> Source of Feed:</span> <input placeholder={i.other1} /></div>
                        <div style={{height:"20px"}} ></div>

                        
                        

         </div>

        
        <div id="p_save" onClick={e=> Approv("aquaculturedata",p)} >
        <div id="save" >Save</div></div>         
                        
      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>



{/*----------------------------------- Hatchery information ---------------------------------------------*/}


    <div style={run_view("hatcheryinfo") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 

    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>
                        
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > ----------- </div>
              <div style={{height:"20px"}} ></div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Hatchery Production Reporting Form </div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">Hatchery Production Reporting Form:</span><input placeholder={i.nof} /></div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Farmer ID (TPIN):</span><input placeholder={i.faid} /></div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Name of Hatchery:</span><input placeholder={i.nohi} /></div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Farmer Contact:</span><input placeholder={i.fc} /></div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Select Certification:</span><input placeholder={i.selcer} /></div>
             
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Type of broodstock </div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. niloticus:</span><input placeholder={i.fork_1} /></div>
             <div id="tog" style={_Ts(i.forxa1)}><span id="spb">Number of broodstock produced:</span><input placeholder={i.forxa1} /></div>
             <div id="tog" style={_Ts(i.forxa2)}><span id="spb">Source of broodstock:</span><input placeholder={i.forxa2} /></div>
             <div id="tog" style={_Ts(i.forxa3)}><span id="spb">Number of broodstock sold per species/month:</span><input placeholder={i.forxa3} /></div>
             <div id="tog" style={_Ts(i.forxa4)}><span id="spb">Unit Price (ZMW):</span><input placeholder={i.forxa4} /></div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. andersonii:</span><input placeholder={i.fork_1} /></div>
             <div id="tog" style={_Ts(i.forxb1)}><span id="spb">Number of broodstock produced:</span><input placeholder={i.forxb1} /></div>
             <div id="tog" style={_Ts(i.forxb2)}><span id="spb">Source of broodstock:</span><input placeholder={i.forxb2} /></div>
             <div id="tog" style={_Ts(i.forxb3)}><span id="spb">Number of broodstock sold per species/month:</span><input placeholder={i.forxb3} /></div>
             <div id="tog" style={_Ts(i.forxb4)}><span id="spb">Unit Price (ZMW):</span><input placeholder={i.forxb4} /></div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. macrochir:</span><input placeholder={i.fork_1} /></div>
             <div id="tog" style={_Ts(i.forxc1)}><span id="spb">Number of broodstock produced:</span><input placeholder={i.forxc1} /></div>
             <div id="tog" style={_Ts(i.forxc2)}><span id="spb">Source of broodstock:</span><input placeholder={i.forxc2} /></div>
             <div id="tog" style={_Ts(i.forxc3)}><span id="spb">Number of broodstock sold per species/month:</span><input placeholder={i.forxc3} /></div>
             <div id="tog" style={_Ts(i.forxc4)}><span id="spb">Unit Price (ZMW):</span><input placeholder={i.forxc4} /></div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. tanganicae:</span><input placeholder={i.fork_1} /></div>
             <div id="tog" style={_Ts(i.forxd1)}><span id="spb">Number of broodstock produced:</span><input placeholder={i.forxd1} /></div>
             <div id="tog" style={_Ts(i.forxd2)}><span id="spb">Source of broodstock:</span><input placeholder={i.forxd2} /></div>
             <div id="tog" style={_Ts(i.forxd3)}><span id="spb">Number of broodstock sold per species/month:</span><input placeholder={i.forxd3} /></div>
             <div id="tog" style={_Ts(i.forxd4)}><span id="spb">Unit Price (ZMW):</span><input placeholder={i.forxd4} /></div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. Clarias species:</span><input placeholder={i.fork_1} /></div>
             <div id="tog" style={_Ts(i.forxe1)}><span id="spb">Number of broodstock produced:</span><input placeholder={i.forxe1} /></div>
             <div id="tog" style={_Ts(i.forxe2)}><span id="spb">Source of broodstock:</span><input placeholder={i.forxe2} /></div>
             <div id="tog" style={_Ts(i.forxe3)}><span id="spb">Number of broodstock sold per species/month:</span><input placeholder={i.forxe3} /></div>
             <div id="tog" style={_Ts(i.forxe4)}><span id="spb">Unit Price (ZMW):</span><input placeholder={i.forxe4} /></div>
              <div style={{height:"20px"}} ></div>
             

             
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Fingering Production and Sales </div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. niloticus:</span><input placeholder={i.fork_1} /></div>
             <div id="tog" style={_Ts(i.forka1)}><span id="spb">Number of broodstock produced:</span><input placeholder={i.forka1} /></div>
             <div id="tog" style={_Ts(i.forka1)}><span id="spb">Source of broodstock:</span><input placeholder={i.forka1} /></div>
             <div id="tog" style={_Ts(i.forka1)}><span id="spb">Number of broodstock sold per species/month:</span><input placeholder={i.forka1} /></div>
             <div id="tog" style={_Ts(i.forka1)}><span id="spb">Unit Price (ZMW):</span><input placeholder={i.forka1} /></div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. andersonii:</span><input placeholder={i.fork_1} /></div>
             <div id="tog" style={_Ts(i.forkb1)}><span id="spb">Number of broodstock produced:</span><input placeholder={i.forkb1} /></div>
             <div id="tog" style={_Ts(i.forkb1)}><span id="spb">Source of broodstock:</span><input placeholder={i.forkb1} /></div>
             <div id="tog" style={_Ts(i.forkb1)}><span id="spb">Number of broodstock sold per species/month:</span><input placeholder={i.forkb1} /></div>
             <div id="tog" style={_Ts(i.forkb1)}><span id="spb">Unit Price (ZMW):</span><input placeholder={i.forkb1} /></div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. macrochir:</span><input placeholder={i.fork_1} /></div>
             <div id="tog" style={_Ts(i.forkc1)}><span id="spb">Number of broodstock produced:</span><input placeholder={i.forkc1} /></div>
             <div id="tog" style={_Ts(i.forkc1)}><span id="spb">Source of broodstock:</span><input placeholder={i.forkc1} /></div>
             <div id="tog" style={_Ts(i.forkc1)}><span id="spb">Number of broodstock sold per species/month:</span><input placeholder={i.forkc1} /></div>
             <div id="tog" style={_Ts(i.forkc1)}><span id="spb">Unit Price (ZMW):</span><input placeholder={i.forkc1} /></div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. tanganicae:</span><input placeholder={i.fork_1} /></div>
             <div id="tog" style={_Ts(i.forkd1)}><span id="spb">Number of broodstock produced:</span><input placeholder={i.forkd1} /></div>
             <div id="tog" style={_Ts(i.forkd1)}><span id="spb">Source of broodstock:</span><input placeholder={i.forkd1} /></div>
             <div id="tog" style={_Ts(i.forkd1)}><span id="spb">Number of broodstock sold per species/month:</span><input placeholder={i.forkd1} /></div>
             <div id="tog" style={_Ts(i.forkd1)}><span id="spb">Unit Price (ZMW):</span><input placeholder={i.forkd1} /></div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. Clarias species:</span><input placeholder={i.fork_1} /></div>
             <div id="tog" style={_Ts(i.forke1)}><span id="spb">Number of broodstock produced:</span><input placeholder={i.forke1} /></div>
             <div id="tog" style={_Ts(i.forke1)}><span id="spb">Source of broodstock:</span><input placeholder={i.forke1} /></div>
             <div id="tog" style={_Ts(i.forke1)}><span id="spb">Number of broodstock sold per species/month:</span><input placeholder={i.forke1} /></div>
             <div id="tog" style={_Ts(i.forke1)}><span id="spb">Unit Price (ZMW):</span><input placeholder={i.forke1} /></div>
              <div style={{height:"20px"}} ></div>




              

         </div> </div>
      

      
      
      </div>
      
        <div id="p_save" onClick={e=> Approv("capturefishr",p)} >
        <div id="save" >Save</div></div>


          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>



{/*----------------------------------- Capture fisheries ---------------------------------------------*/}


    <div style={run_view("capturefishr") } >
      
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >
          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
                      
             <div id="inpthader" style={{display:"none"}} >Date</div>
    
                 <div >Coordinate: {i.Coordinate}</div>
                 <div style={{height:"20px"}} ></div>
                    
                 <div id="inpthader" > Name of Officer </div>
                          <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.nonf}  />  </div>
                          <div id="inpthader" > Fishery Name</div>
                          <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.fn} />  </div>
                          <div id="inpthader" >  Stratum </div>
                          <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.star} />  </div>
                          <div id="inpthader" >  Village/Camp Name </div>
                          <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.vcn}  />  </div>
                          <div id="inpthader" >  Name of Key informant </div>
                          <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.noki}  />  </div>
                          <div id="inpthader" >  Contact number of the key informant </div>
                          <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.cnoki}  />  </div>
                          <div id="inpthader" >  Date of interview </div>
                          <div id="form_input_div" > <input  id="form_input" type='date' placeholder={i.doi}  />  </div>
    
                    <div style={{height:"20px"}} ></div>
                    <div id="inpthader1_b"  > BOATS </div>
                          <div id="line" ></div>
                          <div style={{height:"20px"}} ></div>  
    
                          
                          <div id="inpthader" > How many fishers are in this fishing village ? </div>
                          <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.hw1}  />  </div>
    
                          
                          <div id="inpthader" > How many dugout boats are in this fishing village? </div>
                          <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.hw2} />  </div>
                          
                          <div id="inpthader" > How many Asbestos boats are in this fishing village? </div>
                          <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.hw3} />  </div>
    
                            <div id="inpthader" > How many Plank boats without engine are in this fishing village? </div>
                          <div id="form_input_div" > <input  id="form_input" type='Number' placeholder={i.hw4} />  </div>
    
                              <div id="inpthader" > How many Plank boats with engine are in this fishing village? </div>
                          <div id="form_input_div" > <input  id="form_input" type='Number' placeholder={i.hw5} />  </div>
    
                              <div id="inpthader" > How many fibre boats without engine are in this fishing village? </div>
                          <div id="form_input_div" > <input  id="form_input" type='Number' placeholder={i.hw6}  />  </div>
    
                              <div id="inpthader" > How many fibre boats with engine are in this fishing village?</div>
                          <div id="form_input_div" > <input  id="form_input" type='Number' placeholder={i.hw7} />  </div>
    
                              <div id="inpthader" > How many Metal boats without engine are in this fishing village? </div>
                          <div id="form_input_div" > <input  id="form_input" type='Number' placeholder={i.hw8} />  </div>
    
                              <div id="inpthader" > How many Metal boats with engine are in this fishing village?  </div>
                          <div id="form_input_div" > <input  id="form_input" type='Number' placeholder={i.hw9} />  </div>
    
                              <div id="inpthader" > Any other boat types specify   </div>
                          <div id="form_input_div" > <input  id="form_input" type='Number' placeholder={i.hw10} />  </div>
    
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
    <td id="table_mini" >  <input placeholder={i.gn1}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn2}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn3}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn4}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn5}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn6}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn7}  id="mini_box" type='number' min="0"  />  </td>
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
    <td id="table_mini" >  <input placeholder={i.gn8}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn9}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn10}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn11}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn12}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn13}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn14}  id="mini_box" type='number' min="0"  />  </td>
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
    <td id="table_mini" >  <input placeholder={i.gn15}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn16}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn17}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn18}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn19}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn20}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn21}  id="mini_box" type='number' min="0"  />  </td>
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
    <td id="table_mini" >  <input placeholder={i.gn22}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn23}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn24}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn25}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn26}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn27}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn28}  id="mini_box" type='number' min="0"  />  </td>
    </tr>
            <tr>
            <th id="t2" >{"178"} </th>
            <th id="t2" >{">190"} </th>
            </tr>
            <tr>
    <td id="table_mini" >  <input placeholder={i.gn29}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn30}  id="mini_box" type='number' min="0"  />  </td>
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
    <td id="table_mini" >  <input placeholder={i.gn31}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn32}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn33}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn34}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn35}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn36}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn37}  id="mini_box" type='number' min="0"  />  </td>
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
    <td id="table_mini" >  <input placeholder={i.gn39}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn38}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn40}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn41}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn42}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn43}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn44}  id="mini_box" type='number' min="0"  />  </td>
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
    <td id="table_mini" >  <input placeholder={i.gn45}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn46}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn47}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn48}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn49}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn50}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn51}  id="mini_box" type='number' min="0"  />  </td>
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
    <td id="table_mini" >  <input placeholder={i.gn52}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn53}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn54}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn55}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn56}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn57}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn58}  id="mini_box" type='number' min="0"  />  </td>
    </tr>
            <tr>
            <th id="t2" >{"178"} </th>
            <th id="t2" >{">190"} </th>
            </tr>
            <tr>
    <td id="table_mini" >  <input placeholder={i.gn59}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.gn60}  id="mini_box" type='number' min="0"  />  </td>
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
    <td id="table_mini" >  <input placeholder={i.fshv1}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.fshv2}  id="mini_box" type='number' min="0"  />  </td>
    <td id="table_mini" >  <input placeholder={i.fshv3}  id="mini_box" type='number' min="0"  />  </td>
    </tr>
    
    </table>


    {/*<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<     -------------------  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>*/}

    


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
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" placeholder={i.nobo1}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" placeholder={i.tob1}  />  </td>

       
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" placeholder={i.hcm1}  />  </td></tr>
<tr>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" placeholder={i.nobo2}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" placeholder={i.tob2}  />  </td>

       
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" placeholder={i.hcm2}  />  </td></tr>
<tr>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" placeholder={i.nobo3}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" placeholder={i.tob3}  />  </td>

       
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" placeholder={i.hcm3}  />  </td></tr>
<tr>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" placeholder={i.nobo4}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" placeholder={i.tob4}  />  </td>

       

<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" placeholder={i.hcm4}  />  </td></tr>
<tr>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" placeholder={i.nobo5}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" placeholder={i.hcm5}  />  </td></tr>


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
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" placeholder={i.niloticus2}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" placeholder={i.niloticus2}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" placeholder={i.niloticus2}  />  </td>

</tr>

<tr></tr>        <tr>
<td id="table_mini" >  <input  id="mini_box3" type='text' min="0" placeholder={i.niloticus2}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" placeholder={i.niloticus2}  />  </td>
<td id="table_mini" >  <input  id="mini_box3" type='number' min="0" placeholder={i.niloticus2}  />  </td>

</tr>

</table>



{/*--------------------------       HID   ------------------------------*/}
<div style={{display:"none"}} >
  

                       <div style={{height:"20px"}} ></div>  
                <div id="inpthader1_b"  > CAPTURE FISHERIES DATA COLLECTION SHEET </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.Fishery}  />  </div>
                       <div id="inpthader" >  Stratum </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.Stratum} />  </div>
                       <div id="inpthader" >  Location/Fishing Village </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.Location}  />  </div>
                 <div style={{height:"20px"}} ></div>
                 <div id="inpthader1_b"  > VESSEL AND CATCH DETAILS </div>
                       <div id="line" ></div>
                       <div style={{height:"20px"}} ></div>  
    <div id="inpthader" > Type of vessel </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.vessel} />  </div>
 
                       
                       <div id="inpthader" > Gear Type </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.Gear} />  </div>
 
                       
                       <div id="inpthader" > Fishing time </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.Species} />  </div>
                       
                       <div id="inpthader" > Species Caught </div>
                       <div id="form_input_div" > <input  id="form_input" type='text' placeholder={i.Species} />  </div>
 
                         <div id="inpthader" > Total catch </div>
                       <div id="form_input_div" > <input  id="form_input" type='Number' placeholder={i.catche} />  </div>
 
                           <div id="inpthader" > Total Fish consumed </div>
                       <div id="form_input_div" > <input  id="form_input" type='Number' placeholder={i.consumed} />  </div>
 
                           <div id="inpthader" > Fish Caught sold </div>
                       <div id="form_input_div" > <input  id="form_input" type='Number' placeholder={i.Caught} />  </div>
 
                       <div style={{height:"20px"}} ></div>  
                 <div id="inpthader1_b"  > Catch per specie </div>
                 <div style={{height:"10px"}} ></div>  
 
                 <div id="line" ></div>
                       <div style={{height:"20px"}} ></div>  
 
                 <div>
   
                 </div>

</div>

{/*--------------------------       HID   ------------------------------*/}

                       <div style={{height:"20px"}} ></div> 
 
    
      </div>
      </div>
      </div>
      </div>
     )}

        <div id="p_save" onClick={e=> Approv("capturefishr",p)} >
        <div id="save" >Save</div></div>
     
    </div>



{/*----------------------------------- Kapenta catch returns ---------------------------------------------*/}


    <div style={run_view("kapentacatch") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>

              <div id="tog"><span id="spb">Fishery Name:</span> <input placeholder={i.isna} /></div>
              <div id="tog"><span id="spb">Zone/Stratum:</span> <input placeholder={i.zost} /></div>
              <div id="tog"><span id="spb">Minor Stratum:</span> <input placeholder={i.mins} /></div>
              <div id="tog"><span id="spb">Sample Code No:</span> <input placeholder={i.Codegen} /></div>
              <div id="tog"><span id="spb">Location/Fishing Village:</span> <input placeholder={i.lofv} /></div>
              <div id="tog"><span id="spb">Survey day:</span> <input placeholder={i.rurn} /></div>
              <div id="tog"><span id="spb">Survey Round:</span> <input placeholder={i.rurn} /></div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > ASSIGNMENT RECORD </div>
              <div style={{height:"20px"}} ></div>
              <div id="tog"><span id="spb">Name of Enumerator:</span> <input placeholder={i.ssro} /></div>
              <div id="tog"><span id="spb">Name of Quality Controller:</span> <input placeholder={i.noquc} /></div>
              <div id="tog"><span id="spb">Date completed:</span> <input placeholder={i.dtco} /></div>
              <div id="tog"><span id="spb">Date checked:</span> <input placeholder={i.dtch} /></div>
              <div id="tog"><span id="spb">All incoming landings:</span> <input placeholder={i.aila} /></div>
              <div id="tog"><span id="spb">Rig:</span> <input placeholder={i.wtvu1} /></div>
              <div id="tog"><span id="spb">Fibre boat:</span> <input placeholder={i.wtvu2} /></div>
              <div id="tog"><span id="spb">Fibre boat + engine:</span> <input placeholder={i.wtvu3} /></div>
              <div id="tog"><span id="spb">Plank boat:</span> <input placeholder={i.wtvu4} /></div>
              <div id="tog"><span id="spb">Plank boat + engine:</span> <input placeholder={i.wtvu5} /></div>
              <div id="tog"><span id="spb">Metal Boat:</span> <input placeholder={i.wtvu6} /></div>
              <div id="tog"><span id="spb">Metal boat + engine:</span> <input placeholder={i.wtvu7} /></div>
              <div id="tog"><span id="spb">Dugout boat:</span> <input placeholder={i.wtvu8} /></div>
              <div id="tog"><span id="spb">How many crew members were on the boat?:</span> <input placeholder={i.hcmo} /></div>
              <div id="tog"><span id="spb">On average, how many days do you spend fishing in a month?:</span> <input placeholder={i.adsf} /></div>
              <div id="tog"><span id="spb">Fishing Start time:</span> <input placeholder={i.fnt} /></div>
              <div id="tog"><span id="spb">Fishing End time:</span> <input placeholder={i.fet} /></div>
              <div id="tog"><span id="spb">How many light stands did you use?:</span> <input placeholder={i.hols} /></div>
              <div id="tog"><span id="spb">Surface lights:</span> <input placeholder={i.sult} /></div>
              <div id="tog"><span id="spb">Underwater light:</span> <input placeholder={i.unlt} /></div>
              <div id="tog"><span id="spb">How many lights did you use:</span> <input placeholder={i.wtofgea} /></div>
              <div id="tog"><span id="spb">What are the Watts?:</span> <input placeholder={i.hmfishg} /></div>
              <div id="tog"><span id="spb">What type of fishing gear did you use?:</span> <input placeholder={i.wtofgea} /></div>
              <div id="tog"><span id="spb">How many fishing gears did you use?:</span> <input placeholder={i.hmfishg} /></div>
              <div id="tog"><span id="spb">Number of Hauls:</span> <input placeholder={i.numofhul} /></div>
              <div id="tog"><span id="spb">Mesh Size 21:</span> <input placeholder={i.ms21} /></div>
              <div id="tog"><span id="spb">Mesh Size 22:</span> <input placeholder={i.ms22} /></div>
              <div id="tog"><span id="spb">Mesh Size 23:</span> <input placeholder={i.ms23} /></div>
              <div id="tog"><span id="spb">Mesh Size 24:</span> <input placeholder={i.ms24} /></div>
              <div id="tog"><span id="spb">Mesh Size 25:</span> <input placeholder={i.ms25} /></div>
              <div id="tog"><span id="spb">Purse Seine:</span> <input placeholder={i.wtfg} /></div>
              <div id="tog"><span id="spb">Mutobi:</span> <input placeholder={i.hmfg} /></div>
              <div id="tog"><span id="spb">Beach Seine:</span> <input placeholder={i.nohl} /></div>
              <div id="tog"><span id="spb">Mosquito net:</span> <input placeholder={i.mesi} /></div>
              <div id="tog"><span id="spb">Ring net:</span> <input placeholder={i.tone} /></div>
              <div id="tog"><span id="spb">Size (mm):</span> <input placeholder={i.sizn} /></div>
              <div id="tog"><span id="spb">Net Length:</span> <input placeholder={i.ntlt} /></div>
              <div id="tog"><span id="spb">Net Height:</span> <input placeholder={i.ntht} /></div>
              <div id="tog"><span id="spb">Net Diameter:</span> <input placeholder={i.ntdi} /></div>
              <div id="tog"><span id="spb">Kapenta Weight:</span> <input placeholder={i.tofk} /></div>
              <div id="tog"><span id="spb">Chisense Weight:</span> <input placeholder={i.tofc} /></div>
              <div id="tog"><span id="spb">By-Catch Weight:</span> <input placeholder={i.tofb} /></div>
              <div id="tog"><span id="spb">List of Other By-catch:</span> <input placeholder={i.lofb} /></div>
              <div id="tog"><span id="spb">What is the weight of the fish in kgs?:</span> <input placeholder={i.wwof} /></div>
              <div id="tog"><span id="spb">How many fishes have been caught?:</span> <input placeholder={i.hofc} /></div>



         </div>

        <div id="p_save" onClick={e=> Approv("kapentacatch",p)} >
        <div id="save" >Save</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>

    
{/*----------------------------------- Retail market data ---------------------------------------------*/}


    <div style={run_view("retailmarketdata") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > VESSEL AND CATCH DETAILS </div>
              <div style={{height:"20px"}} ></div>
              
        <div id="tog"><span id="spb">Name of Officer:</span><input placeholder={i.nof} /> </div>
        <div id="tog"><span id="spb">Fishery Name/ Aquaculture research station:</span><input placeholder={i.Fisheryname} /> </div>
        <div id="tog"><span id="spb">Zone/Stratum:</span><input placeholder={i.Zone} /> </div>
        <div id="tog"><span id="spb">Location/Fishing Village:</span><input placeholder={i.Village} /> </div>
        
        
        <div id="tog"><span id="spb">Tray of Eggs:</span><input placeholder={i.p21} /> </div>
        <div id="tog"><span id="spb">Broiler Chickens - live (each):</span><input placeholder={i.p22} /> </div>
        <div id="tog"><span id="spb">Village Chickens - live (each):</span><input placeholder={i.p23} /> </div>
        <div id="tog"><span id="spb">Dressed Broilers/Kg:</span><input placeholder={i.p24} /> </div>
        <div id="tog"><span id="spb">Culled Layers (each):</span><input placeholder={i.p25} /> </div>
        <div id="tog"><span id="spb">Day old Chick Broiler (each):</span><input placeholder={i.p26} /> </div>
        <div id="tog"><span id="spb">Day old Chick Layer (each):</span><input placeholder={i.p27} /> </div>
        <div id="tog"><span id="spb">Others, specify (Poultry/Products):</span><input placeholder={i.p29} /> </div>
        
        <div id="tog"><span id="spb">Beef Mixed cut/Kg:</span><input placeholder={i.p31} /> </div>
        <div id="tog"><span id="spb">Beef Offals/Kg:</span><input placeholder={i.p32} /> </div>
        <div id="tog"><span id="spb">Pork chops/Kg:</span><input placeholder={i.p33} /> </div>
        <div id="tog"><span id="spb">Beef Steak/Kg:</span><input placeholder={i.p34} /> </div>
        <div id="tog"><span id="spb">Beef Hooves/Kg:</span><input placeholder={i.p35} /> </div>
        <div id="tog"><span id="spb">Live Goat (≥20Kg):</span><input placeholder={i.p36} /> </div>
        <div id="tog"><span id="spb">Live Pig (≥60Kg):</span><input placeholder={i.p37} /> </div>
        <div id="tog"><span id="spb">Cattle:</span><input placeholder={i.p38a} /> </div>
        <div id="tog"><span id="spb">Oxen:</span><input placeholder={i.p3c} /> </div>
        <div id="tog"><span id="spb">Bull:</span><input placeholder={i.p38d} /> </div>
        <div id="tog"><span id="spb">Cow:</span><input placeholder={i.p39} /> </div>
        <div id="tog"><span id="spb">Steer:</span><input placeholder={i.p12} /> </div>
        <div id="tog"><span id="spb">Others, specify (Livestock/Products):</span><input placeholder={i.p13} /> </div>
        
        <div id="tog"><span id="spb">UHT Milk/litre:</span><input placeholder={i.p19} /> </div>
        <div id="tog"><span id="spb">Sour Milk/litre:</span><input placeholder={i.p41} /> </div>
        <div id="tog"><span id="spb">Others, specify (Dairy):</span><input placeholder={i.p42} /> </div>
        {/* Fish/Products */}
        <div id="tog"><span id="spb">Fresh bream/Kg:</span><input placeholder={i.p43} /> </div>
        <div id="tog"><span id="spb">Dry kapenta/MEDA:</span><input placeholder={i.p44} /> </div>
        <div id="tog"><span id="spb">Horse Mackerel/Kg:</span><input placeholder={i.p45} /> </div>
        <div id="tog"><span id="spb">Buka buka/Kg:</span><input placeholder={i.p49} /> </div>
        <div id="tog"><span id="spb">Fresh kapenta/Kg:</span><input placeholder={i.p51} /> </div>
        <div id="tog"><span id="spb">Others, specify (Fish/Products):</span><input placeholder={i.p61} /> </div>
        
        {/* Fish Seed */}
        <div id="tog"><span id="spb">Fingerling (each):</span><input placeholder={i.p62} /> </div>
        
        {/* Broiler Feed */}
        <div id="tog"><span id="spb">Starter/50Kg:</span><input placeholder={i.p63} /> </div>
        <div id="tog"><span id="spb">Grower/50Kg:</span><input placeholder={i.p63} /> </div>
        <div id="tog"><span id="spb">Finisher/50Kg:</span><input placeholder={i.p63} /> </div>
        <div id="tog"><span id="spb">Others, specify (Broiler Feed):</span><input placeholder={i.p63} /> </div>
        
        {/* Layer Mash Feed */}
        <div id="tog"><span id="spb">Starter/50Kg:</span><input placeholder={i.p69} /> </div>
        <div id="tog"><span id="spb">Grower/50Kg:</span><input placeholder={i.p71} /> </div>
        <div id="tog"><span id="spb">Finisher/50Kg:</span><input placeholder={i.p72} /> </div>
        
        {/* Pig Feed */}
        <div id="tog"><span id="spb">Pre starter/50Kg:</span><input placeholder={i.p81} /> </div>
        <div id="tog"><span id="spb">Starter/50Kg:</span><input placeholder={i.p82} /> </div>
        <div id="tog"><span id="spb">Grower/50Kg:</span><input placeholder={i.p83} /> </div>
        <div id="tog"><span id="spb">Finisher/50Kg:</span><input placeholder={i.p84} /> </div>
        
        {/* Fish Feed */}
        <div id="tog"><span id="spb">Pre starter/25Kg:</span><input placeholder={i.p91} /> </div>
        <div id="tog"><span id="spb">Starter/25Kg:</span><input placeholder={i.p92} /> </div>
        <div id="tog"><span id="spb">Grower/25Kg:</span><input placeholder={i.p93} /> </div>
        <div id="tog"><span id="spb">Finisher/25Kg:</span><input placeholder={i.p94} /> </div>





         </div>
         
        <div id="p_save" onClick={e=> Approv("retailmarketdata",p)} >
        <div id="save" >Save</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>
{/*--------------------------------------------------------------------------------*/}


{/*----------------------------------- Human Nutrition ---------------------------------------------*/}


    <div style={run_view("humannutrition") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Reporting Period </div>
              <div style={{height:"20px"}} ></div>
               <div id="tog"> <span id="spb">From:</span> <input placeholder={i.fPeriod} /> </div>
               <div id="tog"> <span id="spb">to:</span> <input placeholder={i.tPeriod} /> </div>
              <div id="tog"> <span id="spb">Adult Female (Above 35):</span> <input placeholder={i.af} /> </div>
               <div id="tog"> <span id="spb">Adult male (Above 35):</span> <input placeholder={i.am} /> </div>
               <div id="tog"> <span id="spb">Youth Female (18 - 35):</span> <input placeholder={i.yf} /> </div>
               <div id="tog"> <span id="spb">Youth Male (18 - 35):</span> <input placeholder={i.ym} /> </div>
               <div id="tog"> <span id="spb">Pregnant Women:</span> <input placeholder={i.pw} /> </div>
               <div id="tog"> <span id="spb">Breastfeeding Women:</span> <input placeholder={i.bw} /> </div>
               <div id="tog"> <span id="spb">children under 2 years:</span> <input placeholder={i.cu} /> </div>
               <div id="tog"> <span id="spb">Marketing Officer's Name:</span> <input placeholder={i.mon} /> </div>

         </div>
         
        <div id="p_save" onClick={e=> Approv("humannutrition",p)} >
        <div id="save" >Save</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>

    
{/*----------------------------------- Staffing ---------------------------------------------*/}


    <div style={run_view("staffing") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>
              <div id="tog"> <span id="spb">From:</span> <input placeholder={i.fry} /> </div>
              <div id="tog"> <span id="spb">to:</span> <input placeholder={i.toy} /> </div>
              <div id="tog"> <span id="spb">Facility Type:</span> <input placeholder={i.ft} /> </div>
              <div id="tog"> <span id="spb">Is Facility Titled ?:</span> <input placeholder={i.ift} /> </div>
              <div id="tog"> <span id="spb">Name of Facility:</span> <input placeholder={i.fas} /> </div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Number of Staff </div>
              <div style={{height:"20px"}} ></div>
              
              <div id="tog"> <span id="spb">Approved Establishment Register (ER):</span> <input placeholder={i.Approved} /> </div>
              <div id="tog"> <span id="spb">Number of Positions on Payroll:</span> <input placeholder={i.nopop} /> </div>
              <div id="tog"> <span id="spb">Number of Posts Filled (PF):</span> <input placeholder={i.nopf} /> </div>
              <div id="tog"> <span id="spb">Variance (ER - PF):</span> <input placeholder={i.vari} /> </div>
              <div id="tog"> <span id="spb">Number on Vacational leave:</span> <input placeholder={i.noval} /> </div>
              <div id="tog"> <span id="spb">Number on Study leave:</span> <input placeholder={i.nos} /> </div>
              <div id="tog"> <span id="spb">Number on Unpaid leave:</span> <input placeholder={i.noplev} /> </div>
              
              <div id="tog"> <span id="spb">Remarks:</span> <input placeholder={i.rmk} /> </div>


         </div>

        <div id="p_save" onClick={e=> Approv("staffing",p)} >
        <div id="save" >Save</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>
{/*-----------------------------------  Transport  ---------------------------------------------*/}


    <div style={run_view("transport") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Reporting Period </div>
              <div style={{height:"20px"}} ></div>
              <div id="tog"> <span id="spb">Date:</span> <input placeholder={i.Date} /> </div>
              <div id="tog"> <span id="spb">From:</span> <input placeholder={i.Runner} /> </div>
              <div id="tog"> <span id="spb">to:</span> <input placeholder={i.Runnernd} /> </div>


              <div id="tog"> <span id="spb">Facility Type:</span> <input placeholder={i.ftp} /> </div>
              <div id="tog"> <span id="spb">Other (specify):</span> <input placeholder={i.opro} /> </div>                

              <div id="tog"> <span id="spb">Motor vehicle (Runner):</span> <input placeholder={i.mov} /> </div>
              <div id="tog"> <span id="spb">Motor vehicle (Non-Runner):</span> <input placeholder={i.movr} /> </div>                

              <div id="tog"> <span id="spb">Motor Bikes (Runner):</span> <input placeholder={i.mob} /> </div>
              <div id="tog"> <span id="spb">Motor Bikes (Non-Runner):</span> <input placeholder={i.mobr} /> </div>                

              <div id="tog"> <span id="spb">Trucks (Runner):</span> <input placeholder={i.trk} /> </div>
              <div id="tog"> <span id="spb">Trucks (Non-Runner):</span> <input placeholder={i.trkr} /> </div>                

              <div id="tog"> <span id="spb">Boats (Runner):</span> <input placeholder={i.bot} /> </div>
              <div id="tog"> <span id="spb">Boats (Non-Runner):</span> <input placeholder={i.botr} /> </div>                

              <div id="tog"> <span id="spb">Bicycles (Runner):</span> <input placeholder={i.byc} /> </div>
              <div id="tog"> <span id="spb">Bicycles (Non-Runner):</span> <input placeholder={i.bycr} /> </div>                

              <div id="tog"> <span id="spb">Tractors (Runner):</span> <input placeholder={i.trc} /> </div>
              <div id="tog"> <span id="spb">Tractors (Non-Runner):</span> <input placeholder={i.trcr} /> </div>                

              <div id="tog"> <span id="spb">Other Transport:</span> <input placeholder={i.oth} /> </div>
              <div id="tog"> <span id="spb">Other Transport (specify):</span> <input placeholder={i.Runner} /> </div>                

              <div id="tog"> <span id="spb">Remarks:</span> <input placeholder={i.Comment} /> </div>

         </div>

        <div id="p_save" onClick={e=> Approv("staffing",p)} >
        <div id="save" >Save</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>

{/*----------------------------------- Capital projects ---------------------------------------------*/}


    <div style={run_view("capitalprojects") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >
    
           <div id="form_header" >Capital projects</div>
    <div id="dual_form" >
    
    
    <div id="form_dyn" >
    
    <div id="div_sep" >
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>
    
    
    <div id="inpthader" >Type of project</div>
    <div id="form_input_div" > <input id="form_input" type='text' placeholder={i.Typeofproject}  />  </div>
    <div id="inpthader" >Funder</div>
    <div id="form_input_div" > <input id="form_input" type='text' placeholder={i.Funder}  />  </div>
    <div id="inpthader" >Amount approved</div>
    <div id="form_input_div" > <input id="form_input" type='text' placeholder={i.Amountapproved}  />  </div>
    <div id="inpthader" >Amount disbursed</div>
    <div id="form_input_div" > <input id="form_input" type='text' placeholder={i.Amountdisbursed}  />  </div>
    <div id="inpthader" >Status (Complete, Not-complete)</div>
    <div id="form_input_div" > <input id="form_input" type='text' placeholder={i.Status}  />  </div>
       <div style={{height:"15px"}} ></div>
    <div id="inpthader" >Remarks</div>
    <div id="form_input_div2" > <textarea id="form_input2" type='text' placeholder={i.Remarks} />  </div>
    
    </div>
    <div style={{height:"20px"}} ></div>
    
    </div>
    </div>
    
        <div id="p_save" onClick={e=> Approv("feedproductionreport",p)} >
        <div id="save" >Save</div></div>
    
      </div>
     )}
     
    </div>

{/*----------------------------------- Feed Production Report ---------------------------------------------*/}


    <div style={run_view("feedproductionreport") } >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=>p.setup_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[spread].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >



  
      <div id="inpthader"  >Name Of Company</div>
      <div id="form_input_div" > <input     id="form_input" type='text' placeholder={i.noc}  />  </div>
      <div id="inpthader"  >Contact</div>
      <div id="form_input_div" > <input     id="form_input" type='text' placeholder={i.cont}  />  </div>
                  <div id="inpthader"  >TPIN </div>
      <div id="form_input_div" > <input     id="form_input" type='text' placeholder={i.tpin}  />  </div>
            <div id="inpthader"  >PACRA </div>
      <div id="form_input_div" > <input     id="form_input" type='text' placeholder={i.prcra}  />  </div>
      <div ></div>
  
          <div style={{height:"20px"}} ></div>
          
      <div id="inpthader1_b"  >Feed Type</div>
      <div id="line" ></div>
      <div ></div>


      
      <div  id="ch_option"> <input  name="ftype" type='checkbox' placeholder={i.caf}  /> Cattle Feed </div>
      <div  id="ch_option"> <input  name="ftype" type='checkbox' placeholder={i.shp}  /> Sheep/Goats Feed </div>
      <div  id="ch_option"> <input  name="ftype" type='checkbox' placeholder={i.pig}  /> Pigs Feed </div>
     <div  id="ch_option">  <input  name="ftype" type='checkbox' placeholder={i.broi}  /> Broilers Feed </div>
      <div  id="ch_option"> <input  name="ftype" type='checkbox' placeholder={i.lay}  /> Layers Feed </div>
      <div  id="ch_option"> <input  name="ftype" type='checkbox' placeholder={i.fih}  /> Fish Feed </div>
      <div ></div>

<div>

          <div style={{height:"20px"}} ></div>


      <select   id="form_pulldown" >
            <option value="">select</option> 
            <option value="Starter">Starter</option> 
            <option value="Grower">Grower</option> 
            <option value="Finisher">Finisher</option> 
            </select ></div>

<div>
            <select  id="form_pulldown" >
            <option value="">select</option> 
            <option value="Starter">Starter</option> 
            <option value="Grower">Grower</option> 
            <option value="Layers Mash">Layers Mash</option> 
            <option value="other">others(specify)</option> 
            </select ></div>


            <div id="form_input_div">  <input  id="form_input" type='text' placeholder={i.noc}  />  </div>


            <div id="inpthader"  >Pricing  </div>
      <div id="form_input_div" > <input     id="form_input" type='number' min="0" placeholder={i.prc}  />  </div>
            <div id="inpthader"  >Production Capacity (Mt)</div>
      <div id="form_input_div" > <input     id="form_input" type='text' placeholder={i.prod}  />  </div>
      <div id="inpthader"  >Local Sales (Mt)</div>
      <div id="form_input_div" > <input     id="form_input" type='text' placeholder={i.lsales}  />  </div>
      <div id="inpthader"  >Exports (Mt)</div>
      <div id="form_input_div" > <input     id="form_input" type='text' placeholder={i.exp}  />  </div>
      <div id="inpthader"  >Comments</div>
      <div id="form_input_div2" > <textarea    id="form_input2" type='text' placeholder={i.cmt} />  </div>

</div>












        <div id="p_save" onClick={e=> Approv("feedproductionreport",p)} >
        <div id="save" >Save</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>


{/*-----------------------------------  End  ---------------------------------------------*/}






      </div> 
          </div>
  )
}

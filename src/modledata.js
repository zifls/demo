import React, {useState,useRef,useEffect} from 'react'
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


export default function Modata(p) {

const [screen, setscreen] = useState(1)
const [userpop, setuserpop] = useState(1)
const [userbtt, setuserbtt] = useState(0)
const [modst, setmodst] = useState(0)
const [sindex, setsindex] = useState("0")
const [popi, setpopi] = useState(0)
const [msg, setmsg] = useState(0)
const [tuData, settuData] = useState({})
const [userData, setuserData] = useState([])
const [post, setpost] = useState([])
const [mhd, setmhd] = useState("")
const [cr_, scr_] = useState(0)
const [i, setTset] = useState([])



const pod1 = {
  constapproival:p.uMap.Cons,
  wardapproival:"approved",
  AP_ward:p.my_e,
  editable:"n",
}
const pod2 = {
  distapproval:p.uMap.District,
  constapproival:"approved",
  AP_Cons:p.my_e,
  editable:"n",
}
const pod3 = {
  Provienceapproval:p.uMap.Province,
  distapproval:"approved",
  AP_District:p.my_e,
  editable:"n",
}
const pod4 = {
  wardapproival:p.uMap.w, 
  Provienceapproval:"approved",
  AP_Province:p.my_e,
  editable:"n",
}

function Approv(i,x) {
  if(p.uMap.w.substring(0, 8) !== "approved"){ const updated_obj = { ...p.uMap, ...pod1,}; ApprovX(i,updated_obj,1) }
  else if(p.uMap.constapproival.substring(0, 8) !== "approved"){ const updated_obj = { ...p.uMap, ...pod2,}; ApprovX(i,updated_obj,2) }
  else if(p.uMap.distapproval.substring(0, 8) !== "approved"){ const updated_obj = { ...p.uMap, ...pod3,}; ApprovX(i,updated_obj,3) }
  else if(p.uMap.Provienceapproval.substring(0, 8) !== "approved"){ const updated_obj = { ...p.uMap, ...pod4,}; ApprovX(i,updated_obj,4) }
}


function ucit_w() {
  const u_obl = p.uMap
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
  W_Admin:p.my_e,
  Province:p.uMap.Province,
  District:p.uMap.District,
  Cons:p.uMap.Cons,
  w:p.uMap.w,
  email:p.uMap.email,
  id:p.uMap.id
}



function reme(i) { if(modst===i){setmodst(0)}else{setmodst(i)} }
function mod(i) {if(modst===i){return({display:'block'})}else{return({display:'none'})}}
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function form(i){ if(p.m_scr===i){return({display:"block"})}else{return({display:"none"})} }


 function cck() {
  axios.post("https://zmdb.onrender.com/appr/con",{constapproival:p.uMap.Cons})
  .then(function (res){  if(JSON.stringify(res.data)==="[]"){cad()}else{} })
  .catch(function (error) {  });
 } 

 function cad() {
  axios.post("https://zmdb.onrender.com/appr/add",cpost)
  .then(function (res){  })
  .catch(function (error) {  });
 } 

function ApprovX(i,x,m) { 
  p.setpopi(4);axios.post("https://zmdb.onrender.com/"+i+"/up",x)
  .then(function (res){ ram(m);cck();p.setsub_scr(33);p.setpopi(0) }).catch(function (error) {  });
} 



function ram(i) {
      if(i === 1){ p.g_multiplex(p.c_temp)   }
 else if(i === 2){ p.gc_multiplex(p.c_temp)  }
 else if(i === 3){ p.gd_multiplex(p.c_temp)  }
 else if(i === 4){ p.gp_multiplex(p.c_temp)  }
}                             

function trc(i) {if(JSON.stringify(i)==="[]"){return("0")}else{return(i)} }
function _Ts(i) { if(i!=""){ return({display:"block"}) }else{ return({display:"none"})} }
function _Tsc(i,c) { if(i===c){ return({display:"block"}) }else{ return({display:"none"})} }


function form(i){ if( p.w===i ){return({display:"block"})}else{return({display:"none"})} }

function Modulereport(i,x,s,j) {
  return(
   <tr id="hover_c" onClick={e=> {p.setsub_scr(33);setmhd(i);scr_(j)}}>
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







function run_ward(x) {
  if([p.uMap].some(i=> i.node === x)){return({display:'block'})}else{return({display:'none'})}
}
  return (
    <div>
      
      <div style={{display:"none"}} >{JSON.stringify(ucit_w())}</div>


          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>


{/*----------------------------------- Vaccineproduction ---------------------------------------------*/}

    <div style={run_ward("vacineproduction")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
              
              


<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
               {/*>>>>>>>>>>>>>*/}  <div id="togx" style={{paddingTop:"20px"}} > <center> <span id="spb" > Vacineproduction </span> </center> </div>
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>
                        
                        <div style={{height:"20px"}} ></div>
                        <div id="tog" > <span id="spb" >Name of facility:</span>{i.nof} </div>
              <div id="tog" > <span id="spb" >Name of Livestock Assistant/Veterinary Assistant</span>{i.NameofLivestock} </div>
              <div id="tog" > <span id="spb" >Gender:</span>{i.Gender} </div>    
              <div id="tog" > <span id="spb" >ID (NRC):</span> {i.idnrc} </div>
              <div id="tog" > <span id="spb" >Contact Number:</span> {i.contact} </div>
              <div id="tog" > <span id="spb" >Management diseases:</span>{i.grc} </div>


<div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Vaccines Produced </div>
              <div style={{height:"20px"}} ></div>
              <div id="tog" > <span id="spb" >Name of Vaccine:</span> {i.NameofVaccine} </div>
              <div id="tog" > <span id="spb" >Number of vaccines produced:</span> {i.Numberofvaccines} </div>
              <div id="tog" > <span id="spb" >Number Issued out:</span> {i.NumberIssued} </div>
              <div id="tog" > <span id="spb" >Number used:</span> {i.Numberused} </div>
              <div id="tog" > <span id="spb" >Number Wasted:</span> {i.NumberWasted} </div>
<div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Vaccines Imported </div>
              <div style={{height:"20px"}} ></div>
              <div id="tog" > <span id="spb" >Name of Vaccine Imported:</span> {i.NameofVaccinei} </div>
              <div id="tog" > <span id="spb" >Number of vaccines imported:</span> {i.Numberofvaccinesp} </div>
              <div id="tog" > <span id="spb" >Number Issued out:</span> {i.NameofLivestockio}  </div>
              <div id="tog" > <span id="spb" >Number used:</span> {i.NumberIssuedi} </div>
              <div id="tog" > <span id="spb" >Number Wasted:</span> {i.NumberWastedi} </div>


         </div>
                        
          <div id="p_save" onClick={e=> Approv("vacineproduction",p)} >
        <div id="save" >Approve</div></div>
                        
      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>


{/*----------------------------------  livestockpopulation  ----------------------------------------------*/}


    <div style={run_ward("livestockpopulation")} >
          <div id="Overcover_centralizer2" style={_flashload(102)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
              
               

<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
    <div id="set10" >

          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
               {/*>>>>>>>>>>>>>*/}  <div id="togx" style={{paddingTop:"20px"}} > <center> <span id="spb" > Livestock population </span> </center> </div>
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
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
          <div id="tog" style={_Ts(i.Bulls)} > <span id="spb" >Bulls:</span>{i.Bulls} </div>
          <div id="tog" style={_Ts(i.Milking)} > <span id="spb" >Milking cows:</span>{i.Milking} </div>
          <div id="tog" style={_Ts(i.Steers)} > <span id="spb" >Steers:</span>{i.Steers} </div>
          <div id="tog" style={_Ts(i.Heifers)} > <span id="spb" >Heifers:</span>{i.Heifers} </div>
          <div id="tog" style={_Ts(i.Malecalves)} > <span id="spb" >Male calves:</span>{i.Malecalves} </div>
          <div id="tog" style={_Ts(i.Femalecalves)} > <span id="spb" >Female calves:</span>{i.Femalecalves} </div>
          <div id="tog" style={_Ts(i.motality)} > <span id="spb" >Mortality:</span>{i.motality} </div>


        <div id="inpthader1_b"  > Beef </div>
              <div style={{height:"20px"}} ></div>
          <div id="tog" style={_Ts(i.Bullsx)} > <span id="spb" >Bulls:</span>{i.Bullsx} </div>
          <div id="tog" style={_Ts(i.Oxen)} > <span id="spb" >Oxen:</span>{i.Oxen} </div>
          <div id="tog" style={_Ts(i.Cows)} > <span id="spb" >Cows:</span>{i.Cows} </div>
          <div id="tog" style={_Ts(i.Steersx)} > <span id="spb" >Steers:</span>{i.Steersx} </div>
          <div id="tog" style={_Ts(i.Heifersx)} > <span id="spb" >Heifers:</span>{i.Heifersx} </div>
          <div id="tog" style={_Ts(i.Malecalvesx)} > <span id="spb" >Male calves:</span>{i.Malecalvesx} </div>
          <div id="tog" style={_Ts(i.Femalecalvesx)} > <span id="spb" >Female calves:</span>{i.Femalecalvesx} </div>
          <div id="tog" style={_Ts(i.motalityx)} > <span id="spb" >Mortality:</span>{i.motalityx} </div>

          
        <div id="inpthader1_b"  > Goats </div>
              <div style={{height:"20px"}} ></div>
              
              <table >
           
          <tr style={_Ts(i.goatgender1)}>    
          <td><div id="tog" style={_Ts(i.goatgender1)} > <span id="spb" >Goats sex:</span>{i.goatgender1} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed1)} > <span id="spb" >breed:</span>{i.goatbreed1} </div></td>
          <td><div id="tog" style={_Ts(i.goat1)} > <span id="spb" >Number:</span>{i.goat1} </div></td>
</tr> 
          <tr style={_Ts(i.goatgender2)}>
          <td><div id="tog" style={_Ts(i.goatgender2)} > <span id="spb" >Goats sex:</span>{i.goatgender2} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed2)} > <span id="spb" >breed:</span>{i.goatbreed2} </div></td>
          <td><div id="tog" style={_Ts(i.goat2)} > <span id="spb" >Number:</span>{i.goat2} </div></td>
</tr>
          <tr style={_Ts(i.goatgender3)}>
          <td><div id="tog" style={_Ts(i.goatgender3)} > <span id="spb" >Goats sex:</span>{i.goatgender3} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed3)} > <span id="spb" >breed:</span>{i.goatbreed3} </div></td>
          <td><div id="tog" style={_Ts(i.goat3)} > <span id="spb" >Number:</span>{i.goat3} </div></td>
</tr>
          <tr style={_Ts(i.goatgender5)}>
          <td><div id="tog" style={_Ts(i.goatgender4)} > <span id="spb" >Goats sex:</span>{i.goatgender4} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed4)} > <span id="spb" >breed:</span>{i.goatbreed4} </div></td>
          <td><div id="tog" style={_Ts(i.goat4)} > <span id="spb" >Number:</span>{i.goat4} </div></td>
</tr>
          <tr style={_Ts(i.goatgender1)}>
          <td><div id="tog" style={_Ts(i.goatgender5)} > <span id="spb" >Goats sex:</span>{i.goatgender5} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed5)} > <span id="spb" >breed:</span>{i.goatbreed5} </div></td>
          <td><div id="tog" style={_Ts(i.goat5)} > <span id="spb" >Number:</span>{i.goat5} </div></td>
</tr>
          <tr style={_Ts(i.goatgender6)}>
          <td><div id="tog" style={_Ts(i.goatgender6)} > <span id="spb" >Goats sex:</span>{i.goatgender6} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed6)} > <span id="spb" >breed:</span>{i.goatbreed6} </div></td>
          <td><div id="tog" style={_Ts(i.goat6)} > <span id="spb" >Number:</span>{i.goat6} </div></td>
          </tr>
          <tr style={_Ts(i.goatgender7)}>
          <td><div id="tog" style={_Ts(i.goatgender7)} > <span id="spb" >Goats sex:</span>{i.goatgender7} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed7)} > <span id="spb" >breed:</span>{i.goatbreed7} </div></td>
          <td><div id="tog" style={_Ts(i.goat7)} > <span id="spb" >Number:</span>{i.goat7} </div></td>
</tr>
          <tr style={_Ts(i.goatgender8)}>
          <td><div id="tog" style={_Ts(i.goatgender8)} > <span id="spb" >Goats sex:</span>{i.goatgender8} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed8)} > <span id="spb" >breed:</span>{i.goatbreed8} </div></td>
          <td><div id="tog" style={_Ts(i.goat8)} > <span id="spb" >Number:</span>{i.goat8} </div></td>
</tr>
          <tr style={_Ts(i.goatgender9)}>
          <td><div id="tog" style={_Ts(i.goatgender9)} > <span id="spb" >Goats sex:</span>{i.goatgender9} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed9)} > <span id="spb" >breed:</span>{i.goatbreed9} </div></td>
          <td><div id="tog" style={_Ts(i.goat9)} > <span id="spb" >Number:</span>{i.goat9} </div></td>
</tr>
          <tr style={_Ts(i.goatgender10)}>
          <td><div id="tog" style={_Ts(i.goatgender10)} > <span id="spb" >Goats sex:</span>{i.goatgender10} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed10)} > <span id="spb" >breed:</span>{i.goatbreed10} </div></td>
          <td><div id="tog" style={_Ts(i.goat10)} > <span id="spb" >Number:</span>{i.goat10} </div></td>
</tr>
          <tr style={_Ts(i.goatgender11)}>
          <td><div id="tog" style={_Ts(i.goatgender11)} > <span id="spb" >Goats sex:</span>{i.goatgender11} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed11)} > <span id="spb" >breed:</span>{i.goatbreed11} </div></td>
          <td><div id="tog" style={_Ts(i.goat11)} > <span id="spb" >Number:</span>{i.goat11} </div></td>
</tr>
          <tr style={_Ts(i.goatgender12)}>
          <td><div id="tog" style={_Ts(i.goatgender12)} > <span id="spb" >Goats sex:</span>{i.goatgender12} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed12)} > <span id="spb" >breed:</span>{i.goatbreed12} </div></td>
          <td><div id="tog" style={_Ts(i.goat12)} > <span id="spb" >Number:</span>{i.goat12} </div></td>
          </tr>
          
              </table>

          
        <div id="inpthader1_b"  > Pig </div>
        <table>
          <tr style={_Ts(i.pigtgender1)}>
            <td><div id="tog" style={_Ts(i.pigtgender1)} > <span id="spb" >sex:</span>{i.pigtgender1} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed1)} > <span id="spb" >breed:</span>{i.pigtbreed1} </div></td>
            <td><div id="tog" style={_Ts(i.pig1)} > <span id="spb" >Number:</span>{i.pigt1} </div></td>
          </tr>

          <tr style={_Ts(i.pigtgender2)}>
            <td><div id="tog" style={_Ts(i.pigtgender2)} > <span id="spb" >sex:</span>{i.pigtgender2} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed2)} > <span id="spb" >breed:</span>{i.pigtbreed2} </div></td>
            <td><div id="tog" style={_Ts(i.pig2)} > <span id="spb" >Number:</span>{i.pigt2} </div></td>
          </tr>

          <tr  style={_Ts(i.pigtgender2)}>
            <td><div id="tog" style={_Ts(i.pigtgender2)} > <span id="spb" >sex:</span>{i.pigtgender2} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed2)} > <span id="spb" >breed:</span>{i.pigtbreed2} </div></td>
            <td><div id="tog" style={_Ts(i.pig2)} > <span id="spb" >Number:</span>{i.pigt2} </div></td>
          </tr>

          <tr  style={_Ts(i.pigtgender3)}>
            <td><div id="tog" style={_Ts(i.pigtgender3)} > <span id="spb" >sex:</span>{i.pigtgender3} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed3)} > <span id="spb" >breed:</span>{i.pigtbreed3} </div></td>
            <td><div id="tog" style={_Ts(i.pig3)} > <span id="spb" >Number:</span>{i.pigt3} </div></td>
          </tr>
          <tr style={_Ts(i.pigtgender4)}>
            <td><div id="tog" style={_Ts(i.pigtgender4)} > <span id="spb" >sex:</span>{i.pigtgender4} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed4)} > <span id="spb" >breed:</span>{i.pigtbreed4} </div></td>
            <td><div id="tog" style={_Ts(i.pig4)} > <span id="spb" >Number:</span>{i.pigt4} </div></td>
          </tr>
          <tr style={_Ts(i.pigtgender5)}>
            <td><div id="tog" style={_Ts(i.pigtgender5)} > <span id="spb" >sex:</span>{i.pigtgender5} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed5)} > <span id="spb" >breed:</span>{i.pigtbreed5} </div></td>
            <td><div id="tog" style={_Ts(i.pig5)} > <span id="spb" >Number:</span>{i.pigt5} </div></td>
          </tr>
          <tr style={_Ts(i.pigtgender6)}>
            <td><div id="tog" style={_Ts(i.pigtgender6)} > <span id="spb" >sex:</span>{i.pigtgender6} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed6)} > <span id="spb" >breed:</span>{i.pigtbreed6} </div></td>
            <td><div id="tog" style={_Ts(i.pig6)} > <span id="spb" >Number:</span>{i.pigt6} </div></td>
          </tr>
          <tr style={_Ts(i.pigtgender7)}>
            <td><div id="tog" style={_Ts(i.pigtgender7)} > <span id="spb" >sex:</span>{i.pigtgender7} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed7)} > <span id="spb" >breed:</span>{i.pigtbreed7} </div></td>
            <td><div id="tog" style={_Ts(i.pig7)} > <span id="spb" >Number:</span>{i.pigt7} </div></td>
          </tr>
          <tr style={_Ts(i.pigtgender8)}>
            <td><div id="tog" style={_Ts(i.pigtgender8)} > <span id="spb" >sex:</span>{i.pigtgender8} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed8)} > <span id="spb" >breed:</span>{i.pigtbreed8} </div></td>
            <td><div id="tog" style={_Ts(i.pig8)} > <span id="spb" >Number:</span>{i.pigt8} </div></td>
          </tr>
          <tr  style={_Ts(i.pigtgender8)}>
            <td><div id="tog" style={_Ts(i.pigtgender8)} > <span id="spb" >sex:</span>{i.pigtgender8} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed8)} > <span id="spb" >breed:</span>{i.pigtbreed8} </div></td>
            <td><div id="tog" style={_Ts(i.pig8)} > <span id="spb" >Number:</span>{i.pigt8} </div></td>
          </tr>
          <tr  style={_Ts(i.pigtgender9)}>
            <td><div id="tog" style={_Ts(i.pigtgender9)} > <span id="spb" >sex:</span>{i.pigtgender9} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed9)} > <span id="spb" >breed:</span>{i.pigtbreed9} </div></td>
            <td><div id="tog" style={_Ts(i.pig9)} > <span id="spb" >Number:</span>{i.pigt9} </div></td>
          </tr>
          <tr style={_Ts(i.pigtgender10)}>
            <td><div id="tog" style={_Ts(i.pigtgender10)} > <span id="spb" >sex:</span>{i.pigtgender10} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed10)} > <span id="spb" >breed:</span>{i.pigtbreed10} </div></td>
            <td><div id="tog" style={_Ts(i.pig10)} > <span id="spb" >Number:</span>{i.pigt10} </div></td>
          </tr>
          <tr style={_Ts(i.pigtgender11)}>
            <td><div id="tog" style={_Ts(i.pigtgender11)} > <span id="spb" >sex:</span>{i.pigtgender11} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed11)} > <span id="spb" >breed:</span>{i.pigtbreed11} </div></td>
            <td><div id="tog" style={_Ts(i.pig11)} > <span id="spb" >Number:</span>{i.pigt11} </div></td>
          </tr>
          <tr style={_Ts(i.pigtgender12)}>
            <td><div id="tog" style={_Ts(i.pigtgender12)} > <span id="spb" >sex:</span>{i.pigtgender12} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed12)} > <span id="spb" >breed:</span>{i.pigtbreed12} </div></td>
            <td><div id="tog" style={_Ts(i.pig12)} > <span id="spb" >Number:</span>{i.pigt12} </div></td>
          </tr>
        </table>
              <div style={{height:"20px"}} ></div>

          

        <div id="inpthader1_b"  > Poultry </div>
              <div style={{height:"20px"}} ></div>
          <div id="tog" style={_Ts(i.broilers)} > <span id="spb" >Broilers:</span>{i.broilers} </div>
          <div id="tog" style={_Ts(i.villchik)} > <span id="spb" >Village chickens:</span>{i.villchik} </div>
          <div id="tog" style={_Ts(i.lay)} > <span id="spb" >Layears:</span>{i.lay} </div>
          <div id="tog" style={_Ts(i.guinef)} > <span id="spb" >Guinea fowls:</span>{i.guinef} </div>
          <div id="tog" style={_Ts(i.turk)} > <span id="spb" >Turkey:</span>{i.turk} </div>
          <div id="tog" style={_Ts(i.gees)} > <span id="spb" >Geese:</span>{i.gees} </div>
          <div id="tog" style={_Ts(i.duck)} > <span id="spb" >Ducks:</span>{i.duck} </div>
          <div id="tog" style={_Ts(i.quauils)} > <span id="spb" >Quails:</span>{i.quauils} </div>
          <div id="tog" style={_Ts(i.birdmata)} > <span id="spb" >Mortality:</span>{i.birdmata} </div>


         </div>
                        
          <div id="p_save" onClick={e=> Approv("livestockpopulation",p)} >
        <div id="save" >Approve</div></div>

                        
      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}


    </div>

{/*----------------------------------- stockingandrestocking ---------------------------------------------*/}


    <div style={run_ward("stockingandrestocking")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
              

               
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>


      {[p.uMap].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
               {/*>>>>>>>>>>>>>*/}  <div id="togx" style={{paddingTop:"20px"}} > <center> <span id="spb" > Stocking and restocking </span> </center> </div>
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{i.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{i.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{i.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{i.w} </div>
                        
                        <div style={{height:"20px"}} ></div>
                        <div id="tog" > <span id="spb" >Name of facility:</span>{i.nof} </div>
              <div id="tog" > <span id="spb" >Name of Livestock Assistant/Veterinary Assistant</span>{i.nola} </div>
              <div id="tog" > <span id="spb" >Gender:</span>{i.Gender} </div>    
              <div id="tog" > <span id="spb" >ID (NRC):</span> {i.idnrc} </div>
              <div id="tog" > <span id="spb" >Contact Number:</span> {i.contact} </div>
              <div id="tog" > <span id="spb" >Management diseases:</span>{i.grc} </div>


<div style={{height:"20px"}} ></div>
              <div id="tog" > <span id="spb" >Project/Institution facilitating:</span> {i.pif} </div>
        <div id="inpthader1_b"  > Livestock placed </div>
              <div style={{height:"20px"}} ></div>
              <div id="tog" > <span id="spb" >Livestock placed:</span> {i.diarycat} </div>
              <div id="tog" > <span id="spb" >Number:</span> {i.num} </div>
<div style={{height:"20px"}} ></div>

        <div id="inpthader1_b"  > Beneficiary category </div>
              <div style={{height:"20px"}} ></div>
              <div id="tog" > <span id="spb" >Male adults:</span> {i.malead} </div>
              <div id="tog" > <span id="spb" >Female adults :</span> {i.fad} </div>
              <div id="tog" > <span id="spb" >Female youths :</span> {i.fyou} </div>
              <div id="tog" > <span id="spb" >Persons with disability :</span> {i.personwd} </div>
              <div id="tog" > <span id="spb" >Comment :</span> {i.comments} </div>
<div style={{height:"20px"}} ></div>


         </div>
                        
          <div id="p_save" onClick={e=> Approv("stockingandrestocking",p)} >
        <div id="save" >Approve</div></div>
                        
                        
      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>

{/*----------------------------------- livestockutrition ---------------------------------------------*/}


    <div style={run_ward("livestocknutrition")} >
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
              


<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
               {/*>>>>>>>>>>>>>*/}  <div id="togx" > <center> <span id="spb" > livestock nutrition </span> </center> </div>
          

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
              <div id="tog" style={_Ts(i.reps1)} > <span id="spb" >Name of project/institution distributing  forage seed:</span>{i.seed} </div>
              <div id="tog" style={_Ts(i.reps1)} > <span id="spb" >Name of rangeland:</span>{i.indes} </div>
              <div id="tog" style={_Ts(i.reps1)} > <span id="spb" >Intended Destination:</span>{i.Rangeland} </div>

              <div style={{height:"20px"}} ></div>
              <div id="tog" style={_Ts(i.Fsn )} > <span id="spb" >Velvet Beans   :</span>{i.Fsn } </div>
              <div id="tog" style={_Ts(i.Fsn1)} > <span id="spb" >Sunhemp        :</span>{i.Fsn1} </div>
              <div id="tog" style={_Ts(i.Fsn2)} > <span id="spb" >Dolichos Lablab:</span>{i.Fsn2} </div>
              <div id="tog" style={_Ts(i.Fsn3)} > <span id="spb" >Cowpeas        :</span>{i.Fsn3} </div>
              <div id="tog" style={_Ts(i.Fsn4)} > <span id="spb" >Stylosanthes   :</span>{i.Fsn4} </div>
              <div id="tog" style={_Ts(i.Fsn5)} > <span id="spb" >Bracharia      :</span>{i.Fsn5} </div>
              <div id="tog" style={_Ts(i.Fsn6)} > <span id="spb" >Sugar graze    :</span>{i.Fsn6} </div>
              <div id="tog" style={_Ts(i.Fsn7)} > <span id="spb" >Rhodes grass   :</span>{i.Fsn7} </div>
              
              <div style={{height:"20px"}} ></div>
              <div style={_Tsc(i.dp,"dp1" )} >
              <div id="tog" style={_Ts(i.Qplanted )} > <span id="spb" >Quantity planted (kg)   :</span>{i.Qplanted } </div>
              <div id="tog" style={_Ts(i.Qgiven )} > <span id="spb" >Quantity given (kg)   :</span>{i.Qgiven } </div>
              <div id="tog" style={_Ts(i.Bcategry )} > <span id="spb" >Beneficiary category   :</span>{i.Bcategry } </div>
              <div id="tog" style={_Ts(i.Total )} > <span id="spb" >Total area planted (ha)  :</span>{i.Total } </div>
              </div>

              <div style={_Tsc(i.dp,"dp2" )} >
              <div id="tog" style={_Ts(i.Qplanted1 )} > <span id="spb" >Quantity planted (kg)   :</span>{i.Qplanted1 } </div>
              <div id="tog" style={_Ts(i.Total1 )} > <span id="spb" >Total area planted (ha)   :</span>{i.Total1 } </div>
              </div>

              <div style={_Tsc(i.dp,"dp3" )} >
              <div id="tog" style={_Ts(i.Fsn )} > <span id="spb" >Quantity planted (kg)   :</span>{i.Qp } </div>
              <div id="tog" style={_Ts(i.Fsn )} > <span id="spb" >Total area planted (ha)   :</span>{i.Qap } </div>
              <div id="tog" style={_Ts(i.Fsn )} > <span id="spb" >Quantity of forage seed harvested   :</span>{i.Qfsh } </div>
              </div>


         </div>

          <div id="p_save" onClick={e=> Approv("livestocknutrition",p)} >
        <div id="save" >Approve</div></div>
                        

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>
{/*----------------------------------- Products and by- products ---------------------------------------------*/}


    <div style={run_ward("probypro")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>


<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
              
               {/*>>>>>>>>>>>>>*/}  <div id="togx" > <center> <span id="spb" > Products and by- products </span> </center> </div>
          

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
              <div id="tog" style={_Ts(i.FarmerID )} > <span id="spb" >Farmer ID (NRC)   :</span>{i.FarmerID } </div>
              <div id="tog" style={_Ts(i.FarmerEs )} > <span id="spb" >Name of Farmer/Establishment   :</span>{i.FarmerEs } </div>
              <div id="tog" style={_Ts(i.Farmerc )} > <span id="spb" >Farmer Contact   :</span>{i.Farmerc } </div>
              

              <div style={{height:"20px"}} ></div>
              <div id="inpthader1_b" style={_Tsc(i.prd,"Products" )} > Products </div>
              <div id="inpthader1_b" style={_Tsc(i.prd,"By-products" )} > By-products </div>
              <div style={{height:"20px"}} ></div>
              
              <div style={_Tsc(i.prd,"Products" )} > 
              <div id="tog" style={_Ts(i.SlaughterN )} > <span id="spb" >Name of slaughter facility   :</span>{i.SlaughterN } </div>
              <div id="tog" style={_Ts(i.Fsn )} > <span id="spb" >Type of slaughter facility   :</span>{i.facility } </div>
              
              <div id="inpthader1_b"  > Animal(s) slaughtered </div>
              <div id="tog" style={_Ts(i.cat )} > <span id="spb" >Cattle  :</span>{i.cat } </div>
              <div id="tog" style={_Ts(i.got )} > <span id="spb" >Goats  :</span>{i.got } </div>
              <div id="tog" style={_Ts(i.shp )} > <span id="spb" >Sheep  :</span>{i.shp } </div>
              <div id="tog" style={_Ts(i.pig )} > <span id="spb" >Pigs  :</span>{i.pig } </div>

              <div id="tog" style={_Ts(i.Tlweight )} > <span id="spb" >Total live weight (kg)   :</span>{i.Tlweight } </div>
              <div id="tog" style={_Ts(i.Noas )} > <span id="spb" >Number of animals slaughtered   :</span>{i.Noas } </div>
              <div id="tog" style={_Ts(i.Dressout )} > <span id="spb" >Dress out %   :</span>{i.Dressout } </div>
              <div id="tog" style={_Ts(i.Qomeat )} > <span id="spb" >Quantity of meat (tonnes dressed)   :</span>{i.Qomeat } </div>
              <div id="tog" style={_Ts(i.Unitprice )} > <span id="spb" >Unit price/kg  :</span>{i.Unitprice } </div>
              <div id="tog" style={_Ts(i.Erevenue )} > <span id="spb" >Expected revenue  :</span>{i.Erevenue } </div>
              </div>


              <div style={_Tsc(i.prd,"By-products" )}>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" >Type of slaughter facility   :</span>{i.tof } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" >Type of by-product   :</span>{i.top } </div>

              <div id="tog" style={_Ts(i.Noas1 )} > <span id="spb" >Number of animals slaughtered  :</span>{i.Noas1 } </div>
              <div id="tog" style={_Ts(i.Noas1 )} > <span id="spb" >Number of hides/skins preserved  :</span>{i.Nohsp } </div>
              <div id="tog" style={_Ts(i.Noas1 )} > <span id="spb" >Number of hides/skins wasted  :</span>{i.Nohss } </div>
              <div id="tog" style={_Ts(i.Noas1 )} > <span id="spb" >Number sold  :</span>{i.Numbersold } </div>
              <div id="tog" style={_Ts(i.Noas1 )} > <span id="spb" >Price per hide/skin :</span>{i.pphs } </div>

              </div>

         </div>

          <div id="p_save" onClick={e=> Approv("probypro",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>
{/*----------------------------------- Climate change ---------------------------------------------*/}


    <div style={run_ward("climatechange")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>


<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
              
               {/*>>>>>>>>>>>>>*/}  <div id="togx" > <center> <span id="spb" > Climate change </span> </center> </div>
          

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
              <div id="tog" style={_Ts(i.FarmerEs)} ><span is="spb" > Name of Farmer/Establishment: {i.FarmerEs} </span> </div>
              <div id="tog" style={_Ts(i.Farmerc)} ><span is="spb" > Farmer Contact: {i.Farmerc} </span> </div>
              <div id="tog" style={_Ts(i.dp)} ><span is="spb" > Biodigester installations: {i.dp} </span> </div>
                        <div style={{height:"20px"}} ></div>




              <div style={_Tsc(i.dp,"Biodigester installations" )}>
        <div id="inpthader1_b"  > Biodigester installations </div>
                        <div style={{height:"20px"}} ></div>
              <div id="tog" style={_Ts(i.FemaleA)} ><span is="spb" > Type of Biodigester: {i.FemaleA} </span> </div>
              <div id="tog" style={_Ts(i.sdp)} ><span is="spb" > Number installed: {i.sdp} </span> </div>
              <div id="tog" style={_Ts(i.NumberI)} ><span is="spb" > Number operational: {i.NumberI} </span> </div>
              <div id="tog" style={_Ts(i.Numbero)} ><span is="spb" > Number not operational: {i.Numbero} </span> </div>
              <div id="tog" style={_Ts(i.Numberno)} ><span is="spb" > Manure Management: {i.Numberno} </span> </div>
              </div>
              
              <div style={_Tsc(i.dp,"Manure Management" )}>
        <div id="inpthader1_b"  > Manure Management </div>
                        <div style={{height:"20px"}} ></div>
              <div id="tog" style={_Ts(i.dirc)} ><span is="spb" > Dairy cows: {i.dirc} </span> </div>
              <div id="tog" style={_Ts(i.nodir)} ><span is="spb" > Non-Dairy cattle {i.nodir} </span> </div>
              <div id="tog" style={_Ts(i.sheep)} ><span is="spb" > Sheep: {i.sheep} </span> </div>
              <div id="tog" style={_Ts(i.goat)} ><span is="spb" > Goats: {i.goat} </span> </div>
              <div id="tog" style={_Ts(i.pigs)} ><span is="spb" > Pigs: {i.pigs} </span> </div>
              <div id="tog" style={_Ts(i.poultry)} ><span is="spb" > Poultry: {i.poultry} </span> </div>
          <div style={{height:"20px"}} ></div>

              
              <div id="tog" style={_Ts(i.Nol)} ><span is="spb" > Number of livestock: {i.Nol} </span> </div>
              <div id="tog" style={_Ts(i.Aaa)} ><span is="spb" > Average Age: {i.Aaa} </span> </div>
              <div id="tog" style={_Ts(i.masys)} ><span is="spb" > Management System: {i.masys} </span> </div>
              </div>

         </div>

          <div id="p_save" onClick={e=> Approv("climatechange",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>


{/*----------------------------------- Research conducted ---------------------------------------------*/}

    <div style={run_ward("researchconducted")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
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
              

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Gender :</span>{i.gender } </div>
              <div id="tog" style={_Ts(i.rf )} > <span id="spb" > Principle Investigator  :</span>{i.Principal } </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Title of research: {i.Title} </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Objectives: {i.Objective} </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Methodology (brief): {i.Methodology} </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Research Porpose: {i.rp} </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Findings: {i.Findings} </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Collaborating Institution: {i.Institution} </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Publication status: {i.ps} </span> </div>
              <div id="tog" style={_Ts(i.Principal)} ><span is="spb" > Name of Journal : {i.Journal} </span> </div>

                        <div style={{height:"20px"}} ></div>

         </div>

       <div id="p_save" onClick={e=> Approv("researchconducted",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
    </div>

{/*----------------------------------- Infrastructure ---------------------------------------------*/}

    <div style={run_ward("infrastructure")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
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
              

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Gender :</span>{i.gender } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Farmer ID (NRC) :</span>{i.FarmerID } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Name of Farmer/Establishment :</span>{i.FarmerEs } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Farmer Contact :</span>{i.Farmerc } </div>
              
              
              <div style={{height:"20px"}} ></div>
              <div id="inpthader1_b"  > Livestock Breeding Centres </div>
              <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Name of Breeding Centre :</span>{i.Nobc } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Total Area :</span>{i.FarmerID } </div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Title Deed status </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.setradio )} > <span id="spb" > Title Deed status :</span>{i.setradio } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Livestock Type :</span>{i.lfst } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Breed Type :</span>{i.breed } </div>

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Number sold :</span>{i.Numbersold } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Price per unit :</span>{i.Ppunit } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Revenue from sales :</span>{i.Revenue } </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Other Revenue Collection </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Hammermill :</span>{i.hamill } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Dipping services :</span>{i.dpserv } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Other livestock sales (e.g. broilers and layers) :</span>{i.othl } </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > tractor hire </div>
                        <div style={{height:"20px"}} ></div>
                        
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > rate per :</span>{i.othl } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > total cost :</span>{i.rateper } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Mortalities :</span>{i.totalc } </div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > tractor hire </div>
                        <div style={{height:"20px"}} ></div>
                        
              <div id="tog" style={_Ts(i.cavs )} > <span id="spb" > Calves :</span>{i.cavs } </div>
              <div id="tog" style={_Ts(i.kds )} > <span id="spb" > kids :</span>{i.kds } </div>
              <div id="tog" style={_Ts(i.lbs )} > <span id="spb" > Lambs :</span>{i.lbs } </div>
              <div id="tog" style={_Ts(i.pgs )} > <span id="spb" > Piglets :</span>{i.pgs } </div>
              <div id="tog" style={_Ts(i.chks )} > <span id="spb" > Chicks :</span>{i.chks } </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  >  Cultivated Forage </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.vbeans )} > <span id="spb" > Velvet Beans :</span>{i.vbeans } </div>
              <div id="tog" style={_Ts(i.shemp )} > <span id="spb" > Sunhemp :</span>{i.shemp } </div>
              <div id="tog" style={_Ts(i.dollb )} > <span id="spb" > Dolichos Lablab :</span>{i.dollb } </div>
              <div id="tog" style={_Ts(i.cwpe )} > <span id="spb" > Cowpeas :</span>{i.cwpe } </div>
              <div id="tog" style={_Ts(i.stynt )} > <span id="spb" > Stylosanthes :</span>{i.stynt } </div>
              <div id="tog" style={_Ts(i.bchr )} > <span id="spb" > Bracharia :</span>{i.bchr } </div>
              <div id="tog" style={_Ts(i.sugrs )} > <span id="spb" > Sugar graze :</span>{i.sugrs } </div>
              <div id="tog" style={_Ts(i.rhds )} > <span id="spb" > Rhodes grass :</span>{i.rhds } </div>
              
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  >  Water Source </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.utcom )} > <span id="spb" > Utility company :</span>{i.utcom } </div>
              <div id="tog" style={_Ts(i.tborhle )} > <span id="spb" > Borehole :</span>{i.borhle } </div>
              <div id="tog" style={_Ts(i.twell )} > <span id="spb" > Well :</span>{i.well } </div>
              <div id="tog" style={_Ts(i.tdam )} > <span id="spb" > Dam :</span>{i.dam } </div>
              <div id="tog" style={_Ts(i.tstrm )} > <span id="spb" > Stream :</span>{i.strm } </div>
              <div id="tog" style={_Ts(i.trivr )} > <span id="spb" > River :</span>{i.rivr } </div>

                        <div style={{height:"20px"}} ></div>

         </div>
         
       <div id="p_save" onClick={e=> Approv("infrastructure",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
    </div>


{/*----------------------------------- Extension and advisory services ---------------------------------------------*/}

    <div style={run_ward("extensionandadvisory")} >
      
    <div id="set10" >
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
              
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>


      {[p.uMap].map(i=> 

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

              <div id="tog" style={_Ts(i.Totc )} > <span id="" > Type of training conducted :</span>{i.Totc } </div>
              <div id="tog" style={_Ts(i.Notc )} > <span id="spb" >Number of trainings conducted per month :</span>{i.Notc } </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Attendees </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.mad )} > <span id="spb" > Male adults :</span>{i.mad } </div>
              <div id="tog" style={_Ts(i.fad )} > <span id="spb" > Female adults :</span>{i.fad } </div>
              <div id="tog" style={_Ts(i.myth )} > <span id="spb" > Male youths :</span>{i.myth } </div>
              <div id="tog" style={_Ts(i.futh )} > <span id="spb" > Female youths :</span>{i.futh } </div>
              <div id="tog" style={_Ts(i.tc )} > <span id="spb" > Topics covered :</span>{i.tc } </div>
              
             </div>

             {/*____________________________________________________________*/}
              
             <div style={_Tsc(i.dp,"dp2" )} >

              <div id="tog" style={_Ts(i.tof )} > <span id="" > Technologies demonstrated:</span>{i.Td } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" >Number of trainings conducted per month :</span>{i.TdN } </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Attendees </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.mad )} > <span id="spb" > Male adults :</span>{i.mad } </div>
              <div id="tog" style={_Ts(i.fad )} > <span id="spb" > Female adults :</span>{i.fad } </div>
              <div id="tog" style={_Ts(i.myth )} > <span id="spb" > Male youths :</span>{i.myth } </div>
              <div id="tog" style={_Ts(i.futh )} > <span id="spb" > Female youths :</span>{i.futh } </div>
              
              <div id="tog" style={_Ts(i.Nor )} > <span id="spb" > Number of attendees:</span>{i.Nor } </div>
              
             </div>

             {/*____________________________________________________________*/}
              
             <div style={_Tsc(i.dp,"dp3" )} >

              <div id="tog" style={_Ts(i.tof )} > <span id="" > Type :</span>{i.tom } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Number per month :</span>{i.Npp } </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  >Target Attendance </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.mad )} > <span id="spb" > Number per month :</span>{i.mad } </div>
              <div id="tog" style={_Ts(i.fad )} > <span id="spb" > Female adults :</span>{i.fad } </div>
              <div id="tog" style={_Ts(i.myth )} > <span id="spb" > Male youths :</span>{i.myth } </div>
              <div id="tog" style={_Ts(i.futh )} > <span id="spb" > Female youths :</span>{i.futh } </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  >Number of Attendees </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.mad )} > <span id="spb" > Male adults :</span>{i.mad } </div>
              <div id="tog" style={_Ts(i.fad )} > <span id="spb" > Female adults :</span>{i.fad } </div>
              <div id="tog" style={_Ts(i.myth )} > <span id="spb" > Male youths :</span>{i.myth } </div>
              <div id="tog" style={_Ts(i.futh )} > <span id="spb" > Female youths :</span>{i.futh } </div>
              
              
             </div>

             {/*____________________________________________________________*/}
              
             <div style={_Tsc(i.dp,"dp4" )} >

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" >Area of cooperation :</span>{i.Notc } </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Community Livestock Faciltators </div>
                        <div style={{height:"20px"}} ></div>

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Category of CLFs :</span>{i.gender } </div>

              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Male adults :</span>{i.mad } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Female adults :</span>{i.fad } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Male youths :</span>{i.myth } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Female youths :</span>{i.futh } </div>
              <div id="tog" style={_Ts(i.tof )} > <span id="spb" > Number :</span>{i.Number2 } </div>
              
             </div>


                        <div style={{height:"20px"}} ></div>

         </div>
         
          <div id="p_save" onClick={e=> Approv("extensionandadvisory",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
    </div>
    </div>

    {/*----------------------------------- Aquaculture ---------------------------------------------*/}


    <div style={run_ward("aquaculturedata")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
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
                        
                        <div style={{height:"20px"}} ></div><div id="tog"><span id="spb">Aquaculture Data:</span>{i.nof}</div>
                        <div id="tog"><span id="spb">Date:</span>{i.nof}</div>
                        <div id="tog"><span id="spb">Farmer ID (NRC):</span>{i.farmerid}</div>
                        <div id="tog"><span id="spb">Name of Farmer/Establishment:</span>{i.Collected}</div>
                        <div id="tog"><span id="spb">Farmer Contact:</span>{i.contact}</div>
                        <div id="tog"><span id="spb">Type of Farmer (individual, Enterprise or Cooperative or Other):</span>{i.type}</div>


                        <div id="tog"><span id="spb">reporting period:</span>{i.period}</div>
                        <div id="tog"><span id="spb">facility Status:</span>{i.fas}</div>
                        <div id="tog"><span id="spb">facility type:</span>{i.type1}</div>
                        
                        <div id="tog"><span id="spb">Select Type of Farmer:</span>{i.tofa}</div>
                        <div id="tog"><span id="spb">Select Gender:</span>{i.indigen}</div>
                        <div id="tog"><span id="spb">Select Distribution:</span>{i.slds}</div>
                        
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Type of Facility </div>
                        <div style={{height:"20px"}} ></div>
                        <div id="tog"><span id="spb">Pond:</span>{i.nof}</div>
                        <div id="tog"><span id="spb">Cage:</span>{i.nof}</div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Number of Facilities/Sizes </div>
                        <div style={{height:"20px"}} ></div>


                        <div id="tog"><span id="spb">Area(M):</span>{i.area}</div>
                        <div id="tog"><span id="spb">Volume:</span>{i.volune}</div>
                        <div id="tog"><span id="spb">Status of Facilities:</span>{i.sof}</div>
                        <div id="tog"><span id="spb">Number of fingerlings stocked:</span>{i.stocked}</div>
                        <div id="tog"><span id="spb">What type of fingerlings was stocked?:</span>{i.tof}</div>
                        <div id="tog"><span id="spb">Main source of fingerlings:</span>{i.msof}</div>
                        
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
                        <div id="inpthader1_b"  > Type of Input used </div>
                        <div style={{height:"20px"}} ></div>

                        <div id="tog"><span id="spb">Commercial Feed Quantity used (Kg):</span>{i.comercial}</div>
                        <div id="tog"  > <span id="spb"> Source of Feed:</span>{i.other3}</div>
                        <div style={{height:"20px"}} ></div>
                        <div id="tog"><span id="spb">Own made feed (ingredients) Quantity used (Kg):</span>{i.Ingredient}</div>
                        <div id="tog"  > <span id="spb"> Source of Feed:</span>{i.other2}</div>
                        <div style={{height:"20px"}} ></div>
                        <div id="tog"><span id="spb">Fertilizer or compost Quantity used (Kg):</span>{i.Fertilizer}</div>
                        <div id="tog"  > <span id="spb"> Source of Feed:</span>{i.other1}</div>
                        <div style={{height:"20px"}} ></div>

                        
                        

         </div>

        
        <div id="p_save" onClick={e=> Approv("aquaculturedata",p)} >
        <div id="save" >Approve</div></div>         
                        
      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>



{/*----------------------------------- Hatchery information ---------------------------------------------*/}


    <div style={run_ward("hatcheryinfo")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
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
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">Hatchery Production Reporting Form:</span>{i.nof}</div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Farmer ID (TPIN):</span>{i.faid}</div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Name of Hatchery:</span>{i.nohi}</div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Farmer Contact:</span>{i.fc}</div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Select Certification:</span>{i.selcer}</div>
             
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Type of broodstock </div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. niloticus:</span>{i.fork_1}</div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Number of broodstock produced:</span>{i.foxa1}</div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Source of broodstock:</span>{i.foxa2}</div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Number of broodstock sold per species/month:</span>{i.foxa3}</div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Unit Price (ZMW):</span>{i.foxa4}</div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. andersonii:</span>{i.fork_1}</div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Number of broodstock produced:</span>{i.foxa1}</div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Source of broodstock:</span>{i.foxa2}</div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Number of broodstock sold per species/month:</span>{i.foxa3}</div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Unit Price (ZMW):</span>{i.foxa4}</div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. macrochir:</span>{i.fork_1}</div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Number of broodstock produced:</span>{i.foxa1}</div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Source of broodstock:</span>{i.foxa2}</div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Number of broodstock sold per species/month:</span>{i.foxa3}</div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Unit Price (ZMW):</span>{i.foxa4}</div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. tanganicae:</span>{i.fork_1}</div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Number of broodstock produced:</span>{i.foxa1}</div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Source of broodstock:</span>{i.foxa2}</div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Number of broodstock sold per species/month:</span>{i.foxa3}</div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Unit Price (ZMW):</span>{i.foxa4}</div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. Clarias species:</span>{i.fork_1}</div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Number of broodstock produced:</span>{i.foxa1}</div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Source of broodstock:</span>{i.foxa2}</div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Number of broodstock sold per species/month:</span>{i.foxa3}</div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Unit Price (ZMW):</span>{i.foxa4}</div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. others(specify):</span>{i.fork_1}</div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Number of broodstock produced:</span>{i.foxa1}</div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Source of broodstock:</span>{i.foxa2}</div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Number of broodstock sold per species/month:</span>{i.foxa3}</div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Unit Price (ZMW):</span>{i.foxa4}</div>
             

             
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Fingering Production and Sales </div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. niloticus:</span>{i.fork_1}</div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Number of broodstock produced:</span>{i.foxa1}</div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Source of broodstock:</span>{i.foxa2}</div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Number of broodstock sold per species/month:</span>{i.foxa3}</div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Unit Price (ZMW):</span>{i.foxa4}</div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. andersonii:</span>{i.fork_1}</div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Number of broodstock produced:</span>{i.foxa1}</div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Source of broodstock:</span>{i.foxa2}</div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Number of broodstock sold per species/month:</span>{i.foxa3}</div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Unit Price (ZMW):</span>{i.foxa4}</div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. macrochir:</span>{i.fork_1}</div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Number of broodstock produced:</span>{i.foxa1}</div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Source of broodstock:</span>{i.foxa2}</div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Number of broodstock sold per species/month:</span>{i.foxa3}</div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Unit Price (ZMW):</span>{i.foxa4}</div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. tanganicae:</span>{i.fork_1}</div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Number of broodstock produced:</span>{i.foxa1}</div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Source of broodstock:</span>{i.foxa2}</div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Number of broodstock sold per species/month:</span>{i.foxa3}</div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Unit Price (ZMW):</span>{i.foxa4}</div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. Clarias species:</span>{i.fork_1}</div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Number of broodstock produced:</span>{i.foxa1}</div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Source of broodstock:</span>{i.foxa2}</div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Number of broodstock sold per species/month:</span>{i.foxa3}</div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Unit Price (ZMW):</span>{i.foxa4}</div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.fork_1)}><span id="spb">O. others(specify):</span>{i.fork_1}</div>
             <div id="tog" style={_Ts(i.foxa1)}><span id="spb">Number of broodstock produced:</span>{i.foxa1}</div>
             <div id="tog" style={_Ts(i.foxa2)}><span id="spb">Source of broodstock:</span>{i.foxa2}</div>
             <div id="tog" style={_Ts(i.foxa3)}><span id="spb">Number of broodstock sold per species/month:</span>{i.foxa3}</div>
             <div id="tog" style={_Ts(i.foxa4)}><span id="spb">Unit Price (ZMW):</span>{i.foxa4}</div>
             



                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Bio-Security Measures </div>
              <div style={{height:"20px"}} ></div>
             <div id="tog" style={_Ts(i.oooooo)}><span id="spb"></span>{i.nof}</div>
             <div id="tog" style={_Ts(i.oooooo)}><span id="spb">Eggs and Larvae disinfection:</span>{i.rada1}</div>
             <div id="tog" style={_Ts(i.oooooo)}><span id="spb">Disposal of dead/moribund fish:</span>{i.radb1}</div>
             <div id="tog" style={_Ts(i.oooooo)}><span id="spb">Restriction of Visitors and workers:</span>{i.radc1}</div>
             <div id="tog" style={_Ts(i.oooooo)}><span id="spb">Water and wastewater disposal:</span>{i.radd1}</div>
             <div id="tog" style={_Ts(i.oooooo)}><span id="spb">Staff training:</span>{i.rade1}</div>
             <div id="tog" style={_Ts(i.oooooo)}><span id="spb">Clean work environment:</span>{i.radf1}</div>
             <div id="tog" style={_Ts(i.oooooo)}><span id="spb">Water Quality Monitoring:</span>{i.radg1}</div>
             <div id="tog" style={_Ts(i.oooooo)}><span id="spb">Quality feed:</span>{i.radh1}</div>
             <div id="tog" style={_Ts(i.oooooo)}><span id="spb">Equipment Maintenance:</span>{i.setradi1}</div>

              

         </div>

        <div id="p_save" onClick={e=> Approv("hatcheryinfo",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>



{/*----------------------------------- Capture fisheries ---------------------------------------------*/}


    <div style={run_ward("capturefishr")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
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

                </div><div id="tog" style={_Ts(i.cat)} > <span id="spb">Date:</span>{i.nof} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Name of Officer:</span>{i.Name} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Fishery Name:</span>{i.Fishery} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Stratum:</span>{i.Stratum} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Location/Fishing Village:</span>{i.Location} </div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > VESSEL AND CATCH DETAILS </div>
              <div style={{height:"20px"}} >

<div id="tog" style={_Ts(i.cat)} > <span id="spb">Type of vessel:</span>{i.vessel} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Gear Type:</span>{i.Gear} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Fishing time:</span>{i.Fishing} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Species Caught:</span>{i.Species} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Total catch:</span>{i.catche} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Total Fish consumed:</span>{i.consumed} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Fish Caught sold:</span>{i.Caught} </div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Catch per specie </div>
              <div style={{height:"20px"}} >

<div id="tog" style={_Ts(i.cat)} > <span id="spb">Catch 1 :</span>{i.od1} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Quantity :</span>{i.qq} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Catch 2 :</span>{i.od2} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Quantity :</span>{i.q2} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Catch 2 :</span>{i.od3} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Quantity :</span>{i.q3} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Catch 3 :</span>{i.od4} </div>
<div id="tog" style={_Ts(i.cat)} > <span id="spb">Quantity :</span>{i.q4} </div>

          
         </div>

         </div>

        <div id="p_save" onClick={e=> Approv("capturefishr",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>



{/*----------------------------------- Kapenta catch returns ---------------------------------------------*/}


    <div style={run_ward("kapentacatch")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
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

              <div id="tog"><span id="spb">Fishery Name:</span>{i.isna}</div>
              <div id="tog"><span id="spb">Zone/Stratum:</span>{i.zost}</div>
              <div id="tog"><span id="spb">Minor Stratum:</span>{i.mins}</div>
              <div id="tog"><span id="spb">Sample Code No:</span>{i.Codegen}</div>
              <div id="tog"><span id="spb">Location/Fishing Village:</span>{i.lofv}</div>
              <div id="tog"><span id="spb">Survey day:</span>{i.rurn}</div>
              <div id="tog"><span id="spb">Survey Round:</span>{i.rurn}</div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > ASSIGNMENT RECORD </div>
              <div style={{height:"20px"}} ></div>
              <div id="tog"><span id="spb">Name of Enumerator:</span>{i.ssro}</div>
              <div id="tog"><span id="spb">Name of Quality Controller:</span>{i.noquc}</div>
              <div id="tog"><span id="spb">Date completed:</span>{i.dtco}</div>
              <div id="tog"><span id="spb">Date checked:</span>{i.dtch}</div>
              <div id="tog"><span id="spb">All incoming landings:</span>{i.aila}</div>
              <div id="tog"><span id="spb">Rig:</span>{i.wtvu1}</div>
              <div id="tog"><span id="spb">Fibre boat:</span>{i.wtvu2}</div>
              <div id="tog"><span id="spb">Fibre boat + engine:</span>{i.wtvu3}</div>
              <div id="tog"><span id="spb">Plank boat:</span>{i.wtvu4}</div>
              <div id="tog"><span id="spb">Plank boat + engine:</span>{i.wtvu5}</div>
              <div id="tog"><span id="spb">Metal Boat:</span>{i.wtvu6}</div>
              <div id="tog"><span id="spb">Metal boat + engine:</span>{i.wtvu7}</div>
              <div id="tog"><span id="spb">Dugout boat:</span>{i.wtvu8}</div>
              <div id="tog"><span id="spb">How many crew members were on the boat?:</span>{i.hcmo}</div>
              <div id="tog"><span id="spb">On average, how many days do you spend fishing in a month?:</span>{i.adsf}</div>
              <div id="tog"><span id="spb">Fishing Start time:</span>{i.fnt}</div>
              <div id="tog"><span id="spb">Fishing End time:</span>{i.fet}</div>
              <div id="tog"><span id="spb">How many light stands did you use?:</span>{i.hols}</div>
              <div id="tog"><span id="spb">Surface lights:</span>{i.sult}</div>
              <div id="tog"><span id="spb">Underwater light:</span>{i.unlt}</div>
              <div id="tog"><span id="spb">How many lights did you use:</span>{i.wtofgea}</div>
              <div id="tog"><span id="spb">What are the Watts?:</span>{i.hmfishg}</div>
              <div id="tog"><span id="spb">What type of fishing gear did you use?:</span>{i.wtofgea}</div>
              <div id="tog"><span id="spb">How many fishing gears did you use?:</span>{i.hmfishg}</div>
              <div id="tog"><span id="spb">Number of Hauls:</span>{i.numofhul}</div>
              <div id="tog"><span id="spb">Mesh Size 21:</span>{i.ms21}</div>
              <div id="tog"><span id="spb">Mesh Size 22:</span>{i.ms22}</div>
              <div id="tog"><span id="spb">Mesh Size 23:</span>{i.ms23}</div>
              <div id="tog"><span id="spb">Mesh Size 24:</span>{i.ms24}</div>
              <div id="tog"><span id="spb">Mesh Size 25:</span>{i.ms25}</div>
              <div id="tog"><span id="spb">Purse Seine:</span>{i.wtfg}</div>
              <div id="tog"><span id="spb">Mutobi:</span>{i.hmfg}</div>
              <div id="tog"><span id="spb">Beach Seine:</span>{i.nohl}</div>
              <div id="tog"><span id="spb">Mosquito net:</span>{i.mesi}</div>
              <div id="tog"><span id="spb">Ring net:</span>{i.tone}</div>
              <div id="tog"><span id="spb">Size (mm):</span>{i.sizn}</div>
              <div id="tog"><span id="spb">Net Length:</span>{i.ntlt}</div>
              <div id="tog"><span id="spb">Net Height:</span>{i.ntht}</div>
              <div id="tog"><span id="spb">Net Diameter:</span>{i.ntdi}</div>
              <div id="tog"><span id="spb">Kapenta Weight:</span>{i.tofk}</div>
              <div id="tog"><span id="spb">Chisense Weight:</span>{i.tofc}</div>
              <div id="tog"><span id="spb">By-Catch Weight:</span>{i.tofb}</div>
              <div id="tog"><span id="spb">List of Other By-catch:</span>{i.lofb}</div>
              <div id="tog"><span id="spb">What is the weight of the fish in kgs?:</span>{i.wwof}</div>
              <div id="tog"><span id="spb">How many fishes have been caught?:</span>{i.hofc}</div>



         </div>

        <div id="p_save" onClick={e=> Approv("kapentacatch",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>

    
{/*----------------------------------- Retail market data ---------------------------------------------*/}


    <div style={run_ward("retailmarketdata")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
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
              
        <div id="tog"><span id="spb">Name of Officer:</span>{i.nof}</div>
        <div id="tog"><span id="spb">Fishery Name/ Aquaculture research station:</span>{i.Fisheryname}</div>
        <div id="tog"><span id="spb">Zone/Stratum:</span>{i.Zone}</div>
        <div id="tog"><span id="spb">Location/Fishing Village:</span>{i.Village}</div>
        
        <div id="tog"><span id="spb">Name of Trader:</span>{i.Trader}</div>
        
        <div id="tog"><span id="spb">Tray of Eggs:</span>{i.Eggs}</div>
        <div id="tog"><span id="spb">Broiler Chickens - live (each):</span>{i.Broiler}</div>
        <div id="tog"><span id="spb">Village Chickens - live (each):</span>{i.Chickens}</div>
        <div id="tog"><span id="spb">Dressed Broilers/Kg:</span>{i.Dressed}</div>
        <div id="tog"><span id="spb">Culled Layers (each):</span>{i.Culled}</div>
        <div id="tog"><span id="spb">Day old Chick Broiler (each):</span>{i.ChickBroiler}</div>
        <div id="tog"><span id="spb">Day old Chick Layer (each):</span>{i.ChickLayer}</div>
        <div id="tog"><span id="spb">Others, specify (Poultry/Products):</span>{i.Others}</div>
        
        <div id="tog"><span id="spb">Beef Mixed cut/Kg:</span>{i.BeefMixed}</div>
        <div id="tog"><span id="spb">Beef Offals/Kg:</span>{i.BeefOffals}</div>
        <div id="tog"><span id="spb">Pork chops/Kg:</span>{i.Pork}</div>
        <div id="tog"><span id="spb">Beef Steak/Kg:</span>{i.BeefSteak}</div>
        <div id="tog"><span id="spb">Beef Hooves/Kg:</span>{i.BeefHooves}</div>
        <div id="tog"><span id="spb">Live Goat (≥20Kg):</span>{i.LiveGoat}</div>
        <div id="tog"><span id="spb">Live Pig (≥60Kg):</span>{i.LivePig}</div>
        <div id="tog"><span id="spb">Cattle:</span>{i.Cattle}</div>
        <div id="tog"><span id="spb">Oxen:</span>{i.Oxen}</div>
        <div id="tog"><span id="spb">Bull:</span>{i.Bull}</div>
        <div id="tog"><span id="spb">Cow:</span>{i.cow}</div>
        <div id="tog"><span id="spb">Steer:</span>{i.Steer}</div>
        <div id="tog"><span id="spb">Others, specify (Livestock/Products):</span>{i.Others1}</div>
        
        <div id="tog"><span id="spb">UHT Milk/litre:</span>{i.UHT}</div>
        <div id="tog"><span id="spb">Sour Milk/litre:</span>{i.Sour}</div>
        <div id="tog"><span id="spb">Others, specify (Dairy):</span>{i.Others2}</div>
        {/* Fish/Products */}
        <div id="tog"><span id="spb">Fresh bream/Kg:</span>{i.Fresh}</div>
        <div id="tog"><span id="spb">Dry kapenta/MEDA:</span>{i.Dry}</div>
        <div id="tog"><span id="spb">Horse Mackerel/Kg:</span>{i.Horse}</div>
        <div id="tog"><span id="spb">Buka buka/Kg:</span>{i.Buka}</div>
        <div id="tog"><span id="spb">Fresh kapenta/Kg:</span>{i.Freshkapenta}</div>
        <div id="tog"><span id="spb">Others, specify (Fish/Products):</span>{i.Others3}</div>
        
        {/* Fish Seed */}
        <div id="tog"><span id="spb">Fingerling (each):</span>{i.fingerling}</div>
        
        {/* Broiler Feed */}
        <div id="tog"><span id="spb">Starter/50Kg:</span>{i.Starter}</div>
        <div id="tog"><span id="spb">Grower/50Kg:</span>{i.Grower}</div>
        <div id="tog"><span id="spb">Finisher/50Kg:</span>{i.Finisher}</div>
        <div id="tog"><span id="spb">Others, specify (Broiler Feed):</span>{i.Others4}</div>
        
        {/* Layer Mash Feed */}
        <div id="tog"><span id="spb">Starter/50Kg:</span>{i.Layer}</div>
        <div id="tog"><span id="spb">Grower/50Kg:</span>{i.Layer1}</div>
        <div id="tog"><span id="spb">Finisher/50Kg:</span>{i.Layer2}</div>
        
        {/* Pig Feed */}
        <div id="tog"><span id="spb">Pre starter/50Kg:</span>{i.PigFeed}</div>
        <div id="tog"><span id="spb">Starter/50Kg:</span>{i.PigFeed1}</div>
        <div id="tog"><span id="spb">Grower/50Kg:</span>{i.PigFeed2}</div>
        <div id="tog"><span id="spb">Finisher/50Kg:</span>{i.PigFeed3}</div>
        
        {/* Fish Feed */}
        <div id="tog"><span id="spb">Pre starter/25Kg:</span>{i.DistrictAverage}</div>
        <div id="tog"><span id="spb">Starter/25Kg:</span>{i.DistrictAverage1}</div>
        <div id="tog"><span id="spb">Grower/25Kg:</span>{i.DistrictAverage2}</div>
        <div id="tog"><span id="spb">Finisher/25Kg:</span>{i.DistrictAverage3}</div>





         </div>
         
        <div id="p_save" onClick={e=> Approv("retailmarketdata",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>
{/*--------------------------------------------------------------------------------*/}


{/*----------------------------------- Human Nutrition ---------------------------------------------*/}


    <div style={run_ward("humannutrition")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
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
               <div id="tog"> <span id="spb">From:</span>{i.fPeriod} </div>
               <div id="tog"> <span id="spb">to:</span>{i.tPeriod} </div>
              <div id="tog"> <span id="spb">Adult Female (Above 35):</span>{i.af} </div>
               <div id="tog"> <span id="spb">Adult male (Above 35):</span>{i.am} </div>
               <div id="tog"> <span id="spb">Youth Female (18 - 35):</span>{i.yf} </div>
               <div id="tog"> <span id="spb">Youth Male (18 - 35):</span>{i.ym} </div>
               <div id="tog"> <span id="spb">Pregnant Women:</span>{i.pw} </div>
               <div id="tog"> <span id="spb">Breastfeeding Women:</span>{i.bw} </div>
               <div id="tog"> <span id="spb">children under 2 years:</span>{i.cu} </div>
               <div id="tog"> <span id="spb">Marketing Officer's Name:</span>{i.mon} </div>

         </div>
         
        <div id="p_save" onClick={e=> Approv("humannutrition",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>

    
{/*----------------------------------- Staffing ---------------------------------------------*/}


    <div style={run_ward("staffing")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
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
              <div id="tog"> <span id="spb">From:</span>{i.fry} </div>
              <div id="tog"> <span id="spb">to:</span>{i.toy} </div>
              <div id="tog"> <span id="spb">Facility Type:</span>{i.ft} </div>
              <div id="tog"> <span id="spb">Is Facility Titled ?:</span>{i.ift} </div>
              <div id="tog"> <span id="spb">Name of Facility:</span>{i.fas} </div>

                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Number of Staff </div>
              <div style={{height:"20px"}} ></div>
              
              <div id="tog"> <span id="spb">Approved Establishment Register (ER):</span>{i.Approved} </div>
              <div id="tog"> <span id="spb">Number of Positions on Payroll:</span>{i.nopop} </div>
              <div id="tog"> <span id="spb">Number of Posts Filled (PF):</span>{i.nopf} </div>
              <div id="tog"> <span id="spb">Variance (ER - PF):</span>{i.vari} </div>
              <div id="tog"> <span id="spb">Number on Vacational leave:</span>{i.noval} </div>
              <div id="tog"> <span id="spb">Number on Study leave:</span>{i.nos} </div>
              <div id="tog"> <span id="spb">Number on Unpaid leave:</span>{i.noplev} </div>
              
              <div id="tog"> <span id="spb">Remarks:</span>{i.rmk} </div>


         </div>

        <div id="p_save" onClick={e=> Approv("staffing",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>
{/*-----------------------------------  Transport  ---------------------------------------------*/}


    <div style={run_ward("transport")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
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
              <div id="tog"> <span id="spb">Date:</span>{i.Date} </div>
              <div id="tog"> <span id="spb">From:</span>{i.Runner} </div>
              <div id="tog"> <span id="spb">to:</span>{i.Runnernd} </div>


              <div id="tog"> <span id="spb">Facility Type:</span>{i.ftp} </div>
              <div id="tog"> <span id="spb">Other (specify):</span>{i.opro} </div>                

              <div id="tog"> <span id="spb">Motor vehicle (Runner):</span>{i.mov} </div>
              <div id="tog"> <span id="spb">Motor vehicle (Non-Runner):</span>{i.movr} </div>                

              <div id="tog"> <span id="spb">Motor Bikes (Runner):</span>{i.mob} </div>
              <div id="tog"> <span id="spb">Motor Bikes (Non-Runner):</span>{i.mobr} </div>                

              <div id="tog"> <span id="spb">Trucks (Runner):</span>{i.trk} </div>
              <div id="tog"> <span id="spb">Trucks (Non-Runner):</span>{i.trkr} </div>                

              <div id="tog"> <span id="spb">Boats (Runner):</span>{i.bot} </div>
              <div id="tog"> <span id="spb">Boats (Non-Runner):</span>{i.botr} </div>                

              <div id="tog"> <span id="spb">Bicycles (Runner):</span>{i.byc} </div>
              <div id="tog"> <span id="spb">Bicycles (Non-Runner):</span>{i.bycr} </div>                

              <div id="tog"> <span id="spb">Tractors (Runner):</span>{i.trc} </div>
              <div id="tog"> <span id="spb">Tractors (Non-Runner):</span>{i.trcr} </div>                

              <div id="tog"> <span id="spb">Other Transport:</span>{i.oth} </div>
              <div id="tog"> <span id="spb">Other Transport (specify):</span>{i.Runner} </div>                

              <div id="tog"> <span id="spb">Remarks:</span>{i.Comment} </div>

         </div>

        <div id="p_save" onClick={e=> Approv("transport",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>

{/*----------------------------------- Capital projects ---------------------------------------------*/}


    <div style={run_ward("capitalprojects")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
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
                        

               <div id="tog"> <span id="spb">Type of project:</span>{i.Typeofproject} </div>
               <div id="tog"> <span id="spb">Funder:</span>{i.Funder} </div>
               <div id="tog"> <span id="spb">Amount approved:</span>{i.Amountapproved} </div>
               <div id="tog"> <span id="spb">Amount disbursed:</span>{i.Amountdisbursed} </div>
               <div id="tog"> <span id="spb">Status (Complete, Not-complete):</span>{i.Status} </div>
               <div id="tog"> <span id="spb">Remarks:</span>{i.Remarks} </div>



         </div>

        <div id="p_save" onClick={e=> Approv("capitalprojects",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>

{/*----------------------------------- Feed Production Report ---------------------------------------------*/}


    <div style={run_ward("feedproductionreport")} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setsub_scr(33)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {[p.uMap].map(i=> 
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
              <div id="tog"> <span id="spb">Name Of Company:</span>{i.noc} </div>
              <div id="tog"> <span id="spb">Contact:</span>{i.cont} </div>
              <div id="tog"> <span id="spb">TPIN:</span>{i.tpin} </div>
              <div id="tog"> <span id="spb">PACRA:</span>{i.prcra} </div>
              
                        <div style={{height:"20px"}} ></div>
        <div id="inpthader1_b"  > Feed Type </div>
              <div style={{height:"20px"}} ></div>

              <div id="tog"> <span id="spb">Cattle Feed:</span>{i.caf} </div>
              <div id="tog"> <span id="spb">Sheep/Goats Feed:</span>{i.shp} </div>
              <div id="tog"> <span id="spb">Pigs Feed:</span>{i.pig} </div>
              <div id="tog"> <span id="spb">Broilers Feed:</span>{i.broi} </div>
              <div id="tog"> <span id="spb">Layers Feed:</span>{i.lay} </div>
              <div id="tog"> <span id="spb">Fish Feed:</span>{i.fih} </div>
              
              <div id="tog"> <span id="spb">Pricing:</span>{i.prc} </div>
              <div id="tog"> <span id="spb">Production Capacity (Mt):</span>{i.prod} </div>
              <div id="tog"> <span id="spb">Local Sales (Mt):</span>{i.lsales} </div>
              <div id="tog"> <span id="spb">Exports (Mt):</span>{i.exp} </div>
              <div id="tog"> <span id="spb">Comments:</span>{i.cmt} </div>




         </div>

        <div id="p_save" onClick={e=> Approv("feedproductionreport",p)} >
        <div id="save" >Approve</div></div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>


{/*-----------------------------------  End  ---------------------------------------------*/}






      </div>
  )
}

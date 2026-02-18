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


export default function Report(p) {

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
const [Ts, setTset] = useState([])



const [currentmap, setcurrentmap] = useState([])




const [Vaccineproduction, setVaccineproduction] = useState([])
const [Animalhealthsurveillance, setAnimalhealthsurveillance] = useState([])
const [Aquaticanimalhealth, setAquaticanimalhealth] = useState([])	
const [LivestockPopulation, setLivestockPopulation] = useState([])	
const [Stockingandrestocking, setStockingandrestocking] = useState([])
const [Milkproduction, setMilkproduction] = useState([])
const [LivestockNutrition, setLivestockNutrition] = useState([])
const [Productsbyproducts, setProductsbyproducts] = useState([])	
const [Climatechange, setClimatechange] = useState([])
const [Research, setResearch] = useState([])
const [Infrastructure, setInfrastructure] = useState([])
const [Extensionadvisory, setExtensionadvisory] = useState([])
const [Aquaculture, setAquaculture] = useState([])
const [Hatcheryinformation, setHatcheryinformation] = useState([])
const [Capturefisheries, setCapturefisheries] = useState([])
const [Kapentacatchreturns, setKapentacatchreturns] = useState([])
const [Retailmarketdata, setRetailmarketdata] = useState([])
const [HumanNutrition, setHumanNutrition] = useState([])
const [Staffing, setStaffing] = useState([])
const [Transport, setTransport] = useState([])
const [Capitalprojects, setCapitalprojects] = useState([])
const [stockfeed, setstockfeed] = useState([])



useEffect(() => { 
  }, [])

function _userpop(i){ if(userpop===i){return({display:"block"})}else{return({display:"none"})} }
function _runuserbtt() { if(userbtt === 0 ){setuserbtt(1)}else{setuserbtt(0)}}
function _userMenu(i){ if(userbtt===1){return({display:"block"})}else{return({display:"none"})} }
function reme(i) { if(modst===i){setmodst(0)}else{setmodst(i)} }
function mod(i) {if(modst===i){return({display:'block'})}else{return({display:'none'})}}
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _scr(i){ if(p.m_scr===i){return({display:"block"})}else{return({display:"none"})} }
function _scr2(i){ if(p.m_scr===i){return({display:"block"})}else{return({display:"none"})} }
function _msg(i) { setmsg(i); setpopi(2) }


function trc(i) {if(JSON.stringify(i)==="[]"){return("0")}else{return(i)} }
function _Ts(i) { if(i!=""){ return({display:"block"}) }else{ return({display:"none"})} }
function _Tsc(i,c) { if(i===c){ return({display:"block"}) }else{ return({display:"none"})} }



 function skipchild(e) {
  if(e.nativeEvent) {
    e.nativeEvent.preventDefault();
    e.nativeEvent.stopPropagation();
  }else
  e.preventDefault();
  e.stopPropagation();
}

function Modulereport(i,x,s,j) {
  return(
   <tr id="hover_c" onClick={e=> {p.setm_scr(2);setmhd(i);g_data(s);scr_(j)}}>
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



   function g_data(i) {
    axios.post("https://zmdb.onrender.com/"+i )
    .then(function (res){ setcurrentmap(res.data)})
    .catch(function (error) {  });
   }
   


   function getuser() {
    axios.post("https://zmdb.onrender.com/user/")
    .then(function (res){ setuserData(res.data);setpopi(0) })
    .catch(function (error) {  });
   }

  return (
    <div>
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>

          
          <div style={_scr(1)} >
        
        
              <div id="base_item" >
               <div id="sub_base" >
                 <div id="sub_head" >Livestock Population</div>
                 <div id="sub_skin" >0</div>
               </div>
               <div id="base_side_line" ><div id="sideline_mini" ></div></div>
               <div id="sub_base" >
                 <div id="sub_head" >Number of vaccines doses procured</div>
                 <div id="sub_skin" >0<spam id="mini_sub_skin" ></spam></div>
               </div>
               <div id="base_side_line" ><div id="sideline_mini" ></div></div>
               <div id="sub_base" >
                 <div id="sub_head" >Number of vaccines doses produced</div>
                 <div id="sub_skin" >0</div>
               </div>
               <div id="base_side_line" ><div id="sideline_mini" ></div></div>
               <div id="sub_base" >
                 <div id="sub_head" >Average prices per 50kg bag of broiler feeds</div>
                 <div id="sub_skin" >0<spam id="mini_sub_skin" ></spam></div>
               </div>
              </div>
    
        
    
    
    
        <div style={_userpop(1)} >
    
    <div id="set10" >
    <div id="set_header" ><div id="set_head" > Livestock products </div><div id="set_controls" >
    <div id="set_icon" onClick={e=> setuserpop(2)} ><img id="img" alt="img" src={add_icon} /></div>
    <div id="set_icon" style={{display:"none"}} ><img id="img" alt="img" src={search} /></div>
    <div id="set_icon" onClick={e=>  {setuserpop(3);setuserbtt(0);}}  ><img id="img" alt="img" src={edit} /></div>
    <div id="set_icon" ><img id="img" alt="img" src={menuv} onClick={e=> _runuserbtt()} /></div>
    <div id="set_menu" style={_userMenu()} >
      <div style={{height:"5px"}} ></div>
    <div id="si_mini" onClick={e=> {setuserpop(2);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={add_icon} /></div><div id="mini_set_name"  >Add User</div></div>
    <div id="si_mini" onClick={e=>  {reme(1);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={edit} /></div><div id="mini_set_name"  >Edit User</div></div>
    <div id="si_mini" onClick={e=>  {reme(2);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={block} /></div><div id="mini_set_name"  >Suspend User</div></div>
    <div id="si_mini" onClick={e=>  {reme(3);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={remove} /></div><div id="mini_set_name"  >Delete User</div></div>
    </div>
     </div></div>
    
     <div id="set_head_base_line" ></div>
    
            <div id="Overcover_centralizer3" style={_flashload(1)} >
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
    
        <div id="risk_table_fix3" >
       <table id="table" >
        {Modulereport("Vaccine production",p.Vaccin,"vacineproduction",101)}
        {Modulereport("Animal health surveillance",p.Animal,"animalhealth",102)}
        {Modulereport("Aquatic animal health",p.Aquati,"null",103)}
        {Modulereport("Livestock Population",p.Livest,"livestockpopulation",104)}
        {Modulereport("Stocking and restocking",p.Stocki,"stockingandrestocking",105)}
        {Modulereport("Milk production",p.Milkpr,"milkproduction",106)}
        {Modulereport("Livestock Nutrition",p.Livesx,"livestockutrition",107)}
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
    


    <div style={_userpop(2)} >
    <div id="set10" >
    <div id="set_header" ><div id="set_iconX" onClick={e=> setuserpop(1)} ><img id="img" alt="img" src={backbt} />
    </div><div id="set_head" > User Management </div><div id="set_controls" >
    
     </div></div>
    
     <div id="set_head_base_line" ></div>
    
            <div id="Overcover_centralizer3" style={_flashload(1)} >
              <div id="processing" >
                <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
                </div>
                </div>
                </div>
                
    <Newuser setpopi={setpopi} _msg={_msg} getuser={getuser} setuserpop={setuserpop} />
    </div>
    </div>
    
    
    
    <div style={_userpop(3)} >
    <div id="set10" >
    <div id="set_header" ><div id="set_iconX" onClick={e=> setuserpop(1)} ><img id="img" alt="img" src={backbt} />
    </div><div id="set_head" > User Management </div><div id="set_controls" >
    
     </div></div>
    
     <div id="set_head_base_line" ></div>
    
            <div id="Overcover_centralizer3" style={_flashload(1)} >
              <div id="processing" >
                <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
                </div>
                </div>
                </div>
                
    <Edituser setpopi={setpopi} getuser={getuser} tuData={tuData} setuserpop={setuserpop}  />
    
    </div>
    </div>
    </div>


{/*--------------------------------------------------------------------------------*/}


    <div style={_scr(2)} >
      
    <div id="set10" >
            <div id="Overcover_centralizer2" style={_flashload(1)} >
              <div id="processing" >
                <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
                </div>
                </div>
                </div>

    <div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(1)} ><img id="img" alt="img" src={backbt} /></div>
    <div id="post_head" > {mhd} </div><div id="set_controls" >

     </div></div>
    
     <div id="set_head_base_line" ></div>
    
    
     <div id="risk_table_fix" > 
       <table id="table" >
       <tr>
         <th id="t5"><span id="th_space" > </span> Province</th>
         <th id="t5"><span id="th_space" >|</span> District</th>
         <th id="t5"><span id="th_space" >|</span> Constituency</th>
       </tr>
       </table>
     </div>
    
    
    <div id="risk_table_fix" >
   <table id="table" >
 {currentmap.map(i=> 
   <tr id="hover_c" onClick={e=> {p.setm_scr(cr_);setTset([i])}}>
     <td id="t5">{i.Province}{}</td>
     <td id="t5">{i.District}</td>
     <td id="t5">{i.Cons}</td>
   </tr>
)}
   </table>
   </div>
    
    </div> </div>

    

{/*----------------------------------- Vaccineproduction ---------------------------------------------*/}


    <div style={_scr(101)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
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
                        
                        
      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>


{/*----------------------------------  livestockpopulation  ----------------------------------------------*/}


    <div style={_scr(104)} >
          <div id="Overcover_centralizer2" style={_flashload(102)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>

<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
    <div id="set10" >

          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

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

              <table>
           
          <tr>    
          <td><div id="tog" style={_Ts(i.goatgender1)} > <span id="spb" >Goats sex:</span>{i.goatgender1} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed1)} > <span id="spb" >breed:</span>{i.goatbreed1} </div></td>
          <td><div id="tog" style={_Ts(i.goatmota1)} > <span id="spb" >Mortality:</span>{i.goatmota1} </div></td>
          <td><div id="tog" style={_Ts(i.goat1)} > <span id="spb" >Number:</span>{i.goat1} </div></td>
</tr> 
          <tr>
          <td><div id="tog" style={_Ts(i.goatgender2)} > <span id="spb" >Goats sex:</span>{i.goatgender2} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed2)} > <span id="spb" >breed:</span>{i.goatbreed2} </div></td>
          <td><div id="tog" style={_Ts(i.goatmota2)} > <span id="spb" >Mortality:</span>{i.goatmota2 } </div></td>
          <td><div id="tog" style={_Ts(i.goat2)} > <span id="spb" >Number:</span>{i.goat2} </div></td>
</tr>
          <tr>
          <td><div id="tog" style={_Ts(i.goatgender3)} > <span id="spb" >Goats sex:</span>{i.goatgender3} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed3)} > <span id="spb" >breed:</span>{i.goatbreed3} </div></td>
          <td><div id="tog" style={_Ts(i.goatmota3)} > <span id="spb" >Mortality:</span>{i.goatmota3 } </div></td>
          <td><div id="tog" style={_Ts(i.goat3)} > <span id="spb" >Number:</span>{i.goat3} </div></td>
</tr>
          <tr>
          <td><div id="tog" style={_Ts(i.goatgender4)} > <span id="spb" >Goats sex:</span>{i.goatgender4} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed4)} > <span id="spb" >breed:</span>{i.goatbreed4} </div></td>
          <td><div id="tog" style={_Ts(i.goatmota4)} > <span id="spb" >Mortality:</span>{i.goatmota4} </div></td>
          <td><div id="tog" style={_Ts(i.goat4)} > <span id="spb" >Number:</span>{i.goat4} </div></td>
</tr>
          <tr>
          <td><div id="tog" style={_Ts(i.goatgender5)} > <span id="spb" >Goats sex:</span>{i.goatgender5} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed5)} > <span id="spb" >breed:</span>{i.goatbreed5} </div></td>
          <td><div id="tog" style={_Ts(i.goatmota5)} > <span id="spb" >Mortality:</span>{i.goatmota5} </div></td>
          <td><div id="tog" style={_Ts(i.goat5)} > <span id="spb" >Number:</span>{i.goat5} </div></td>
</tr>
          <tr>
          <td><div id="tog" style={_Ts(i.goatgender6)} > <span id="spb" >Goats sex:</span>{i.goatgender6} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed6)} > <span id="spb" >breed:</span>{i.goatbreed6} </div></td>
          <td><div id="tog" style={_Ts(i.goatmota6)} > <span id="spb" >Mortality:</span>{i.goatmota6} </div></td>
          <td><div id="tog" style={_Ts(i.goat6)} > <span id="spb" >Number:</span>{i.goat6} </div></td>
          </tr>
          <tr>
          <td><div id="tog" style={_Ts(i.goatgender7)} > <span id="spb" >Goats sex:</span>{i.goatgender7} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed7)} > <span id="spb" >breed:</span>{i.goatbreed7} </div></td>
          <td><div id="tog" style={_Ts(i.goatmota7)} > <span id="spb" >Mortality:</span>{i.goatmota7} </div></td>
          <td><div id="tog" style={_Ts(i.goat7)} > <span id="spb" >Number:</span>{i.goat7} </div></td>
</tr>
          <tr>
          <td><div id="tog" style={_Ts(i.goatgender8)} > <span id="spb" >Goats sex:</span>{i.goatgender8} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed8)} > <span id="spb" >breed:</span>{i.goatbreed8} </div></td>
          <td><div id="tog" style={_Ts(i.goatmota8)} > <span id="spb" >Mortality:</span>{i.goatmota8} </div></td>
          <td><div id="tog" style={_Ts(i.goat8)} > <span id="spb" >Number:</span>{i.goat8} </div></td>
</tr>
          <tr>
          <td><div id="tog" style={_Ts(i.goatgender9)} > <span id="spb" >Goats sex:</span>{i.goatgender9} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed9)} > <span id="spb" >breed:</span>{i.goatbreed9} </div></td>
          <td><div id="tog" style={_Ts(i.goatmota9)} > <span id="spb" >Mortality:</span>{i.goatmota9} </div></td>
          <td><div id="tog" style={_Ts(i.goat9)} > <span id="spb" >Number:</span>{i.goat9} </div></td>
</tr>
          <tr>
          <td><div id="tog" style={_Ts(i.goatgender10)} > <span id="spb" >Goats sex:</span>{i.goatgender10} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed10)} > <span id="spb" >breed:</span>{i.goatbreed10} </div></td>
          <td><div id="tog" style={_Ts(i.goatmota110)} > <span id="spb" >Mortality:</span>{i.goatmota110} </div></td>
          <td><div id="tog" style={_Ts(i.goat10)} > <span id="spb" >Number:</span>{i.goat10} </div></td>
</tr>
          <tr>
          <td><div id="tog" style={_Ts(i.goatgender11)} > <span id="spb" >Goats sex:</span>{i.goatgender11} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed11)} > <span id="spb" >breed:</span>{i.goatbreed11} </div></td>
          <td><div id="tog" style={_Ts(i.goatmota11)} > <span id="spb" >Mortality:</span>{i.goatmota11} </div></td>
          <td><div id="tog" style={_Ts(i.goat11)} > <span id="spb" >Number:</span>{i.goat11} </div></td>
</tr>
          <tr>
          <td><div id="tog" style={_Ts(i.goatgender12)} > <span id="spb" >Goats sex:</span>{i.goatgender12} </div></td>
          <td><div id="tog" style={_Ts(i.goatbreed12)} > <span id="spb" >breed:</span>{i.goatbreed12} </div></td>
          <td><div id="tog" style={_Ts(i.goatmota12)} > <span id="spb" >Mortality:</span>{i.goatmota12} </div></td>
          <td><div id="tog" style={_Ts(i.goat12)} > <span id="spb" >Number:</span>{i.goat12} </div></td>
          </tr>
          
              </table>

          
        <div id="inpthader1_b"  > Pig </div>
        <table>
          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender1)} > <span id="spb" >sex:</span>{i.pigtgender1} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed1)} > <span id="spb" >breed:</span>{i.pigtbreed1} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota1)} > <span id="spb" >Mortality:</span>{i.pigmota1} </div></td>
            <td><div id="tog" style={_Ts(i.pig1)} > <span id="spb" >Number:</span>{i.pigt1} </div></td>
          </tr>

          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender2)} > <span id="spb" >sex:</span>{i.pigtgender2} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed2)} > <span id="spb" >breed:</span>{i.pigtbreed2} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota2)} > <span id="spb" >Mortality:</span>{i.pigmota2} </div></td>
            <td><div id="tog" style={_Ts(i.pig2)} > <span id="spb" >Number:</span>{i.pigt2} </div></td>
          </tr>

          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender2)} > <span id="spb" >sex:</span>{i.pigtgender3} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed2)} > <span id="spb" >breed:</span>{i.pigtbreed3} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota3)} > <span id="spb" >Mortality:</span>{i.pigmota3} </div></td>
            <td><div id="tog" style={_Ts(i.pig2)} > <span id="spb" >Number:</span>{i.pigt2} </div></td>
          </tr>

          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender3)} > <span id="spb" >sex:</span>{i.pigtgender3} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed3)} > <span id="spb" >breed:</span>{i.pigtbreed3} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota4)} > <span id="spb" >Mortality:</span>{i.pigmota4} </div></td>
            <td><div id="tog" style={_Ts(i.pig3)} > <span id="spb" >Number:</span>{i.pigt3} </div></td>
          </tr>
          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender4)} > <span id="spb" >sex:</span>{i.pigtgender5} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed4)} > <span id="spb" >breed:</span>{i.pigtbreed5} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota5)} > <span id="spb" >Mortality:</span>{i.pigmota5} </div></td>
            <td><div id="tog" style={_Ts(i.pig4)} > <span id="spb" >Number:</span>{i.pigt4} </div></td>
          </tr>
          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender5)} > <span id="spb" >sex:</span>{i.pigtgender6} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed5)} > <span id="spb" >breed:</span>{i.pigtbreed6} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota6)} > <span id="spb" >Mortality:</span>{i.pigmota6} </div></td>
            <td><div id="tog" style={_Ts(i.pig5)} > <span id="spb" >Number:</span>{i.pigt5} </div></td>
          </tr>
          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender6)} > <span id="spb" >sex:</span>{i.pigtgender7} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed6)} > <span id="spb" >breed:</span>{i.pigtbreed7} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota7)} > <span id="spb" >Mortality:</span>{i.pigmota7} </div></td>
            <td><div id="tog" style={_Ts(i.pig6)} > <span id="spb" >Number:</span>{i.pigt6} </div></td>
          </tr>
          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender7)} > <span id="spb" >sex:</span>{i.pigtgender8} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed7)} > <span id="spb" >breed:</span>{i.pigtbreed8} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota8)} > <span id="spb" >Mortality:</span>{i.pigmota8} </div></td>
            <td><div id="tog" style={_Ts(i.pig7)} > <span id="spb" >Number:</span>{i.pigt7} </div></td>
          </tr>
          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender8)} > <span id="spb" >sex:</span>{i.pigtgender9} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed8)} > <span id="spb" >breed:</span>{i.pigtbreed9} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota9)} > <span id="spb" >Mortality:</span>{i.pigmota9} </div></td>
            <td><div id="tog" style={_Ts(i.pig8)} > <span id="spb" >Number:</span>{i.pigt8} </div></td>
          </tr>
          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender8)} > <span id="spb" >sex:</span>{i.pigtgender10} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed8)} > <span id="spb" >breed:</span>{i.pigtbreed10} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota10)} > <span id="spb" >Mortality:</span>{i.pigmota10} </div></td>
            <td><div id="tog" style={_Ts(i.pig8)} > <span id="spb" >Number:</span>{i.pigt8} </div></td>
          </tr>
          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender9)} > <span id="spb" >sex:</span>{i.pigtgender11} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed9)} > <span id="spb" >breed:</span>{i.pigtbreed11} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota11)} > <span id="spb" >Mortality:</span>{i.pigmota11} </div></td>
            <td><div id="tog" style={_Ts(i.pig9)} > <span id="spb" >Number:</span>{i.pigt9} </div></td>
          </tr>
          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender10)} > <span id="spb" >sex:</span>{i.pigtgender12} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed10)} > <span id="spb" >breed:</span>{i.pigtbreed12} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota12)} > <span id="spb" >Mortality:</span>{i.pigmota12} </div></td>
            <td><div id="tog" style={_Ts(i.pig10)} > <span id="spb" >Number:</span>{i.pigt10} </div></td>
          </tr>
          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender11)} > <span id="spb" >sex:</span>{i.pigtgender13} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed11)} > <span id="spb" >breed:</span>{i.pigtbreed13} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota13)} > <span id="spb" >Mortality:</span>{i.pigmota13} </div></td>
            <td><div id="tog" style={_Ts(i.pig11)} > <span id="spb" >Number:</span>{i.pigt11} </div></td>
          </tr>
          <tr>
            <td><div id="tog" style={_Ts(i.pigtgender12)} > <span id="spb" >sex:</span>{i.pigtgender14} </div></td>
            <td><div id="tog" style={_Ts(i.pigtbreed12)} > <span id="spb" >breed:</span>{i.pigtbreed14} </div></td>
          <td><div id="tog" style={_Ts(i.pigmota14)} > <span id="spb" >Mortality:</span>{i.pigmota14} </div></td>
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
                        
                        
      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}


    </div>

{/*----------------------------------- stockingandrestocking ---------------------------------------------*/}


    <div style={_scr(105)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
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
                        
                        
      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>

{/*----------------------------------- milkproduction ---------------------------------------------*/}


    <div style={_scr(106)} >
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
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

        <div id="tog" style={_Ts(i.reps1,"dp1" )} > <span id="spb" >From:</span>{i.reps1} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >To:</span>{i.reps2} </div>
        <div style={{height:"10px"}} ></div>
        
        <div id="inpthader1_b" >Name of Livestock Production and Extension Officer/Livestock Technician</div>
                 <div id="line" ></div>

              <div style={{height:"30px"}} ></div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Name:</span>{i.Nop} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Gender:</span>{i.gender} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >ID (NRC):</span>{i.Id} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Contact Number:</span>{i.Cn} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Production / Processing Centre:</span>{i.mt} </div>


        
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Name of MCC:</span>{i.nomcc} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Capacity (volume of tank -ltrs):</span>{i.Capacity} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Number of farmers supplying milk to MCC:</span>{i.nofamers} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Gender of the farmer:</span>{i.gof} </div>

        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Number of cows milked:</span>{i.nocm} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Volume (ltrs) of milk bulked per month:</span>{i.nocm} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Name of processor collecting milk from MCC:</span>{i.nomp} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Milk collected by processor per month:</span>{i.mcbppm} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Remark:</span>{i.remark1} </div>

          {/*>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>*/}

        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Name of MPC:</span>{i.npmcc} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Capacity (volume of tank -ltrs):</span>{i.Capacity2} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Number of farmers supplying milk to MCC:</span>{i.nofsm} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Gender of the farmer:</span>{i.gof2} </div>


        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Number of cows milked:</span>{i.nocm2} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Volume (ltrs) of milk bulked per month:</span>{i.vollit} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Name of processor collecting milk from MCC:</span>{i.nomp2} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Milk collected by processor per month:</span>{i.Tonumofcowsmilked} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Remark:</span>{i.rema} </div>

        

          {/*>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>*/}

        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Name for place of sale:</span>{i.nfpos} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Number of regular sellers:</span>{i.nors} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Type of milk:</span>{i.tom} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Quantity of milk Sold:</span>{i.qpm} </div>
        <div id="tog" style={_Ts(i.reps2,"dp2" )} > <span id="spb" >Price per litre (K):</span>{i.ppl} </div>

         </div>

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>

{/*----------------------------------- livestockutrition ---------------------------------------------*/}


    <div style={_scr(107)} >
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>
{/*----------------------------------- Products and by- products ---------------------------------------------*/}


    <div style={_scr(108)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>
{/*----------------------------------- Climate change ---------------------------------------------*/}


    <div style={_scr(109)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{Ts.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{Ts.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{Ts.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{Ts.w} </div>
                        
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>


{/*----------------------------------- Research conducted ---------------------------------------------*/}

    <div style={_scr(110)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{Ts.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{Ts.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{Ts.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{Ts.w} </div>
                        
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
    </div>

{/*----------------------------------- Infrastructure ---------------------------------------------*/}

    <div style={_scr(111)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{Ts.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{Ts.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{Ts.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{Ts.w} </div>
                        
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
    </div>


{/*----------------------------------- Extension and advisory services ---------------------------------------------*/}

    <div style={_scr(112)} >
      
    <div id="set10" >
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>


      {Ts.map(i=> 

      <div>
          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div style={{height:"10px"}} ></div>
        
               <div id="tog" > <span id="spb" >Province:</span>{Ts.Province} </div>
               <div id="tog" > <span id="spb" >District:</span>{Ts.District} </div>
               <div id="tog" > <span id="spb" >Constituency:</span>{Ts.Cons} </div>
               <div id="tog" > <span id="spb" >Ward:</span>{Ts.w} </div>
               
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
    </div>
    </div>

    {/*----------------------------------- Aquaculture ---------------------------------------------*/}


    <div style={_scr(113)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
    <div id="set10" >


          <div style={{height:"20px"}} ></div>
  <div id="dual_form2" >
  <div id="form_dyn" >
         <div id="div_sep2" >
          

              <div id="togx" > <span id="spb" >Coordinate:</span> null </div>    
          <div></div>
          <div style={{height:"10px"}} ></div>
        
                        <div id="tog" > <span id="spb" >Province:</span>{Ts.Province} </div>
                        <div id="tog" > <span id="spb" >District:</span>{Ts.District} </div>
                        <div id="tog" > <span id="spb" >Constituency:</span>{Ts.Cons} </div>
                        <div id="tog" > <span id="spb" >Ward:</span>{Ts.w} </div>
                        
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
                        
                        
      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>



{/*----------------------------------- Hatchery information ---------------------------------------------*/}


    <div style={_scr(114)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>



{/*----------------------------------- Capture fisheries ---------------------------------------------*/}


    <div style={_scr(115)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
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

     
    </div>



{/*----------------------------------- Kapenta catch returns ---------------------------------------------*/}


    <div style={_scr(116)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>

    
{/*----------------------------------- Retail market data ---------------------------------------------*/}


    <div style={_scr(116)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}

     
    </div>
{/*--------------------------------------------------------------------------------*/}


{/*----------------------------------- Human Nutrition ---------------------------------------------*/}


    <div style={_scr(117)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>

    
{/*----------------------------------- Staffing ---------------------------------------------*/}


    <div style={_scr(118)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>
{/*-----------------------------------  Transport  ---------------------------------------------*/}


    <div style={_scr(119)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>

{/*----------------------------------- Capital projects ---------------------------------------------*/}


    <div style={_scr(117)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>

{/*----------------------------------- Feed Production Report ---------------------------------------------*/}


    <div style={_scr(121)} >
      
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
<div id="wgl" ><div id="set_icon" onClick={e=> p.setm_scr(2)} ><img id="img" alt="img" src={backbt} /></div>
<div id="post_head"  > {mhd} </div></div>

      {Ts.map(i=> 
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

      </div></div>
          <div style={{height:"20px"}} ></div>
      </div>
     )}
     
    </div>


{/*-----------------------------------  End  ---------------------------------------------*/}






      </div>
  )
}
